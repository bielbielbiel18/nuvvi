from alembic import op
from sqlalchemy import Column, String, Integer, Float, ForeignKey

revision = '003'
down_revision = '002'


def upgrade():

    op.create_table('test_channels',
        Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), primary_key=True),
        Column('session_hash', String(64), ForeignKey('sessions.token_hash', ondelete='CASCADE'), nullable=False),
        Column('code_hash', String(64), unique=True),
        Column('expires', Float, nullable=False),
        Column('use_gemini', Integer, nullable=False),
        Column('sender_hash', String(64), unique=True))

    op.create_table('provider_events',
        Column('message_hash', String(64), primary_key=True),
        Column('expires', Float, nullable=False))

    op.create_table('provider_calls',
        Column('provider', String(12), primary_key=True),
        Column('day', String(10), primary_key=True),
        Column('used', Integer, nullable=False))


def downgrade():
    op.drop_table('provider_calls')
    op.drop_table('provider_events')
    op.drop_table('test_channels')
