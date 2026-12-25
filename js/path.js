/* Naslovna i put jednog predmeta, redom kojim parnica teče: klijent, tužba, rok, spisi, odgovor, ročišta, troškovnik, presuda, račun, zatvaranje. */
(function () {
  'use strict';
  var T = G.T, $ = G.$, $$ = G.$$, C = GlavaCalc;
  /* zajedničko stanje priče: ono što uradite na jednom slajdu vidi se na sledećem */
  var S = window.GlavaStory = { served: '2026-12-08', value: 6400000, on: { warn: 1, main: 1, suit: 1, tfee: 1, jfee: 1, prep: 1, hearing: 1 }, pdv: false, deal: true, onServed: [], onMoney: [], onActs: [], onBill: [] };
  function run(list) { list.forEach(function (f) { f(); }); }
  var MIN = '2026-12-04', MAX = '2030-12-31';

  var MAP = {}; 'абвгдђежзијклљмнњопрстћуфхцчџш'.split('').forEach(function (c, i) {
    var l = ['a', 'b', 'v', 'g', 'd', 'đ', 'e', 'ž', 'z', 'i', 'j', 'k', 'l', 'lj', 'm', 'n', 'nj', 'o', 'p', 'r', 's', 't', 'ć', 'u', 'f', 'h', 'c', 'č', 'dž', 'š'][i];
    MAP[c] = l; MAP[c.toUpperCase()] = l.charAt(0).toUpperCase() + l.slice(1);
  });
  function lat(s) { return s.replace(/[\u0400-\u04ff]/g, function (c) { return MAP[c] || c; }); }
  function upLat(s) { return lat(s).replace(/Lj/g, 'LJ').replace(/Nj/g, 'NJ'); }


  /* ---------- naslovna ---------- */
  var STEPS = { d: [
    ['predmet', 'Klijent donosi tužbu', 'Клиент приносит иск'], ['akt', 'Tužba ulazi u predmet', 'Иск попадает в дело'], ['rok', 'Rok za odgovor', 'Срок на ответ'],
    ['ai', 'Pitanja o spisima', 'Вопросы по материалам'], ['podnesak', 'Odgovor na tužbu', 'Ответ на иск'], ['rociste', 'Ročišta', 'Заседания'],
    ['troskovnik', 'Troškovnik', 'Расходы по делу (troškovnik)'], ['presuda', 'Presuda: kraj ili žalba', 'Решение: конец или жалоба'], ['racun', 'Račun i uplata', 'Счёт и оплата'], ['kraj', 'Zatvaranje predmeta', 'Закрытие дела']
  ], p: [
    ['predmet', 'Klijent želi da naplati dug', 'Клиент хочет вернуть долг'], ['spisi', 'Čime dokazujete dug', 'Чем доказать долг'], ['opomena', 'Opomena pred utuženje', 'Претензия до иска'],
    ['tuzba', 'Pišete i predajete tužbu', 'Вы пишете и подаёте иск'], ['rok', 'Tuženi odgovara ili ćuti', 'Ответчик отвечает или молчит'], ['rociste', 'Ročišta', 'Заседания'],
    ['troskovnik', 'Troškovnik', 'Расходы по делу (troškovnik)'], ['presuda', 'Presuda: kraj ili žalba', 'Решение: конец или жалоба'], ['racun', 'Račun i uplata', 'Счёт и оплата'], ['kraj', 'Zatvaranje predmeta', 'Закрытие дела']
  ] };
  G.slide({
    id: 'pocetak', nav: ['Početak', 'Начало'],
    body: '<div class="cover"><div><h1 id="h-pocetak">' + T('Jedan predmet, od tužbe do zatvaranja', 'Одно дело: от иска до закрытия') + '</h1>' +
      '<p class="lead">' + T('Glava je program za advokatske kancelarije u Srbiji. Pratite jednu parnicu redom kojim zaista teče, sa strane tuženog ili tužioca, i na svakom koraku probajte šta program radi. Na kraju je i šta tek dolazi.',
        'Glava — программа для адвокатских канцелярий в Сербии. Пройдите один гражданский спор в том порядке, в каком он идёт на самом деле, со стороны ответчика или истца, и на каждом шаге попробуйте программу. В конце — что появится дальше.') + '</p>' +
      '<div class="row"><a class="btn" href="#predmet" data-set-side="d">' + T('Klijent je tužen', 'На клиента подали в суд') + '</a><a class="btn" href="#predmet" data-set-side="p">' + T('Klijent tuži', 'Клиент подаёт иск') + '</a><a class="btn ghost" href="#plan">' + T('Šta je u planu', 'Что в планах') + '</a></div>' +
      '<p class="hint">' + T('Listajte dugmadima dole ili strelicama ← →', 'Листайте кнопками внизу или стрелками ← →') + '</p></div>' +
      '<div class="folder"><div class="folder-in"><p class="no">12/2026</p><h3>Petrović ' + T('protiv', 'против') + ' „Primer“ d.o.o.</h3><p>' + T('Izmišljen spor o 6.400.000,00 RSD', 'Вымышленный спор о 6.400.000,00 RSD') + '</p>' + G.sideSeg() +
      ['d', 'p'].map(function (k) { return '<ol class="long b-' + k + '">' + STEPS[k].map(function (s, i) { return '<li><a href="#' + s[0] + '"><b>' + (i + 1) + '</b><span>' + T(s[1], s[2]) + '</span>' + G.icon('<path d="M9 5l7 7-7 7"/>') + '</a></li>'; }).join('') + '</ol>'; }).join('') + '</div></div></div>'
  });

  G.group('Put jednog predmeta', 'Путь одного дела');

  /* ---------- 1 predmet ---------- */
  var DB = [
    { n: '„Primer“ d.o.o.', r: 'k', m: '9/2025, Primer', side: 'd' }, { n: 'Milan Kovač', r: 'k', m: '9/2025, Kovač', side: 'p' }, { n: 'Jelena Jovanović', r: 'k', m: '3/2025, Jovanović' },
    { n: 'Dunav trgovina d.o.o.', r: 'p', m: '7/2026, Dunav trgovina' }, { n: 'Nikola Ilić', r: 'k', hidden: true }
  ];
  function words(s) {
    return lat(s).toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ')
      .filter(function (w) { return w.length > 2 && w !== 'doo'; }).map(function (w) { return w.length > 4 ? w.replace(/(om|em|og|a|e|i|u)$/, '') : w; });
  }
  function match(q) {
    var a = words(q); if (!a.length) return [];
    return DB.filter(function (p) { if (p.side && p.side !== G.side()) return false; var b = words(p.n), s = a.length <= b.length ? a : b, l = s === a ? b : a; return s.every(function (w) { return l.indexOf(w) >= 0; }); });
  }
  G.slide({
    id: 'predmet', step: 1, nav: ['Klijent', 'Клиент'],
    when: { d: ['10.12.2026. Klijent donosi tužbu koju je primio dva dana ranije', '10.12.2026. Клиент приносит иск, который получил двумя днями раньше'], p: ['16.11.2026. Klijent traži da tužite dužnika', '16.11.2026. Клиент просит подать иск к должнику'] },
    title: ['Pre nego što prihvatite predmet, proverite sukob interesa', 'Прежде чем взять дело, проверьте конфликт интересов'],
    lead: { d: ['Firma „Primer“ je tužena i traži zastupanje. Program proverava obe strane u celoj kancelariji, pa tek onda otvarate predmet.',
      'На фирму «Primer» подали в суд, и она просит вас о защите. Программа проверит обе стороны по всей канцелярии, и только потом вы открываете дело.'],
      p: ['Marko Petrović je firmi „Primer“ pozajmio novac i nije mu vraćen. Program proverava obe strane u celoj kancelariji, pa tek onda otvarate predmet.',
        'Marko Petrović одолжил деньги фирме «Primer», и долг ему не вернули. Программа проверит обе стороны по всей канцелярии, и только потом вы открываете дело.'] },
    body: '<div class="side-row"><span>' + T('Ko je vaš klijent?', 'Кто ваш клиент?') + '</span>' + G.sideSeg() + '</div>' +
      '<div class="cols"><div class="card stack"><label class="field">' + T('Stranka u novom predmetu', 'Сторона в новом деле') + '<input type="text" id="cN" autocomplete="off" maxlength="80" value="Primer doo"></label>' +
      G.seg('role', [['k', 'naš klijent', 'наш клиент'], ['p', 'protivna strana', 'противная сторона']], 'k', 'Uloga', 'Роль') +
      '<p class="small">' + T('Obe strane ovog spora:', 'Обе стороны этого спора:') + '</p><div class="row b-d">' + chip('Primer doo', 'k') + chip('Марко Петровић', 'p') + '</div><div class="row b-p">' + chip('Марко Петровић', 'k') + chip('Primer doo', 'p') + '</div>' +
      '<p class="small">' + G.B(T('A da je tužilac neko drugi:', 'А если бы истцом был другой человек:'), T('A da je dužnik neko drugi:', 'А если бы должником был другой человек:')) + '</p><div class="row">' + chip('Јелене Јовановић', 'p') + chip('Nikola Ilić', 'p') + '</div></div><div id="cOut" class="stack" aria-live="polite"></div></div>',
    notes: [
      ['Provera traži po imenu, JMBG-u, PIB-u i matičnom broju, u oba pisma i u većini padeža.', 'Проверка ищет по имени, JMBG, PIB и матичному номеру, в обеих письменностях и в большинстве падежей.'],
      ['Punomoćje se pravi iz šablona, sa podacima iz predmeta. Predmet može da vidi cela kancelarija ili samo tim i vlasnik.', 'Доверенность создаётся из шаблона, с данными из дела. Дело видит вся канцелярия или только команда и владелец.'],
      { d: ['Ako klijent tuži, a ne brani se, izaberite „Klijent tuži“ gore: tada put počinje dokazima, opomenom i vašom tužbom.', 'Если клиент не защищается, а подаёт иск сам, выберите вверху «Клиент подаёт иск»: тогда путь начнётся с доказательств, претензии и вашего иска.'],
        p: ['Predmet otvarate i pre nego što postoji broj suda. Upisujete ga kada sud primi tužbu.', 'Дело открывается ещё до того, как появится номер суда. Вы вносите его, когда суд примет иск.'] }
    ],
    init: function (el) {
      var role = 'k', n = $('#cN', el);
      function run() {
        var hits = match(n.value), out = '', known = hits.length && role === 'k' && hits.every(function (h) { return h.r === 'k'; });
        if (!words(n.value).length) out = '<p class="msg">' + T('Unesite ime ili naziv.', 'Введите имя или название.') + '</p>';
        else if (!hits.length) out = '<p class="msg ok"><b>' + T('Nema podudaranja po imenu', 'Совпадений по имени нет') + '</b><br>' + T('Proverite i identifikatore: JMBG, PIB ili matični broj. U primeru su četiri stranke.', 'Проверьте и идентификаторы: JMBG, PIB или матичный номер. В примере четыре стороны.') + '</p>';
        else {
          out = known ? '<p class="msg ok"><b>' + T('Već je vaš klijent', 'Уже ваш клиент') + '</b><br>' + T('To je obaveštenje, ne sukob. Obrazloženje nije potrebno.', 'Это сведение, а не конфликт. Объяснение не нужно.') + '</p>'
            : '<p class="msg bad"><b>' + T('Mogući sukob interesa', 'Возможный конфликт интересов') + '</b><br>' + T('Predmet se čuva samo uz obrazloženje, koje ide u dnevnik. Da li smete da ga prihvatite, odlučujete vi.', 'Дело сохраняется только с объяснением, оно попадает в журнал. Можно ли его брать, решаете вы.') + '</p>';
          out += hits.map(function (h) {
            return '<div class="card"><h3>' + h.n + '</h3><p>' + (h.r === 'k' ? T('klijent', 'клиент') : T('protivna strana', 'противная сторона')) + ', ' + (h.hidden ? T('predmet koji ne vidite. Obratite se: adv. Ana Nikolić', 'дело, которого вы не видите. Обратитесь: адв. Ana Nikolić') : T('predmet ', 'дело ') + h.m) + '</p></div>';
          }).join('');
        }
        G.html($('#cOut', el), out);
      }
      G.onSide(function (s) { n.value = s === 'p' ? 'Марко Петровић' : 'Primer doo'; $('[data-seg=role] [data-v=k]', el).click(); });
      n.addEventListener('input', run);
      G.pick($('[data-seg=role]', el), function (v) { role = v; run(); });
      el.addEventListener('click', function (e) { var b = e.target.closest('[data-n]'); if (!b) return; n.value = b.getAttribute('data-n'); $('[data-seg=role] [data-v=' + b.getAttribute('data-r') + ']', el).click(); });
      run();
    }
  });
  function chip(n, r) { return '<button type="button" class="chip" data-n="' + n + '" data-r="' + r + '">' + n + '</button>'; }

  /* ---------- tužba (koristi se na dva slajda) ---------- */
  function claim() {
    return '<div class="sheet judgment"><span class="stamp-demo">' + T('izmišljen akt', 'вымышленный акт') + '</span>' +
      '<div lang="sr-Cyrl"><p><mark data-m="sud">ВИШИ СУД У НОВОМ САДУ</mark><br><mark data-m="broj">П 218/2026</mark><br><mark data-m="datum">04.12.2026. године</mark></p>' +
      '<p>Туженом се доставља тужба са прилозима. <mark data-m="pouka">Одговор на тужбу подноси се у року од 30 дана од дана достављања</mark>. <mark data-m="propust">Ако тужени не поднесе одговор, суд може донети пресуду због пропуштања</mark>.</p>' +
      '<h4><mark data-m="vrsta">ТУЖБА</mark></h4>' +
      '<p><mark data-m="stranke">Тужилац: Марко Петровић из Новог Сада. Тужени: „Пример“ д.о.о. Нови Сад.</mark></p>' +
      '<p><mark data-m="osnov">Тужилац је 15.09.2025. године туженом предао зајам од 6.400.000,00 динара на основу уговора о зајму</mark>. <mark data-m="dospece">Рок за враћање био је 13.03.2026. године</mark>, а <mark data-m="nevraceno">тужени дуг није вратио</mark> (чл. 562 ЗОО).</p>' +
      '<p>Тужилац предлаже да суд <mark data-m="iznos">обавеже туженог да му исплати 6.400.000,00 динара са законском затезном каматом од 14.03.2026. године до исплате</mark> и <mark data-m="troskovi">да му накнади трошкове поступка</mark>.</p></div></div>';
  }
  function light(scope, key) { $$('mark', scope).forEach(function (m) { m.classList.toggle('on', m.getAttribute('data-m') === key); }); }

  /* ---------- 2 akt ---------- */
  var FIELDS = [
    ['sud', 'Sud', 'Суд', 'Viši sud u Novom Sadu'], ['broj', 'Broj', 'Номер', 'P 218/2026'], ['vrsta', 'Vrsta akta', 'Вид акта', null], ['datum', 'Datum akta', 'Дата акта', '04.12.2026.'],
    ['stranke', 'Stranke', 'Стороны', 'Marko Petrović, „Primer“ d.o.o.'], ['pouka', 'Pomenuti rok', 'Упомянутый срок', null]
  ];
  var VAL = { vrsta: T('tužba', 'иск (tužba)'), pouka: T('odgovor na tužbu, 30 dana', 'ответ на иск, 30 дней') };
  G.slide({
    id: 'akt', step: { d: 2 }, nav: ['Tužba', 'Иск'],
    when: ['Istog dana. Tužba ulazi u predmet', 'В тот же день. Иск попадает в дело'],
    title: ['Tužbu ne prekucavate', 'Перепечатывать иск не нужно'],
    lead: ['Fotografišite je telefonom, otpremite sken ili je sačekajte u mejlu kancelarije. Glava pročita podatke i pripremi predloge, a vi odlučujete šta ulazi u predmet.',
      'Снимите иск телефоном, загрузите скан или дождитесь его в почте канцелярии. Glava прочитает данные и подготовит предложения, а вы решите, что попадёт в дело.'],
    body: '<div class="cols">' + claim() + '<div class="card stack" id="aktBox"><div class="row"><button type="button" class="btn main" id="aktRead">' + T('Pročitaj akt', 'Прочитать акт') + '</button><span class="small">' + T('Svako polje ima citat iz akta', 'У каждого поля есть цитата из акта') + '</span></div>' +
      '<dl class="fields" id="aktFields"></dl><div id="aktMore" hidden><label class="field">' + T('Datum dostave: u aktu ga nema, unosite ga vi. Klijent kaže 08.12.2026.', 'Дата вручения: в акте её нет, вводите вы. Клиент называет 08.12.2026.') + '<input type="date" id="aktDate" min="2026-12-04" max="2026-12-10"></label><p class="msg warn mt" id="aktErr" hidden>' + T('Dostava je posle datuma akta, 04.12.2026, a pre nego što je klijent došao, 10.12.2026.', 'Вручение было не раньше даты акта, 04.12.2026, и не позже прихода клиента, 10.12.2026.') + '</p><h3 class="mt2">' + T('Predlozi', 'Предложения') + '</h3><div class="stack mt" id="aktProps"></div></div></div></div>',
    notes: [
      ['Datum dostave se ne pogađa. Od njega teče rok, pa ga proverite na dostavnici ili povratnici.', 'Дату вручения программа не угадывает. От неё идёт срок, поэтому сверьте её с распиской о вручении.'],
      ['Skenove čita AI model koji izabere kancelarija, za ćirilicu i latinicu. Loš sken dobija oznaku i ne obrađuje se sam.', 'Сканы читает AI-модель, которую выбрала канцелярия: и кириллицу, и латиницу. Плохой скан помечается и сам не обрабатывается.'],
      ['U dnevniku ostaje zapisano da je unos predložio AI, a potvrdio čovek.', 'В журнале остаётся запись: внесение предложил AI, подтвердил человек.']
    ],
    init: function (el) {
      var box = $('#aktFields', el), read = false;
      function draw(n) {
        G.html(box, FIELDS.map(function (f, i) {
          return '<div class="fld"><dt>' + T(f[1], f[2]) + '</dt>' + (i < n ? '<dd class="fade">' + (f[3] || VAL[f[0]]) + '</dd><button type="button" data-q="' + f[0] + '" aria-pressed="false">' + T('citat', 'цитата') + '</button>' : '<dd><div class="wait"></div></dd><span></span>') + '</div>';
        }).join(''));
      }
      function props() {
        var d = C.deadline('zpp_odgovor_na_tuzbu', C.parse(S.served), 'direct');
        var p = [
          [T('Povezati sa predmetom <b>12/2026</b>, Petrović', 'Привязать к делу <b>12/2026</b>, Петрович'), true],
          [T('Upisati u delovodnik kao primljeno pismeno', 'Внести в деловодник как входящий документ'), true],
          [S.known ? T('Rok za odgovor na tužbu: <b>' + G.dmy(d.due) + '</b>', 'Срок ответа на иск: <b>' + G.dmy(d.due) + '</b>') : T('Rok za odgovor na tužbu: čeka datum dostave', 'Срок ответа на иск: ждёт дату вручения'), !!S.known, S.known]
        ];
        var old = $$('.prop', el).map(function (x) { return x.classList.contains('done') ? x.getAttribute('data-for') : null; });
        G.html($('#aktProps', el), p.map(function (x, i) {
          var key = String(x[2] || i), ok = old[i] === key && x[1]; /* potvrda važi samo za datum koji je potvrđen */
          return '<div data-for="' + key + '" class="prop' + (ok ? ' done' : '') + '"><span>' + x[0] + '</span>' + (ok ? '<span class="tag ok">' + T('potvrđeno', 'подтверждено') + '</span>' : '<button type="button" class="btn" ' + (x[1] ? '' : 'disabled') + '>' + T('Potvrdi', 'Подтвердить') + '</button>') + '</div>';
        }).join(''));
      }
      draw(0);
      $('#aktRead', el).addEventListener('click', function () {
        if (read) return; read = true; this.disabled = true;
        var n = 0; box.classList.add('reading'); $('#aktBox', el).classList.add('reading');
        (function step() {
          draw(++n); light(el, FIELDS[n - 1][0]);
          if (n < FIELDS.length) setTimeout(step, G.reduce ? 0 : 420);
          else { $('#aktBox', el).classList.remove('reading'); light(el, ''); $('#aktMore', el).hidden = false; props(); G.say('Akt je pročitan', 'Акт прочитан'); if (!el.hidden) $('#aktDate', el).focus({ preventScroll: true }); }
        })();
      });
      box.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q]'); if (!b) return;
        var on = b.getAttribute('aria-pressed') !== 'true';
        $$('[data-q]', box).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b && on)); });
        light(el, on ? b.getAttribute('data-q') : '');
        var m = $('mark.on', el); if (m && window.innerWidth < 860) m.scrollIntoView({ block: 'center', behavior: G.reduce ? 'auto' : 'smooth' });
      });
      $('#aktDate', el).addEventListener('change', function () {
        var v = this.value, ok = v >= MIN && v <= '2026-12-10'; S.known = ok ? v : ''; if (ok) { S.served = v; run(S.onServed); }
        $('#aktErr', el).hidden = ok || !v; props();
      });
      $('#aktProps', el).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; b.closest('.prop').classList.add('done'); props(); ($('#aktProps button:not(:disabled)', el) || $('#aktDate', el)).focus({ preventScroll: true }); });
    }
  });

  /* ---------- 3 rok ---------- */
  var WAYS = {
    direct: ['Uručeno lično', 'Вручено лично'], court_box_posted: ['Istaknuto na oglasnoj tabli suda', 'Вывешено на доске объявлений суда'],
    failed_personal: ['Neuspelo lično dostavljanje', 'Неудачное личное вручение'], public_zup: ['Javno dostavljanje', 'Публичное вручение'],
    esanduce_unopened: ['Neotvoreno u eSandučetu', 'Не открыто в eSanduče'], etabla_zio: ['Elektronska oglasna tabla', 'Электронная доска объявлений']
  };
  var MON = [['januar', 'январь'], ['februar', 'февраль'], ['mart', 'март'], ['april', 'апрель'], ['maj', 'май'], ['jun', 'июнь'], ['jul', 'июль'], ['avgust', 'август'], ['septembar', 'сентябрь'], ['oktobar', 'октябрь'], ['novembar', 'ноябрь'], ['decembar', 'декабрь']];
  var WD = [['po', 'пн'], ['ut', 'вт'], ['sr', 'ср'], ['če', 'чт'], ['pe', 'пт'], ['su', 'сб'], ['ne', 'вс']];
  var WDL = [['nedelja', 'воскресенье'], ['ponedeljak', 'понедельник'], ['utorak', 'вторник'], ['sreda', 'среда'], ['četvrtak', 'четверг'], ['petak', 'пятница'], ['subota', 'суббота']];
  function reason(code) {
    if (code === 'weekend') return ['vikend', 'выходной'];
    var tr = code.indexOf(':transfer') > 0, h = C.holidays.filter(function (x) { return x.code === code.replace(':transfer', ''); })[0];
    return tr ? ['prenet neradni dan (' + h.sr + ')', 'перенесённый нерабочий день (' + h.ru + ')'] : [h.sr, h.ru];
  }
  function reasons(list) { return T(list.map(function (c) { return reason(c)[0]; }).join(', '), list.map(function (c) { return reason(c)[1]; }).join(', ')); }
  function days(n) { var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? n + ' день' : a > 1 && a < 5 && (b < 12 || b > 14) ? n + ' дня' : n + ' дней'; }
  function dana(n) { return n + (n % 10 === 1 && n % 100 !== 11 ? ' dan' : ' dana'); }
  var LAWS = [['zpp', 'Parnični postupak (ZPP)', 'Гражданский процесс (ZPP)'], ['zkp', 'Krivični postupak (ZKP)', 'Уголовный процесс (ZKP)'], ['zup', 'Upravni postupak (ZUP)', 'Административная процедура (ZUP)'], ['zio', 'Izvršenje (ZIO)', 'Исполнение (ZIO)'], ['zus', 'Upravni spor (ZUS)', 'Административный спор (ZUS)']];
  G.slide({
    id: 'rok', step: { d: 3, p: 5 }, nav: { d: ['Rok', 'Срок'], p: ['Odgovor', 'Ответ'] },
    when: { d: ['Istog dana. Računate do kada odgovarate', 'В тот же день. Вы считаете, до какого числа ответить'], p: ['08.12.2026. Sud je dostavio tužbu tuženom', '08.12.2026. Суд вручил иск ответчику'] },
    title: { d: ['Rok sa obračunom koji možete da proverite', 'Срок с расчётом, который можно проверить'], p: ['Tuženi ima 30 dana da odgovori', 'У ответчика 30 дней на ответ'] },
    lead: { d: ['Ovo je isti obračun kao u programu: pravila, praznici i načini dostavljanja po zakonu. Promenite datum ili radnju i pratite dane. Bez odgovora na vreme sud može da usvoji tužbu presudom zbog propuštanja.',
      'Это тот же расчёт, что в программе: правила, праздники и способы вручения по закону. Измените дату или действие и следите за днями. Если не ответить вовремя, суд может удовлетворить иск заочным решением.'],
      p: ['Istim kalkulatorom računate do kada tuženi mora da odgovori (čl. 297 ZPP). Datum kada je primio tužbu proverite u spisima suda. Ispod izaberite da li je odgovorio.',
        'Тем же калькулятором вы считаете, до какого числа должен ответить ответчик (čl. 297 ZPP). Дату, когда он получил иск, проверьте в материалах суда. Ниже выберите, ответил ли он.'] },
    body: '<div class="cols wide-r"><div class="card stack"><label class="field">' + T('Procesna radnja', 'Процессуальное действие') + '<select id="rokRule"></select></label>' +
      '<label class="field">' + T('Kako je akt dostavljen', 'Как вручён акт') + '<select id="rokWay"></select></label>' +
      '<label class="field"><span id="rokDateL"></span><input type="date" id="rokDate" min="2024-01-01" max="2030-12-31"></label>' +
      '<div><p class="small" style="margin-bottom:7px">' + T('Probajte primer:', 'Попробуйте пример:') + '</p><div class="row" id="rokEx"></div></div><div id="rokMsg"></div></div>' +
      '<div class="card" id="rokOut"><p class="small">' + T('Rok ističe', 'Срок истекает') + '</p><p class="due-big" id="rokDue"></p><p id="rokDueD"></p><div class="months mt2" id="rokCal"></div>' +
      '<div class="legend"><span><i class="day ev"></i>' + T('dostava', 'вручение') + '</span><span><i class="day fic"></i>' + T('dani do dostave po zakonu', 'дни до вручения по закону') + '</span><span><i class="day in"></i>' + T('rok teče', 'срок идёт') + '</span><span><i class="day off"></i>' + T('neradni dan', 'нерабочий день') + '</span><span><i class="day due"></i>' + T('ističe', 'истекает') + '</span></div>' +
      '<details class="mt2" open><summary><b>' + T('Protokol obračuna', 'Протокол расчёта') + '</b></summary><ol class="steps mt" id="rokSteps"></ol></details></div></div>' +
      '<div class="card mt2 b-p"><div class="row"><h3>' + T('Šta je uradio tuženi', 'Что сделал ответчик') + '</h3>' + G.seg('ans', [['y', 'Odgovorio je', 'Ответил'], ['n', 'Nije odgovorio', 'Не ответил']], 'y', 'Šta je uradio tuženi', 'Что сделал ответчик') + '</div><div class="mt" id="rokAns" aria-live="polite"></div></div>',
    notes: [
      ['U programu su 33 pravila iz pet zakona. Pet pravila parničnog postupka potvrdio je pravnik, ostala nose oznaku „Potrebna provera“ dok ih advokat ne potvrdi.', 'В программе 33 правила из пяти законов. Пять правил гражданского процесса подтвердил юрист, остальные помечены «Требует проверки», пока их не подтвердит адвокат.'],
      ['Ako za akt može da važi i kraći rok, na primer 8 dana u sporu male vrednosti, program traži da izaberete.', 'Если для акта возможен и более короткий срок, например 8 дней в споре малой стоимости, программа просит выбрать.'],
      ['Kad se pravila promene, otvoreni rokovi se računaju ponovo. O novom datumu odlučuje advokat.', 'Когда правила меняются, открытые сроки пересчитываются. О новой дате решает адвокат.']
    ],
    init: function (el) {
      var r = $('#rokRule', el), w = $('#rokWay', el), d = $('#rokDate', el);
      r.innerHTML = LAWS.map(function (l) {
        return '<optgroup data-l-sr="' + l[1] + '" data-l-ru="' + l[2] + '">' + C.rules.filter(function (x) { return x[1] === l[0]; }).map(function (x) { return G.opt(x[0], x[6] + ', ' + dana(x[4]), x[7] + ', ' + days(x[4])); }).join('') + '</optgroup>';
      }).join('');
      function groups() { $$('optgroup', r).forEach(function (o) { o.label = o.getAttribute('data-l-' + G.lang()); }); }
      G.onLang(groups); groups();
      function ways(keep) { var k = Object.keys(C.ways(r.value)); G.html(w, k.map(function (x) { return G.opt(x, WAYS[x][0], WAYS[x][1], x === keep); }).join('')); }
      function set(rule, way, date) { r.value = rule; ways(way); d.value = date; draw(); }
      var EX = [['zpp_odgovor_na_tuzbu', 'direct', '2026-12-08', 'odgovor na tužbu, pada na Božić', 'ответ на иск, попадает на Рождество'], ['zpp_zalba_presuda', 'direct', '2026-11-20', 'žalba, pada na subotu', 'жалоба, попадает на субботу'], ['zpp_zalba_presuda', 'direct', '2027-04-16', 'žalba, pada na vaskršnje praznike', 'жалоба, попадает на пасхальные праздники'], ['zup_zalba', 'failed_personal', '2026-11-02', 'neuspela dostava u upravnom postupku', 'неудачное вручение в административной процедуре']];
      G.html($('#rokEx', el), EX.map(function (x, i) { return '<button type="button" class="chip" data-x="' + i + '">' + T(x[3], x[4]) + '</button>'; }).join(''));
      $('#rokEx', el).addEventListener('click', function (e) { var b = e.target.closest('[data-x]'); if (b) { var x = EX[b.getAttribute('data-x')]; set(x[0], x[1], x[2]); } });
      function draw() {
        var good = d.value >= '2024-01-01' && d.value <= MAX; $('#rokOut', el).hidden = !good;
        if (!good) { G.html($('#rokMsg', el), '<p class="msg">' + T('Unesite datum od 01.01.2024. do 31.12.2030.', 'Введите дату с 01.01.2024 по 31.12.2030.') + '</p>'); return; }
        var e = C.parse(d.value);
        var x = C.deadline(r.value, e, w.value);
        G.html($('#rokDateL', el), x.fiction ? T('Datum isticanja ili pokušaja dostave', 'Дата вывешивания или попытки вручения') : T('Datum dostave', 'Дата вручения'));
        $('#rokDue', el).textContent = G.dmy(x.due);
        var wd = WDL[x.due.getUTCDay()]; G.html($('#rokDueD', el), T(wd[0], wd[1]) + ' ' + (x.rule.verified ? '<span class="tag ok">' + T('pravilo potvrdio pravnik', 'правило подтвердил юрист') + '</span>' + (x.fiction ? ' <span class="tag warn">' + T('dostavu proverite', 'вручение проверьте') + '</span>' : '') : '<span class="tag warn">' + T('Potrebna provera', 'Требует проверки') + '</span>'));
        var moved = +x.due !== +x.nominal;
        var st = [[T('Dostava', 'Вручение'), G.dmy(e)]];
        if (x.fiction) st[0][0] = T('Isticanje ili pokušaj dostave', 'Вывешивание или попытка вручения'), st.push([T('Dostava se smatra izvršenom posle ' + dana(x.fiction), 'Вручение считается состоявшимся через ' + days(x.fiction)), G.dmy(x.delivered)]);
        st.push([T('Rok počinje da teče, dan dostave se ne računa', 'Срок начинает идти, день вручения не считается'), G.dmy(x.start)]);
        st.push([T('Poslednji dan: ' + dana(x.rule.amount) + ' (' + x.rule.law + ', ' + x.rule.article + ')', 'Последний день: ' + days(x.rule.amount) + ' (' + x.rule.law + ', ' + x.rule.article + ')'), G.dmy(x.nominal)]);
        if (moved) st.push([T('Neradni dan: ', 'Нерабочий день: ') + reasons(x.reasons) + T('. Pomera se na prvi radni dan', '. Переносится на первый рабочий день'), G.dmy(x.due)]);
        st.push([T('Rok ističe', 'Срок истекает'), G.dmy(x.due)]);
        G.html($('#rokSteps', el), st.map(function (s) { return '<li><span>' + s[0] + '</span><b>' + s[1] + '</b></li>'; }).join(''));
        G.html($('#rokMsg', el), moved ? '<p class="msg warn">' + T('Poslednji dan je neradan: ', 'Последний день нерабочий: ') + reasons(x.reasons) + '.</p>' : '<p class="msg ok">' + T('Poslednji dan je radan, rok se ne pomera.', 'Последний день рабочий, срок не переносится.') + '</p>');
        if (x.warnings.length) G.html($('#rokMsg', el), '<p class="msg warn">' + T('Pažnja, Badnji dan: sporno je da li je neradan. Proverite radno vreme suda.', 'Внимание, сочельник (Badnji dan): считается ли он нерабочим, спорно. Проверьте часы работы суда.') + '</p>');
        /* kalendar po mesecima */
        var out = '', m = C.d(e.getUTCFullYear(), e.getUTCMonth() + 1, 1);
        while (m <= x.due) {
          var yy = m.getUTCFullYear(), mm = m.getUTCMonth(), cells = '', pad = (m.getUTCDay() + 6) % 7, i;
          for (i = 0; i < pad; i++) cells += '<span></span>';
          for (var q = m; q.getUTCMonth() === mm; q = C.add(q, 1)) {
            var inf = C.dayInfo(q), c = 'day', n = Math.round((q - x.delivered) / 864e5), num = '';
            if (!inf.working) c += ' off';
            if (+q === +e) c += ' ev'; else if (q > e && q <= x.delivered) c += ' fic'; else if (q > x.delivered && q <= x.nominal) { c += ' in'; num = n; }
            if (+q === +x.nominal) c += ' nom'; if (+q === +x.due) c += ' due';
            cells += '<span class="' + c + '">' + q.getUTCDate() + (num ? '<small>' + num + '</small>' : '') + '</span>';
          }
          out += '<div class="mon"><h4>' + T(MON[mm][0], MON[mm][1]) + ' ' + yy + '</h4><div class="grid7">' + WD.map(function (z) { return '<span class="wd">' + T(z[0], z[1]) + '</span>'; }).join('') + cells + '</div></div>';
          m = C.d(mm === 11 ? yy + 1 : yy, mm === 11 ? 1 : mm + 2, 1);
        }
        G.html($('#rokCal', el), out);
      }
      r.addEventListener('change', function () { ways(w.value in C.ways(r.value) ? w.value : 'direct'); draw(); });
      w.addEventListener('change', draw); d.addEventListener('input', draw);
      function ans(v) { G.html($('#rokAns', el), tagged(ANSWER[v])); }
      G.pick($('[data-seg=ans]', el), ans); ans('y');
      G.onSide(function (s) { set('zpp_odgovor_na_tuzbu', 'direct', s === 'p' ? '2026-12-08' : S.served); });
      S.onServed.push(function () { set('zpp_odgovor_na_tuzbu', 'direct', S.served); });
      set('zpp_odgovor_na_tuzbu', 'direct', S.served);
    }
  });

  /* ---------- 4 AI ---------- */
  var QA = [
    { q: ['Šta tužilac traži?', 'Чего требует истец?'], a: [
      ['Isplatu 6.400.000,00 dinara sa zateznom kamatom od 14.03.2026.', 'Выплаты 6.400.000,00 динаров с процентами за просрочку с 14.03.2026.', 'iznos'],
      ['Naknadu troškova postupka.', 'Возмещения судебных расходов.', 'troskovi']] },
    { q: ['Na čemu zasniva zahtev?', 'На чём основано требование?'], a: [
      ['Na zajmu koji je predao 15.09.2025. po ugovoru o zajmu.', 'На займе, который он передал 15.09.2025 по договору займа.', 'osnov'], ['Zajam je trebalo vratiti do 13.03.2026.', 'Вернуть заём нужно было до 13.03.2026.', 'dospece'],
      ['Ugovor je overen kod javnog beležnika.', 'Договор заверен у нотариуса.', null, 'Nijedan dokument predmeta to ne potvrđuje.', 'Ни один документ дела этого не подтверждает.']] },
    { q: ['Do kada odgovaramo i šta ako zakasnimo?', 'До какого срока отвечать и что будет, если опоздать?'], a: [
      ['Odgovor na tužbu podnosi se u roku od 30 dana od dostavljanja.', 'Ответ на иск подаётся в течение 30 дней со дня вручения.', 'pouka'],
      ['Bez odgovora sud može da donese presudu zbog propuštanja.', 'Без ответа суд может вынести заочное решение (presuda zbog propuštanja).', 'propust'],
      ['Rok ističe {rok}', 'Срок истекает {rok}', null, 'Datuma dostave nema u spisima, pa tvrdnja nema citat. Rok računa kalkulator.', 'Даты вручения в материалах нет, поэтому у утверждения нет цитаты. Срок считает калькулятор.']] }
  ];
  var AI_NOTES = [
      ['Provera pokazuje da citat postoji u dokumentu. Da li je zaključak pravno tačan, procenjuje advokat.', 'Проверка показывает, что цитата есть в документе. Верен ли вывод с точки зрения права, оценивает адвокат.'],
      ['Ako otpadne više od polovine tvrdnji, odgovor se priprema ponovo. Ako ni tada nema izvora, program to i kaže.', 'Если отпало больше половины утверждений, ответ готовится заново. Если источников нет и тогда, программа так и говорит.'],
      ['Tu su i rezime dokumenta i celog predmeta. Za AI postoje mesečni budžeti po korisniku i za kancelariju.', 'Есть и резюме документа и всего дела. Для AI задаются месячные бюджеты на пользователя и на канцелярию.']
    ];
  function aiSlide(o) { var K = o.k; G.slide({
    id: o.id, step: o.step, nav: o.nav,
    when: o.when, title: o.title, lead: o.lead,
    body: '<div class="cols">' + o.doc() + '<div class="stack">' + G.seg('ai', [['q', 'Pitanje', 'Вопрос'], ['h', 'Hronologija', 'Хронология']], 'q', 'Vrsta odgovora', 'Вид ответа') + '<div id="' + K + 'Box" class="stack"></div></div></div>',
    notes: AI_NOTES,
    init: function (el) {
      var box = $('#' + K + 'Box', el);
      var cur = 0;
      function answer(i) {
        cur = i; light(el, ''); var rok = G.dmy(C.deadline('zpp_odgovor_na_tuzbu', C.parse(S.served), 'direct').due);
        G.html($('#' + K + 'Ans', box), '<p class="tag ai">' + T('Odgovor AI, ilustracija', 'Ответ AI, иллюстрация') + '</p>' + o.qa[i].a.map(function (a) {
          return a[2] ? '<button type="button" class="claim fade" data-q="' + a[2] + '" aria-pressed="false">' + T(a[0], a[1]) + '<small>' + T(src(a[2])[0] + ': pokaži citat', src(a[2])[1] + ': показать цитату') + '</small></button>'
            : '<div class="claim drop fade"><s>' + T(a[0].replace('{rok}', rok), a[1].replace('{rok}', rok)) + '</s><small>' + T('Obrisano pre prikaza. ', 'Удалено до показа. ') + T(a[3], a[4]) + '</small></div>';
        }).join('') + (o.qa[i].end ? '<p class="msg fade">' + T(o.qa[i].end[0], o.qa[i].end[1]) + '</p>' : ''));
      }
      function src(m) { return o.src[m] || o.src['']; }
      function q() {
        G.html(box, '<div class="q-list" id="' + K + 'Q">' + o.qa.map(function (x, i) { return '<button type="button" class="chip" data-v="' + i + '" aria-pressed="' + (i === 0) + '">' + T(x.q[0], x.q[1]) + '</button>'; }).join('') + '</div><div id="' + K + 'Ans" class="stack" aria-live="polite"></div>');
        G.pick($('#' + K + 'Q', box), function (v) { answer(+v); }); answer(0);
      }
      function h() {
        var e = o.events;
        light(el, '');
        G.html(box, '<ol class="chron">' + e.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + T(x[1], x[2]) + '<br><button type="button" class="chip mt" data-q="' + x[3] + '" aria-pressed="false">' + T('pokaži citat', 'показать цитату') + '</button></span></li>'; }).join('') + '</ol><p class="msg">' + T('Događaj bez datuma u tekstu ne ulazi u hronologiju.', 'Событие без даты в тексте в хронологию не попадает.') + '</p>');
      }
      box.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q]'); if (!b) return; var on = b.getAttribute('aria-pressed') !== 'true';
        $$('[data-q]', box).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b && on)); });
        light(el, on ? b.getAttribute('data-q') : '');
        var m = $('mark.on', el); if (m && window.innerWidth < 860) m.scrollIntoView({ block: 'center', behavior: G.reduce ? 'auto' : 'smooth' });
      });
      G.pick($('[data-seg=ai]', el), function (v) { v === 'q' ? q() : h(); }); S.onServed.push(function () { if ($('#' + K + 'Ans', box)) answer(cur); }); q();
    }
  }); }
  aiSlide({
    k: 'ai', id: 'ai', step: { d: 4 }, nav: ['Spisi', 'Материалы'], doc: claim, qa: QA, src: { '': ['Tužba, strana 1', 'Иск, страница 1'] },
    when: ['Decembar 2026. Pripremate odgovor', 'Декабрь 2026. Вы готовите ответ'],
    title: ['Uz svaku tvrdnju stoji citat', 'У каждого утверждения есть цитата'],
    lead: ['Pitajte svojim rečima. AI odgovara samo iz dokumenata predmeta, a program proverava da li citat zaista postoji. Tvrdnja bez citata se briše.',
      'Спросите своими словами. AI отвечает только по документам дела, а программа проверяет, есть ли такая цитата на самом деле. Утверждение без цитаты удаляется.'],
    events: [['15.09.2025.', 'Predat zajam po ugovoru', 'Передан заём по договору', 'osnov'], ['13.03.2026.', 'Istekao rok za vraćanje', 'Истёк срок возврата', 'dospece'], ['14.03.2026.', 'Od ovog dana tužilac traži zateznu kamatu', 'С этого дня истец требует проценты за просрочку', 'iznos'], ['04.12.2026.', 'Sud dostavlja tužbu na odgovor', 'Суд направляет иск для ответа', 'datum']]
  });

  /* list papira: ćirilica je izvor, latinica se dobija preslovljavanjem */
  function sheet(box, s, cyr) {
    box.lang = cyr ? 'sr-Cyrl' : 'sr-Latn';
    G.html(box, cyr ? s : s.replace(/[\u0400-\u04ff]{2,}/g, function (w) { return w === w.toUpperCase() ? upLat(w) : lat(w); }).replace(/[\u0400-\u04ff]/g, function (c) { return MAP[c] || c; }));
  }
  /* o: k, steps, sheet(st, f), extra(st), final */
  function draftSlide(o) { var K = o.k; G.slide({
    id: o.id, step: o.step, nav: o.nav, when: o.when, title: o.title, lead: o.lead, notes: o.notes,
    body: '<div class="cols wide-l"><div><div class="row" style="margin-bottom:12px">' + G.seg('script', [['c', 'Ћирилица', 'Ћирилица'], ['l', 'Latinica', 'Latinica']], 'c', 'Pismo dokumenta', 'Письменность документа') + '<span id="' + K + 'Mark"></span></div><div class="sheet" id="' + K + 'Sheet"></div></div><div class="card"><ol class="todo" id="' + K + 'Todo"></ol><div id="' + K + 'Norms" class="mt"></div></div></div>',
    init: function (el) {
      var st = 0, cyr = true; function id(x) { return $('#' + K + x, el); }
      function f(s) { return st > 0 ? '<span class="filled">' + s + '</span>' : '<span class="hole" aria-hidden="true">' + s + '</span>'; }
      function draw() {
        sheet(id('Sheet'), o.sheet(st, f), cyr);
        if (id('Note')) G.html(id('Note'), T('Rečenicu iznad dopisao je advokat.', 'Предложение выше дописал адвокат.'));
        G.html(id('Todo'), o.steps.map(function (x, i) {
          return '<li><div><b>' + (i + 1) + '. ' + T(x[0], x[1]) + '</b><br><span class="small">' + T(x[2], x[3]) + '</span></div>' + (i < st ? '<span class="tag ok">' + T('gotovo', 'готово') + '</span>' : '<button type="button" class="btn' + (i === st ? ' main' : '') + '" ' + (i === st ? '' : 'disabled') + G.aria('Uradi: ' + x[0], 'Сделать: ' + x[1]) + '>' + T('Uradi', 'Сделать') + '</button>') + '</li>';
        }).join('') + '<li><button type="button" class="btn" data-reset ' + (st ? '' : 'disabled') + '>' + T('Iz početka', 'Сначала') + '</button></li>');
        G.html(id('Mark'), st < 2 ? '' : st < 4 ? '<span class="tag ai">' + T('Napravljeno uz učešće AI, nije proverio advokat', 'Создано с участием AI, не проверено адвокатом') + '</span>' : '<span class="tag ai">' + T('Napravljeno uz učešće AI', 'Создано с участием AI') + '</span> <span class="tag ok">' + T('proverio advokat', 'проверено адвокатом') + '</span>');
        G.html(id('Norms'), o.extra(st));
      }
      id('Todo').addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; st = b.hasAttribute('data-reset') ? 0 : st + 1; draw();
        var n = $('.btn.main', id('Todo')) || $('[data-reset]', id('Todo')); if (n) n.focus({ preventScroll: true });
      });
      S.onServed.push(draw);
      G.pick($('[data-seg=script]', el), function (v) { cyr = v === 'c'; draw(); }); draw();
    }
  }); }

  /* ---------- 5 podnesak ---------- */
  draftSlide({
    k: 'p', id: 'podnesak', step: { d: 5 }, nav: ['Odgovor', 'Ответ'],
    when: ['Pre isteka roka. Predajete odgovor na tužbu', 'До истечения срока. Вы подаёте ответ на иск'],
    title: ['Odgovor na tužbu iz šablona, na ćirilici ili latinici', 'Ответ на иск из шаблона, кириллицей или латиницей'],
    lead: ['Šablon je običan Word dokument sa poljima. Deo podataka dolazi iz predmeta, AI može da pripremi obrazloženje, a poslednju reč ima advokat. Prođite četiri koraka.',
      'Шаблон — обычный документ Word с полями. Часть данных приходит из дела, AI может подготовить обоснование, последнее слово за адвокатом. Пройдите четыре шага.'],
    notes: [
      ['Početna biblioteka: devet dokumenata i pet izveštaja. Među njima su punomoćje, opomena, tužba, odgovor na tužbu i žalba. To su uzorci, kancelarija ih proverava i prilagođava ili koristi svoje.', 'В начальной библиотеке девять документов и пять отчётов. Среди них доверенность, претензия, иск, ответ на иск и жалоба. Это образцы: канцелярия проверяет их и подстраивает под себя или загружает свои.'],
      ['Podnesak sudu predajete vi. Glava ga ne šalje i ne vidi da li je predat.', 'Документ в суд подаёте вы. Glava его не отправляет и не знает, подан ли он.'],
      ['Oznaka o učešću AI ostaje i u svojstvima fajlova DOCX i PDF/A. Strana imena posle prelaska na ćirilicu treba proveriti.', 'Пометка об участии AI остаётся и в свойствах файлов DOCX и PDF/A. Иностранные имена после перевода на кириллицу нужно проверить.']
    ],
    steps: [['Popuni obrazac', 'Заполнить форму', 'Sud, broj, stranke i zastupnik dolaze iz predmeta. Datum prijema, izjašnjenje o zahtevu i predlog upisujete vi.', 'Суд, номер, стороны и представитель берутся из дела. Дату получения, позицию по требованию и просьбу к суду вписываете вы.'], ['Pripremi nacrt AI', 'Подготовить черновик AI', 'Obrazloženje iz izabranih dokumenata, sa citatima. Advokat ga dopunjava.', 'Обоснование по выбранным документам, с цитатами. Адвокат его дополняет.'], ['Pogledaj proveru normi', 'Посмотреть проверку норм', 'Program sam proverava norme u tekstu koji je napisao AI. Norme koje ste upisali vi ne proverava.', 'Программа сама сверяет нормы в тексте, который написал AI. Нормы, вписанные вами, она не проверяет.'], ['Označi kao provereno', 'Отметить как проверенное', 'To radi advokat posle čitanja', 'Это делает адвокат после чтения']],
    sheet: function (st, f) {
      return '<p>' + f('ВИШИ СУД У НОВОМ САДУ') + '<br>Посл. бр. ' + f('П 218/2026') + '</p><p>Тужилац: ' + f('Марко Петровић, Нови Сад') + '<br>Тужени: ' + f('„Пример“ д.о.о. Нови Сад') + '<br>пуномоћник: ' + f('Ана Николић, адвокат') + '</p><h4>ОДГОВОР НА ТУЖБУ</h4>' +
          '<p>Тужени је тужбу примио ' + f(C.iso(C.parse(S.served)).split('-').reverse().join('.') + '.') + ' и у законском року, преко пуномоћника, подноси одговор на тужбу.</p><p>Тужени ' + f('оспорава') + ' тужбени захтев ' + f('у целини') + '.</p>' +
          '<p><b>Образложење</b></p>' + (st > 1 ? '<div class="ai-block fade"><p>Тужилац захтев заснива на уговору о зајму и на чл. 562 ЗОО [Тужба, стр. 1]. Тужени је 20.02.2026. године уплатио тужиоцу 2.000.000,00 динара [Извод са рачуна, стр. 1]. Тужилац у тужби наводи да тужени дуг није вратио [Тужба, стр. 1].</p></div><p>Преостали дуг је измирен пребијањем, о чему тужени прилаже споразум од 02.03.2026. године.</p><p class="small" id="pNote" style="font-family:var(--ui)"></p>' : '<p><span class="small">Образложење припрема адвокат или AI, по упутству из шаблона и документима предмета.</span></p>') +
          '<p><b>Предлог</b></p><p>' + f('Тужени предлаже да суд одбије тужбени захтев као неоснован.') + ' Тужени захтева накнаду трошкова поступка.</p><p style="text-align:right">Тужени, преко пуномоћника<br>' + f('Ана Николић, адвокат') + '</p>';
    },
    extra: function (st) { return st < 3 ? '' : '<h3>' + T('Norme u nacrtu', 'Нормы в черновике') + '</h3><ul class="norms"><li><span>čl. 562 ZOO</span><span class="tag ok">' + T('ima u bazi', 'есть в базе') + '</span></li><li><span>čl. 900 ZPP</span><span class="tag bad">' + T('nema tog člana u redakciji na dan', 'статьи нет в редакции на эту дату') + '</span></li><li><span>čl. 5 ' + T('Pravilnika X', 'Правилника X') + '</span><span class="tag warn">' + T('akta nema u bazi, proverite sami', 'акта нет в базе, проверьте сами') + '</span></li></ul><p class="small mt">' + T('Druga dva reda su dodata da vidite kako izgleda upozorenje.', 'Две последние строки добавлены, чтобы показать предупреждение.') + '</p>'; }
  });

  /* ---------- tužilac: 3 opomena ---------- */
  function tagged(list) {
    var y = '<span class="tag ok">' + T('radi', 'работает') + '</span>', a = '<span class="tag">' + T('radite vi', 'делаете вы') + '</span>';
    return '<ul class="can">' + list.map(function (x) { return '<li class="tagged"><span>' + (x[0] ? y : a) + '</span><span>' + T(x[1], x[2]) + '</span></li>'; }).join('') + '</ul>';
  }
  var DEBT = {
    silent: ['Ne plaća i ne odgovara', 'Не платит и не отвечает', [
      [0, 'Idete na tužbu. Zastarevanje prekida tužba, a sama opomena ga ne prekida (čl. 388 i 391 ZOO).', 'Дальше иск. Он прерывает течение срока давности, а сама претензия — нет (čl. 388 и 391 ZOO).'],
      [1, 'Datum zastarelosti upišite kao rok, sa podsetnicima. Program ga ne računa. Opšti rok je deset godina, za kamatu tri (čl. 371 i 372 ZOO).', 'Дату истечения давности внесите как срок, с напоминаниями. Программа её не считает. Общий срок — десять лет, для процентов три года (čl. 371 и 372 ZOO).']]],
    rate: ['Nudi plaćanje na rate', 'Предлагает платить частями', [
      [0, 'Dogovor pišete vi: šablona za njega u početnoj biblioteci nema. Javnobeležnička isprava može da ima snagu izvršne isprave (čl. 41 ZIO). Priznanje duga prekida zastarevanje (čl. 387 ZOO).', 'Соглашение пишете вы: шаблона для него в начальной библиотеке нет. Нотариальный документ может иметь силу исполнительного (čl. 41 ZIO). Признание долга прерывает течение давности (čl. 387 ZOO).'],
      [1, 'Datum svake rate upisujete kao zadatak, sa podsetnikom. Plaćanje proveravate sami.', 'Дату каждого платежа вносите как задачу, с напоминанием. Поступление денег проверяете сами.']]],
    paid: ['Platio je', 'Заплатил', [
      [0, 'Do suda i ne dolazi. Proverite da li je plaćena i kamata.', 'До суда дело не доходит. Проверьте, уплачены ли и проценты.'],
      [1, 'Ostaju račun za opomenu i zatvaranje predmeta. Primer dalje prati spor u kome dužnik nije platio.', 'Остаются счёт за претензию и закрытие дела. Дальше пример идёт по спору, в котором должник не заплатил.']]]
  };
  G.slide({
    id: 'opomena', step: { p: 3 }, nav: ['Opomena', 'Претензия'],
    when: ['17.11.2026. Pre tužbe pišete dužniku', '17.11.2026. До иска вы пишете должнику'],
    title: ['Opomena pre tužbe, iz istih podataka', 'Претензия до иска, из тех же данных'],
    lead: ['Kada je rok za vraćanje ugovoren, dužnik je u docnji i bez opomene (čl. 324 ZOO). Ipak se obično šalje, jer spor nekad završi pre suda. Promenite rok i izaberite šta je dužnik uradio.',
      'Если срок возврата назначен в договоре, должник в просрочке и без претензии (čl. 324 ZOO). Но обычно её отправляют: иногда спор заканчивается до суда. Измените срок и выберите, как поступил должник.'],
    body: '<div class="cols wide-l"><div><div class="row" style="margin-bottom:12px">' + G.seg('oscript', [['c', 'Ћирилица', 'Ћирилица'], ['l', 'Latinica', 'Latinica']], 'c', 'Pismo dokumenta', 'Письменность документа') + '</div><div class="sheet" id="oSheet"></div></div>' +
      '<div class="stack"><div class="card"><label class="field">' + T('Rok za plaćanje, dana od prijema', 'Срок оплаты, дней со дня получения') + '<input type="number" id="oN" min="1" max="60" step="1" value="8"></label><p class="small mt">' + T('Stranke i zastupnik dolaze iz predmeta. Osnov, iznos, rok i račun za uplatu upisujete vi, a iznos slovima ispisuje program.', 'Стороны и представитель берутся из дела. Основание, сумму, срок и счёт для оплаты вписываете вы, а сумму прописью пишет программа.') + '</p><p class="msg mt" id="oErr" hidden>' + T('Unesite broj dana od 1 do 60.', 'Введите число дней от 1 до 60.') + '</p></div>' +
      '<div class="card stack"><h3>' + T('Šta je dužnik uradio', 'Как поступил должник') + '</h3>' + G.seg('debt', ['silent', 'rate', 'paid'].map(function (k) { return [k, DEBT[k][0], DEBT[k][1]]; }), 'silent', 'Šta je dužnik uradio', 'Как поступил должник') + '<div id="oOut" aria-live="polite"></div></div></div></div>',
    notes: [
      ['Opomenu šaljete vi i čuvate dokaz o prijemu. Pri izradi je možete odmah upisati u delovodnik.', 'Претензию отправляете вы и храните доказательство получения. При создании её можно сразу внести в деловодник.'],
      ['Rad na opomeni ulazi u troškovnik i u račun klijentu.', 'Работа над претензией попадает в расходы по делу и в счёт клиенту.']
    ],
    init: function (el) {
      var cyr = true, n = $('#oN', el);
      function f(s) { return '<span class="filled">' + s + '</span>'; }
      function draw() {
        var v = +n.value, ok = v >= 1 && v <= 60 && v % 1 === 0; $('#oErr', el).hidden = ok; if (!ok) return;
        sheet($('#oSheet', el), '<p>Адвокатска канцеларија Николић<br>' + f('Ана Николић') + ', адвокат</p><p style="text-align:right">' + f('Нови Сад, 17.11.2026.') + '</p><p>' + f('„Пример“ д.о.о. Нови Сад') + '</p><h4>ОПОМЕНА ПРЕД УТУЖЕЊЕ</h4>' +
          '<p>Обраћамо вам се као пуномоћник повериоца ' + f('Марка Петровића') + '.</p><p>По основу: ' + f('уговор о зајму од 15.09.2025. године') + ' дугујете повериоцу износ од ' + f('6.400.000,00') + ' динара (словима: ' + f('шест милиона четиристо хиљада динара') + '). ' + f('Дуг је доспео 13.03.2026. године, па поред главнице дугујете и законску затезну камату од 14.03.2026. године до исплате.') + '</p>' +
          '<p>Позивамо вас да наведени износ платите у року од ' + f(String(v)) + ' дана од пријема ове опомене, на рачун број ' + f('000-0000000000000-00') + '. Ако дуг не буде плаћен у остављеном року, поверилац ће покренути судски поступак ради наплате, у коме ће захтевати и накнаду трошкова поступка.</p>', cyr);
      }
      n.addEventListener('input', draw);
      G.pick($('[data-seg=oscript]', el), function (v) { cyr = v === 'c'; draw(); });
      function out(k) { G.html($('#oOut', el), tagged(DEBT[k][2])); }
      G.pick($('[data-seg=debt]', el), out); draw(); out('silent');
    }
  });

  /* ---------- tužilac: 2 spisi ---------- */
  function loan() {
    return '<div class="stack"><div class="sheet judgment"><span class="stamp-demo">' + T('izmišljen ugovor', 'вымышленный договор') + '</span><div lang="sr-Cyrl"><h4>УГОВОР О ЗАЈМУ</h4>' +
      '<p>Закључен <mark data-m="ugovor">15.09.2025. године у Новом Саду између Марка Петровића, зајмодавца, и „Пример“ д.о.о. Нови Сад, зајмопримца</mark>.</p>' +
      '<p>1. <mark data-m="iznos">Зајмодавац предаје зајмопримцу износ од 6.400.000,00 динара, уплатом на рачун</mark>.</p><p>2. <mark data-m="dospece">Зајмопримац се обавезује да зајам врати најкасније до 13.03.2026. године</mark>.</p></div></div>' +
      '<div class="sheet judgment"><span class="stamp-demo">' + T('izmišljen izvod', 'вымышленная выписка') + '</span><div lang="sr-Cyrl"><p><b>Извод са рачуна, Марко Петровић</b></p><p><mark data-m="uplata">15.09.2025. пренос 6.400.000,00 динара, прималац „Пример“ д.о.о., сврха: зајам по уговору</mark></p></div></div></div>';
  }
  aiSlide({
    k: 'sp', id: 'spisi', step: { p: 2 }, nav: ['Dokazi', 'Материалы'], doc: loan,
    when: ['16.11.2026. Pre opomene proveravate čime dokazujete dug', '16.11.2026. До претензии вы проверяете, чем доказать долг'],
    title: ['Pre opomene i tužbe vidite šta možete da dokažete', 'До претензии и иска видно, что вы можете доказать'],
    lead: ['Tužba mora da sadrži činjenice i dokaze za njih (čl. 192 ZPP). Postavite pitanje o spisima svojim rečima: AI odgovara samo iz dokumenata predmeta, a tvrdnja bez citata se briše.',
      'В иске должны быть факты и доказательства к ним (čl. 192 ZPP). Задайте вопрос по материалам своими словами: AI отвечает только по документам дела, а утверждение без цитаты удаляется.'],
    src: { uplata: ['Izvod, strana 1', 'Выписка, страница 1'], '': ['Ugovor, strana 1', 'Договор, страница 1'] },
    qa: [
      { q: ['Čime dokazujemo da je zajam predat?', 'Чем доказать, что заём передан?'], a: [
        ['Ugovorom o zajmu: 6.400.000,00 dinara, uplatom na račun.', 'Договором займа: 6.400.000,00 динаров, перечислением на счёт.', 'iznos'], ['Izvodom: isti iznos je prenet firmi „Primer“ 15.09.2025.', 'Выпиской: та же сумма переведена фирме «Primer» 15.09.2025.', 'uplata']] },
      { q: ['Od kada je dužnik u docnji?', 'С какого дня должник в просрочке?'], a: [
        ['Zajam je trebalo vratiti najkasnije do 13.03.2026.', 'Вернуть заём нужно было не позднее 13.03.2026.', 'dospece'],
        ['Ugovorena je kamata od 10% godišnje.', 'Договором установлены проценты 10 % годовых.', null, 'U ugovoru takve odredbe nema.', 'В договоре такого условия нет.']] },
      { q: ['Da li je dužnik nešto vratio?', 'Вернул ли должник хоть что-то?'], a: [
        ['Dužnik nije vratio ni deo zajma.', 'Должник не вернул даже части займа.', null, 'Nijedan dokument to ne potvrđuje: izvod u spisima je samo za 15.09.2025.', 'Ни один документ этого не подтверждает: выписка в деле только за 15.09.2025.']],
        end: ['Pre opomene tražite od klijenta izvod do današnjeg dana. Zašto je to važno, videćete kada stigne odgovor tuženog.', 'До претензии попросите у клиента выписку по сегодняшний день. Почему это важно, станет видно, когда придёт ответ ответчика.'] }
    ],
    events: [['15.09.2025.', 'Zaključen ugovor o zajmu', 'Заключён договор займа', 'ugovor'], ['15.09.2025.', 'Prenet novac na račun dužnika', 'Деньги переведены на счёт должника', 'uplata'], ['13.03.2026.', 'Poslednji dan za vraćanje', 'Последний день возврата', 'dospece']]
  });

  /* ---------- tužilac: 4 tužba ---------- */
  draftSlide({
    k: 't', id: 'tuzba', step: { p: 4 }, nav: ['Tužba', 'Иск'],
    when: ['30.11.2026. Predajete tužbu', '30.11.2026. Вы подаёте иск'],
    title: ['Tužba iz šablona, a zahtev pišete vi', 'Иск из шаблона, а требование пишете вы'],
    lead: ['Nepotpunu tužbu koju je podneo advokat sud ne vraća na dopunu, nego je odbacuje (čl. 101 ZPP). Zato šablon ostavlja vidljiva mesta za ono što nedostaje. Prođite četiri koraka.',
      'Если неполный иск подал адвокат, суд не возвращает его на доработку, а отклоняет без рассмотрения (čl. 101 ZPP). Поэтому в шаблоне видно, чего ещё не хватает. Пройдите четыре шага.'],
    notes: [
      ['Tužbu sudu predajete vi, uz punomoćje i isprave na koje se pozivate. Glava je ne šalje; broj suda upisujete kada ga dobijete.', 'Иск в суд подаёте вы, с доверенностью и документами, на которые ссылаетесь. Glava его не отправляет; номер суда вы вносите, когда его получите.'],
      ['Sudsku taksu na tužbu program računa iz vrednosti spora. Videćete je u troškovniku.', 'Судебную пошлину за иск программа считает по цене иска. Вы увидите её в расходах по делу.'],
      ['Tekstovi iz početne biblioteke su uzorci. Kancelarija ih proverava i prilagođava ili koristi svoje.', 'Тексты начальной библиотеки — это образцы. Канцелярия проверяет их и подстраивает под себя или загружает свои.']
    ],
    steps: [['Popuni obrazac', 'Заполнить форму', 'Sud, stranke, predmet i vrednost spora dolaze iz predmeta. Tužbeni zahtev upisujete vi.', 'Суд, стороны, предмет и цена иска берутся из дела. Требование к суду вписываете вы.'], ['Pripremi nacrt AI', 'Подготовить черновик AI', 'Činjenično stanje iz izabranih dokumenata, sa citatima, bez pravne ocene.', 'Обстоятельства дела по выбранным документам, с цитатами, без правовой оценки.'], ['Dopuni činjenice i dokaze', 'Дополнить факты и доказательства', 'To radi advokat. Mesta u uglastim zagradama pokazuju šta nedostaje.', 'Это делает адвокат. Места в квадратных скобках показывают, чего не хватает.'], ['Označi kao provereno', 'Отметить как проверенное', 'To radi advokat posle čitanja', 'Это делает адвокат после чтения']],
    sheet: function (st, f) {
      return '<p>' + f('ВИШИ СУД У НОВОМ САДУ') + '</p><p>Тужилац: ' + f('Марко Петровић, Нови Сад (адреса и ЈМБГ из предмета)') + '<br>пуномоћник: ' + f('Ана Николић, адвокат') + '<br>Тужени: ' + f('„Пример“ д.о.о. Нови Сад (адреса, ПИБ и матични број из предмета)') + '</p><p>Ради: ' + f('враћања зајма') + '<br>Вредност спора: ' + f('6.400.000,00') + ' динара</p><h4>ТУЖБА</h4><p><b>Чињенично стање</b></p>' +
        (st > 1 ? '<div class="ai-block fade"><p>Тужилац је 15.09.2025. године туженом предао зајам од 6.400.000,00 динара [Уговор о зајму, стр. 1] [Извод са рачуна, стр. 1]. Зајам је требало вратити најкасније до 13.03.2026. године [Уговор о зајму, стр. 1].</p></div>' : '<p class="small">Чињенично стање припрема адвокат или AI, по упутству из шаблона и документима предмета.</p>') +
        (st > 2 ? '<p class="fade">' + f('Тужени дуг није вратио ни после опомене од 17.11.2026. године.') + '</p>' : '<p class="gap">[допунити чињенично стање и уз сваку чињеницу навести доказ]</p>') + '<p><b>Докази</b></p>' +
        (st > 2 ? '<p class="fade">' + f('Уговор о зајму, извод са рачуна, опомена са доказом о пријему, саслушање тужиоца.') + '</p>' : '<p class="gap">[навести доказе: исправе, саслушање странака, сведоке, вештачење]</p>') +
        '<p><b>Тужбени захтев</b></p><p>Тужилац предлаже да суд, по спроведеном поступку, донесе пресуду којом ће: ' + f('обавезати туженог да тужиоцу исплати 6.400.000,00 динара са законском затезном каматом од 14.03.2026. године до исплате, у року од 15 дана.') + '</p><p>Тужилац захтева накнаду трошкова поступка, које ће определити до закључења главне расправе.' + (st > 2 ? ' ' + f('Ако се одлучује без расправе, тражи: састав тужбе 37.500,00, таксу на тужбу 85.000,00 и таксу на пресуду 42.500,00 динара.') : '') + '</p><p>Прилози: ' + f('пуномоћје, уговор о зајму, извод са рачуна, опомена са доказом о пријему') + '</p><p>' + f('Нови Сад, 30.11.2026.') + '</p><p style="text-align:right">Тужилац, преко пуномоћника<br>' + f('Ана Николић, адвокат') + '</p>';
    },
    extra: function (st) { return st < 3 ? '' : '<p class="msg ok">' + T('Pre predaje advokat proverava nadležnost, zahtev, dokaze i vrednost spora. Program te provere ne radi umesto njega.', 'Перед подачей адвокат проверяет подсудность, требование, доказательства и цену иска. Программа не делает этого за него.') + '</p>'; }
  });

  /* ---------- tužilac: šta posle tužbe (na slajdu „Rok“) ---------- */
  var ANSWER = {
    y: [
      [1, 'Odgovor otpremite ili ga sačekajte u mejlu kancelarije. Program predlaže predmet po broju suda i upis u delovodnik.', 'Ответ загрузите или дождитесь его в почте канцелярии. Программа предложит дело по номеру суда и запись в деловодник.'],
      [1, 'Pitajte AI šta tuženi osporava. Ovde tvrdi da je 20.02.2026. vratio 2.000.000,00 dinara, a ostatak prebio.', 'Спросите AI, что оспаривает ответчик. Здесь он утверждает, что 20.02.2026 вернул 2.000.000,00 динаров, а остальное погасил зачётом.'],
      [0, 'Proverite to sa klijentom i u izvodu. Ako je uplata tačna, zahtev možete da smanjite (čl. 200 ZPP).', 'Проверьте это с клиентом и по выписке. Если платёж был, требование можно уменьшить (čl. 200 ZPP).'],
      [0, 'Svoj podnesak predajete najkasnije 15 dana pre ročišta. Ide se na <a href="#rociste">pripremno ročište</a>.', 'Свой документ подаёте не позднее чем за 15 дней до заседания. Дальше — <a href="#rociste">подготовительное заседание</a>.']],
    n: [
      [1, 'Rok tuženog upisujete u kalendar da znate kada da proverite sud. Da li je odgovor stigao, program ne zna.', 'Срок ответчика вносите в календарь, чтобы знать, когда проверить суд. Пришёл ли туда ответ, программа не знает.'],
      [0, 'Sud usvaja tužbu presudom zbog propuštanja ako su ispunjeni uslovi, pre svega: tuženi je uredno primio tužbu sa poukom, zahtev proizlazi iz činjenica u tužbi, a one nisu u suprotnosti sa vašim dokazima (čl. 350 ZPP).', 'Суд удовлетворяет иск заочным решением, если выполнены условия, прежде всего: ответчику надлежаще вручён иск с предупреждением о последствиях, требование следует из фактов в иске, а они не противоречат вашим же доказательствам (čl. 350 ZPP).'],
      [0, 'Rasprave nema, zato troškove sa vrstom i iznosom navodite već u tužbi, kao u primeru na prethodnom koraku (čl. 163 ZPP).', 'Разбирательства не будет, поэтому расходы с видом и суммой указывают уже в иске, как в примере на предыдущем шаге (čl. 163 ZPP).'],
      [0, 'Ročišta tada nema, a taksa na presudu je upola manja (Tar. br. 2 ZST). Primer dalje prati spor u kome je tuženi odgovorio.', 'Заседаний тогда нет, а пошлина за решение вдвое меньше (Tar. br. 2 ZST). Дальше пример идёт по спору, в котором ответчик ответил.']]
  };

  function ruD(s) { return s.replace(/\.$/, ''); } /* ruski datum nema tačku na kraju */

  /* ---------- 6 ročišta ---------- */
  var HEAR = {
    p: { d: '2027-03-16', n: ['Pripremno ročište', 'Подготовительное заседание'] },
    g: { d: '2027-05-18', n: ['Glavna rasprava', 'Основное разбирательство'] }
  };
  var COURSE = [
    ['', { d: ['Odgovor na tužbu je predat', 'Ответ на иск подан'], p: ['Stigao je odgovor tuženog', 'Пришёл ответ ответчика'] }, 0, { d: ['Sud ga dostavlja tužiocu i zakazuje pripremno ročište.', 'Суд направляет его истцу и назначает подготовительное заседание.'], p: ['Sud vam ga dostavlja i zakazuje pripremno ročište.', 'Суд направляет его вам и назначает подготовительное заседание.'] }],
    ['p', 'Pripremno ročište', 'Подготовительное заседание', 'Po pravilu, ovo je poslednja prilika da iznesete činjenice i predložite dokaze, a sud određuje vremenski okvir (čl. 308 ZPP).', 'Как правило, это последняя возможность изложить факты и предложить доказательства; суд определяет график процесса (čl. 308 ZPP).'],
    ['g', 'Glavna rasprava', 'Основное разбирательство', 'Isprave, svedoci, veštaci, saslušanje stranaka. Nekad jedno ročište, nekad više.', 'Документы, свидетели, эксперты, допрос сторон. Иногда одно заседание, иногда несколько.'],
    ['', 'Zaključenje rasprave', 'Окончание разбирательства', 'Do tada predajete i zahtev za naknadu troškova. Zatim sud donosi presudu.', 'До этого момента вы подаёте и требование о возмещении расходов. Затем суд выносит решение.']
  ];
  G.slide({
    id: 'rociste', step: 6, nav: ['Ročišta', 'Заседания'],
    when: ['Mart–maj 2027. Ročišta pred sudom', 'Март–май 2027. Заседания в суде'],
    title: ['Od ročišta se rok računa unazad', 'От заседания срок считается назад'],
    lead: ['Podnesci se predaju najkasnije 15 dana pre ročišta (čl. 98 ZPP). Kada poziv suda navodi takav rok, Glava ga predlaže i računa poslednji radni dan. Isprobajte obračun: izaberite ročište ili promenite datum.',
      'Документы подаются не позднее чем за 15 дней до заседания (čl. 98 ZPP). Если такой срок указан в вызове суда, Glava предложит его и посчитает последний рабочий день. Попробуйте расчёт: выберите заседание или измените дату.'],
    body: '<div class="cols"><div class="card stack">' + G.seg('hear', [['p', HEAR.p.n[0], HEAR.p.n[1]], ['g', HEAR.g.n[0], HEAR.g.n[1]]], 'g', 'Ročište', 'Заседание') +
      '<div class="two"><label class="field">' + T('Datum ročišta', 'Дата заседания') + '<input type="date" id="hD" min="2026-01-20" max="2030-12-31"></label><label class="field">' + T('Dana pre ročišta', 'Дней до заседания') + '<input type="number" id="hN" min="1" max="60" step="1" value="15"></label></div><div id="hOut" aria-live="polite"></div></div>' +
      '<div class="card"><ol class="inst" id="hC"></ol></div></div>' +
      '<div class="card mt2"><div class="row"><h3>' + T('Kad se ročište završi', 'Когда заседание прошло') + '</h3>' + G.seg('held', [['y', 'Održano', 'Состоялось'], ['n', 'Odloženo', 'Отложено']], 'y', 'Ishod', 'Исход') + '</div><ul class="can mt" id="hAfter" aria-live="polite"></ul></div>',
    notes: [
      ['Iz poziva suda program predlaže ročište sa datumom, satom i sudnicom. Potvrđujete ga vi.', 'По вызову суда программа предлагает заседание с датой, часом и залом. Подтверждаете его вы.'],
      ['Ako se dva vaša ročišta preklapaju u narednih 14 dana, videćete upozorenje.', 'Если два ваших заседания пересекаются в ближайшие 14 дней, вы увидите предупреждение.'],
      ['Ako poslednji dan nije radni, datum se pomera unazad. Unapred bi ostalo manje dana nego što se traži.', 'Если последний день нерабочий, дата сдвигается назад. При сдвиге вперёд осталось бы меньше дней, чем требуется.']
    ],
    init: function (el) {
      var k = 'g', d = $('#hD', el), n = $('#hN', el);
      function draw() {
        G.html($('#hC', el), COURSE.map(function (x) { return '<li class="' + (x[0] === k ? 'now' : '') + '"><h3>' + (x[1].d ? G.TT(x[1]) : T(x[1], x[2])) + '</h3><p class="small">' + (x[3].d ? G.TT(x[3]) : T(x[3], x[4])) + '</p></li>'; }).join(''));
        var num = +n.value, good = d.value >= '2026-01-20' && d.value <= MAX && num >= 1 && num <= 60 && num % 1 === 0;
        if (!good) { G.html($('#hOut', el), '<p class="msg">' + T('Unesite datum od 20.01.2026. do 31.12.2030. i broj dana od 1 do 60.', 'Введите дату с 20.01.2026 по 31.12.2030 и число дней от 1 до 60.') + '</p>'); return; }
        var x = C.beforeHearing(C.parse(d.value), num), wd = WDL[x.due.getUTCDay()], moved = +x.due !== +x.nominal;
        G.html($('#hOut', el), '<p class="small">' + T('Predati najkasnije', 'Подать не позднее') + '</p><p class="due-big">' + G.dmy(x.due) + '</p><p>' + T(wd[0], wd[1]) + ' <span class="tag warn">' + T('Potrebna provera', 'Требует проверки') + '</span></p>' +
          (moved ? '<p class="msg warn mt">' + T(dana(num) + ' pre ročišta je ' + G.dmy(x.nominal) + ', neradan dan: ', 'За ' + days(num) + ' до заседания — это ' + ruD(G.dmy(x.nominal)) + ', нерабочий день: ') + reasons(x.reasons) + T('. Rok je prethodni radni dan.', '. Срок — предыдущий рабочий день.') + '</p>'
            : '<p class="msg ok mt">' + T('Poslednji dan je radan, datum se ne pomera.', 'Последний день рабочий, дата не сдвигается.') + '</p>'));
      }
      function after(v) {
        var y = '<span class="tag ok">' + T('radi', 'работает') + '</span>', p = '<span class="tag warn">' + T('u planu', 'в планах') + '</span>';
        var it = v === 'y' ? [[y, 'U troškovnik dodajete održano ročište, sa brojem sati', 'В расходы вы добавляете состоявшееся заседание с числом часов'], [y, 'Sledeće ročište upisujete u kalendar', 'Следующее заседание вносите в календарь']]
          : [[y, 'U troškovnik dodajete odloženo ročište; tarifa za njega je niža', 'В расходы вы добавляете отложенное заседание; тариф за него ниже'], [y, 'Upisujete novi datum. Rok pre ročišta se ne pomera sam: ispravljate ga vi ili ga potvrđujete iz novog poziva', 'Вносите новую дату. Срок до заседания сам не сдвигается: его исправляете вы или подтверждаете из нового вызова']];
        it.push([p, 'Ishod, sledeći datum i stavka troškovnika jednim unosom', 'Исход, следующая дата и строка расходов одной записью']);
        G.html($('#hAfter', el), it.map(function (x) { return '<li class="tagged"><span>' + x[0] + '</span><span>' + T(x[1], x[2]) + '</span></li>'; }).join(''));
      }
      G.pick($('[data-seg=hear]', el), function (v) { k = v; d.value = HEAR[v].d; draw(); });
      G.pick($('[data-seg=held]', el), after);
      d.addEventListener('input', draw); n.addEventListener('input', draw);
      d.value = HEAR.g.d; draw(); after('y');
    }
  });

  /* ---------- 7 troškovnik ---------- */
  var ACTS = [
    ['warn', 'warning_letter', 'Opomena pred utuženje', 'Претензия до иска', 'p'],
    ['main', 'main_submission', 'Odgovor na tužbu', 'Ответ на иск', 'd'], ['suit', 'main_submission', 'Tužba', 'Иск', 'p'], ['other', 'other_submission', 'Drugi podnesak', 'Прочий процессуальный документ'],
    ['prep', 'hearing_held', 'Pripremno ročište, 1 sat', 'Подготовительное заседание, 1 час'], ['hearing', 'hearing_held', 'Glavna rasprava, 2 sata', 'Основное разбирательство, 2 часа'], ['adj', 'hearing_adjourned', 'Odloženo ročište', 'Отложенное заседание'],
    ['ofee', 'odgovor_na_tuzbu', 'Sudska taksa na odgovor na tužbu', 'Судебная пошлина за ответ на иск', 'd'], ['tfee', 'tuzba', 'Sudska taksa na tužbu', 'Судебная пошлина за иск', 'p'], ['jfee', 'tuzba', 'Sudska taksa na presudu', 'Судебная пошлина за решение', 'p'],
    ['remedy', 'legal_remedy', 'Žalba ili odgovor na žalbu', 'Жалоба или ответ на жалобу'], ['fee', 'zalba', 'Sudska taksa na žalbu', 'Судебная пошлина за жалобу']
  ];
  var HOURS = { prep: 1, hearing: 2 }, FEES = { ofee: 1, tfee: 1, jfee: 1, fee: 1 }, APPEAL = { remedy: 1, fee: 1 }; /* žalba ide u poseban zahtev; taksa na odgovor nastaje tek posle pravnosnažnosti (čl. 3 ZST) */
  function poena(p) {
    var s = String(p).replace('.', ','), w = p % 1 === 0, a = p % 10, b = p % 100;
    return T(s + (w && a === 1 && b !== 11 ? ' poen' : ' poena') + ' × 50 RSD', s + (!w || a > 1 && a < 5 && (b < 12 || b > 14) ? ' балла' : a === 1 && b !== 11 ? ' балл' : ' баллов') + ' × 50 RSD');
  }
  S.lines = function () {
    return ACTS.filter(function (a) { return S.on[a[0]] && (!a[4] || a[4] === G.side()); }).map(function (a) {
      if (FEES[a[0]]) { var t = C.courtFee(S.value, a[1]); return { k: a[0], sr: a[2], ru: a[3], tariff: t, client: t, fee: true }; }
      var x = C.action(a[1], S.value, HOURS[a[0]] || 0);
      return { k: a[0], sr: a[2], ru: a[3], points: x.points, tariff: x.amount, client: S.deal ? Math.round(x.amount * 80) / 100 : x.amount };
    });
  };
  S.total = function (key) {
    var fee = 0, out = 0; S.lines().forEach(function (l) { if (l.fee) out += l[key]; else fee += l[key]; });
    var pdv = S.pdv ? Math.round(fee * 20) / 100 : 0; return { fee: fee, out: out, pdv: pdv, all: fee + out + pdv };
  };
  /* zahtev prema protivnoj strani za prvostepeni postupak */
  S.claim = function () {
    var fee = 0, out = 0; S.lines().forEach(function (l) { if (APPEAL[l.k] || l.k === 'ofee' || l.k === 'warn') return; if (l.fee) out += l.tariff; else fee += l.tariff; });
    return fee + out + (S.pdv ? Math.round(fee * 20) / 100 : 0);
  };
  G.slide({
    id: 'troskovnik', step: 7, nav: ['Troškovnik', 'Расходы'],
    when: ['Do kraja glavne rasprave. Predajete zahtev za troškove', 'До конца разбирательства. Вы подаёте требование о расходах'],
    title: ['Zahtev za troškove predajete pre presude', 'Требование о расходах подаётся до решения суда'],
    lead: ['Sud o troškovima odlučuje samo na zahtev, a on mora da stigne pre kraja raspravljanja (čl. 163 ZPP). Zato troškovnik nastaje uporedo s radom: izaberite radnje i vrednost spora, a poene, iznos po tarifi i taksu računa program.',
      'Суд решает о расходах только по требованию, и подать его нужно до конца разбирательства (čl. 163 ZPP). Поэтому troškovnik, перечень расходов по делу, растёт по ходу работы: выберите действия и цену иска, а баллы, сумму по тарифу и пошлину посчитает программа.'],
    body: '<div class="cols wide-r"><div class="card stack"><label class="field">' + T('Vrednost spora', 'Цена иска') + '<span class="big-money" id="tV" style="display:block;color:var(--text)"></span><input type="range" id="tR" min="0" max="100" step="1"></label><p class="small">' + T('U predmetu iz primera spor je o 6.400.000,00 RSD. Klizač menja samo obračun.', 'В деле из примера спор о 6.400.000,00 RSD. Ползунок меняет только расчёт.') + '</p>' +
      '<label class="row" style="flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" id="tDeal" checked><span>' + T('Primer: sa klijentom su dogovoreni iznosi 20% ispod tarife', 'Пример: с клиентом согласованы суммы на 20 % ниже тарифа') + '</span></label><label class="row" style="flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" id="tPdv"><span>' + T('Kancelarija je obveznik PDV-a', 'Канцелярия — плательщик PDV (НДС)') + '</span></label><div class="stack" id="tS" aria-live="polite" style="border-top:1px solid var(--line);padding-top:14px"></div></div>' +
      '<div class="card"><div class="lines" id="tL"></div></div></div>',
    notes: [
      ['Podaci tarife i taksi nose oznaku „Potrebna provera“ dok ih advokat ne potvrdi.', 'Данные тарифа и пошлин помечены «Требует проверки», пока их не подтвердит адвокат.'],
      ['Zahtev za naknadu troškova pravi se jednim dugmetom. Ako posle toga promenite troškovnik, program upozorava da je zahtev zastareo.', 'Требование о возмещении расходов создаётся одной кнопкой. Если потом изменить troškovnik, программа предупреждает, что требование устарело.'],
      ['Računaju se i odsustvovanje iz kancelarije, putni troškovi, rad noću i praznikom i više stranaka.', 'Считаются и отсутствие в канцелярии, поездки, работа ночью и в праздник, несколько сторон.']
    ],
    init: function (el) {
      var VALS = []; [[100000, 1000000, 50000], [1000000, 5000000, 200000], [5000000, 20000000, 500000], [20000000, 50000000, 1500000]].forEach(function (x) { for (var v = x[0]; v < x[1]; v += x[2]) VALS.push(v); }); VALS.push(50000000);
      if (VALS.indexOf(6400000) < 0) { VALS.push(6400000); VALS.sort(function (a, b) { return a - b; }); }
      var r = $('#tR', el); r.max = VALS.length - 1; r.value = VALS.indexOf(S.value);
      function draw() {
        $('#tV', el).textContent = G.money(S.value) + ' RSD'; r.setAttribute('aria-valuetext', G.money(S.value) + ' RSD');
        ACTS.forEach(function (a) {
          var l = FEES[a[0]] ? { t: C.courtFee(S.value, a[1]) } : (function (x) { return { t: x.amount, p: x.points }; })(C.action(a[1], S.value, HOURS[a[0]] || 0));
          G.html($('[data-a=' + a[0] + '] small', el), a[0] === 'ofee' ? T('obaveza nastaje tek kad stigne pravnosnažna odluka, srazmerno uspehu u sporu', 'обязанность возникает, только когда вручено вступившее в силу решение, соразмерно исходу спора') : a[0] === 'warn' ? poena(l.p) + '<br>' + T('ide klijentu; nije uračunato u zahtev, jer sud ceni da li je trošak bio potreban (čl. 154 ZPP)', 'оплачивает клиент; в требование не включено: суд оценивает, был ли расход необходим (čl. 154 ZPP)') : a[0] === 'jfee' ? T('plaća je tužilac, po istoj skali kao na tužbu (čl. 2 i Tar. br. 2 ZST); program je još ne računa, upisujete je kao izdatak', 'платит истец, по той же шкале, что за иск (čl. 2 и Tar. br. 2 ZST); программа её пока не считает, вы вносите её как расход') : a[0] === 'tfee' ? T('plaća se sudu, bez PDV-a; obaveza nastaje kada se zaključi pripremno ili prvo ročište za glavnu raspravu, a kod presude zbog propuštanja kada je tužilac primi (čl. 3 ZST)', 'уплачивается суду, без PDV; обязанность возникает, когда завершено подготовительное или первое основное заседание, а при заочном решении — когда его получил истец (čl. 3 ZST)') : a[0] === 'fee' ? T('plaća se sudu, bez PDV-a', 'уплачивается суду, без PDV') : poena(l.p));
          if (APPEAL[a[0]]) G.html($('[data-a=' + a[0] + '] em', el), S.on[a[0]] ? '' : T('dodaje se kad na slajdu „Presuda“ izaberete žalbu', 'добавится, когда на слайде «Решение» вы выберете жалобу'));
          $('[data-a=' + a[0] + '] b', el).textContent = G.money(l.t);
        });
        var c = S.total('client'), t = S.claim();
        G.html($('#tS', el), '<div><p class="small">' + T('Klijentu, po dogovoru', 'Клиенту, по договорённости') + '</p><p class="big-money">' + G.money(c.all) + '</p></div><div><p class="small">' + T('Zahtev prema protivnoj strani, po tarifi', 'Требование к противной стороне, по тарифу') + '</p><p class="big-money">' + G.money(t) + '</p>' + (S.on.remedy || S.on.fee ? '<p class="small">' + T('Troškovi žalbe traže se posebno, uz žalbu ili odgovor na nju.', 'Расходы на жалобу требуют отдельно, вместе с жалобой или ответом на неё.') + '</p>' : '') + '</div>' +
          '<div class="msg">' + (S.deal ? T('Dogovoreni iznos upisujete po stavkama, uz razlog. Od protivne strane tražite pun iznos po tarifi.', 'Согласованную сумму вносят по строкам, с причиной. С противной стороны вы требуете полную сумму по тарифу.') : T('Bez posebnog dogovora oba iznosa su po tarifi.', 'Без особой договорённости обе суммы считаются по тарифу.')) + '</div>');
      }
      G.html($('#tL', el), ACTS.map(function (a) { return '<label data-a="' + a[0] + '"' + (a[4] ? ' class="b-' + a[4] + '"' : '') + '><input type="checkbox" ' + (S.on[a[0]] ? 'checked ' : '') + (APPEAL[a[0]] ? 'disabled' : '') + '><span>' + T(a[2], a[3]) + '<small></small>' + (APPEAL[a[0]] ? '<em></em>' : '') + '</span><b></b></label>'; }).join(''));
      S.onActs.push(function () { ACTS.forEach(function (a) { $('[data-a=' + a[0] + '] input', el).checked = !!S.on[a[0]]; }); draw(); });
      $('#tL', el).addEventListener('change', function (e) { S.on[e.target.closest('[data-a]').getAttribute('data-a')] = e.target.checked ? 1 : 0; draw(); run(S.onMoney); });
      r.addEventListener('input', function () { S.value = VALS[+r.value]; draw(); run(S.onMoney); });
      $('#tDeal', el).addEventListener('change', function () { S.deal = this.checked; draw(); run(S.onMoney); });
      $('#tPdv', el).addEventListener('change', function () { S.pdv = this.checked; draw(); run(S.onMoney); });
      draw();
    }
  });

  /* ---------- 8 presuda ---------- */
  var COURTS = [['Viši sud u Novom Sadu', 'P 218/2026'], ['Apelacioni sud u Novom Sadu', 'Gž 77/2027'], ['Vrhovni sud', 'Rev 912/2028']];
  var RECEIVED = '2027-06-14', APPEAL_IN = '2027-07-05';
  function due(rule, date) { return G.dmy(C.deadline(rule, C.parse(date), 'direct').due); }
  /* [kada, šta se dešava, objašnjenje, šta radi Glava], svuda sr i ru */
  function course(granted, appeal) {
    var p = G.side() === 'p', win = granted === p, zalba = due('zpp_zalba_presuda', RECEIVED), out = [
      [['14.06.2027.', '14.06.2027'], ['Presuda je dostavljena', 'Решение вручено'], [(granted ? 'Zahtev je usvojen: sud nije prihvatio tvrdnju o uplati i prebijanju. ' : 'Zahtev je odbijen. ') + (!win ? 'Vaš klijent odlučuje da li se žali.' : p ? 'Sada tuženi može da se žali.' : 'Sada tužilac može da se žali.'),
          (granted ? 'Иск удовлетворён: суд не принял довод о платеже и зачёте. ' : 'В иске отказано. ') + (!win ? 'Ваш клиент решает, обжаловать ли решение.' : p ? 'Теперь обжаловать решение может ответчик.' : 'Теперь обжаловать решение может истец.')],
        ['Pročita akt i izračuna rok za žalbu od dana dostave: ' + zalba + ' Kod kraćih rokova vrstu spora birate vi.', 'Прочитает акт и посчитает срок жалобы со дня вручения: ' + zalba + ' При более коротких сроках вид спора выбираете вы.']]
    ];
    if (!appeal) {
      out.push([['Istekao rok', 'Срок истёк'], ['Žalbe nema, presuda je pravnosnažna', 'Жалобы нет, решение вступило в силу'], ['Rok teče svakoj strani od dana kada je ona primila presudu. Potvrdu daje sud.', 'Срок идёт для каждой стороны со дня, когда решение получила она. Подтверждение даёт суд.'], ['Podseća na vaš rok. Da li se druga strana žalila, program ne zna: to proverava i upisuje kancelarija.', 'Напоминает о вашем сроке. Подала ли жалобу другая сторона, программа не знает: это проверяет и записывает канцелярия.']]);
      if (p) out.push(win ? [['15 dana', '15 дней'], ['Tuženi plaća dug, kamatu i troškove', 'Ответчик платит долг, проценты и расходы'], ['Rok teče od kada je tuženi primio presudu. Ako ne plati, posle pravnosnažnosti tražite izvršenje (čl. 41 i 43 ZIO).', 'Срок идёт со дня, когда решение получил ответчик. Если он не заплатит, после вступления решения в силу вы требуете исполнения (čl. 41 и 43 ZIO).'], ['Čuva zadatak sa datumom. Izvršenje je nov predmet, a predlog pišete sami: početni šablon je za verodostojnu ispravu, ne za presudu. Obračun kamate je u planu.', 'Хранит задачу с датой. Исполнение — это новое дело, а заявление вы пишете сами: начальный шаблон рассчитан на достоверный документ (verodostojna isprava), а не на решение суда. Расчёт процентов в планах.']]
        : [['15 dana', '15 дней'], ['Klijent plaća troškove tuženog', 'Клиент платит расходы ответчика'], ['U visini koju je sud dosudio. Rok teče od dostave presude.', 'В размере, который присудил суд. Срок идёт со дня вручения решения.'], ['Čuva zadatak sa datumom za klijenta.', 'Хранит задачу с датой для клиента.']]);
      else out.push(win ? [['15 dana', '15 дней'], ['Tužilac plaća dosuđene troškove', 'Истец платит присуждённые расходы'], ['Rok teče od kada je tužilac primio presudu. Ako ne plati, posle pravnosnažnosti možete da tražite izvršenje.', 'Срок идёт со дня, когда решение получил истец. Если он не заплатит, после вступления решения в силу можно требовать исполнения.'], ['Čuva zadatak sa datumom. Izvršenje je nov predmet; veza između ta dva predmeta je u planu.', 'Хранит задачу с датой. Исполнение — это новое дело; связь между этими двумя делами в планах.']]
        : [['15 dana', '15 дней'], ['Klijent plaća dug, kamatu i troškove', 'Клиент платит долг, проценты и расходы'], ['Rok teče od dostave presude. Ako ne plati, tužilac posle pravnosnažnosti može da traži izvršenje.', 'Срок идёт со дня вручения решения. Если клиент не заплатит, после вступления решения в силу истец может требовать исполнения.'], ['Čuva zadatak sa datumom za klijenta. Obračun kamate je u planu.', 'Хранит задачу с датой для клиента. Расчёт процентов в планах.']]);
      out.push([['Kraj', 'Конец'], ['Račun i zatvaranje predmeta', 'Счёт и закрытие дела'], ['Posla pred sudom više nema.', 'Работы в суде больше нет.']]);
      return out;
    }
    out.push(win ? [['05.07.2027.', '05.07.2027'], p ? ['Stiže žalba tuženog', 'Приходит жалоба ответчика'] : ['Stiže žalba tužioca', 'Приходит жалоба истца'], ['Na nju možete da odgovorite u roku od 15 dana od dostave (čl. 380 ZPP).', 'На неё можно ответить в течение 15 дней со дня вручения (čl. 380 ZPP).'], ['Računa rok za odgovor na žalbu: ' + due('zpp_odgovor_na_zalbu', APPEAL_IN) + ' Odgovor je dodat u troškovnik; taksu na njega program još ne računa.', 'Считает срок ответа на жалобу: ' + due('zpp_odgovor_na_zalbu', APPEAL_IN) + ' Ответ добавлен в расходы; пошлину за него программа пока не считает.']]
      : [['Do ' + zalba, 'До ' + ruD(zalba)], ['Podnosite žalbu', 'Вы подаёте жалобу'], ['Žalba podneta na vreme sprečava da pobijani deo presude postane pravnosnažan (čl. 367 ZPP).', 'Жалоба, поданная вовремя, не даёт обжалуемой части решения вступить в силу (čl. 367 ZPP).'], ['Ima šablon žalbe. Žalba i taksa su dodate u troškovnik.', 'Есть шаблон жалобы. Жалоба и пошлина добавлены в расходы.']]);
    out.push([['Zatim', 'Затем'], ['Predmet je pred Apelacionim sudom', 'Дело в Апелляционном суде'], ['Dobija novi broj, a spisi idu višem sudu.', 'Оно получает новый номер, а материалы уходят в вышестоящий суд.'], ['Ima dugme „Nova instanca“: stari sud i broj ostaju u istoriji i u pretrazi. Probajte ispod.', 'Есть кнопка «Новая инстанция»: прежний суд и номер остаются в истории и в поиске. Попробуйте ниже.']]);
    out.push([['Odluka', 'Решение'], ['Potvrđeno ili preinačeno: pravnosnažno je', 'Оставлено в силе или изменено: решение вступило в силу'], ['Ako je presuda ukinuta, predmet se po pravilu vraća na ponovno suđenje. Revizija se podnosi u roku od 30 dana, samo kada je zakon dozvoljava.', 'Если решение отменено, дело, как правило, возвращается на новое рассмотрение. Ревизия подаётся в течение 30 дней и только тогда, когда её допускает закон.'], ['Beleži zašto je predmet prešao u drugi sud: žalba, revizija ili ponovno suđenje.', 'Записывает, почему дело перешло в другой суд: жалоба, ревизия или новое рассмотрение.']]);
    out.push([['Kraj', 'Конец'], ['Isplata, račun i zatvaranje', 'Выплата, счёт и закрытие'], ['Kada je odluka pravnosnažna i dosuđeno izmireno.', 'Когда решение вступило в силу, а присуждённое выплачено.']]);
    return out;
  }
  G.slide({
    id: 'presuda', step: 8, nav: ['Presuda', 'Решение'],
    when: ['Jun 2027. Presuda je stigla', 'Июнь 2027. Пришло решение суда'],
    title: ['Presuda: predmet se zatvara ili ide dalje', 'Решение суда: дело закрывается или идёт дальше'],
    lead: ['Bez žalbe presuda postaje pravnosnažna: ostaje da se izmiri dosuđeno i predmet se zatvara. Ako se neko žali, predmet ide pred viši sud. Izaberite ishod.',
      'Без жалобы решение вступает в силу: остаётся выплатить присуждённое, и дело закрывается. Если кто-то подаёт жалобу, дело идёт в вышестоящий суд. Выберите исход.'],
    body: '<div class="cols wide-r"><div class="stack"><div class="card stack"><div><p class="small" style="margin-bottom:6px">' + T('Šta je sud odlučio', 'Что решил суд') + '</p>' + G.seg('win', [['y', 'Zahtev odbijen', 'В иске отказано'], ['n', 'Zahtev usvojen', 'Иск удовлетворён']], 'y', 'Odluka suda', 'Решение суда') + '</div><div><p class="small" style="margin-bottom:6px">' + T('Da li se žali strana koja je izgubila', 'Подаёт ли жалобу проигравшая сторона') + '</p>' + G.seg('app', [['n', 'Nema žalbe', 'Жалобы нет'], ['y', 'Ima žalbe', 'Жалоба есть']], 'n', 'Žalba', 'Жалоба') + '</div></div><div class="sheet judgment" id="jS"></div></div>' +
      '<div class="card"><ol class="inst course" id="jC" aria-live="polite"></ol></div></div><div id="jI" class="mt2" hidden></div>',
    notes: [
      ['Pravnosnažnost potvrđuje sud. Program je ne utvrđuje i ne zatvara predmet sam.', 'Вступление в силу подтверждает суд. Программа его не определяет и сама дело не закрывает.'],
      ['Sve do pravnosnažnosti stranke mogu da zaključe sudsko poravnanje i tako završe spor.', 'До вступления решения в силу стороны могут заключить мировое соглашение в суде и закончить спор.'],
      ['U sporu male vrednosti i u meničnom ili čekovnom sporu rok za žalbu je 8 dana. Kada je moguć i kraći rok, program traži da izaberete.', 'В споре малой стоимости и в вексельном или чековом споре срок жалобы — 8 дней. Когда возможен и более короткий срок, программа просит выбрать.']
    ],
    init: function (el) {
      function low(t) { return t.charAt(0).toLowerCase() + t.slice(1); }
      var granted = false, app = false, st = 0, q = '218/2026';
      function won() { return granted === (G.side() === 'p'); }
      function draw() {
        var win = won(), c = S.claim(), mine = '<p>' + (!granted ? 'Одбија се као неоснован тужбени захтев којим је тужилац тражио да суд обавеже туженог да му исплати 6.400.000,00 динара са законском затезном каматом.' : 'Усваја се тужбени захтев, па се обавезује тужени да тужиоцу у року од 15 дана исплати 6.400.000,00 динара са законском затезном каматом од 14.03.2026. године до исплате.') + '</p>';
        if (!win || c) mine += '<p>Обавезује се ' + (granted ? 'тужени да тужиоцу' : 'тужилац да туженом') + ' накнади трошкове поступка' + (win ? ' од ' + G.money(c) + ' динара' : '') + ' у року од 15 дана.</p>';
        G.html($('#jS', el), '<span class="stamp-demo">' + T('izmišljen akt', 'вымышленный акт') + '</span><div lang="sr-Cyrl"><p>ВИШИ СУД У НОВОМ САДУ<br>П 218/2026<br>26.05.2027. године</p><h4>ПРЕСУДА</h4>' + mine + '<p>Против ове пресуде дозвољена је жалба у року од 15 дана од дана достављања.</p></div>' + (win && c ? '<p class="small" style="font-family:var(--ui)">' + T('Iznos troškova je iz vašeg zahteva sa slajda „Troškovnik“. Sud može da dosudi i manje.', 'Сумма расходов взята из вашего требования на слайде «Расходы». Суд может присудить и меньше.') + '</p>' : ''));
        G.html($('#jC', el), course(granted, app).map(function (x, i, a) {
          return '<li class="fade' + (i === a.length - 1 ? ' now' : '') + '"><p class="tm">' + T(x[0][0], x[0][1]) + '</p><h3>' + T(x[1][0], x[1][1]) + '</h3><p>' + T(x[2][0], x[2][1]) + '</p>' + (x[3] ? '<p class="does"><b>Glava:</b> ' + T(low(x[3][0]), low(x[3][1])) + '</p>' : '') + '</li>';
        }).join(''));
        $('#jI', el).hidden = !app; if (app) inst();
      }
      function change() { /* račun se vraća u nacrt samo ako se stavke zaista menjaju */
        var r = app ? 1 : 0, f = app && !won() ? 1 : 0, same = r === (S.on.remedy || 0) && f === (S.on.fee || 0);
        S.on.remedy = r; S.on.fee = f; if (same) draw(); else { run(S.onActs); run(S.onMoney); }
      }
      function inst() {
        var find = [0, 1, 2].filter(function (i) { return i <= st; });
        G.html($('#jI', el), '<h3>' + T('Novi sud, novi broj, isti predmet', 'Новый суд, новый номер, то же дело') + '</h3><div class="cols mt"><div class="card"><ol class="inst">' + find.map(function (i) {
          return '<li class="' + (i === st ? 'now' : '') + '"><h3>' + COURTS[i][0] + '</h3><p><span class="case-no">' + COURTS[i][1] + '</span> <span class="tag ' + (i === st ? '' : 'ok') + '">' + (i === st ? T('sada', 'сейчас') : T('ostaje u istoriji', 'остаётся в истории')) + '</span></p></li>';
        }).join('') + '</ol><div class="row mt2"><button type="button" class="btn main" id="iNext" ' + (st === 2 ? 'disabled' : '') + '>' + T('Nova instanca', 'Новая инстанция') + '</button><button type="button" class="btn" id="iBack" ' + (st ? '' : 'disabled') + '>' + T('Poništi', 'Отменить') + '</button></div></div>' +
          '<div class="stack"><label class="field">' + T('Pretraga po bilo kom broju', 'Поиск по любому из номеров') + '<input type="search" id="iQ" value="' + G.esc(q) + '" autocomplete="off"></label><div id="iOut" aria-live="polite"></div><p class="small">' + T('Kada akt sa starim brojem stigne u Prijemnu poštu, program i dalje prepoznaje predmet.', 'Если во «Входящие» придёт акт со старым номером, программа всё равно узнает дело.') + '</p></div></div>');
        function look() {
          q = $('#iQ', el).value; var key = lat(q).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g, '');
          if (!key) { G.html($('#iOut', el), '<p class="msg">' + T('Upišite broj ili njegov deo.', 'Введите номер или его часть.') + '</p>'); return; }
          var hit = find.filter(function (i) { return COURTS[i][1].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g, '').indexOf(key) >= 0; });
          G.html($('#iOut', el), hit.length ? '<div class="card"><h3>12/2026, Petrović</h3><p><span class="case-no">' + COURTS[st][1] + '</span></p>' + (hit[hit.length - 1] < st ? '<p class="small">' + T('raniji broj', 'прежний номер') + ' (' + COURTS[hit[0]][0] + '): ' + COURTS[hit[0]][1] + '</p>' : '') + '</div>' : '<p class="msg">' + T('Nema predmeta sa tim brojem.', 'Дела с таким номером нет.') + '</p>');
        }
        $('#iNext', el).addEventListener('click', function () { st++; inst(); $(st === 2 ? '#iBack' : '#iNext', el).focus(); });
        $('#iBack', el).addEventListener('click', function () { st--; inst(); $(st ? '#iBack' : '#iNext', el).focus(); });
        $('#iQ', el).addEventListener('input', look); look();
      }
      G.pick($('[data-seg=win]', el), function (v) { if (granted === (v === 'n')) return; granted = v === 'n'; change(); });
      /* na početku je ishod povoljan za klijenta */
      G.onSide(function (s) { granted = s === 'p'; $$('[data-seg=win] button', el).forEach(function (b) { b.setAttribute('aria-pressed', String((b.getAttribute('data-v') === 'n') === granted)); }); S.on.fee = 0; change(); run(S.onActs); run(S.onMoney); });
      G.pick($('[data-seg=app]', el), function (v) { if (app === (v === 'y')) return; app = v === 'y'; st = app ? 1 : 0; change(); });
      S.onMoney.push(draw); draw();
    }
  });

  /* ---------- 9 račun ---------- */
  G.slide({
    id: 'racun', step: 9, nav: ['Račun', 'Счёт'],
    when: ['Posle presude, a može i ranije', 'После решения суда, а можно и раньше'],
    title: ['Račun nastaje iz onoga što je već upisano', 'Счёт собирается из того, что уже записано'],
    lead: ['Stavke su došle iz troškovnika. Ne morate da čekate kraj spora: račun ili avans može i posle svake faze. Izdajte račun, unesite uplatu i pogledajte šta ostaje da se naplati.',
      'Строки пришли из расходов по делу. Конца спора ждать не обязательно: счёт или аванс можно выставить и после каждого этапа. Выпустите счёт, внесите оплату и посмотрите, сколько осталось получить.'],
    body: '<div class="cols wide-l"><div class="sheet inv" id="rInv"></div><div class="stack"><div class="card stack" id="rCtl"></div>' +
      '<div class="card"><label class="field">' + T('Vreme upisujete kako vam je zgodno', 'Время вводите так, как удобно') + '<input type="text" id="rTime" value="1:12" autocomplete="off" maxlength="12"></label><div class="row mt" id="rTx">' + ['1:12', '1.5', '90m', '2h'].map(function (x) { return '<button type="button" class="chip">' + x + '</button>'; }).join('') + '</div><p class="mt" id="rTo" aria-live="polite"></p></div></div></div>',
    notes: [
      ['QR kod za plaćanje (NBS IPS) pravi se u programu, na iznos koji je ostao u trenutku izrade PDF-a. Kod na slajdu je samo primer.', 'QR-код для оплаты (NBS IPS) создаётся в программе на остаток в момент создания PDF. Код на слайде — только пример.'],
      ['Tu su i predračun, avans, mesečni paušal, podsetnici za neplaćene račune i pregled dugovanja po danima kašnjenja.', 'Есть и предварительный счёт, аванс, ежемесячный паушал, напоминания о неоплаченных счетах и обзор долгов по дням просрочки.'],
      ['Izdat račun se ne menja i ne briše. Greška se ispravlja stornom sa obrazloženjem.', 'Выпущенный счёт не меняется и не удаляется. Ошибка исправляется сторно с объяснением.']
    ],
    init: function (el) {
      var st = 'draft', paid = 0;
      S.bill = function () { return { st: st, rest: Math.max(S.total('client').all - paid, 0) }; };
      function draw() {
        run(S.onBill); var L = S.lines(), t = S.total('client'), rest = Math.max(t.all - paid, 0);
        G.html($('#rInv', el), '<div class="inv-head"><div><h4>' + (st === 'draft' ? T('Nacrt računa', 'Черновик счёта') : T('Račun 31/2027', 'Счёт (račun) 31/2027')) + '</h4><p>Advokatska kancelarija Nikolić<br>' + T('Klijent: ', 'Клиент: ') + G.B('„Primer“ d.o.o.', 'Marko Petrović') + '<br>' + T('Predmet: ', 'Дело: ') + '12/2026</p></div>' + (st === 'issued' && rest > 0 ? '<figure class="fade"><img src="img/qr-demo.svg" alt=""><figcaption class="small">' + T('primer QR koda', 'пример QR-кода') + '</figcaption></figure>' : '') + '</div>' +
          (st === 'storno' ? '<p class="msg bad" style="margin-bottom:12px;font-family:var(--ui)">' + T('Storniran. Rad je ponovo slobodan za novi račun.', 'Сторнирован. Работа снова свободна для нового счёта.') + '</p>' : '') +
          '<table><thead><tr><th>' + T('Stavka', 'Позиция') + '</th><th>RSD</th></tr></thead><tbody>' + (L.length ? L.map(function (l) { return '<tr><td>' + T(l.sr, l.ru) + '</td><td>' + G.money(l.client) + '</td></tr>'; }).join('') : '<tr><td colspan="2">' + T('Izaberite radnje na slajdu „Troškovnik“.', 'Выберите действия на слайде «Расходы».') + '</td></tr>') + '</tbody><tfoot>' + (S.pdv ? '<tr><td>PDV 20%</td><td>' + G.money(t.pdv) + '</td></tr>' : '') + '<tr><td>' + T('Ukupno', 'Итого') + '</td><td>' + G.money(t.all) + '</td></tr></tfoot></table>');
        var warn = S.pdv && G.side() === 'd' ? '<p class="msg warn">' + T('Obveznik PDV-a izdaje račun firmi: zakon traži e-fakturu u SEF-u. Glava je još ne šalje i na to upozorava.', 'Плательщик PDV выставляет счёт фирме: закон требует электронный счёт в SEF. Glava его пока не отправляет и предупреждает об этом.') + '</p>' : '';
        G.html($('#rCtl', el), st === 'draft' ? warn + '<button type="button" class="btn main" data-do="issue" ' + (L.length ? '' : 'disabled') + '>' + T('Izdaj račun', 'Выпустить счёт') + '</button><p class="small">' + T('Dobija broj, PDF i kod za plaćanje.', 'Он получит номер, PDF и код для оплаты.') + '</p>'
          : st === 'storno' ? '<button type="button" class="btn" data-do="new">' + T('Novi nacrt', 'Новый черновик') + '</button>'
          : '<div><p class="small">' + (rest > 0 ? T('Ostalo da se naplati', 'Осталось получить') : T('Plaćeno u celosti', 'Оплачено полностью')) + '</p><p class="big-money">' + G.money(rest) + '</p></div><div class="payline"><i style="width:' + (t.all ? Math.min(paid / t.all, 1) * 100 : 0) + '%"></i></div><div class="row"><button type="button" class="btn main" data-do="half" ' + (rest > 0 ? '' : 'disabled') + '>' + T('Unesi polovinu', 'Внести половину') + '</button><button type="button" class="btn" data-do="all" ' + (rest > 0 ? '' : 'disabled') + '>' + T('Unesi ostatak', 'Внести остаток') + '</button></div>' + (paid ? '<button type="button" class="btn" data-do="unpay">' + T('Obriši uplate', 'Удалить оплаты') + '</button><p class="small">' + T('Plaćen račun se ne stornira dok uplata stoji.', 'Оплаченный счёт не сторнируется, пока записана оплата.') + '</p>' : '<button type="button" class="btn" data-do="storno">' + T('Storniraj', 'Сторнировать') + '</button>'));
      }
      $('#rCtl', el).addEventListener('click', function (e) {
        var b = e.target.closest('[data-do]'); if (!b) return; var d = b.getAttribute('data-do'), all = S.total('client').all;
        if (d === 'issue') st = 'issued'; if (d === 'storno') st = 'storno'; if (d === 'new') st = 'draft'; if (d === 'unpay') paid = 0;
        if (d === 'half') paid = Math.min(all, Math.round((paid + all / 2) * 100) / 100); if (d === 'all') paid = all;
        draw(); var n = $('#rCtl button:not(:disabled)', el); if (n) n.focus({ preventScroll: true });
      });
      function time() {
        var s = $('#rTime', el).value.trim().toLowerCase().replace(',', '.'), m, min = null;
        if ((m = /^(\d{1,2}):([0-5]\d)$/.exec(s))) min = +m[1] * 60 + +m[2]; else if ((m = /^(\d{1,3})\s*m(in)?$/.exec(s))) min = +m[1]; else if ((m = /^(\d{1,2}(?:\.\d{1,2})?)\s*h?$/.exec(s))) min = Math.round(+m[1] * 60);
        G.html($('#rTo', el), min === null || min > 1440 || !min ? T('Napišite, na primer, 1:12 ili 90m.', 'Напишите, например, 1:12 или 90m.') : T('<b>' + Math.floor(min / 60) + ' h ' + min % 60 + ' min</b> ulazi u nefakturisan rad', '<b>' + Math.floor(min / 60) + ' ч ' + min % 60 + ' мин</b> попадёт в невыставленную работу'));
      }
      $('#rTime', el).addEventListener('input', time);
      $('#rTx', el).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { $('#rTime', el).value = b.textContent; time(); } });
      S.onMoney.push(function () { st = 'draft'; paid = 0; draw(); }); draw(); time();
    }
  });

  /* ---------- 10 zatvaranje ---------- */
  G.slide({
    id: 'kraj', step: 10, nav: ['Zatvaranje', 'Закрытие'],
    when: ['Kada je odluka pravnosnažna i dosuđeno izmireno', 'Когда решение вступило в силу, а присуждённое выплачено'],
    title: ['Predmet se zatvara tek kad vidite šta je ostalo', 'Дело закрывается, когда видно, что осталось'],
    lead: ['Da li je spor zaista gotov, procenjuje advokat. Program pre zatvaranja pokazuje svaki otvoren rok, sastanak, neplaćen račun i rad koji nije fakturisan.',
      'Закончен ли спор на самом деле, оценивает адвокат. Перед закрытием программа показывает каждый открытый срок, встречу, неоплаченный счёт и невыставленную работу.'],
    body: '<div class="cols"><div class="card stack"><h3>' + T('Proverava advokat', 'Проверяет адвокат') + '</h3><ul class="can">' + [
        ['Da li je odluka pravnosnažna', 'Вступило ли решение в силу'], ['Da li je dosuđeno plaćeno ili treba pokrenuti izvršenje', 'Выплачено ли присуждённое или нужно начинать исполнительное производство']
      ].map(function (o) { return '<li><span class="n">' + G.icon('<path d="M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v5M12 16v.5"/>') + '</span><span>' + T(o[0], o[1]) + '</span></li>'; }).join('') + '</ul><h3>' + T('Pokazuje program', 'Показывает программа') + '</h3><ul class="can" id="kList"></ul><label class="row" style="flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" id="kOk"><span>' + T('Znam šta je ostalo i svejedno zatvaram predmet', 'Знаю, что осталось, и всё равно закрываю дело') + '</span></label><div class="row" id="kBtn"></div></div><div id="kOut" class="stack" aria-live="polite"></div></div>',
    notes: [
      ['Važan predmet označite „Čuva se trajno“. Program pokazuje i spisak iz Pravilnika Advokatske komore, šta se čuva trajno.', 'Важное дело отмечается «Хранится бессрочно». Программа показывает и перечень из Правилника Адвокатской палаты: что хранится бессрочно.'],
      ['Izvoz pravi ZIP celog predmeta sa spiskom i kontrolnim zbirom svakog fajla.', 'Экспорт собирает ZIP всего дела с описью и контрольной суммой каждого файла.'],
      ['Arhivska knjiga u propisanom obliku je u planu.', 'Архивная книга в установленной форме — в планах.']
    ],
    init: function (el) {
      var st = 'active', ok = $('#kOk', el), OUT = {
        active: ['', 'Predmet je aktivan.', 'Дело активно.', 'Označite da znate šta je ostalo, pa ga zatvorite. Možete i da ga stavite u mirovanje.', 'Отметьте, что знаете об оставшемся, и закройте дело. Можно и приостановить его.'],
        closed: ['ok', 'Predmet je zatvoren.', 'Дело закрыто.', 'Za rokove koji su ostali podsetnici i dalje stižu. U dnevniku piše šta je ostalo i ko je potvrdio. Od datuma zatvaranja teče rok čuvanja. Ako nešto stigne, predmet se ponovo otvara.', 'По оставшимся срокам напоминания продолжат приходить. В журнале записано, что осталось и кто подтвердил. От даты закрытия идёт срок хранения. Если что-то придёт, дело можно открыть снова.'],
        dormant: ['', 'Predmet je u mirovanju.', 'Дело приостановлено.', 'Izlazi sa spiska aktivnih, a rokovi i podsetnici rade. To nije kraj spora.', 'Оно уходит из списка активных, а сроки и напоминания работают. Это не конец спора.']
      };
      function draw(focus) {
        ok.disabled = st !== 'active'; var o = OUT[st];
        G.html($('#kBtn', el), st === 'active' ? '<button type="button" class="btn main" data-s="closed" ' + (ok.checked ? '' : 'disabled') + '>' + T('Zatvori predmet', 'Закрыть дело') + '</button><button type="button" class="btn" data-s="dormant">' + T('Mirovanje', 'Приостановить') + '</button>' : '<button type="button" class="btn" data-s="active">' + T('Ponovo otvori', 'Открыть снова') + '</button>');
        G.html($('#kOut', el), '<p class="msg ' + o[0] + ' fade"><b>' + T(o[1], o[2]) + '</b><br>' + T(o[3], o[4]) + '</p>');
        if (focus) { var b = $('#kBtn button:not(:disabled)', el); if (b) b.focus({ preventScroll: true }); }
      }
      function list() {
        var o = [['Zadatak: preuzeti potvrdu o pravnosnažnosti', 'Задача: получить подтверждение о вступлении в силу'], ['Sastanak sa klijentom 08.07.2027. u 10:30', 'Встреча с клиентом 08.07.2027 в 10:30']], b = S.bill();
        if (b.st === 'draft') o.push(['Nacrt računa koji nije izdat', 'Черновик счёта, который не выпущен']);
        if (b.st === 'issued' && b.rest > 0) o.push(['Neplaćen račun 31/2027, ostalo ' + G.money(b.rest) + ' RSD', 'Неоплаченный счёт 31/2027, осталось ' + G.money(b.rest) + ' RSD']);
        if (b.st === 'storno') o.push(['Stavke troškovnika koje nisu fakturisane', 'Строки расходов, на которые не выставлен счёт']);
        o.push(['Vreme koje nije fakturisano: 1 h 12 min', 'Время, на которое не выставлен счёт: 1 ч 12 мин']);
        G.html($('#kList', el), o.map(function (x) { return '<li><span class="n">' + G.icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>') + '</span><span>' + T(x[0], x[1]) + '</span></li>'; }).join(''));
      }
      S.onBill.push(function () { list(); if (st === 'active') { ok.checked = false; draw(); } });
      ok.addEventListener('change', function () { draw(); });
      $('#kBtn', el).addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (!b) return; st = b.getAttribute('data-s'); if (st === 'active') ok.checked = false; draw(true); });
      G.onSide(function () { st = 'active'; ok.checked = false; list(); draw(); });
      list(); draw();
    }
  });
})();
