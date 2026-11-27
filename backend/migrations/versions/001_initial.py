"""Initial demo schema. Snapshot kept independent from future domain models."""
from alembic import op
from sqlalchemy import Column, String, Integer, Float, Boolean, JSON, ForeignKey, UniqueConstraint
revision = '001'
down_revision = None

def upgrade():
    op.create_table('users', Column('id', String(36), primary_key=True), Column('display_name', String(40), nullable=False), Column('timezone', String(100), nullable=False), Column('created_at', Float, nullable=False))
    def owner():
        return Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), primary_key=True)
    op.create_table('onboarding_profiles', owner(), Column('version', Integer, nullable=False), Column('answers', JSON, nullable=False), Column('updated_at', Float, nullable=False))
    op.create_table('agent_profiles', owner(), Column('configuration', JSON, nullable=False))
    op.create_table('sessions', Column('token_hash', String(64), primary_key=True), Column('csrf_hash', String(64), nullable=False), Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE')), Column('expires_at', Float, nullable=False))
    op.create_table('consents', Column('id', String(36), primary_key=True), Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), nullable=False), Column('purpose', String(40), nullable=False), Column('text_version', String(30), nullable=False), Column('granted', Boolean, nullable=False), Column('recorded_at', Float, nullable=False))
    op.create_index('ix_consents_user_id', 'consents', ['user_id'])
    op.create_table('activation_tokens', Column('token_hash', String(64), primary_key=True), Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), nullable=False), Column('expires_at', Float, nullable=False), Column('consumed_at', Float), Column('revoked', Boolean, nullable=False))
    op.create_index('ix_activation_tokens_user_id', 'activation_tokens', ['user_id'])
    op.create_table('channel_links', owner(), Column('provider', String(30), nullable=False), Column('status', String(20), nullable=False))
    op.create_table('events', Column('id', String(36), primary_key=True), Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), nullable=False), Column('session_hash', String(64), nullable=False), Column('key', String(80), nullable=False), Column('payload_hash', String(64), nullable=False), UniqueConstraint('session_hash', 'key'))

def downgrade():
    for table in ['events', 'channel_links', 'activation_tokens', 'consents', 'sessions', 'agent_profiles', 'onboarding_profiles', 'users']:
        op.drop_table(table)
