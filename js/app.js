/* Catálogo Risk of Rain 2 em PT-BR — lógica da página (sem dependências). */
(function () {
  'use strict';
  const D = window.RORDATA, T = window.TXT;
  const $ = (s, el = document) => el.querySelector(s);
  const app = $('#app');
  const estado = { mostrarEN: lerPref('mostrarEN', false) };

  function lerPref(k, d) { try { const v = localStorage.getItem('ror2-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function salvarPref(k, v) { try { localStorage.setItem('ror2-' + k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const semAcento = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  /* Texto com marcação [d]...[/] -> HTML colorido */
  function rico(txt) {
    if (!txt) return '';
    let out = '', i = 0, abertos = 0;
    const s = esc(txt);
    const re = /\[(\/|[a-zA-Z#0-9]+)\]/g;
    let m;
    while ((m = re.exec(s))) {
      out += s.slice(i, m.index);
      if (m[1] === '/') { if (abertos > 0) { out += '</span>'; abertos--; } }
      else { out += '<span class="t-' + m[1].toLowerCase() + '">'; abertos++; }
      i = re.lastIndex;
    }
    out += s.slice(i);
    while (abertos-- > 0) out += '</span>';
    return out.replace(/\n/g, '<br>');
  }
  const semTags = s => String(s || '').replace(/\[[^\]]*\]/g, '');

  const desafio = nome => { const d = (window.DESAFIOS || {})[nome]; return d ? `${d} <span class="en">Desafio: “${esc(nome)}”</span>` : `desafio “${esc(nome)}”`; };
  const comoLiberarSurv = s => (window.LIBERAR_EXTRA || {})[s.name] ? esc(window.LIBERAR_EXTRA[s.name]) : s.unlock ? desafio(s.unlock) : 'disponível desde o início' + (s.dlc ? ' (com a DLC ' + esc((T.dlc[s.dlc] || {}).pt || s.dlc) + ')' : '') + '.';
  const rar = r => T.raridade[r] || { pt: r, cor: '#9aa3ad', ordem: 99, info: '' };
  const nomeRar = r => { const x = rar(r); return x.sub && x.sub !== x.pt ? `${x.pt} · ${x.sub}` : x.pt; };
  /* Agrupa itens por raridade (ordem do jogo) e devolve HTML com um título por grupo */
  function agrupado(lista, tile) {
    const grupos = {};
    lista.forEach(x => { const k = rar(x.rarity).pt; (grupos[k] = grupos[k] || { r: x.rarity, xs: [] }).xs.push(x); });
    return Object.values(grupos).sort((a, b) => rar(a.r).ordem - rar(b.r).ordem).map(g => `
      <section class="grupo-rar" style="--c:${rar(g.r).cor}">
        <h3 class="grupo-tit"><span class="bolinha"></span>${esc(rar(g.r).apelido || rar(g.r).pt)} <span class="grupo-sub">${esc(rar(g.r).sub || '')}</span> <small>· ${g.xs.length}</small></h3>
        ${rar(g.r).info ? `<p class="meta grupo-info">${esc(rar(g.r).info)}</p>` : ''}
        <div class="grupo-grade">${g.xs.map(tile).join('')}</div>
      </section>`).join('');
  }
  const dlcBadge = d => d && T.dlc[d] ? `<span class="badge dlc" style="--c:${T.dlc[d].cor}" title="Precisa da DLC paga ${esc(T.dlc[d].pt)} (comprada na Steam)">💲 ${T.dlc[d].sigla}</span>` : '';
  /* Faixa explicando que o conteúdo exige uma DLC paga */
  const avisoDLC = (d, oque) => d && T.dlc[d] ? `<p class="aviso-dlc" style="--c:${T.dlc[d].cor}">📦 ${esc(oque || 'Conteúdo')} da <b>DLC paga ${esc(T.dlc[d].pt)}</b>. Só aparece no jogo se você comprou essa expansão na Steam e ela está ativada ao começar a partida.</p>` : '';
  /* DLC exigida por um tipo de skin */
  const DLC_SKIN = { 'Cleared Prime Meridian': 'SotS', Purge: 'AC', 'Accept and Decompile': 'AC', 'Dying to Meet You': 'HC', 'Memento Mori': 'HC', 'Against All Odds': 'HC' };
  const dlcDaSkin = (k, s) => s.dlc || DLC_SKIN[k.how] || '';
  const img = (src, alt, cls = '') => src ? `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : `<div class="${cls} sem-img" aria-hidden="true">?</div>`;
  const nomeEN = en => estado.mostrarEN ? `<span class="en">${esc(en)}</span>` : '';

  /* ---------- Navegação ---------- */
  const ABAS = [
    ['montar', 'Montar Build'], ['claude', '🤖 Builds do Claude'], ['quebradas', '🔥 Builds Quebradas'], ['sobreviventes', 'Sobreviventes'], ['itens', 'Itens'], ['equipamentos', 'Equipamentos'],
    ['artefatos', 'Artefatos'], ['totens', '🗿 Totens e Locais'], ['skins', 'Skins'], ['guia', 'Guia']
  ];
  function nav(ativa) {
    $('#abas').innerHTML = ABAS.map(([id, n]) => `<a href="#/${id}" class="${ativa === id ? 'ativa' : ''}">${n}</a>`).join('');
  }

  function rota() {
    const bruto = location.hash.replace(/^#\/?/, '');
    const [caminho, query] = bruto.split('?');
    const h = decodeURIComponent(caminho) || 'montar';
    const [aba, id] = h.split('/');
    nav(aba);
    fecharPainel();
    if (window.Montador) window.Montador.esconderTip();
    window.scrollTo(0, 0);
    if (aba === 'montar') return window.Montador.render(app, id, query);
    if (aba === 'sobreviventes' && id) return telaSobrevivente(id);
    ({ sobreviventes: telaSobreviventes, itens: () => telaItens('itens', id), equipamentos: () => telaItens('equipamentos', id),
       artefatos: telaArtefatos, skins: telaSkins, quebradas: telaQuebradas, claude: () => telaClaude(id), totens: () => telaTotens(id), guia: telaGuia, busca: () => telaBusca(id) }[aba] || telaSobreviventes)();
  }

  /* ---------- Sobreviventes ---------- */
  function telaSobreviventes() {
    app.innerHTML = `
      <section class="intro"><h1>Sobreviventes</h1><p>${D.survivors.length} personagens jogáveis. Toque em um para ver atributos, todas as habilidades e as skins.</p></section>
      <div class="grade-surv">${D.survivors.map(s => `
        <a class="card-surv" href="#/sobreviventes/${slug(s.name)}">
          ${img(s.img, s.pt.name, 'retrato')}
          <div><strong>${esc(s.pt.name)}</strong>${s.pt.name !== s.name ? `<span class="en">${esc(s.name)}</span>` : ''}</div>
          ${dlcBadge(s.dlc)}${s.name === 'Heretic' ? '<span class="badge oculto">Secreto</span>' : ''}
        </a>`).join('')}</div>`;
  }

  function telaSobrevivente(id) {
    const s = D.survivors.find(x => slug(x.name) === id);
    if (!s) return telaSobreviventes();
    const ordemSlot = ['Passive', 'Primary', 'Secondary', 'Utility', 'Special', 'Litany', 'Drone'];
    const grupos = ordemSlot.map(t => [t, s.skills.filter(k => k.type === t)]).filter(g => g[1].length);
    const st = (b, l) => b == null ? '—' : `${b}${l ? ` <small>(+${l}/nível)</small>` : ''}`;
    app.innerHTML = `
      <a class="voltar" href="#/sobreviventes">← Sobreviventes</a>
      <section class="surv-topo">
        ${img(s.img, s.pt.name, 'retrato grande')}
        <div class="surv-info">
          <h1>${esc(s.pt.name)} ${dlcBadge(s.dlc)}</h1>
          ${s.pt.name !== s.name ? `<p class="en">${esc(s.name)}</p>` : ''}
          <p class="umbra">Umbra: “${esc(s.pt.umbra)}”${nomeEN(s.umbra)}</p>
          <p>${esc(s.pt.desc)}</p>
          ${avisoDLC(s.dlc, 'Personagem')}
          <p class="desbloq"><b>Como liberar:</b> ${comoLiberarSurv(s)}</p>
          <table class="stats">
            <tr><th>Vida</th><td>${st(s.hp, s.hpl)}</td><th>Dano</th><td>${st(s.dmg, s.dmgl)}</td></tr>
            <tr><th>Regeneração</th><td>${st(s.regen, s.regenl)} <small>PV/s</small></td><th>Velocidade</th><td>${st(s.speed)} <small>m/s</small></td></tr>
            <tr><th>Armadura</th><td>${st(s.armor)}</td><th></th><td></td></tr>
          </table>
        </div>
      </section>
      <h2>Habilidades</h2>
      ${grupos.map(([t, ks]) => `
        <h3 class="slot">${T.slot[t] || t}${ks.length > 1 && t !== 'Passive' ? ` <small>· ${ks.length} opções</small>` : ''}</h3>
        <div class="lista-hab">${ks.map(k => `
          <article class="hab">
            ${img(k.img, k.pt.name, 'icone')}
            <div>
              <h4>${esc(k.pt.name)} ${nomeEN(k.name)}</h4>
              <p>${rico(k.pt.desc)}</p>
              <p class="meta">${k.cd ? `Recarga: <b>${esc(k.cd)}s</b>` : ''}${k.unlock ? `<br>🔒 Liberar: ${desafio(k.unlock)}` : ''}</p>
              ${estado.mostrarEN ? `<p class="original">${rico(k.desc)}</p>` : ''}
            </div>
          </article>`).join('')}</div>`).join('')}
      <h2>Skins</h2>
      <div class="grade-skins">${s.skins.map(k => cardSkin(k, s)).join('')}</div>
      <section class="frases">
        <p><b>Ao escapar:</b> ${esc(s.pt.escape)}</p>
        <p><b>Ao desaparecer:</b> ${esc(s.pt.vanish)}</p>
      </section>`;
  }

  function cardSkin(k, s) {
    return `<figure class="skin" tabindex="0">
      ${img(k.render, k.name, 'render')}
      ${dlcDaSkin(k, s) ? `<span class="skin-dlc">${dlcBadge(dlcDaSkin(k, s))}</span>` : ''}
      <figcaption><strong>${esc(k.pt || k.name)}</strong><span class="skin-tipo">${k.how === 'Default' ? 'Visual padrão' : esc(nomeTipoSkin(k.how))}</span></figcaption>
      <div class="skin-como" role="tooltip"><b>🔒 Como pegar</b><p>${esc(k.how === 'Mastery' ? `Como ${s.pt.name}, termine uma partida (ou se oblitere) na dificuldade Monção.` : k.howPt)}</p>${dlcDaSkin(k, s) ? `<p class="skin-dlc-txt">📦 Precisa da DLC paga ${esc(T.dlc[dlcDaSkin(k, s)].pt)} (Steam).</p>` : ''}</div>
    </figure>`;
  }

  /* ---------- Itens / Equipamentos ---------- */
  const filtros = { itens: { r: '', dlc: '', cat: '', q: '' }, equipamentos: { r: '', dlc: '', cat: '', q: '' } };
  function telaItens(tipo, abrir) {
    const lista = tipo === 'itens' ? D.items : D.equipment;
    const f = filtros[tipo];
    const rars = [...new Set(lista.map(x => x.rarity))].sort((a, b) => rar(a).ordem - rar(b).ordem);
    const cats = tipo === 'itens' ? Object.keys(T.categoria) : [];
    app.innerHTML = `
      <section class="intro"><h1>${tipo === 'itens' ? 'Itens' : 'Equipamentos'}</h1>
        <p>${tipo === 'itens' ? 'Itens passivos: ficam no inventário e acumulam. A cor da borda indica a raridade.' : 'Equipamentos ativos: um por vez, ativados com um botão e com recarga.'}</p></section>
      <div class="filtros">
        <input type="search" id="f-q" placeholder="Buscar por nome ou efeito…" value="${esc(f.q)}">
        <div class="chips" id="f-r">
          <button data-v="" class="${!f.r ? 'on' : ''}">Todas</button>
          ${rars.map(r => `<button data-v="${esc(r)}" class="${f.r === r ? 'on' : ''}" style="--c:${rar(r).cor}">${esc(rar(r).apelido || rar(r).pt)}</button>`).join('')}
        </div>
        <div class="linha">
          <select id="f-dlc"><option value="">Jogo base + todas as DLCs</option><option value="base" ${f.dlc === 'base' ? 'selected' : ''}>Só jogo base</option>
            ${Object.entries(T.dlc).map(([k, v]) => `<option value="${k}" ${f.dlc === k ? 'selected' : ''}>${v.pt}</option>`).join('')}</select>
          ${cats.length ? `<select id="f-cat"><option value="">Todas as categorias</option>${cats.map(c => `<option value="${c}" ${f.cat === c ? 'selected' : ''}>${T.categoria[c]}</option>`).join('')}</select>` : ''}
        </div>
        <p class="info-rar" id="info-rar"></p>
      </div>
      <div id="grade"></div>`;
    const desenhar = () => {
      const q = semAcento(f.q);
      const res = lista.filter(x =>
        (!f.r || x.rarity === f.r) &&
        (!f.dlc || (f.dlc === 'base' ? !x.dlc : x.dlc === f.dlc)) &&
        (!f.cat || (x.cats || []).includes(f.cat)) &&
        (!q || semAcento(x.pt.name + ' ' + x.name + ' ' + semTags(x.pt.desc) + ' ' + semTags(x.pt.quote)).includes(q))
      ).sort((a, b) => rar(a.rarity).ordem - rar(b.rarity).ordem || a.pt.name.localeCompare(b.pt.name, 'pt'));
      $('#info-rar').textContent = f.r ? rar(f.r).info : `${res.length} de ${lista.length}`;
      const tile = x => `
        <button class="tile" data-id="${esc(x.id)}" style="--c:${rar(x.rarity).cor}" title="${esc(x.pt.name)}">
          ${img(x.img, x.pt.name, 'icone')}
          <span class="nome">${esc(x.pt.name)}</span>
          <span class="resumo">${esc(semTags(x.pt.quote || x.pt.desc))}</span>
          ${dlcBadge(x.dlc)}
        </button>`;
      $('#grade').innerHTML = res.length ? agrupado(res, tile) : '<p class="vazio">Nada encontrado com esses filtros.</p>';
    };
    $('#f-q').addEventListener('input', e => { f.q = e.target.value; desenhar(); });
    $('#f-r').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; f.r = b.dataset.v; telaItens(tipo); });
    $('#f-dlc').addEventListener('change', e => { f.dlc = e.target.value; desenhar(); });
    if ($('#f-cat')) $('#f-cat').addEventListener('change', e => { f.cat = e.target.value; desenhar(); });
    $('#grade').addEventListener('click', e => { const b = e.target.closest('.tile'); if (b) abrirItem(tipo, b.dataset.id); });
    desenhar();
    if (abrir) abrirItem(tipo, abrir, true);
  }

  const porNome = {};
  D.items.forEach(x => { porNome[x.name] = ['itens', x]; });
  D.equipment.forEach(x => { porNome[x.name] = ['equipamentos', x]; });
  const linkItem = nome => {
    const r = porNome[nome];
    return r ? `<a href="#/${r[0]}/${esc(r[1].id)}" class="link-item" style="--c:${rar(r[1].rarity).cor}">${esc(r[1].pt.name)}</a>` : esc(nome);
  };

  /* opc.montador: painel aberto de dentro do montador (não mexe na URL nem bloqueia a tela) */
  let painelMontador = null;
  function abrirItem(tipo, id, semHistorico, opc) {
    const x = (tipo === 'itens' ? D.items : D.equipment).find(i => i.id === id);
    if (!x) return;
    painelMontador = opc && opc.montador ? opc : null;
    $('#painel').classList.toggle('solto', !!painelMontador);
    if (!semHistorico && !painelMontador) history.replaceState(null, '', `#/${tipo}/${id}`);
    const r = rar(x.rarity);
    const stats = (x.stats || []).filter(s => s.stat);
    $('#painel-conteudo').innerHTML = `
      <div class="det-topo" style="--c:${r.cor}">
        ${img(x.img, x.pt.name, 'icone grande')}
        <div>
          <h2>${esc(x.pt.name)}</h2>
          ${x.pt.name !== x.name ? `<p class="en">${esc(x.name)}</p>` : ''}
          <p><span class="badge rar" style="--c:${r.cor}">${esc(nomeRar(x.rarity))}</span> ${dlcBadge(x.dlc)} ${(x.cats || []).map(c => `<span class="badge">${T.categoria[c]}</span>`).join(' ')}</p>
        </div>
      </div>
      ${avisoDLC(x.dlc, tipo === 'itens' ? 'Item' : 'Equipamento')}
      ${x.pt.quote ? `<p class="citacao">${rico(x.pt.quote)}</p>` : ''}
      <p class="desc">${rico(x.pt.desc)}</p>
      ${x.cd ? `<p class="meta">Recarga: <b>${esc(x.cd)}s</b></p>` : ''}
      ${stats.length ? `<table class="tab-stats"><thead><tr><th>Atributo</th><th>Valor</th><th>Por cópia</th><th>Acúmulo</th></tr></thead><tbody>
        ${stats.map(s => { const a = T.acumulo[s.stack] || { pt: s.stack || '—', info: '' };
          return `<tr><td>${esc(T.atributo[s.stat] || s.stat)}</td><td>${esc(s.value)}</td><td>${esc(s.add || '—')}</td><td title="${esc(a.info)}">${esc(a.pt)}</td></tr>`; }).join('')}
      </tbody></table>` : ''}
      <ul class="fatos">
        ${x.unlock ? `<li><b>Como liberar:</b> ${desafio(x.unlock)}</li>` : ''}
        ${x.boss ? `<li><b>Quem solta:</b> ${esc(x.boss)}</li>` : ''}
        ${x.corrupt ? `<li><b>Versão do Vazio:</b> ${linkItem(x.corrupt)}</li>` : ''}
        ${x.uncorrupt ? `<li><b>Corrompe:</b> ${String(x.uncorrupt).split(/\s*,\s*|\s+and\s+/).map(linkItem).join(', ')}</li>` : ''}
        ${x.consumed ? `<li><b>Depois de usado vira:</b> ${linkItem(x.consumed)}</li>` : ''}
        ${x.elite ? '<li><b>Tipo:</b> aspecto de elite (raro de inimigos elite)</li>' : ''}
      </ul>
      ${window.blocoConflitosItem ? window.blocoConflitosItem(x.id) : ''}
      ${window.blocoSinergiasItem ? window.blocoSinergiasItem(x.id) : ''}
      ${estado.mostrarEN ? `<div class="original"><h4>Texto original (EN)</h4>${x.quote ? `<p>${rico(x.quote)}</p>` : ''}<p>${rico(x.desc)}</p></div>` : ''}`;
    if (painelMontador && painelMontador.topo) $('#painel-conteudo').insertAdjacentHTML('afterbegin', painelMontador.topo(tipo, x));
    $('#painel').classList.add('aberto');
    $('#painel').setAttribute('aria-hidden', 'false');
    $('#painel .fechar').focus();
  }
  function fecharPainel() { const p = $('#painel'); p.classList.remove('aberto'); p.setAttribute('aria-hidden', 'true'); }

  /* ---------- Builds do Claude ---------- */
  function telaClaude(alvo) {
    const L = window.BUILDS_CLAUDE || [];
    const IT = Object.fromEntries(D.items.map(x => [x.id, x])), EQ = Object.fromEntries(D.equipment.map(x => [x.id, x]));
    const mini = (x, n) => x ? `<span class="mini-item" title="${esc(x.pt.name)}${n > 1 ? ' ×' + n : ''}" style="--c:${rar(x.rarity).cor}">${img(x.img, x.pt.name, 'mini')}${n > 1 ? `<b>${n}</b>` : ''}</span>` : '';
    const ordem = ['Common', 'Uncommon', 'Legendary'];
    const card = b => {
      const s = D.survivors.find(x => x.name === b.s); if (!s) return '';
      const grupos = ordem.map(r => {
        const g = b.base.filter(([i]) => (IT[i] || {}).rarity === r); if (!g.length) return '';
        const tot = g.reduce((a, [, n]) => a + n, 0);
        return `<div class="bc-grupo"><span class="bc-rot" style="color:${rar(r).cor}">${esc(rar(r).apelido || rar(r).pt)} <small>${tot}</small></span><div class="mini-itens">${g.map(([i, n]) => mini(IT[i], n)).join('')}</div></div>`;
      }).join('');
      const eqLinha = id => { const e = EQ[id]; if (!e) return ''; return `<li>${img(e.img, e.pt.name, 'mini')}<div><strong>${esc(e.pt.name)}</strong>${e.unlock ? `<span>🔒 ${desafio(e.unlock)}</span>` : '<span>Já vem liberado.</span>'}</div></li>`; };
      const link = window.Montador.linkPara({ para: b.s, itens: b.base.concat(b.extras.map(e => [e[0], e[1]])), equip: b.equip, hab: b.hab });
      return `<article class="bc" id="bc-${slug(b.s)}">
        <header>${img(s.img, s.pt.name, 'retrato')}<div><p class="meta">${esc(s.pt.name)} ${dlcBadge(s.dlc)}</p><h3>${esc(b.nome)}</h3></div>
          <a class="btn-prim" href="${esc(link)}">Abrir no montador</a></header>
        <p class="bc-ideia">${esc(b.ideia)}</p>
        <div class="bc-cols">
          <section><h4>Itens base</h4>${grupos}
            <h4>Equipamento</h4><ul class="bc-lista">${eqLinha(b.equip)}</ul>
            <p class="meta">Se não tiver: ${b.equipAlt.map(id => EQ[id] ? esc(EQ[id].pt.name) + (EQ[id].unlock ? ' 🔒' : '') : '').join(', ')}.</p></section>
          <section><h4>Pegue se aparecer</h4><ul class="bc-lista">${b.extras.map(([i, n, m]) => { const x = IT[i]; return x ? `<li>${mini(x, n)}<div><strong>${esc(x.pt.name)}</strong><span>${esc(m)}</span></div></li>` : ''; }).join('')}</ul></section>
        </div>
        <p><b>Como jogar:</b> ${esc(b.jogar)}</p>
        <p class="meta"><b>Prioridade:</b> ${esc(b.prioridade)}</p>
      </article>`;
    };
    app.innerHTML = `
      <section class="intro"><h1>🤖 Builds do Claude</h1><p>Uma build por sobrevivente, montada a partir das habilidades padrão (as que já vêm liberadas) e do que cada item faz. As quantidades imitam uma partida de verdade: muitos brancos, menos verdes e poucos vermelhos. Em "Pegue se aparecer" estão os itens raros que valem a pena se cair: Vazio, amarelo, consagrado, refeição, uma maldição leve e um lunar.</p></section>
      <nav class="atalhos-surv">${L.map(b => { const s = D.survivors.find(x => x.name === b.s); return s ? `<a href="#/claude/${slug(b.s)}" data-pular-bc="${slug(b.s)}">${esc(s.pt.name)}</a>` : ''; }).join('')}</nav>
      <div class="lista-bc">${L.map(card).join('')}</div>`;
    $('.atalhos-surv').addEventListener('click', e => { const a = e.target.closest('[data-pular-bc]'); if (!a) return; e.preventDefault(); history.replaceState(null, '', '#/claude/' + a.dataset.pularBc); const el = document.getElementById('bc-' + a.dataset.pularBc); if (el) el.scrollIntoView({ behavior: 'smooth' }); });
    if (alvo) { const el = document.getElementById('bc-' + alvo); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 50); }
  }

  /* ---------- Builds quebradas ---------- */
  /* Sobreviventes que aproveitam pouco uma build geral (ou aviso de que serve para todos) */
  function blocoRendePouco(q) {
    if (q.para) return '';
    if (q.rendePouco && q.rendePouco.length) {
      return `<div class="rende-pouco"><h4>👎 Rende pouco com</h4><ul>${q.rendePouco.map(r => {
        const s = D.survivors.find(x => x.name === r.s);
        return `<li>${s ? img(s.img, s.pt.name, 'mini') : ''}<div><strong>${esc(s ? s.pt.name : r.s)}</strong><span>${esc(r.motivo)}</span></div></li>`;
      }).join('')}</ul><p class="meta">Com esses, a build padrão do personagem costuma ser melhor e mais divertida.</p></div>`;
    }
    return q.livre ? `<p class="serve-todos">✅ ${esc(q.livre)}</p>` : '';
  }
  function telaQuebradas() {
    const Q = window.QUEBRADAS || [];
    const IT = Object.fromEntries(D.items.map(x => [x.id, x])), EQ = Object.fromEntries(D.equipment.map(x => [x.id, x]));
    const mini = (x, n) => x ? `<span class="mini-item" title="${esc(x.pt.name)}${n > 1 ? ' ×' + n : ''}" style="--c:${rar(x.rarity).cor}">${img(x.img, x.pt.name, 'mini')}${n > 1 ? `<b>${n}</b>` : ''}</span>` : '';
    const card = q => {
      const s = q.para ? D.survivors.find(x => x.name === q.para) : null;
      const dlcs = [...new Set(q.itens.map(([i]) => (IT[i] || {}).dlc).concat([(EQ[q.equip] || {}).dlc, s && s.dlc]).filter(Boolean))];
      return `<article class="quebrada">
        <header>${s ? img(s.img, s.pt.name, 'retrato mini-ret') : '<div class="retrato mini-ret livre-ic">✦</div>'}
          <div><h3>${esc(q.nome)}</h3><p class="meta">${s ? 'Para ' + esc(s.pt.name) : 'Qualquer personagem'} · ${esc(q.foco)} ${dlcs.map(dlcBadge).join(' ')}</p></div></header>
        <p>${esc(q.resumo)}</p>
        <div class="mini-itens">${q.itens.map(([i, n]) => mini(IT[i], n)).join('')}${q.equip ? `<span class="sep">+</span>${mini(EQ[q.equip])}` : ''}</div>
        <details><summary>Como montar</summary><ol>${q.como.map(c => `<li>${esc(c)}</li>`).join('')}</ol>${q.nota ? `<p class="meta">💡 ${esc(q.nota)}</p>` : ''}</details>
        ${blocoRendePouco(q)}
        <a class="btn-prim" href="${esc(window.Montador.linkPara(q))}">Abrir no montador →</a>
      </article>`;
    };
    app.innerHTML = `
      <section class="intro"><h1>🔥 Builds Quebradas</h1><p>As combinações que a comunidade considera fortes demais. Abra qualquer uma no montador para ver os atributos e mexer nos itens. Quer montar do zero sem personagem? Use a <a href="#/montar/livre">Build livre</a>.</p></section>
      <h2>Funcionam com qualquer personagem</h2>
      <div class="lista-quebradas">${Q.filter(q => !q.para).map(card).join('')}</div>
      <h2>Próprias de um personagem</h2>
      <div class="lista-quebradas">${Q.filter(q => q.para).map(card).join('')}</div>`;
  }

  /* ---------- Artefatos ---------- */
  function telaArtefatos() {
    const simb = { '●': 'circ', '▲': 'tri', '■': 'quad', '◆': 'losango', '♦': 'losango' };
    app.innerHTML = `
      <section class="intro"><h1>Artefatos</h1><p>Modificadores que mudam as regras da partida. São ligados no menu antes de começar. O código mostra o padrão a digitar no Nível Desconhecido para liberar cada um.</p></section>
      <div class="lista-art">${D.artifacts.slice().sort((a, b) => a.pt.name.localeCompare(b.pt.name, 'pt')).map(a => `
        <article class="art">
          ${img(a.img, a.pt.name, 'icone')}
          <div class="art-txt">
            <h3>${esc(a.pt.name)} ${dlcBadge(a.dlc)} ${nomeEN('Artifact of ' + a.name)}</h3>
            <p>${rico(a.pt.desc)}</p>
            ${a.unlock ? `<p class="meta">🔒 Liberar: ${desafio(a.unlock)}</p>` : ''}
          </div>
          ${Array.isArray(a.code) ? `<div class="codigo" title="Código do artefato">${a.code.map(l => [...l].map(c => `<i class="${simb[c] || 'vazio'}"></i>`).join('')).join('')}</div>` : ''}
        </article>`).join('')}</div>`;
  }

  /* ---------- Totens e locais (interativos) ---------- */
  const RISCO = {
    perigo: { ic: '⛔', pt: 'Muda a partida', info: 'Chama monstros/chefe, mexe nos seus itens, sai da fase ou encerra a partida.' },
    atencao: { ic: '⚠️', pt: 'Atenção', info: 'Cobra vida, moeda ou itens, ou tem um efeito colateral.' },
    ok: { ic: '✅', pt: 'Seguro', info: 'Pode usar sem medo.' }
  };
  const filtroTot = { q: '', risco: '', dlc: '' };
  function telaTotens(alvo) {
    const I = window.INTERATIVOS; if (!I) return;
    if (alvo) { filtroTot.q = ''; filtroTot.risco = ''; filtroTot.dlc = ''; }
    const cats = I.categorias;
    app.innerHTML = `
      <section class="intro"><h1>🗿 Totens e Locais</h1><p>Tudo que dá para ativar no mapa: santuários (totens), baús, portais, impressoras, drones e as coisas que só existem em certos mapas. Antes de apertar o botão de interagir, confira aqui o que acontece.</p>
        <div class="leg-risco">${Object.entries(RISCO).map(([k, r]) => `<button data-risco="${k}" class="risco-${k}" title="${esc(r.info)}">${r.ic} ${r.pt}</button>`).join('')}<button data-risco="" class="todos">Todos</button></div>
      </section>
      <div class="filtros tot-filtros"><div class="linha">
        <input type="search" id="tot-q" placeholder="Buscar (ex.: montanha, sangue, portal azul)…" value="${esc(filtroTot.q)}">
        <select id="tot-dlc" aria-label="DLC"><option value="">Jogo base + todas as DLCs</option><option value="base" ${filtroTot.dlc === 'base' ? 'selected' : ''}>Só jogo base</option>${Object.entries(T.dlc).map(([k, d]) => `<option value="${k}" ${filtroTot.dlc === k ? 'selected' : ''}>Só ${esc(d.pt)}</option>`).join('')}</select>
      </div></div>
      <nav class="atalhos-surv atalhos-tot">${cats.map(c => `<a href="#tot-${c.id}" data-pular="${c.id}">${esc(c.pt)}</a>`).join('')}</nav>
      <div id="tot-lista"></div>`;
    const desenhar = () => {
      const q = semAcento(filtroTot.q.toLowerCase());
      const L = I.lista.filter(x => (!filtroTot.risco || x.risco === filtroTot.risco)
        && (!filtroTot.dlc || (filtroTot.dlc === 'base' ? !x.dlc : x.dlc === filtroTot.dlc))
        && (!q || semAcento([x.pt, x.en, x.faz, x.onde, x.cuidado].join(' ').toLowerCase()).includes(q)));
      document.querySelectorAll('.leg-risco button').forEach(b => b.classList.toggle('on', b.dataset.risco === filtroTot.risco));
      $('#tot-lista').innerHTML = cats.map(c => {
        const g = L.filter(x => x.cat === c.id); if (!g.length) return '';
        return `<section class="tot-cat" id="tot-${c.id}"><h2>${esc(c.pt)} <small>· ${g.length}</small></h2>${c.info ? `<p class="meta">${esc(c.info)}</p>` : ''}
          <div class="grade-tot">${g.map(x => `
            <article class="tot risco-${x.risco}" id="totem-${x.id}">
              <div class="tot-img">${img(x.img, x.pt)}<span class="tot-risco" title="${esc(RISCO[x.risco].info)}">${RISCO[x.risco].ic} ${RISCO[x.risco].pt}</span></div>
              <div class="tot-txt">
                <h3>${esc(x.pt)} ${dlcBadge(x.dlc)}</h3>
                <p class="en">${esc(x.en)}</p>
                <p class="tot-custo"><b>Custo:</b> ${esc(x.custo)}</p>
                <p>${esc(x.faz)}</p>
                ${x.cuidado ? `<p class="tot-cuidado">⚠ ${esc(x.cuidado)}</p>` : ''}
                <p class="meta">📍 ${esc(x.onde)}</p>
              </div>
            </article>`).join('')}</div></section>`;
      }).join('') || '<p class="vazio">Nada encontrado com esses filtros.</p>';
    };
    desenhar();
    $('#tot-q').addEventListener('input', e => { filtroTot.q = e.target.value; desenhar(); });
    $('#tot-dlc').addEventListener('change', e => { filtroTot.dlc = e.target.value; desenhar(); });
    $('.leg-risco').addEventListener('click', e => { const b = e.target.closest('[data-risco]'); if (!b) return; filtroTot.risco = filtroTot.risco === b.dataset.risco ? '' : b.dataset.risco; desenhar(); });
    $('.atalhos-tot').addEventListener('click', e => { const a = e.target.closest('[data-pular]'); if (!a) return; e.preventDefault(); const el = document.getElementById('tot-' + a.dataset.pular); if (el) el.scrollIntoView({ behavior: 'smooth' }); });
    if (alvo) { const el = document.getElementById('totem-' + alvo); if (el) { el.classList.add('destaque'); setTimeout(() => el.scrollIntoView({ block: 'center' }), 50); } }
  }

  /* ---------- Skins ---------- */
  function telaSkins() {
    const total = D.survivors.reduce((n, s) => n + s.skins.length, 0);
    app.innerHTML = `
      <section class="intro"><h1>Skins</h1><p>${total} visuais, separados por sobrevivente. Passe o mouse (ou toque) numa skin para ver como pegar. Skins são só cosméticas.</p></section>
      <nav class="atalhos-surv">${D.survivors.map(s => `<a href="#skins-${slug(s.name)}" data-pular="${slug(s.name)}" title="${esc(s.pt.name)}">${img(s.img, s.pt.name, 'mini')}</a>`).join('')}</nav>
      ${D.survivors.map(s => `
        <section class="skins-surv" id="skins-${slug(s.name)}">
          <h2><a href="#/sobreviventes/${slug(s.name)}">${img(s.img, '', 'mini')} ${esc(s.pt.name)}</a> ${dlcBadge(s.dlc)} <small>· ${s.skins.length} skins</small></h2>
          <p class="meta">🔒 Liberar o personagem: ${comoLiberarSurv(s)}</p>
          <div class="grade-skins">${s.skins.map(k => cardSkin(k, s)).join('')}</div>
        </section>`).join('')}`;
    $('.atalhos-surv').addEventListener('click', e => { const a = e.target.closest('[data-pular]'); if (!a) return; e.preventDefault(); document.getElementById('skins-' + a.dataset.pular).scrollIntoView({ behavior: 'smooth' }); });
  }
  const nomeTipoSkin = t => ({ Default: 'Padrão', Mastery: 'Maestria', 'Cleared Prime Meridian': 'Meridiano Primordial', Purge: 'Expurgo (Purge)', 'Accept and Decompile': 'Aceitar e Descompilar', 'Dying to Meet You': 'Morrendo de Vontade de Te Ver', 'Memento Mori': 'Memento Mori', 'Against All Odds': 'Contra Todas as Probabilidades', 'Unlocked by Default': 'Liberada desde o início' }[t] || t);

  /* ---------- Guia ---------- */
  function telaGuia() {
    const rI = Object.entries(T.raridade).filter(([k, v]) => v.info && !k.includes('('));
    app.innerHTML = `
      <section class="intro"><h1>Guia rápido</h1><p>O que significa cada cor, termo e palavra-chave usados no catálogo.</p></section>
      <h2>Cores do texto</h2>
      <ul class="legenda">
        <li><span class="t-d">Dano</span> — números e efeitos de dano</li>
        <li><span class="t-h">Cura / vida</span> — cura, vida, escudo e barreira</li>
        <li><span class="t-u">Utilidade</span> — velocidade, recarga, ouro e efeitos de controle</li>
        <li><span class="t-s">(+X por acúmulo)</span> — quanto cada cópia extra adiciona</li>
        <li><span class="t-hp">Desvantagem</span> — efeitos ruins para você</li>
        <li><span class="t-v">Vazio</span> — corrupção de itens</li>
      </ul>
      <h2>Raridades</h2>
      <ul class="lista-rar">${rI.map(([k, v]) => `<li><span class="bolinha" style="--c:${v.cor}"></span><b>${esc(v.pt)}</b> <span class="en">${esc(k)}</span><br>${esc(v.info)}</li>`).join('')}</ul>
      <h2>DLCs (expansões pagas)</h2>
      <p class="meta">As expansões são compradas à parte na loja da Steam (ou na loja do seu console). O que vem delas aparece no site com o selo 💲. Ao criar uma partida, cada DLC que você tem pode ser ligada ou desligada.</p>
      <ul class="lista-dlc">${Object.entries(T.dlc).map(([k, d]) => {
        const n = (l, f) => l.filter(x => x.dlc === k && (!f || f(x))).length;
        const sv = D.survivors.filter(s => s.dlc === k).map(s => s.pt.name);
        return `<li style="--c:${d.cor}"><div>${dlcBadge(k)} <b>${esc(d.pt)}</b> <small>(${d.ano})</small></div>
          <p>${esc(d.info)}</p>
          <p class="meta"><b>Personagens:</b> ${esc(sv.join(', ') || '—')} · <b>${n(D.items, x => !/Untiered/.test(x.rarity))}</b> itens · <b>${n(D.equipment)}</b> equipamentos · <b>${n(D.artifacts)}</b> artefatos</p></li>`; }).join('')}</ul>
      <h2>Conceitos</h2>
      <dl class="glossario">${T.conceitos.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
      <h2>Tipos de acúmulo</h2>
      <dl class="glossario">${Object.values(T.acumulo).map(a => `<dt>${esc(a.pt)}</dt><dd>${esc(a.info)}</dd>`).join('')}</dl>
      <h2>Palavras-chave das habilidades</h2>
      <dl class="glossario">${T.palavraChave.map(([pt, en, d]) => `<dt><span class="t-k">${esc(pt)}</span> <span class="en">${esc(en)}</span></dt><dd>${esc(d)}</dd>`).join('')}</dl>
      <p class="meta fonte">Dados: Risk of Rain 2 Wiki (riskofrain2.wiki.gg), dezembro de 2026. Tradução própria; alguns nomes podem diferir dos nomes oficiais do jogo em PT-BR.</p>`;
  }

  /* ---------- Busca global ---------- */
  function telaBusca(q) {
    q = q || '';
    const n = semAcento(q);
    const bate = (...t) => semAcento(t.join(' ')).includes(n);
    const its = D.items.filter(x => bate(x.pt.name, x.name)).map(x => ['itens', x]);
    const eqs = D.equipment.filter(x => bate(x.pt.name, x.name)).map(x => ['equipamentos', x]);
    const svs = D.survivors.filter(s => bate(s.pt.name, s.name));
    const hbs = D.survivors.flatMap(s => s.skills.filter(k => bate(k.pt.name, k.name)).map(k => [s, k]));
    const arts = D.artifacts.filter(a => bate(a.pt.name, a.name));
    const total = its.length + eqs.length + svs.length + hbs.length + arts.length;
    app.innerHTML = `<section class="intro"><h1>Busca: “${esc(q)}”</h1><p>${total} resultado(s).</p></section>
      ${svs.length ? `<h2>Sobreviventes</h2><div class="res">${svs.map(s => `<a href="#/sobreviventes/${slug(s.name)}">${img(s.img, '', 'mini')}${esc(s.pt.name)}</a>`).join('')}</div>` : ''}
      ${its.length + eqs.length ? `<h2>Itens e equipamentos</h2><div class="res">${its.concat(eqs).map(([t, x]) => `<a href="#/${t}/${esc(x.id)}" style="--c:${rar(x.rarity).cor}" class="r-item">${img(x.img, '', 'mini')}${esc(x.pt.name)}</a>`).join('')}</div>` : ''}
      ${hbs.length ? `<h2>Habilidades</h2><div class="res">${hbs.map(([s, k]) => `<a href="#/sobreviventes/${slug(s.name)}">${img(k.img, '', 'mini')}${esc(k.pt.name)} <small>(${esc(s.pt.name)})</small></a>`).join('')}</div>` : ''}
      ${arts.length ? `<h2>Artefatos</h2><div class="res">${arts.map(a => `<a href="#/artefatos">${img(a.img, '', 'mini')}${esc(a.pt.name)}</a>`).join('')}</div>` : ''}`;
  }

  /* ---------- Eventos globais ---------- */
  $('#busca-global').addEventListener('submit', e => {
    e.preventDefault();
    const q = $('#busca-global input').value.trim();
    if (q) location.hash = '#/busca/' + encodeURIComponent(q);
  });
  const chk = $('#mostrar-en');
  chk.checked = estado.mostrarEN;
  chk.addEventListener('change', () => { estado.mostrarEN = chk.checked; salvarPref('mostrarEN', chk.checked); rota(); });
  $('#painel .fechar').addEventListener('click', () => { fecharPainel(); if (painelMontador) { painelMontador = null; return; } const [a] = location.hash.replace(/^#\/?/, '').split('/'); history.replaceState(null, '', '#/' + a); });
  $('#painel').addEventListener('click', e => { if (e.target.id === 'painel') $('#painel .fechar').click(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#painel').classList.contains('aberto')) $('#painel .fechar').click(); });
  $('#painel-conteudo').addEventListener('click', e => {
    const a = e.target.closest('a.link-item'); if (!a) return;
    e.preventDefault(); const [, t, id] = a.getAttribute('href').split('/');
    if (painelMontador) { abrirItem(t, id, true, painelMontador); return; }
    if (location.hash.split('/')[1] === t) abrirItem(t, id); else location.hash = a.getAttribute('href');
  });
  window.UI = { abrirItem, fecharPainel: () => $('#painel .fechar').click(), painelAberto: () => $('#painel').classList.contains('aberto'), esc, slug, semAcento, semTags, rico, rar, nomeRar, agrupado, dlcBadge, avisoDLC, img };
  let ultimaRota = '';
  window.addEventListener('hashchange', () => {
    /* o montador atualiza a URL com replaceState (não dispara este evento);
       então qualquer hashchange aqui veio de fora (link colado, voltar) e redesenha */
    ultimaRota = location.hash.split('?')[0]; rota();
  });
  ultimaRota = location.hash.split('?')[0];
  rota();
})();
