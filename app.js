// Curtidas, filtro por escala global e ranking da página "Oportunidades 2027".
// Lê os dados dos próprios cartões (nota, critérios, categoria) e guarda as curtidas neste navegador.
(function () {
  'use strict';
  var KEY = 'oport2027:curtidas';

  function num(s) {
    var n = parseFloat(String(s || '').replace(',', '.'));
    return isNaN(n) ? 0 : n;
  }

  function loadLikes() {
    try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch (e) { return new Set(); }
  }
  var likes = loadLikes();
  function saveLikes() {
    try { localStorage.setItem(KEY, JSON.stringify(Array.from(likes))); } catch (e) { /* modo privado */ }
  }

  // Curtidas que chegam por link compartilhado: ...#curtidas=P06,C2-24
  var fromLink = location.hash.match(/curtidas=([^&]+)/);
  if (fromLink) {
    decodeURIComponent(fromLink[1]).split(',').forEach(function (id) { if (id.trim()) likes.add(id.trim()); });
    saveLikes();
  }

  function cardData(card) {
    var pid = card.querySelector('.pid');
    var crit = {};
    card.querySelectorAll('.bar').forEach(function (bar) {
      var k = bar.querySelector('b');
      var m = (bar.getAttribute('title') || '').match(/(\d+(?:[.,]\d+)?)\/10/);
      if (k) crit[k.textContent.trim()] = m ? num(m[1]) : 0;
    });
    var cat = '';
    var tag = card.querySelector('.tag');
    if (tag) {
      Array.prototype.forEach.call(tag.classList, function (c) { if (/^cat-[a-e]$/.test(c)) cat = c.slice(4).toUpperCase(); });
    }
    var score = card.querySelector('.score');
    var h3 = card.querySelector('h3');
    return {
      id: pid ? pid.textContent.trim() : '',
      nota: num(score && score.textContent),
      crit: crit,
      cat: cat,
      name: h3 ? h3.textContent.trim() : '',
    };
  }

  // Botão de curtir em todos os cartões (testes, top 10 e ranking) e selo de escala global.
  document.querySelectorAll('article.card, article.test').forEach(function (card) {
    var d = cardData(card);
    if (!d.id) return;
    var media = card.querySelector('.media') || card;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'like';
    btn.dataset.id = d.id;
    btn.setAttribute('aria-label', 'Curtir: ' + (d.name || d.id));
    btn.addEventListener('click', function (ev) { ev.preventDefault(); toggle(d.id); });
    media.appendChild(btn);
    var meta = card.querySelector('.meta');
    if (meta && d.crit.X !== undefined) {
      var x = document.createElement('span');
      x.className = 'xg';
      x.title = 'Escala internacional, de 0 a 10';
      x.textContent = 'Escala global ' + d.crit.X + '/10';
      meta.insertBefore(x, meta.querySelector('.pid'));
    }
  });

  var state = { sort: 'nota', minX: 0, cat: '', onlyLikes: false };
  var items = [];
  var grid = null;

  function paintLikes() {
    document.querySelectorAll('button.like').forEach(function (b) {
      var on = likes.has(b.dataset.id);
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? '♥ Curtido' : '♡ Curtir';
    });
    var c = document.getElementById('rk-likes-count');
    if (c) c.textContent = likes.size;
  }

  function toggle(id) {
    if (likes.has(id)) likes.delete(id); else likes.add(id);
    saveLikes();
    paintLikes();
    if (state.onlyLikes) render();
  }

  // Ranking: junta os cartões das categorias numa grade só, com ordenação e filtros.
  var todas = document.getElementById('todas');
  if (todas) {
    grid = document.createElement('div');
    grid.className = 'grid';
    grid.id = 'rk-grid';
    todas.querySelectorAll('section.cat').forEach(function (s) {
      s.querySelectorAll('article.card').forEach(function (card) {
        items.push({ el: card, d: cardData(card) });
        grid.appendChild(card);
      });
      s.parentNode.removeChild(s);
    });
    var bar = document.createElement('div');
    bar.className = 'rk-bar';
    bar.innerHTML =
      '<label>Ordenar por <select id="rk-sort">' +
        '<option value="nota">Nota geral</option>' +
        '<option value="X">Escala global</option>' +
        '<option value="M">Margem</option>' +
        '<option value="R">Recorrência</option>' +
        '<option value="E">Força da evidência</option>' +
        '<option value="V">Facilidade de MVP</option>' +
        '<option value="C">Espaço frente à concorrência</option>' +
      '</select></label>' +
      '<label>Escala global mínima <select id="rk-minx">' +
        '<option value="0">Todas</option><option value="5">5 ou mais</option><option value="6">6 ou mais</option>' +
        '<option value="7">7 ou mais</option><option value="8">8 (a maior nota de escala)</option>' +
      '</select></label>' +
      '<div class="rk-cats" role="group" aria-label="Categoria">' +
        '<button type="button" data-cat="" class="on">Todas</button>' +
        '<button type="button" data-cat="A">Uau</button>' +
        '<button type="button" data-cat="B">SaaS</button>' +
        '<button type="button" data-cat="C">Apps</button>' +
        '<button type="button" data-cat="D">Jogos</button>' +
        '<button type="button" data-cat="E">Outras</button>' +
      '</div>' +
      '<button type="button" id="rk-only" class="rk-only" aria-pressed="false">♥ Só curtidas (<span id="rk-likes-count">0</span>)</button>' +
      '<button type="button" id="rk-copy" class="rk-copy">Copiar curtidas</button>' +
      '<span id="rk-count" class="rk-count"></span>';
    var anchor = todas.querySelector('.intro') || todas.querySelector('h2');
    anchor.parentNode.insertBefore(bar, anchor.nextSibling);
    bar.parentNode.insertBefore(grid, bar.nextSibling);

    document.getElementById('rk-sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
    document.getElementById('rk-minx').addEventListener('change', function (e) { state.minX = Number(e.target.value); render(); });
    bar.querySelectorAll('.rk-cats button').forEach(function (b) {
      b.addEventListener('click', function () {
        state.cat = b.dataset.cat;
        bar.querySelectorAll('.rk-cats button').forEach(function (o) { o.classList.toggle('on', o === b); });
        render();
      });
    });
    document.getElementById('rk-only').addEventListener('click', function (e) {
      state.onlyLikes = !state.onlyLikes;
      e.currentTarget.classList.toggle('on', state.onlyLikes);
      e.currentTarget.setAttribute('aria-pressed', String(state.onlyLikes));
      render();
    });
    document.getElementById('rk-copy').addEventListener('click', copyLikes);
  }

  function value(d, k) { return k === 'nota' ? d.nota : (d.crit[k] || 0); }

  function render() {
    if (!grid) return;
    var list = items.filter(function (it) {
      if ((it.d.crit.X || 0) < state.minX) return false;
      if (state.cat && it.d.cat !== state.cat) return false;
      if (state.onlyLikes && !likes.has(it.d.id)) return false;
      return true;
    }).sort(function (a, b) {
      return (value(b.d, state.sort) - value(a.d, state.sort)) || (b.d.nota - a.d.nota);
    });
    items.forEach(function (it) { it.el.style.display = list.indexOf(it) === -1 ? 'none' : ''; });
    list.forEach(function (it, i) {
      grid.appendChild(it.el);
      var r = it.el.querySelector('.rk-rank');
      if (!r) {
        r = document.createElement('span');
        r.className = 'rk-rank';
        (it.el.querySelector('.media') || it.el).appendChild(r);
      }
      r.textContent = '#' + (i + 1);
    });
    var c = document.getElementById('rk-count');
    if (c) c.textContent = list.length === 0 ? 'Nenhuma ideia com esses filtros' : (list.length + (list.length === 1 ? ' ideia' : ' ideias'));
  }

  function copyLikes() {
    var byId = {};
    items.forEach(function (it) { byId[it.d.id] = it.d; });
    var ids = Array.from(likes).filter(function (id) { return byId[id]; }).sort(function (a, b) { return byId[b].nota - byId[a].nota; });
    var btn = document.getElementById('rk-copy');
    var reset = function () { setTimeout(function () { btn.textContent = 'Copiar curtidas'; }, 1800); };
    if (!ids.length) { btn.textContent = 'Nenhuma curtida ainda'; reset(); return; }
    var link = location.origin + location.pathname + '#curtidas=' + ids.join(',');
    var text = 'Minhas curtidas (' + ids.length + '):\n' + ids.map(function (id) {
      var d = byId[id];
      return '- ' + id + ' · ' + d.name + ' · nota ' + d.nota.toFixed(1).replace('.', ',') + ' · escala global ' + (d.crit.X || 0) + '/10';
    }).join('\n') + '\n\nLink: ' + link;
    var done = function () { btn.textContent = 'Copiado!'; reset(); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* sem suporte */ }
    document.body.removeChild(ta);
  }

  // Popup com o prompt completo de cada ideia: prompts/<ID>.md + prompts/_base.md (parte comum).
  var promptCache = {};
  function fetchText(url) {
    if (promptCache[url]) return Promise.resolve(promptCache[url]);
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (t) { promptCache[url] = t; return t; });
  }
  function fullPrompt(id) {
    return Promise.all([fetchText('prompts/' + encodeURIComponent(id) + '.md'), fetchText('prompts/_base.md')])
      .then(function (parts) { return parts[0].replace(/\s+$/, '') + '\n\n' + parts[1]; });
  }

  var modal = document.createElement('div');
  modal.className = 'pm-overlay';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="pm-dialog" role="dialog" aria-modal="true" aria-labelledby="pm-title">' +
      '<div class="pm-head">' +
        '<div><span class="pm-id" id="pm-id"></span><h3 id="pm-title">Prompt para codar</h3></div>' +
        '<button type="button" class="pm-close" id="pm-close" aria-label="Fechar">×</button>' +
      '</div>' +
      '<div class="pm-actions">' +
        '<button type="button" class="pm-copy" id="pm-copy">Copiar prompt completo</button>' +
        '<button type="button" class="pm-dl" id="pm-dl">Baixar .md</button>' +
        '<span class="pm-info" id="pm-info"></span>' +
      '</div>' +
      '<p class="pm-note">Duas partes: a específica desta ideia e, no fim, a parte comum (regras de execução, IA só pelo kie.ai com teto de US$ 50, pilha, pagamento, medição, privacidade e entrega). Cole tudo numa sessão nova do Claude Code.</p>' +
      '<pre class="pm-text" id="pm-text" tabindex="0"></pre>' +
    '</div>';
  document.body.appendChild(modal);
  var pmText = document.getElementById('pm-text');
  var pmInfo = document.getElementById('pm-info');
  var current = { id: '', text: '', opener: null };

  function openPrompt(id, name, opener) {
    current = { id: id, text: '', opener: opener || null };
    document.getElementById('pm-id').textContent = id;
    document.getElementById('pm-title').textContent = name || 'Prompt para codar';
    pmText.textContent = 'Carregando o prompt…';
    pmInfo.textContent = '';
    modal.hidden = false;
    document.body.classList.add('pm-open');
    document.getElementById('pm-close').focus();
    fullPrompt(id).then(function (t) {
      if (current.id !== id) return;
      current.text = t;
      pmText.textContent = t;
      pmText.scrollTop = 0;
      var words = t.split(/\s+/).filter(Boolean).length;
      pmInfo.textContent = '~' + words.toLocaleString('pt-BR') + ' palavras';
    }).catch(function (err) {
      pmText.textContent = /404/.test(String(err && err.message))
        ? 'O prompt completo desta ideia ainda não foi gerado. Curta a ideia (♡), use "Copiar curtidas" e me mande a lista: eu gero o prompt das que você curtir.'
        : 'Não consegui carregar o prompt agora. Tente de novo em instantes.';
    });
  }
  function closePrompt() {
    modal.hidden = true;
    document.body.classList.remove('pm-open');
    if (current.opener) current.opener.focus();
  }
  document.getElementById('pm-close').addEventListener('click', closePrompt);
  modal.addEventListener('click', function (e) { if (e.target === modal) closePrompt(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closePrompt(); });
  document.getElementById('pm-copy').addEventListener('click', function () {
    var btn = document.getElementById('pm-copy');
    if (!current.text) return;
    var done = function () { btn.textContent = 'Copiado!'; setTimeout(function () { btn.textContent = 'Copiar prompt completo'; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(current.text).then(done, function () { fallbackCopy(current.text); done(); });
    } else { fallbackCopy(current.text); done(); }
  });
  document.getElementById('pm-dl').addEventListener('click', function () {
    if (!current.text) return;
    var blob = new Blob([current.text], { type: 'text/markdown;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'prompt-' + current.id + '.md';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }, 500);
  });

  // Popup "Análise de mercado": mercado/<ID>.json traz os países para expandir, o principal concorrente,
  // os anúncios ativos dele por país na Biblioteca de Anúncios da Meta e um anúncio-modelo com link.
  var mkCache = {};
  function fetchJSON(url) {
    if (mkCache[url]) return Promise.resolve(mkCache[url]);
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (j) { mkCache[url] = j; return j; });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { return /^https?:\/\//i.test(String(u || '')) ? String(u) : ''; }
  function ext(u, label) {
    var s = safeUrl(u);
    return s ? '<a href="' + esc(s) + '" target="_blank" rel="noopener">' + esc(label) + '</a>' : esc(label);
  }
  var regionNames = null;
  try { regionNames = new Intl.DisplayNames(['pt-BR'], { type: 'region' }); } catch (e) { regionNames = null; }
  function countryName(cc, fallback) {
    if (fallback) return fallback;
    try { return regionNames && /^[A-Z]{2}$/.test(cc) ? regionNames.of(cc) : cc; } catch (e) { return cc; }
  }
  function flag(cc) {
    if (!/^[A-Z]{2}$/.test(cc || '')) return '';
    return String.fromCodePoint(0x1F1E6 + cc.charCodeAt(0) - 65, 0x1F1E6 + cc.charCodeAt(1) - 65);
  }
  function fmtDate(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? m[3] + '/' + m[2] + '/' + m[1] : String(iso || '');
  }
  function fmtN(n) { try { return Number(n).toLocaleString('pt-BR'); } catch (e) { return String(n); } }
  function plus(n, cap) { return cap && n >= cap ? fmtN(n) + '+' : fmtN(n); }

  function metaBlock(meta) {
    if (!meta) return '<p class="mk-muted">Sem coleta na Biblioteca de Anúncios.</p>';
    if (meta.status === 'sem_pagina') return '<p class="mk-muted">Não achei a página deste concorrente na Biblioteca de Anúncios da Meta (busca pelo nome; ele pode anunciar com outro nome).</p>';
    var total = Number(meta.ativos_total) || 0;
    var cap = Number(meta.teto_por_pais) || 0;
    var parcial = meta.pais_parcial || [];
    var head = '<p><b>' + (total ? esc(meta.ativos_total_mais ? fmtN(total) + '+' : fmtN(total)) + ' anúncios ativos no mundo' : 'Nenhum anúncio ativo') + '</b>' +
      (meta.pagina ? ' · página “' + esc(meta.pagina) + '”' : '') +
      (meta.mais_antigo_dias ? ' · o mais antigo roda há ' + esc(fmtN(meta.mais_antigo_dias)) + ' dias' : '') + '</p>';
    var pp = meta.por_pais || {};
    var rows = Object.keys(pp).map(function (cc) {
      var n = Number(pp[cc]) || 0;
      var star = parcial.indexOf(cc) !== -1 ? '*' : '';
      return '<li class="' + (n ? 'on' : 'off') + '"><span>' + flag(cc) + ' ' + esc(countryName(cc)) + '</span><b>' + esc((n ? plus(n, cap) : '0') + star) + '</b></li>';
    }).join('');
    return head + (rows ? '<p class="mk-muted">Anúncios ativos por país:</p><ul class="mk-countries">' + rows + '</ul>' : '') +
      (parcial.length ? '<p class="mk-muted">* amostra; a Biblioteca não informou o total nesse país.</p>' : '') +
      (safeUrl(meta.pagina_link) ? '<p>' + ext(meta.pagina_link, 'Ver todos os anúncios da página na Biblioteca da Meta ↗') + '</p>' : '');
  }
  function adBlock(ad) {
    if (!ad || !safeUrl(ad.link)) return '';
    var bits = [ad.formato, ad.inicio ? 'no ar desde ' + fmtDate(ad.inicio) : '', ad.dias ? ad.dias + ' dias' : '', ad.pais ? 'visto em ' + countryName(ad.pais) : ''].filter(Boolean);
    return '<div class="mk-ad">' +
      (bits.length ? '<p class="mk-ad-meta">' + esc(bits.join(' · ')) + '</p>' : '') +
      (ad.titulo ? '<p class="mk-ad-title">' + esc(ad.titulo) + '</p>' : '') +
      (ad.texto ? '<blockquote>' + esc(ad.texto) + '</blockquote>' : '') +
      '<p class="mk-ad-links">' + ext(ad.link, 'Abrir o anúncio na Biblioteca da Meta ↗') +
        (safeUrl(ad.destino) ? ' · ' + ext(ad.destino, 'Página de destino ↗') : '') +
        (ad.cta ? ' · <span class="mk-muted">botão “' + esc(ad.cta) + '”</span>' : '') + '</p>' +
    '</div>';
  }
  function renderMarket(j) {
    var h = '';
    if (j.leitura) h += '<p class="mk-lead">' + esc(j.leitura) + '</p>';
    var ps = (j.paises_expandir || []).slice().sort(function (a, b) { return (a.prioridade || 9) - (b.prioridade || 9); });
    if (ps.length) {
      h += '<h4>Para onde expandir</h4><ol class="mk-paises">' + ps.map(function (p) {
        return '<li><b>' + flag(p.cc) + ' ' + esc(countryName(p.cc, p.pais)) + '</b>' + (p.motivo ? '<span>' + esc(p.motivo) + '</span>' : '') + '</li>';
      }).join('') + '</ol>';
    }
    var c = j.concorrente || {};
    if (c.nome) {
      h += '<h4>Principal concorrente</h4><div class="mk-comp">' +
        '<p class="mk-comp-name">' + (safeUrl(c.site) ? ext(c.site, c.nome + ' ↗') : esc(c.nome)) + (c.sede ? ' <span class="mk-muted">· ' + esc(c.sede) + '</span>' : '') + '</p>' +
        (c.o_que_vende ? '<p>' + esc(c.o_que_vende) + '</p>' : '') +
        (c.preco ? '<p><b>Preço:</b> ' + esc(c.preco) + '</p>' : '') +
        (c.por_que_principal ? '<p class="mk-muted">' + esc(c.por_que_principal) + '</p>' : '') + '</div>';
      h += '<h4>Anúncios ativos do concorrente na Meta</h4>' + metaBlock(c.meta);
      var am = c.anuncio_modelo || null;
      var ad = adBlock(am);
      if (ad) {
        h += '<h4>' + (am.referencia_do_tema
          ? 'Anúncio de referência do tema' + (am.pagina ? ' (de ' + esc(am.pagina) + ')' : '') + ', porque o concorrente não anuncia'
          : 'Modelo de anúncio do concorrente') + '</h4>' + ad;
      }
    }
    var outros = (j.outros || []).filter(function (o) { return o && o.nome; });
    if (outros.length) {
      h += '<h4>Outros concorrentes</h4><ul class="mk-list">' + outros.map(function (o) {
        var m = o.meta || {};
        var pp = m.por_pais || {};
        var com = Object.keys(pp).filter(function (cc) { return Number(pp[cc]) > 0; });
        var n = Number(m.ativos_total) || 0;
        var resumo = !o.meta ? '' : m.status === 'sem_pagina' ? 'página não encontrada na Biblioteca' :
          (!n ? 'sem anúncios ativos' : (m.ativos_total_mais ? fmtN(n) + '+' : fmtN(n)) + ' anúncios ativos' +
            (com.length ? ' (' + com.map(function (cc) { return cc + ' ' + fmtN(pp[cc]); }).join(', ') + ')'
              : (Object.keys(pp).length ? ' (nenhum em ' + Object.keys(pp).join(', ') + ')' : '')));
        return '<li>' + (safeUrl(o.site) ? ext(o.site, o.nome + ' ↗') : esc(o.nome)) +
          (resumo ? ' <span class="mk-muted">· ' + esc(resumo) + '</span>' : '') +
          (o.anuncio_modelo && safeUrl(o.anuncio_modelo.link) ? ' · ' + ext(o.anuncio_modelo.link, 'ver anúncio ↗') : '') + '</li>';
      }).join('') + '</ul>';
    }
    var loc = j.anunciantes_locais || {};
    var locKeys = Object.keys(loc).filter(function (k) { return (loc[k] || []).length; });
    if (locKeys.length) {
      h += '<h4>Quem anuncia o tema nos países-alvo</h4><ul class="mk-list">' + locKeys.map(function (cc) {
        return '<li><b>' + flag(cc) + ' ' + esc(countryName(cc)) + ':</b> ' + loc[cc].slice(0, 3).map(function (a) {
          var det = [a.anuncios ? a.anuncios + ' anúncios' : '', a.dias ? a.dias + ' dias' : ''].filter(Boolean).join(', ');
          return (safeUrl(a.link) ? ext(a.link, a.pagina) : esc(a.pagina)) + (det ? ' <span class="mk-muted">(' + esc(det) + ')</span>' : '');
        }).join('; ') + '</li>';
      }).join('') + '</ul>';
    }
    if ((j.fontes || []).length) {
      h += '<h4>Fontes</h4><ul class="mk-list">' + j.fontes.map(function (f) {
        return '<li>' + (safeUrl(f.url) ? ext(f.url, f.titulo || f.url) : esc(f.titulo)) + '</li>';
      }).join('') + '</ul>';
    }
    var capTxt = j.teto_por_pais ? ', lendo até ' + j.teto_por_pais + ' anúncios por país (“' + j.teto_por_pais + '+” quer dizer isso ou mais)' : '';
    h += '<p class="mk-foot">' + esc('Contagens de anúncios ativos informadas pela Biblioteca de Anúncios da Meta' + (j.coletado_em ? ' em ' + fmtDate(j.coletado_em) : '') + capTxt +
      '. A leitura, os países e os motivos vêm da pesquisa de 22 a 26/12/2026 e podem divergir das contagens mais novas. ' +
      'Anúncio ativo é sinal de teste, não prova de venda; nada aqui é garantia de resultado.') + '</p>';
    return h;
  }

  var mk = document.createElement('div');
  mk.className = 'pm-overlay mk-overlay';
  mk.hidden = true;
  mk.innerHTML =
    '<div class="pm-dialog" role="dialog" aria-modal="true" aria-labelledby="mk-title">' +
      '<div class="pm-head">' +
        '<div><span class="pm-id" id="mk-id"></span><h3 id="mk-title">Análise de mercado</h3></div>' +
        '<button type="button" class="pm-close" id="mk-close" aria-label="Fechar">×</button>' +
      '</div>' +
      '<div class="mk-body" id="mk-body" tabindex="0"></div>' +
    '</div>';
  document.body.appendChild(mk);
  var mkBody = document.getElementById('mk-body');
  var mkCurrent = { id: '', opener: null };

  function openMarket(id, name, opener) {
    mkCurrent = { id: id, opener: opener || null };
    document.getElementById('mk-id').textContent = id + ' · Análise de mercado';
    document.getElementById('mk-title').textContent = name || 'Análise de mercado';
    mkBody.innerHTML = '<p class="mk-muted">Carregando a análise…</p>';
    mk.hidden = false;
    document.body.classList.add('pm-open');
    document.getElementById('mk-close').focus();
    fetchJSON('mercado/' + encodeURIComponent(id) + '.json').then(function (j) {
      if (mkCurrent.id !== id) return;
      mkBody.innerHTML = renderMarket(j);
      mkBody.scrollTop = 0;
    }).catch(function (err) {
      mkBody.innerHTML = '<p class="mk-muted">' + (/404/.test(String(err && err.message))
        ? 'A análise de mercado desta ideia ainda não foi gerada.'
        : 'Não consegui carregar a análise agora. Tente de novo em instantes.') + '</p>';
    });
  }
  function closeMarket() {
    mk.hidden = true;
    if (modal.hidden) document.body.classList.remove('pm-open');
    if (mkCurrent.opener) mkCurrent.opener.focus();
  }
  document.getElementById('mk-close').addEventListener('click', closeMarket);
  mk.addEventListener('click', function (e) { if (e.target === mk) closeMarket(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !mk.hidden) closeMarket(); });

  // Botões "Análise de mercado" e "Prompt para codar" em todos os cartões (testes, top 10 e ranking).
  document.querySelectorAll('article.card, article.test').forEach(function (card) {
    var d = cardData(card);
    if (!d.id) return;
    var body = card.querySelector('.body') || card;
    var m = document.createElement('button');
    m.type = 'button';
    m.className = 'mk-open-btn';
    m.textContent = 'Análise de mercado';
    m.addEventListener('click', function () { openMarket(d.id, d.name, m); });
    body.appendChild(m);
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pm-open-btn';
    b.textContent = 'Prompt para codar do zero';
    b.addEventListener('click', function () { openPrompt(d.id, d.name, b); });
    body.appendChild(b);
  });

  // Links diretos: ...#prompt=P06 abre o prompt e ...#mercado=P06 abre a análise de mercado daquela ideia.
  function nameOf(id) {
    var card = Array.prototype.find.call(document.querySelectorAll('article.card'), function (c) { return cardData(c).id === id; });
    return card ? cardData(card).name : id;
  }
  var fromHash = location.hash.match(/prompt=([^&]+)/);
  if (fromHash) {
    var pid = decodeURIComponent(fromHash[1]);
    openPrompt(pid, nameOf(pid), null);
  }
  var fromMk = location.hash.match(/mercado=([^&]+)/);
  if (fromMk) {
    var mid = decodeURIComponent(fromMk[1]);
    openMarket(mid, nameOf(mid), null);
  }

  paintLikes();
  render();
})();
