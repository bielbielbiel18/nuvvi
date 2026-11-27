import time
from sqlalchemy import select, delete
from app.db.models import users, profiles, sessions, tokens

def purge_expired_demo(engine, *, apply=False, now=None):
    """Operational command, not a background scheduler. Defaults to dry run."""
    now = time.time() if now is None else now
    with engine.begin() as c:
        ids = list(c.execute(select(profiles.c.user_id).where(profiles.c.updated_at < now-7*86400)).scalars())
        if apply:
            if ids:
                c.execute(delete(users).where(users.c.id.in_(ids)))
            c.execute(delete(sessions).where(sessions.c.expires_at < now))
            c.execute(delete(tokens).where(tokens.c.expires_at < now))
        return {'profiles_older_than_7_days': len(ids), 'applied': apply}
