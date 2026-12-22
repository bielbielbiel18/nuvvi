from sqlalchemy import MetaData, Table, Column, String, Integer, Float, Boolean, ForeignKey, JSON, UniqueConstraint

metadata = MetaData()
users = Table('users', metadata, Column('id', String(36), primary_key=True), Column('display_name', String(40), nullable=False), Column('timezone', String(100), nullable=False), Column('created_at', Float, nullable=False))
profiles = Table('onboarding_profiles', metadata, Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), primary_key=True), Column('version', Integer, nullable=False), Column('answers', JSON, nullable=False), Column('updated_at', Float, nullable=False))
agents = Table('agent_profiles', metadata, Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), primary_key=True), Column('configuration', JSON, nullable=False))
sessions = Table('sessions', metadata, Column('token_hash', String(64), primary_key=True), Column('csrf_hash', String(64), nullable=False), Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), nullable=True), Column('expires_at', Float, nullable=False))
consents = Table('consents', metadata, Column('id', String(36), primary_key=True), Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), index=True, nullable=False), Column('purpose', String(40), nullable=False), Column('text_version', String(30), nullable=False), Column('granted', Boolean, nullable=False), Column('recorded_at', Float, nullable=False))
tokens = Table('activation_tokens', metadata, Column('token_hash', String(64), primary_key=True), Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), nullable=False, index=True), Column('expires_at', Float, nullable=False), Column('consumed_at', Float), Column('revoked', Boolean, default=False, nullable=False))
links = Table('channel_links', metadata, Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), primary_key=True), Column('provider', String(30), nullable=False), Column('status', String(20), nullable=False))
events = Table('events', metadata, Column('id', String(36), primary_key=True), Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), nullable=False), Column('session_hash', String(64), nullable=False), Column('key', String(80), nullable=False), Column('payload_hash', String(64), nullable=False), UniqueConstraint('session_hash', 'key'))

daily = Table('daily_entries', metadata,
    Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), primary_key=True),
    Column('day', String(10), primary_key=True),
    Column('water', Integer, nullable=False),
    Column('meals', Integer, nullable=False),
    Column('habit', String(180), nullable=False),
    Column('done', Boolean, nullable=False),
    Column('revision', Integer, nullable=False))

handoffs = Table('session_handoffs', metadata,
    Column('session_hash', String(64), ForeignKey('sessions.token_hash', ondelete='CASCADE'), primary_key=True),
    Column('code_hash', String(64), unique=True, nullable=False),
    Column('expires_at', Float, nullable=False))

test_channels = Table('test_channels', metadata,
    Column('user_id', String(36), ForeignKey('users.id', ondelete='CASCADE'), primary_key=True),
    Column('session_hash', String(64), ForeignKey('sessions.token_hash', ondelete='CASCADE'), nullable=False),
    Column('code_hash', String(64), unique=True),
    Column('expires', Float, nullable=False),
    Column('use_gemini', Integer, nullable=False),
    Column('sender_hash', String(64), unique=True))

provider_events = Table('provider_events', metadata,
    Column('message_hash', String(64), primary_key=True),
    Column('expires', Float, nullable=False))

provider_calls = Table('provider_calls', metadata,
    Column('provider', String(12), primary_key=True),
    Column('day', String(10), primary_key=True),
    Column('used', Integer, nullable=False))
