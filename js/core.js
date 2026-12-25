/* Osnova prezentacije: dva jezika, slajdovi, navigacija. */
var G = (function () {
  'use strict';
  var slides = [], groups = [], current = 0, seq = [], side = 'd';
  var root = document.documentElement;
  var stage = document.getElementById('stage'), toc = document.getElementById('toc'), bar = document.getElementById('bar');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem('glava-' + k); localStorage.setItem('glava-' + k, v); } catch (e) { return null; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lang() { return root.getAttribute('data-lang'); }
  /* oba jezika su u stranici, vidi se izabrani: stanje primera se ne gubi pri promeni jezika */
  function T(sr, ru) { return '<span class="l-sr" lang="sr-Latn">' + sr + '</span><span class="l-ru" lang="ru">' + ru + '</span>'; }
  /* dve strane istog spora: d = klijent je tuženi, p = klijent je tužilac; obe su u stranici, CSS prikazuje izabranu */
  function B(d, p) { return '<span class="b-d">' + d + '</span><span class="b-p">' + p + '</span>'; }
  /* par [sr, ru] ili {d: par, p: par} */
  function TT(x) { return x.d ? B(T(x.d[0], x.d[1]), T(x.p[0], x.p[1])) : T(x[0], x[1]); }
  function mine(x) { return x.d ? x[side] : x; }
  function stepOf(o, s) { return typeof o.step === 'object' ? o.step[s || side] : o.step; }
  function order() {
    var on = slides.filter(function (o) { return !o.step || stepOf(o); }), steps = on.filter(stepOf1).sort(function (a, b) { return stepOf(a) - stepOf(b); }), out = [], put = false;
    on.forEach(function (o) { if (!o.step) out.push(o); else if (!put) { put = true; out = out.concat(steps); } });
    return out;
  }
  function stepOf1(o) { return stepOf(o); }
  function sideSeg() {
    return '<div class="seg side-seg" role="group"' + aria('Ko je vaš klijent', 'Кто ваш клиент') + '>' + [['d', 'Klijent je tužen', 'На клиента подали в суд'], ['p', 'Klijent tuži', 'Клиент подаёт иск']].map(function (i) {
      return '<button type="button" data-set-side="' + i[0] + '" aria-pressed="' + (i[0] === side) + '">' + T(i[1], i[2]) + '</button>';
    }).join('') + '</div>';
  }
  var sideHooks = [];
  function setSide(s) {
    side = s; root.setAttribute('data-side', s); seq = order();
    seq.forEach(function (o) { if (o.step) html($('.path-host', o.el), path(stepOf(o))); });
    menuList(); localize(toc);
    $$('.side-seg [data-set-side]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set-side') === s)); });
    sideHooks.forEach(function (f) { f(s); });
  }
  /* promena strane: isti slajd, a ako ga na drugoj strani nema, isti korak */
  function switchSide(s) {
    if (s === side) return; var o = seq[current], n = stepOf(o); setSide(s);
    var i = seq.indexOf(o); if (i < 0) i = seq.map(function (x) { return stepOf(x); }).indexOf(n);
    saySide();
    if (seq[i] === o) show(i, false, true); else go(i);
  }
  function saySide() { say(side === 'p' ? 'Klijent je tužilac' : 'Klijent je tuženi', side === 'p' ? 'Клиент — истец' : 'Клиент — ответчик'); }
  /* strana ostaje u adresi, pa je čuvaju i osvežavanje i poslata veza */
  function keepSide() {
    try {
      var u = new URL(location.href); if (side === 'p') u.searchParams.set('strana', 'tuzilac'); else u.searchParams.delete('strana');
      if (u.href !== location.href) history.replaceState(history.state, '', u.href);
    } catch (e) { /* bez adrese strana važi do osvežavanja */ }
  }
  /* <option> i atributi ne mogu da sadrže dva jezika: tekst se menja */
  function opt(value, sr, ru, sel) { return '<option value="' + esc(value) + '" data-sr="' + esc(sr) + '" data-ru="' + esc(ru) + '"' + (sel ? ' selected' : '') + '></option>'; }
  function aria(sr, ru) { return ' data-aria-sr="' + esc(sr) + '" data-aria-ru="' + esc(ru) + '" aria-label="' + esc(lang() === 'ru' ? ru : sr) + '"'; }
  function localize(scope) {
    var l = lang();
    scope.querySelectorAll('[data-sr]').forEach(function (el) { el.textContent = el.getAttribute('data-' + l); });
    scope.querySelectorAll('[data-aria-sr]').forEach(function (el) { el.setAttribute('aria-label', el.getAttribute('data-aria-' + l)); });
    scope.querySelectorAll('[data-ph-sr]').forEach(function (el) { el.placeholder = el.getAttribute('data-ph-' + l); });
  }
  var langHooks = [];
  function setLang(l) {
    root.setAttribute('data-lang', l); root.lang = l === 'ru' ? 'ru' : 'sr-Latn';
    document.querySelectorAll('[data-set-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === l)); });
    localize(document);
    document.title = l === 'ru' ? 'Glava: интерактивная презентация программы для адвокатских канцелярий' : 'Glava: interaktivna prezentacija programa za advokatske kancelarije';
    langHooks.forEach(function (f) { f(l); });
    store('lang', l);
  }
  function html(el, s) { el.innerHTML = s; localize(el); return el; }
  function $(sel, scope) { return (scope || document).querySelector(sel); }
  function $$(sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); }
  function icon(d) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  function money(n) { return n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function dmy(x) { return ('0' + x.getUTCDate()).slice(-2) + '.' + ('0' + (x.getUTCMonth() + 1)).slice(-2) + '.' + x.getUTCFullYear() + '.'; }
  function say(sr, ru) { document.getElementById('live').textContent = lang() === 'ru' ? ru : sr; }

  /* izbor jednog dugmeta u grupi */
  function pick(group, fn) {
    group.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-v]'); if (!b || b.disabled) return;
      $$('button[data-v]', group).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      fn(b.getAttribute('data-v'), b);
    });
  }
  function seg(name, items, on, ariaSr, ariaRu) {
    return '<div class="seg" data-seg="' + name + '" role="group"' + aria(ariaSr || name, ariaRu || name) + '>' + items.map(function (i) {
      return '<button type="button" data-v="' + i[0] + '" aria-pressed="' + (i[0] === on) + '">' + T(i[1], i[2]) + '</button>';
    }).join('') + '</div>';
  }

  function group(sr, ru) { groups.push({ sr: sr, ru: ru, at: slides.length }); }
  /* o: id, nav, when, title, lead (par ili {d, p}), body, notes, step (broj ili {d, p}), init(el) */
  function slide(o) { slides.push(o); }

  function build() {
    slides.forEach(function (o, i) {
      var s = document.createElement('section');
      s.className = 'slide' + (o.cls ? ' ' + o.cls : ''); s.id = 's-' + o.id; s.hidden = true; s.setAttribute('aria-labelledby', 'h-' + o.id);
      s.innerHTML = (o.title ? '<header class="s-head">' + (o.step ? '<div class="path-host"></div>' : '') + (o.when ? '<p class="when">' + TT(o.when) + '</p>' : '') + '<h2 id="h-' + o.id + '" tabindex="-1">' + TT(o.title) + '</h2>' +
        (o.lead ? '<p class="lead">' + TT(o.lead) + '</p>' : '') + '</header>' : '') +
        '<div class="s-body">' + o.body + '</div>' +
        (o.notes ? '<ul class="s-notes">' + o.notes.map(function (n) { return '<li>' + TT(n) + '</li>'; }).join('') + '</ul>' : '');
      stage.appendChild(s); o.el = s;
      if (o.init) o.init(s);
    });
    bar.innerHTML = '<button type="button" class="nav-b" id="prev">' + icon('<path d="M15 5l-7 7 7 7"/>') + '<span class="nav-l"></span></button>' +
      '<div class="prog"' + aria('Napredak', 'Прогресс') + ' role="img"><i style="transform:scaleX(0)"></i></div>' +
      '<span class="count"></span><button type="button" class="nav-b next" id="next"><span class="nav-l"></span>' + icon('<path d="M9 5l7 7-7 7"/>') + '</button>';
    $('#prev').addEventListener('click', function () { go(current - 1); });
    $('#next').addEventListener('click', function () { go(current + 1); });
    $$('[data-set-lang]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); }); });
    $('#menuBtn').addEventListener('click', function () { menu(!document.body.classList.contains('menu-open')); });
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-set-side]'); if (!b) return; var inToc = toc.contains(b); switchSide(b.getAttribute('data-set-side')); if (inToc) $('[data-set-side=' + side + ']', toc).focus(); });
    toc.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
    window.addEventListener('hashchange', route);
    window.addEventListener('popstate', route); /* kad se strana u adresi razlikuje, „Nazad“ ne šalje hashchange */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { menu(false); return; }
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,select,textarea,.scroll-x')) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(current + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(current - 1); }
    });
    var q = /[?&]lang=(sr|ru)/.exec(location.search), saved = store('lang');
    setLang(q ? q[1] : (saved === 'ru' || saved === 'sr') ? saved : /^ru/i.test(navigator.language || '') ? 'ru' : 'sr');
    setSide(/[?&]strana=tuzilac/.test(location.search) ? 'p' : 'd');
    show(find(location.hash.slice(1)), false);
  }
  function menuList() {
    var out = '', open = false;
    seq.forEach(function (o, i) {
      groups.forEach(function (g) { if (slides[g.at] === o) { out += (open ? '</ol>' : '') + '<p class="toc-g">' + T(g.sr, g.ru) + '</p>' + (o.step ? sideSeg() : '') + '<ol>'; open = true; } });
      if (!open) { out += '<ol>'; open = true; }
      out += '<li><a href="#' + o.id + '" data-i="' + i + '">' + (o.step ? '<b>' + stepOf(o) + '</b>' : '<b></b>') + '<span>' + TT(o.nav) + '</span></a></li>';
    });
    html(toc, out + '</ol>');
  }
  function path(step) {
    var p = seq.filter(function (s) { return s.step; });
    return '<ol class="path"' + aria('Korak ' + step + ' od ' + p.length, 'Шаг ' + step + ' из ' + p.length) + '>' + p.map(function (s) {
      var k = stepOf(s); return '<li class="' + (k < step ? 'done' : k === step ? 'now' : '') + '"><a href="#' + s.id + '"><b>' + k + '</b><span>' + TT(s.nav) + '</span></a></li>';
    }).join('') + '</ol>';
  }
  /* za štampu: zatvoreni delovi se otvaraju, slajdovi idu redom izabrane strane, a koraci druge strane se izostavljaju */
  window.addEventListener('beforeprint', function () {
    $$('details').forEach(function (d) { d.open = true; });
    slides.forEach(function (o) { o.el.classList.toggle('other-side', seq.indexOf(o) < 0); });
    seq.forEach(function (o) { o.el.parentNode.appendChild(o.el); });
  });
  function menu(on) { document.body.classList.toggle('menu-open', on); $('#menuBtn').setAttribute('aria-expanded', String(on)); }
  function find(id) {
    var o = slides.filter(function (x) { return x.id === id; })[0]; if (!o) return 0;
    if (seq.indexOf(o) < 0) { setSide(side === 'd' ? 'p' : 'd'); saySide(); } /* veza vodi na korak druge strane */
    return seq.indexOf(o);
  }
  function route() {
    var was = seq[current], i = find(location.hash.slice(1)); menu(false);
    if (seq[i] === was) keepSide(); else show(i, true);
  }
  function go(i) { if (i < 0 || i >= seq.length) return; location.hash = seq[i].id; }
  function show(i, focus, stay) {
    current = i; var o = seq[i]; keepSide();
    slides.forEach(function (x) { x.el.hidden = x !== o; });
    $$('a', toc).forEach(function (a) { if (+a.getAttribute('data-i') === i) { a.setAttribute('aria-current', 'page'); if (a.scrollIntoView && window.innerWidth > 1080) a.scrollIntoView({ block: 'nearest' }); } else a.removeAttribute('aria-current'); });
    document.body.classList.toggle('on-cover', i === 0);
    var p = $('#prev'), n = $('#next');
    p.disabled = i === 0; n.disabled = i === seq.length - 1;
    html($('.nav-l', p), i > 0 ? TT(seq[i - 1].nav) : '');
    html($('.nav-l', n), i < seq.length - 1 ? TT(seq[i + 1].nav) : '');
    [[p, i - 1, 'Nazad', 'Назад'], [n, i + 1, 'Dalje', 'Дальше']].forEach(function (b) {
      var t = seq[b[1]], l = t && mine(t.nav); b[0].setAttribute('data-aria-sr', b[2] + (l ? ': ' + l[0] : '')); b[0].setAttribute('data-aria-ru', b[3] + (l ? ': ' + l[1] : ''));
    });
    localize(bar);
    $('.count', bar).textContent = (i + 1) + ' / ' + seq.length;
    $('.prog i', bar).style.transform = 'scaleX(' + (i + 1) / seq.length + ')';
    if (!stay) window.scrollTo(0, 0);
    if (focus) { var h = $('h2,h1', o.el); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
    if (o.enter) o.enter(o.el);
  }
  return { T: T, opt: opt, aria: aria, html: html, $: $, $$: $$, esc: esc, icon: icon, money: money, dmy: dmy, say: say, pick: pick, seg: seg,
    slide: slide, group: group, build: build, go: go, lang: lang, onLang: function (f) { langHooks.push(f); }, store: store, slides: slides, B: B, TT: TT, side: function () { return side; }, onSide: function (f) { sideHooks.push(f); }, sideSeg: sideSeg, seq: function () { return seq; }, reduce: reduce };
})();
