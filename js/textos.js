/* Textos fixos do site: nomes de raridades, DLCs, atributos e o glossário. */
window.TXT = {
  raridade: {
    Common:        { pt: 'Comum', apelido: 'Brancos', sub: 'Comum',            cor: '#e8e8e8', ordem: 1, info: 'Itens brancos. Os mais fáceis de achar, em baús pequenos e impressoras brancas.' },
    Uncommon:      { pt: 'Incomum', apelido: 'Verdes', sub: 'Incomum',          cor: '#77ff17', ordem: 2, info: 'Itens verdes. Aparecem em baús grandes e às vezes em baús pequenos.' },
    Legendary:     { pt: 'Lendário', apelido: 'Vermelhos', sub: 'Lendário',         cor: '#e7543a', ordem: 3, info: 'Itens vermelhos. Raros e muito fortes; vêm de baús lendários, Santuários da Sorte e no fim de algumas fases.' },
    Boss:          { pt: 'Chefe', apelido: 'Amarelos', sub: 'Chefe',            cor: '#ffeb04', ordem: 4, info: 'Itens amarelos. Caem de chefes de Teletransportador e de alguns chefes especiais.' },
    Lunar:         { pt: 'Lunar', apelido: 'Lunares', sub: 'azuis',            cor: '#307fff', ordem: 5, info: 'Itens azuis. Comprados com Moedas Lunares; têm vantagem forte com uma desvantagem.' },
    Void:          { pt: 'Vazio', apelido: 'Vazio', sub: 'roxos',            cor: '#ed7fcd', ordem: 6, info: 'Itens roxos (DLC Survivors of the Void). Cada um "corrompe" um item normal, substituindo todas as cópias dele.' },
    Hex:           { pt: 'Maldição', apelido: 'Maldições', sub: '',         cor: '#a33a3a', ordem: 7, info: 'Maldições (DLC Hallowed Concepts). Só atrapalham, mas podem ser purificadas num Santuário Consagrado para virar um item Consagrado.' },
    Hallowed:      { pt: 'Consagrado', apelido: 'Consagrados', sub: '',       cor: '#8fe3a8', ordem: 8, info: 'Itens Consagrados (DLC Hallowed Concepts). Recompensas fortes obtidas ao purificar Maldições.' },
    Page:          { pt: 'Página de Ritual', apelido: 'Páginas de Ritual', sub: '', cor: '#c9a86b', ordem: 9, info: 'Páginas do N\'tormat (DLC Hallowed Concepts). Desbloqueiam rituais especiais, recarregados a cada fase.' },
    Meal:          { pt: 'Refeição', apelido: 'Refeições', sub: 'CHEF',         cor: '#ffb36b', ordem: 10, info: 'Pratos (DLC Seekers of the Storm). Feitos no Wok de Ferro Fundido combinando itens.' },
    Untiered:      { pt: 'Sem raridade', apelido: 'Especiais', sub: 'sem raridade',     cor: '#9aa3ad', ordem: 11, info: 'Itens especiais: versões consumidas, sucatas, itens de missão e chaves.' },
    'Untiered (Legendary)': { pt: 'Sem raridade', cor: '#9aa3ad', ordem: 11, info: '' },
    Equipment:     { pt: 'Equipamento', apelido: 'Equipamentos', sub: 'laranjas',      cor: '#ff8000', ordem: 1, info: 'Item ativado com um botão (tecla Q no PC). Você só carrega um por vez e ele tem recarga.' },
    'Lunar Equipment': { pt: 'Equipamento Lunar', apelido: 'Equipamentos Lunares', sub: 'azuis', cor: '#307fff', ordem: 2, info: 'Equipamentos azuis, comprados com Moedas Lunares. Fortes, mas com um custo.' },
    'Elite Equipment': { pt: 'Aspecto de Elite', apelido: 'Aspectos de Elite', sub: 'amarelos', cor: '#ffd200', ordem: 3, info: 'Aspectos caem raramente de inimigos elite. Segurar um transforma você naquele tipo de elite.' }
  },
  dlc: {
    SotV: { pt: 'Survivors of the Void', sigla: 'SotV', cor: '#ed7fcd', ano: 2022, info: 'Primeira expansão: itens do Vazio que corrompem itens normais, a Atiradora de Trilho e o Demônio do Vazio, novas fases e o final no Planetário.' },
    SotS: { pt: 'Seekers of the Storm', sigla: 'SotS', cor: '#62d0c6', ano: 2024, info: 'Segunda expansão: Buscadora, Falso Filho e CHEF, Refeições, novas fases e o Meridiano Primordial.' },
    AC:   { pt: 'Alloyed Collective',  sigla: 'AC',   cor: '#ff9a3c', ano: 2025, info: 'Terceira expansão: Operador e Andarilha, drones novos, o Coletivo Solus e o Santuário Neural.' },
    HC:   { pt: 'Hallowed Concepts',   sigla: 'HC',   cor: '#a99bff', ano: 2026, info: 'Quarta expansão: Executor e Acólita, Maldições e itens Consagrados, Páginas de Ritual e o Limiar Vinculado à Alma.' }
  },
  slot: {
    Passive: 'Passiva', Primary: 'Primária', Secondary: 'Secundária', Utility: 'Utilitária',
    Special: 'Especial', Drone: 'Drone', Litany: 'Ladainha'
  },
  categoria: {
    Damage: 'Dano', Healing: 'Cura', Utility: 'Utilidade', OnKillEffect: 'Ao abater',
    Scrap: 'Sucata', SprintRelated: 'Corrida', LowHealth: 'Pouca vida', EquipmentRelated: 'Equipamento',
    MobilityRelated: 'Mobilidade', Technology: 'Tecnologia'
  },
  acumulo: {
    Linear: { pt: 'Linear', info: 'Cada cópia soma o mesmo valor.' },
    Hyperbolic: { pt: 'Hiperbólico', info: 'Cada cópia ajuda menos que a anterior; nunca chega a 100%.' },
    Exponential: { pt: 'Exponencial', info: 'Cada cópia multiplica o efeito (ex.: reduções de -50% por cópia).' },
    Reciprocal: { pt: 'Recíproco', info: 'O valor diminui dividindo pelo número de cópias.' },
    Special: { pt: 'Especial', info: 'Acumula de um jeito próprio; veja a descrição.' },
    None: { pt: 'Não acumula', info: 'Cópias extras não mudam esse valor.' },
    ProcCoeff: { pt: 'Coef. de ativação', info: 'Coeficiente de ativação: multiplica a chance de efeitos "ao acertar" que este item dispara.' }
  },
  atributo: {
    'Absorb Chance':'Chance de absorver','Acceleration Reduction':'Redução de aceleração','Airborne launches':'Lançamentos no ar','Armor':'Armadura','Armor Reduction':'Redução de armadura','Armor per Unused Jump':'Armadura por pulo não usado','Attack Damage, Attack Speed, Movement Speed':'Dano, vel. de ataque e de movimento','Attack Speed':'Velocidade de ataque','Attack Speed Cap':'Limite de vel. de ataque','Attack speed':'Velocidade de ataque','Barrier':'Barreira','Barrier Granted':'Barreira concedida','Barrier on cooldown':'Barreira por recarga','Base Armor Multiplier':'Multiplicador de armadura','Base Gold':'Ouro base','Base Health Regen':'Regeneração base','Beetle Guard':'Guarda Besouro','Bleed Chance':'Chance de sangramento','Blight Damage per Second':'Dano de Praga por segundo','Block Chance':'Chance de bloqueio','Bonus Gold':'Ouro extra','Bonus damage':'Dano extra','Boost':'Impulso','Buff Duration':'Duração do bônus','Buff Stacks':'Acúmulos do bônus','Buff stacks':'Acúmulos do bônus','Chain Radius':'Raio de salto','Chance':'Chance','Chance to Bleed':'Chance de sangramento','Chance to Collapse':'Chance de colapso','Charge':'Carga','Charge Speed':'Velocidade de carga','Charge time':'Tempo de carga','Charges':'Cargas','Cloud Damage':'Dano da nuvem','Cloud Growth per 1% Charge':'Crescimento da nuvem por 1% de carga','Conduit Heal':'Cura do Conduto','Cooldown':'Recarga','Cooldown Reduction':'Redução de recarga','Cost increase':'Aumento de custo','Crit Chance':'Chance de crítico','Crit chance':'Chance de crítico','Crit damage':'Dano crítico','Critical Chance':'Chance de crítico','Damage':'Dano','Damage (Base)':'Dano (base)','Damage (Max HP)':'Dano (vida máx.)','Damage (Soul Energy)':'Dano (Energia da Alma)','Damage Absorbed':'Dano absorvido','Damage Reduction':'Redução de dano','Damage per second':'Dano por segundo','Debuff Duration':'Duração do efeito negativo','Debuff Stacks Transferred':'Acúmulos transferidos','Debuffs':'Efeitos negativos','Debuffs Blocked':'Efeitos negativos bloqueados','Difficulty Increase':'Aumento de dificuldade','Distance per Charge':'Distância por carga','Drop Chance':'Chance de soltar','Duration':'Duração','Dynamite Damage':'Dano da dinamite','Effect chance':'Chance do efeito','Effects':'Efeitos','Elite drop chance':'Chance de elite soltar','Enemy Difficulty':'Dificuldade dos inimigos','Energy Orb Spawn Cooldown':'Intervalo dos orbes','Energy Orb Stacks':'Acúmulos dos orbes','Experience received':'Experiência recebida','Explosion':'Explosão','Explosion Damage':'Dano da explosão','Explosion Radius':'Raio da explosão','Explosive Discharge Area':'Área da descarga','Explosive Discharge Damage':'Dano da descarga','Extra Jump':'Pulo extra','Extra Jumps':'Pulos extras','Extra equipment(s)':'Equipamentos extras','Extra item chance':'Chance de item extra','Extra missiles':'Mísseis extras','Fireworks':'Fogos de artifício','Flat Health':'Vida fixa','Free unlock':'Abertura grátis','Frenzy Duration':'Duração do frenesi','Ghost Duration':'Duração do fantasma','Gold Gained':'Ouro ganho','Gold Lost':'Ouro perdido','HP per second':'Vida por segundo','Heal':'Cura','Heal per Bleed Tick':'Cura por tique de sangramento','Healing':'Cura','Healing Converted':'Cura convertida','Healing Nova':'Nova de cura','Healing Reduction':'Redução de cura','Health':'Vida','Health Per Kill':'Vida por abate','Health Reduction':'Redução de vida','Health Regen':'Regeneração de vida','Health per Orb':'Vida por orbe','Health per Second':'Vida por segundo','Health, Health Regen, Movement Speed, Damage, Attack Speed, Crit Chance, Armor':'Todos os atributos','Higher rarity chance':'Chance de raridade maior','Hits':'Golpes','Initial Damage':'Dano inicial','Item cooldown':'Recarga do item','Items Disabled':'Itens desativados','Items Shared':'Itens compartilhados','Items upgraded':'Itens melhorados','Jump Height':'Altura do pulo','Kill chance':'Chance de matar','Lifesteal':'Roubo de vida','Luck':'Sorte','Max Blades':'Máx. de lâminas','Max Constructs':'Máx. de Constructos','Max Health':'Vida máxima','Max Health Increase':'Aumento de vida máxima','Max Health Reduction':'Redução de vida máxima','Max Missiles':'Máx. de mísseis','Max allies':'Máx. de aliados','Max charges':'Máx. de cargas','Max orbs':'Máx. de orbes','Maximum Enemies Infected':'Máx. de inimigos infectados','Maximum Heal':'Cura máxima','Maximum Health':'Vida máxima','Maximum Radius':'Raio máximo','Meteor bonus damage per 100% damage':'Dano extra do meteoro por 100%','Meteor chance per 100% damage':'Chance do meteoro por 100%','Mimic Interval':'Intervalo do Mímico','Mimic Stat Bonus':'Bônus do Mímico','Most':'Máximo','Mountain Shrine Effects':'Efeitos do Santuário da Montanha','Movement Speed':'Velocidade de movimento','Movement Speed ':'Velocidade de movimento','Movement speed':'Velocidade de movimento','Multiplier per 10s':'Multiplicador a cada 10s','Non level Health Regen & Max Health':'Vida e regeneração (sem nível)','Poltergeist Interval':'Intervalo dos Poltergeists','Probe Damage':'Dano das sondas','Proc Coefficient':'Coeficiente de ativação','Projectiles Shot':'Projéteis abatidos','Radius':'Raio','Range':'Alcance','Rarity':'Raridade','Recharge':'Recarga','Recharge Delay':'Atraso da recarga','Recharge Speed':'Velocidade de recarga','Recovery Time':'Tempo de recuperação','Reload':'Recarga','Root Duration':'Duração do enraizamento','Root chance':'Chance de enraizar','Ruin Duration':'Duração da Ruína','Shield':'Escudo','Shield Break Damage':'Dano ao quebrar escudo','Shurikens':'Shurikens','Skill Cooldowns':'Recarga das habilidades','Skull Damage':'Dano do crânio','Slow Duration':'Duração da lentidão','Solus Unit Damage':'Dano da unidade Solus','Soul Energy conversion':'Conversão em Energia da Alma','Soul-brand Duration':'Duração da marca','Speed':'Velocidade','Spirit Attacks':'Ataques do espírito','Spirits':'Espíritos','Spread hits':'Golpes divididos','Sprint Speed':'Velocidade de corrida','Stats stored':'Atributos armazenados','Surge Damage':'Dano da onda','Surge Radius':'Raio da onda','TOTAL Damage per second':'Dano TOTAL por segundo','Targets':'Alvos','Teleporter Zone':'Área do Teletransportador','Temporary item duration increase':'Duração extra dos itens temporários','Tendril Damage':'Dano dos tentáculos','Tethered Enemies':'Inimigos acorrentados','Threshold':'Limite','Uses':'Usos','Vision Range':'Alcance da visão'
  },
  palavraChave: [
    ['Atordoante', 'Stunning', 'Atordoa o inimigo por um instante, interrompendo o ataque dele.'],
    ['Ágil', 'Agile', 'Pode ser usada enquanto você corre, sem parar a corrida.'],
    ['Matador', 'Slayer', 'Causa mais dano quanto menos vida o inimigo tiver, até 3x o dano normal.'],
    ['Pesado', 'Heavy', 'Causa mais dano quanto mais rápido você estiver caindo ou avançando.'],
    ['Incendiar', 'Ignite', 'Põe fogo no inimigo, causando dano ao longo do tempo.'],
    ['Congelante', 'Freezing', 'Congela o inimigo. Inimigos congelados com pouca vida morrem na hora.'],
    ['Rápido', 'Rapid', 'Segure o botão para disparar sem parar.'],
    ['Venenoso', 'Poisonous', 'Aplica Veneno: dano ao longo do tempo baseado na vida do inimigo.'],
    ['Regenerativo', 'Regenerative', 'Cura você com base no dano causado.'],
    ['Chocante', 'Shocking', 'Prende o inimigo no lugar com eletricidade por alguns segundos.'],
    ['Enfraquecer', 'Weaken', 'Reduz armadura, velocidade e dano do inimigo.'],
    ['Expor', 'Expose', 'Marca o inimigo; o próximo golpe causa dano extra e reduz suas recargas.'],
    ['Hemorragia', 'Hemorrhage', 'Sangramento muito forte que acumula e dura bastante.'],
    ['Corrupção', 'Corruption', 'Barra do Demônio do Vazio; quando enche, as habilidades mudam de forma.'],
    ['Ruína Lunar', 'Lunar Ruin', 'Efeito do Falso Filho: aumenta o dano sofrido e reduz curas do alvo.'],
    ['Crescimento', 'Growth', 'Ganho do Falso Filho ao aumentar a vida máxima, liberando mais cargas.'],
    ['Tranquilidade', 'Tranquility', 'Recurso da Buscadora que fortalece as habilidades, até 7 acúmulos.'],
    ['Tralha', 'Junk', 'Recurso da Andarilha usado para pular recargas e ativar a Especial.'],
    ['Postura Defensiva', 'Defensive Stance', 'O Executor levanta o escudo, bloqueando dano frontal e mudando os ataques.']
  ],
  conceitos: [
    ['Acúmulo (stack)', 'Ter mais de uma cópia do mesmo item. O texto cinza "(+X por acúmulo)" mostra quanto cada cópia extra adiciona.'],
    ['Dano base x Dano TOTAL', 'Dano base é o dano do seu personagem naquele nível. Dano TOTAL é o dano do golpe que ativou o item; por isso cresce com ataques fortes.'],
    ['Coeficiente de ativação', 'Número que multiplica a chance dos efeitos "ao acertar". Habilidades de muitos golpes costumam ter coeficiente menor.'],
    ['Sorte', 'Rolar de novo um efeito aleatório e ficar com o melhor (sorte) ou o pior (azar) resultado.'],
    ['Barreira', 'Vida extra temporária que se esgota sozinha com o tempo.'],
    ['Escudo', 'Vida extra que recarrega depois de alguns segundos sem levar dano.'],
    ['Corrupção do Vazio', 'Itens do Vazio substituem TODAS as cópias do item normal ligado a eles, mesmo as que você pegar depois.'],
    ['Artefatos', 'Modificadores de partida. Liberados digitando códigos no Nível Desconhecido (Bulwark\'s Ambry) e ativados no menu antes de começar.']
  ]
};
