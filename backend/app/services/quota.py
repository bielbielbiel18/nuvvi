from datetime import datetime, timezone
from sqlalchemy.dialects.sqlite import insert
from app.db.models import provider_calls as calls


def reserve(engine, provider):
    # Count attempts before sending. The cap also applies across process restarts.
    limit = {'gemini': 10, 'whatsapp': 20}[provider]
    day = datetime.now(timezone.utc).date().isoformat()
    statement = insert(calls).values(provider=provider, day=day, used=1)
    with engine.begin() as c:
        return c.execute(statement.on_conflict_do_update(
            index_elements=['provider', 'day'], set_={'used': calls.c.used + 1},
            where=calls.c.used < limit)).rowcount == 1
