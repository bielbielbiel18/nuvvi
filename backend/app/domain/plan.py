from .schemas import Profile


def plan(p: Profile) -> dict:
    anchor = {'quando acordar': 'ao acordar', 'na pausa': 'na próxima pausa',
              'nas refeições': 'na hora de comer', 'sem preferência': 'em um lugar visível'}[p.water_anchor]
    water = f'Deixar a garrafa à vista {anchor}' if p.water_anchor != 'sem preferência' else 'Deixar a garrafa em um lugar visível'
    moment = {'na véspera': 'na véspera', 'no mesmo dia': 'no começo do dia',
              'sem preferência': 'na próxima pausa'}[p.planning]
    meal = p.forgotten_meals[0] if p.forgotten_meals else ''
    organize = f'Planejar {meal or "a próxima refeição"} {moment}'
    if p.budget == 'econômico' or 'compras' in p.difficulties:
        organize = 'Conferir a despensa antes de fazer a lista'
    elif p.packed_meals == 'sim':
        organize = f'Organizar a marmita {moment}'
    elif p.prep_time == 'até 15 min' or 'preparo' in p.difficulties:
        organize = 'Separar os ingredientes antes do preparo'
    actions = {
        'organizar refeições': organize, 'beber água': water,
        'aprender sobre alimentação': 'Anotar uma dúvida sobre um alimento',
        'planejar a rotina': f'Escolher uma prioridade {moment}',
        'ter mais constância': 'Repetir um hábito depois de uma pausa',
        'outro': 'Registrar um pequeno passo para o meu objetivo',
    }
    first = actions[p.primary_goal]
    suggestions = [actions[g] for g in p.secondary_goals]
    if 'lembrar da água' in p.difficulties or p.water_anchor != 'sem preferência':
        suggestions.append(water)
    if meal:
        suggestions.append(f'Reservar uma pausa para {meal}')
    if not suggestions or p.equipment or 'preparo' in p.difficulties or p.budget == 'econômico':
        suggestions.append(organize)
    rhythm = 'Horários flexíveis' if p.irregular else 'Rotina planejada'
    if p.availability:
        rhythm += ' · ' + ' e '.join(p.availability)
    return {'habit': first, 'rhythm': rhythm, 'ideas': list(dict.fromkeys(x for x in suggestions if x != first))[:2],
            'water': water, 'organization': organize}
