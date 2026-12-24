/* Kancelarija svaki dan: Danas, telefon, pravna baza, poverljivost, dnevnik. */
(function () {
  'use strict';
  var T = G.T, $ = G.$, $$ = G.$$;
  G.group('Kancelarija svaki dan', 'Канцелярия каждый день');

  /* ---------- Danas ---------- */
  var EX = {
    act: ['Aktivni predmeti', 'Активные дела', 'Broj predmeta koje vidite. Ako je predmet ograničen na tim, ostali ga ne vide ni ovde.', 'Число дел, которые вы видите. Если дело доступно только команде, остальные не увидят его и здесь.'],
    over: ['Prekoračeni rokovi', 'Просроченные сроки', 'Broj prekoračenih rokova stoji na vrhu strane, a spisak ispod. Rok ostaje tu dok ga neko ne označi kao obavljen.', 'Число просроченных сроков стоит вверху страницы, список ниже. Срок остаётся там, пока его не отметят выполненным.'],
    soon: ['Narednih 7 dana', 'Ближайшие 7 дней', 'Mejl podsetnik stiže tri dana i dan pre roka i na sam dan. Broj dana menjate u podešavanjima. Kalendar može da se poveže i sa telefonom.', 'Письмо-напоминание приходит за три дня и за день до срока и в сам день. Число дней меняется в настройках. Календарь можно подключить и к телефону.'],
    inbox: ['Prijemna pošta', 'Входящие (Prijemna pošta)', 'Akti koji čekaju obradu, najstariji prvi. Ako akt čeka danima, dobija upozorenje: možda u njemu teče rok.', 'Акты, ожидающие обработки, старые сверху. Если акт ждёт несколько дней, появляется предупреждение: возможно, по нему идёт срок.'],
    hear: ['Ročišta danas', 'Заседания сегодня', 'Vreme, sud i sudnica. Ako se dva vaša ročišta preklapaju u narednih 14 dana, videćete upozorenje.', 'Время, суд и зал. Если два ваших заседания пересекаются в ближайшие 14 дней, вы увидите предупреждение.'],
    task: ['Moji zadaci', 'Мои задачи', 'Zadaci dodeljeni vama, u svim predmetima.', 'Задачи, назначенные вам, по всем делам.']
  };
  function ln(a, b) { return '<span class="ln"><span>' + a + '</span><span>' + b + '</span></span>'; }
  function hot(k, inner) { return '<button type="button" class="hot" data-v="' + k + '" aria-pressed="' + (k === 'over') + '">' + inner + '</button>'; }
  function h4(k) { return '<strong class="hh">' + T(EX[k][0], EX[k][1]) + '</strong>'; }
  G.slide({
    id: 'danas', nav: ['Jutro u kancelariji', 'Утро в канцелярии'],
    title: ['Ujutru vidite šta gori', 'Утром видно, что срочно'],
    lead: ['Prva strana programa i jutarnji mejl govore isto: ročišta, rokovi i akti koji čekaju. Kliknite na deo ekrana da vidite šta znači.',
      'Первая страница программы и утреннее письмо говорят об одном: заседания, сроки и акты, которые ждут. Нажмите на часть экрана, чтобы узнать, что она значит.'],
    body: G.seg('dan', [['s', 'Strana „Danas“', 'Страница «Danas»'], ['m', 'Jutarnji mejl', 'Утреннее письмо']], 's', 'Prikaz', 'Вид') + '<div class="mt2" id="danBox"></div>',
    notes: [
      ['Mejl stiže u sat koji izaberete, podrazumevano u 7. Nazivi predmeta mogu da se izostave iz mejlova.', 'Письмо приходит в выбранный час, по умолчанию в 7. Названия дел можно не указывать в письмах.'],
      ['Ako mejl ne može da se isporuči, vlasnik kancelarije to vidi na strani „Danas“.', 'Если письмо не удаётся доставить, владелец канцелярии видит это на странице «Danas».'],
      ['Na telefonu glavni ekrani imaju prilagođen prikaz.', 'На телефоне у главных экранов свой вид.']
    ],
    init: function (el) {
      var box = $('#danBox', el);
      function screen() {
        G.html(box, '<div class="cols wide-l"><div class="app" id="danApp"><ul class="app-nav">' + [['Danas', 'Сегодня'], ['Kalendar', 'Календарь'], ['Predmeti', 'Дела'], ['Prijemna pošta', 'Входящие'], ['Stranke', 'Стороны'], ['Dokumenti', 'Документы'], ['Računi', 'Счета'], ['Baza znanja', 'База знаний']].map(function (x) { return '<li>' + T(x[0], x[1]) + '</li>'; }).join('') + '</ul><div class="app-main"><p><b>' + T('ponedeljak, 04.01.2027.', 'понедельник, 04.01.2027') + '</b></p>' +
          '<div class="stats">' + hot('act', '<b>23</b>' + T('aktivna predmeta', 'активных дела')) + hot('over', '<b style="color:var(--red)">1</b>' + T('prekoračen rok', 'просроченный срок')) + hot('soon', '<b>2</b>' + T('roka za 7 dana', 'срока за 7 дней')) + '</div>' +
          hot('hear', h4('hear') + ln('10:30 Jovanović, 3/2025', T('sudnica 14', 'зал 14'))) +
          hot('soon', h4('soon') + ln(T('Žalba na presudu', 'Жалоба на решение') + ', Petrović', '08.01.2027.') + ln(T('Odgovor na tužbu', 'Ответ на иск') + ', Dunav trgovina', '11.01.2027.')) +
          hot('inbox', h4('inbox') + ln(T('Poziv za ročište', 'Вызов на заседание'), T('čeka 4 dana', 'ждёт 4 дня')) + ln(T('Rešenje o troškovima', 'Определение о расходах'), T('danas', 'сегодня'))) +
          hot('task', h4('task') + ln(T('Pozvati veštaka', 'Позвонить эксперту'), '05.01.2027.')) + '</div></div><div class="card explain" id="danEx" aria-live="polite"></div></div>');
        function show(k) {
          $$('.hot', box).forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-v') === k)); });
          G.html($('#danEx', box), '<h3>' + T(EX[k][0], EX[k][1]) + '</h3><p class="mt">' + T(EX[k][2], EX[k][3]) + '</p>');
        }
        $('#danApp', box).addEventListener('click', function (e) { var b = e.target.closest('.hot'); if (b) show(b.getAttribute('data-v')); });
        show('over');
      }
      function mail() {
        G.html(box, '<div class="cols wide-l"><div class="sheet" style="font-family:var(--ui)"><p class="small">' + T('04.01.2027. u 7:00, za: adv. Ana Nikolić', '04.01.2027 в 7:00, кому: адв. Ana Nikolić') + '</p><p style="font-size:19px"><b>' + T('Pregled dana', 'Обзор дня') + '</b></p>' +
          '<p><b>' + T('Ročišta danas', 'Заседания сегодня') + '</b><br>10:30 Jovanović, 3/2025</p><p><b>' + T('Prekoračeno', 'Просрочено') + '</b><br>' + T('Dostaviti punomoćje', 'Представить доверенность') + ', 3/2025, 30.12.2026.</p><p><b>' + T('Rokovi', 'Сроки') + '</b><br>08.01.2027. ' + T('Žalba na presudu', 'Жалоба на решение') + ', Petrović<br>11.01.2027. ' + T('Odgovor na tužbu', 'Ответ на иск') + ', Dunav trgovina</p><p>' + T('Prijemna pošta: 2 akta čekaju obradu, najstariji primljen 31.12.2026.', 'Входящие: 2 акта ждут обработки, самый старый получен 31.12.2026.') + '</p></div>' +
          '<div class="card"><h3>' + T('Mejl stiže i kad nema ročišta', 'Письмо приходит, даже если заседаний нет') + '</h3><p class="mt">' + T('Dovoljno je da u Prijemnoj pošti čeka jedan akt. Po želji program dodaje i kratak AI pregled dana; to je na početku isključeno.', 'Достаточно, чтобы во «Входящих» ждал один акт. По желанию программа добавит и краткий AI-обзор дня; сначала он выключен.') + '</p></div></div>');
      }
      G.pick($('[data-seg=dan]', el), function (v) { v === 's' ? screen() : mail(); }); screen();
    }
  });

  /* ---------- telefon ---------- */
  G.slide({
    id: 'telefon', nav: ['Skener u telefonu', 'Сканер в телефоне'],
    title: ['Telefon je skener za sudske akte', 'Телефон работает как сканер для актов'],
    lead: ['Uperite kameru, sačekajte sekundu i strana je snimljena i ispravljena. Na kraju izaberete predmet i sačuvate dokument. Aplikaciju iz prodavnice ne instalirate: radi u pregledaču.',
      'Наведите камеру, подождите секунду — и страница снята и выровнена. В конце вы выбираете дело и сохраняете документ. Приложение из магазина ставить не нужно: всё работает в браузере.'],
    body: '<div class="cols"><div><div class="phone" id="ph" data-f="doc"><div class="view"><div class="hint" id="phHint"></div><div class="pg" lang="sr-Cyrl"><b>ВИШИ СУД У НОВОМ САДУ</b><br>П 218/2026<br>04.12.2026.<br><br><b>ПРЕСУДА</b><br>Усваја се тужбени захтев, па се обавезује тужени да тужиоцу исплати износ од 6.400.000,00 динара.<br><span class="stp">ВИШИ СУД<br>Нови Сад</span></div></div><div class="ctl" id="phCtl"></div></div></div>' +
      '<div class="stack"><div class="card stack"><h3>' + T('Izgled strane', 'Вид страницы') + '</h3>' + G.seg('flt', [['doc', 'Dokument', 'Документ'], ['bw', 'Crno-belo', 'Ч/б'], ['gray', 'Sivo', 'Серый'], ['orig', 'Original', 'Оригинал']], 'doc', 'Filter', 'Фильтр') + '<p class="small" id="fltT"></p></div>' +
      '<div class="card"><ul class="can">' + [['Više strana postaje jedan PDF. Redosled menjate prevlačenjem.', 'Несколько страниц становятся одним PDF. Порядок меняется перетаскиванием.'], ['Snimci se ne čuvaju u galeriji telefona.', 'Снимки не сохраняются в галерее телефона.'], ['Nema kamere ili dozvole? Uzmite fotografije iz galerije.', 'Нет камеры или доступа к ней? Возьмите снимки из галереи.'], ['Ako je priključen AI model, tekst se prepoznaje i ulazi u pretragu.', 'Если подключена AI-модель, текст распознаётся и попадает в поиск.']].map(function (x) { return '<li><span class="y">' + G.icon('<path d="M5 12l5 5 9-10"/>') + '</span><span>' + T(x[0], x[1]) + '</span></li>'; }).join('') + '</ul></div></div></div>',
    notes: [
      ['Safari na iPhone-u i Chrome na Android-u. Ručno smo proverili iPhone 12; Android telefon još nismo.', 'Safari на iPhone и Chrome на Android. Вручную проверен iPhone 12, телефон с Android — пока нет.'],
      ['Glava može da se doda na početni ekran telefona i otvara se kao aplikacija.', 'Glava можно добавить на домашний экран, и она откроется как приложение.'],
      ['Za rad je potrebna internet veza sa vašim serverom.', 'Для работы нужна связь с вашим сервером.']
    ],
    init: function (el) {
      var ph = $('#ph', el), tm = [], FT = { doc: ['Ravnomerno svetlo i beo papir, pečat ostaje u boji.', 'Ровный свет и белая бумага, печать остаётся цветной.'], bw: ['Samo crno i belo, za čitak tekst.', 'Только чёрное и белое, чтобы текст читался легко.'], gray: ['Nijanse sive, bez boje.', 'Оттенки серого, без цвета.'], orig: ['Snimak kakav jeste, samo ispravljen.', 'Снимок как есть, только выровненный.'] };
      function hint(sr, ru) { G.html($('#phHint', el), T(sr, ru)); }
      function idle() {
        tm.forEach(clearTimeout); tm = []; ph.className = 'phone'; hint('Pritisnite krug: kamera traži list i snima sama', 'Нажмите круг: камера найдёт лист и снимет сама');
        $('#phCtl', el).innerHTML = '<button type="button" class="shutter"' + G.aria('Uperi kameru na list', 'Навести камеру на лист') + '></button>';
      }
      function later(f, ms) { tm.push(setTimeout(f, G.reduce ? 0 : ms)); }
      $('#phCtl', el).addEventListener('click', function (e) {
        if (!e.target.closest('button')) return;
        if (ph.classList.contains('saved')) { idle(); $('.shutter', el).focus(); return; }
        if (ph.classList.contains('shot')) { ph.classList.add('saved'); hint('Sačuvano u predmetu 12/2026, jedan PDF', 'Сохранено в деле 12/2026, один PDF'); G.html($('#phCtl', el), '<button type="button" class="btn">' + T('Snimi iz početka', 'Снять заново') + '</button>'); $('#phCtl button', el).focus(); return; }
        if (ph.classList.contains('find')) return;
        ph.classList.add('find'); hint('List je pronađen', 'Лист найден');
        later(function () { ph.classList.add('hold'); hint('Ne pomerajte telefon', 'Не двигайте телефон'); }, 800);
        later(function () {
          ph.classList.add('shot'); hint('Strana 1 je snimljena', 'Страница 1 снята');
          var had = document.activeElement && document.activeElement.classList.contains('shutter');
          G.html($('#phCtl', el), '<button type="button" class="btn">' + T('Gotovo: u predmet 12/2026', 'Готово: в дело 12/2026') + '</button>'); if (had) $('#phCtl button', el).focus();
        }, 1900);
      });
      function flt(v) { ph.setAttribute('data-f', v); G.html($('#fltT', el), T(FT[v][0], FT[v][1])); }
      G.pick($('[data-seg=flt]', el), flt); flt('doc'); idle();
    }
  });

  /* ---------- pravna baza ---------- */
  var ED = [
    ['2019-01-01', '„Sl. glasnik RS“ 10/2019', 'Zahtev se podnosi u roku od 30 dana.', 'Срок подачи: 30 дней.'],
    ['2023-07-01', '„Sl. glasnik RS“ 51/2023', 'Zahtev se podnosi u roku od 15 dana, pisano ili elektronski.', 'Срок подачи: 15 дней, письменно или в электронном виде.'],
    ['2026-03-01', '„Sl. glasnik RS“ 8/2026', 'Zahtev se podnosi u roku od 8 dana, elektronski.', 'Срок подачи: 8 дней, в электронном виде.']
  ];
  var FLOW = [
    ['Pitanje i datum', 'Вопрос и дата', 'Pitate običnom rečenicom i birate dan na koji vas zanima pravo.', 'Вы спрашиваете обычным предложением и выбираете день, на который нужен ответ.'],
    ['Pretraga', 'Поиск', 'Program nalazi pasuse u bazi: propise u redakciji koja važi tog dana, sudske odluke i mišljenja. Ako nema ničega, model se i ne poziva.', 'Программа находит абзацы в базе: законы в редакции на этот день, судебные решения и мнения. Если ничего не найдено, модель не вызывается.'],
    ['Odgovor', 'Ответ', 'Model piše odgovor samo iz nađenih pasusa. Uz svaku tvrdnju mora da navede citat.', 'Модель пишет ответ только по найденным абзацам. К каждому утверждению она обязана привести цитату.'],
    ['Provera citata', 'Проверка цитат', 'Citat mora doslovno da postoji u izvoru. Tvrdnja sa pogrešnim citatom se briše.', 'Цитата должна дословно быть в источнике. Утверждение с неверной цитатой удаляется.'],
    ['Druga ocena', 'Вторая оценка', 'Model posebno ocenjuje da li citat podržava tvrdnju; ako ne, tvrdnja otpada. To je ocena modela, ne pravna provera. Poslednju reč ima advokat.', 'Модель отдельно оценивает, подкрепляет ли цитата утверждение; если нет, оно удаляется. Это оценка модели, а не юридическая проверка. Последнее слово за адвокатом.']
  ];
  G.slide({
    id: 'pravna-baza', nav: ['Pravna baza', 'Правовая база'],
    title: ['Propis na dan koji vam treba', 'Закон в редакции на нужный день'],
    lead: ['Na stari slučaj često se primenjuje stara redakcija. Promenite datum i pogledajte kako se menja isti član izmišljenog zakona.',
      'К старому делу часто применяется старая редакция. Измените дату и посмотрите, как меняется одна и та же статья вымышленного закона.'],
    body: '<div class="cols"><div class="card stack"><label class="field">' + T('Pravo na dan', 'Право на дату') + '<input type="date" id="pbD" value="2026-12-24"></label><input type="range" id="pbR" min="2019" max="2026" step="1"' + G.aria('Godina', 'Год') + ' value="2026"><div class="row small" style="justify-content:space-between"><span>2019</span><span>2026</span></div></div><div class="sheet" id="pbS" aria-live="polite"></div></div>' +
      '<h3 class="mt2">' + T('Kako nastaje odgovor na pravno pitanje', 'Как получается ответ на правовой вопрос') + '</h3><div class="flow mt" id="pbF">' + FLOW.map(function (f, i) { return '<button type="button" data-v="' + i + '" aria-pressed="' + (i === 0) + '"><b>' + (i + 1) + '</b>' + T(f[0], f[1]) + '</button>'; }).join('') + '</div><p class="msg mt" id="pbT" aria-live="polite"></p>',
    notes: [
      ['U bazu ulaze propisi, sudske odluke, mišljenja i sopstveni materijali kancelarije. Baza se još puni i nije zamena za velike komercijalne baze.', 'В базе — законы, судебные решения, мнения и собственные материалы канцелярии. База ещё наполняется и не заменяет большие коммерческие базы.'],
      ['Ispod odgovora piše do kog datuma je baza ažurna.', 'Под ответом указано, на какую дату база актуальна.'],
      ['Ako izvori ne odgovaraju na pitanje, piše „Nema dovoljno izvora“.', 'Если источники не отвечают на вопрос, программа пишет «Недостаточно источников».']
    ],
    init: function (el) {
      var d = $('#pbD', el), r = $('#pbR', el);
      function draw() {
        if (!d.value) return; var e = null, nx = null; ED.forEach(function (x) { if (x[0] <= d.value) e = x; else if (!nx) nx = x; });
        function f(s) { return s.split('-').reverse().join('.') + '.'; }
        G.html($('#pbS', el), '<span class="stamp-demo">' + T('izmišljen zakon', 'вымышленный закон') + '</span><h4 style="letter-spacing:0">' + T('Član 12', 'Статья 12 (član 12)') + '</h4>' + (e ? '<p class="fade" lang="sr-Latn">' + e[2] + '</p><p class="l-ru" lang="ru"><i>' + e[3] + '</i></p><p class="small" style="font-family:var(--ui)">' + T('Redakcija važi od ', 'Редакция действует с ') + f(e[0]) + (nx ? T(' do početka primene sledeće, ', ' до следующей, ') + f(nx[0]) : '') + ', <span lang="sr-Latn">' + e[1] + '</span></p>' : '<p>' + T('Tog dana zakon još nije važio.', 'В этот день закон ещё не действовал.') + '</p>'));
      }
      d.addEventListener('input', function () { var y = +d.value.slice(0, 4); if (y >= 2019 && y <= 2026) r.value = y; draw(); });
      r.addEventListener('input', function () { var t = d.value ? d.value.slice(4) : '-12-24'; d.value = r.value + (t === '-02-29' ? '-02-28' : t); draw(); });
      function step(v) { G.html($('#pbT', el), T(FLOW[v][2], FLOW[v][3])); }
      G.pick($('#pbF', el), step); step(0); draw();
    }
  });

  /* ---------- poverljivost ---------- */
  var CL = [['Javno', 'Публично'], ['Interno', 'Для служебного пользования'], ['Poverljivo', 'Конфиденциально'], ['Strogo poverljivo', 'Строго конфиденциально']];
  var PR = [
    { n: ['Lokalni model', 'Локальная модель'], d: ['Radi na serveru kancelarije, tekst ne izlazi iz njene mreže', 'Работает на сервере канцелярии, текст не покидает её сеть'], max: 3, local: 1 },
    { n: ['Oblak u EU, sa svim garancijama', 'Облако в ЕС со всеми гарантиями'], d: ['Ugovor o obradi podataka, zabrana obuke, podaci se ne zadržavaju', 'Договор об обработке данных, запрет обучения, данные не хранятся'], max: 2 },
    { n: ['Oblak sa ugovorom', 'Облако с договором'], d: ['Ugovor i zabrana obuke, ali se podaci privremeno zadržavaju', 'Договор и запрет обучения, но данные временно хранятся'], max: 1 },
    { n: ['Oblak bez ugovora', 'Облако без договора'], d: ['Nema ugovora o obradi podataka', 'Договора об обработке данных нет'], max: 0 }
  ];
  G.slide({
    id: 'poverljivost', nav: ['Poverljivost i AI', 'Конфиденциальность и AI'],
    title: ['Stepen poverljivosti odlučuje kojem modelu ide tekst', 'Степень конфиденциальности решает, какой модели уйдёт текст'],
    lead: ['Stepen određuje advokat, za predmet ili dokument. Program pre svakog poziva proverava kome tekst sme da ode i pogrešan put ne dozvoljava.',
      'Степень задаёт адвокат: для дела или документа. Перед каждым вызовом программа проверяет, кому можно отправить текст, и неверный путь не пропускает.'],
    body: '<div class="row" style="gap:18px"><div><p class="small" style="margin-bottom:6px">' + T('Stepen poverljivosti', 'Степень конфиденциальности') + '</p>' + G.seg('cls', CL.map(function (c, i) { return [String(i), c[0], c[1]]; }), '2', 'Stepen poverljivosti', 'Степень конфиденциальности') + '</div><div><p class="small" style="margin-bottom:6px">' + T('Gde Glava radi', 'Где работает Glava') + '</p>' + G.seg('mod', [['l', 'Kod vas, samo lokalno', 'У вас, только локально'], ['h', 'Kod vas, i sa oblakom', 'У вас, и с облаком'], ['c', 'U oblaku', 'В облаке']], 'h', 'Način rada', 'Режим') + '</div></div><p class="msg mt2" id="cvT" aria-live="polite"></p><div class="cols mt" id="cvP"></div>',
    notes: [
      ['Pravila provajdera računaju se iz njegovih garancija. Vlasnik kancelarije može da ih promeni, uz obrazloženje koje ostaje u dnevniku.', 'Допуск провайдера вычисляется из его гарантий. Владелец канцелярии может его изменить, но с объяснением, которое останется в журнале.'],
      ['Podaci svake kancelarije stoje u posebnoj šemi baze.', 'Данные каждой канцелярии хранятся в отдельной схеме базы.'],
      ['Bez priključenog modela rade predmeti, rokovi, troškovnik i računi, ali ne i čitanje skenova i AI odgovori.', 'Без подключённой модели работают дела, сроки, расходы и счета, но не чтение сканов и не ответы AI.']
    ],
    init: function (el) {
      var c = 2, m = 'h';
      function draw() {
        var n = 0;
        G.html($('#cvP', el), PR.map(function (p) {
          var why = m === 'l' && !p.local ? ['režim dozvoljava samo lokalne modele', 'режим допускает только локальные модели'] : m === 'c' && p.local ? ['u oblaku ga nema dok ga operater posebno ne priključi', 'в облаке её нет, пока оператор не подключит отдельно'] : c > p.max ? ['garancije nisu dovoljne za ovaj stepen', 'гарантий недостаточно для этой степени'] : null;
          if (!why) n++;
          return '<div class="prov' + (why ? ' no' : '') + '"><h3>' + T(p.n[0], p.n[1]) + '</h3><span class="tag ' + (why ? 'bad' : 'ok') + '">' + (why ? T('ne sme', 'нельзя') : T('sme', 'можно')) + '</span><p>' + (why ? T('Razlog: ' + why[0], 'Причина: ' + why[1]) : T(p.d[0], p.d[1])) + '</p></div>';
        }).join(''));
        var t = $('#cvT', el); t.className = 'msg mt2 ' + (n ? 'ok' : 'warn');
        G.html(t, n ? T('Tekst sa oznakom „' + CL[c][0] + '“ ' + (n === 1 ? 'sme da obradi ' : 'smeju da obrade ') + n + ' od 4 modela.', 'Текст со степенью «' + CL[c][1] + '» ' + (n === 1 ? 'может' : 'могут') + ' обработать ' + n + ' из 4 моделей.') : T('Nijedan model ne sme da primi ovaj tekst. AI odbija posao i kaže zašto, a predmet i dalje vodite bez njega.', 'Ни одна модель не может получить этот текст. AI откажется и объяснит почему, а дело можно вести и без него.'));
      }
      G.pick($('[data-seg=cls]', el), function (v) { c = +v; draw(); }); G.pick($('[data-seg=mod]', el), function (v) { m = v; draw(); }); draw();
    }
  });

  /* ---------- dnevnik ---------- */
  var LOG = [['08:14', 'Ana Nikolić', 'potvrdila rok za žalbu, 12/2026', 'подтвердила срок на жалобу, 12/2026'], ['09:02', 'Petar Simić', 'otvorio dokument „Presuda“, 12/2026', 'открыл документ «Presuda», 12/2026'], ['09:40', 'Ana Nikolić', 'izdala račun 14/2026', 'выпустила счёт 14/2026'], ['10:05', 'Mila Kostić', 'izvezla predmet 3/2025', 'экспортировала дело 3/2025']];
  var ROLES = {
    v: { n: ['Vlasnik', 'Владелец'], y: [['Sve što i advokat', 'Всё, что и адвокат'], ['Korisnici, uloge i podešavanja', 'Пользователи, роли и настройки'], ['AI provajderi, modeli i budžeti', 'Провайдеры AI, модели и бюджеты'], ['Dnevnik i njegov izvoz', 'Журнал и его экспорт'], ['Rokovi čuvanja i brisanje', 'Сроки хранения и удаление']], n_: [] },
    a: { n: ['Advokat', 'Адвокат'], y: [['Otvara predmete i proverava sukob interesa', 'Открывает дела и проверяет конфликт интересов'], ['Potvrđuje rokove', 'Подтверждает сроки'], ['Koristi AI', 'Пользуется AI'], ['Uređuje šablone, označava dokument kao proveren', 'Ведёт шаблоны, отмечает документ проверенным'], ['Izdaje račune', 'Выпускает счета']], n_: [['Podešavanja i dnevnik', 'Настройки и журнал']] },
    p: { n: ['Pripravnik', 'Стажёр'], y: [['Otvara predmete i proverava sukob interesa', 'Открывает дела и проверяет конфликт интересов'], ['Potvrđuje rokove', 'Подтверждает сроки'], ['Koristi AI i pravi dokumente iz šablona', 'Пользуется AI и создаёт документы из шаблонов'], ['Upisuje svoje vreme', 'Записывает своё время']], n_: [['Računi', 'Счета'], ['Oznaka „proverio advokat“', 'Отметка «проверено адвокатом»'], ['Podešavanja i dnevnik', 'Настройки и журнал']] },
    s: { n: ['Asistent', 'Помощник'], y: [['Stranke, kalendar i delovodnik', 'Стороны, календарь и деловодник'], ['Prijemna pošta i dokumenti', 'Входящие и документы'], ['Pravi dokumente iz šablona, čita pravnu bazu', 'Создаёт документы из шаблонов, читает правовую базу'], ['Priprema nacrte računa, upisuje vreme', 'Готовит черновики счетов, записывает время']], n_: [['Otvaranje predmeta', 'Открытие дел'], ['Potvrda rokova', 'Подтверждение сроков'], ['AI bez dozvole vlasnika', 'AI без разрешения владельца'], ['Izdavanje računa', 'Выпуск счетов']] }
  };
  G.slide({
    id: 'dnevnik', nav: ['Ko je šta uradio', 'Кто что сделал'],
    title: ['Izmenu dnevnika program primeti', 'Изменение журнала программа заметит'],
    lead: ['Svaki zapis nosi otisak prethodnog, kao karike lanca. Izmenite jedan red i pogledajte šta se desi. Otisci na slajdu računaju se zaista (SHA-256).',
      'Каждая запись несёт отпечаток предыдущей, как звенья цепи. Измените одну строку и посмотрите, что произойдёт. Отпечатки на слайде считаются по-настоящему (SHA-256).'],
    body: G.seg('dn', [['l', 'Dnevnik', 'Журнал'], ['r', 'Uloge', 'Роли']], 'l', 'Prikaz', 'Вид') + '<div class="mt2" id="dnBox"></div>',
    notes: [
      ['Otisak se jednom dnevno upisuje i van baze, pa se vidi i kad neko obriše starije zapise.', 'Отпечаток раз в сутки записывается и вне базы, поэтому видно и удаление более старых записей.'],
      ['Prijava u dva koraka: lozinka i kod iz aplikacije u telefonu.', 'Вход в два шага: пароль и код из приложения в телефоне.'],
      ['Zabrana brisanja zaustavlja uništavanje spisa dok traje spor ili provera.', 'Запрет удаления не даёт уничтожить материалы, пока идёт спор или проверка.']
    ],
    init: function (el) {
      var box = $('#dnBox', el), bad = -1, orig = [];
      function sha(s) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }
      function chain(i0) { /* otisci ispravnog, odnosno izmenjenog lanca */
        return LOG.reduce(function (p, r, i) { return p.then(function (a) { return sha((a[i - 1] || '0') + r[0] + r[1] + r[2] + (i === i0 ? '!' : '')).then(function (h) { a.push(h); return a; }); }); }, Promise.resolve([]));
      }
      function log(back) {
        Promise.all([chain(-1), chain(bad)]).then(function (res) {
          orig = res[0]; var now = res[1];
          G.html(box, '<div class="cols wide-l"><div class="chain">' + LOG.map(function (r, i) {
            var br = bad >= 0 && i >= bad;
            return '<div class="link' + (br ? ' bad' : '') + '"><span><b>' + r[0] + '</b> ' + r[1] + ' ' + (i === bad ? '<s>' + T(r[2], r[3]) + '</s> ' + T('(izmenjeno)', '(изменено)') : T(r[2], r[3])) + '</span>' + (bad < 0 ? '<button type="button" data-i="' + i + '"' + G.aria('Izmeni zapis ' + (i + 1), 'Изменить запись ' + (i + 1)) + '>' + T('izmeni', 'изменить') + '</button>' : '<span></span>') + '<code>' + now[i].slice(0, 32) + '…' + (br ? ' ≠ ' + orig[i].slice(0, 8) + '…' : '') + '</code></div>';
          }).join('') + '</div><div class="stack" aria-live="polite">' + (bad < 0 ? '<p class="msg ok"><b>' + T('Lanac je ispravan.', 'Цепь в порядке.') + '</b><br>' + T('Svaki otisak odgovara zapisu.', 'Каждый отпечаток соответствует записи.') + '</p><p>' + T('Pritisnite „izmeni“ pored bilo kog reda.', 'Нажмите «изменить» рядом с любой строкой.') + '</p>'
            : '<p class="msg bad"><b>' + T('Lanac je prekinut od zapisa ' + (bad + 1) + '.', 'Цепь прервана с записи ' + (bad + 1) + '.') + '</b><br>' + T('Novi otisak se ne slaže sa sačuvanim, a ni otisci posle njega.', 'Новый отпечаток не совпадает с сохранённым, и все следующие тоже.') + '</p><button type="button" class="btn" id="dnBack">' + T('Vrati zapis', 'Вернуть запись') + '</button>') + '</div></div>');
          if (bad >= 0) $('#dnBack', box).focus({ preventScroll: true }); else if (back) $('[data-i]', box).focus({ preventScroll: true });
        });
      }
      function roles() {
        G.html(box, G.seg('rl', Object.keys(ROLES).map(function (k) { return [k, ROLES[k].n[0], ROLES[k].n[1]]; }), 'v', 'Uloga', 'Роль') + '<div class="card mt" id="rlO" aria-live="polite"></div>');
        function one(k) {
          var r = ROLES[k];
          G.html($('#rlO', box), '<ul class="can">' + r.y.map(function (x) { return '<li><span class="y">' + G.icon('<path d="M5 12l5 5 9-10"/>') + '</span><span>' + T(x[0], x[1]) + '</span></li>'; }).join('') + r.n_.map(function (x) { return '<li class="no"><span class="n">' + G.icon('<path d="M7 7l10 10M17 7L7 17"/>') + '</span><span>' + T(x[0] + ': ne', x[1] + ': нет') + '</span></li>'; }).join('') + '</ul>');
        }
        G.pick($('[data-seg=rl]', box), one); one('v');
      }
      box.addEventListener('click', function (e) {
        var b = e.target.closest('[data-i]'); if (b) { bad = +b.getAttribute('data-i'); log(); }
        if (e.target.closest('#dnBack')) { bad = -1; log(true); }
      });
      G.pick($('[data-seg=dn]', el), function (v) { v === 'l' ? log() : roles(); }); log();
    }
  });
})();
