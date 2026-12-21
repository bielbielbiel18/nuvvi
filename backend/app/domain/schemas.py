from typing import Literal
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError
from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

Goal = Literal['organizar refeições', 'beber água', 'aprender sobre alimentação', 'planejar a rotina', 'ter mais constância', 'outro']
Day = Literal['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom']
Clock = str

class StrictModel(BaseModel):
    model_config = ConfigDict(extra='forbid', str_strip_whitespace=True)

class Profile(StrictModel):
    privacy_consent: Literal[True]
    adult: Literal[True]
    synthetic: Literal[True]
    text_version: Literal['2026-11-v1', '2026-12-v2'] = '2026-12-v2'
    display_name: str = Field(default='', max_length=40)
    timezone: str = 'America/Sao_Paulo'
    primary_goal: Goal
    secondary_goals: list[Goal] = Field(default_factory=list, max_length=5)
    other_goal: str = Field(default='', max_length=120)
    routine: Literal['trabalho', 'estudo', 'casa', 'mista'] = 'mista'
    wake_time: str = '07:00'
    sleep_time: str = '23:00'
    irregular: bool = False
    meal_times: list[str] = Field(default_factory=list, max_length=6)
    availability: list[Literal['manhã', 'tarde', 'noite']] = Field(default_factory=list, max_length=3)
    active_days: list[Day] = Field(default_factory=list, max_length=7)
    meals: Literal['1', '2', '3', '4', '5+', 'varia'] = 'varia'
    forgotten_meals: list[Literal['café da manhã', 'almoço', 'jantar', 'lanches']] = Field(default_factory=list, max_length=4)
    water_ml: int | None = Field(default=None, ge=0, le=10000)
    difficulties: list[Literal['tempo', 'preparo', 'compras', 'lembrar da água']] = Field(default_factory=list, max_length=4)
    water_anchor: Literal['quando acordar', 'na pausa', 'nas refeições', 'sem preferência'] = 'sem preferência'
    planning: Literal['na véspera', 'no mesmo dia', 'sem preferência'] = 'sem preferência'
    favorites: str = Field(default='', max_length=160)
    avoided: str = Field(default='', max_length=160)
    equipment: list[Literal['cozinha', 'micro-ondas', 'air fryer']] = Field(default_factory=list, max_length=3)
    prep_time: Literal['até 15 min', '15 a 30 min', 'mais de 30 min', 'prefiro não responder'] = 'prefiro não responder'
    budget: Literal['econômico', 'intermediário', 'flexível', 'prefiro não responder'] = 'prefiro não responder'
    packed_meals: Literal['sim', 'não', 'às vezes', 'prefiro não responder'] = 'prefiro não responder'
    eat_out: Literal['sim', 'não', 'às vezes', 'prefiro não responder'] = 'prefiro não responder'
    exercise: bool = False
    activity: str = Field(default='', max_length=80)
    activity_days: list[Day] = Field(default_factory=list, max_length=7)
    activity_time: str = '18:00'
    tone: Literal['direto', 'motivacional', 'explicativo', 'leve', 'técnico'] = 'leve'
    response_length: Literal['curto', 'médio'] = 'curto'
    reminders: bool = False
    reminder_consent: bool = False
    frequency: Literal['1 vez ao dia', '2 vezes ao dia'] = '1 vez ao dia'
    reminder_types: list[Literal['água', 'refeições', 'check-in']] = Field(default_factory=list, max_length=3)
    reminder_days: list[Day] = Field(default_factory=list, max_length=7)
    quiet_start: str = '21:00'
    quiet_end: str = '08:00'

    @field_validator('timezone')
    @classmethod
    def valid_zone(cls, value):
        try:
            ZoneInfo(value)
        except (ZoneInfoNotFoundError, ValueError):
            raise ValueError('Escolha um fuso válido.')
        return value

    @field_validator('wake_time', 'sleep_time', 'activity_time', 'quiet_start', 'quiet_end')
    @classmethod
    def valid_time(cls, value):
        import re
        if not re.fullmatch(r'(?:[01]\d|2[0-3]):[0-5]\d', value):
            raise ValueError('Horário inválido.')
        return value

    @field_validator('meal_times')
    @classmethod
    def valid_meals(cls, values):
        return [cls.valid_time(v) for v in values]

    @model_validator(mode='after')
    def conditional(self):
        if self.primary_goal == 'outro' and not self.other_goal:
            raise ValueError('Descreva o objetivo sem informações de saúde.')
        if self.primary_goal != 'outro':
            self.other_goal = ''
        self.secondary_goals = list(dict.fromkeys(g for g in self.secondary_goals if g != self.primary_goal))
        if 'beber água' not in [self.primary_goal, *self.secondary_goals] and 'lembrar da água' not in self.difficulties:
            self.water_anchor = 'sem preferência'
        if not (self.irregular or 'tempo' in self.difficulties or 'planejar a rotina' in [self.primary_goal, *self.secondary_goals]):
            self.planning = 'sem preferência'
        if not self.equipment:
            self.prep_time = 'prefiro não responder'
        if not self.exercise:
            self.activity, self.activity_days = '', []
        if self.reminders and (not self.reminder_consent or not self.reminder_days or not self.reminder_types):
            raise ValueError('Confirme a preferência por lembretes, os dias e tipos.')
        if not self.reminders:
            self.reminder_consent, self.reminder_types, self.reminder_days = False, [], []
        return self

class DemoMessage(StrictModel):
    topic: Literal['organização', 'hidratação', 'como funciona']

class Activation(StrictModel):
    token: str = Field(min_length=32, max_length=128)
