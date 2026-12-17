// The Ministry of Improbable Solutions to Small Problems
// Plain JavaScript, no dependencies.
// The registers send text only (no names, no emails) to the Ministry's Google Sheet.

(function () {
  'use strict';

  // The deal is rigged: the Ministry only deals combinations that have been written.
  // To add a report, add a line here and a matching button on the home page.
  // image and alt: the creature's production, shown on the home-page stage when this report is dealt.
  // Images belong to creatures: a second report with the same creature reuses its image.
  // A problem with several reports: 'Deal again' moves to a different one each time.
  // If a report has no image yet (or the file is missing), the stage keeps the placeholder.
  var REPORTS = [
    { problem: 'Parking fines',     creature: 'Starling',      form: 'sestina',            page: 'broadside.html',
      image: 'images/report-39-starling.jpg',
      alt: 'Collaged paper theatre with indigo velvet curtains: a large iridescent starling stands in front of an eighteenth-century astronomical calendar wheel, while a stream of tiny birds pours like smoke from the sun face at its centre and drifts over dark blue mountains. A smaller starling perches on the ridge, a little owl sits on a purple crystal, and a deer-headed figure in a Victorian dress stands to the right.' },
    { problem: 'Parking fines',     creature: 'Starling',      form: 'ballad',             page: 'report-40.html',
      image: 'images/report-39-starling.jpg',
      alt: 'Collaged paper theatre with indigo velvet curtains: a large iridescent starling stands in front of an eighteenth-century astronomical calendar wheel, while a stream of tiny birds pours like smoke from the sun face at its centre and drifts over dark blue mountains. A smaller starling perches on the ridge, a little owl sits on a purple crystal, and a deer-headed figure in a Victorian dress stands to the right.' },
    { problem: 'Unanswered emails', creature: 'Woodpecker',    form: 'villanelle',         page: 'report-50.html',
      image: 'images/report-50-woodpecker.jpg',
      alt: 'Collaged paper theatre with blue velvet curtains: a woodpecker perches above dark blue mountains and looks up at a cloud drifting across an old star chart, beside a strip of old lettering reading “Portrait Painter”. Its reflection hangs upside down in the mountains below, next to a pale oak leaf; a deer-headed figure in a Victorian dress stands to the right.' },
    { problem: 'Long meetings',     creature: 'Domestic cat',  form: 'cyhydedd naw ban',   page: 'report-54.html',
      image: 'images/report-54-cat.jpg',
      alt: 'Collaged paper theatre with red and gold curtains: a large tabby cat lies stretched across the stage beneath an eighteenth-century astronomical calendar wheel with a sun face at its centre, its faint reflection in the dark blue ground below. A deer-headed figure in a Victorian dress stands to the left, and a small purple auricula flowers in the corner.' },
    { problem: 'Cold tea',          creature: 'Minke whale',   form: 'pantoum',            page: 'report-61.html',
      image: 'images/report-61-minke-whale.jpg',
      alt: 'Collaged paper theatre with magenta curtains: a minke whale floats in the air above the sea against an old star chart, while a second, fainter whale swims beneath the surface facing the other way.' },
    { problem: 'Cold tea',          creature: 'House sparrow', form: 'alliterative verse', page: 'report-63.html',
      image: 'images/report-52-sparrow.jpg',
      alt: 'Collaged paper theatre with plum velvet curtains: a pair of house sparrows, male and female, perch on a bare branch in front of an eighteenth-century astronomical calendar wheel with a sun face at its centre, a small cloud drifting beside them.' },
    { problem: 'Litter',            creature: 'Electric eel',  form: 'free verse',         page: 'report-62.html',
      image: 'images/report-62-electric-eel.jpg',
      alt: 'Collaged paper theatre with red and gold curtains: a large eel from an old natural history plate hangs in an S-curve against an old star chart, while a smaller eel swims in the dark sea below.' },
    { problem: 'Unanswered emails', creature: 'Minke whale',   form: 'sestina',            page: 'report-64.html',
      image: 'images/report-61-minke-whale.jpg',
      alt: 'Collaged paper theatre with magenta curtains: a minke whale floats in the air above the sea against an old star chart, while a second, fainter whale swims beneath the surface facing the other way.' },
    { problem: 'Small pockets',     creature: 'Anglerfish',    form: 'free verse',         page: 'report-65.html',
      image: 'images/report-65-anglerfish.jpg',
      alt: 'Collaged paper theatre with plum velvet curtains: a striped orange anglerfish floats in front of an old astronomical calendar wheel, its lure glowing amber, above a dark blue sea.' },
    { problem: 'Scam calls',        creature: 'Hermit crab',   form: 'cyhydedd naw ban',   page: 'report-66.html',
      image: 'images/report-55-hermit-crab.jpg',
      alt: 'Collaged paper theatre with blue velvet curtains: a hermit crab in a striped shell sits at the centre of a ring of empty seashells floating over an old star chart, reflected upside down in the sea below.' },
    { problem: 'Salon titles',      creature: 'Starling',      form: 'pantoum',            page: 'report-67.html',
      image: 'images/report-39-starling.jpg',
      alt: 'Collaged paper theatre with indigo velvet curtains: a large iridescent starling stands in front of an eighteenth-century astronomical calendar wheel, while a stream of tiny birds pours like smoke from the sun face at its centre.' },
    { problem: 'Salon titles',      creature: 'Anglerfish',    form: 'free verse',         page: 'report-70.html',
      image: 'images/report-65-anglerfish.jpg',
      alt: 'Collaged paper theatre with plum velvet curtains: a striped orange anglerfish floats in front of an old astronomical calendar wheel, its lure glowing amber, above a dark blue sea.' },
    { problem: 'Midwinter gifts',   creature: 'Electric eel',  form: 'sonnet',             page: 'report-68.html',
      image: 'images/report-62-electric-eel.jpg',
      alt: 'Collaged paper theatre with red and gold curtains: a large eel from an old natural history plate hangs in an S-curve against an old star chart, while a smaller eel swims in the dark sea below.' },
    { problem: 'Midwinter gifts',   creature: 'Domestic cat',  form: 'ballad',             page: 'report-69.html',
      image: 'images/report-54-cat.jpg',
      alt: 'Collaged paper theatre with red and gold curtains: a large tabby cat lies stretched across the stage beneath an eighteenth-century astronomical calendar wheel with a sun face at its centre, its faint reflection in the dark blue ground below.' },
    { problem: 'Scam calls', creature: 'House sparrow', form: 'sea ballad', page: 'report-71.html',
      image: 'images/report-52-sparrow.jpg',
      alt: 'Collaged paper theatre with plum velvet curtains: a pair of house sparrows, male and female, perch on a bare branch in front of an eighteenth-century astronomical calendar wheel with a sun face at its centre, a small cloud drifting beside them. Below, dark blue mountains, a cluster of purple crystals, and a deer-headed figure in a Victorian dress.' },
    { problem: 'Overlooked cats', creature: 'Octopus', form: 'ode', page: 'report-72.html',
      image: 'images/report-72-octopus.jpg',
      alt: 'Collaged paper theatre with dark red velvet curtains and gold fringe: a red octopus from an old natural history plate hangs head down in front of an eighteenth-century astronomical calendar wheel, its arms rising and curling outwards like the branches of a tree. Its faint reflection spreads through the dark blue sea below, beside a thin crescent moon, and a deer-headed figure in a Victorian dress stands to the right, one hand held out.' },

    // Large problems: they have crept onto the list. Dealt as usual, but a codicil refers them to Ethics.
    { problem: 'Rising sea levels', creature: 'Woodpecker',    form: 'alliterative verse', page: 'report-51.html', large: true,
      image: 'images/report-51-woodpecker.jpg',
      alt: 'Collaged paper theatre with blue velvet curtains: a woodpecker looks out of a round hole cut into an old star chart, its reflection upside down in the dark sea below.' },
    { problem: 'Loneliness',        creature: 'House sparrow', form: 'ballad',             page: 'report-52.html', large: true,
      image: 'images/report-52-sparrow.jpg',
      alt: 'Collaged paper theatre with plum velvet curtains: a pair of house sparrows, male and female, perch on a bare branch in front of an eighteenth-century astronomical calendar wheel with a sun face at its centre, a small cloud drifting beside them. Below, dark blue mountains, a cluster of purple crystals, and a deer-headed figure in a Victorian dress.' },
    { problem: 'Food waste',        creature: 'Hermit crab',   form: 'somonka',            page: 'report-55.html', large: true,
      image: 'images/report-55-hermit-crab.jpg',
      alt: 'Collaged paper theatre with blue velvet curtains: a hermit crab in a striped shell sits at the centre of a ring of empty seashells floating over an old star chart, reflected upside down in the sea below.' }
  ];

  // Shown when a problem has only one written solution and the visitor deals again.
  var SAME_DEAL_NOTE = 'The Ministry has dealt again. The result is unchanged.';

  // Shown wherever a register would, in a finished site, save something.
  var PROTOTYPE_NOTE = 'Thank you. This is a prototype: nothing has been stored.';

  // The Ministry's register. Paste the Google Apps Script web app URL between the quotes.
  // While it is empty, the forms behave as a prototype and store nothing.
  var REGISTER_URL = 'https://script.google.com/macros/s/AKfycbwrebm8hMo1AsYa-pkNeNDWb9FyNaDnrhTW2dC8FOWtrvl79KjC7P5nodp3FzTssXFn9Q/exec';

  // Sends one entry to the register. Text only: the page it came from, the choice, the words.
  function lodge(entry, statusEl, thanks) {
    if (!REGISTER_URL) { show(statusEl, PROTOTYPE_NOTE); return; }
    entry.page = (location.pathname.split('/').pop() || 'index.html');
    var query = new URLSearchParams(entry).toString();
    fetch(REGISTER_URL + '?' + query, { method: 'GET', mode: 'no-cors', cache: 'no-store' })
      .then(function () { show(statusEl, thanks); })
      .catch(function () { show(statusEl, 'The register could not be reached. Please try again later.'); });
  }

  function setAll(selector, text) {
    var nodes = document.querySelectorAll(selector);
    for (var i = 0; i < nodes.length; i++) { nodes[i].textContent = text; }
  }

  function show(el, text) {
    if (!el) { return; }
    if (text !== undefined) { el.textContent = text; }
    el.hidden = false;
  }

  // ---- Home: choose a problem, be dealt a creature and a form ----

  var problems = document.getElementById('problems');
  var deal = document.getElementById('deal');
  var dealStatus = document.getElementById('deal-status');
  var findings = document.getElementById('findings');
  var codicil = document.getElementById('codicil');
  var current = REPORTS[0];

  // The stage: shows the placeholder until something is dealt, then that report's production.
  var stage = document.querySelector('.consult-plate img');
  var placeholder = stage ? { src: stage.getAttribute('src'), alt: stage.getAttribute('alt') } : null;

  function stageFor(report) {
    if (!stage) { return; }
    var src = report.image || placeholder.src;
    if (stage.getAttribute('src') === src) { return; }
    stage.onerror = function () {
      stage.onerror = null;
      stage.src = placeholder.src;
      stage.alt = placeholder.alt;
    };
    stage.src = src;
    stage.alt = report.image ? report.alt : placeholder.alt;
  }

  function reportsFor(problem) {
    var list = [];
    for (var i = 0; i < REPORTS.length; i++) {
      if (REPORTS[i].problem === problem) { list.push(REPORTS[i]); }
    }
    return list;
  }

  function issue(report) {
    current = report;
    setAll('[data-problem]', report.problem);
    setAll('[data-creature]', report.creature);
    setAll('[data-form]', report.form);
    if (findings) { findings.href = report.page; }
    stageFor(report);
    if (codicil) { codicil.hidden = !report.large; }
  }

  function dealFor(problem, avoid) {
    var list = reportsFor(problem);
    if (!list.length) { return; }
    var choices = list.filter(function (r) { return r !== avoid; });
    if (!choices.length) { choices = list; }
    issue(choices[Math.floor(Math.random() * choices.length)]);
  }

  if (problems) {
    problems.addEventListener('click', function (event) {
      var button = event.target.closest('button');
      if (!button) { return; }
      var all = problems.querySelectorAll('button');
      for (var i = 0; i < all.length; i++) {
        all[i].setAttribute('aria-pressed', all[i] === button ? 'true' : 'false');
      }
      if (dealStatus) { dealStatus.hidden = true; }
      dealFor(button.textContent.trim());
    });
  }

  if (deal) {
    deal.addEventListener('click', function () {
      var several = reportsFor(current.problem).length > 1;
      dealFor(current.problem, current);
      if (dealStatus) {
        if (several) { dealStatus.hidden = true; } else { show(dealStatus, SAME_DEAL_NOTE); }
      }
    });
  }

  // ---- Broadside: objection first; amendments only for objectors ----

  var objectionForm = document.getElementById('objection-form');
  var amendmentForm = document.getElementById('amendment-form');
  if (objectionForm && amendmentForm) {
    var objectionStatus = document.getElementById('objection-status');
    objectionForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var chosen = objectionForm.querySelector('input[name="objection"]:checked');
      if (!chosen) {
        show(objectionStatus, 'Please select one option.');
        return;
      }
      if (chosen.value === 'perfect') {
        amendmentForm.hidden = true;
        lodge({ register: 'objection', choice: 'perfect' }, objectionStatus, 'Your satisfaction has been filed.');
      } else {
        objectionStatus.hidden = true;
        amendmentForm.hidden = false;
        var box = document.getElementById('amendment');
        if (box) { box.focus(); }
      }
    });

    amendmentForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var chosen = objectionForm.querySelector('input[name="objection"]:checked');
      var words = document.getElementById('amendment').value.trim();
      lodge({ register: 'objection', choice: chosen ? chosen.value : '', text: words },
        document.getElementById('amendment-status'),
        'Your objection and amendment have been lodged with the Department of Improbable Improvements.');
    });
  }

  var problemForm = document.getElementById('problem-form');
  if (problemForm) {
    // Problems already registered during this visit, so the same one is not sent twice.
    var REGISTERED_KEY = 'ministry-registered-problems';
    var registered = [];
    try { registered = JSON.parse(sessionStorage.getItem(REGISTERED_KEY) || '[]'); } catch (e) { registered = []; }

    problemForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var status = document.getElementById('problem-status');
      var words = document.getElementById('problem').value.trim();
      if (!words) { show(status, 'Please state a small problem.'); return; }
      var consent = problemForm.querySelector('input[name="consent"]:checked');
      if (!consent) { show(status, 'Please tell the Ministry whether it may publish this problem.'); return; }
      var key = words.toLowerCase().replace(/\s+/g, ' ');
      if (registered.indexOf(key) !== -1) {
        show(status, 'The Ministry already has this problem on file.');
        return;
      }
      var answer = consent.value === 'yes' ? 'It may be published.' : 'It will be kept in the register only.';
      lodge({ register: 'problem', text: words, publish: consent.value },
        status, '\u201c' + words + '\u201d has been registered. ' + answer);
      registered.push(key);
      try { sessionStorage.setItem(REGISTERED_KEY, JSON.stringify(registered)); } catch (e) {}
      problemForm.reset();
    });
  }
})();
