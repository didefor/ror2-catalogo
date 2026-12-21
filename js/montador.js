/* Montador de build: escolha de sobrevivente, habilidades, itens e cálculo de atributos. */
(function () {
  'use strict';
  const D = window.RORDATA, T = window.TXT, B = window.BUILDS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const ITEM = Object.fromEntries(D.items.map(x => [x.id, x]));
  const EQUIP = Object.fromEntries(D.equipment.map(x => [x.id, x]));
  const SLOTS = [['Passive', 'Passiva'], ['Primary', 'Primária'], ['Secondary', 'Secundária'], ['Utility', 'Utilitária'], ['Special', 'Especial'], ['Litany', 'Ladainha']];
  const ESCOLHIVEIS = D.items.filter(x => !/Untiered|Unused/.test(x.rarity) && !/Consumed|Scrap(White|Green|Red|Yellow)$|^Page|^Master|^Power(Pyramid|Cube)$|ArtifactKey|HelpWake|TonicAffliction/.test(x.id));
  const EQ_ESCOLHIVEIS = D.equipment.filter(x => !/Consumed|QuestVolatileBattery/.test(x.id));

  let U; // helpers da app (definidos em app.js)
  /* "Sobrevivente" genérico da build livre: atributos base do Comando, sem habilidades */
  const LIVRE = { name: 'Livre', livre: true, pt: { name: 'Build livre' }, img: null, dlc: null,
    hp: 110, hpl: 33, dmg: 12, dmgl: 2.4, regen: 1, regenl: 0.2, speed: 7, armor: 0, skills: [], skins: [] };
  const acharSurv = slug => slug === 'livre' ? LIVRE : D.survivors.find(x => U.slug(x.name) === slug);
  let st = null; // estado atual: { s, slug, hab:{linha:key}, inv:{id:n}, equip, nivel, passo }

  /* ---------- Estado <-> URL ---------- */
  function linhas(s) {
    const subs = new Set(B.subHabilidades);
    const out = [];
    SLOTS.forEach(([t, nome]) => {
      const ks = s.skills.filter(k => k.type === t && !subs.has(k.key));
      if (ks.length) out.push({ id: t, nome, opcoes: ks });
    });
    (B.linhasExtras[s.name] || []).forEach(([nome, keys]) => out.push({ id: nome, nome, opcoes: keys.map(k => s.skills.find(x => x.key === k)).filter(Boolean) }));
    return out;
  }
  function padraoHab(s) {
    const h = {};
    linhas(s).forEach(l => { h[l.id] = l.opcoes[l.id === 'Sinalizador 2' || l.id === 'Drone 2' ? Math.min(1, l.opcoes.length - 1) : 0].key; });
    return h;
  }
  function paraURL() {
    const ls = linhas(st.s);
    const h = ls.map(l => Math.max(0, l.opcoes.findIndex(o => o.key === st.hab[l.id]))).join('');
    const i = Object.entries(st.inv).filter(([, n]) => n > 0).map(([id, n]) => n > 1 ? `${id}*${n}` : id).join('.');
    const q = new URLSearchParams();
    q.set('h', h); if (i) q.set('i', i); if (st.equip) q.set('e', st.equip); if (st.nivel !== 1) q.set('n', st.nivel); if (st.abates !== 1000) q.set('k', st.abates); if (st.passo === 2) q.set('p', '2');
    return `#/montar/${st.slug}?${q.toString()}`;
  }
  function deURL(s, slug, query) {
    const q = new URLSearchParams(query || '');
    const ls = linhas(s);
    const hab = padraoHab(s);
    const h = q.get('h');
    if (h) ls.forEach((l, i) => { const k = l.opcoes[+h[i]]; if (k) hab[l.id] = k.key; });
    const inv = {};
    (q.get('i') || '').split('.').filter(Boolean).forEach(p => { const [id, n] = p.split('*'); if (ITEM[id]) inv[id] = Math.max(1, Math.min(999, +n || 1)); });
    const e = q.get('e');
    return { s, slug, hab, inv, equip: EQUIP[e] ? e : '', nivel: Math.max(1, Math.min(99, +q.get('n') || 1)), abates: q.has('k') ? Math.max(0, Math.min(100000, +q.get('k') || 0)) : 1000, passo: q.get('p') === '2' ? 2 : 1 };
  }
  function salvarURL() {
    history.replaceState(null, '', paraURL());
    try { localStorage.setItem('ror2-ultima-' + st.slug, paraURL()); } catch (e) { /* sem armazenamento */ }
  }
  function lerSalvas() { try { return JSON.parse(localStorage.getItem('ror2-builds') || '[]'); } catch (e) { return []; } }
  function gravarSalvas(l) { try { localStorage.setItem('ror2-builds', JSON.stringify(l)); return true; } catch (e) { return false; } }

  /* ---------- Cálculo de atributos ---------- */
  const N = id => st.inv[id] || 0;
  const hip = (p, n) => 1 - 1 / (1 + p * n); // hiperbólico
  const comSorte = (p, sorte) => { p = Math.min(1, Math.max(0, p)); return sorte >= 0 ? 1 - Math.pow(1 - p, 1 + sorte) : Math.pow(p, 1 - sorte); };

  function calcular() {
    const s = st.s, L = st.nivel;
    const nv = (base, por) => (base || 0) + (por || 0) * (L - 1);
    const shiny = N('ShinyPearl') * 0.10;
    const R = {}; const cond = []; const notas = [];

    // Vida
    let vidaBase = nv(s.hp, s.hpl);
    const infusao = Math.min(st.abates * N('Infusion'), 100 * N('Infusion'));
    let vidaFlat = 25 * N('FlatHealth') + 40 * N('Knurl') + 50 * N('CookedSteak') + infusao;
    let vidaMult = 1 + 0.10 * N('Pearl') + shiny + 1.0 * N('HalfSpeedDoubleHealth') + 0.05 * N('CookedSteak');
    let vida = (vidaBase + vidaFlat) * vidaMult * Math.pow(0.5, N('LunarDagger'));
    if (N('HexCurse')) vida *= Math.pow(0.7, N('HexCurse'));
    let escudo = vida * (0.08 * N('PersonalShield') + (N('MissileVoid') ? 0.10 : 0) + (N('ShieldBooster') ? 0.04 : 0));
    if (N('ShieldOnly')) { const t = vida * (1 + 0.5 + 0.25 * (N('ShieldOnly') - 1)); escudo += t - 1; vida = 1; notas.push('Transcendência: quase toda a vida vira escudo que regenera.'); }
    R.vida = [vidaBase, vida]; R.escudo = [0, escudo];
    if (N('Infusion')) notas.push(`Infusão: +${infusao} de vida com ${st.abates.toLocaleString('pt-BR')} abates (cada abate dá +${N('Infusion')}; máximo +${100 * N('Infusion')}, atingido em 100 abates).`);

    // Regeneração
    const regenBase = nv(s.regen, s.regenl);
    R.regen = [regenBase, (regenBase + 1.6 * N('Knurl') + 2.5 * N('Stew')) * (1 + shiny)];
    if (N('HealWhileSafe')) cond.push(['Lesma Cautelosa', `+${3 * N('HealWhileSafe')} PV/s fora de combate`]);

    // Dano
    const danoBase = nv(s.dmg, s.dmgl);
    R.dano = [danoBase, danoBase * (1 + 0.2 * N('FragileDamageBonus') + shiny) * Math.pow(2, N('LunarDagger'))];
    if (N('Crowbar')) cond.push(['Pé de Cabra', `+${75 * N('Crowbar')}% de dano em inimigos acima de 90% de vida`]);
    if (N('NearbyDamageBonus')) cond.push(['Cristal de Foco', `+${20 * N('NearbyDamageBonus')}% de dano a até 13m`]);
    if (N('BossDamageBonus')) cond.push(['Balas Perfurantes', `+${20 * N('BossDamageBonus')}% de dano contra chefes`]);
    if (N('IncreaseDamageOnMultiKill')) cond.push(['Expansão Crônica', `até +${((3.5 + (N('IncreaseDamageOnMultiKill') - 1)) * (10 + 5 * (N('IncreaseDamageOnMultiKill') - 1))).toFixed(0)}% de dano com abates seguidos`]);

    // Velocidade de ataque
    let atk = 1 * (1 + 0.15 * N('Syringe') + 0.075 * N('AttackSpeedAndMoveSpeed') + shiny) / Math.pow(2, N('HalfAttackSpeedHalfCooldowns'));
    R.atk = [1, atk];
    if (N('AttackSpeedOnCrit')) cond.push(['Instintos Predatórios', `cada crítico dá +12% de vel. de ataque, acumulando até ${3 + 2 * (N('AttackSpeedOnCrit') - 1)} vezes (máx. +${36 + 24 * (N('AttackSpeedOnCrit') - 1)}%)`]);
    if (N('WardOnLevel')) cond.push(['Estandarte de Guerra', '+30% de vel. de ataque e de movimento dentro do estandarte']);
    if (N('AttackSpeedPerNearbyAllyOrEnemy')) cond.push(['Lanterna Fortificante', `até +${((10 + 3.5 * (N('AttackSpeedPerNearbyAllyOrEnemy') - 1)) * (3 + N('AttackSpeedPerNearbyAllyOrEnemy') - 1)).toFixed(0)}% de vel. de ataque com gente por perto`]);

    // Crítico
    let crit = 1 + 10 * N('CritGlasses') + (N('HealOnCrit') ? 5 : 0) + (N('AttackSpeedOnCrit') ? 5 : 0);
    let critMult = 2 + 1 * N('CritDamage');
    if (s.name === 'Railgunner') { critMult += crit / 100; notas.push(`Acelerador Magnético: toda a chance de crítico (${crit.toFixed(0)}%) virou dano crítico.`); crit = 0; }
    R.crit = [s.name === 'Railgunner' ? 0 : 1, Math.min(100, crit)]; R.critMult = [2, critMult];
    if (crit > 100) notas.push(`Crítico passou de 100% (${crit.toFixed(0)}%): o excesso não tem efeito, exceto em itens específicos.`);

    // Movimento
    const vel = s.speed || 7;
    R.mov = [vel, vel * (1 + 0.14 * N('Hoof') + 0.07 * N('AttackSpeedAndMoveSpeed') + shiny) / (1 + N('HalfSpeedDoubleHealth'))];
    R.corrida = [vel * 1.45, R.mov[1] * (1.45 + 0.25 * N('SprintBonus')) ];
    if (N('SprintOutOfCombat')) cond.push(['Chicote Vermelho', `+${30 * N('SprintOutOfCombat')}% de velocidade fora de combate`]);
    if (N('MoveSpeedOnKill')) cond.push(['Arpão do Caçador', '+125% de velocidade logo após abater']);

    // Armadura e defesa
    const armBase = s.armor || 0;
    const arm = armBase * (1 + shiny);
    R.arm = [armBase, arm];
    R.reducao = [armBase / (100 + armBase), arm >= 0 ? arm / (100 + arm) : arm / (100 - arm)];
    R.bloqueio = [0, hip(0.15, N('Bear'))];
    if (N('SprintArmor')) cond.push(['Broquel de Rosa', `+${30 * N('SprintArmor')} de armadura correndo`]);
    if (N('OutOfCombatArmor')) cond.push(['Opala Esquisita', `+${100 * N('OutOfCombatArmor')} de armadura fora de perigo`]);
    if (N('ArmorPlate')) cond.push(['Placa Repulsiva', `-${5 * N('ArmorPlate')} de todo dano recebido`]);
    if (N('BearVoid')) cond.push(['Espaços Mais Seguros', 'bloqueia 1 golpe a cada ' + (15 * Math.pow(0.9, N('BearVoid') - 1)).toFixed(1) + 's']);

    // Utilidade
    const pulosBase = s.name === 'Mercenary' ? 2 : 1;
    R.pulos = [pulosBase, pulosBase + N('Feather') + (N('RechargeableJump') ? 3 + 2 * (N('RechargeableJump') - 1) : 0)];
    const sorte = N('Clover') - N('LunarBadLuck');
    R.sorte = [0, sorte];
    if (N('UltimateMeal')) cond.push(['Refeição Suprema', `+${2 * N('UltimateMeal')} de sorte com vida cheia`]);
    let recarga = Math.pow(0.75, N('AlienHead')) * Math.pow(0.5, N('HalfAttackSpeedHalfCooldowns'));
    R.recarga = [1, recarga];
    if (N('LunarBadLuck')) cond.push(['Pureza', `-${2 + (N('LunarBadLuck') - 1)}s fixos em todas as recargas`]);
    const cargas = [];
    if (N('SecondarySkillMagazine')) cargas.push(`+${N('SecondarySkillMagazine')} Secundária`);
    if (N('UtilitySkillMagazine')) cargas.push(`+${2 * N('UtilitySkillMagazine')} Utilitária (-33% recarga)`);
    if (N('EquipmentMagazineVoid')) cargas.push(`+${N('EquipmentMagazineVoid')} Especial`);
    R.cura = [1, (1 + N('IncreaseHealing'))];
    let recEquip = Math.pow(0.85, N('EquipmentMagazine')) * (N('AutoCastEquipment') ? 0.5 * Math.pow(0.85, N('AutoCastEquipment') - 1) : 1);
    R.recEquip = [1, recEquip];

    // Chances ao acertar
    const procs = [];
    const P = (id, nome, p, extra) => { if (N(id)) procs.push([nome, p, extra || '']); };
    P('Missile', 'Míssil AtG', 0.10, `${300 * N('Missile')}% TOTAL`);
    P('ChainLightning', 'Ukulele (raio em cadeia)', 0.25, `80% em ${3 + 2 * (N('ChainLightning') - 1)} alvos`);
    P('BleedOnHit', 'Sangramento', Math.min(1, 0.10 * N('BleedOnHit') + (N('TriggerEnemyDebuffs') ? 0.1 : 0) + (N('SanguineChalice') ? 0.1 : 0)), '240% base');
    P('StickyBomb', 'Bomba Adesiva', Math.min(1, 0.05 * N('StickyBomb')), '180% TOTAL');
    P('StunChanceOnHit', 'Atordoar', hip(0.05, N('StunChanceOnHit')), '2s');
    P('BounceNearby', 'Gancho de Carne', hip(0.2, N('BounceNearby')), `${10 + 5 * (N('BounceNearby') - 1)} alvos`);
    P('FireballsOnHit', 'Bolas de Magma', 0.10, `3×${300 * N('FireballsOnHit')}%`);
    P('LightningStrikeOnHit', 'Raio do céu', 0.10, `${500 * N('LightningStrikeOnHit')}%`);
    P('StunAndPierce', 'Bumerangue Elétrico', 0.15, '120% + atordoa');
    P('BleedOnHitVoid', 'Colapso', Math.min(1, 0.10 * N('BleedOnHitVoid')), '400% base');
    P('ChainLightningVoid', 'Polialaúde', 0.25, `60% × ${3 * N('ChainLightningVoid')}`);
    P('SlowOnHitVoid', 'Enraizar', hip(0.05, N('SlowOnHitVoid')), `${N('SlowOnHitVoid')}s`);
    P('MeteorAttackOnHighDamage', 'Meteoro (Lente Rúnica)', 0.03, '2000% base, sobe com golpes fortes');
    P('DreamDemon', 'Demônio do Pesadelo', 0.20, '');
    P('CritGlassesVoid', 'Matar na hora (não-chefe)', 0.005 * N('CritGlassesVoid'), '');
    P('VileCenser', 'Atordoar (Incensário)', 0.10, '');

    return { R, cond, notas, procs: procs.map(([n, p, e]) => [n, p, comSorte(p, sorte), e]), sorte, cargas, total: Object.values(st.inv).reduce((a, b) => a + b, 0) };
  }

  /* Valor de um atributo do item com N cópias, a partir da tabela da wiki */
  function valorStat(s, n) {
    const num = v => { const m = String(v || '').match(/-?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : null; };
    const unid = v => String(v || '').replace(/^[+\-]?\d+(?:\.\d+)?/, '').trim();
    const v = num(s.value), a = num(s.add), u = unid(s.value);
    if (v === null || n < 1) return s.value || '—';
    const fmt = x => (Math.round(x * 100) / 100).toLocaleString('pt-BR') + u;
    switch (s.stack) {
      case 'Linear': return fmt(v + (a || 0) * (n - 1));
      case 'Hyperbolic': return u === '%' ? (hip(v / 100, n) * 100).toFixed(1).replace('.', ',') + '%' : fmt(v);
      case 'Exponential': return a ? fmt(v * Math.pow(1 - Math.abs(a) / 100, n - 1)) + ' (aprox.)' : fmt(v);
      case 'Reciprocal': return a ? fmt(v / (1 + Math.abs(a) / 100 * (n - 1))) + ' (aprox.)' : fmt(v);
      default: return s.value;
    }
  }

  /* ---------- Tela 0: escolher sobrevivente ---------- */
  function telaEscolha(app) {
    const salvas = lerSalvas();
    app.innerHTML = `
      <section class="intro"><h1>Montar Build</h1><p>Escolha um sobrevivente. Depois você escolhe as habilidades, vê o que a comunidade costuma jogar e monta os itens vendo os atributos mudarem.</p></section>
      ${salvas.length ? `<h2>Minhas builds salvas</h2><div class="res" id="mb-salvas">${salvas.map((b, i) => `<span class="salva"><a href="${U.esc(b.url)}">${U.esc(b.nome)} <small>(${U.esc(b.surv)})</small></a><button data-del="${i}" title="Apagar" aria-label="Apagar build ${U.esc(b.nome)}">×</button></span>`).join('')}</div><h2>Novo</h2>` : ''}
      <div class="mb-atalhos">
        <a class="card-surv destaque-livre" href="#/montar/livre"><div class="retrato livre-ic">✦</div><div><strong>Build livre</strong><span class="en">Só itens, sem escolher personagem</span></div></a>
        <a class="card-surv destaque-quebrada" href="#/quebradas"><div class="retrato livre-ic">🔥</div><div><strong>Builds quebradas</strong><span class="en">As combinações mais fortes do jogo</span></div></a>
      </div>
      <h2>Escolha o sobrevivente</h2>
      <div class="grade-surv">${D.survivors.map(s => {
        const b = B.sobreviventes[s.name] || {};
        return `<a class="card-surv" href="#/montar/${U.slug(s.name)}">
          ${U.img(s.img, s.pt.name, 'retrato')}
          <div><strong>${U.esc(s.pt.name)}</strong><span class="en">${U.esc(b.papel || '')}</span></div>
          ${U.dlcBadge(s.dlc)}</a>`; }).join('')}</div>`;
    const sv = $('#mb-salvas');
    if (sv) sv.onclick = e => {
      const d = e.target.closest('[data-del]'); if (!d) return;
      const l = lerSalvas(); l.splice(+d.dataset.del, 1); gravarSalvas(l); telaEscolha(app);
    };
  }

  /* ---------- Tela principal ---------- */
  function render(app, slug, query) {
    U = window.UI;
    if (!slug) return telaEscolha(app);
    const s = acharSurv(slug);
    if (!s) return telaEscolha(app);
    if (!query) { try { const u = localStorage.getItem('ror2-ultima-' + slug); if (u) query = u.split('?')[1]; } catch (e) { /* */ } }
    st = deURL(s, slug, query);
    if (s.livre) st.passo = 2;
    const info = B.sobreviventes[s.name] || { resumo: '', combos: [], builds: [], dicas: [], poucoUsado: [], papel: s.livre ? 'Sem personagem: só itens (atributos base do Comando)' : '' };
    app.innerHTML = `
      <div class="mb-topo">
        <a class="voltar" href="#/montar">← Trocar sobrevivente</a>
        <div class="mb-cab">
          ${s.livre ? '<div class="retrato livre-ic" aria-hidden="true">✦</div>' : U.img(s.img, s.pt.name, 'retrato')}
          <div class="mb-nome">
            <h1>${U.esc(s.pt.name)} ${U.dlcBadge(s.dlc)}</h1>
            <p class="meta">${U.esc(info.papel || '')}${info.dificuldade ? ` · Dificuldade: ${U.esc(info.dificuldade)}` : ''}${s.dlc ? ` · <span class="aviso-dlc-mini">📦 precisa da DLC ${U.esc(T.dlc[s.dlc].pt)}</span>` : ''}</p>
          </div>
          <div class="mb-ctl">
            <label class="nivel">Nível <input type="range" id="mb-nivel" min="1" max="99" value="${st.nivel}"><input type="number" id="mb-nivel-n" min="1" max="99" value="${st.nivel}" aria-label="Nível"></label>
            <label class="nivel" title="Usado por itens que acumulam por abate (ex.: Infusão). Média de uma partida completa: ~1.000.">Abates <input type="number" id="mb-abates" min="0" max="100000" step="50" value="${st.abates}"></label>
          </div>
        </div>
        <div class="passos" role="tablist">
          ${s.livre ? '' : '<button role="tab" data-passo="1">1. Habilidades</button>'}
          <button role="tab" data-passo="2">${s.livre ? 'Itens' : '2. Itens'} <span id="mb-qtd"></span></button>
          <span class="acoes">
            <button id="mb-copiar" title="Copia um link com a build inteira">Copiar link</button>
            <button id="mb-salvar">Salvar</button>
          </span>
        </div>
        <div id="mb-salvar-form" hidden><input id="mb-salvar-nome" placeholder="Nome da build (ex.: Caçadora crítico)" maxlength="40"><button id="mb-salvar-ok">Salvar</button><span id="mb-salvar-msg" class="meta"></span></div>
      </div>
      <div class="mb-layout">
        <section id="mb-principal"></section>
        <aside id="mb-lateral"></aside>
      </div>`;
    const setNivel = v => { st.nivel = Math.max(1, Math.min(99, +v || 1)); $('#mb-nivel').value = st.nivel; $('#mb-nivel-n').value = st.nivel; salvarURL(); if (st.passo === 2) desenharAtributos(); };
    $('#mb-nivel').addEventListener('input', e => setNivel(e.target.value));
    $('#mb-nivel-n').addEventListener('change', e => setNivel(e.target.value));
    $('#mb-abates').addEventListener('change', e => { st.abates = Math.max(0, Math.min(100000, Math.round(+e.target.value || 0))); e.target.value = st.abates; salvarURL(); if (st.passo === 2) desenharAtributos(); });
    $$('.passos [data-passo]').forEach(b => b.addEventListener('click', () => irPasso(+b.dataset.passo)));
    $('#mb-copiar').addEventListener('click', copiarLink);
    $('#mb-salvar').addEventListener('click', () => { const f = $('#mb-salvar-form'); f.hidden = !f.hidden; if (!f.hidden) $('#mb-salvar-nome').focus(); });
    $('#mb-salvar-ok').addEventListener('click', salvarBuild);
    $('#mb-salvar-nome').addEventListener('keydown', e => { if (e.key === 'Enter') salvarBuild(); });
    irPasso(st.passo);
  }

  function irPasso(p) {
    st.passo = p;
    limparAviso();
    const lay = $('.mb-layout'); if (lay) lay.className = 'mb-layout passo-' + p;
    $$('.passos [data-passo]').forEach(b => { b.classList.toggle('on', +b.dataset.passo === p); b.setAttribute('aria-selected', +b.dataset.passo === p); });
    salvarURL();
    atualizarQtd();
    if (p === 1) { desenharHabilidades(); desenharLateralDicas(); }
    else { desenharItens(); desenharLateralItens(); }
    window.scrollTo({ top: 0 });
  }
  function atualizarQtd() { const n = Object.values(st.inv).reduce((a, b) => a + b, 0) + (st.equip ? 1 : 0); $('#mb-qtd').textContent = n ? `(${n})` : ''; }

  async function copiarLink() {
    const url = location.href.split('#')[0] + paraURL();
    let ok = false;
    try { await navigator.clipboard.writeText(url); ok = true; } catch (e) { /* sem permissão */ }
    const b = $('#mb-copiar'); b.textContent = ok ? 'Link copiado!' : 'Copie da barra de endereço'; setTimeout(() => { b.textContent = 'Copiar link'; }, 2200);
  }
  function salvarBuild() {
    const nome = $('#mb-salvar-nome').value.trim() || `${st.s.pt.name} ${new Date().toLocaleDateString('pt-BR')}`;
    const l = lerSalvas(); l.unshift({ nome, surv: st.s.pt.name, url: paraURL() });
    $('#mb-salvar-msg').textContent = gravarSalvas(l.slice(0, 50)) ? 'Salva! Aparece em "Montar Build".' : 'Não deu para salvar neste navegador.';
  }

  /* ---------- Passo 1: habilidades ---------- */
  function desenharHabilidades() {
    const ls = linhas(st.s);
    $('#mb-principal').innerHTML = `
      <p class="meta">Escolha uma opção por linha. Linhas com uma única opção são fixas.</p>
      ${ls.map(l => `
        <div class="mb-linha" data-linha="${U.esc(l.id)}">
          <h3 class="slot">${U.esc(l.nome)}</h3>
          <div class="mb-opcoes">${l.opcoes.map(k => `
            <button class="mb-hab ${st.hab[l.id] === k.key ? 'on' : ''} ${l.opcoes.length === 1 ? 'fixa' : ''}" data-key="${U.esc(k.key)}" aria-pressed="${st.hab[l.id] === k.key}">
              ${U.img(k.img, '', 'icone')}
              <span><strong>${U.esc(k.pt.name)}</strong>
              <span class="mb-hab-desc">${U.rico(k.pt.desc)}</span>
              ${k.cd ? `<small>Recarga ${U.esc(k.cd)}s</small>` : ''}${k.unlock ? ` <small title="${U.esc(k.unlock)}">· 🔒 ${U.esc((window.DESAFIOS || {})[k.unlock] || 'desafio ' + k.unlock)}</small>` : ''}</span>
            </button>`).join('')}</div>
        </div>`).join('')}
      <div class="mb-rodape"><button class="btn-prim" id="mb-ir-itens">Próximo: escolher itens →</button></div>`;
    $('#mb-principal').onclick = e => {
      const b = e.target.closest('.mb-hab'); if (!b) return;
      const l = b.closest('.mb-linha').dataset.linha;
      st.hab[l] = b.dataset.key; salvarURL();
      $$('.mb-hab', b.parentElement).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      marcarCombos();
    };
    $('#mb-principal').oncontextmenu = null;
    $('#mb-ir-itens').addEventListener('click', () => irPasso(2));
  }

  function desenharLateralDicas() {
    const info = B.sobreviventes[st.s.name] || { combos: [], builds: [], dicas: [], poucoUsado: [] };
    const nomeHab = key => { const k = st.s.skills.find(x => x.key === key); return k ? k : null; };
    $('#mb-lateral').innerHTML = `
      <div class="lat-bloco">
        <h3>Como jogar</h3>
        <p>${U.esc(info.resumo)}</p>
      </div>
      ${info.combos.length ? `<div class="lat-bloco"><h3>Combinações mais usadas</h3>
        ${info.combos.map((c, i) => `
          <div class="combo" data-combo="${i}">
            <div class="combo-cab"><strong>${U.esc(c.nome)}</strong><button data-aplicar="${i}">Aplicar</button></div>
            <div class="combo-icones">${Object.values(c.hab).map(k => { const h = nomeHab(k); return h ? `<span title="${U.esc(h.pt.name)}">${U.img(h.img, h.pt.name, 'mini')}</span>` : ''; }).join('')}</div>
            <p class="meta">${Object.values(c.hab).map(k => U.esc((nomeHab(k) || { pt: { name: k } }).pt.name)).join(' · ')}</p>
            <p>${U.esc(c.por)}</p>
          </div>`).join('')}</div>` : ''}
      ${info.builds.length ? `<div class="lat-bloco"><h3>Builds de itens recomendadas</h3>${blocoBuilds(info)}</div>` : ''}
      ${blocoQuebradas()}
      ${info.dicas.length ? `<div class="lat-bloco"><h3>Dicas</h3><ul>${info.dicas.map(d => `<li>${U.esc(d)}</li>`).join('')}</ul></div>` : ''}
      ${blocoPoucoLateral(info)}
      <p class="meta fonte">Baseado em guias e discussões da comunidade (dez/2026). Não é regra: teste!</p>`;
    ligarLateral();
    marcarCombos();
  }
  function blocoPoucoLateral(info) {
    const l = info.poucoUsado || []; if (!l.length) return '';
    return `<details class="lat-bloco pouco-lat"><summary><h3>👎 Raramente usados com ${U.esc(st.s.pt.name)}</h3></summary>
      ${l.map(r => `<div class="pouco-reg"><div class="mini-itens">${r.itens.map(id => miniItem(id)).join('')}</div><p>${U.esc(r.motivo)}</p></div>`).join('')}</details>`;
  }
  const quebradasDo = s => (window.QUEBRADAS || []).filter(q => !q.para || q.para === s.name).sort((a, b) => (b.para ? 1 : 0) - (a.para ? 1 : 0));
  function blocoQuebradas() {
    const l = quebradasDo(st.s); if (!l.length) return '';
    return `<details class="lat-bloco quebradas-lat" ${st.s.livre ? 'open' : ''}><summary><h3>🔥 Builds quebradas${st.s.livre ? '' : ' que servem'}</h3></summary>
      ${l.map(q => `<div class="combo">
        <div class="combo-cab"><strong>${U.esc(q.nome)}</strong><button data-quebrada="${q.id}">Usar</button></div>
        <p class="meta">${q.para ? '⭐ Própria para ' + U.esc(st.s.pt.name) + ' · ' : ''}${U.esc(q.foco)}</p>
        ${(() => { const r = (q.rendePouco || []).find(x => x.s === st.s.name); return r ? `<p class="pouco">👎 Rende pouco com ${U.esc(st.s.pt.name)}: ${U.esc(r.motivo)}</p>` : ''; })()}
        <div class="mini-itens">${q.itens.map(([id, n]) => miniItem(id, n)).join('')}${q.equip ? miniItem(q.equip, 0, true) : ''}</div>
      </div>`).join('')}
      <p class="meta"><a href="#/quebradas">Ver todas com explicação →</a></p></details>`;
  }
  function aplicarQuebrada(id) {
    const q = (window.QUEBRADAS || []).find(x => x.id === id); if (!q) return;
    if ((Object.keys(st.inv).length || st.equip) && !confirmarTroca()) return;
    st.inv = {}; q.itens.forEach(([i, n]) => { st.inv[i] = n; }); st.equip = q.equip || '';
    if (q.hab && q.para === st.s.name) Object.assign(st.hab, q.hab);
    irPasso(2);
  }
  /* Link direto para o montador com uma build pronta (usado pela aba Builds Quebradas) */
  function linkPara(q) {
    const s = q.para ? D.survivors.find(x => x.name === q.para) : LIVRE;
    const slug = q.para ? U.slug(q.para) : 'livre';
    const qs = new URLSearchParams();
    if (q.para) { const hab = Object.assign(padraoHab(s), q.hab || {}); qs.set('h', linhas(s).map(l => Math.max(0, l.opcoes.findIndex(o => o.key === hab[l.id]))).join('')); }
    qs.set('i', q.itens.map(([id, n]) => n > 1 ? `${id}*${n}` : id).join('.'));
    if (q.equip) qs.set('e', q.equip);
    qs.set('p', '2');
    return `#/montar/${slug}?${qs.toString()}`;
  }

  function marcarCombos() {
    const info = B.sobreviventes[st.s.name]; if (!info) return;
    $$('#mb-lateral .combo[data-combo]').forEach(el => {
      const c = info.combos[+el.dataset.combo];
      el.classList.toggle('ativo', Object.entries(c.hab).every(([l, k]) => st.hab[l] === k));
    });
  }
  function blocoBuilds(info) {
    return info.builds.map((b, i) => `
      <div class="combo">
        <div class="combo-cab"><strong>${U.esc(b.nome)}</strong><button data-build="${i}">Usar esta build</button></div>
        <p class="meta">${U.esc(b.foco)}</p>
        <div class="mini-itens">${b.itens.map(([id, n]) => miniItem(id, n)).join('')}${b.equip ? miniItem(b.equip, 0, true) : ''}</div>
      </div>`).join('');
  }
  function miniItem(id, n, eq) {
    const x = eq ? EQUIP[id] : ITEM[id]; if (!x) return '';
    const r = U.rar(x.rarity);
    return `<span class="mini-item" data-tip="${eq ? 'e' : 'i'}:${U.esc(id)}" style="--c:${r.cor}">${U.img(x.img, x.pt.name, 'mini')}${n > 1 ? `<b>${n}</b>` : ''}</span>`;
  }
  function ligarLateral() {
    const lat = $('#mb-lateral');
    lat.onclick = e => {
      const a = e.target.closest('[data-aplicar]');
      if (a) {
        const c = B.sobreviventes[st.s.name].combos[+a.dataset.aplicar];
        Object.assign(st.hab, c.hab); salvarURL();
        if (st.passo === 1) desenharHabilidades(); marcarCombos();
        return;
      }
      const qb = e.target.closest('[data-quebrada]');
      if (qb) { aplicarQuebrada(qb.dataset.quebrada); return; }
      const sg = e.target.closest('[data-sugerir]');
      if (sg) { mudar(sg.dataset.sugerir, +1); return; }
      const b = e.target.closest('[data-build]');
      if (b) {
        const bd = B.sobreviventes[st.s.name].builds[+b.dataset.build];
        const temItens = Object.keys(st.inv).length > 0;
        if (temItens && st.passo === 2 && !confirmarTroca()) return;
        st.inv = {}; bd.itens.forEach(([id, n]) => { st.inv[id] = n; }); st.equip = bd.equip || '';
        irPasso(2);
      }
    };
    ligarTooltips(lat);
  }
  function confirmarTroca() { return window.confirm('Trocar os itens atuais pelos itens desta build?'); }

  /* ---------- Passo 2: itens ---------- */
  const filtro = { r: '', q: '', aba: 'itens', dlc: '' };
  function desenharItens() {
    const rars = [...new Set(ESCOLHIVEIS.map(x => x.rarity))].sort((a, b) => U.rar(a).ordem - U.rar(b).ordem);
    $('#mb-principal').innerHTML = `
      <div id="mb-sentinela" aria-hidden="true"></div>
      <section class="sua-build" id="mb-sua" aria-label="Sua build">
        <div class="inv-cab">
          <h2>Sua build <small id="mb-sua-qtd"></small></h2>
          <span class="acoes"><button id="mb-limpar">Limpar itens</button></span>
        </div>
        <div class="equip-slot" id="mb-equip"></div>
        <div id="mb-inv" class="inventario"></div>
      </section>
      <p class="meta dica-uso">Toque/clique num item para adicionar. No inventário: <b>+</b>/<b>−</b> ou clique com o botão direito para tirar uma cópia. Passe o mouse (ou segure o dedo) para ver o que o item faz.</p>
      <h2>Adicionar itens</h2>
      <div class="filtros">
        <div class="chips" id="mb-abas"><button data-aba="itens" class="${filtro.aba === 'itens' ? 'on' : ''}">Itens</button><button data-aba="equip" class="${filtro.aba === 'equip' ? 'on' : ''}" style="--c:#ff8000">Equipamentos</button></div>
        <div class="linha"><input type="search" id="mb-q" placeholder="Buscar item…" value="${U.esc(filtro.q)}">
        <select id="mb-dlc" aria-label="DLCs">
          <option value="">Jogo base + todas as DLCs</option>
          <option value="base" ${filtro.dlc === 'base' ? 'selected' : ''}>Só jogo base (sem DLC)</option>
          ${Object.entries(T.dlc).map(([k, d]) => `<option value="sem-${k}" ${filtro.dlc === 'sem-' + k ? 'selected' : ''}>Esconder ${U.esc(d.pt)}</option>`).join('')}
          ${Object.entries(T.dlc).map(([k, d]) => `<option value="${k}" ${filtro.dlc === k ? 'selected' : ''}>Só ${U.esc(d.pt)}</option>`).join('')}
        </select></div>
        <div class="chips" id="mb-rar" ${filtro.aba === 'equip' ? 'hidden' : ''}>
          <button data-v="" class="${!filtro.r ? 'on' : ''}">Todas</button>
          ${rars.map(r => `<button data-v="${U.esc(r)}" class="${filtro.r === r ? 'on' : ''}" style="--c:${U.rar(r).cor}">${U.esc(U.rar(r).apelido || U.rar(r).pt)}</button>`).join('')}
        </div>
      </div>
      <div id="mb-grade" class="mb-grupos"></div>`;
    desenharInventario(); desenharGrade();
    fixarSuaBuild();
    $('#mb-limpar').addEventListener('click', () => { if (!Object.keys(st.inv).length && !st.equip) return; st.inv = {}; st.equip = ''; mudou(); });
    $('#mb-q').addEventListener('input', e => { filtro.q = e.target.value; desenharGrade(); });
    $('#mb-dlc').addEventListener('change', e => { filtro.dlc = e.target.value; desenharGrade(); });
    $('#mb-rar').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; filtro.r = b.dataset.v; $$('#mb-rar button').forEach(x => x.classList.toggle('on', x === b)); desenharGrade(); });
    $('#mb-abas').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; filtro.aba = b.dataset.aba; $$('#mb-abas button').forEach(x => x.classList.toggle('on', x === b)); $('#mb-rar').hidden = filtro.aba === 'equip'; desenharGrade(); });
    const pr = $('#mb-principal');
    pr.onclick = e => {
      const inf = e.target.closest('[data-info]');
      if (inf) { e.stopPropagation(); abrirInfo(inf.dataset.info); return; }
      const add = e.target.closest('[data-add]'); const mais = e.target.closest('[data-mais]'); const menos = e.target.closest('[data-menos]');
      const eq = e.target.closest('[data-eq]'); const tiraEq = e.target.closest('[data-tira-eq]');
      if (add) mudar(add.dataset.add, +1);
      else if (mais) mudar(mais.dataset.mais, +1);
      else if (menos) mudar(menos.dataset.menos, -1);
      else if (eq) { st.equip = st.equip === eq.dataset.eq ? '' : eq.dataset.eq; mudou(); }
      else if (tiraEq) { st.equip = ''; mudou(); }
    };
    pr.onkeydown = e => {
      const inf = e.target.closest('[data-info]');
      if (inf && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); abrirInfo(inf.dataset.info); }
    };
    pr.oncontextmenu = e => {
      const t = e.target.closest('[data-add],[data-mais]'); if (!t) return;
      e.preventDefault(); mudar(t.dataset.add || t.dataset.mais, -1);
    };
    ligarTooltips(pr);
  }
  /* Painel lateral com tudo sobre o item, sem sair da montagem */
  function topoPainel(tipo, x) {
    const eq = tipo !== 'itens', n = eq ? (st.equip === x.id ? 1 : 0) : (st.inv[x.id] || 0);
    const pu = !eq && poucoUsado(x.id);
    return `<div class="painel-build">
      <div class="pb-linha"><span>${n ? (eq ? '✔ Equipamento atual da build' : `Na sua build: <b>×${n}</b>`) : 'Fora da sua build'}</span>
        <span class="pb-btns">${eq
          ? `<button data-p-eq="${U.esc(x.id)}">${n ? 'Tirar' : 'Usar este equipamento'}</button>`
          : `${n ? `<button data-p-menos="${U.esc(x.id)}" aria-label="Tirar uma cópia">−</button>` : ''}<button data-p-mais="${U.esc(x.id)}">${n ? '+' : 'Adicionar à build'}</button>`}</span></div>
      ${pu ? `<p class="pouco">👎 Raramente usado com ${U.esc(st.s.pt.name)}: ${U.esc(pu.motivo)}</p>` : ''}
    </div>`;
  }
  let infoAtual = '';
  function abrirInfo(ref) {
    infoAtual = ref; esconderTip();
    const [t, id] = ref.split(':');
    U.abrirItem(t === 'e' ? 'equipamentos' : 'itens', id, true, { montador: true, topo: topoPainel });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('#painel [data-p-mais],#painel [data-p-menos],#painel [data-p-eq]'); if (!b || !st) return;
    if (b.dataset.pMais) mudar(b.dataset.pMais, +1);
    else if (b.dataset.pMenos) mudar(b.dataset.pMenos, -1);
    else { st.equip = st.equip === b.dataset.pEq ? '' : b.dataset.pEq; mudou(); }
    if (U.painelAberto()) abrirInfo(infoAtual);
  });

  /* "Sua build" gruda no topo enquanto a pessoa rola a lista de itens (fica compacta) */
  let obsSua;
  function fixarSuaBuild() {
    const topo = document.querySelector('.topo');
    const alt = () => document.documentElement.style.setProperty('--topo-h', (topo ? topo.offsetHeight : 0) + 'px');
    alt(); window.removeEventListener('resize', alt); window.addEventListener('resize', alt);
    const sen = $('#mb-sentinela'), sua = $('#mb-sua'); if (!sen || !sua) return;
    if (obsSua) window.removeEventListener('scroll', obsSua);
    obsSua = () => { if (!sen.isConnected) return; sua.classList.toggle('grudada', sen.getBoundingClientRect().top < (topo ? topo.offsetHeight : 0)); };
    window.addEventListener('scroll', obsSua, { passive: true }); obsSua();
  }

  function mudar(id, d) {
    if (d > 0 && !st.inv[id]) {
      const regs = window.conflitosDe ? window.conflitosDe(id) : [];
      const bloqueio = regs.find(r => r.corrompidoPor && r.outros.some(o => st.inv[o]));
      if (bloqueio) { const v = ITEM[bloqueio.outros.find(o => st.inv[o])]; avisar(`${ITEM[id].pt.name} não pode entrar: ${v.pt.name} (Vazio) corrompe ele.`); return; }
      const corrompe = regs.filter(r => r.corrompe).flatMap(r => r.outros).filter(o => st.inv[o]);
      if (corrompe.length) {
        const total = corrompe.reduce((a, o) => a + st.inv[o], 0);
        corrompe.forEach(o => delete st.inv[o]);
        avisar(`${ITEM[id].pt.name} corrompeu ${corrompe.map(o => ITEM[o].pt.name).join(', ')} (${total} cópia(s) viraram ${ITEM[id].pt.name}).`);
        st.inv[id] = total; mudou(); return;
      }
    }
    if (d > 0 && !st.inv[id]) { const pu = poucoUsado(id); if (pu) setTimeout(() => avisar(`👎 ${ITEM[id].pt.name} é raramente usado com ${st.s.pt.name}: ${pu.motivo}`), 0); }
    const n = Math.max(0, Math.min(999, (st.inv[id] || 0) + d));
    if (n) st.inv[id] = n; else delete st.inv[id];
    mudou();
  }
  let avisoTimer;
  function avisar(txt) {
    let t = $('#mb-aviso');
    if (!t) { t = document.createElement('div'); t.id = 'mb-aviso'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = txt; t.classList.add('on');
    clearTimeout(avisoTimer); avisoTimer = setTimeout(() => t.classList.remove('on'), 4500);
  }
  function mudou() { salvarURL(); atualizarQtd(); desenharInventario(); desenharGrade(); desenharAtributos(); esconderTip(); }

  function desenharInventario() {
    const tot = Object.values(st.inv).reduce((a, b) => a + b, 0), q = $('#mb-sua-qtd');
    if (q) q.textContent = tot ? `· ${tot} item(ns)${st.equip ? ' + equip.' : ''}` : '';
    const ids = Object.keys(st.inv).sort((a, b) => U.rar(ITEM[a].rarity).ordem - U.rar(ITEM[b].rarity).ordem || ITEM[a].pt.name.localeCompare(ITEM[b].pt.name, 'pt'));
    const e = EQUIP[st.equip];
    $('#mb-equip').innerHTML = e
      ? `<span class="meta">Equipamento:</span> <span class="inv-item" data-tip="e:${U.esc(e.id)}" style="--c:${U.rar(e.rarity).cor}">${U.img(e.img, e.pt.name, 'icone')}<span>${U.esc(e.pt.name)}</span><span class="info-btn" role="button" tabindex="0" data-info="e:${U.esc(e.id)}" aria-label="Ver detalhes de ${U.esc(e.pt.name)}" title="Ver detalhes">i</span><button data-tira-eq aria-label="Tirar equipamento">×</button></span>`
      : '<span class="meta">Equipamento: nenhum (escolha na aba "Equipamentos" abaixo)</span>';
    $('#mb-inv').innerHTML = ids.length ? ids.map(id => {
      const x = ITEM[id];
      return `<div class="inv-item ${temConflito(id) ? 'conflito' : ''} ${poucoUsado(id) ? 'pouco-usado' : ''}" data-tip="i:${U.esc(id)}" style="--c:${U.rar(x.rarity).cor}">
        ${U.img(x.img, x.pt.name, 'icone')}
        <span class="inv-n">×${st.inv[id]}</span><span class="info-btn" role="button" tabindex="0" data-info="i:${U.esc(id)}" aria-label="Ver detalhes de ${U.esc(x.pt.name)}" title="Ver detalhes">i</span>
        <div class="inv-ctl"><button data-menos="${U.esc(id)}" aria-label="Tirar uma cópia de ${U.esc(x.pt.name)}">−</button><button data-mais="${U.esc(id)}" aria-label="Adicionar uma cópia de ${U.esc(x.pt.name)}">+</button></div>
      </div>`; }).join('') : '<p class="vazio">Nenhum item ainda. Escolha uma build recomendada ao lado ou adicione itens abaixo.</p>';
  }

  function desenharGrade() {
    const q = U.semAcento(filtro.q);
    const casaDLC = x => !filtro.dlc || (filtro.dlc === 'base' ? !x.dlc : filtro.dlc.startsWith('sem-') ? x.dlc !== filtro.dlc.slice(4) : x.dlc === filtro.dlc);
    const casa = x => casaDLC(x) && (!q || U.semAcento(x.pt.name + ' ' + x.name + ' ' + U.semTags(x.pt.desc)).includes(q));
    const ordena = (a, b) => U.rar(a.rarity).ordem - U.rar(b.rarity).ordem || a.pt.name.localeCompare(b.pt.name, 'pt');
    let html;
    if (filtro.aba === 'equip') {
      html = U.agrupado(EQ_ESCOLHIVEIS.filter(casa).sort(ordena), x => `
        <button class="tile-mini ${st.equip === x.id ? 'tem' : ''} ${st.equip !== x.id && temConflito(x.id) ? 'conflito' : ''}" data-eq="${U.esc(x.id)}" data-tip="e:${U.esc(x.id)}" style="--c:${U.rar(x.rarity).cor}" aria-label="${U.esc(x.pt.name)}">
          ${U.img(x.img, '', 'icone')}<span>${U.esc(x.pt.name)}</span>${x.dlc ? `<i class="dlc-ponto" style="--c:${T.dlc[x.dlc].cor}" title="DLC ${U.esc(T.dlc[x.dlc].pt)}">${T.dlc[x.dlc].sigla}</i>` : ''}<span class="info-btn" role="button" tabindex="0" data-info="e:${U.esc(x.id)}" aria-label="Ver detalhes de ${U.esc(x.pt.name)}" title="Ver detalhes">i</span></button>`);
    } else {
      html = U.agrupado(ESCOLHIVEIS.filter(x => (!filtro.r || x.rarity === filtro.r) && casa(x)).sort(ordena), x => `
        <button class="tile-mini ${st.inv[x.id] ? 'tem' : ''} ${!st.inv[x.id] && temConflito(x.id) ? 'conflito' : ''} ${poucoUsado(x.id) ? 'pouco-usado' : ''} ${!st.inv[x.id] && temSinergia(x.id) && !temConflito(x.id) ? 'sinergia' : ''}" data-add="${U.esc(x.id)}" data-tip="i:${U.esc(x.id)}" style="--c:${U.rar(x.rarity).cor}" aria-label="Adicionar ${U.esc(x.pt.name)}">
          ${U.img(x.img, '', 'icone')}<span>${U.esc(x.pt.name)}</span>${st.inv[x.id] ? `<b class="inv-n">×${st.inv[x.id]}</b>` : ''}${x.dlc ? `<i class="dlc-ponto" style="--c:${T.dlc[x.dlc].cor}" title="DLC ${U.esc(T.dlc[x.dlc].pt)}">${T.dlc[x.dlc].sigla}</i>` : ''}<span class="info-btn" role="button" tabindex="0" data-info="i:${U.esc(x.id)}" aria-label="Ver detalhes de ${U.esc(x.pt.name)}" title="Ver detalhes">i</span></button>`);
    }
    $('#mb-grade').innerHTML = html || '<p class="vazio">Nada encontrado.</p>';
  }

  /* ---------- Lateral do passo 2: atributos ---------- */
  /* Blocos minimizados ficam lembrados (sobrevivem ao redesenho e à recarga da página) */
  const FECHADOS = new Set((() => { try { return JSON.parse(localStorage.getItem('ror2-lat-fechados') || '[]'); } catch (e) { return []; } })());
  const aberto = k => FECHADOS.has(k) ? '' : 'open';
  document.addEventListener('toggle', e => {
    const d = e.target; if (!d.matches || !d.matches('#mb-lateral details[data-bloco]')) return;
    const k = d.dataset.bloco; if (d.open) FECHADOS.delete(k); else FECHADOS.add(k);
    try { localStorage.setItem('ror2-lat-fechados', JSON.stringify([...FECHADOS])); } catch (er) { /* sem armazenamento */ }
  }, true);
  function desenharLateralItens() {
    const info = B.sobreviventes[st.s.name] || { builds: [], poucoUsado: [] };
    $('#mb-lateral').innerHTML = `
      <details class="lat-bloco lat-stats" data-bloco="atributos" ${aberto('atributos')}><summary><h3>Atributos no nível <span id="lat-nv"></span> <small id="lat-ab"></small></h3></summary><div id="mb-atributos"></div></details>
      <div id="mb-conflitos"></div>
      <div id="mb-sinergias"></div>
      <div id="mb-dlcs"></div>
      ${info.builds.length ? `<details class="lat-bloco" data-bloco="builds" ${aberto('builds')}><summary><h3>Builds recomendadas</h3></summary>${blocoBuilds(info)}</details>` : ''}
      ${blocoQuebradas()}
      ${blocoPoucoLateral(info)}
      ${st.s.livre ? `<div class="lat-bloco"><h3>Build livre</h3><p>Monte só com itens, sem personagem. Os atributos usam a base do Comando (vida 110, dano 12, 7 m/s) para comparar. Para ver numa build real, <a href="#/montar">escolha um sobrevivente</a>.</p></div>` : `<details class="lat-bloco"><summary><h3>Habilidades escolhidas</h3></summary>`}${linhas(st.s).map(l => { const k = st.s.skills.find(x => x.key === st.hab[l.id]); return k ? `<div class="hab-mini">${U.img(k.img, '', 'mini')}<span><small>${U.esc(l.nome)}</small><br>${U.esc(k.pt.name)}</span></div>` : ''; }).join('')}${st.s.livre ? '' : '</details>'}`;
    ligarLateral();
    desenharAtributos();
    $('#mb-lateral').scrollTop = 0;
  }

  function desenharAtributos() {
    const alvo = $('#mb-atributos'); if (!alvo) return;
    const precisa = [...new Set([st.s.dlc].concat(Object.keys(st.inv).map(i => ITEM[i].dlc), st.equip ? [EQUIP[st.equip].dlc] : []).filter(Boolean))];
    $('#mb-dlcs').innerHTML = precisa.length ? `<details class="lat-bloco dlc-lat" data-bloco="dlc" ${aberto('dlc')}><summary><h3>📦 Esta build precisa de DLC</h3></summary><p>${precisa.map(d => U.dlcBadge(d) + ' ' + U.esc(T.dlc[d].pt)).join('<br>')}</p><p class="meta">Sem essas expansões (compradas na Steam), parte dos itens ou o personagem não aparecem.</p></details>` : '';
    const sn = sinergiasNaBuild(), sug = sugestoes();
    const nomeS = i => U.esc((ITEM[i] || EQUIP[i]).pt.name);
    $('#mb-sinergias').innerHTML = (sn.length || sug.length) ? `<details class="lat-bloco sin-lat" data-bloco="sinergias" ${aberto('sinergias')}><summary><h3>✅ Combos na sua build${sn.length ? ` (${sn.length})` : ''}</h3></summary>
      ${sn.length ? `<ul>${sn.map(c => `<li><span class="sin-foco">${U.esc(c.r.foco)}</span> <b>${c.A.map(nomeS).join(', ')}</b> + <b>${c.B.map(nomeS).join(', ')}</b></li>`).join('')}</ul>` : '<p class="meta">Nenhum combo ainda.</p>'}
      ${sug.length ? `<h4>Itens que completariam combos</h4><div class="mini-itens sug">${sug.map(id => `<button class="mini-item" data-sugerir="${U.esc(id)}" data-tip="i:${U.esc(id)}" style="--c:${U.rar(ITEM[id].rarity).cor}" aria-label="Adicionar ${U.esc(ITEM[id].pt.name)}">${U.img(ITEM[id].img, ITEM[id].pt.name, 'mini')}</button>`).join('')}</div><p class="meta">Clique para adicionar.</p>` : ''}
    </details>` : '';
    const cf = conflitosNaBuild(), nomeX = i => U.esc((ITEM[i] || EQUIP[i]).pt.name);
    $('#mb-conflitos').innerHTML = cf.length ? `<details class="lat-bloco alerta" data-bloco="conflitos" ${aberto('conflitos')}><summary><h3>⚠ Itens que não combinam na sua build</h3></summary>
      <ul>${cf.map(c => `<li><b>${c.A.map(nomeX).join(', ')}</b> × <b>${c.B.map(nomeX).join(', ')}</b><br><span class="meta">${U.esc(c.r.motivo)}</span></li>`).join('')}</ul></details>` : '';
    $('#lat-nv').textContent = st.nivel;
    $('#lat-ab').textContent = N('Infusion') ? `· ${st.abates.toLocaleString('pt-BR')} abates` : '';
    const c = calcular(), R = c.R;
    const f1 = v => (Math.round(v * 10) / 10).toLocaleString('pt-BR');
    const pct = v => (Math.round(v * 1000) / 10).toLocaleString('pt-BR') + '%';
    const linha = (nome, [a, b], fmt, dica) => {
      const dif = Math.abs(b - a) > 1e-9;
      const sobe = b > a;
      return `<tr title="${U.esc(dica || '')}"><th>${nome}</th><td>${fmt(b)}</td><td class="${dif ? (sobe ? 'sobe' : 'desce') : ''}">${dif ? (sobe ? '▲ ' : '▼ ') + fmt(a) : '='}</td></tr>`;
    };
    alvo.innerHTML = `
      <table class="tab-attr">
        <tr class="cab"><th></th><td>Com a build</td><td>Sem itens</td></tr>
        ${linha('Vida máxima', R.vida, f1)}
        ${R.escudo[1] > 0 ? linha('Escudo', R.escudo, f1, 'Recarrega após alguns segundos sem levar dano') : ''}
        ${linha('Regeneração', R.regen, v => f1(v) + ' PV/s')}
        ${linha('Dano', R.dano, f1, 'Dano base do personagem (multiplica todas as habilidades)')}
        ${linha('Vel. de ataque', R.atk, v => f1(v * 100) + '%')}
        ${linha('Chance de crítico', R.crit, v => f1(v) + '%')}
        ${linha('Dano crítico', R.critMult, v => f1(v * 100) + '%')}
        ${linha('Vel. de movimento', R.mov, v => f1(v) + ' m/s')}
        ${linha('Correndo', R.corrida, v => f1(v) + ' m/s')}
        ${linha('Armadura', R.arm, f1)}
        ${linha('Redução de dano', R.reducao, pct, 'Armadura / (100 + armadura)')}
        ${R.bloqueio[1] > 0 ? linha('Chance de bloqueio', R.bloqueio, pct) : ''}
        ${linha('Pulos', R.pulos, v => String(v))}
        ${R.sorte[1] !== 0 ? linha('Sorte', R.sorte, v => (v > 0 ? '+' : '') + v) : ''}
        ${R.recarga[1] !== 1 ? linha('Recarga das habilidades', R.recarga, v => pct(v) + ' do tempo') : ''}
        ${R.cura[1] !== 1 ? linha('Força da cura', R.cura, v => pct(v)) : ''}
        ${st.equip && R.recEquip[1] !== 1 ? linha('Recarga do equipamento', R.recEquip, v => pct(v) + ' do tempo') : ''}
        ${st.equip && EQUIP[st.equip].cd ? `<tr><th>Equipamento</th><td colspan="2">${f1(EQUIP[st.equip].cd * R.recEquip[1])}s de recarga</td></tr>` : ''}
      </table>
      ${c.cargas.length ? `<p class="meta"><b>Cargas extras:</b> ${c.cargas.join(' · ')}</p>` : ''}
      ${c.procs.length ? `<h4>Chances ao acertar</h4><table class="tab-attr procs">${c.procs.map(([n, p, ps, e]) => `<tr><th>${U.esc(n)}</th><td>${pct(p)}${c.sorte && Math.abs(ps - p) > 1e-6 ? ` <span class="${ps > p ? 'sobe' : 'desce'}">→ ${pct(ps)}</span>` : ''}</td><td class="meta">${U.esc(e)}</td></tr>`).join('')}</table>
        <p class="meta">Chance por golpe com coeficiente 1,0. ${c.sorte ? 'A seta mostra a chance com a sorte da build.' : ''}</p>` : ''}
      ${c.cond.length ? `<h4>Bônus em situações</h4><ul class="cond">${c.cond.map(([n, t]) => `<li><b>${U.esc(n)}:</b> ${U.esc(t)}</li>`).join('')}</ul>` : ''}
      ${c.notas.length ? `<ul class="cond notas">${c.notas.map(t => `<li>${U.esc(t)}</li>`).join('')}</ul>` : ''}
      ${c.total ? `<p class="meta">${c.total} item(ns) na build.</p>` : '<p class="meta">Adicione itens para ver os atributos mudarem.</p>'}`;
  }

  /* ---------- Combinações ruins ---------- */
  const TIPO_TXT = { impossivel: 'Não dá para ter junto', anula: 'Anula / estraga', atrapalha: 'Atrapalha' };
  const naBuild = id => (st && (st.inv[id] || st.equip === id));
  function blocoConflitos(id, max) {
    const regs = window.conflitosDe ? window.conflitosDe(id) : [];
    const aviso = (window.AVISOS_ITEM || {})[id];
    if (!regs.length && !aviso) return '';
    return `<div class="conf">
      ${regs.length ? '<h5>⚠ Não combina com</h5>' : ''}
      ${regs.map(r => {
        const outros = r.outros.slice().sort((a, b) => (naBuild(b) ? 1 : 0) - (naBuild(a) ? 1 : 0));
        const mostrar = outros.slice(0, max || 14);
        return `<div class="conf-item conf-${r.tipo}">
          <span class="conf-tipo">${TIPO_TXT[r.tipo]}</span>
          <div class="conf-icones">${mostrar.map(o => { const x = ITEM[o] || EQUIP[o]; return x ? `<span class="conf-ic ${naBuild(o) ? 'na-build' : ''}" title="${U.esc(x.pt.name)}${naBuild(o) ? ' (está na sua build)' : ''}" style="--c:${U.rar(x.rarity).cor}">${U.img(x.img, x.pt.name, 'mini')}</span>` : ''; }).join('')}${outros.length > mostrar.length ? `<small>+${outros.length - mostrar.length}</small>` : ''}</div>
          <p>${U.esc(r.motivo)}</p></div>`; }).join('')}
      ${aviso ? `<p class="conf-aviso">⚠ ${U.esc(aviso)}</p>` : ''}
    </div>`;
  }
  /* Itens que a comunidade raramente usa com o sobrevivente atual */
  function poucoUsado(id) {
    if (!st) return null;
    const b = B.sobreviventes[st.s.name]; if (!b || !b.poucoUsado) return null;
    return b.poucoUsado.find(r => r.itens.includes(id)) || null;
  }
  function blocoPouco(id) {
    const r = poucoUsado(id); if (!r) return '';
    return `<div class="pouco"><h5>👎 Raramente usado com ${U.esc(st.s.pt.name)}</h5><p>${U.esc(r.motivo)}</p><p class="meta">Pode usar, mas a comunidade costuma evitar.</p></div>`;
  }
  /* Sinergias */
  function blocoSinergias(id, max) {
    const regs = window.sinergiasDe ? window.sinergiasDe(id) : [];
    if (!regs.length) return '';
    return `<div class="sin"><h5>✅ Combina com</h5>
      ${regs.map(r => {
        const outros = r.outros.slice().sort((a, b) => (naBuild(b) ? 1 : 0) - (naBuild(a) ? 1 : 0));
        const mostrar = outros.slice(0, max || 12);
        return `<div class="sin-item"><span class="sin-foco">${U.esc(r.foco)}</span>
          <div class="conf-icones">${mostrar.map(o => { const x = ITEM[o] || EQUIP[o]; return x ? `<span class="conf-ic ${naBuild(o) ? 'na-build-ok' : ''}" title="${U.esc(x.pt.name)}${naBuild(o) ? ' (está na sua build)' : ''}" style="--c:${U.rar(x.rarity).cor}">${U.img(x.img, x.pt.name, 'mini')}</span>` : ''; }).join('')}${outros.length > mostrar.length ? `<small>+${outros.length - mostrar.length}</small>` : ''}</div>
          <p>${U.esc(r.motivo)}</p></div>`; }).join('')}</div>`;
  }
  const temSinergia = id => (window.sinergiasDe ? window.sinergiasDe(id) : []).some(r => r.outros.some(naBuild));
  function sinergiasNaBuild() {
    const out = [];
    (window.SINERGIAS || []).forEach(r => {
      const A = r.a.filter(naBuild), Bx = r.b.filter(x => naBuild(x) && !A.includes(x));
      if (A.length && Bx.length) out.push({ A, B: Bx, r });
    });
    return out;
  }
  function sugestoes() {
    const pontos = {};
    (window.SINERGIAS || []).forEach(r => {
      const temA = r.a.some(naBuild), temB = r.b.some(naBuild);
      const add = lista => lista.forEach(x => { if (!naBuild(x) && ITEM[x] && !(window.conflitosDe(x) || []).some(c => c.outros.some(naBuild)) && !poucoUsado(x)) pontos[x] = (pontos[x] || 0) + 1; });
      if (temA) add(r.b); if (temB) add(r.a);
    });
    return Object.entries(pontos).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([id]) => id);
  }
  window.blocoSinergiasItem = id => { U = U || window.UI; return blocoSinergias(id, 30); };

  /* Pares em conflito dentro da build atual */
  function conflitosNaBuild() {
    const presentes = Object.keys(st.inv).concat(st.equip ? [st.equip] : []);
    const vistos = new Set(), out = [];
    (window.COMBINACOES || []).forEach(r => {
      const A = r.a.filter(naBuild), Bx = r.b.filter(naBuild);
      if (A.length && Bx.length) { const k = A.join() + '|' + Bx.join(); if (!vistos.has(k)) { vistos.add(k); out.push({ A, B: Bx, r }); } }
    });
    return presentes.length ? out : [];
  }
  const temConflito = id => (window.conflitosDe ? window.conflitosDe(id) : []).some(r => r.outros.some(naBuild));
  window.blocoConflitosItem = (id) => { U = U || window.UI; return blocoConflitos(id, 30); };

  /* ---------- Tooltip ---------- */
  let tipEl = null, tipTimer = null;
  function ligarTooltips(root) {
    if (root.dataset.tips) return; root.dataset.tips = '1';
    root.addEventListener('pointerover', e => { const t = e.target.closest('[data-tip]'); if (t && e.pointerType === 'mouse') mostrarTip(t); });
    root.addEventListener('pointerout', e => { const t = e.target.closest('[data-tip]'); if (t && !t.contains(e.relatedTarget)) esconderTip(); });
    root.addEventListener('touchstart', e => { const t = e.target.closest('[data-tip]'); if (!t) return; clearTimeout(tipTimer); tipTimer = setTimeout(() => { mostrarTip(t); t.dataset.segurou = '1'; }, 450); }, { passive: true });
    root.addEventListener('touchend', e => { clearTimeout(tipTimer); const t = e.target.closest('[data-tip]'); if (t && t.dataset.segurou) { e.preventDefault(); delete t.dataset.segurou; } });
    root.addEventListener('touchmove', () => clearTimeout(tipTimer), { passive: true });
  }
  function mostrarTip(el) {
    const [tipo, id] = el.dataset.tip.split(':');
    const x = tipo === 'e' ? EQUIP[id] : ITEM[id]; if (!x) return;
    if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'tip'; tipEl.setAttribute('role', 'tooltip'); document.body.appendChild(tipEl); document.addEventListener('scroll', esconderTip, { passive: true }); document.addEventListener('touchstart', e => { if (!e.target.closest('[data-tip]')) esconderTip(); }, { passive: true }); }
    const r = U.rar(x.rarity);
    const n = tipo === 'i' ? (st && st.inv[id]) || 0 : 0;
    const stats = (x.stats || []).filter(s => s.stat && s.stack !== 'ProcCoeff');
    tipEl.style.setProperty('--c', r.cor);
    tipEl.innerHTML = `
      <div class="tip-cab">${U.img(x.img, '', 'icone')}<div><strong>${U.esc(x.pt.name)}</strong><br><span class="badge rar" style="--c:${r.cor}">${U.esc(U.nomeRar(x.rarity))}</span> ${U.dlcBadge(x.dlc)}</div></div>
      ${U.avisoDLC(x.dlc, tipo === 'e' ? 'Equipamento' : 'Item')}
      ${x.pt.quote ? `<p class="citacao">${U.rico(x.pt.quote)}</p>` : ''}
      <p>${U.rico(x.pt.desc)}</p>
      ${x.cd ? `<p class="meta">Recarga: ${x.cd}s</p>` : ''}
      ${stats.length ? `<table class="tab-attr"><tr><th></th><td><b>1 cópia</b></td>${n > 1 ? `<td><b>${n} cópias</b></td>` : ''}</tr>${stats.map(s => `<tr><th>${U.esc(T.atributo[s.stat] || s.stat)}</th><td>${U.esc(valorStat(s, 1))}</td>${n > 1 ? `<td class="sobe">${U.esc(valorStat(s, n))}</td>` : ''}</tr>`).join('')}</table>` : ''}
      ${n ? `<p class="meta">Na build: ${n} cópia(s)</p>` : ''}
      ${blocoPouco(id)}
      ${blocoConflitos(id)}
      ${blocoSinergias(id)}`;
    tipEl.classList.add('on');
    const rc = el.getBoundingClientRect(), tw = tipEl.offsetWidth, th = tipEl.offsetHeight;
    let left = rc.right + 10, top = rc.top;
    if (left + tw > innerWidth - 8) left = rc.left - tw - 10;
    if (left < 8) { left = Math.max(8, Math.min(innerWidth - tw - 8, rc.left + rc.width / 2 - tw / 2)); top = rc.bottom + 8; if (top + th > innerHeight - 8) top = rc.top - th - 8; }
    top = Math.max(8, Math.min(innerHeight - th - 8, top));
    tipEl.style.left = left + 'px'; tipEl.style.top = top + 'px';
  }
  function esconderTip() { if (tipEl) tipEl.classList.remove('on'); }
  function limparAviso() { const t = document.getElementById('mb-aviso'); if (t) t.classList.remove('on'); }

  window.Montador = { linkPara: q => { U = U || window.UI; return linkPara(q); }, render, esconderTip: () => { esconderTip(); limparAviso(); } };
})();
