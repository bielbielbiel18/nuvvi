from alembic import op
from sqlalchemy import Boolean, Column, Float, ForeignKey, Integer, String

revision = '002'
down_revision = '001'


def upgrade():

    op.create_table('daily_entries',
        Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), primary_key=True),
        Column('day', String(10), primary_key=True),
        Column('water', Integer, nullable=False),
        Column('meals', Integer, nullable=False),
        Column('habit', String(180), nullable=False),
        Column('done', Boolean, nullable=False),
        Column('revision', Integer, nullable=False))

    op.create_table('session_handoffs',
        Column('session_hash', String(64), ForeignKey('sessions.token_hash', ondelete='CASCADE'), primary_key=True),
        Column('code_hash', String(64), unique=True, nullable=False),
        Column('expires_at', Float, nullable=False))


def downgrade():
    op.drop_table('session_handoffs')
    op.drop_table('daily_entries')
