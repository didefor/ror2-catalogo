/* Itens que combinam bem (sinergias que a comunidade usa junto).
   Fontes: guias de sinergia (gameplay.tips), fóruns Steam/Reddit e Wiki, dez/2026.
   a / b: ids de itens ou equipamentos. A regra vale nos dois sentidos.
   foco: rótulo curto do que a combinação melhora. */
(function () {
  const VEL_ATAQUE = ['Syringe', 'AttackSpeedOnCrit', 'AttackSpeedAndMoveSpeed', 'EnergizedOnEquipmentUse', 'AttackSpeedPerNearbyAllyOrEnemy'];
  const PROCS = ['Missile', 'ChainLightning', 'BleedOnHit', 'StickyBomb', 'BounceNearby', 'StunChanceOnHit', 'FireballsOnHit', 'LightningStrikeOnHit',
    'StunAndPierce', 'BleedOnHitVoid', 'ChainLightningVoid', 'SlowOnHitVoid', 'MeteorAttackOnHighDamage', 'DreamDemon'];
  const CRIT = ['CritGlasses'];
  const NO_CRIT = ['HealOnCrit', 'AttackSpeedOnCrit', 'BleedOnHitAndExplode', 'CritDamage'];
  const AO_ABATER = ['IgniteOnKill', 'ExplodeOnDeath', 'Dagger', 'Tooth', 'GhostOnKill', 'Bandolier', 'Infusion', 'WarCryOnMultiKill', 'BarrierOnKill',
    'IncreaseDamageOnMultiKill', 'MoveSpeedOnKill', 'BonusGoldPackOnKill', 'Icicle', 'TriggerEnemyDebuffs'];
  const CURAS = ['Seed', 'HealOnCrit', 'Mushroom', 'Medkit', 'Tooth', 'Knurl', 'HealWhileSafe', 'TPHealingNova', 'Plant', 'Stew', 'SiphonOnLowHealth', 'SanguineChalice'];
  const DEBUFFS = ['BleedOnHit', 'IgniteOnKill', 'SlowOnHit', 'IceRing', 'FireRing', 'ArmorReductionOnHit', 'CrippleWard', 'HeadHunter', 'StrengthenBurn', 'PermanentDebuffOnHit', 'Molotov'];
  const EQUIP_RECARGA = ['EquipmentMagazine', 'AutoCastEquipment', 'Talisman'];
  const MOVIMENTO = ['Hoof', 'SprintBonus', 'SprintOutOfCombat', 'AttackSpeedAndMoveSpeed', 'MoveSpeedOnKill', 'SpeedBoostPickup', 'JumpBoost'];
  const ESCUDO = ['PersonalShield', 'Phasing', 'LunarUtilityReplacement', 'ShieldBooster', 'MissileVoid'];
  const EXPLOSAO = ['FireRing', 'IceRing', 'ElementalRingVoid', 'GoldenGoose', 'MeteorAttackOnHighDamage'];

  window.SINERGIAS = [
    { a: VEL_ATAQUE, b: PROCS, foco: 'Dano por procs', motivo: 'Mais ataques por segundo = mais chances de disparar os itens "ao acertar". É a base das builds de procs (ex.: Caçadora, Comando, MUL-T).' },
    { a: ['Clover'], b: PROCS.concat(AO_ABATER.filter(x => ['Bandolier', 'GhostOnKill', 'BonusGoldPackOnKill'].includes(x))), foco: 'Chance', motivo: 'O Trevo sorteia de novo as chances e fica com o melhor resultado: um item de 10% vira 19%, um de 25% vira ~44%.' },
    { a: CRIT, b: NO_CRIT, foco: 'Crítico', motivo: 'Esses itens só funcionam (ou funcionam muito melhor) com acertos críticos. Óculos e HUD Ocular aumentam quantas vezes eles ativam.' },
    { a: ['CritOnUse'], b: NO_CRIT, foco: 'Crítico', motivo: 'O HUD Ocular dá 100% de crítico por 8s: todos os itens de crítico ativam em todo golpe nesse tempo.' },
    { a: ['FireRing'], b: ['IceRing'], foco: 'Golpes fortes', motivo: 'Quando um Anel ativa, o outro ativa junto no mesmo golpe.' },
    { a: ['ChainLightning', 'BounceNearby', 'ShockNearby'], b: PROCS.concat(['ChainLightning', 'BounceNearby']), foco: 'Cadeia de procs', motivo: 'Ukulele, Gancho de Carne e Bobina de Tesla acertam vários inimigos e também podem disparar outros itens "ao acertar", criando reações em cadeia.' },
    { a: ['EnergizedOnEquipmentUse'], b: EQUIP_RECARGA, foco: 'Velocidade de ataque', motivo: 'Reduzir a recarga do equipamento deixa a Corneta de Guerra ativa quase o tempo todo.' },
    { a: EQUIP_RECARGA, b: ['CritOnUse', 'Fruit', 'Blackhole', 'BFG', 'Saw', 'Molotov', 'CommandMissile', 'Lightning', 'GainArmor', 'LifestealOnHit', 'TeamWarCry', 'DeathProjectile'], foco: 'Equipamento', motivo: 'Menos recarga do equipamento = usar o equipamento muito mais vezes por luta.' },
    { a: ['GoldGat'], b: ['BonusGoldPackOnKill', 'GoldOnHit', 'GoldOnHurt'], foco: 'Ouro', motivo: 'O Financiador Coletivo gasta ouro por bala; esses itens dão ouro durante a luta para manter a arma atirando.' },
    { a: ['ExecuteLowHealthElite'], b: ['KillEliteFrenzy', 'HeadHunter', 'MinorConstructOnKill', 'ItemDropChanceOnKill'], foco: 'Abater elites', motivo: 'A Guilhotina mata elites mais rápido, ativando com mais frequência os itens que dependem de abater elites.' },
    { a: ['BarrierOnOverHeal', 'NovaOnHeal', 'IncreaseHealing'], b: CURAS, foco: 'Cura', motivo: 'Égide transforma o excesso de cura em barreira, a Opinião de N\'kuhana transforma cura em dano e o Suporte de Rejuvenescimento dobra toda cura.' },
    { a: ['IncreaseHealing'], b: ['BarrierOnOverHeal', 'NovaOnHeal'], foco: 'Cura', motivo: 'O Suporte dobra a cura, alimentando ainda mais a barreira da Égide e os crânios da Opinião de N\'kuhana.' },
    { a: ['ArmorReductionOnHit'], b: VEL_ATAQUE, foco: 'Dano', motivo: 'A Justiça Esmagadora precisa de 5 golpes no mesmo inimigo; mais velocidade de ataque ativa ela mais rápido.' },
    { a: ['ShieldOnly'], b: ESCUDO, foco: 'Escudo', motivo: 'Com Transcendência sua vida é escudo: itens de escudo somam mais e Kit Furtivo/Passos da Heresia dão tempo para o escudo recarregar.' },
    { a: ['BurnNearby'], b: ['Thorns', 'Bear', 'ArmorPlate', 'Infusion'], foco: 'Tintura Infernal', motivo: 'A queimadura em você ativa o Arame Farpado; Tempos Difíceis e a Placa Repulsiva reduzem o dano em você e a Infusão aumenta o dano da Tintura (baseado na vida).' },
    { a: ['Blackhole'], b: ['IgniteOnKill', 'ExplodeOnDeath', 'WarCryOnMultiKill', 'Dagger'], foco: 'Ao abater', motivo: 'O Cubo Primordial junta os inimigos: os efeitos de abate acertam todos de uma vez.' },
    { a: ['DeathMark'], b: DEBUFFS, foco: 'Efeitos negativos', motivo: 'A Marca da Morte precisa de 4+ efeitos negativos no inimigo; cada um desses itens aplica um efeito diferente.' },
    { a: ['BleedOnHit'], b: ['BleedOnHitAndExplode', 'SanguineChalice', 'TriggerEnemyDebuffs', 'GhostBlades'], foco: 'Sangramento', motivo: 'Sangramento em massa: o Estilhaça-Baço faz os inimigos sangrando explodirem; Cálice cura com o sangramento; Espinho Nocivo espalha para outros inimigos.' },
    { a: ['StrengthenBurn'], b: ['IgniteOnKill', 'Molotov', 'FireRing', 'EliteFireEquipment', 'WyrmOnHit'], foco: 'Fogo', motivo: 'O Tanque de Ignição quadruplica o dano de todos os efeitos de incêndio.' },
    { a: ['MoreMissile'], b: ['Missile', 'MissileVoid', 'CommandMissile', 'DroneWeapons', 'BarrageOnBoss'], foco: 'Mísseis', motivo: 'O I.C.B.M. de Bolso faz todo item de míssil disparar 2 mísseis a mais (o triplo).' },
    { a: ['Bandolier'], b: ['SecondarySkillMagazine', 'UtilitySkillMagazine', 'EquipmentMagazineVoid'], foco: 'Recargas', motivo: 'A Bandoleira reinicia todas as recargas — e com cargas extras você ganha vários usos de uma vez.' },
    { a: ['AlienHead', 'LunarBadLuck'], b: ['SecondarySkillMagazine', 'UtilitySkillMagazine', 'EquipmentMagazineVoid', 'IncreasePrimaryDamage'], foco: 'Recargas', motivo: 'Recarga menor + cargas extras = habilidades disponíveis quase o tempo todo.' },
    { a: ['FallBoots'], b: ['Feather', 'JumpBoost', 'RechargeableJump', 'MushShot'], foco: 'Queda', motivo: 'Mais pulos e mais altura = quedas maiores, e a explosão do H3AD-5T v2 cresce com a altura da queda.' },
    { a: ['NearbyDamageBonus', 'Icicle'], b: ['Crowbar', 'Thorns', 'Mushroom'], foco: 'Corpo a corpo', motivo: 'Itens de curta distância se somam para personagens que lutam colados nos inimigos.' },
    { a: MOVIMENTO, b: ['SprintWisp', 'SprintDamage', 'JumpDamageStrike', 'PhysicsProjectile', 'SprintArmor'], foco: 'Velocidade', motivo: 'Esses itens ficam mais fortes quanto mais rápido você se move.' },
    { a: ['Squid', 'DroneBackup', 'BeetleGland', 'RoboBallBuddy', 'MinorConstructOnKill'], b: ['DroneWeapons', 'TeamWarCry', 'WardOnLevel'], foco: 'Aliados', motivo: 'Itens que melhoram aliados (drones, frenesi, estandarte) rendem mais quando você tem vários ajudantes.' },
    { a: EXPLOSAO, b: ['Crowbar', 'CritDamage', 'LunarDagger', 'FragileDamageBonus'], foco: 'Golpes fortes', motivo: 'Itens que ativam em golpes acima de 400% ficam mais fáceis de ativar com mais dano por golpe.' },
    { a: ['BarrierOnKill', 'BarrierOnCooldown', 'BarrierOnOverHeal'], b: ['ShieldBooster', 'PersonalShield'], foco: 'Defesa', motivo: 'Barreira e escudo se somam como camadas de vida extra.' }
  ];
})();

/* Índice: para cada id, lista de { outros:[ids], foco, motivo } */
(function () {
  const idx = {};
  const add = (id, reg) => { (idx[id] = idx[id] || []).push(reg); };
  window.SINERGIAS.forEach(r => {
    r.a.forEach(id => add(id, { outros: r.b.filter(x => x !== id), foco: r.foco, motivo: r.motivo }));
    r.b.forEach(id => add(id, { outros: r.a.filter(x => x !== id), foco: r.foco, motivo: r.motivo }));
  });
  window.sinergiasDe = id => (idx[id] || []).filter(r => r.outros.length);
})();
