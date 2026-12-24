/* Granice, kontakt i pokretanje. */
(function () {
  'use strict';
  var T = G.T, $ = G.$, MAIL = 'aak@jugoexsim.rs';
  var LIM = [
    ['Odluku donosi advokat', 'Решение принимает адвокат', 'Obračun roka, tarife i takse je pomoć. Datum potvrđujete vi, i vi za njega odgovarate.', 'Расчёт срока, тарифа и пошлины — это помощь. Дату подтверждаете вы, и отвечаете за неё тоже вы.'],
    ['Nisu sva pravila potvrđena', 'Подтверждены не все правила', 'Pravnik je potvrdio 5 od 33 pravila rokova. Ostala, kao i tarifa i takse, nose oznaku „Potrebna provera“.', 'Юрист подтвердил 5 из 33 правил сроков. Остальные, а также тариф и пошлины, помечены «Требует проверки».'],
    ['AI greši', 'AI ошибается', 'Program proverava da citat postoji. Da li je zaključak tačan, procenjujete vi.', 'Программа проверяет, что цитата существует. Верен ли вывод, оцениваете вы.'],
    ['Skenovi traže model', 'Для сканов нужна модель', 'Fotografije i skenove čita AI model. Bez priključenog modela oni se čuvaju, ali se tekst ne prepoznaje.', 'Снимки и сканы читает AI-модель. Без подключённой модели они хранятся, но текст не распознаётся.'],
    ['Nema veze sa sudom i državom', 'Нет связи с судом и госсистемами', 'Glava ne preuzima akte sa portala suda i ne šalje podneske ni e-fakture. SEF je u planu.', 'Glava не получает акты с портала суда и не отправляет документы и электронные счета. SEF в планах.'],
    ['Pravna baza se još puni', 'Правовая база ещё наполняется', 'Sadrži ono što je u nju uneto. Za potpunu pretragu prakse koristite i svoju komercijalnu bazu.', 'В ней есть то, что в неё загружено. Для полного поиска практики пользуйтесь и своей коммерческой базой.'],
    ['Telefon traži vezu', 'Телефону нужна связь', 'Bez interneta ili mreže kancelarije program se ne otvara. Neki ekrani su još za računar.', 'Без интернета или сети канцелярии программа не откроется. Часть экранов пока рассчитана на компьютер.'],
    ['Šabloni su uzorci', 'Шаблоны — это образцы', 'Tekstove iz početne biblioteke advokat proverava pre prve upotrebe.', 'Тексты начальной библиотеки адвокат проверяет до первого использования.']
  ];
  G.slide({
    id: 'granice', nav: ['Šta Glava ne radi', 'Чего Glava не делает'],
    title: ['Šta treba da znate pre nego što počnete', 'Что нужно знать до начала работы'],
    lead: ['Program je nov. Ovo su njegove granice danas.', 'Программа новая. Вот её границы на сегодня.'],
    body: '<div class="limits">' + LIM.map(function (l) { return '<section><h3>' + T(l[0], l[1]) + '</h3><p>' + T(l[2], l[3]) + '</p></section>'; }).join('') + '</div>'
  });
  G.slide({
    id: 'kontakt', nav: ['Kontakt', 'Связаться'],
    title: ['Pokažite nam kako vi radite', 'Расскажите, как работаете вы'],
    lead: ['Pišite nam šta vam treba i dogovorićemo razgovor. Poruku sastavljate ovde, a šaljete je iz svog programa za mejl.',
      'Напишите, что вам нужно, и мы договоримся о разговоре. Письмо составляется здесь, а отправляете вы его из своей почты.'],
    body: '<div class="cols"><div class="card stack"><label class="field">' + T('Kancelarija ili ime', 'Канцелярия или имя') + '<input type="text" id="kN" maxlength="120" autocomplete="organization"></label><label class="field">' + T('Koliko advokata', 'Сколько адвокатов') + '<select id="kS">' + G.opt('1', '1', '1') + G.opt('2–5', '2–5', '2–5') + G.opt('6–15', '6–15', '6–15') + G.opt('16+', 'više od 15', 'больше 15') + '</select></label><label class="field">' + T('Šta vas najviše usporava?', 'Что больше всего замедляет работу?') + '<textarea id="kM" rows="4" maxlength="1200"></textarea></label><p id="kW"></p></div>' +
      '<div class="stack"><div class="mail-out" id="kO" tabindex="0"' + G.aria('Tekst poruke', 'Текст письма') + '></div><div class="row"><a class="btn main" id="kA" href="mailto:' + MAIL + '">' + T('Otvori mejl', 'Открыть почту') + '</a><button type="button" class="btn" id="kC">' + T('Kopiraj tekst', 'Скопировать текст') + '</button></div><p>' + T('Adresa: ', 'Адрес: ') + '<a href="mailto:' + MAIL + '">' + MAIL + '</a></p><p class="small">' + T('Ova stranica ništa ne šalje. Jezik i vaš izbor iz plana čuvaju se samo u ovom pregledaču.', 'Эта страница ничего не отправляет. Язык и ваш выбор из планов хранятся только в этом браузере.') + '</p></div></div>',
    init: function (el) {
      var n = $('#kN', el), s = $('#kS', el), m = $('#kM', el);
      function text() {
        var ru = G.lang() === 'ru', w = GlavaPlan.chosen(), t = ru ? ['Здравствуйте!', 'Хотим подробнее узнать о программе Glava.'] : ['Dobar dan,', 'želimo da saznamo više o programu Glava.'];
        if (n.value.trim()) t.push((ru ? 'Канцелярия: ' : 'Kancelarija: ') + n.value.trim());
        t.push((ru ? 'Адвокатов: ' : 'Broj advokata: ') + s.options[s.selectedIndex].textContent);
        if (m.value.trim()) t.push((ru ? 'Что замедляет работу: ' : 'Šta nas usporava: ') + m.value.trim());
        if (w.length) t.push((ru ? 'Из планов важно:' : 'Iz plana nam je važno:') + '\n' + w.map(function (i) { return '- ' + (ru ? i[2] : i[1]); }).join('\n'));
        return t.join('\n');
      }
      function draw() {
        var t = text(), ru = G.lang() === 'ru', w = GlavaPlan.chosen().length;
        $('#kO', el).textContent = t; $('#kA', el).href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(ru ? 'Программа Glava' : 'Program Glava') + '&body=' + encodeURIComponent(t.replace(/\n/g, '\r\n'));
        G.html($('#kW', el), w ? T('Iz plana ste izabrali: ' + w + '. <a href="#plan">Promenite izbor</a>', 'Из планов выбрано: ' + w + '. <a href="#plan">Изменить выбор</a>') : T('<a href="#plan">Označite u planu</a> šta vam je važno i ući će u poruku.', '<a href="#plan">Отметьте в планах</a>, что вам важно, и это попадёт в письмо.'));
      }
      [n, s, m].forEach(function (x) { x.addEventListener('input', draw); }); GlavaPlan.onChange(draw); G.onLang(draw);
      $('#kC', el).addEventListener('click', function () {
        var b = this, back = T('Kopiraj tekst', 'Скопировать текст');
        function done(ok) { G.html(b, ok ? T('Kopirano', 'Скопировано') : T('Označite tekst i kopirajte', 'Выделите текст и скопируйте')); G.say(ok ? 'Kopirano' : 'Nije kopirano', ok ? 'Скопировано' : 'Не скопировано'); setTimeout(function () { G.html(b, back); }, 2200); }
        if (navigator.clipboard) navigator.clipboard.writeText(text()).then(function () { done(true); }, function () { done(false); }); else done(false);
      });
      draw();
    }
  });
  G.build();
})();
