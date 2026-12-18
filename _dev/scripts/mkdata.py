import json
D=json.load(open('merged.json'))
D['equipment']=[x for x in D['equipment'] if x['rarity']!='Unused']
HOW={'Mastery':'Maestria: termine uma partida (ou se oblitere) na dificuldade Monção.',
'Cleared Prime Meridian':'Derrote o chefe Falso Filho no Meridiano Primordial, em qualquer dificuldade (exige Seekers of the Storm).',
'Purge':'Chegue ao Santuário Neural, cumpra o desafio do personagem e recuse a oferta do Coração Solus, matando-o (exige Alloyed Collective).',
'Accept and Decompile':'Chegue ao Santuário Neural, cumpra o desafio do personagem e aceite a oferta do Coração Solus (exige Alloyed Collective).',
'Dying to Meet You':'Conclua o Limiar Vinculado à Alma antes do 4º Teletransportador, matando a 2ª fase do Ceifador de Ânima (exige Hallowed Concepts).',
'Memento Mori':'Derrote o Eco da Providência na Lucidez Terminal, reino oculto acessado pela porta do Limiar Vinculado à Alma (exige Hallowed Concepts).',
'Against All Odds':'Termine uma partida segurando 10 Maldições; cópias da mesma Maldição contam (exige Hallowed Concepts).',
'Unlocked by Default':'Desbloqueada desde o início.'}
for s in D['skins']: s['howPt']=HOW.get(s['how'],s['how'])
for s in D['survivors']:
    s['skins']=[dict(name='Default',pt='Padrão',how='Default',howPt='Visual padrão do personagem.',icon=None,render=s['img'])]+[dict(name=k['name'],how=k['how'],howPt=k['howPt'],icon=k['icon'],render=k['render']) for k in D['skins'] if k['surv']==s['name']]
D.pop('skins')
open('catalogo.js','w',encoding='utf8').write('/* Gerado automaticamente a partir da wiki riskofrain2.wiki.gg (dez/2026). Não editar à mão. */\nwindow.RORDATA='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n')
import os; print(os.path.getsize('catalogo.js'))
