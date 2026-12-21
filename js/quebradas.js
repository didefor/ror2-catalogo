/* Builds "quebradas": combinações famosas por serem fortes demais.
   para: null = funciona com qualquer personagem; ou o nome original do sobrevivente.
   Fontes: wiki, guias e fóruns (Steam, gameplay.tips, gamersdecide, thegamer, rogueranker), dez/2026. */
window.QUEBRADAS = [
  {
    id: 'boneca', nome: 'Boneca Amaldiçoada', para: null, foco: 'Abates infinitos',
    resumo: 'O equipamento "Me Perdoe, Por Favor" é uma boneca que ativa TODOS os seus efeitos de "ao abater" a cada 1 segundo, por 8 segundos, sem precisar matar ninguém. Com o Gesto dos Afogados ela é lançada sozinha sem parar, e cada item de abate vira dano em área constante.',
    como: ['Pegue o equipamento Me Perdoe, Por Favor.', 'Junte Gesto dos Afogados (ativa sozinho) e Células de Combustível / Catalisador para a boneca quase nunca parar.', 'Empilhe itens de abate: Adaga Cerimonial, Gasolina, Fogo-Fátuo, Relíquia Gélida, Broche de Topázio (barreira) e Infusão (vida).', 'Brainstalks e outros itens que exigem abater elite NÃO ativam com a boneca.'],
    itens: [['AutoCastEquipment', 2], ['EquipmentMagazine', 3], ['Talisman', 2], ['Dagger', 3], ['IgniteOnKill', 4], ['ExplodeOnDeath', 3], ['Icicle', 1], ['BarrierOnKill', 4], ['Infusion', 2], ['Tooth', 3]],
    equip: 'DeathProjectile',
    nota: 'Em fases avançadas as adagas se multiplicam tanto que podem travar PCs mais fracos. Antes a Expansão Crônica acumulava dano sem limite com a boneca; hoje ela tem teto (10 acúmulos +5 por cópia), então ajuda bem menos.',
    livre: 'Depende do equipamento e dos itens de abate, não das habilidades: rende igual com qualquer sobrevivente.'
  },
  {
    id: 'misseis', nome: 'Chuva de Mísseis', para: null, foco: 'Equipamento sem recarga',
    resumo: 'O Lança-Mísseis Descartável dispara 12 mísseis. Com o I.C.B.M. de Bolso cada míssil vira 3 (36 por uso) e com Gesto dos Afogados + Células de Combustível ele dispara sozinho o tempo todo. Você praticamente não precisa atirar.',
    como: ['Pegue o Lança-Mísseis Descartável.', 'Um I.C.B.M. de Bolso já triplica os mísseis; cópias extras só aumentam o dano.', 'Empilhe Gesto dos Afogados e Células de Combustível para a recarga ficar mínima.', 'Catalisador Vinculado à Alma reduz ainda mais a recarga a cada abate.'],
    itens: [['MoreMissile', 2], ['AutoCastEquipment', 3], ['EquipmentMagazine', 5], ['Talisman', 2], ['Missile', 3], ['EnergizedOnEquipmentUse', 2]],
    equip: 'CommandMissile',
    nota: 'Gesto + equipamento certo é considerado um dos combos mais fortes do jogo.',
    livre: 'Os mísseis saem do equipamento sozinhos: funciona igual com qualquer sobrevivente.'
  },
  {
    id: 'camarao', nome: 'Camarão + Transcendência', para: null, foco: 'Mísseis em todo golpe',
    resumo: 'O Camarão de Plasma dispara um míssil a cada acerto enquanto você tem escudo. A Transcendência transforma toda sua vida em escudo, então a condição fica sempre ativa. Com o I.C.B.M. cada míssil vira 3.',
    como: ['Pegue Transcendência para ter escudo o tempo todo.', 'Camarão de Plasma: um míssil por acerto (o dano cresce por cópia).', 'I.C.B.M. de Bolso triplica os mísseis.', 'Velocidade de ataque = mais mísseis. Itens de escudo ajudam a sobreviver.'],
    itens: [['ShieldOnly', 1], ['MissileVoid', 4], ['MoreMissile', 1], ['Syringe', 6], ['PersonalShield', 4], ['AttackSpeedOnCrit', 1], ['CritGlasses', 3]],
    equip: 'CritOnUse',
    nota: 'Lembre: Camarão corrompe todos os Mísseis AtG e curas quase não funcionam com Transcendência.',
    rendePouco: [
      { s: 'Railgunner', motivo: 'Dá poucos tiros. O Camarão solta um míssil por acerto, então quem acerta pouco solta poucos mísseis.' },
      { s: 'REX', motivo: 'As habilidades dele gastam vida, e com a Transcendência quase toda a sua vida vira escudo. Fica arriscado e confuso.' },
      { s: 'Loader', motivo: 'Socos lentos e de perto: poucos acertos por segundo e você fica no meio dos inimigos só com escudo.' }
    ]
  },
  {
    id: 'capacitor', nome: 'Raio Real Automático', para: null, foco: 'Raios de 3000%',
    resumo: 'O Capacitor Real derruba um raio de 3000% de dano que atordoa. Com Gesto dos Afogados e Células de Combustível ele cai sozinho a cada poucos segundos, matando elites e chefes sem você mirar.',
    como: ['Pegue o Capacitor Real.', 'Gesto dos Afogados faz ele disparar sozinho.', 'Células de Combustível e Catalisador para a recarga ficar mínima.', 'Corneta de Guerra dá velocidade de ataque a cada uso.'],
    itens: [['AutoCastEquipment', 3], ['EquipmentMagazine', 4], ['Talisman', 2], ['EnergizedOnEquipmentUse', 3]],
    equip: 'Lightning',
    nota: 'Guias consideram o Capacitor o melhor par do Gesto dos Afogados.',
    livre: 'O raio vem do equipamento: funciona igual com qualquer sobrevivente.'
  },
  {
    id: 'tonico', nome: 'Tônico Eterno', para: null, foco: 'Todos os atributos',
    resumo: 'O Tônico de Espinélio dá um bônus enorme em todos os atributos, mas pode deixar uma aflição quando acaba. Com recarga baixa o bastante (Gesto + Células), o efeito fica ativo o tempo todo.',
    como: ['Pegue o Tônico de Espinélio.', 'Gesto dos Afogados + Células de Combustível até a recarga ficar menor que a duração (20s).', 'Sem recarga suficiente, cada vez que o efeito acaba existe chance de Aflição do Tônico.'],
    itens: [['AutoCastEquipment', 2], ['EquipmentMagazine', 5], ['Talisman', 2], ['Syringe', 3], ['Hoof', 2]],
    equip: 'Tonic',
    nota: 'Arriscada no começo: se o efeito cair, as aflições se acumulam.',
    livre: 'É só o equipamento ligado o tempo todo: funciona com qualquer sobrevivente.'
  },
  {
    id: 'sangue', nome: 'Rio de Sangue', para: null, foco: 'Sangramento e explosões',
    resumo: 'Muita chance de crítico + Adagas Triplas + Estilhaça-Baço: todo crítico sangra, todo inimigo sangrando explode ao morrer e a explosão leva os vizinhos. Jogadores relatam "maximizar" o sangramento com ~10 Óculos, Estilhaça-Baço e ~10 Adagas.',
    como: ['Óculos do Fabricante de Lentes até perto de 100% de crítico.', 'Adagas Triplas até 100% de sangramento.', 'Estilhaça-Baço (amarelo do Senhor dos Imps) faz os sangrando explodirem.', 'Velocidade de ataque e Marca da Morte multiplicam o efeito.'],
    itens: [['CritGlasses', 10], ['BleedOnHit', 10], ['BleedOnHitAndExplode', 1], ['Syringe', 4], ['DeathMark', 1], ['HealOnCrit', 2]],
    equip: 'CritOnUse',
    nota: 'Funciona com qualquer um, melhor com quem ataca rápido.',
    rendePouco: [
      { s: 'Railgunner', motivo: 'O passivo dela troca chance de crítico por dano crítico, então o Estilhaça-Baço (sangra no crítico) quase nunca ativa.' },
      { s: 'Loader', motivo: 'Bate devagar: poucas chances de sangrar por segundo.' }
    ]
  },
  {
    id: 'vidro', nome: 'Canhão de Vidro', para: null, foco: 'Dano absurdo, vida mínima',
    resumo: 'Cada Vidro Moldado dobra seu dano base e corta a vida pela metade: 2 cópias = 4x o dano, 3 = 8x. Mata tudo num golpe, mas qualquer erro mata você. Só para quem joga com muito cuidado.',
    como: ['Empilhe Vidro Moldado (2 a 4).', 'Pé de Cabra, Cristal de Foco, Carregador Reserva e Óculos aumentam ainda mais o golpe.', 'Itens de defesa que não dependem de vida (Tempos Difíceis, Opala) ajudam.'],
    itens: [['LunarDagger', 3], ['Crowbar', 4], ['NearbyDamageBonus', 3], ['SecondarySkillMagazine', 3], ['CritGlasses', 4], ['Bear', 4], ['OutOfCombatArmor', 2]],
    equip: 'CritOnUse',
    nota: 'Combina com golpes fortes (Bandido, Atiradora de Trilho, Carregadora). Cuidado: desde a versão 1.0 o Vidro Moldado remove a proteção contra morte num golpe só.',
    rendePouco: [
      { s: 'Huntress', motivo: 'Já tem pouca vida e quase nenhuma defesa: com metade (ou um quarto) da vida morre de qualquer coisa.' },
      { s: 'Artificer', motivo: 'Também tem pouca vida e fica parada para mirar: vira alvo fácil.' },
      { s: 'Engineer', motivo: 'As torres copiam os itens, inclusive o Vidro Moldado, e passam a morrer com poucos tiros.' }
    ]
  },
  {
    id: 'fungo', nome: 'Fortaleza de Fungos', para: 'Engineer', foco: 'Imortal no Teletransportador',
    resumo: 'As torres do Engenheiro herdam todos os seus itens e ficam paradas, então o Fungo Agitado cura sem parar. Com várias cópias, você e as torres ficam praticamente imortais no Teletransportador.',
    como: ['Duas Torres Gauss TR12 paradas no Teletransportador.', 'Empilhe Fungo Agitado: a área de cura cresce e cura mais.', 'Adicione itens de procs (Adaga Tripla, Míssil, Ukulele): as torres disparam todos.', 'Relíquia Gélida e Arame Farpado completam a "fortaleza".'],
    itens: [['Mushroom', 10], ['BleedOnHit', 4], ['Missile', 2], ['ChainLightning', 2], ['Syringe', 4], ['Icicle', 1], ['Thorns', 2]],
    equip: 'Fruit',
    hab: { Primary: 'Bouncing Grenades', Secondary: 'Spider Mines', Utility: 'Bubble Shield', Special: 'TR12 Gauss Auto-Turret' },
    nota: 'O item favorito do Engenheiro: tem jogador que faz a partida inteira só com Fungos.'
  },
  {
    id: 'cacadora-crit', nome: 'Caçadora Crítica', para: 'Huntress', foco: 'Crítico + procs',
    resumo: 'A Saraivada dispara 6 flechas em vez de 3 quando é crítico. Com muito crítico e velocidade de ataque, cada flecha ativa itens de proc e de cura por crítico. Uma das builds mais simples e fortes da Caçadora.',
    como: ['Óculos primeiro, depois Seringa e Instintos Predatórios.', 'Foice do Ceifeiro dá cura a cada crítico.', 'Estilhaça-Baço + Adagas transformam críticos em explosões.', 'Égide e Suporte de Rejuvenescimento aumentam a sobrevivência.'],
    itens: [['CritGlasses', 9], ['Syringe', 5], ['AttackSpeedOnCrit', 2], ['HealOnCrit', 3], ['BleedOnHitAndExplode', 1], ['BleedOnHit', 3], ['SecondarySkillMagazine', 3], ['IncreaseHealing', 1], ['BarrierOnOverHeal', 1]],
    equip: 'CritOnUse',
    hab: { Primary: 'Flurry', Secondary: 'Laser Glaive', Utility: 'Phase Blink', Special: 'Ballista' },
    nota: 'Vidro de cristal: ela tem pouca vida, então foque em não apanhar.'
  },
  {
    id: 'mult-polylute', nome: 'Pregadeira Elétrica', para: 'MUL-T', foco: 'Raios em cadeia',
    resumo: 'A Pregadeira dispara muito rápido, e o Polialaúde acerta o mesmo inimigo várias vezes com raios a cada proc. Com muitas cópias, um segundo de pregadeira derruba um chefe do Teletransportador sozinho.',
    como: ['Pregadeira Automática + Modo Potência (as duas armas juntas).', 'Empilhe Polialaúde (corrompe os Ukuleles).', 'Velocidade de ataque e Trevo aumentam os procs.'],
    itens: [['ChainLightningVoid', 10], ['Syringe', 6], ['Clover', 2], ['AttackSpeedOnCrit', 1], ['CritGlasses', 3], ['Crowbar', 3]],
    equip: 'GoldGat',
    hab: { Primary: 'Auto-Nailgun', Secondary: 'Blast Canister', Utility: 'Transport Mode', Special: 'Power Mode' },
    nota: 'Relato de jogadores no fórum da Steam: 10 Polialaúdes + pregadeira "derretem" chefes.'
  },
  {
    id: 'cura-mata', nome: 'Cura que Mata', para: null, foco: 'Cura vira dano',
    resumo: 'A Opinião de N\'kuhana guarda toda cura que você recebe e, a cada 10% da vida máxima guardada, dispara uma caveira teleguiada (250% + 250% da energia guardada). Com Fungo Agitado curando sem parar e o Suporte de Rejuvenescimento dobrando a cura, as caveiras não param de sair, inclusive com a vida cheia.',
    como: ['Opinião de N\'kuhana: cada cópia aumenta a energia e o dano das caveiras.', 'Empilhe Fungo Agitado e fique parado (ótimo no teleportador).', 'Suporte de Rejuvenescimento dobra a cura, ou seja, o dobro de caveiras.', 'Égide transforma a cura que passa da vida cheia em barreira.', 'Itens de vida máxima (Knurl Titânico) deixam cada caveira mais forte.'],
    itens: [['NovaOnHeal', 3], ['Mushroom', 10], ['IncreaseHealing', 2], ['BarrierOnOverHeal', 2], ['Knurl', 3], ['Infusion', 2]],
    equip: 'PassiveHealing',
    nota: 'Brilha com o Engenheiro: as torres copiam os itens e fazem curas sobrepostas. Do Reddit (r/ror2): "2x Égide, 2x Opinião de N\'kuhana, 20 Fungos".',
    rendePouco: [
      { s: 'Mercenary', motivo: 'Joga se mexendo o tempo todo, e o Fungo Agitado só cura parado.' },
      { s: 'Loader', motivo: 'Também vive em movimento (gancho e socos), então o Fungo quase não liga.' },
      { s: 'Huntress', motivo: 'Joga correndo e tem pouca vida: cada caveira sai fraca, porque o dano depende da vida máxima.' }
    ]
  },
  {
    id: 'critico-curador', nome: 'Crítico Curador', para: null, foco: '100% de crítico + cura',
    resumo: 'Óculos até 100% de crítico: todo golpe é crítico. A Foice do Ceifeiro cura a cada crítico e os Instintos Predatórios dão velocidade de ataque a cada crítico, então você bate mais rápido e cura mais.',
    como: ['Óculos do Fabricante de Lentes: 10% de crítico cada.', 'Foice do Ceifeiro e Instintos Predatórios já dão 5% de crítico cada (só na 1ª cópia), então ~9 Óculos fecham 100%.', 'Depois de 100%, Óculos a mais não ajudam: troque por dano (Pé de Cabra, Seringa).'],
    itens: [['CritGlasses', 9], ['HealOnCrit', 4], ['AttackSpeedOnCrit', 3], ['Syringe', 4], ['Crowbar', 3]],
    equip: 'CritOnUse',
    nota: 'Funciona com qualquer um que ataque rápido. Do Reddit (r/ror2).',
    rendePouco: [
      { s: 'Railgunner', motivo: 'Chance de crítico vira dano crítico no passivo dela: a Foice e os Instintos quase não ativam.' },
      { s: 'Loader', motivo: 'Bate devagar, então cura e velocidade por crítico rendem pouco. A padrão dela é melhor.' }
    ]
  },
  {
    id: 'carregadora-um-toque', nome: 'Carregadora Um Toque', para: 'Loader', foco: 'Matar chefe num golpe',
    resumo: 'Manopla do Trovão + Pancada Trovejante (as duas habilidades alternativas) já batem muito forte. Com Vidro Moldado, Pé de Cabra e Cristal de Foco, um soco carregado apaga chefes.',
    como: ['Escolha Manopla do Trovão e Pancada Trovejante.', 'Vidro Moldado dobra o dano base a cada cópia (e corta a vida pela metade).', 'Pé de Cabra e Cristal de Foco somam no golpe de perto.', 'Tempos Difíceis e Placa Repulsora para sobreviver.'],
    itens: [['LunarDagger', 3], ['Crowbar', 6], ['NearbyDamageBonus', 4], ['Bear', 5], ['ArmorPlate', 5], ['Hoof', 2]],
    equip: 'CritOnUse',
    hab: { Primary: 'Knuckleboom', Secondary: 'Spiked Fist', Utility: 'Thunder Gauntlet', Special: 'Thunderslam' },
    nota: 'O post antigo do Reddit diz que a proteção contra golpe único salvava quem usava Vidro Moldado. Desde a versão 1.0 o Vidro Moldado REMOVE essa proteção: qualquer golpe forte pode te matar.'
  },
  {
    id: 'cafeinador', nome: 'Máquina de Refrigerante Explosiva', para: null, foco: 'Fogos e polvos a cada compra',
    resumo: 'A máquina do Cafeinador Remoto conta como um interativo: cada latinha comprada dispara o Pacote de Fogos de Artifício e invoca uma Torre de Pólipo de Lula. Usando a máquina várias vezes você enche o mapa de fogos e polvos, e os Mísseis AtG somam ainda mais.',
    como: ['Equipamento: Cafeinador Remoto. A máquina cai do céu (dano em área) e vende latinhas a $5 cada, até 12 vezes.', 'Pacote de Fogos de Artifício: 8 fogos por compra (+4 por cópia).', 'Pólipo de Lula: uma torre por compra.', 'Mísseis AtG e itens de proc ajudam os fogos a matar.', 'Fica melhor nas fases avançadas, quando sobra ouro para comprar várias latinhas.'],
    itens: [['Firework', 6], ['Squid', 4], ['Missile', 3], ['EquipmentMagazine', 2]],
    equip: 'VendingMachine',
    nota: 'Também funciona com qualquer interativo (baús, barris, santuários). Do Reddit (r/riskofrain).',
    livre: 'Tudo vem do equipamento e das compras: funciona com qualquer sobrevivente.'
  },
  {
    id: 'goobo', nome: 'Exército de Goobos', para: null, foco: 'Até 3 clones gigantes',
    resumo: 'O Goobo Jr. cria um clone de gosma seu com 300% do seu dano e da sua vida, por 30 segundos. Com Gesto dos Afogados ele é lançado sozinho, e você pode ter até 3 clones ao mesmo tempo. Eles chamam a atenção dos inimigos e usam suas habilidades.',
    como: ['Equipamento: Goobo Jr.', 'Gesto dos Afogados para usar sozinho; com 5 Gestos o efeito fica praticamente permanente.', 'Células de Combustível e Catalisador para a recarga ficar ainda menor.', 'Os clones NÃO copiam seus itens: o forte deles é o próprio dano base.'],
    itens: [['AutoCastEquipment', 5], ['EquipmentMagazine', 3], ['Talisman', 2]],
    equip: 'GummyClone',
    nota: 'Divertida com a Atiradora de Trilho: os clones acertam tiros pelo mapa inteiro. Do Reddit (r/riskofrain).',
    livre: 'Os clones usam as suas habilidades, então servem para qualquer um. Rende mais com quem tem ataque forte de longe.'
  },
  {
    id: 'multiplicadores', nome: 'Multiplicadores de Dano', para: null, foco: 'Bônus que se multiplicam',
    resumo: 'Bônus de dano de ITENS DIFERENTES se multiplicam entre si; cópias do MESMO item só se somam. Por isso vale mais ter um pouco de cada: Pé de Cabra, Cristal de Foco, Balas Perfurantes, Relógio Delicado e Marca da Morte, com Óculos para crítico.',
    como: ['Pegue vários itens de dano diferentes em vez de muitas cópias de um só.', 'Exemplo do Reddit: dois Relógios = 1,2 + 1,2 = 1,4x; um Relógio e uma Bala Perfurante = 1,2 × 1,2 = 1,44x.', 'Óculos até 100% de crítico dobram tudo de novo.', 'Relógio Delicado quebra se sua vida cair abaixo de 25%: jogue com cuidado.'],
    itens: [['Crowbar', 4], ['NearbyDamageBonus', 4], ['BossDamageBonus', 4], ['FragileDamageBonus', 5], ['DeathMark', 1], ['CritGlasses', 10]],
    equip: 'CritOnUse',
    nota: 'Funciona com qualquer personagem. Do Reddit (r/riskofrain).',
    rendePouco: [
      { s: 'Railgunner', motivo: 'Os Óculos viram dano crítico no passivo dela, não chance de crítico. Troque os Óculos por mais itens de dano diferentes.' }
    ]
  },
  {
    id: 'carregadora-arame', nome: 'Carregadora em Chamas', para: 'Loader', foco: 'Dano por levar dano',
    resumo: 'A Tintura do Fogo do Inferno queima você e os inimigos em volta. Cada vez que você leva dano (inclusive da queimadura), o Arame Farpado dispara nos inimigos próximos. Com Gesto dos Afogados a tintura fica sempre ativa, e a Carregadora aguenta bem por causa da barreira.',
    como: ['Equipamento: Tintura do Fogo do Inferno.', 'Gesto dos Afogados e Células de Combustível para ela ficar ligada o tempo todo.', 'Arame Farpado: cada dano recebido vira dano em área.', 'Placa Repulsora, Plânula e Tempos Difíceis seguram o dano que você mesmo causa.'],
    itens: [['Thorns', 5], ['AutoCastEquipment', 3], ['EquipmentMagazine', 3], ['ArmorPlate', 5], ['ParentEgg', 3], ['Bear', 4]],
    equip: 'BurnNearby',
    hab: { Primary: 'Knuckleboom', Secondary: 'Grapple Fist', Utility: 'Charged Gauntlet', Special: 'M551 Pylon' },
    nota: 'Do Reddit (r/riskofrain).'
  }
];
