/* Sve funkcije i plan razvoja. */
(function () {
  'use strict';
  var T = G.T, $ = G.$, $$ = G.$$;
  G.group('Celina i planovi', 'Целиком и планы');

  /* [id, sr, ru, objašnjenje sr, objašnjenje ru] */
  var PLAN = [
    { k: 'soon', n: ['Uskoro', 'Скоро'], s: ['Ono što kancelariji treba u prvoj nedelji rada', 'То, что нужно канцелярии в первую неделю работы'], items: [
      ['ishod', 'Ishod ročišta', 'Исход заседания', 'Jednim unosom upisujete šta je bilo, sledeći datum i stavku troškovnika.', 'Одной записью вносятся итог, следующая дата и строка расходов.'],
      ['sudovi', 'Promena suda za više predmeta odjednom', 'Смена суда сразу для многих дел', 'Za slučaj kada se nadležnost sudova promeni.', 'На случай, когда меняется подсудность.'],
      ['veze', 'Povezani predmeti', 'Связанные дела', 'Parnica i izvršenje ili više sporova istog klijenta, jedan pored drugog.', 'Иск и исполнение или несколько споров одного клиента рядом.'],
      ['podneto', '„Podneto“ sa dokazom', '«Подано» с доказательством', 'Rok se zatvara uz potvrdu o prijemu ili predaji pošti.', 'Срок закрывается с подтверждением приёма или отправки почтой.'],
      ['sudrok', 'Rok koji odredi sud', 'Срок, назначенный судом', 'Upišete broj dana iz rešenja, program računa datum.', 'Вы вносите число дней из определения, программа считает дату.'],
      ['pravila', 'Nova pravila rokova', 'Новые правила сроков', 'Ustavna žalba, radni sporovi, prekršaji i drugi postupci.', 'Конституционная жалоба, трудовые споры, правонарушения и другие производства.'],
      ['trazi', 'Predmet iz akta', 'Дело из акта', 'Pretraga predmeta po stranci i otvaranje predmeta pravo iz primljenog akta.', 'Поиск дел по стороне и открытие дела прямо из полученного акта.']
    ] },
    { k: 'next', n: ['Zatim', 'Затем'], s: ['Novac, tarifa i naplata', 'Деньги, тариф и взыскание'], items: [
      ['sef', 'E-fakture preko SEF-a', 'Электронные счета через SEF', 'Slanje računa u državni sistem iz Glave.', 'Отправка счёта в государственную систему прямо из Glava.'],
      ['kamata', 'Zakonska zatezna kamata', 'Проценты за просрочку (zatezna kamata)', 'Obračun po važećim stopama za svaki period.', 'Расчёт по действовавшим ставкам за каждый период.'],
      ['tarifa', 'Ostale osnove tarife i taksi', 'Остальные основания тарифа и пошлин', 'Prekršaji, sastavljanje ugovora, Ustavni sud; takse na odluku, poravnanje i odgovor na žalbu.', 'Правонарушения, составление договоров, Конституционный суд; пошлины за решение, мировое соглашение и ответ на жалобу.'],
      ['sluzbena', 'Odbrana po službenoj dužnosti i besplatna pravna pomoć', 'Защита по назначению и бесплатная правовая помощь', 'Poseban obračun za ove predmete.', 'Отдельный расчёт для таких дел.'],
      ['novac', 'Knjiga novca klijenta', 'Книга денег клиента', 'Šta je klijent dao za takse i troškove i na šta je potrošeno.', 'Сколько клиент дал на пошлины и расходы и на что они ушли.'],
      ['opomena', 'Opomena iz računa', 'Претензия из счёта', 'Neplaćen račun postaje opomena bez prekucavanja.', 'Неоплаченный счёт становится претензией без перепечатывания.'],
      ['registar', 'Spisak računa u Excel-u', 'Реестр счетов в Excel', 'Za knjigovođu, za izabrani period.', 'Для бухгалтера, за выбранный период.'],
      ['ugovor', 'Ugovor o honoraru', 'Договор о гонораре', 'Šablon ugovora i dogovorene satnice već postoje; dolazi ugovor kao zapis u predmetu.', 'Шаблон договора и согласованные ставки уже есть; появится договор как запись в деле.'],
      ['naplata', 'Dosuđeno i naplaćeno', 'Присуждено и взыскано', 'Koliko je sud dosudio i koliko je zaista stiglo.', 'Сколько присудил суд и сколько действительно получено.']
    ] },
    { k: 'later', n: ['Kasnije', 'Позже'], s: ['Uređenje velikog broja predmeta', 'Порядок при большом числе дел'], items: [
      ['punom', 'Evidencija punomoćja', 'Учёт доверенностей', 'Ko je koga ovlastio i do kada.', 'Кто кого уполномочил и до какого срока.'],
      ['konsult', 'Konsultacije u proveri sukoba', 'Консультации в проверке конфликта', 'I onaj ko je samo pitao za savet ulazi u proveru.', 'В проверку попадёт и тот, кто только спрашивал совета.'],
      ['protivnik', 'Advokat protivne strane', 'Адвокат противной стороны', 'Ko zastupa drugu stranu i u kojim predmetima.', 'Кто представляет другую сторону и в каких делах.'],
      ['zamena', 'Zamena na odmoru', 'Замена на время отпуска', 'Privremena ili trajna predaja svih predmeta drugom advokatu.', 'Временная или постоянная передача всех дел другому адвокату.'],
      ['drugi', 'Drugi par očiju za važne rokove', 'Вторая проверка важных сроков', 'Kritičan rok potvrđuju dve osobe.', 'Критичный срок подтверждают два человека.'],
      ['zastar', 'Zastarelost', 'Исковая давность', 'Upozorenje pre nego što potraživanje zastari.', 'Предупреждение до истечения давности.'],
      ['arhiva', 'Arhivska knjiga', 'Архивная книга', 'Završeni predmeti u propisanom obliku.', 'Завершённые дела в установленной форме.'],
      ['pismo', 'Pismo klijentu iz predmeta', 'Письмо клиенту из дела', 'Obaveštenje o stanju predmeta bez prelaska u drugi program.', 'Сообщение о ходе дела без перехода в другую программу.'],
      ['sabloni', 'Više šablona', 'Больше шаблонов', 'Nove vrste podnesaka i ugovora.', 'Новые виды процессуальных документов и договоров.'],
      ['dobit', 'Isplativost predmeta', 'Прибыльность дела', 'Uloženo vreme pored naplaćenog iznosa.', 'Затраченное время рядом с полученной суммой.'],
      ['aml', 'Kartica za sprečavanje pranja novca', 'Карточка по борьбе с отмыванием денег', 'Podaci o klijentu koje zakon traži, na jednom mestu.', 'Сведения о клиенте, которых требует закон, в одном месте.'],
      ['ekrani', 'Još ekrana za telefon', 'Больше экранов для телефона', 'Sledeći delovi programa u prikazu za mali ekran.', 'Следующие разделы программы в виде для маленького экрана.']
    ] }
  ];

  /* ono što radi danas */
  var F = [
    [['Predmeti i stranke', 'Дела и стороны'], [
      ['Upisnik stranaka', 'Реестр сторон', 'Fizička i pravna lica, sa svim predmetima u kojima se pojavljuju.', 'Физические и юридические лица со всеми делами, где они встречаются.'],
      ['Provera sukoba interesa', 'Проверка конфликта интересов', 'Po imenu, JMBG-u, PIB-u i matičnom broju, u oba pisma i u većini padeža.', 'По имени, JMBG, PIB и матичному номеру, в обеих письменностях и в большинстве падежей.'],
      ['Delovodnik', 'Деловодник', 'Primljena i poslata pismena po rednom broju, sa advokatom i ranijim brojem iz stare knjige.', 'Входящие и исходящие документы по порядку, с адвокатом и прежним номером из старой книги.'],
      ['Uvoz predmeta iz Excel-a', 'Импорт дел из Excel', 'Predmeti i stranke iz našeg obrasca, sa proverom i pregledom pre upisa. Uvoz možete da poništite sedam dana; ostaju predmeti na kojima se već radilo.', 'Дела и стороны из нашего образца, с проверкой и просмотром до записи. Импорт можно отменить в течение семи дней; дела, с которыми уже работали, останутся.'],
      ['Instance', 'Инстанции', 'Novi sud i novi broj, a stari ostaju u istoriji i u pretrazi.', 'Новый суд и новый номер, а старые остаются в истории и в поиске.'],
      ['Mirovanje i zatvaranje', 'Приостановка и закрытие', 'Pre zatvaranja program pokazuje otvorene rokove, račune i nefakturisan rad.', 'Перед закрытием программа показывает открытые сроки, счета и невыставленную работу.'],
      ['Predmet vidi samo tim', 'Дело видит только команда', 'Vide ga tim i vlasnik kancelarije. Ostali ne vide ni naziv.', 'Его видят команда и владелец канцелярии. Остальные не видят даже названия.']
    ]],
    [['Rokovi i kalendar', 'Сроки и календарь'], [
      ['Kalkulator rokova', 'Калькулятор сроков', '33 pravila iz ZPP, ZKP, ZUP, ZUS i ZIO, sa praznicima i načinima dostavljanja.', '33 правила из ZPP, ZKP, ZUP, ZUS и ZIO, с праздниками и способами вручения.'],
      ['Protokol obračuna', 'Протокол расчёта', 'Svaki korak piše uz rok, sa članom zakona.', 'Каждый шаг записан рядом со сроком, со статьёй закона.'],
      ['Ročišta i zadaci', 'Заседания и задачи', 'Upozorenje kada se dva vaša ročišta preklapaju.', 'Предупреждение, если два ваших заседания пересекаются.'],
      ['Rok pre ročišta', 'Срок до заседания', 'Kada poziv suda traži nešto najkasnije N dana pre ročišta, datum se računa unazad.', 'Когда вызов суда требует чего-то не позднее N дней до заседания, дата считается назад.'],
      ['Upozorenje na spor male vrednosti', 'Предупреждение о споре малой стоимости', 'Ako vrednost spora ukazuje na kraći rok, program to pokazuje. Rok ne menja sam.', 'Если цена иска указывает на более короткий срок, программа об этом говорит. Сам срок она не меняет.'],
      ['Podsetnici i jutarnji mejl', 'Напоминания и утреннее письмо', 'Podsetnik ide odgovornom licu i vodećem advokatu predmeta.', 'Напоминание получают ответственный и ведущий адвокат дела.'],
      ['Kalendar u telefonu', 'Календарь в телефоне', 'Pretplata za Google, Apple ili Outlook kalendar.', 'Подписка для календаря Google, Apple или Outlook.']
    ]],
    [['Dokumenti', 'Документы'], [
      ['Slaganje strana', 'Сборка из страниц', 'Fotografije, skenovi i PDF postaju jedan dokument; strane se okreću i premeštaju.', 'Снимки, сканы и PDF становятся одним документом; страницы можно повернуть и переставить.'],
      ['Skener u telefonu', 'Сканер в телефоне', 'Traži list, sam snima i ispravlja stranu.', 'Находит лист, сам снимает и выравнивает страницу.'],
      ['Prepoznavanje teksta', 'Распознавание текста', 'Ćirilica i latinica, sa AI modelom koji izabere kancelarija. Bez njega se skenovi čuvaju, ali se ne čitaju.', 'Кириллица и латиница, моделью, которую выбрала канцелярия. Без неё сканы хранятся, но не читаются.'],
      ['Pretraga', 'Поиск', 'Po tekstu svih dokumenata, u oba pisma.', 'По тексту всех документов, в обеих письменностях.'],
      ['Prijemna pošta', 'Входящие (Prijemna pošta)', 'Akti stižu otpremanjem, skenerom ili iz mejla kancelarije.', 'Акты приходят загрузкой, со сканера или из почты канцелярии.'],
      ['Korpa', 'Корзина', 'Obrisan dokument može da se vrati dok ne istekne rok korpe.', 'Удалённый документ можно вернуть, пока не истёк срок корзины.'],
      ['Čuvanje, zabrana brisanja, izvoz', 'Хранение, запрет удаления, экспорт', 'Rokovi čuvanja po vrsti dokumenta, „Čuva se trajno“, ZIP celog predmeta.', 'Сроки хранения по видам документов, «Хранится бессрочно», ZIP всего дела.']
    ]],
    [['AI sa izvorima', 'AI с источниками'], [
      ['Rezime, hronologija, pitanja', 'Резюме, хронология, вопросы', 'Uz tvrdnju stoji citat iz dokumenta i broj strane.', 'У утверждения есть цитата из документа и номер страницы.'],
      ['Rekviziti iz akta', 'Реквизиты из акта', 'Sud, broj, datum i stranke kao predlog koji potvrđujete.', 'Суд, номер, дата и стороны как предложение, которое вы подтверждаете.'],
      ['Nacrt obrazloženja', 'Черновик обоснования', 'Iz dokumenata koje izaberete, sa oznakom AI.', 'По выбранным вами документам, с пометкой AI.'],
      ['Izbor modela i budžet', 'Выбор модели и бюджет', 'Lokalni modeli ili oblak, po stepenu poverljivosti; granice potrošnje.', 'Локальные модели или облако, по степени конфиденциальности; пределы расходов.']
    ]],
    [['Pravna baza', 'Правовая база'], [
      ['Redakcija na dan', 'Редакция на дату', 'Tekst člana kakav je važio izabranog dana.', 'Текст статьи, действовавший в выбранный день.'],
      ['Odgovor na pravno pitanje', 'Ответ на правовой вопрос', 'Sa doslovnim citatima i drugom ocenom modela.', 'С дословными цитатами и второй оценкой модели.'],
      ['Provera normi u nacrtu', 'Проверка норм в черновике', 'Da li član postoji u redakciji koja važi na dan.', 'Есть ли статья в редакции, действующей на дату.'],
      ['Odluke, mišljenja i vaši materijali', 'Решения, мнения и ваши материалы', 'Sopstveni materijali ostaju samo u vašoj kancelariji.', 'Собственные материалы видит только ваша канцелярия.']
    ]],
    [['Novac', 'Деньги'], [
      ['Troškovnik', 'Troškovnik (перечень расходов)', 'Advokatska tarifa, sudske takse, dogovorena cena i zahtev za naknadu.', 'Адвокатский тариф, пошлины, согласованная цена и требование о возмещении.'],
      ['Računi', 'Счета', 'Račun, predračun, avans, mesečni paušal i storno, sa PDF-om i NBS IPS QR kodom.', 'Счёт, предварительный счёт, аванс, ежемесячный паушал и сторно, с PDF и кодом NBS IPS QR.'],
      ['Vreme', 'Время', 'Štoperica ili ručni upis, pa u račun.', 'Таймер или ручной ввод, затем в счёт.'],
      ['Uplate i dugovanja', 'Оплаты и долги', 'Delimične uplate, podsetnici klijentu, pregled po danima kašnjenja.', 'Частичные оплаты, напоминания клиенту, обзор по дням просрочки.'],
      ['Računi za ceo mesec', 'Счета за весь месяц', 'Za sve predmete odjednom, uz slanje klijentu mejlom.', 'По всем делам сразу, с отправкой клиенту письмом.'],
      ['Klijenti iz inostranstva', 'Клиенты из-за границы', 'Podaci stranog klijenta na računu.', 'Данные иностранного клиента в счёте.']
    ]],
    [['Šabloni i izveštaji', 'Шаблоны и отчёты'], [
      ['Word šabloni', 'Шаблоны Word', 'Devet početnih dokumenata ili vaši; DOCX i PDF/A.', 'Девять начальных документов или ваши; DOCX и PDF/A.'],
      ['Ćirilica i latinica', 'Кириллица и латиница', 'Isti šablon daje dokument na oba pisma.', 'Один шаблон даёт документ в обеих письменностях.'],
      ['Izveštaji', 'Отчёты', 'Pet gotovih izveštaja za kancelariju i klijenta.', 'Пять готовых отчётов для канцелярии и клиента.']
    ]],
    [['Bezbednost i rad', 'Безопасность и работа'], [
      ['Vaš server ili oblak', 'Ваш сервер или облако', 'Podaci svake kancelarije su u posebnoj šemi baze.', 'Данные каждой канцелярии в отдельной схеме базы.'],
      ['Uloge i prijava u dva koraka', 'Роли и вход в два шага', 'Vlasnik, advokat, pripravnik i asistent.', 'Владелец, адвокат, стажёр и помощник.'],
      ['Dnevnik izmena', 'Журнал действий', 'Povezan otiscima, pa se naknadna izmena vidi.', 'Связан отпечатками, поэтому изменение задним числом видно.'],
      ['Četiri varijante prikaza', 'Четыре варианта интерфейса', 'Srpski ćirilicom i latinicom, ruski i engleski.', 'Сербский кириллицей и латиницей, русский и английский.']
    ]]
  ];

  var KEYS = PLAN.reduce(function (o, c) { return o.concat(c.items.map(function (i) { return i[0]; })); }, []);
  var wants = (G.store('wants') || '').split(',').filter(function (k) { return KEYS.indexOf(k) >= 0; }), hooks = [];
  window.GlavaPlan = {
    all: PLAN,
    chosen: function () { var o = []; PLAN.forEach(function (c) { c.items.forEach(function (i) { if (wants.indexOf(i[0]) >= 0) o.push(i); }); }); return o; },
    onChange: function (f) { hooks.push(f); }
  };

  /* ---------- funkcije ---------- */
  function fold(s) { return s.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  G.slide({
    id: 'funkcije', nav: ['Sve funkcije', 'Все функции'],
    title: ['Šta Glava radi i šta tek dolazi', 'Что Glava умеет и что ещё появится'],
    lead: ['Pritisnite stavku za objašnjenje. Pretraga gleda i nazive i objašnjenja, na oba jezika.', 'Нажмите на пункт, чтобы прочитать пояснение. Поиск смотрит и названия, и пояснения на обоих языках.'],
    body: '<div class="feat-bar"><input type="search" id="fQ" autocomplete="off" data-ph-sr="Pretraga: rok, račun, sken…" data-ph-ru="Поиск: срок, счёт, скан…"' + G.aria('Pretraga funkcija', 'Поиск функций') + '>' +
      G.seg('fs', [['all', 'Sve', 'Все'], ['y', 'Radi', 'Работает'], ['n', 'U planu', 'В планах']], 'all', 'Stanje', 'Состояние') + '<span class="small" id="fN" aria-live="polite"></span></div><div class="feats" id="fL"></div>',
    init: function (el) {
      var st = 'all', q = $('#fQ', el);
      var all = F.map(function (g) { return { n: g[0], ok: true, items: g[1] }; }).concat(PLAN.map(function (c) { return { n: [c.n[0] + ' (u planu)', c.n[1] + ' (в планах)'], ok: false, items: c.items.map(function (i) { return i.slice(1); }) }; }));
      function draw() {
        var k = fold(q.value.trim()), n = 0;
        var out = all.map(function (g) {
          if (st === 'y' && !g.ok || st === 'n' && g.ok) return '';
          var it = g.items.filter(function (i) { return !k || fold(i.join(' ')).indexOf(k) >= 0; }); n += it.length;
          return it.length ? '<section class="fg"><h3>' + T(g.n[0], g.n[1]) + '</h3>' + it.map(function (i) { return '<details' + (k ? ' open' : '') + '><summary><span>' + T(i[0], i[1]) + '</span>' + (g.ok ? '' : '<span class="tag warn">' + T('u planu', 'в планах') + '</span>') + '</summary><p>' + T(i[2], i[3]) + '</p></details>'; }).join('') + '</section>' : '';
        }).join('');
        G.html($('#fL', el), out || '<p>' + T('Ništa nije pronađeno. Pokušajte kraću reč.', 'Ничего не найдено. Попробуйте слово короче.') + '</p>');
        G.html($('#fN', el), T('Stavki: ' + n, 'Пунктов: ' + n));
      }
      q.addEventListener('input', draw); G.pick($('[data-seg=fs]', el), function (v) { st = v; draw(); }); draw();
    }
  });

  /* ---------- plan ---------- */
  G.slide({
    id: 'plan', nav: ['Šta dolazi', 'Что в планах'],
    title: ['Šta je sledeće i šta vama treba prvo', 'Что дальше и что нужно вам в первую очередь'],
    lead: ['Redosled je naš plan, bez obećanih datuma. Zvezdicom označite šta vam je važno: izbor ulazi u poruku na poslednjem slajdu.',
      'Порядок — наш план, без обещанных дат. Отметьте звёздочкой, что важно вам: выбор попадёт в письмо на последнем слайде.'],
    body: '<div class="row" style="margin-bottom:16px"><span id="plN" aria-live="polite"></span><a class="btn main" href="#kontakt">' + T('Pošaljite izbor', 'Отправить выбор') + '</a></div><div class="plan" id="plL">' + PLAN.map(function (c) {
      return '<div class="col"><h3>' + T(c.n[0], c.n[1]) + '</h3><p>' + T(c.s[0], c.s[1]) + '</p>' + c.items.map(function (i) {
        return '<button type="button" class="want" data-w="' + i[0] + '" aria-pressed="' + (wants.indexOf(i[0]) >= 0) + '"><span><b>' + T(i[1], i[2]) + '</b><small>' + T(i[3], i[4]) + '</small></span>' + G.icon('<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/>') + '</button>';
      }).join('') + '</div>';
    }).join('') + '</div>',
    init: function (el) {
      function count() { G.html($('#plN', el), wants.length ? T('Izabrano: ' + wants.length, 'Выбрано: ' + wants.length) : T('Još ništa nije izabrano', 'Пока ничего не выбрано')); }
      $('#plL', el).addEventListener('click', function (e) {
        var b = e.target.closest('[data-w]'); if (!b) return; var k = b.getAttribute('data-w'), i = wants.indexOf(k);
        if (i < 0) wants.push(k); else wants.splice(i, 1);
        b.setAttribute('aria-pressed', String(i < 0)); G.store('wants', wants.join(',')); count(); hooks.forEach(function (f) { f(); });
      });
      count();
    }
  });
})();
