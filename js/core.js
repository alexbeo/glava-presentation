/* Osnova prezentacije: dva jezika, slajdovi, navigacija. */
var G = (function () {
  'use strict';
  var slides = [], groups = [], current = 0;
  var root = document.documentElement;
  var stage = document.getElementById('stage'), toc = document.getElementById('toc'), bar = document.getElementById('bar');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem('glava-' + k); localStorage.setItem('glava-' + k, v); } catch (e) { return null; } }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lang() { return root.getAttribute('data-lang'); }
  /* oba jezika su u stranici, vidi se izabrani: stanje primera se ne gubi pri promeni jezika */
  function T(sr, ru) { return '<span class="l-sr" lang="sr-Latn">' + sr + '</span><span class="l-ru" lang="ru">' + ru + '</span>'; }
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
  /* o: id, nav[2], when[2], title[2], lead[2], body, notes[[sr,ru]], step, init(el) */
  function slide(o) { slides.push(o); }

  function build() {
    slides.forEach(function (o, i) {
      var s = document.createElement('section');
      s.className = 'slide' + (o.cls ? ' ' + o.cls : ''); s.id = 's-' + o.id; s.hidden = true; s.setAttribute('aria-labelledby', 'h-' + o.id);
      s.innerHTML = (o.title ? '<header class="s-head">' + (o.step ? path(o.step) : '') + (o.when ? '<p class="when">' + T(o.when[0], o.when[1]) + '</p>' : '') + '<h2 id="h-' + o.id + '" tabindex="-1">' + T(o.title[0], o.title[1]) + '</h2>' +
        (o.lead ? '<p class="lead">' + T(o.lead[0], o.lead[1]) + '</p>' : '') + '</header>' : '') +
        '<div class="s-body">' + o.body + '</div>' +
        (o.notes ? '<ul class="s-notes">' + o.notes.map(function (n) { return '<li>' + T(n[0], n[1]) + '</li>'; }).join('') + '</ul>' : '');
      stage.appendChild(s); o.el = s;
      if (o.init) o.init(s);
    });
    var out = '', open = false;
    slides.forEach(function (o, i) {
      groups.forEach(function (g) { if (g.at === i) { out += (open ? '</ol>' : '') + '<p class="toc-g">' + T(g.sr, g.ru) + '</p><ol>'; open = true; } });
      if (!open) { out += '<ol>'; open = true; }
      out += '<li><a href="#' + o.id + '" data-i="' + i + '">' + (o.step ? '<b>' + o.step + '</b>' : '<b></b>') + '<span>' + T(o.nav[0], o.nav[1]) + '</span></a></li>';
    });
    toc.innerHTML = out + '</ol>';
    bar.innerHTML = '<button type="button" class="nav-b" id="prev">' + icon('<path d="M15 5l-7 7 7 7"/>') + '<span class="nav-l"></span></button>' +
      '<div class="prog"' + aria('Napredak', 'Прогресс') + ' role="img"><i style="transform:scaleX(0)"></i></div>' +
      '<span class="count"></span><button type="button" class="nav-b next" id="next"><span class="nav-l"></span>' + icon('<path d="M9 5l7 7-7 7"/>') + '</button>';
    $('#prev').addEventListener('click', function () { go(current - 1); });
    $('#next').addEventListener('click', function () { go(current + 1); });
    $$('[data-set-lang]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); }); });
    $('#menuBtn').addEventListener('click', function () { menu(!document.body.classList.contains('menu-open')); });
    toc.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
    window.addEventListener('hashchange', function () { menu(false); show(find(location.hash.slice(1)), true); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { menu(false); return; }
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,select,textarea,.scroll-x')) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(current + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(current - 1); }
    });
    var q = /[?&]lang=(sr|ru)/.exec(location.search), saved = store('lang');
    setLang(q ? q[1] : (saved === 'ru' || saved === 'sr') ? saved : /^ru/i.test(navigator.language || '') ? 'ru' : 'sr');
    show(find(location.hash.slice(1)), false);
  }
  function path(step) {
    var p = slides.filter(function (s) { return s.step; });
    return '<ol class="path"' + aria('Korak ' + step + ' od ' + p.length, 'Шаг ' + step + ' из ' + p.length) + '>' + p.map(function (s) {
      return '<li class="' + (s.step < step ? 'done' : s.step === step ? 'now' : '') + '"><a href="#' + s.id + '"><b>' + s.step + '</b><span>' + T(s.nav[0], s.nav[1]) + '</span></a></li>';
    }).join('') + '</ol>';
  }
  /* zatvoreni delovi se otvaraju za štampu */
  window.addEventListener('beforeprint', function () { $$('details').forEach(function (d) { d.open = true; }); });
  function menu(on) { document.body.classList.toggle('menu-open', on); $('#menuBtn').setAttribute('aria-expanded', String(on)); }
  function find(id) { for (var i = 0; i < slides.length; i++) if (slides[i].id === id) return i; return 0; }
  function go(i) { if (i < 0 || i >= slides.length) return; location.hash = slides[i].id; }
  function show(i, focus) {
    slides.forEach(function (o, n) { o.el.hidden = n !== i; });
    current = i; var o = slides[i];
    $$('a', toc).forEach(function (a) { if (+a.getAttribute('data-i') === i) { a.setAttribute('aria-current', 'page'); if (a.scrollIntoView && window.innerWidth > 1080) a.scrollIntoView({ block: 'nearest' }); } else a.removeAttribute('aria-current'); });
    document.body.classList.toggle('on-cover', i === 0);
    var p = $('#prev'), n = $('#next');
    p.disabled = i === 0; n.disabled = i === slides.length - 1;
    html($('.nav-l', p), i > 0 ? T(slides[i - 1].nav[0], slides[i - 1].nav[1]) : '');
    html($('.nav-l', n), i < slides.length - 1 ? T(slides[i + 1].nav[0], slides[i + 1].nav[1]) : '');
    [[p, i - 1, 'Nazad', 'Назад'], [n, i + 1, 'Dalje', 'Дальше']].forEach(function (b) {
      var t = slides[b[1]]; b[0].setAttribute('data-aria-sr', b[2] + (t ? ': ' + t.nav[0] : '')); b[0].setAttribute('data-aria-ru', b[3] + (t ? ': ' + t.nav[1] : ''));
    });
    localize(bar);
    $('.count', bar).textContent = (i + 1) + ' / ' + slides.length;
    $('.prog i', bar).style.transform = 'scaleX(' + (i + 1) / slides.length + ')';
    window.scrollTo(0, 0);
    if (focus) { var h = $('h2,h1', o.el); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
    if (o.enter) o.enter(o.el);
  }
  return { T: T, opt: opt, aria: aria, html: html, $: $, $$: $$, esc: esc, icon: icon, money: money, dmy: dmy, say: say, pick: pick, seg: seg,
    slide: slide, group: group, build: build, go: go, lang: lang, onLang: function (f) { langHooks.push(f); }, store: store, slides: slides, reduce: reduce };
})();
