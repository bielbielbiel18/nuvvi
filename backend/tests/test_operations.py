import time
from sqlalchemy import select,update,func
from app.db.models import users,profiles
from app.fixtures import seed
from app.services.privacy import purge_expired_demo

def test_seed_idempotence_and_retention_dry_run(app):
    engine=app.state.engine
    assert seed(engine)==2
    assert seed(engine)==0
    with engine.begin() as c:c.execute(update(profiles).values(updated_at=time.time()-8*86400))
    assert purge_expired_demo(engine)=={'profiles_older_than_7_days':2,'applied':False}
    with engine.connect() as c:assert c.execute(select(func.count()).select_from(users)).scalar()==2
    assert purge_expired_demo(engine,apply=True)['applied']
    with engine.connect() as c:assert c.execute(select(func.count()).select_from(users)).scalar()==0
