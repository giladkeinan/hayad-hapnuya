(function () {
  'use strict';


  /* ---------- שפה / Language ---------- */
  var LANG = document.documentElement.lang === 'en' ? 'en' : 'he';
  var T = {
    he: {
      site: 'היד הפנויה', locale: 'he-IL',
      titles: { home: 'בית', idea: 'הרעיון', practice: 'תרגול', examples: 'דוגמאות', advanced: 'יישומים מתקדמים', journal: 'יומן', parallels: 'מקבילות', about: 'אודות' },
      released: 'שחררתי: ', chose: 'בחרתי: ', thanked: 'הודיתי על: ',
      del: 'למחוק', delLabel: 'למחוק את הרשומה מ-',
      deleted: 'הרשומה נמחקה.', empty: 'כתבו משהו באחד השדות.', noSave: 'לא ניתן לשמור בדפדפן הזה.', saved: 'הרשומה נשמרה.',
      confirmAll: 'למחוק את כל הרשומות ביומן? אי אפשר לשחזר אותן.', allDeleted: 'כל הרשומות נמחקו.',
      pause: 'השהיה', resume: 'להמשיך', paused: 'התרגול מושהה', resumed: 'התרגול ממשיך',
      stepOf: function (i, n) { return 'שלב ' + i + ' מתוך ' + n; }, stepLive: 'שלב ',
      nextStep: 'לשלב הבא', finish: 'לסיים', thanksQ: 'ועל מה להודות? ',
      savedLink: 'נשמר. <a href="#/journal">לצפייה ביומן</a>',
      steps: [
        { title: 'שחרור', text: 'הניחו את מה שהיד מחזיקה ללא צורך. שימו לב ליד הפנויה: המשקל שירד, האוויר על כף היד, האצבעות שנפתחות.',
          thanks: 'על היד, שעשתה את עבודתה ועכשיו נחה.' },
        { title: 'שאלה', text: 'שאלו את עצמכם: מה עוד אני מחזיק עכשיו ללא צורך? מתח בכתפיים, בלסת, בבטן? מחשבה שחוזרת? דאגה?',
          intro: 'ומשם, תרגלו לשאול לשני כיוונים:',
          more: [
            ['פנימה:', 'מה מצב הרוח שלי? מה מטריד אותי? מה המטרה שלי ברגע הזה?'],
            ['החוצה:', 'מה קורה סביבי? מה חדש במה שאני רואה? מה נמצא כאן תמיד, ועד היום לא הבחנתי בו?']
          ],
          thanks: 'על מה שגיליתי, בפנים ובחוץ.' },
        { title: 'בחירה', text: 'בחרו: מה מזה אני רוצה להמשיך להחזיק, ומה אפשר להניח כרגע? לא חייבים לשחרר הכול. מספיק לבחור במודע.',
          thanks: 'על החופש לבחור.' }
      ]
    },
    en: {
      site: 'The Free Hand', locale: 'en-GB',
      titles: { home: 'Home', idea: 'The idea', practice: 'Practice', examples: 'Examples', advanced: 'Advanced applications', journal: 'Journal', parallels: 'Related practices', about: 'About' },
      released: 'Released: ', chose: 'Chose: ', thanked: 'Grateful for: ',
      del: 'Delete', delLabel: 'Delete the entry from ',
      deleted: 'Entry deleted.', empty: 'Write something in one of the fields.', noSave: 'This browser cannot save entries.', saved: 'Entry saved.',
      confirmAll: 'Delete all journal entries? This cannot be undone.', allDeleted: 'All entries deleted.',
      pause: 'Pause', resume: 'Resume', paused: 'Practice paused', resumed: 'Practice resumed',
      stepOf: function (i, n) { return 'Step ' + i + ' of ' + n; }, stepLive: 'Step ',
      nextStep: 'Next step', finish: 'Finish', thanksQ: 'And what can I be grateful for? ',
      savedLink: 'Saved. <a href="#/journal">View the journal</a>',
      steps: [
        { title: 'Release', text: 'Put down whatever your hand is holding without need. Notice the free hand: the weight that has gone, the air on your palm, the fingers opening.',
          thanks: 'For the hand, which did its work and is now resting.' },
        { title: 'Ask', text: 'Ask yourself: what else am I holding right now without need? Tension in the shoulders, the jaw, the belly? A thought that keeps coming back? A worry?',
          intro: 'From there, practise asking in two directions:',
          more: [
            ['Inward:', 'What is my mood? What is bothering me? What is my aim right now?'],
            ['Outward:', 'What is happening around me? What is new in what I see? What has always been here that I never noticed until today?']
          ],
          thanks: 'For what I discovered, inside and out.' },
        { title: 'Choose', text: 'Choose: what of all this do I want to keep holding, and what can I put down for now? You do not have to let go of everything. Choosing consciously is enough.',
          thanks: 'For the freedom to choose.' }
      ]
    }
  }[LANG];

  /* ---------- ניתוב hash ---------- */
  var TITLES = T.titles;
  var langSwitch = document.querySelector('.lang-switch');
  var langBase = langSwitch ? langSwitch.getAttribute('href').split('#')[0] : '';
  var pages = document.querySelectorAll('[data-page]');
  var navLinks = document.querySelectorAll('.nav a');
  var firstLoad = true;

  function route() {
    var name = (location.hash.replace(/^#\/?/, '') || 'home').split('/')[0];
    if (!TITLES[name]) name = 'home';
    pages.forEach(function (p) { p.hidden = p.dataset.page !== name; });
    navLinks.forEach(function (a) {
      var target = a.getAttribute('href').replace(/^#\/?/, '') || 'home';
      if (target === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = name === 'home' ? T.site : TITLES[name] + ' · ' + T.site;
    if (langSwitch) langSwitch.setAttribute('href', langBase + (name === 'home' ? '' : '#/' + name));
    /* Google Analytics: צפייה לכל דף, עם נתיב נפרד לכל דף (בלי תוכן היומן) */
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_title: document.title,
        page_location: location.origin + location.pathname + (name === 'home' ? '' : name),
        language: LANG
      });
    }
    if (name !== 'practice') stopPractice();
    if (name === 'journal') renderJournal();
    if (!firstLoad) { window.scrollTo(0, 0); document.getElementById('main').focus(); }
    firstLoad = false;
  }
  window.addEventListener('hashchange', route);

  /* ---------- יומן (localStorage בלבד) ---------- */
  var KEY = 'hayad-hapnuya-journal';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch (e) { return false; } }
  function addEntry(release, choice, thanks) {
    release = release.trim(); choice = choice.trim(); thanks = (thanks || '').trim();
    if (!release && !choice && !thanks) return null;
    var list = load();
    var entry = { t: Date.now(), r: release, c: choice };
    if (thanks) entry.g = thanks;
    list.push(entry);
    return save(list);
  }
  var dateFmt = new Intl.DateTimeFormat(T.locale, { dateStyle: 'medium', timeStyle: 'short' });

  function renderJournal() {
    var list = load();
    var ol = document.getElementById('j-list');
    ol.textContent = '';
    document.getElementById('j-empty').hidden = list.length > 0;
    document.getElementById('j-clear').hidden = list.length === 0;
    list.slice().reverse().forEach(function (e) {
      var li = document.createElement('li');
      var time = document.createElement('time');
      time.dateTime = new Date(e.t).toISOString();
      time.textContent = dateFmt.format(e.t);
      li.appendChild(time);
      if (e.r) li.appendChild(line(T.released, e.r));
      if (e.c) li.appendChild(line(T.chose, e.c));
      if (e.g) li.appendChild(line(T.thanked, e.g));
      var del = document.createElement('button');
      del.type = 'button'; del.className = 'btn link del'; del.textContent = T.del;
      del.setAttribute('aria-label', T.delLabel + dateFmt.format(e.t));
      del.addEventListener('click', function () {
        save(load().filter(function (x) { return x.t !== e.t; }));
        renderJournal();
        status('j-status', T.deleted);
      });
      li.appendChild(del);
      ol.appendChild(li);
    });
  }
  function line(label, text) {
    var p = document.createElement('p'); p.style.margin = '0';
    var b = document.createElement('strong'); b.textContent = label;
    p.appendChild(b); p.appendChild(document.createTextNode(text));
    return p;
  }
  function status(id, msg) { document.getElementById(id).textContent = msg; }

  document.getElementById('j-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var r = document.getElementById('j-release'), c = document.getElementById('j-choice'), g = document.getElementById('j-thanks');
    var ok = addEntry(r.value, c.value, g.value);
    if (ok === null) { status('j-status', T.empty); return; }
    if (!ok) { status('j-status', T.noSave); return; }
    r.value = ''; c.value = ''; g.value = '';
    renderJournal();
    status('j-status', T.saved);
  });
  document.getElementById('j-clear').addEventListener('click', function () {
    if (!confirm(T.confirmAll)) return;
    save([]); renderJournal(); status('j-status', T.allDeleted);
  });

  /* ---------- תרגול מודרך ---------- */
  var STEPS = T.steps;
  var LENGTHS = { short: 15, normal: 30, long: 60 };
  var CIRC = 326.73;

  var el = function (id) { return document.getElementById(id); };
  var state = { step: 0, left: 0, total: 0, timer: null, paused: false };
  var audioCtx = null;

  function chime() {
    if (!el('pr-sound').checked) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      var o = audioCtx.createOscillator(), g = audioCtx.createGain(), now = audioCtx.currentTime;
      o.type = 'sine'; o.frequency.value = 528;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.18, now + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(now); o.stop(now + 2.3);
    } catch (e) { /* בלי צליל */ }
  }

  function show(which) {
    ['pr-intro', 'pr-run', 'pr-done'].forEach(function (id) { el(id).hidden = id !== which; });
  }

  function startStep(i) {
    state.step = i;
    var len = document.querySelector('input[name="len"]:checked').value;
    state.total = state.left = LENGTHS[len] || 30;
    state.paused = false;
    el('pr-pause').textContent = T.pause;
    el('pr-count').textContent = T.stepOf(i + 1, STEPS.length);
    el('pr-title').textContent = STEPS[i].title;
    el('pr-text').textContent = STEPS[i].text;
    var extra = el('pr-extra'), list = el('pr-extra-list'), spoken = '';
    list.textContent = '';
    if (STEPS[i].more) {
      el('pr-extra-intro').textContent = STEPS[i].intro;
      STEPS[i].more.forEach(function (m) {
        var li = document.createElement('li'), b = document.createElement('strong');
        b.textContent = m[0] + ' ';
        li.appendChild(b); li.appendChild(document.createTextNode(m[1]));
        list.appendChild(li);
        spoken += ' ' + m[0] + ' ' + m[1];
      });
      spoken = ' ' + STEPS[i].intro + spoken;
    }
    extra.hidden = !STEPS[i].more;
    var th = el('pr-thanks');
    th.hidden = !STEPS[i].thanks;
    el('pr-thanks-text').textContent = STEPS[i].thanks || '';
    if (STEPS[i].thanks) spoken += ' ' + T.thanksQ + STEPS[i].thanks;
    el('pr-next').textContent = i === STEPS.length - 1 ? T.finish : T.nextStep;
    el('pr-live').textContent = T.stepLive + (i + 1) + ': ' + STEPS[i].title + '. ' + STEPS[i].text + spoken;
    var ring = el('pr-ring');
    ring.style.transition = 'none'; ring.style.strokeDashoffset = 0;
    ring.getBoundingClientRect();
    ring.style.transition = '';
    paint();
    el('pr-title').focus();
    chime();
  }

  function paint() {
    el('pr-time').textContent = state.left;
    el('pr-ring').style.strokeDashoffset = CIRC * (1 - state.left / state.total);
  }

  function tick() {
    if (state.paused) return;
    state.left -= 1;
    if (state.left <= 0) { state.left = 0; paint(); next(); return; }
    paint();
  }

  function next() {
    if (state.step < STEPS.length - 1) startStep(state.step + 1);
    else finish();
  }

  function finish() {
    clearInterval(state.timer); state.timer = null;
    chime();
    show('pr-done');
    el('pr-saved').textContent = '';
    el('pr-done-title').focus();
  }

  function stopPractice() {
    if (state.timer) { clearInterval(state.timer); state.timer = null; }
    if (!el('pr-run').hidden) show('pr-intro');
  }

  el('pr-start').addEventListener('click', function () {
    show('pr-run');
    startStep(0);
    clearInterval(state.timer);
    state.timer = setInterval(tick, 1000);
  });
  el('pr-pause').addEventListener('click', function () {
    state.paused = !state.paused;
    this.textContent = state.paused ? T.resume : T.pause;
    el('pr-live').textContent = state.paused ? T.paused : T.resumed;
  });
  el('pr-next').addEventListener('click', next);
  el('pr-stop').addEventListener('click', function () { stopPractice(); el('pr-start').focus(); });
  el('pr-again').addEventListener('click', function () { show('pr-intro'); el('pr-start').focus(); });
  el('pr-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var r = el('f-release'), c = el('f-choice'), g = el('f-thanks');
    var ok = addEntry(r.value, c.value, g.value);
    if (ok === null) { el('pr-saved').textContent = T.empty; return; }
    if (!ok) { el('pr-saved').textContent = T.noSave; return; }
    r.value = ''; c.value = ''; g.value = '';
    el('pr-saved').innerHTML = T.savedLink;
  });

  route();
})();
