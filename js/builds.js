/* Dados do montador de build: o que a comunidade costuma jogar com cada sobrevivente.
   Fontes: guias e fóruns (rogueranker.com, gamebrief.net, Reddit r/riskofrain, Wiki), dez/2026.
   hab = nome original (EN) da habilidade, por slot. itens = [id do item, quantidade]. */
window.BUILDS = {
  /* Habilidades que são "sub-estados" de outra e não se escolhem no menu do jogo */
  subHabilidades: ['Paint Target', 'Boosted Dice', 'Boosted Sear', 'Boosted Ice Box', 'Boosted Roll', 'Boosted Oil Spill',
    'Bludgeon', 'Discard', 'Trenchbroom - Defensive Stance', 'Shrapnel Grenade - Defensive Stance', 'M99', 'Active Reload',
    'HH44', 'Supercharged Railgun', 'Cryocharged Railgun', 'Corrupted Drown', 'Corrupted Flood', 'Corrupted Trespass',
    'Corrupted Suppress', 'Blade Dash', 'Beacon: Healing', 'Beacon: Hacking', 'Beacon: Resupply', 'Beacon: Shocking',
    'Gunner Drone Mk 2', 'Healing Drone Mk 2', 'Transport Drone Mk 2'],
  /* Linhas extras de escolha (além de Passiva/Primária/Secundária/Utilitária/Especial) */
  linhasExtras: {
    Captain: [['Sinalizador 1', ['Beacon: Healing', 'Beacon: Hacking', 'Beacon: Resupply', 'Beacon: Shocking']],
              ['Sinalizador 2', ['Beacon: Healing', 'Beacon: Hacking', 'Beacon: Resupply', 'Beacon: Shocking']]],
    Operator: [['Drone 1', ['Gunner Drone Mk 2', 'Healing Drone Mk 2', 'Transport Drone Mk 2']],
               ['Drone 2', ['Gunner Drone Mk 2', 'Healing Drone Mk 2', 'Transport Drone Mk 2']]]
  },
  /* Itens que quase todo sobrevivente quer (usado como sugestão geral) */
  universais: ['Syringe', 'CritGlasses', 'Hoof', 'Bear', 'Feather', 'SecondarySkillMagazine', 'AttackSpeedOnCrit', 'ChainLightning', 'Missile'],

  sobreviventes: {
    Commando: {
      dificuldade: 'Fácil', papel: 'Atirador versátil',
      resumo: 'O Comando é o personagem "de entrada": simples e confiável, mas depende muito dos itens para escalar. A base do jogo dele é atirar sem parar com o Tiro Duplo (que dispara rápido e ativa muitos efeitos "ao acertar"), usar a secundária sempre que estiver pronta e deslizar para se reposicionar. Por isso a build mais comum é de velocidade de ataque + itens de chance ao acertar (míssil, ukulele, sangramento).',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'Double Tap', Secondary: 'Phase Blast', Utility: 'Tactical Slide', Special: 'Suppressive Fire' }, por: 'Rajada de Fase dá muito dano de perto; Fogo de Supressão atordoa e derrete alvos únicos.' },
        { nome: 'Limpeza de grupos', hab: { Primary: 'Double Tap', Secondary: 'Phase Round', Utility: 'Tactical Slide', Special: 'Frag Grenade' }, por: 'Projétil de Fase atravessa fileiras de inimigos e a Granada limpa grupos.' }
      ],
      builds: [
        { nome: 'Velocidade de ataque + chances', foco: 'Ataque rápido que dispara procs o tempo todo', itens: [['Syringe', 4], ['BleedOnHit', 3], ['CritGlasses', 3], ['Hoof', 2], ['SecondarySkillMagazine', 2], ['AttackSpeedOnCrit', 1], ['Missile', 2], ['ChainLightning', 2], ['Bandolier', 1], ['Clover', 1]], equip: 'CritOnUse' },
        { nome: 'Sangramento (bleed)', foco: 'Empilhar sangramento e explodir inimigos', itens: [['BleedOnHit', 5], ['Syringe', 3], ['CritGlasses', 4], ['AttackSpeedOnCrit', 1], ['BleedOnHitAndExplode', 1], ['DeathMark', 1], ['Hoof', 2]], equip: 'CritOnUse' }
      ],
      dicas: ['Mantenha o Tiro Duplo sempre no inimigo mais próximo; cada bala é uma chance de proc.', 'Carregador Reserva dá cargas extras da Rajada/Projétil de Fase — vale muito.', 'Use o Deslize Tático para fugir sem parar de atirar.'],
      poucoUsado: [
        { itens: ['HalfSpeedDoubleHealth'], motivo: 'Ele depende de se mover e deslizar para não apanhar; ficar 50% mais lento pesa mais que a vida extra.' },
        { itens: ['Icicle', 'Thorns'], motivo: 'Funcionam melhor de perto ou levando dano; o Comando luta a média distância.' },
        { itens: ['Mushroom'], motivo: 'Só cura parado, e o Comando atira em movimento o tempo todo.' }
      ]
    },
    Huntress: {
      dificuldade: 'Média', papel: 'Arqueira ágil e frágil',
      resumo: 'A Caçadora tem a menor vida do jogo base, mas é muito móvel: atira enquanto corre e a mira é automática. Como as flechas e a Glaive acertam muitas vezes, a build mais jogada é de velocidade de ataque + crítico + itens de chance ao acertar — quanto mais ela ataca, mais procs dispara. O Carregador Reserva é o item favorito, porque dá mais Glaives para ricochetear em grupos.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'Flurry', Secondary: 'Laser Glaive', Utility: 'Phase Blink', Special: 'Ballista' }, por: 'Saraivada dispara 6 flechas no crítico; Lampejo de Fase dá 3 cargas de fuga; Balista mata chefes.' },
        { nome: 'Início de partida', hab: { Primary: 'Strafe', Secondary: 'Laser Glaive', Utility: 'Blink', Special: 'Arrow Rain' }, por: 'Rajada Lateral é melhor antes de ter crítico; Chuva de Flechas segura grupos.' }
      ],
      builds: [
        { nome: 'Velocidade de ataque + chances', foco: 'Muitos acertos = muitos procs', itens: [['Syringe', 4], ['CritGlasses', 5], ['SecondarySkillMagazine', 3], ['Hoof', 2], ['AttackSpeedOnCrit', 1], ['ChainLightning', 2], ['Missile', 2], ['ExplodeOnDeath', 1], ['Clover', 1]], equip: 'CritOnUse' },
        { nome: 'Crítico pesado', foco: 'Maximizar dano crítico para a Saraivada e a Balista', itens: [['CritGlasses', 7], ['CritDamage', 1], ['Syringe', 3], ['HealOnCrit', 2], ['SecondarySkillMagazine', 2], ['Hoof', 2], ['Feather', 1]], equip: 'CritOnUse' }
      ],
      dicas: ['Fique sempre em movimento; ela atira enquanto corre.', 'Cada ricochete da Glaive é uma chance de proc.', 'Com 10% de crítico a Saraivada já vale mais que a Rajada Lateral.'],
      poucoUsado: [
        { itens: ['HalfSpeedDoubleHealth'], motivo: 'Ela é frágil e sobrevive pela mobilidade. A vida extra não compensa ficar 50% mais lenta.' },
        { itens: ['LunarDagger'], motivo: 'Ela já tem a menor vida do jogo base; com Vidro Moldado qualquer golpe derruba.' },
        { itens: ['NearbyDamageBonus', 'Icicle', 'Thorns'], motivo: 'Ela ataca de longe e foge; itens de curta distância ou de levar dano quase nunca ativam.' },
        { itens: ['Mushroom'], motivo: 'Só cura parado, e ela vive em movimento.' }
      ]
    },
    Bandit: {
      dificuldade: 'Difícil', papel: 'Assassino de combos',
      resumo: 'O Bandido vive de ataques pelas costas (sempre críticos) e de abates com o revólver. O ciclo é: Bomba de Fumaça para ficar invisível, ir para trás do inimigo, descarregar a escopeta e finalizar com Apagar as Luzes, que reinicia todas as recargas se matar. Builds focam em velocidade de ataque, dano extra (Pé de Cabra) e itens que aproveitam críticos e sangramento.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'Burst', Secondary: 'Serrated Shiv', Utility: 'Smoke Bomb', Special: 'Lights Out' }, por: 'Escopeta + estilete à distância; Apagar as Luzes reinicia tudo ao matar.' },
        { nome: 'Escala no fim do jogo', hab: { Primary: 'Burst', Secondary: 'Serrated Dagger', Utility: 'Smoke Bomb', Special: 'Desperado' }, por: 'Desperado acumula dano permanente a cada abate durante a fase.' }
      ],
      builds: [
        { nome: 'Abate e reinício', foco: 'Dano alto para matar com o revólver e reiniciar recargas', itens: [['Syringe', 3], ['Crowbar', 3], ['Hoof', 2], ['SecondarySkillMagazine', 2], ['AttackSpeedOnCrit', 1], ['Bandolier', 2], ['CritDamage', 1], ['BleedOnHitAndExplode', 1]], equip: 'CritOnUse' },
        { nome: 'Hemorragia/sangramento', foco: 'Críticos pelas costas que espalham sangramento', itens: [['BleedOnHit', 3], ['Syringe', 3], ['CritGlasses', 2], ['BleedOnHitAndExplode', 1], ['DeathMark', 1], ['Hoof', 2], ['SecondarySkillMagazine', 2]], equip: 'CritOnUse' }
      ],
      dicas: ['Ataques pelas costas são sempre críticos — itens de crítico rendem em dobro.', 'Guarde o revólver para finalizar; abate = recargas zeradas.'],
      poucoUsado: [
        { itens: ['HalfSpeedDoubleHealth'], motivo: 'Ele precisa entrar e sair rápido para pegar inimigos pelas costas.' },
        { itens: ['Mushroom'], motivo: 'Só cura parado; o Bandido não fica parado.' }
      ]
    },
    'MUL-T': {
      dificuldade: 'Fácil', papel: 'Tanque agressivo',
      resumo: 'MUL-T tem a maior vida do jogo base e carrega dois equipamentos. A Pregadeira Automática dispara muito rápido, então ele é um dos melhores personagens para itens de chance ao acertar. Ele entra no meio dos inimigos com o Modo Transporte, atordoa com a Lata Explosiva e segura a pregadeira nos alvos.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'Auto-Nailgun', Secondary: 'Blast Canister', Utility: 'Transport Mode', Special: 'Power Mode' }, por: 'Modo Potência usa as duas armas ao mesmo tempo com armadura extra.' },
        { nome: 'Rajada contra elites', hab: { Primary: 'Rebar Puncher', Secondary: 'Blast Canister', Utility: 'Transport Mode', Special: 'Retool' }, por: 'Reequipar alterna Pregadeira (grupos) e Vergalhão (elites), com dois equipamentos.' }
      ],
      builds: [
        { nome: 'Pregadeira de procs', foco: 'Ataque rápido + todos os itens de chance ao acertar', itens: [['Syringe', 4], ['Crowbar', 2], ['Missile', 3], ['ChainLightning', 3], ['AttackSpeedOnCrit', 1], ['CritGlasses', 2], ['Hoof', 2], ['Bandolier', 1], ['Behemoth', 1]], equip: 'GoldGat' },
        { nome: 'Tanque', foco: 'Vida e armadura para ficar no meio da briga', itens: [['FlatHealth', 4], ['Bear', 3], ['Syringe', 3], ['Knurl', 1], ['Seed', 2], ['IncreaseHealing', 1], ['Missile', 2]], equip: 'Fruit' }
      ],
      dicas: ['Ele pode segurar dois equipamentos ao mesmo tempo.', 'Sem habilidade de mobilidade vertical: Pena Hopoo e Casco ajudam muito.'],
      poucoUsado: [
        { itens: ['HalfAttackSpeedHalfCooldowns'], motivo: 'A Pregadeira vive de velocidade de ataque; cortar pela metade derruba o dano e os procs.' },
        { itens: ['LunarBadLuck'], motivo: 'A build dele é de chances ao acertar; o azar da Pureza estraga os procs.' }
      ]
    },
    Engineer: {
      dificuldade: 'Fácil', papel: 'Defensor com torres',
      resumo: 'O Engenheiro joga por posicionamento: as torres herdam TODOS os seus itens, então cada item conta em dobro (ou triplo). O jogo é montar um "ninho" de duas torres Gauss perto do Teletransportador, cobrir com o Escudo-Bolha e minas. O Fungo Agitado é o item mais famoso dele, porque as torres ficam paradas e curam sem parar.',
      combos: [
        { nome: 'Ninho de torres', hab: { Primary: 'Bouncing Grenades', Secondary: 'Spider Mines', Utility: 'Bubble Shield', Special: 'TR12 Gauss Auto-Turret' }, por: 'Torres paradas + Fungo Agitado = defesa quase infinita no Teletransportador.' },
        { nome: 'Agressivo e móvel', hab: { Primary: 'Bouncing Grenades', Secondary: 'Pressure Mines', Utility: 'Thermal Harpoons', Special: 'TR58 Carbonizer Turret' }, por: 'Torres móveis seguem você e os arpões dão dano à distância.' }
      ],
      builds: [
        { nome: 'Ninho de torres', foco: 'Itens que as torres aproveitam paradas', itens: [['Mushroom', 3], ['Syringe', 4], ['BleedOnHit', 3], ['Missile', 2], ['ChainLightning', 2], ['SecondarySkillMagazine', 2], ['Icicle', 1], ['Bandolier', 1]], equip: 'Fruit' },
        { nome: 'Chances ao acertar', foco: 'Torres com muitos procs', itens: [['Syringe', 4], ['BleedOnHit', 3], ['CritGlasses', 3], ['Missile', 3], ['ChainLightning', 3], ['AttackSpeedOnCrit', 1], ['Clover', 1]], equip: 'CritOnUse' }
      ],
      dicas: ['Recoloque as torres depois de pegar itens novos — elas não atualizam sozinhas.', 'Itens de movimento NÃO servem para as torres paradas.'],
      poucoUsado: [
        { itens: ['Hoof', 'SprintBonus', 'SprintOutOfCombat', 'JumpBoost'], motivo: 'As torres ficam paradas, então itens de movimento só ajudam você, não o ninho. A comunidade prioriza outros itens.' },
        { itens: ['HealWhileSafe'], motivo: 'As torres estão sempre em combate, então a regeneração fora de combate quase nunca ativa nelas.' }
      ]
    },
    Artificer: {
      dificuldade: 'Média', papel: 'Maga de dano explosivo',
      resumo: 'A Artífice tem muito dano em rajadas, mas pouca mobilidade e recargas longas. Ela flutua no ar com o Traje ENV, queima alvos com Projéteis de Chamas e solta Nanobombas carregadas em grupos e elites. Itens de redução de recarga, cargas extras e os Anéis (Kjaro/Runald, que ativam com golpes fortes) são a base.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'Flame Bolt', Secondary: 'Charged Nano-Bomb', Utility: 'Snapfreeze', Special: 'Flamethrower' }, por: 'Lança-Chamas derrete chefes; Congelamento cria parede e executa inimigos congelados.' },
        { nome: 'Mobilidade', hab: { Primary: 'Plasma Bolt', Secondary: 'Cast Nano-Spear', Utility: 'Snapfreeze', Special: 'Ion Surge' }, por: 'Surto Iônico vira habilidade de mobilidade e a Nanolança congela em linha.' }
      ],
      builds: [
        { nome: 'Rajadas + Anéis', foco: 'Golpes fortes que ativam os Anéis', itens: [['SecondarySkillMagazine', 3], ['Syringe', 3], ['CritGlasses', 2], ['Hoof', 3], ['FireRing', 1], ['IceRing', 1], ['Bandolier', 1], ['AlienHead', 1], ['Clover', 1]], equip: 'Blackhole' },
        { nome: 'Sobrevivência', foco: 'Compensar a falta de mobilidade', itens: [['Hoof', 3], ['Feather', 2], ['Bear', 3], ['PersonalShield', 2], ['SecondarySkillMagazine', 2], ['UtilitySkillMagazine', 1], ['Syringe', 2]], equip: 'Jetpack' }
      ],
      dicas: ['Nunca solte a Nanobomba sem carregar em alvos importantes.', 'Casco de Bode do Paul é prioridade: ela não tem dash.'],
      poucoUsado: [
        { itens: ['NearbyDamageBonus', 'Icicle', 'Thorns'], motivo: 'Ela ataca de longe flutuando; itens de curta distância quase não ativam.' },
        { itens: ['HalfSpeedDoubleHealth'], motivo: 'Ela já não tem habilidade de mobilidade; ficar mais lenta a deixa muito exposta.' },
        { itens: ['Mushroom'], motivo: 'Só cura parado; ela precisa se reposicionar o tempo todo.' }
      ]
    },
    Mercenary: {
      dificuldade: 'Difícil', papel: 'Espadachim com invencibilidade',
      resumo: 'O Mercenário é corpo a corpo e usa várias habilidades com invencibilidade para entrar e sair dos inimigos. O ciclo é: 3º golpe da Espada Laser aplica Expor, e consumir o Expor com outra habilidade reduz recargas. Velocidade de ataque até uns 3–4 Seringas, cargas extras e cura por crítico são a base.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'Laser Sword', Secondary: 'Whirlwind', Utility: 'Blinding Assault', Special: 'Slicing Winds' }, por: 'Redemoinho mantém você no ar; Investida Ofuscante encadeia até 3 avanços.' },
        { nome: 'Explosão em alvo único', hab: { Primary: 'Laser Sword', Secondary: 'Rising Thunder', Utility: 'Focused Assault', Special: 'Eviscerate' }, por: 'Eviscerar deixa você invencível — botão de pânico contra chefes.' }
      ],
      builds: [
        { nome: 'Combo e cargas', foco: 'Mais usos das habilidades e mais dano de perto', itens: [['Syringe', 3], ['SecondarySkillMagazine', 3], ['NearbyDamageBonus', 2], ['Hoof', 2], ['HealOnCrit', 2], ['AttackSpeedOnCrit', 1], ['UtilitySkillMagazine', 1], ['Bandolier', 1], ['BossDamageBonus', 2]], equip: 'CritOnUse' }
      ],
      dicas: ['Mais de 3–4 Seringas deixa os combos rápidos demais para controlar.', 'Fique no ar contra chefes com o Redemoinho e pulo duplo.'],
      poucoUsado: [
        { itens: ['Mushroom'], motivo: 'Só cura parado; o Mercenário vive avançando.' },
        { itens: ['HalfSpeedDoubleHealth'], motivo: 'Ele depende de mobilidade e invencibilidade, não de vida.' }
      ]
    },
    REX: {
      dificuldade: 'Média', papel: 'Controle que gasta vida',
      resumo: 'REX gasta a própria vida para usar as habilidades mais fortes e se cura acertando inimigos. O jogo é enraizar grupos com o Crescimento Emaranhado, bombardear com sementes e curar entre os gastos. Por isso a Cura (Suporte de Rejuvenescimento) é o item mais importante, junto com vida máxima.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'DIRECTIVE: Inject', Secondary: 'Seed Barrage', Utility: 'Bramble Volley', Special: 'Tangling Growth' }, por: 'Enraíza grupos e cura para cada alvo atingido.' },
        { nome: 'Contra chefes', hab: { Primary: 'DIRECTIVE: Inject', Secondary: 'DIRECTIVE: Drill', Utility: 'DIRECTIVE: Disperse', Special: 'DIRECTIVE: Harvest' }, por: 'Colheita é melhor contra alvos únicos de muita vida.' }
      ],
      builds: [
        { nome: 'Cura e vida', foco: 'Gastar vida sem medo', itens: [['IncreaseHealing', 1], ['Knurl', 1], ['Infusion', 2], ['Seed', 2], ['FlatHealth', 3], ['Syringe', 3], ['Hoof', 2], ['DeathMark', 1]], equip: 'Fruit' },
        { nome: 'Abates em cadeia', foco: 'Grupos enraizados explodindo', itens: [['IgniteOnKill', 3], ['ExplodeOnDeath', 2], ['IncreaseHealing', 1], ['Syringe', 3], ['DeathMark', 1], ['Infusion', 2]], equip: 'Fruit' }
      ],
      dicas: ['Fique de olho na vida: as habilidades custam 15–25% da vida.', 'Itens que viram vida em escudo atrapalham a cura do REX.'],
      poucoUsado: [
        { itens: ['ShieldOnly'], motivo: 'Ele gasta vida nas habilidades e o escudo só volta depois de 7s sem dano; a wiki recomenda não usar.' },
        { itens: ['GoldOnHit'], motivo: 'As habilidades que custam vida contam como dano e fazem você perder ouro; a wiki recomenda não usar.' },
        { itens: ['HeadHunter'], motivo: 'Alguns poderes de elite viram vida em escudo, o que atrapalha a cura do REX.' },
        { itens: ['LunarDagger'], motivo: 'Com metade da vida, gastar vida nas habilidades fica arriscado demais.' }
      ]
    },
    Loader: {
      dificuldade: 'Média', papel: 'Lutadora de impulso',
      resumo: 'A Carregadora é uma das melhores do jogo: imune a dano de queda, ganha barreira ao bater e usa o gancho para se balançar pelo mapa. O truque é ganhar velocidade com o gancho e soltar a Manopla Carregada no pico, causando dano enorme. Itens de movimento aumentam o dano dela, e os Anéis ativam fácil com socos fortes.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'Knuckleboom', Secondary: 'Spiked Fist', Utility: 'Charged Gauntlet', Special: 'Thunderslam' }, por: 'Punho Espinhoso atordoa e puxa; Pancada Trovejante tem só 5s de recarga.' },
        { nome: 'Mobilidade máxima', hab: { Primary: 'Knuckleboom', Secondary: 'Grapple Fist', Utility: 'Charged Gauntlet', Special: 'M551 Pylon' }, por: 'Gancho puro para travessia e o Pilar para dano em área.' }
      ],
      builds: [
        { nome: 'Velocidade = dano', foco: 'Quanto mais rápido, mais forte a manopla', itens: [['Hoof', 4], ['NearbyDamageBonus', 3], ['Crowbar', 2], ['SecondarySkillMagazine', 2], ['Syringe', 2], ['FireRing', 1], ['IceRing', 1], ['FallBoots', 1], ['Clover', 1]], equip: 'Jetpack' }
      ],
      dicas: ['Solte a Manopla Carregada no pico da velocidade.', 'Ela é imune a dano de queda — H3AD-5T v2 combina muito.'],
      poucoUsado: [
        { itens: ['HalfSpeedDoubleHealth'], motivo: 'O dano dela vem da velocidade; ficar 50% mais lenta corta o dano da manopla.' },
        { itens: ['Mushroom'], motivo: 'Só cura parado; ela está sempre se balançando.' }
      ]
    },
    Acrid: {
      dificuldade: 'Média', papel: 'Envenenador corpo a corpo',
      resumo: 'Acrid espalha veneno (ou Praga) que causa dano baseado na vida do inimigo, então depende pouco de itens. O jogo é usar Epidemia num grupo, deixar o dano agir e entrar para finalizar com golpes e mordidas que curam. Itens de abate em cadeia (Gasolina, Fogo-Fátuo) e de efeitos negativos (Marca da Morte) combinam muito.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Passive: 'Blight', Primary: 'Vicious Wounds', Secondary: 'Ravenous Bite', Utility: 'Frenzied Leap', Special: 'Epidemic' }, por: 'Praga acumula; Mordida Voraz cura e executa; Salto Frenético reduz recarga por inimigo.' },
        { nome: 'Veneno clássico', hab: { Passive: 'Poison', Primary: 'Vicious Wounds', Secondary: 'Neurotoxin', Utility: 'Caustic Leap', Special: 'Epidemic' }, por: 'Veneno tira % da vida — ótimo contra chefes e inimigos tanques.' }
      ],
      builds: [
        { nome: 'Abates em cadeia', foco: 'Grupos envenenados explodindo', itens: [['IgniteOnKill', 3], ['ExplodeOnDeath', 2], ['ChainLightning', 2], ['Missile', 2], ['DeathMark', 1], ['BleedOnHit', 3], ['ArmorReductionOnHit', 1], ['Syringe', 2]], equip: 'Fruit' }
      ],
      dicas: ['Veneno não mata (deixa com 1 de vida); Praga mata.', 'Marca da Morte é fácil de ativar com Praga + sangramento.'],
      poucoUsado: [
        { itens: ['ShieldOnly'], motivo: 'As curas regenerativas do Acrid só curam vida; com Transcendência elas são perdidas.' },
        { itens: ['Mushroom'], motivo: 'Só cura parado; Acrid entra e sai das brigas.' }
      ]
    },
    Captain: {
      dificuldade: 'Média', papel: 'Controle e economia',
      resumo: 'O Capitão não tem mobilidade, mas tem Microrrobôs que abatem projéteis e sinalizadores que pedem ajuda da nave: cura, choque, recarga e até hackear baús de graça. O jogo é atirar com a escopeta em grupos, atordoar elites com o Taser e jogar as Sondas Orbitais no alvo atordoado. Sinalizadores vão no Teletransportador antes de ativar.',
      combos: [
        { nome: 'Solo (economia)', hab: { Primary: 'Vulcan Shotgun', Secondary: 'Power Tazer', Utility: 'Orbital Probe', Special: 'Orbital Supply Beacon', 'Sinalizador 1': 'Beacon: Hacking', 'Sinalizador 2': 'Beacon: Healing' }, por: 'Hackear dá itens de graça e a cura segura o Teletransportador.' },
        { nome: 'Controle', hab: { Primary: 'Vulcan Shotgun', Secondary: 'Power Tazer', Utility: 'Orbital Probe', Special: 'Orbital Supply Beacon', 'Sinalizador 1': 'Beacon: Hacking', 'Sinalizador 2': 'Beacon: Shocking' }, por: 'Choque imobiliza grupos para as Sondas acertarem.' }
      ],
      builds: [
        { nome: 'Escopeta de procs', foco: 'Muitos chumbos = muitos procs', itens: [['Syringe', 3], ['BleedOnHit', 3], ['ChainLightning', 2], ['Missile', 2], ['Hoof', 3], ['ArmorReductionOnHit', 1], ['Bandolier', 1], ['BleedOnHitAndExplode', 1], ['Clover', 1]], equip: 'CritOnUse' }
      ],
      dicas: ['Atordoe com o Taser e jogue as 3 Sondas no mesmo alvo.', 'Casco de Bode do Paul é essencial: ele não tem habilidade de mobilidade.'],
      poucoUsado: [
        { itens: ['HalfSpeedDoubleHealth'], motivo: 'Ele não tem habilidade de mobilidade; ficar mais lento é perigoso.' },
        { itens: ['Icicle', 'Thorns'], motivo: 'Funcionam melhor de perto; o Capitão atira e controla a distância.' }
      ]
    },
    Railgunner: {
      dificuldade: 'Média', papel: 'Atiradora de elite',
      resumo: 'A Atiradora de Trilho mata qualquer alvo prioritário de qualquer distância. A passiva converte TODA a chance de crítico em dano crítico, então itens de crítico viram dano puro. O jogo é mirar com a M99, acertar o ponto fraco brilhante e fazer a recarga ativa perfeita para +500% de dano no próximo tiro.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'XQR Smart Round System', Secondary: 'M99 Sniper', Utility: 'Concussion Device', Special: 'Supercharge' }, por: 'Supercarga derruba chefes; Concussão tem 2 cargas para fugir.' },
        { nome: 'Mais segura', hab: { Primary: 'XQR Smart Round System', Secondary: 'HH44 Marksman', Utility: 'Polar Field Device', Special: 'Cryocharge' }, por: 'Criocarga congela sem desativar as armas; HH44 atira rápido sem depender da recarga.' }
      ],
      builds: [
        { nome: 'Crítico = dano', foco: 'Tiros únicos enormes', itens: [['CritGlasses', 5], ['CritDamage', 1], ['Crowbar', 3], ['FireRing', 1], ['IceRing', 1], ['Syringe', 2], ['AttackSpeedOnCrit', 1], ['Clover', 1], ['SecondarySkillMagazine', 1]], equip: 'CritOnUse' }
      ],
      dicas: ['Acerte o ponto fraco: crítico garantido.', 'Cada tiro forte ativa os Anéis de Kjaro e Runald.'],
      poucoUsado: [
        { itens: ['HealOnCrit'], motivo: 'A chance de crítico dela vira dano crítico; ela só acerta críticos em pontos fracos, então a Foice quase não cura.' },
        { itens: ['NearbyDamageBonus', 'Icicle', 'Thorns'], motivo: 'Ela luta de muito longe; itens de curta distância quase nunca ativam.' },
        { itens: ['Mushroom'], motivo: 'Só cura parado.' }
      ]
    },
    'Void Fiend': {
      dificuldade: 'Média', papel: 'Duas formas',
      resumo: 'O Demônio do Vazio alterna entre a forma controlada (à distância, com lentidão) e a forma corrompida (de perto, dano enorme e +100 de armadura). A Corrupção sobe em combate e cai fora dele. Gerenciar a troca de formas é a habilidade principal. Ele já tem cura e armadura embutidas, então depende pouco de itens específicos.',
      combos: [
        { nome: 'Kit fixo', hab: { Primary: 'Drown', Secondary: 'Flood', Utility: 'Trespass', Special: 'Suppress' }, por: 'Ele não tem habilidades alternativas; o que muda é a forma corrompida.' }
      ],
      builds: [
        { nome: 'Velocidade de ataque + Anéis', foco: 'Raios fortes ativam os Anéis', itens: [['Syringe', 3], ['CritGlasses', 3], ['SecondarySkillMagazine', 2], ['AttackSpeedOnCrit', 1], ['FireRing', 1], ['IceRing', 1], ['Hoof', 2], ['IncreaseHealing', 1]], equip: 'Fruit' }
      ],
      dicas: ['Use o Suprimir cedo na forma normal para controlar a Corrupção.', 'Na forma corrompida, foque o alvo mais forte com o Afogar Corrompido.'],
      poucoUsado: [
        { itens: ['Crowbar', 'NearbyDamageBonus', 'FragileDamageBonus'], motivo: 'Aumentam o dano que o próprio Suprimir Corrompido causa em você.' }
      ]
    },
    Seeker: {
      dificuldade: 'Média', papel: 'Lutadora de suporte',
      resumo: 'A Buscadora luta a média distância e cura a si mesma e o time. Ela acumula Tranquilidade (até 7) para fortalecer tudo e, no máximo, pode reviver aliados. O ciclo é socar com o Soco Espiritual, usar a Espiral de Almas para ganhar barreira e meditar em cada luta. Cura e itens de curta distância rendem muito.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'Spirit Punch', Secondary: 'Soul Spiral', Utility: 'Sojourn', Special: 'Meditate' }, por: 'A barreira da Espiral compensa a vida gasta na Estadia; Meditar acumula Tranquilidade.' },
        { nome: 'Mais segura', hab: { Primary: 'Spirit Punch', Secondary: 'Unseen Hand', Utility: 'Reprieve', Special: 'Meditate' }, por: 'Mão Invisível cura à distância e Alívio cria um ciclone de cura.' }
      ],
      builds: [
        { nome: 'Suporte e dano de perto', foco: 'Curar o time e manter dano', itens: [['NearbyDamageBonus', 3], ['SecondarySkillMagazine', 2], ['IncreaseHealing', 1], ['Bandolier', 1], ['HealOnCrit', 2], ['ChainLightning', 2], ['Hoof', 2], ['Syringe', 3]], equip: 'Fruit' }
      ],
      dicas: ['Chegue a 7 de Tranquilidade o mais rápido possível em cada fase.', 'Estadia gasta vida — use a barreira da Espiral para compensar.'],
      poucoUsado: [
        { itens: ['ShieldOnly'], motivo: 'A força dela é curar; com Transcendência as curas não servem para você.' },
        { itens: ['HalfSpeedDoubleHealth'], motivo: 'Ela precisa se mover para meditar e aplicar curas no time.' }
      ]
    },
    'False Son': {
      dificuldade: 'Fácil', papel: 'Tanque corpo a corpo',
      resumo: 'O Falso Filho é lento, mas aguenta tudo. Ele escala com vida máxima: ganhar vida libera Crescimento (mais espinhos lunares e mais duração das habilidades) e alimenta a passiva. O jogo é avançar, aplicar Ruína Lunar com os Espinhos e esmagar com a clava carregada. Por isso a build é praticamente "pegue todo item de vida".',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'Club of the Forsaken', Secondary: 'Lunar Spikes', Utility: 'Step of the Brothers', Special: 'Laser of the Father' }, por: 'Espinhos aplicam Ruína; o Laser do Pai recarrega os espinhos.' },
        { nome: 'Rajada', hab: { Primary: 'Club of the Forsaken', Secondary: 'Lunar Stakes', Utility: "Meridian's Will", Special: 'Laser Burst' }, por: 'Rajada de Laser perfura e a Vontade do Meridiano triplica a passiva.' }
      ],
      builds: [
        { nome: 'Tudo em vida', foco: 'Vida máxima alimenta o Crescimento', itens: [['FlatHealth', 5], ['Infusion', 2], ['PersonalShield', 2], ['Knurl', 2], ['IncreaseHealing', 1], ['HalfSpeedDoubleHealth', 1], ['SecondarySkillMagazine', 2], ['BossDamageBonus', 2]], equip: 'Tonic' }
      ],
      dicas: ['Priorize vida nas lojas e impressoras.', 'Ombreira de Fluxo Pétreo dobra a vida — a lentidão dói menos nele.'],
      poucoUsado: [
        { itens: ['LunarDagger'], motivo: 'Ele escala com vida máxima; Vidro Moldado corta a vida pela metade e enfraquece o Crescimento.' }
      ]
    },
    CHEF: {
      dificuldade: 'Difícil', papel: 'Cozinheiro de combos',
      resumo: 'O CHEF combina habilidades: cobre os inimigos de óleo com o Glacear e queima com o Selar para muito dano. O cutelo (Picar) atravessa e volta, ativando procs nas duas direções. "Sim, CHEF!" potencializa a próxima habilidade. Abater com 2+ habilidades solta comida que cura.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'Dice', Secondary: 'Sear', Utility: 'Roll', Special: 'Yes, CHEF!' }, por: 'Sim, CHEF! deixa o Selar potencializado para derreter chefes.' },
        { nome: 'Óleo e fogo', hab: { Primary: 'Dice', Secondary: 'Sear', Utility: 'Oil Spill', Special: 'Glaze' }, por: 'Glacear espalha óleo; Selar incendeia tudo.' }
      ],
      builds: [
        { nome: 'Queimadura em área', foco: 'Óleo + fogo + abates em cadeia', itens: [['IgniteOnKill', 3], ['ExplodeOnDeath', 2], ['Syringe', 3], ['ChainLightning', 2], ['Missile', 2], ['SecondarySkillMagazine', 2], ['NearbyDamageBonus', 2], ['StrengthenBurn', 1]], equip: 'Molotov' }
      ],
      dicas: ['Segure o Picar para o cutelo voltar com dano dobrado.', 'Ele tem 0 de armadura: fique atento de perto.'],
      poucoUsado: [
        { itens: ['HalfSpeedDoubleHealth'], motivo: 'Ele luta de perto com 0 de armadura e precisa se mover para não apanhar.' },
        { itens: ['Mushroom'], motivo: 'Só cura parado.' }
      ]
    },
    Operator: {
      dificuldade: 'Média', papel: 'Comandante de drones',
      resumo: 'O Operador começa cada fase com 2 drones e comanda os drones para usar a Especial deles. Começa fraco e fica forte no fim, porque cada drone multiplica os procs dos itens. A comunidade prioriza comprar drones atiradores em vez de itens e usar o Protocolo de Ascensão para pular de drone em drone.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Primary: 'H3-11 OCR Custom', Secondary: 'CMD-SWARM', Utility: 'Ascent Protocol', Special: 'Amp Core', 'Drone 1': 'Gunner Drone Mk 2', 'Drone 2': 'Gunner Drone Mk 2' }, por: 'Dois drones atiradores; CMD-SWARM dá dano direto.' },
        { nome: 'Controle', hab: { Primary: 'H3-11 OCR Custom', Secondary: 'ADMIN-OVERRIDE', Utility: 'FIREWALL', Special: 'Ejection Core', 'Drone 1': 'Gunner Drone Mk 2', 'Drone 2': 'Healing Drone Mk 2' }, por: 'Núcleo de Ejeção joga inimigos para cima; drone de cura dá segurança.' }
      ],
      builds: [
        { nome: 'Exército de drones', foco: 'Drones mais fortes e procs', itens: [['DroneWeapons', 1], ['Syringe', 4], ['Crowbar', 2], ['ChainLightning', 2], ['Missile', 2], ['Hoof', 2], ['DeathMark', 1], ['AttackSpeedOnCrit', 1], ['HealOnCrit', 1]], equip: 'CritOnUse' }
      ],
      dicas: ['Compre drones atiradores sempre que puder.', 'Peças de Drone Sobressalentes é o item mais importante.'],
      poucoUsado: [
        { itens: ['Icicle', 'Thorns'], motivo: 'Ele fica longe e deixa os drones lutarem; itens de curta distância pouco ativam.' },
        { itens: ['Mushroom', 'HalfSpeedDoubleHealth'], motivo: 'Ele precisa pular de drone em drone; ficar parado ou lento atrapalha.' }
      ]
    },
    Drifter: {
      dificuldade: 'Média', papel: 'Acumuladora corpo a corpo',
      resumo: 'A Andarilha ganha Tralha batendo nos inimigos e gasta Tralha para pular recargas e criar itens temporários. Velocidade de ataque é a prioridade, porque gera mais Tralha. Ela também carrega Sucata de Item para ganhar bônus permanentes e pode ensacar monstros e interativos para arremessar.',
      combos: [
        { nome: 'Padrão', hab: { Primary: 'Blunt Force', Secondary: 'Junk Cube', Utility: 'Repossess', Special: 'Salvage' }, por: 'Cubo de Tralha ricocheteia em grupos; Salvar gera 4 itens temporários.' },
        { nome: 'Agressiva', hab: { Primary: 'Blunt Force', Secondary: 'Cleanup', Utility: 'Tornado Slam', Special: 'Tinker' }, por: 'Pancada Tornado acerta várias vezes e Remendar mexe com itens e interativos.' }
      ],
      builds: [
        { nome: 'Gerar Tralha', foco: 'Velocidade de ataque e dano corpo a corpo', itens: [['Syringe', 4], ['Crowbar', 2], ['NearbyDamageBonus', 2], ['Hoof', 2], ['SecondarySkillMagazine', 2], ['OutOfCombatArmor', 2], ['Duplicator', 1], ['Clover', 1]], equip: 'Fruit' }
      ],
      dicas: ['Duplicador Inferior é considerado o melhor item para ela.', 'Guarde Sucata de Item no inventário: dá bônus passivos.'],
      poucoUsado: [
        { itens: ['HalfAttackSpeedHalfCooldowns'], motivo: 'Velocidade de ataque é o que gera Tralha; cortar pela metade trava o kit dela.' }
      ]
    },
    Enforcer: {
      dificuldade: 'Média', papel: 'Bastião com escudo',
      resumo: 'O Executor levanta um escudo que bloqueia dano frontal e muda os ataques para a Postura Defensiva. O jogo mais comum é fincar um Ponto de Encontro (sinalizador que dá barreira) e segurar a posição com a escopeta. Builds de barreira combinam com a Proteção contra Surtos, que explode toda a barreira acumulada.',
      combos: [
        { nome: 'Âncora (padrão)', hab: { Primary: 'Trenchbroom', Secondary: 'Steel Protection', Utility: 'Shield Tackle', Special: 'Rally Point' }, por: 'Sinalizador dá barreira a todos dentro — forte em co-op.' },
        { nome: 'Linha de frente', hab: { Primary: 'Trenchbroom', Secondary: 'Steel Protection', Utility: 'Shield Tackle', Special: 'Crash Point' }, por: 'Ponto de Impacto é um mergulho de 700% com recarga curta.' },
        { nome: 'Barreira explosiva', hab: { Primary: 'Trenchbroom', Secondary: 'Surge Protection', Utility: 'Shield Tackle', Special: 'Rally Point' }, por: 'Acumule barreira e deixe a Proteção explodir tudo.' }
      ],
      builds: [
        { nome: 'Barreira e escudo', foco: 'Alimentar a Proteção contra Surtos', itens: [['BarrierOnKill', 4], ['PersonalShield', 3], ['BarrierOnOverHeal', 1], ['Seed', 2], ['Syringe', 2], ['Bear', 2]], equip: 'Fruit' },
        { nome: 'Investidas', foco: 'Mais cargas de Investida de Escudo', itens: [['UtilitySkillMagazine', 1], ['Syringe', 3], ['Hoof', 2], ['Crowbar', 2], ['Missile', 2], ['ChainLightning', 2]], equip: 'CritOnUse' }
      ],
      dicas: ['Escolha a secundária antes de pensar nos itens: cada uma quer itens diferentes.', 'Pós-combustor de Luz Sólida dá 2 cargas extras de Investida.'],
      poucoUsado: [
        { itens: ['LunarDagger'], motivo: 'Ele é um tanque que segura posição; cortar a vida pela metade vai contra o papel dele.' }
      ]
    },
    Acolyte: {
      dificuldade: 'Difícil', papel: 'Retalhadora que não se cura',
      resumo: 'A Acólita NÃO se cura: toda cura vira velocidade de ataque (com o Favor de N\'kuhana) ou vida recuperável (com a Graça). Por isso itens de cura viram itens de dano para ela. O jogo é jogar o Jarro de Almas num grupo, finalizar com golpes rápidos e usar o Sacrifício para juntar Convicções; com 7 ela invoca a Ladainha.',
      combos: [
        { nome: 'Padrão da comunidade', hab: { Passive: "N'kuhana's Favor", Primary: 'Blade Slice', Secondary: 'Soul Jar', Utility: 'Javelin', Special: 'Sacrifice', Litany: 'Dark Summons' }, por: 'Cura = velocidade de ataque; Jarro assombra grupos; Invocação Sombria transforma no Ceifador.' },
        { nome: 'Mais segura', hab: { Passive: "N'kuhana's Grace", Primary: 'Blade Slice', Secondary: 'Bola Throw', Utility: 'Blade Sling', Special: 'Sacrifice', Litany: 'Anima Echo' }, por: 'Graça é mais tranquila para iniciantes; Boleadeira é melhor contra chefes.' }
      ],
      builds: [
        { nome: 'Cura vira ataque', foco: 'Toda cura alimenta a velocidade de ataque', itens: [['Seed', 3], ['Syringe', 4], ['TriggerEnemyDebuffs', 1], ['Behemoth', 1], ['SanguineChalice', 1], ['BarrierOnOverHeal', 1], ['AlienHead', 1], ['ChainLightning', 2]], equip: 'Fruit' }
      ],
      dicas: ['Guarde uma carga do golpe rápido para desviar.', 'Use o Sacrifício em inimigos comuns para juntar Convicções.'],
      poucoUsado: [
        { itens: ['ShieldOnly'], motivo: 'Só dá escudo e as curas em % viram quase nada, matando os acúmulos do Favor; os guias mandam pular.' }
      ]
    },
    Heretic: {
      dificuldade: 'Média', papel: 'Forma secreta',
      resumo: 'A Herege não aparece no menu: você vira ela no meio da partida ao segurar os 4 itens lunares da Heresia ao mesmo tempo. Ela tem muita vida, mas perde vida sem parar, então vive de cura. O ciclo é usar o Desvanecer Sombrio sempre que puder, acumular Ruína com o Olhar Faminto e detonar com a Ruína.',
      combos: [
        { nome: 'Kit fixo', hab: { Primary: 'Hungering Gaze', Secondary: 'Slicing Maelstrom', Utility: 'Shadowfade', Special: 'Ruin' }, por: 'As habilidades vêm dos 4 itens da Heresia e acumulam com cópias.' }
      ],
      builds: [
        { nome: 'Heresia completa', foco: 'Os 4 itens + cura', itens: [['LunarPrimaryReplacement', 1], ['LunarSecondaryReplacement', 1], ['LunarUtilityReplacement', 1], ['LunarSpecialReplacement', 1], ['IncreaseHealing', 1], ['HealOnCrit', 2], ['PersonalShield', 2], ['Syringe', 3], ['FireRing', 1], ['IceRing', 1]], equip: 'Fruit' }
      ],
      dicas: ['Para liberar os 4 itens: desafio "Blockade Breaker" (matar 15 chefes numa partida).', 'Suporte de Rejuvenescimento dobra a cura do Desvanecer.'],
      poucoUsado: [
        { itens: ['LunarDagger', 'ShieldOnly'], motivo: 'Ela perde vida sem parar e vive de cura; cortar vida ou trocar vida por escudo a deixa sem sustento.' }
      ]
    }
  }
};
