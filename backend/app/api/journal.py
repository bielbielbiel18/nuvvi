from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

from fastapi import HTTPException, Request
from pydantic import Field, StrictBool
from sqlalchemy import select, update, insert
from sqlalchemy.exc import IntegrityError

from app.db.models import daily
from app.domain.schemas import StrictModel
from app.security.session import authenticate


class Entry(StrictModel):
    day: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')
    water: int = Field(strict=True, ge=0, le=10000)
    meals: int = Field(strict=True, ge=0, le=30)
    done: StrictBool
    revision: int = Field(strict=True, ge=0, le=2147483646)
    version: int = Field(strict=True, ge=1)


def entries(c, uid, since=None):
    query = select(daily.c.day, daily.c.water, daily.c.meals, daily.c.done,
                   daily.c.habit, daily.c.revision).where(daily.c.user_id == uid)
    if since:
        query = query.where(daily.c.day >= since)
    return [dict(row) for row in c.execute(query.order_by(daily.c.day)).mappings()]


def week(profile):
    today = datetime.now(ZoneInfo(profile['timezone'])).date()
    return [(today - timedelta(days=i)).isoformat() for i in range(6, -1, -1)]


def register(app, engine, snapshot):
    @app.get('/api/me/journal')
    def journal(request: Request):
        with engine.connect() as c:
            uid = authenticate(request, c)['user_id']
            data = snapshot(c, uid)
            days = week(data['profile'])
            return {'days': days, 'entries': entries(c, uid, days[0]), 'version': data['version']}

    @app.patch('/api/me/journal')
    def save(body: Entry, request: Request):
        conflict = HTTPException(409, 'O registro mudou. Recarregue o painel antes de continuar.')
        with engine.begin() as c:
            uid = authenticate(request, c, write=True)['user_id']
            data = snapshot(c, uid)
            if data['profile'].get('text_version') != '2026-12-v2':
                raise HTTPException(409, 'Revise os novos avisos em Editar meu perfil.')
            if body.version != data['version']:
                raise conflict
            if body.day not in week(data['profile']):
                raise HTTPException(422, 'Escolha uma data nos últimos sete dias do perfil.')
            values = dict(water=body.water, meals=body.meals, done=body.done, revision=body.revision + 1)
            key = (daily.c.user_id == uid) & (daily.c.day == body.day)
            if body.revision:
                if c.execute(update(daily).where(key, daily.c.revision == body.revision).values(**values)).rowcount != 1:
                    raise conflict
            else:
                try:
                    c.execute(insert(daily).values(user_id=uid, day=body.day, habit=data['agent']['plan']['habit'], **values))
                except IntegrityError as exc:
                    raise conflict from exc
            return next(row for row in entries(c, uid, body.day) if row['day'] == body.day)
