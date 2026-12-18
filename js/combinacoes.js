/* Itens que não combinam entre si.
   tipo: 'impossivel' = o jogo não deixa ter os dois (corrupção do Vazio)
         'anula'      = um cancela ou estraga o efeito do outro
         'atrapalha'  = funciona, mas perde boa parte do valor
   a / b: ids de itens ou equipamentos. A regra vale nos dois sentidos, exceto 'impossivel',
   onde "a" é o item do Vazio que corrompe os de "b". */
(function () {
  const PROCS = ['Missile', 'ChainLightning', 'BleedOnHit', 'StickyBomb', 'StunChanceOnHit', 'BounceNearby', 'FireballsOnHit',
    'LightningStrikeOnHit', 'StunAndPierce', 'BleedOnHitVoid', 'ChainLightningVoid', 'SlowOnHitVoid', 'MeteorAttackOnHighDamage',
    'DreamDemon', 'CritGlassesVoid', 'VileCenser', 'Bandolier', 'GhostOnKill', 'BonusGoldPackOnKill', 'Squid', 'WyrmOnHit',
    'TriggerEnemyDebuffs', 'SanguineChalice'];
  const CURAS = ['Seed', 'HealOnCrit', 'Tooth', 'Medkit', 'Mushroom', 'HealWhileSafe', 'IncreaseHealing', 'TPHealingNova',
    'Plant', 'SiphonOnLowHealth', 'MushroomVoid', 'Stew'];
  const OURO = ['GoldOnHit', 'GoldOnHurt', 'BonusGoldPackOnKill', 'BarrageOnBoss', 'GoldenGoose', 'MultiShopCard', 'GoldGat', 'TreasureCache', 'FreeChest'];
  const EQUIP_RUINS_AUTO = ['Meteor', 'Recycle', 'BurnNearby', 'Tonic', 'BossHunter', 'HealAndRevive', 'FireBallDash', 'GoldGat', 'Gateway', 'CrippleWard', 'SpawnAltar'];
  const BOSS = ['Knurl', 'BeetleGland', 'TitanGoldDuringTP', 'SprintWisp', 'Pearl', 'ShinyPearl', 'NovaOnLowHealth', 'FireballsOnHit',
    'LightningStrikeOnHit', 'BleedOnHitAndExplode', 'SiphonOnLowHealth', 'RoboBallBuddy', 'ParentEgg', 'MinorConstructOnKill', 'MushShot', 'WispOnKill'];
  const VAZIO = 'Não dá para ter os dois: o item do Vazio corrompe (transforma) todas as cópias do item normal, inclusive as que você pegar depois.';

  window.COMBINACOES = [
    /* Corrupção do Vazio */
    { a: ['MissileVoid'], b: ['Missile'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['BearVoid'], b: ['Bear'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['MushroomVoid'], b: ['Mushroom'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['CritGlassesVoid'], b: ['CritGlasses'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['ExplodeOnDeathVoid'], b: ['ExplodeOnDeath'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['BleedOnHitVoid'], b: ['BleedOnHit'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['ChainLightningVoid'], b: ['ChainLightning'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['TreasureCacheVoid'], b: ['TreasureCache'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['CloverVoid'], b: ['Clover'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['SlowOnHitVoid'], b: ['SlowOnHit'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['EquipmentMagazineVoid'], b: ['EquipmentMagazine'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['ExtraLifeVoid'], b: ['ExtraLife'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['ElementalRingVoid'], b: ['IceRing', 'FireRing'], tipo: 'impossivel', motivo: VAZIO },
    { a: ['VoidMegaCrabItem'], b: BOSS, tipo: 'impossivel', motivo: 'A Zoé Recém-Eclodida corrompe TODOS os itens amarelos (de chefe): eles viram Zoé.' },

    /* Sorte */
    { a: ['LunarBadLuck'], b: PROCS, tipo: 'anula', motivo: 'Pureza deixa você azarado: cada chance é sorteada 2 vezes e fica a pior. Um item de 10% cai para 1%.' },
    { a: ['LunarBadLuck'], b: ['Clover'], tipo: 'anula', motivo: 'Um cancela o outro: o Trevo dá +1 de sorte e a Pureza −1. Juntos você fica sem sorte nem azar (e guarda só a redução de recarga).' },

    /* Transcendência: vida vira escudo, curas ficam inúteis */
    { a: ['ShieldOnly'], b: CURAS, tipo: 'anula', motivo: 'Com Transcendência você fica com 1 de vida e o resto vira escudo. Curas só curam vida, então quase não fazem nada.' },
    { a: ['ShieldOnly'], b: ['Knurl'], tipo: 'atrapalha', motivo: 'A vida extra vira escudo (ok), mas a regeneração do Nódulo é desperdiçada com Transcendência.' },

    /* Flor-Cadáver: cura vira cura lenta */
    { a: ['RepeatHeal'], b: ['Medkit', 'Tooth', 'HealingPotion', 'TPHealingNova', 'Plant', 'Fruit'], tipo: 'atrapalha', motivo: 'Flor-Cadáver espalha toda cura no tempo (no máximo 10% da vida por segundo). Curas grandes e instantâneas, que salvam em emergência, ficam lentas.' },

    /* Gesto dos Afogados: ativa o equipamento sozinho */
    { a: ['AutoCastEquipment'], b: EQUIP_RUINS_AUTO, tipo: 'anula', motivo: 'Gesto dos Afogados ativa o equipamento sozinho toda vez que recarrega. Esse equipamento machuca você, gasta recurso, é consumido ou precisa ser usado na hora certa.' },

    /* Ombreiras de fluxo */
    { a: ['HalfAttackSpeedHalfCooldowns'], b: ['Syringe', 'AttackSpeedOnCrit', 'AttackSpeedAndMoveSpeed', 'EnergizedOnEquipmentUse', 'WarCryOnMultiKill'], tipo: 'atrapalha', motivo: 'Ombreira de Fluxo Luminoso corta a velocidade de ataque pela metade, diminuindo o ganho desses itens.' },
    { a: ['HalfSpeedDoubleHealth'], b: ['Hoof', 'SprintBonus', 'SprintOutOfCombat', 'AttackSpeedAndMoveSpeed', 'MoveSpeedOnKill', 'JumpDamageStrike', 'SprintWisp', 'SprintDamage'], tipo: 'atrapalha', motivo: 'Ombreira de Fluxo Pétreo corta a velocidade de movimento pela metade, então itens de velocidade rendem bem menos.' },

    /* Ouro */
    { a: ['OnLevelUpFreeUnlock'], b: OURO, tipo: 'anula', motivo: 'Solidão Duradoura transforma todo ouro em experiência. Itens que dão ou gastam ouro ficam inúteis.' },

    /* Vida baixa */
    { a: ['LunarDagger'], b: ['FlatHealth', 'Pearl', 'Infusion', 'Knurl'], tipo: 'atrapalha', motivo: 'Vidro Moldado corta a vida máxima pela metade a cada cópia, então itens de vida rendem bem menos.' },

    /* Egocentrismo come itens */
    { a: ['LunarSun'], b: ['Clover', 'Behemoth', 'AlienHead', 'CritDamage', 'DroneWeapons', 'IncreaseHealing'], tipo: 'atrapalha', motivo: 'Egocentrismo transforma um item aleatório em Egocentrismo a cada minuto. Ele pode "comer" seus itens mais valiosos.' }
  ];

  /* Avisos de um item sozinho (aparecem no tooltip) */
  window.AVISOS_ITEM = {
    RandomlyLunar: 'Itens que você pegar depois podem virar Lunares.',
    RandomDamageZone: 'A Área de Poder também fortalece os inimigos.',
    MonstersOnShrineUse: 'Usar santuários invoca inimigos que ficam mais fortes com o tempo.',
    TransferDebuffOnHit: 'Reduz seus atributos até você passar o item para um inimigo.',
    FocusConvergence: 'A área do Teletransportador fica bem menor.',
    GoldOnHit: 'Você perde ouro ao levar dano.',
    LunarSun: 'Converte um item aleatório a cada minuto.'
  };
})();

/* Índice: para cada id, lista de { outros:[ids], tipo, motivo, corrompe:bool, corrompidoPor:bool } */
(function () {
  const idx = {};
  const add = (id, reg) => { (idx[id] = idx[id] || []).push(reg); };
  window.COMBINACOES.forEach(r => {
    r.a.forEach(id => add(id, { outros: r.b, tipo: r.tipo, motivo: r.motivo, corrompe: r.tipo === 'impossivel' }));
    r.b.forEach(id => add(id, { outros: r.a, tipo: r.tipo, motivo: r.motivo, corrompidoPor: r.tipo === 'impossivel' }));
  });
  window.conflitosDe = id => idx[id] || [];
})();
