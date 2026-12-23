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

  // Botão "Prompt para codar" em todos os cartões (testes, top 10 e ranking).
  document.querySelectorAll('article.card, article.test').forEach(function (card) {
    var d = cardData(card);
    if (!d.id) return;
    var body = card.querySelector('.body') || card;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pm-open-btn';
    b.textContent = 'Prompt para codar do zero';
    b.addEventListener('click', function () { openPrompt(d.id, d.name, b); });
    body.appendChild(b);
  });

  // Link direto: ...#prompt=P06 abre o popup daquela ideia.
  var fromHash = location.hash.match(/prompt=([^&]+)/);
  if (fromHash) {
    var pid = decodeURIComponent(fromHash[1]);
    var card = Array.prototype.find.call(document.querySelectorAll('article.card'), function (c) { return cardData(c).id === pid; });
    openPrompt(pid, card ? cardData(card).name : pid, null);
  }

  paintLikes();
  render();
})();
