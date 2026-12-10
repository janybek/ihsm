/* IHSM Тренажёр — начальная страница. Данные: shell/trainers.js, общие функции: shell/shell.js (window.IHSM).
   Блоки «Время занятий», «Продолжить», «открыто вами» берут историю этого браузера (localStorage). */
(function () {
  'use strict';
  var I = window.IHSM, D = window.IHSM_DATA, esc = I.esc;
  var LANG_KEY = 'ihsm-lang';
  var RECOMMENDED = ['physiology/heart/cycle', 'microlab/lab'];

  var S = {
    ru: {
      title: 'IHSM Тренажёр', tagline: 'учебные практикумы', menu: 'МЕНЮ', home: 'Главная', schedule: 'Расписание', teachers: 'Преподаватели',
      soon: 'скоро', offline: 'Работает без интернета', offlineSub: 'Можно открыть на любом компьютере в аудитории',
      morning: 'Доброе утро,', day: 'Добрый день,', evening: 'Добрый вечер,', student: 'студент',
      searchPh: 'Найти тренажёр', news: 'Что нового', subjectsN: ['предмет', 'предмета', 'предметов'], trainersN: 'тренажёров и заданий', openedN: 'открыто вами',
      time: 'Время занятий', week: 'за неделю', emptyWeek: 'Пока пусто — откройте любой тренажёр',
      cont: 'Продолжить', contSub: 'Тренажёры, которые вы открывали последними', allSubjects: 'Все предметы',
      start: 'С чего начать?', startSub: 'Найдите тему занятия — например, «ЭКГ» или «Грам»', topicPh: 'Название темы', find: 'Найти',
      recommended: 'рекомендуем', continueBtn: '▶ продолжить', open: '▶ открыть', today: 'сегодня', yesterday: 'вчера', daysAgo: 'дн. назад', min: 'мин', h: 'ч',
      subjects: 'Предметы', subjectsSub: 'выберите, с чего начать', openSubject: 'Открыть',
      guest: 'Гость', guestSub: 'вход для студентов — скоро', group: 'Группа:', course: 'Курс:', tests: 'Пройдено тестов:', login: 'Войти (скоро)',
      upcoming: 'Ближайшие занятия', withSchedule: 'появится с расписанием', stage2: 'Расписание и вход появятся позже.',
      historyNote: 'История занятий хранится только в этом браузере.', lang: 'Язык', bnHome: 'Главная', bnSearch: 'Поиск', bnSchedule: 'Расписание', bnLogin: 'Войти',
      foot: 'Изображения на сайтах схематичные. Тексты составлены для проверки преподавателем. Для внутреннего учебного использования.',
    },
    en: {
      title: 'IHSM Trainer', tagline: 'study labs', menu: 'MENU', home: 'Home', schedule: 'Schedule', teachers: 'Teachers',
      soon: 'soon', offline: 'Works offline', offlineSub: 'Can be opened on any classroom computer',
      morning: 'Good morning,', day: 'Good afternoon,', evening: 'Good evening,', student: 'student',
      searchPh: 'Find a trainer', news: 'What’s new', subjectsN: 'subjects', trainersN: 'trainers & tasks', openedN: 'opened by you',
      time: 'Study time', week: 'this week', emptyWeek: 'Nothing yet — open any trainer',
      cont: 'Continue', contSub: 'Trainers you opened most recently', allSubjects: 'All subjects',
      start: 'Where to start?', startSub: 'Find the topic of your class — e.g. “ECG” or “Gram”', topicPh: 'Topic', find: 'Find',
      recommended: 'recommended', continueBtn: '▶ continue', open: '▶ open', today: 'today', yesterday: 'yesterday', daysAgo: 'days ago', min: 'min', h: 'h',
      subjects: 'Subjects', subjectsSub: 'choose where to begin', openSubject: 'Open',
      guest: 'Guest', guestSub: 'student sign-in — soon', group: 'Group:', course: 'Year:', tests: 'Tests passed:', login: 'Sign in (soon)',
      upcoming: 'Upcoming classes', withSchedule: 'coming with the schedule', stage2: 'Schedule and sign-in will come later.',
      historyNote: 'Study history is kept only in this browser.', lang: 'Language', bnHome: 'Home', bnSearch: 'Search', bnSchedule: 'Schedule', bnLogin: 'Sign in',
      foot: 'Images on the sites are schematic. Texts are prepared for teacher review. For internal educational use.',
    },
  };
  var lang = 'ru';
  try { lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ru'; } catch (e) { /* приватный режим */ }
  function s(k) { return S[lang][k]; }
  var fx = function (n, cls) { return '<img class="fx ' + (cls || '') + '" src="shell/icons/fx/fx_' + n + '.svg" alt="">'; };
  var lu = function (n) { return '<span class="lu" style="--i:url(' + I.base + 'icons/lu/lu_' + n + '.svg)" aria-hidden="true"></span>'; };
  var trainer = function (id) { return D.TRAINERS.filter(function (t) { return t.id === id; })[0]; };
  var nm = function (o) { return lang === 'en' ? o.en : o.ru; };

  function fmtMin(m) { return m < 60 ? m + ' ' + s('min') : Math.floor(m / 60) + ' ' + s('h') + ' ' + (m % 60) + ' ' + s('min'); }
  function ago(at) {
    var d0 = new Date(); d0.setHours(0, 0, 0, 0);
    var d1 = new Date(at); d1.setHours(0, 0, 0, 0);
    var n = Math.round((d0 - d1) / 864e5);
    return n <= 0 ? s('today') : n === 1 ? s('yesterday') : n + ' ' + s('daysAgo');
  }

  function side() {
    var subj = D.SUBJECTS.map(function (x) {
      return '<a class="it" href="' + esc(I.siteUrl(x.slug, '', lang)) + '">' + lu(x.lu) + '<span>' + esc(nm(x)) + '</span></a>';
    }).join('');
    return '<aside class="side">' +
      '<a class="logo" href="./">' + fx('grad') + '<span><b>' + s('title') + '</b><small>' + s('tagline') + '</small></span></a>' +
      '<div class="uni">' + fx('books') + '<span>IHSM</span></div>' +
      '<div class="cap">' + s('menu') + '</div>' +
      '<a class="it on" href="./" aria-current="page">' + lu('house') + '<span>' + s('home') + '</span></a>' + subj +
      '<span class="it soon" aria-disabled="true">' + lu('calendar-days') + '<span>' + s('schedule') + '</span><em>' + s('soon') + '</em></span>' +
      '<span class="it soon" aria-disabled="true">' + lu('users') + '<span>' + s('teachers') + '</span><em>' + s('soon') + '</em></span>' +
      '<div class="promo">' + fx('open_book') + '<b>' + s('offline') + '</b><span>' + s('offlineSub') + '</span></div>' +
      '</aside>';
  }

  function chart() {
    var w = I.activity.week(), today = new Date();
    var todayKey = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
    var max = Math.max(30, Math.max.apply(null, w.map(function (d) { return d.minutes; })));
    var empty = w.every(function (d) { return d.minutes === 0; });
    var names = lang === 'en' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
    var colors = ['c-orange', 'c-green', 'c-violet'];
    var bars = w.map(function (d, i) {
      var isToday = d.day === todayKey;
      var h = d.minutes ? Math.max(14, Math.round(d.minutes / max * 100)) : 22;
      var cls = d.minutes ? (isToday ? 'c-blue' : colors[i % 3]) : 'c-empty';
      var tip = isToday && d.minutes ? '<span class="tip">' + fx('fire') + fmtMin(d.minutes) + '</span>' : '';
      return '<div class="bar' + (isToday ? ' today' : '') + '" title="' + d.day + (d.minutes ? ': ' + fmtMin(d.minutes) : '') + '">' +
        tip + '<i class="' + cls + '" style="height:' + h + '%"></i><span>' + names[i] + '</span></div>';
    }).join('');
    return '<div class="chart"><div class="ch"><b>' + s('time') + '</b><span class="dot">' + s('week') + '</span></div>' +
      '<div class="bars">' + bars + '</div>' + (empty ? '<p class="empty">' + s('emptyWeek') + '</p>' : '') + '</div>';
  }

  function contCards() {
    var rec = I.activity.recent(5).map(function (r) { return { tr: trainer(r.id), r: r }; }).filter(function (x) { return x.tr; }).slice(0, 2);
    RECOMMENDED.forEach(function (id) {
      if (rec.length < 2 && !rec.some(function (x) { return x.tr.id === id; })) rec.push({ tr: trainer(id), r: null });
    });
    return rec.map(function (x) {
      var tr = x.tr, sb = I.subject(tr.subject);
      var meta = x.r
        ? '<span>' + lu('clock') + ago(x.r.at) + (x.r.seconds >= 60 ? ', ' + fmtMin(Math.round(x.r.seconds / 60)) : '') + '</span><span class="go">' + s('continueBtn') + '</span>'
        : '<span>' + lu('clock') + s('recommended') + '</span><span class="go">' + s('open') + '</span>';
      return '<a class="cont-card" href="' + esc(I.siteUrl(tr.subject, tr.path, lang)) + '">' + fx(sb.fx) +
        '<b>' + esc(nm(tr)) + '</b><small><i class="ih-la">' + esc(sb.la) + '</i> · ' + esc(lang === 'en' ? tr.secEn : tr.secRu) + '</small>' +
        '<span class="m">' + meta + '</span></a>';
    }).join('');
  }

  function subjects() {
    return D.SUBJECTS.map(function (x) {
      var n = D.TRAINERS.filter(function (t) { return t.subject === x.slug; }).length;
      return '<a class="subject-card" href="' + esc(I.siteUrl(x.slug, '', lang)) + '" style="--c:' + x.color + ';--p:' + x.soft + '">' +
        fx(x.fx) + '<span class="n ih-la">' + esc(x.la) + '</span><span class="d">' + esc(lang === 'en' ? x.descEn : x.descRu) + '</span>' +
        '<span class="meta">' + lu(x.lu) + n + ' ' + s('trainersN') + '</span><span class="go">' + s('openSubject') + '</span></a>';
    }).join('');
  }

  function main() {
    var hr = new Date().getHours();
    var hi = hr >= 5 && hr < 12 ? s('morning') : hr >= 12 && hr < 18 ? s('day') : s('evening');
    var news = D.NEWS.map(function (n) {
      return '<li><time>' + new Date(n.date + 'T12:00').toLocaleDateString(lang === 'en' ? 'en-GB' : 'ru-RU', { day: 'numeric', month: 'long' }) + '</time>' + esc(nm(n)) + '</li>';
    }).join('');
    return '<main class="main">' +
      '<div class="head"><div><div class="hi">' + hi + '</div><h1>' + s('student') + ' ' + fx('waving_hand', 'wave') + '</h1></div>' +
      '<div class="tools"><label class="search">' + lu('search') + '<input id="search" type="search" placeholder="' + s('searchPh') + '" aria-label="' + s('searchPh') + '"></label>' +
      '<div class="lang" role="group" aria-label="' + s('lang') + '"><button data-lang="ru" aria-pressed="' + (lang === 'ru') + '">RU</button><button data-lang="en" aria-pressed="' + (lang === 'en') + '">EN</button></div>' +
      '<div class="bell-wrap"><button id="bell" class="bell" aria-label="' + s('news') + '" aria-expanded="false">' + fx('bell') + '</button>' +
      '<div class="news" hidden><b>' + s('news') + '</b><ul>' + news + '</ul></div></div></div></div>' +
      '<div class="top2"><div class="stack">' +
      '<div class="st">' + '<span class="bx" style="--p:#FFE9EF">' + fx('books') + '</span><div><b data-stat="subjects">' + D.SUBJECTS.length + '</b><span>' + s('subjectsN') + '</span></div></div>' +
      '<div class="st tilt"><span class="bx" style="--p:#FFF1E2">' + fx('tube') + '</span><div><b data-stat="trainers">' + D.TRAINERS.length + '</b><span>' + s('trainersN') + '</span></div></div>' +
      '<div class="st"><span class="bx" style="--p:#E3F8EF">' + fx('stopwatch') + '</span><div><b data-stat="opened">' + I.activity.openedCount() + '</b><span>' + s('openedN') + '</span></div></div>' +
      '</div>' + chart() + '</div>' +
      '<div class="h2"><b>' + s('cont') + '</b><a class="all" href="#subjects">' + s('allSubjects') + '</a></div><p class="sub">' + s('contSub') + '</p>' +
      '<div class="courses"><div class="big">' + fx('brain') + '<b>' + s('start') + '</b><span>' + s('startSub') + '</span>' +
      '<label class="inp"><input id="search2" type="search" placeholder="' + s('topicPh') + '" aria-label="' + s('topicPh') + '"><em id="find2">' + s('find') + '</em></label></div>' +
      contCards() + '</div>' +
      '<div class="h2" id="subjects"><b>' + s('subjects') + '</b><span class="sub2">' + s('subjectsSub') + '</span></div>' +
      '<div class="subjects">' + subjects() + '</div>' +
      '<p class="note foot">Created by Zhanybek Sultanov for IHSM students</p>' +
      '</main>';
  }

  function right() {
    var now = new Date(), mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
    var dn = lang === 'en' ? ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'] : ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
    var days = dn.map(function (n, i) {
      var d = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i);
      var on = d.toDateString() === now.toDateString();
      return '<div' + (on ? ' class="on" aria-current="date"' : '') + '>' + n + '<b>' + String(d.getDate()).padStart(2, '0') + '</b></div>';
    }).join('');
    var month = now.toLocaleDateString(lang === 'en' ? 'en-GB' : 'ru-RU', { month: 'long', year: 'numeric' });
    var cls = function (slug, c, p) {
      var x = I.subject(slug);
      return '<div class="cls" style="--c:' + c + '"><span class="bx" style="--p:' + p + '">' + fx(x.fx) + '</span><div>' + esc(nm(x)) + '<small>' + s('withSchedule') + '</small></div></div>';
    };
    return '<aside class="right">' +
      '<div class="prof"><div class="ava">' + fx('bust_in') + '</div><b>' + s('guest') + '</b><small>' + s('guestSub') + '</small></div>' +
      '<div class="info"><div>' + s('group') + '<b>—</b></div><div>' + s('course') + '<b>—</b></div><div>' + s('tests') + '<b>—</b></div></div>' +
      '<span class="btn" aria-disabled="true">' + s('login') + '</span>' +
      '<div class="cal"><div class="row">' + month.charAt(0).toUpperCase() + month.slice(1) + '</div><div class="days">' + days + '</div></div>' +
      '<div class="up"><b class="t">' + s('upcoming') + '</b>' + cls('physiology', '#FF8A1F', '#FFF1E2') + cls('medbio', '#10C98F', '#E3F8EF') + '</div>' +
      '<p class="stage2">' + s('stage2') + '</p></aside>';
  }

  function bottom() {
    return '<nav class="ih-bottom" aria-label="' + s('menu') + '">' +
      '<a href="./" aria-current="page">' + lu('house') + '<span>' + s('bnHome') + '</span></a>' +
      '<a href="#" id="bnSearch">' + lu('search') + '<span>' + s('bnSearch') + '</span></a>' +
      '<span aria-disabled="true">' + lu('calendar-days') + '<span>' + s('bnSchedule') + '</span></span>' +
      '<span aria-disabled="true">' + lu('log-in') + '<span>' + s('bnLogin') + '</span></span></nav>';
  }

  // Русские формы числа: [1, 2–4, 5+]; английская строка возвращается как есть.
  function plural(n, f) {
    if (typeof f === 'string') return f;
    var a = n % 10, b = n % 100;
    return f[a === 1 && b !== 11 ? 0 : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 1 : 2];
  }

  function render() {
    document.documentElement.lang = lang;
    document.title = s('title');
    var app = document.getElementById('app');
    app.innerHTML = side() + main() + right() + bottom();
    I.mountSearch(document.getElementById('search'));
    var s2 = I.mountSearch(document.getElementById('search2'));
    document.getElementById('find2').addEventListener('click', function () { s2.render(); document.getElementById('search2').focus(); });
    app.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        lang = b.dataset.lang;
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* приватный режим */ }
        render();
      });
    });
    var bell = document.getElementById('bell'), box = app.querySelector('.news');
    bell.addEventListener('click', function (e) { e.stopPropagation(); box.hidden = !box.hidden; bell.setAttribute('aria-expanded', String(!box.hidden)); });
    document.getElementById('bnSearch').addEventListener('click', function (e) { e.preventDefault(); var i = document.getElementById('search'); i.scrollIntoView({ block: 'center' }); i.focus(); });
    app.querySelectorAll('[aria-disabled="true"]').forEach(function (el) { el.title = s('soon'); });
  }
  document.addEventListener('click', function (e) {
    var box = document.querySelector('.news');
    if (box && !box.hidden && !e.target.closest('.bell-wrap')) { box.hidden = true; document.getElementById('bell').setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('keydown', function (e) {
    var box = document.querySelector('.news');
    if (e.key === 'Escape' && box && !box.hidden) { box.hidden = true; document.getElementById('bell').setAttribute('aria-expanded', 'false'); }
  });
  render();
})();
