"""Only invented people; no clinical data. Stable IDs make seeding idempotent."""
import time
from sqlalchemy import select, insert
from app.db.models import users,profiles,agents,consents
from app.domain.schemas import Profile
from app.domain.agent import configuration

FIXTURES=[('00000000-0000-4000-8000-000000000001', 'Alex fictício', 'direto', 'curto'),('00000000-0000-4000-8000-000000000002','Lia fictícia','explicativo','médio')]
def seed(engine):
    created=0
    with engine.begin() as c:
        for uid,name,tone,length in FIXTURES:
            if c.execute(select(users.c.id).where(users.c.id==uid)).first():continue
            p=Profile(adult=True,privacy_consent=True,synthetic=True,primary_goal='organizar refeições',display_name=name,tone=tone,response_length=length)
            c.execute(insert(users).values(id=uid,display_name=name,timezone=p.timezone,created_at=time.time()))
            c.execute(insert(profiles).values(user_id=uid,version=1,answers=p.model_dump(),updated_at=time.time()))
            c.execute(insert(agents).values(user_id=uid,configuration=configuration(p,1)))
            c.execute(insert(consents).values(id=uid,user_id=uid,purpose='synthetic_fixture',text_version='2026-11-v1',granted=True,recorded_at=time.time()))
            created+=1
    return created
