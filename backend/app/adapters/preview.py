"""Allowlisted context and text payloads. Never forward profile text or recipient identifiers."""
from app.domain.schemas import Profile, DemoMessage


def gemini_context(profile: Profile, message: DemoMessage) -> dict:
    return {'topic': message.topic, 'tone': profile.tone, 'length': profile.response_length,
            'focus': profile.primary_goal, 'flexible_schedule': profile.irregular,
            'language': 'pt-BR', 'mode': 'synthetic_demo', 'clinical_advice': False}


def whatsapp_preview(text: str) -> dict:
    return {'messaging_product': 'whatsapp', 'type': 'text',
            'text': {'preview_url': False, 'body': text}}
