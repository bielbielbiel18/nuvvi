from .schemas import Profile
from .plan import plan

def minutes(value: str) -> int:
    h, m = map(int, value.split(':'))
    return h * 60 + m

def configuration(p: Profile, version: int) -> dict:
    return {
        'plan': plan(p), 'profile_version': version, 'tone': p.tone, 'response_length': p.response_length,
        'focus': list(dict.fromkeys([p.primary_goal, *p.secondary_goals])),
        'timezone': p.timezone, 'availability': p.availability,
        'routine': {'wake': p.wake_time, 'sleep': p.sleep_time, 'sleep_window_minutes': (minutes(p.wake_time) - minutes(p.sleep_time)) % 1440, 'irregular': p.irregular, 'days': p.active_days, 'meals': p.meal_times},
        'preferences': {'favorites': p.favorites, 'avoided_by_preference': p.avoided, 'equipment': p.equipment, 'prep_time': p.prep_time, 'budget': p.budget},
        'reminders_requested': p.reminders, 'reminders_enabled': False,
        'reminder_preferences': {'types': p.reminder_types, 'days': p.reminder_days, 'frequency': p.frequency, 'quiet_start': p.quiet_start, 'quiet_end': p.quiet_end},
        'mode': 'synthetic_demo', 'clinical_advice': False,
    }

def reply(config: dict, topic: str, suggestion: str | None = None) -> str:
    messages = {'organização': 'Uma ideia para organizar a rotina: reserve um momento para conferir o que já tem na cozinha antes de fazer sua lista de compras.', 'hidratação': 'Uma ideia para lembrar da água: deixe sua garrafa em um lugar visível durante as atividades do dia. Esta demonstração não define metas individuais.', 'como funciona': 'Esta conversa é uma simulação por regras, sem IA ou WhatsApp conectado. Suas escolhas de tom e tamanho orientam as respostas.'}
    if 'plan' in config:
        for theme, key in [('organização', 'organization'), ('hidratação', 'water')]:
            messages[theme] = config['plan'][key] + '.'
        if config['response_length'] == 'médio' and topic != 'como funciona':
            messages[topic] += ' Se os horários mudarem, use uma pausa como referência.' if config['routine']['irregular'] else ' Escolha um horário que já faça parte da sua rotina.'
    if suggestion:
        messages[topic] = suggestion
    prefixes = {'direto': '', 'motivacional': 'Um passo de cada vez. ', 'explicativo': 'Vamos entender juntos. ', 'leve': 'Vamos simplificar? ', 'técnico': 'Orientação geral de organização: '}
    result = prefixes[config['tone']] + messages[topic]
    if config['response_length'] == 'médio':
        result += ' Você pode adaptar a organização aos seus horários e preferências, sem cobrança. Para orientação nutricional individual, procure um profissional habilitado.'
    return result
