/* Naslovna i put jednog predmeta: akt, rok, predmet, AI, podnesak, troškovnik, račun. */
(function () {
  'use strict';
  var T = G.T, $ = G.$, $$ = G.$$, C = GlavaCalc;
  /* zajedničko stanje priče: ono što uradite na jednom slajdu vidi se na sledećem */
  var S = window.GlavaStory = { served: '2026-12-23', value: 6400000, on: { main: 1, hearing: 1, remedy: 1, fee: 1 }, hours: 2, pdv: false, deal: true, onServed: [], onMoney: [] };
  function run(list) { list.forEach(function (f) { f(); }); }
  var MIN = '2026-12-04', MAX = '2030-12-31';

  var MAP = {}; 'абвгдђежзијклљмнњопрстћуфхцчџш'.split('').forEach(function (c, i) {
    var l = ['a', 'b', 'v', 'g', 'd', 'đ', 'e', 'ž', 'z', 'i', 'j', 'k', 'l', 'lj', 'm', 'n', 'nj', 'o', 'p', 'r', 's', 't', 'ć', 'u', 'f', 'h', 'c', 'č', 'dž', 'š'][i];
    MAP[c] = l; MAP[c.toUpperCase()] = l.charAt(0).toUpperCase() + l.slice(1);
  });
  function lat(s) { return s.replace(/[\u0400-\u04ff]/g, function (c) { return MAP[c] || c; }); }
  function upLat(s) { return lat(s).replace(/Lj/g, 'LJ').replace(/Nj/g, 'NJ'); }

  /* ---------- naslovna ---------- */
  var STEPS = [
    ['akt', 'Presuda stiže', 'Приходит решение суда'], ['rok', 'Rok za žalbu', 'Срок на жалобу'], ['predmet', 'Predmet i sukob interesa', 'Дело и конфликт интересов'],
    ['ai', 'Pitanja o spisima', 'Вопросы по материалам'], ['podnesak', 'Nacrt žalbe', 'Черновик жалобы'], ['troskovnik', 'Troškovnik i taksa', 'Troškovnik и пошлина'], ['racun', 'Račun i uplata', 'Счёт и оплата']
  ];
  G.slide({
    id: 'pocetak', nav: ['Početak', 'Начало'],
    body: '<div class="cover"><div><h1 id="h-pocetak">' + T('Jedan predmet, od sudskog akta do računa', 'Одно дело: от решения суда до счёта') + '</h1>' +
      '<p class="lead">' + T('Glava je program za advokatske kancelarije u Srbiji. Na slajdovima ga možete probati: izračunajte rok, pitajte spise, izdajte račun. Na kraju je i šta tek dolazi.',
        'Glava — программа для адвокатских канцелярий в Сербии. На слайдах её можно попробовать: рассчитайте срок, задайте вопрос по материалам дела, выпустите счёт. В конце — что появится дальше.') + '</p>' +
      '<div class="row"><a class="btn" href="#akt">' + T('Otvorite predmet', 'Открыть дело') + '</a><a class="btn ghost" href="#plan">' + T('Šta je u planu', 'Что в планах') + '</a></div>' +
      '<p class="hint">' + T('Listajte dugmadima dole ili strelicama ← →', 'Листайте кнопками внизу или стрелками ← →') + '</p></div>' +
      '<div class="folder"><div class="folder-in"><p class="no">12/2026</p><h3>Petrović ' + T('protiv', 'против') + ' „Primer“ d.o.o.</h3><p>' + T('Izmišljen predmet, naplata 6.400.000,00 RSD', 'Вымышленное дело, взыскание 6.400.000,00 RSD') + '</p><ol>' +
      STEPS.map(function (s, i) { return '<li><a href="#' + s[0] + '"><b>' + (i + 1) + '</b><span>' + T(s[1], s[2]) + '</span>' + G.icon('<path d="M9 5l7 7-7 7"/>') + '</a></li>'; }).join('') + '</ol></div></div></div>'
  });

  G.group('Put jednog predmeta', 'Путь одного дела');

  /* ---------- presuda (koristi se na dva slajda) ---------- */
  function judgment() {
    return '<div class="sheet judgment"><span class="stamp-demo">' + T('izmišljen akt', 'вымышленный акт') + '</span>' +
      '<div lang="sr-Cyrl"><p><mark data-m="sud">ВИШИ СУД У НОВОМ САДУ</mark><br><mark data-m="broj">П 218/2026</mark><br><mark data-m="datum">04.12.2026. године</mark></p>' +
      '<p style="text-align:center">У ИМЕ НАРОДА</p><h4><mark data-m="vrsta">ПРЕСУДА</mark></h4>' +
      '<p><mark data-m="stranke">Тужилац: Марко Петровић из Новог Сада. Тужени: „Пример“ д.о.о. Нови Сад.</mark></p>' +
      '<p><mark data-m="usvaja">Усваја се тужбени захтев</mark>, па се <mark data-m="iznos">обавезује тужени да тужиоцу у року од 15 дана исплати износ од 6.400.000,00 динара са законском затезном каматом од 15.03.2026. године до исплате</mark>.</p>' +
      '<p><mark data-m="troskovi">Обавезује се тужени да тужиоцу накнади трошкове парничног поступка у износу од 412.000,00 динара у року од 15 дана</mark>.</p>' +
      '<p>Поука о правном леку: <mark data-m="pouka">против ове пресуде дозвољена је жалба у року од 15 дана од дана пријема писменог отправка</mark>, <mark data-m="kome">Апелационом суду у Новом Саду, а преко овог суда</mark>.</p></div></div>';
  }
  function light(scope, key) { $$('mark', scope).forEach(function (m) { m.classList.toggle('on', m.getAttribute('data-m') === key); }); }

  /* ---------- 1 akt ---------- */
  var FIELDS = [
    ['sud', 'Sud', 'Суд', 'Viši sud u Novom Sadu'], ['broj', 'Broj', 'Номер', 'P 218/2026'], ['vrsta', 'Vrsta akta', 'Вид акта', null], ['datum', 'Datum akta', 'Дата акта', '04.12.2026.'],
    ['stranke', 'Stranke', 'Стороны', 'Marko Petrović, „Primer“ d.o.o.'], ['pouka', 'Pomenuti rok', 'Упомянутый срок', null]
  ];
  var VAL = { vrsta: T('presuda', 'решение суда (presuda)'), pouka: T('žalba, 15 dana', 'жалоба, 15 дней') };
  G.slide({
    id: 'akt', step: 1, nav: ['Akt stiže', 'Акт приходит'],
    title: ['Presuda stigne, a vi je ne prekucavate', 'Решение суда пришло, перепечатывать его не нужно'],
    lead: ['Fotografišite akt telefonom, otpremite sken ili ga sačekajte u mejlu kancelarije. Glava pročita rekvizite i pripremi predloge, a vi odlučujete šta ulazi u predmet.',
      'Снимите акт телефоном, загрузите скан или дождитесь его в почте канцелярии. Glava прочитает реквизиты и подготовит предложения, а вы решите, что попадёт в дело.'],
    body: '<div class="cols">' + judgment() + '<div class="card stack" id="aktBox"><div class="row"><button type="button" class="btn main" id="aktRead">' + T('Pročitaj akt', 'Прочитать акт') + '</button><span class="small">' + T('Svako polje ima citat iz akta', 'У каждого поля есть цитата из акта') + '</span></div>' +
      '<dl class="fields" id="aktFields"></dl><div id="aktMore" hidden><label class="field">' + T('Datum dostave: u aktu ga nema, unosite ga vi', 'Дата вручения: в акте её нет, вводите вы') + '<input type="date" id="aktDate" min="2026-12-04" max="2030-12-31"></label><p class="msg warn mt" id="aktErr" hidden>' + T('Dostava ne može da bude pre datuma akta, 04.12.2026.', 'Вручение не может быть раньше даты акта, 04.12.2026.') + '</p><h3 class="mt2">' + T('Predlozi', 'Предложения') + '</h3><div class="stack mt" id="aktProps"></div></div></div></div>',
    notes: [
      ['Datum dostave se ne pogađa. Ako ga u aktu nema, polje ostaje prazno.', 'Дату вручения программа не угадывает. Если в акте её нет, поле остаётся пустым.'],
      ['Skenove čita AI model koji izabere kancelarija, za ćirilicu i latinicu. Loš sken dobija oznaku i ne obrađuje se sam.', 'Сканы читает AI-модель, которую выбрала канцелярия: и кириллицу, и латиницу. Плохой скан помечается и сам не обрабатывается.'],
      ['U dnevniku ostaje zapisano da je unos predložio AI, a potvrdio čovek.', 'В журнале остаётся запись: внесение предложил AI, подтвердил человек.']
    ],
    init: function (el) {
      var box = $('#aktFields', el), read = false, rule = '';
      function draw(n) {
        G.html(box, FIELDS.map(function (f, i) {
          return '<div class="fld"><dt>' + T(f[1], f[2]) + '</dt>' + (i < n ? '<dd class="fade">' + (f[3] || VAL[f[0]]) + '</dd><button type="button" data-q="' + f[0] + '" aria-pressed="false">' + T('citat', 'цитата') + '</button>' : '<dd><div class="wait"></div></dd><span></span>') + '</div>';
        }).join(''));
      }
      function props() {
        var d = C.deadline(rule || 'zpp_zalba_presuda', C.parse(S.served), 'direct');
        var has = S.known && rule ? S.known + rule : '';
        var pick = S.known ? '<select id="aktRule"' + G.aria('Vrsta spora za rok', 'Вид спора для срока') + '>' + [['', 'Izaberite vrstu spora', 'Выберите вид спора'], ['zpp_zalba_mala_vrednost', 'Spor male vrednosti, 8 dana', 'Спор малой стоимости, 8 дней'], ['zpp_zalba_presuda_menicni', 'Menični i čekovni spor, 8 dana', 'Вексельный и чековый спор, 8 дней'], ['zpp_zalba_presuda', 'Uobičajeni rok, 15 dana', 'Обычный срок, 15 дней']].map(function (o) { return G.opt(o[0], o[1], o[2], o[0] === rule); }).join('') + '</select>' : '';
        var p = [
          [T('Povezati sa predmetom <b>12/2026</b>, Petrović', 'Привязать к делу <b>12/2026</b>, Петрович'), true],
          [T('Upisati u delovodnik kao primljeno pismeno', 'Внести в деловодник как входящий документ'), true],
          [has ? T('Rok za žalbu: <b>' + G.dmy(d.due) + '</b>', 'Срок на жалобу: <b>' + G.dmy(d.due) + '</b>') + pick : S.known ? T('Rok za žalbu: mogući su i kraći rokovi, pa vrstu spora birate vi', 'Срок на жалобу: возможны и более короткие сроки, поэтому вид спора выбираете вы') + pick : T('Rok za žalbu: čeka datum dostave', 'Срок на жалобу: ждёт дату вручения'), !!has, has]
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
          else { $('#aktBox', el).classList.remove('reading'); light(el, ''); $('#aktMore', el).hidden = false; props(); G.say('Akt je pročitan', 'Акт прочитан'); }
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
        var v = this.value, ok = v >= MIN && v <= MAX; S.known = ok ? v : ''; if (ok) { S.served = v; run(S.onServed); }
        $('#aktErr', el).hidden = ok || !v; props();
      });
      $('#aktProps', el).addEventListener('change', function (e) { rule = e.target.value; props(); $('#aktRule', el).focus(); });
      $('#aktProps', el).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; b.closest('.prop').classList.add('done'); props(); });
    }
  });

  /* ---------- 2 rok ---------- */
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
    id: 'rok', step: 2, nav: ['Rok', 'Срок'],
    title: ['Rok sa obračunom koji možete da proverite', 'Срок с расчётом, который можно проверить'],
    lead: ['Ovo je isti obračun kao u programu: pravila, praznici i načini dostavljanja po zakonu. Promenite datum ili radnju i pratite dane.',
      'Это тот же расчёт, что в программе: правила, праздники и способы вручения по закону. Измените дату или действие и следите за днями.'],
    body: '<div class="cols wide-r"><div class="card stack"><label class="field">' + T('Procesna radnja', 'Процессуальное действие') + '<select id="rokRule"></select></label>' +
      '<label class="field">' + T('Kako je akt dostavljen', 'Как вручён акт') + '<select id="rokWay"></select></label>' +
      '<label class="field"><span id="rokDateL"></span><input type="date" id="rokDate" min="2024-01-01" max="2030-12-31"></label>' +
      '<div><p class="small" style="margin-bottom:7px">' + T('Probajte primer:', 'Попробуйте пример:') + '</p><div class="row" id="rokEx"></div></div><div id="rokMsg"></div></div>' +
      '<div class="card" id="rokOut"><p class="small">' + T('Rok ističe', 'Срок истекает') + '</p><p class="due-big" id="rokDue"></p><p id="rokDueD"></p><div class="months mt2" id="rokCal"></div>' +
      '<div class="legend"><span><i class="day ev"></i>' + T('dostava', 'вручение') + '</span><span><i class="day fic"></i>' + T('dani do dostave po zakonu', 'дни до вручения по закону') + '</span><span><i class="day in"></i>' + T('rok teče', 'срок идёт') + '</span><span><i class="day off"></i>' + T('neradni dan', 'нерабочий день') + '</span><span><i class="day due"></i>' + T('ističe', 'истекает') + '</span></div>' +
      '<details class="mt2" open><summary><b>' + T('Protokol obračuna', 'Протокол расчёта') + '</b></summary><ol class="steps mt" id="rokSteps"></ol></details></div></div>',
    notes: [
      ['U programu su 33 pravila iz pet zakona. Pet pravila parničnog postupka potvrdio je pravnik, ostala nose oznaku „Potrebna provera“ dok ih advokat ne potvrdi.', 'В программе 33 правила из пяти законов. Пять правил гражданского процесса подтвердил юрист, остальные помечены «Требует проверки», пока их не подтвердит адвокат.'],
      ['Ako za akt može da važi i kraći rok, na primer 8 dana u sporu male vrednosti, program traži da izaberete.', 'Если для акта возможен и более короткий срок, например 8 дней в споре с малой суммой, программа просит выбрать.'],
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
      var EX = [['zpp_zalba_presuda', 'direct', '2026-12-23', 'pada na Božić', 'попадает на Рождество'], ['zpp_zalba_presuda', 'direct', '2026-11-20', 'pada na subotu', 'попадает на субботу'], ['zpp_zalba_presuda', 'direct', '2027-04-16', 'pada na vaskršnje praznike', 'попадает на пасхальные праздники'], ['zup_zalba', 'failed_personal', '2026-11-02', 'neuspela dostava u upravnom postupku', 'неудачное вручение в административной процедуре']];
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
      S.onServed.push(function () { set('zpp_zalba_presuda', 'direct', S.served); });
      set('zpp_zalba_presuda', 'direct', S.served);
    }
  });

  /* ---------- 3 predmet ---------- */
  var DB = [
    { n: '„Primer“ d.o.o.', r: 'k', m: '12/2026, Petrović' }, { n: 'Marko Petrović', r: 'p', m: '12/2026, Petrović' }, { n: 'Jelena Jovanović', r: 'k', m: '3/2025, Jovanović' },
    { n: 'Dunav trgovina d.o.o.', r: 'p', m: '7/2026, Dunav trgovina' }, { n: 'Nikola Ilić', r: 'k', hidden: true }
  ];
  function words(s) {
    return lat(s).toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ')
      .filter(function (w) { return w.length > 2 && w !== 'doo'; }).map(function (w) { return w.length > 4 ? w.replace(/(om|em|og|a|e|i|u)$/, '') : w; });
  }
  function match(q) {
    var a = words(q); if (!a.length) return [];
    return DB.filter(function (p) { var b = words(p.n), s = a.length <= b.length ? a : b, l = s === a ? b : a; return s.every(function (w) { return l.indexOf(w) >= 0; }); });
  }
  var COURTS = [['Viši sud u Novom Sadu', 'P 218/2026'], ['Apelacioni sud u Novom Sadu', 'Gž 77/2027'], ['Vrhovni sud', 'Rev 912/2027']];
  G.slide({
    id: 'predmet', step: 3, nav: ['Predmet', 'Дело'],
    title: ['Predmet čuva sve, od prve provere do zatvaranja', 'В деле есть всё: от первой проверки до закрытия'],
    lead: ['Stranke, sudovi, rokovi, delovodnik, dokumenti i novac stoje na jednom mestu. Isprobajte tri trenutka u kojima se najlakše pogreši.',
      'Стороны, суды, сроки, деловодник, документы и деньги собраны в одном месте. Попробуйте три момента, в которых легче всего ошибиться.'],
    body: G.seg('pred', [['sukob', 'Sukob interesa', 'Конфликт интересов'], ['inst', 'Novi sud, novi broj', 'Новый суд, новый номер'], ['kraj', 'Zatvaranje', 'Закрытие']], 'sukob', 'Deo predmeta', 'Часть дела') + '<div class="mt2" id="predBox"></div>',
    notes: [
      ['Provera traži po imenu, JMBG-u, PIB-u i matičnom broju, u oba pisma i u većini padeža.', 'Проверка ищет по имени, JMBG, PIB и матичному номеру, в обеих письменностях и в большинстве падежей.'],
      ['Predmet može da vidi cela kancelarija ili samo tim i vlasnik. Stari broj iz knjige i stvarni datum otvaranja takođe se upisuju.', 'Дело видит вся канцелярия или только команда и владелец. Прежний номер из книги и настоящая дата открытия тоже вносятся.'],
      ['Važan predmet označite „Čuva se trajno“. Izvoz pravi ZIP sa spiskom i kontrolnim zbirom svakog fajla.', 'Важное дело отмечается «Хранится бессрочно». Экспорт собирает ZIP с описью и контрольной суммой каждого файла.']
    ],
    init: function (el) {
      var box = $('#predBox', el), st = 0, q = '';
      var views = {
        sukob: function () {
          G.html(box, '<div class="cols"><div class="card stack"><label class="field">' + T('Nova stranka', 'Новая сторона') + '<input type="text" id="cN" autocomplete="off" maxlength="80" value="Петровић Марко"></label>' +
            G.seg('role', [['k', 'naš klijent', 'наш клиент'], ['p', 'protivna strana', 'противная сторона']], 'k', 'Uloga', 'Роль') +
            '<p class="small">' + T('Probajte i:', 'Попробуйте и так:') + '</p><div class="row" id="cEx">' + [['Primer doo', 'k'], ['Jelene Jovanović', 'p'], ['Nikola Ilić', 'p'], ['Ana Savić', 'k']].map(function (x) { return '<button type="button" class="chip" data-n="' + x[0] + '" data-r="' + x[1] + '">' + x[0] + '</button>'; }).join('') + '</div></div><div id="cOut" class="stack" aria-live="polite"></div></div>');
          var role = 'k', n = $('#cN', box);
          function run() {
            var hits = match(n.value), out = '', known = hits.length && role === 'k' && hits.every(function (h) { return h.r === 'k'; });
            if (!words(n.value).length) out = '<p class="msg">' + T('Unesite ime ili naziv.', 'Введите имя или название.') + '</p>';
            else if (!hits.length) out = '<p class="msg ok"><b>' + T('Nema podudaranja po imenu', 'Совпадений по имени нет') + '</b><br>' + T('Proverite i identifikatore: JMBG, PIB ili matični broj. U primeru je pet stranaka.', 'Проверьте и идентификаторы: JMBG, PIB или матичный номер. В примере пять сторон.') + '</p>';
            else {
              out = known ? '<p class="msg ok"><b>' + T('Već je vaš klijent', 'Уже ваш клиент') + '</b><br>' + T('To je obaveštenje, ne sukob. Obrazloženje nije potrebno.', 'Это сведение, а не конфликт. Объяснение не нужно.') + '</p>'
                : '<p class="msg bad"><b>' + T('Mogući sukob interesa', 'Возможный конфликт интересов') + '</b><br>' + T('Predmet se čuva samo uz obrazloženje, koje ide u dnevnik.', 'Дело сохраняется только с объяснением, оно попадает в журнал.') + '</p>';
              out += hits.map(function (h) {
                return '<div class="card"><h3>' + h.n + '</h3><p>' + (h.r === 'k' ? T('klijent', 'клиент') : T('protivna strana', 'противная сторона')) + ', ' + (h.hidden ? T('predmet koji ne vidite. Obratite se: adv. Ana Nikolić', 'дело, которого вы не видите. Обратитесь: адв. Ana Nikolić') : T('predmet ', 'дело ') + h.m) + '</p></div>';
              }).join('');
            }
            G.html($('#cOut', box), out);
          }
          n.addEventListener('input', run);
          G.pick($('[data-seg=role]', box), function (v) { role = v; run(); });
          $('#cEx', box).addEventListener('click', function (e) { var b = e.target.closest('[data-n]'); if (!b) return; n.value = b.getAttribute('data-n'); $('[data-seg=role] [data-v=' + b.getAttribute('data-r') + ']', box).click(); });
          run();
        },
        inst: function () {
          var find = [0, 1, 2].filter(function (i) { return i <= st; });
          G.html(box, '<div class="cols"><div class="card"><ol class="inst">' + find.map(function (i) {
            return '<li class="' + (i === st ? 'now fade' : '') + '"><h3>' + COURTS[i][0] + '</h3><p><span class="case-no">' + COURTS[i][1] + '</span> <span class="tag ' + (i === st ? '' : 'ok') + '">' + (i === st ? T('sada', 'сейчас') : T('ostaje u istoriji', 'остаётся в истории')) + '</span></p></li>';
          }).join('') + '</ol><div class="row mt2"><button type="button" class="btn main" id="iNext" ' + (st === 2 ? 'disabled' : '') + '>' + T('Nova instanca', 'Новая инстанция') + '</button><button type="button" class="btn" id="iBack" ' + (st ? '' : 'disabled') + '>' + T('Poništi', 'Отменить') + '</button></div></div>' +
            '<div class="stack"><label class="field">' + T('Pretraga po bilo kom broju', 'Поиск по любому из номеров') + '<input type="search" id="iQ" value="' + G.esc(q) + '" placeholder="218/2026" autocomplete="off"></label><div id="iOut" aria-live="polite"></div><p class="small">' + T('Kada akt sa starim brojem stigne u Prijemnu poštu, program i dalje prepoznaje predmet.', 'Если во «Входящие» придёт акт со старым номером, программа всё равно узнает дело.') + '</p></div></div>');
          function run() {
            q = $('#iQ', box).value; var key = lat(q).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g, '');
            if (!key) { G.html($('#iOut', box), '<p class="msg">' + T('Upišite broj ili njegov deo.', 'Введите номер или его часть.') + '</p>'); return; }
            var hit = find.filter(function (i) { return COURTS[i][1].toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g, '').indexOf(key) >= 0; });
            G.html($('#iOut', box), hit.length ? '<div class="card"><h3>12/2026, Petrović</h3><p><span class="case-no">' + COURTS[st][1] + '</span></p>' + (hit[hit.length - 1] < st ? '<p class="small">' + T('raniji broj', 'прежний номер') + ' (' + COURTS[hit[0]][0] + '): ' + COURTS[hit[0]][1] + '</p>' : '') + '</div>' : '<p class="msg">' + T('Nema predmeta sa tim brojem.', 'Дела с таким номером нет.') + '</p>');
          }
          $('#iNext', box).addEventListener('click', function () { st++; if (!q) q = '218/2026'; views.inst(); $('#iNext', box).focus(); });
          $('#iBack', box).addEventListener('click', function () { st--; views.inst(); $(st ? '#iBack' : '#iNext', box).focus(); });
          $('#iQ', box).addEventListener('input', run); run();
        },
        kraj: function () {
          var open = [T('Rok za žalbu koji još teče', 'Срок на жалобу, который ещё идёт'), T('Sastanak sa klijentom 21.01.2027. u 10:30', 'Встреча с клиентом 21.01.2027 в 10:30'), T('Neplaćen račun', 'Неоплаченный счёт'), T('Rad koji nije ušao ni u jedan račun', 'Работа, не попавшая ни в один счёт')];
          G.html(box, '<div class="cols"><div class="card stack"><h3>' + T('Pre zatvaranja program pokazuje šta je ostalo otvoreno', 'Перед закрытием программа показывает, что осталось открытым') + '</h3><ul class="can">' + open.map(function (o) { return '<li><span class="n">' + G.icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>') + '</span><span>' + o + '</span></li>'; }).join('') + '</ul><label class="row" style="flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" id="kOk"><span>' + T('Znam šta je ostalo i svejedno zatvaram predmet', 'Знаю, что осталось, и всё равно закрываю дело') + '</span></label><div class="row"><button type="button" class="btn main" id="kGo" disabled>' + T('Zatvori predmet', 'Закрыть дело') + '</button><button type="button" class="btn" id="kM">' + T('Mirovanje', 'Приостановить') + '</button></div></div><div id="kOut" aria-live="polite"></div></div>');
          $('#kOk', box).addEventListener('change', function () { $('#kGo', box).disabled = !this.checked; });
          $('#kGo', box).addEventListener('click', function () { this.disabled = true; $('#kM', box).disabled = true; $('#kOk', box).disabled = true; G.html($('#kOut', box), '<p class="msg ok fade"><b>' + T('Predmet je zatvoren.', 'Дело закрыто.') + '</b><br>' + T('Rokovi ostaju otvoreni i podsetnici i dalje stižu. U dnevniku piše šta je ostalo i ko je potvrdio. Od datuma zatvaranja teče rok čuvanja.', 'Сроки остаются открытыми, напоминания приходят. В журнале записано, что осталось и кто подтвердил. От даты закрытия идёт срок хранения.') + '</p>'); });
          $('#kM', box).addEventListener('click', function () { G.html($('#kOut', box), '<p class="msg fade"><b>' + T('Postupak miruje.', 'Производство приостановлено.') + '</b><br>' + T('Predmet izlazi sa spiska aktivnih, a rokovi i podsetnici rade. Vraćate ga dugmetom „Ponovo otvori“.', 'Дело уходит из списка активных, сроки и напоминания работают. Вернуть его можно кнопкой «Открыть снова».') + '</p>'); });
        }
      };
      G.pick($('[data-seg=pred]', el), function (v) { views[v](); }); views.sukob();
    }
  });

  /* ---------- 4 AI ---------- */
  var QA = [
    { q: ['Koji je rok za žalbu?', 'Какой срок на жалобу?'], a: [
      ['Žalba je dozvoljena u roku od 15 dana od prijema pismenog otpravka.', 'Жалобу можно подать в течение 15 дней с получения письменного экземпляра.', 'pouka'],
      ['Podnosi se Apelacionom sudu u Novom Sadu, preko suda koji je doneo presudu.', 'Она подаётся в Апелляционный суд в Нови-Саде через суд, вынесший решение.', 'kome'],
      ['Rok ističe 08.01.2027.', 'Срок истекает 08.01.2027.', null, 'Datuma dostave nema u spisima, pa tvrdnja nema citat. Rok računa kalkulator.', 'Даты вручения в материалах нет, поэтому у утверждения нет цитаты. Срок считает калькулятор.']] },
    { q: ['Šta je sud dosudio?', 'Что присудил суд?'], a: [
      ['Tužbeni zahtev je usvojen.', 'Иск удовлетворён.', 'usvaja'], ['Tuženi treba da u roku od 15 dana isplati 6.400.000,00 dinara sa zateznom kamatom od 15.03.2026.', 'Ответчик должен в течение 15 дней выплатить 6.400.000,00 динаров с процентами за просрочку с 15.03.2026.', 'iznos']] },
    { q: ['Ko plaća troškove postupka?', 'Кто платит судебные расходы?'], a: [
      ['Tuženi: 412.000,00 dinara u roku od 15 dana.', 'Ответчик: 412.000,00 динаров в течение 15 дней.', 'troskovi'],
      ['Tuženi je troškove već platio.', 'Ответчик уже оплатил расходы.', null, 'Nijedan dokument predmeta to ne potvrđuje.', 'Ни один документ дела этого не подтверждает.']] }
  ];
  G.slide({
    id: 'ai', step: 4, nav: ['Pitanja o spisima', 'Вопросы по материалам'],
    title: ['Uz svaku tvrdnju stoji citat', 'У каждого утверждения есть цитата'],
    lead: ['Pitajte svojim rečima. AI odgovara samo iz dokumenata predmeta, a program proverava da li citat zaista postoji. Tvrdnja bez citata se briše.',
      'Спросите своими словами. AI отвечает только по документам дела, а программа проверяет, есть ли такая цитата на самом деле. Утверждение без цитаты удаляется.'],
    body: '<div class="cols">' + judgment() + '<div class="stack">' + G.seg('ai', [['q', 'Pitanje', 'Вопрос'], ['h', 'Hronologija', 'Хронология']], 'q', 'Vrsta odgovora', 'Вид ответа') + '<div id="aiBox" class="stack"></div></div></div>',
    notes: [
      ['Provera pokazuje da citat postoji u dokumentu. Da li je zaključak pravno tačan, procenjuje advokat.', 'Проверка показывает, что цитата есть в документе. Верен ли вывод с точки зрения права, оценивает адвокат.'],
      ['Ako otpadne više od polovine tvrdnji, odgovor se priprema ponovo. Ako ni tada nema izvora, program to i kaže.', 'Если отпало больше половины утверждений, ответ готовится заново. Если источников нет и тогда, программа так и говорит.'],
      ['Tu su i rezime dokumenta i celog predmeta. Za AI postoje mesečni budžeti po korisniku i za kancelariju.', 'Есть и резюме документа и всего дела. Для AI задаются месячные бюджеты на пользователя и на канцелярию.']
    ],
    init: function (el) {
      var box = $('#aiBox', el);
      function answer(i) {
        light(el, '');
        G.html($('#aiAns', box), '<p class="tag ai">' + T('Odgovor AI, ilustracija', 'Ответ AI, иллюстрация') + '</p>' + QA[i].a.map(function (a) {
          return a[2] ? '<button type="button" class="claim fade" data-q="' + a[2] + '" aria-pressed="false">' + T(a[0], a[1]) + '<small>' + T('Presuda, strana 1: pokaži citat', 'Решение, страница 1: показать цитату') + '</small></button>'
            : '<div class="claim drop fade"><s>' + T(a[0], a[1]) + '</s><small>' + T('Obrisano pre prikaza. ', 'Удалено до показа. ') + T(a[3], a[4]) + '</small></div>';
        }).join(''));
      }
      function q() {
        G.html(box, '<div class="q-list" id="aiQ">' + QA.map(function (x, i) { return '<button type="button" class="chip" data-v="' + i + '" aria-pressed="' + (i === 0) + '">' + T(x.q[0], x.q[1]) + '</button>'; }).join('') + '</div><div id="aiAns" class="stack" aria-live="polite"></div>');
        G.pick($('#aiQ', box), function (v) { answer(+v); }); answer(0);
      }
      function h() {
        var e = [['15.03.2026.', 'Od ovog dana teče zatezna kamata', 'С этого дня начисляются проценты за просрочку', 'iznos'], ['04.12.2026.', 'Doneta presuda, zahtev usvojen', 'Вынесено решение, иск удовлетворён', 'datum']];
        light(el, '');
        G.html(box, '<ol class="chron">' + e.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + T(x[1], x[2]) + '<br><button type="button" class="chip mt" data-q="' + x[3] + '" aria-pressed="false">' + T('pokaži citat', 'показать цитату') + '</button></span></li>'; }).join('') + '</ol><p class="msg">' + T('Događaj bez datuma u tekstu ne ulazi u hronologiju.', 'Событие без даты в тексте в хронологию не попадает.') + '</p>');
      }
      box.addEventListener('click', function (e) {
        var b = e.target.closest('[data-q]'); if (!b) return; var on = b.getAttribute('aria-pressed') !== 'true';
        $$('[data-q]', box).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b && on)); });
        light(el, on ? b.getAttribute('data-q') : '');
        var m = $('mark.on', el); if (m && window.innerWidth < 860) m.scrollIntoView({ block: 'center', behavior: G.reduce ? 'auto' : 'smooth' });
      });
      G.pick($('[data-seg=ai]', el), function (v) { v === 'q' ? q() : h(); }); q();
    }
  });

  /* ---------- 5 podnesak ---------- */
  G.slide({
    id: 'podnesak', step: 5, nav: ['Podnesak', 'Документ'],
    title: ['Žalba iz šablona, na ćirilici ili latinici', 'Жалоба из шаблона, кириллицей или латиницей'],
    lead: ['Šablon je običan Word dokument sa poljima. Deo podataka dolazi iz predmeta, AI može da pripremi obrazloženje, a poslednju reč ima advokat. Prođite četiri koraka.',
      'Шаблон — обычный документ Word с полями. Часть данных приходит из дела, AI может подготовить обоснование, последнее слово за адвокатом. Пройдите четыре шага.'],
    body: '<div class="cols wide-l"><div><div class="row" style="margin-bottom:12px">' + G.seg('script', [['c', 'Ћирилица', 'Ћирилица'], ['l', 'Latinica', 'Latinica']], 'c', 'Pismo dokumenta', 'Письменность документа') + '<span id="pMark"></span></div><div class="sheet" id="pSheet"></div></div><div class="card"><ol class="todo" id="pTodo"></ol><div id="pNorms" class="mt"></div></div></div>',
    notes: [
      ['Početna biblioteka: devet dokumenata i pet izveštaja. To su uzorci, kancelarija ih proverava i prilagođava ili koristi svoje.', 'В начальной библиотеке девять документов и пять отчётов. Это образцы: канцелярия проверяет их и подстраивает под себя или загружает свои.'],
      ['Oznaka o učešću AI ostaje i u svojstvima fajlova DOCX i PDF/A.', 'Пометка об участии AI остаётся и в свойствах файлов DOCX и PDF/A.'],
      ['Datum i iznos mogu da se ispišu i slovima. Strana imena posle prelaska na ćirilicu treba proveriti.', 'Дату и сумму можно вывести и прописью. Иностранные имена после перевода на кириллицу нужно проверить.']
    ],
    init: function (el) {
      var st = 0, cyr = true;
      var STEPS5 = [['Popuni obrazac', 'Заполнить форму', 'Prvostepeni sud, broj, stranke i zastupnik dolaze iz predmeta. Sud koji odlučuje o žalbi, datum presude i razloge upisujete vi.', 'Суд первой инстанции, номер, стороны и представитель берутся из дела. Апелляционный суд, дату решения и основания вписываете вы.'], ['Pripremi nacrt AI', 'Подготовить черновик AI', 'Obrazloženje iz izabranih dokumenata, sa citatima. Advokat ga dopunjava.', 'Обоснование по выбранным документам, с цитатами. Адвокат его дополняет.'], ['Pogledaj proveru normi', 'Посмотреть проверку норм', 'Program sam proverava norme u tekstu koji je napisao AI. Norme koje ste upisali vi ne proverava.', 'Программа сама сверяет нормы в тексте, который написал AI. Нормы, вписанные вами, она не проверяет.'], ['Označi kao provereno', 'Отметить как проверенное', 'To radi advokat posle čitanja', 'Это делает адвокат после чтения']];
      function draw() {
        function f(s) { return st > 0 ? '<span class="filled">' + s + '</span>' : '<span class="hole" aria-hidden="true">' + s + '</span>'; }
        var s = '<p>' + f('Апелационом суду у Новом Саду') + '<br>преко ' + f('Вишег суда у Новом Саду') + '<br>Посл. бр. ' + f('П 218/2026') + '</p><h4>ЖАЛБА</h4>' +
          '<p>туженог ' + f('„Пример“ д.о.о. Нови Сад') + ' против пресуде од ' + f('04.12.2026.') + ' године, због ' + f('погрешно утврђеног чињеничног стања и погрешне примене материјалног права') + '.</p>' +
          '<p><b>Образложење</b></p>' + (st > 1 ? '<div class="ai-block fade"><p>Тужени побија пресуду којом је обавезан да исплати 6.400.000,00 динара са затезном каматом од 15.03.2026. године [Пресуда, стр. 1], из разлога предвиђених чл. 373 ЗПП.</p></div><p>Суд није ценио доказе о делимичној исплати дуга.</p><p class="small" id="pNote" style="font-family:var(--ui)"></p>' : '<p><span class="small">Образложење припрема адвокат или AI, по упутству из шаблона и документима предмета.</span></p>') +
          '<p>Тужени предлаже да се пресуда преиначи или укине и предмет врати на поновно суђење. Тужени захтева накнаду трошкова жалбеног поступка.</p><p style="text-align:right">Пуномоћник туженог<br>' + f('адв. Ана Николић') + '</p>';
        var sh = $('#pSheet', el); sh.lang = cyr ? 'sr-Cyrl' : 'sr-Latn'; sh.innerHTML = cyr ? s : s.replace('ЖАЛБА', upLat('ЖАЛБА')).replace(/[\u0400-\u04ff]/g, function (c) { return MAP[c] || c; });
        if ($('#pNote', el)) G.html($('#pNote', el), T('Rečenicu iznad dopisao je advokat.', 'Предложение выше дописал адвокат.'));
        G.html($('#pTodo', el), STEPS5.map(function (x, i) {
          return '<li><div><b>' + (i + 1) + '. ' + T(x[0], x[1]) + '</b><br><span class="small">' + T(x[2], x[3]) + '</span></div>' + (i < st ? '<span class="tag ok">' + T('gotovo', 'готово') + '</span>' : '<button type="button" class="btn' + (i === st ? ' main' : '') + '" ' + (i === st ? '' : 'disabled') + aria5(x) + '>' + T('Uradi', 'Сделать') + '</button>') + '</li>';
        }).join('') + '<li><button type="button" class="btn" id="pReset" ' + (st ? '' : 'disabled') + '>' + T('Iz početka', 'Сначала') + '</button></li>');
        G.html($('#pMark', el), st < 2 ? '' : st < 4 ? '<span class="tag ai">' + T('Napravljeno uz učešće AI, nije proverio advokat', 'Создано с участием AI, не проверено адвокатом') + '</span>' : '<span class="tag ai">' + T('Napravljeno uz učešće AI', 'Создано с участием AI') + '</span> <span class="tag ok">' + T('proverio advokat', 'проверено адвокатом') + '</span>');
        G.html($('#pNorms', el), st < 3 ? '' : '<h3>' + T('Norme u nacrtu', 'Нормы в черновике') + '</h3><ul class="norms"><li><span>čl. 373 ZPP</span><span class="tag ok">' + T('ima u bazi', 'есть в базе') + '</span></li><li><span>čl. 900 ZPP</span><span class="tag bad">' + T('nema tog člana u redakciji na dan', 'статьи нет в редакции на эту дату') + '</span></li><li><span>čl. 5 ' + T('Pravilnika X', 'Правилника X') + '</span><span class="tag warn">' + T('akta nema u bazi, proverite sami', 'акта нет в базе, проверьте сами') + '</span></li></ul><p class="small mt">' + T('Druga dva reda su dodata da vidite kako izgleda upozorenje.', 'Две последние строки добавлены, чтобы показать предупреждение.') + '</p>');
      }
      function aria5(x) { return G.aria('Uradi: ' + x[0], 'Сделать: ' + x[1]); }
      $('#pTodo', el).addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; st = b.id === 'pReset' ? 0 : st + 1; draw();
        var n = $('#pTodo .btn.main', el) || $('#pReset', el); if (n) n.focus({ preventScroll: true });
      });
      G.pick($('[data-seg=script]', el), function (v) { cyr = v === 'c'; draw(); }); draw();
    }
  });

  /* ---------- 6 troškovnik ---------- */
  var ACTS = [
    ['main', 'main_submission', 'Odgovor na tužbu', 'Ответ на иск'], ['other', 'other_submission', 'Drugi podnesak', 'Прочий процессуальный документ'],
    ['hearing', 'hearing_held', 'Održano ročište, 2 sata', 'Состоявшееся заседание, 2 часа'], ['adj', 'hearing_adjourned', 'Odloženo ročište', 'Отложенное заседание'],
    ['remedy', 'legal_remedy', 'Žalba na presudu', 'Жалоба на решение'], ['fee', 'zalba', 'Sudska taksa na žalbu', 'Судебная пошлина за жалобу']
  ];
  function poena(p) {
    var s = String(p).replace('.', ','), w = p % 1 === 0, a = p % 10, b = p % 100;
    return T(s + (w && a === 1 && b !== 11 ? ' poen' : ' poena') + ' × 50 RSD', s + (!w || a > 1 && a < 5 && (b < 12 || b > 14) ? ' балла' : a === 1 && b !== 11 ? ' балл' : ' баллов') + ' × 50 RSD');
  }
  S.lines = function () {
    return ACTS.filter(function (a) { return S.on[a[0]]; }).map(function (a) {
      if (a[0] === 'fee') { var t = C.courtFee(S.value, a[1]); return { k: a[0], sr: a[2], ru: a[3], tariff: t, client: t, fee: true }; }
      var x = C.action(a[1], S.value, a[0] === 'hearing' ? S.hours : 0);
      return { k: a[0], sr: a[2], ru: a[3], points: x.points, tariff: x.amount, client: S.deal ? Math.round(x.amount * 80) / 100 : x.amount };
    });
  };
  S.total = function (key) {
    var fee = 0, out = 0; S.lines().forEach(function (l) { if (l.fee) out += l[key]; else fee += l[key]; });
    var pdv = S.pdv ? Math.round(fee * 20) / 100 : 0; return { fee: fee, out: out, pdv: pdv, all: fee + out + pdv };
  };
  G.slide({
    id: 'troskovnik', step: 6, nav: ['Troškovnik', 'Troškovnik'],
    title: ['Troškovnik se sabira dok radite', 'Расходы по делу складываются, пока вы работаете'],
    lead: ['Izaberite radnje i vrednost spora: poeni, iznos po advokatskoj tarifi i sudska taksa izračunaju se sami. Iznosi su izračunati po istim tablicama kao u programu.',
      'Выберите действия и цену иска: баллы, сумма по адвокатскому тарифу и судебная пошлина посчитаются сами. Расчёт идёт по тем же таблицам, что в программе. Troškovnik — это перечень расходов по делу.'],
    body: '<div class="cols wide-r"><div class="card stack"><label class="field">' + T('Vrednost spora', 'Цена иска') + '<span class="big-money" id="tV" style="display:block;color:var(--text)"></span><input type="range" id="tR" min="0" max="100" step="1"></label>' +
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
          var l = a[0] === 'fee' ? { t: C.courtFee(S.value, a[1]) } : (function (x) { return { t: x.amount, p: x.points }; })(C.action(a[1], S.value, a[0] === 'hearing' ? S.hours : 0));
          G.html($('[data-a=' + a[0] + '] small', el), a[0] === 'fee' ? T('plaća se sudu, bez PDV-a', 'уплачивается суду, без PDV') : poena(l.p));
          $('[data-a=' + a[0] + '] b', el).textContent = G.money(l.t);
        });
        var c = S.total('client'), t = S.total('tariff');
        G.html($('#tS', el), '<div><p class="small">' + T('Klijentu, po dogovoru', 'Клиенту, по договорённости') + '</p><p class="big-money">' + G.money(c.all) + '</p></div><div><p class="small">' + T('Zahtev prema protivnoj strani, po tarifi', 'Требование к противной стороне, по тарифу') + '</p><p class="big-money">' + G.money(t.all) + '</p></div>' +
          '<div class="msg">' + (S.deal ? T('Dogovoreni iznos upisujete po stavkama, uz razlog. Od protivne strane tražite pun iznos po tarifi.', 'Согласованную сумму вносят по строкам, с причиной. С противной стороны вы требуете полную сумму по тарифу.') : T('Bez posebnog dogovora oba iznosa su po tarifi.', 'Без особой договорённости обе суммы считаются по тарифу.')) + '</div>');
      }
      G.html($('#tL', el), ACTS.map(function (a) { return '<label data-a="' + a[0] + '"><input type="checkbox" ' + (S.on[a[0]] ? 'checked' : '') + '><span>' + T(a[2], a[3]) + '<small></small></span><b></b></label>'; }).join(''));
      $('#tL', el).addEventListener('change', function (e) { S.on[e.target.closest('[data-a]').getAttribute('data-a')] = e.target.checked ? 1 : 0; draw(); run(S.onMoney); });
      r.addEventListener('input', function () { S.value = VALS[+r.value]; draw(); run(S.onMoney); });
      $('#tDeal', el).addEventListener('change', function () { S.deal = this.checked; draw(); run(S.onMoney); });
      $('#tPdv', el).addEventListener('change', function () { S.pdv = this.checked; draw(); run(S.onMoney); });
      draw();
    }
  });

  /* ---------- 7 račun ---------- */
  G.slide({
    id: 'racun', step: 7, nav: ['Račun', 'Счёт'],
    title: ['Račun nastaje iz onoga što je već upisano', 'Счёт собирается из того, что уже записано'],
    lead: ['Stavke su došle iz troškovnika sa prethodnog slajda. Izdajte račun, unesite uplatu i pogledajte šta ostaje da se naplati.',
      'Строки пришли из расходов на предыдущем слайде. Выпустите счёт, внесите оплату и посмотрите, сколько осталось получить.'],
    body: '<div class="cols wide-l"><div class="sheet inv" id="rInv"></div><div class="stack"><div class="card stack" id="rCtl"></div>' +
      '<div class="card"><label class="field">' + T('Vreme upisujete kako vam je zgodno', 'Время вводите так, как удобно') + '<input type="text" id="rTime" value="1:12" autocomplete="off" maxlength="12"></label><div class="row mt" id="rTx">' + ['1:12', '1.5', '90m', '2h'].map(function (x) { return '<button type="button" class="chip">' + x + '</button>'; }).join('') + '</div><p class="mt" id="rTo" aria-live="polite"></p></div></div></div>',
    notes: [
      ['QR kod za plaćanje (NBS IPS) pravi se u programu, na iznos koji je ostao u trenutku izrade PDF-a. Kod na slajdu je samo primer.', 'QR-код для оплаты (NBS IPS) создаётся в программе на остаток в момент создания PDF. Код на слайде — только пример.'],
      ['Tu su i predračun, avans, mesečni paušal, podsetnici za neplaćene račune i pregled dugovanja po danima kašnjenja.', 'Есть и предварительный счёт, аванс, ежемесячный паушал, напоминания о неоплаченных счетах и обзор долгов по дням просрочки.'],
      ['Izdat račun se ne menja i ne briše. Greška se ispravlja stornom sa obrazloženjem.', 'Выпущенный счёт не меняется и не удаляется. Ошибка исправляется сторно с объяснением.']
    ],
    init: function (el) {
      var st = 'draft', paid = 0;
      function draw() {
        var L = S.lines(), t = S.total('client'), rest = Math.max(t.all - paid, 0);
        G.html($('#rInv', el), '<div class="inv-head"><div><h4>' + (st === 'draft' ? T('Nacrt računa', 'Черновик счёта') : T('Račun 14/2026', 'Счёт (račun) 14/2026')) + '</h4><p>Advokatska kancelarija Nikolić<br>' + T('Klijent: ', 'Клиент: ') + '„Primer“ d.o.o.<br>' + T('Predmet: ', 'Дело: ') + '12/2026</p></div>' + (st === 'issued' && rest > 0 ? '<figure class="fade"><img src="img/qr-demo.svg" alt=""><figcaption class="small">' + T('primer QR koda', 'пример QR-кода') + '</figcaption></figure>' : '') + '</div>' +
          (st === 'storno' ? '<p class="msg bad" style="margin-bottom:12px;font-family:var(--ui)">' + T('Storniran. Rad je ponovo slobodan za novi račun.', 'Сторнирован. Работа снова свободна для нового счёта.') + '</p>' : '') +
          '<table><thead><tr><th>' + T('Stavka', 'Позиция') + '</th><th>RSD</th></tr></thead><tbody>' + (L.length ? L.map(function (l) { return '<tr><td>' + T(l.sr, l.ru) + '</td><td>' + G.money(l.client) + '</td></tr>'; }).join('') : '<tr><td colspan="2">' + T('Izaberite radnje na prethodnom slajdu.', 'Выберите действия на предыдущем слайде.') + '</td></tr>') + '</tbody><tfoot>' + (S.pdv ? '<tr><td>PDV 20%</td><td>' + G.money(t.pdv) + '</td></tr>' : '') + '<tr><td>' + T('Ukupno', 'Итого') + '</td><td>' + G.money(t.all) + '</td></tr></tfoot></table>');
        var warn = S.pdv ? '<p class="msg warn">' + T('Obveznik PDV-a izdaje račun firmi: zakon traži e-fakturu u SEF-u. Glava je još ne šalje i na to upozorava.', 'Плательщик PDV выставляет счёт фирме: закон требует электронный счёт в SEF. Glava его пока не отправляет и предупреждает об этом.') + '</p>' : '';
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
})();
