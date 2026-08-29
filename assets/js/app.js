// Renders an emotion exploration page from window.EMOTIONS[data-emotion].
// Bilingual text is emitted as <span class="en"> / <span class="zh"> pairs;
// CSS (driven by <html class="lang-*">) shows one and hides the other.
(function () {
  'use strict';

  var PATHWAY = [
    ['Notice', '看见'], ['Feel', '感受'], ['Name', '命名'],
    ['Understand', '理解'], ['Respond', '回应'], ['Reflect', '回望']
  ];
  var ACCENT_VAR = { blue: 'var(--blue)', yellow: 'var(--yellow)', red: 'var(--red)', purple: 'var(--purple)' };
  var NEXT_EMOTION = { sadness: 'happiness', happiness: 'anger', anger: 'fear', fear: 'sadness' };

  function b(en, zh) {
    return '<span class="en">' + en + '</span><span class="zh">' + zh + '</span>';
  }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  function syncLanguageAttributes() {
    var lang = document.documentElement.classList.contains('lang-en') ? 'en' : 'zh';
    document.querySelectorAll('[data-label-en][data-label-zh]').forEach(function (e) {
      e.setAttribute('aria-label', lang === 'en' ? e.dataset.labelEn : e.dataset.labelZh);
    });
    document.querySelectorAll('[data-placeholder-en][data-placeholder-zh]').forEach(function (e) {
      e.setAttribute('placeholder', lang === 'en' ? e.dataset.placeholderEn : e.dataset.placeholderZh);
    });
  }

  function render() {
    var main = document.querySelector('.emotion-page');
    if (!main) return;
    var key = main.getAttribute('data-emotion');
    var d = window.EMOTIONS && window.EMOTIONS[key];
    if (!d) return;
    var coreOnly = main.getAttribute('data-core-only') === 'true';

    document.documentElement.style.setProperty('--accent', ACCENT_VAR[d.accent] || 'var(--blue)');

    var root = document.getElementById('emotion-root');
    root.innerHTML = buildIntro(d, key) + buildPath(coreOnly) + buildSections(d, key, coreOnly);

    wireFeel(d);
    wireName(d);
    wireStay(d);
    wireCards();
    syncLanguageAttributes();
  }

  function buildIntro(d, key) {
    return '' +
      '<div class="emotion-intro">' +
        '<div class="emotion-intro-copy">' +
          '<a class="text-link" href="index.html"><span class="en">← Back to all feelings</span><span class="zh">← 回到情绪入口</span></a>' +
          '<p class="eyebrow"><span class="en">' + esc(d.label.en) + '</span><span class="zh">' + esc(d.label.zh) + '</span></p>' +
          '<h1>' + b(d.title.en, d.title.zh) + '</h1>' +
        '</div>' +
        '<div class="emotion-intro-visual">' +
          '<div class="emotion-portrait portrait-' + esc(key) + '" aria-hidden="true">' +
            buildPortraitMotif(key) + creatureMarkup(key, 'portrait-creature') +
            '<span class="portrait-shadow"></span>' +
          '</div>' +
          '<div class="intro-note">' +
            '<span class="blue-swatch" aria-hidden="true"></span>' +
            '<p>' + b(d.intro.en, d.intro.zh) + '</p>' +
            '<small>' + b(d.pause.en, d.pause.zh) + '</small>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function buildPath(coreOnly) {
    var items = PATHWAY.map(function (p, i) {
      var state = coreOnly && i > 2 ? ' is-later' : ' is-current';
      return '<span class="' + state.trim() + '"><i aria-hidden="true">0' + (i + 1) + '</i><b>' + b(p[0], p[1]) + '</b></span>';
    }).join('');
    return '<nav class="explore-path" aria-label="Emotion exploration pathway" data-label-en="Emotion exploration pathway" data-label-zh="情绪探索路径">' + items + '</nav>';
  }

  function buildPortraitMotif(key) {
    if (key === 'sadness') return '<span class="portrait-cloud cloud-one"></span><span class="portrait-cloud cloud-two"></span><span class="portrait-rain rain-one"></span><span class="portrait-rain rain-two"></span><span class="portrait-rain rain-three"></span>';
    if (key === 'happiness') return '<span class="portrait-spark spark-one">✦</span><span class="portrait-spark spark-two">＋</span><span class="portrait-spark spark-three">○</span>';
    if (key === 'anger') return '<span class="portrait-heat heat-one"></span><span class="portrait-heat heat-two"></span><span class="portrait-heat heat-three"></span>';
    return '<span class="portrait-alert alert-one"></span><span class="portrait-alert alert-two"></span><span class="portrait-alert alert-three"></span>';
  }

  function creatureMarkup(key, extraClass) {
    return '<img class="feeling-creature creature-' + esc(key) + ' ' + extraClass + '" src="assets/img/monster-' + esc(key) + '.svg" alt="" decoding="async" />';
  }

  function buildSections(d, key, coreOnly) {
    var core = buildFeel(d) + buildName(d) + buildStay(d, key);
    return coreOnly ? core + buildDeferred() : core + buildUnderstand(d) + buildRespond(d) + buildReflect(d, key);
  }

  function sectionOpen(num, className, titleEn, titleZh, qEn, qZh) {
    return '<section class="explore-section ' + className + '">' +
      '<div class="explore-heading"><span>' + num + '</span><div>' +
        '<h2>' + b(titleEn, titleZh) + '</h2>' +
        '<p>' + b(qEn, qZh) + '</p>' +
      '</div></div>';
  }

  function buildFeel(d) {
    var f = d.feel;
    var points = f.places.map(function (p) {
      return '<button type="button" class="body-point point-' + p.key + '" data-key="' + p.key +
        '" aria-pressed="false" aria-label="' + esc(p.label.zh) + '" data-label-en="' + esc(p.label.en) + '" data-label-zh="' + esc(p.label.zh) + '"></button>';
    }).join('');
    var choices = f.places.map(function (p) {
      return '<button type="button" data-key="' + p.key + '" aria-pressed="false">' + b(p.label.en, p.label.zh) + '</button>';
    }).join('');
    return sectionOpen('01', 'feel-section', 'Feel it.', '感受它', f.question.en, f.question.zh) +
      '<div class="feel-workspace">' +
        '<div class="body-map" aria-label="' + esc(f.question.zh) + '" data-label-en="' + esc(f.question.en) + '" data-label-zh="' + esc(f.question.zh) + '">' +
          '<span class="body-head" aria-hidden="true"></span>' +
          '<span class="body-neck" aria-hidden="true"></span>' +
          '<span class="body-torso" aria-hidden="true"></span>' +
          '<span class="body-arm left" aria-hidden="true"></span>' +
          '<span class="body-arm right" aria-hidden="true"></span>' +
          '<span class="body-leg left" aria-hidden="true"></span>' +
          '<span class="body-leg right" aria-hidden="true"></span>' +
          points +
        '</div>' +
        '<div class="choice-area">' +
          '<p>' + b(f.body.en, f.body.zh) + '</p>' +
          '<div class="soft-choices">' + choices + '</div>' +
          '<p class="response-line" id="feel-response" aria-live="polite"></p>' +
        '</div>' +
      '</div></section>';
  }

  function buildName(d) {
    var n = d.name;
    var scraps = n.words.map(function (w, i) {
      return '<button type="button" class="word-scrap word-' + (i + 1) + '" data-i="' + i + '" aria-pressed="false">' +
        '<strong>' + b(w.name.en, w.name.zh) + '</strong>' +
        '<small>' + b(w.detail.en, w.detail.zh) + '</small>' +
      '</button>';
    }).join('');
    return sectionOpen('02', 'name-section', 'Name it.', '说出它', n.question.en, n.question.zh) +
      '<p class="section-prompt">' + b(n.body.en, n.body.zh) + '</p>' +
      '<div class="word-field">' + scraps + '</div>' +
      '<p class="response-line" id="name-response" aria-live="polite"></p></section>';
  }

  function buildStay(d, key) {
    var s = d.stay;
    return sectionOpen('03', 'stay-section', 'Stay with it.', '陪着它', s.question.en, s.question.zh) +
      '<div class="breathing-space" id="breath-space">' +
        '<div class="stay-scene" aria-hidden="true">' +
          '<div class="breath-orbit"><span></span></div>' +
          creatureMarkup(key, 'stay-creature') +
          '<div class="soft-pillow"></div>' +
        '</div>' +
        '<div>' +
          '<p>' + b(s.body.en, s.body.zh) + '</p>' +
          '<button class="breath-button" id="breath-btn" type="button">' + b(s.breathe.en, s.breathe.zh) + '</button>' +
        '</div>' +
      '</div></section>';
  }

  function buildUnderstand(d) {
    var u = d.understand;
    var prompts = u.prompts.map(function (p) {
      return '<div class="reflect-prompt">' + b(p.en, p.zh) + '</div>';
    }).join('');
    return sectionOpen('04', 'understand-section', 'Understand it.', '理解它', u.question.en, u.question.zh) +
      '<p class="section-prompt">' + b(u.body.en, u.body.zh) + '</p>' +
      prompts + '</section>';
  }

  function buildRespond(d) {
    var r = d.respond;
    var cards = r.options.map(function (o, i) {
      return '<button type="button" class="option-card" data-i="' + i + '" aria-pressed="false">' +
        '<strong>' + b(o.title.en, o.title.zh) + '</strong>' +
        '<small>' + b(o.detail.en, o.detail.zh) + '</small>' +
      '</button>';
    }).join('');
    return sectionOpen('05', 'respond-section', 'Respond to it.', '回应它', r.question.en, r.question.zh) +
      '<p class="section-prompt">' + b(r.body.en, r.body.zh) + '</p>' +
      '<div class="option-cards">' + cards + '</div>' +
      '<p class="option-reveal" id="respond-reveal" aria-live="polite"></p></section>';
  }

  function buildReflect(d, key) {
    var r = d.reflect;
    var next = NEXT_EMOTION[key] || 'sadness';
    var nextData = window.EMOTIONS[next];
    return sectionOpen('06', 'reflect-section', 'Reflect on it.', '回望它', r.question.en, r.question.zh) +
      '<p class="section-prompt">' + b(r.body.en, r.body.zh) + '</p>' +
      '<label class="reflection-write"><span>' + b('If you like, leave one sentence for yourself.', '如果愿意，给自己留下一句话。') + '</span>' +
        '<textarea rows="3" data-placeholder-en="What I noticed today…" data-placeholder-zh="今天，我留意到……" placeholder="今天，我留意到……"></textarea></label>' +
      '<p class="closing-note"><span class="seal" aria-hidden="true"></span><br>' +
        b(r.closing.en, r.closing.zh) + '</p>' +
      '<footer class="emotion-footer">' +
        '<a href="index.html"><span class="en">← Back to the beginning</span><span class="zh">← 回到开始</span></a>' +
        '<a href="' + next + '.html">' + b('Explore ' + esc(nextData.title.en) + ' next →', '接着探索' + esc(nextData.title.zh) + ' →') + '</a>' +
        '<a href="science.html"><span class="en">The science behind the experience ↗</span><span class="zh">体验背后的科学 ↗</span></a>' +
      '</footer></section>';
  }

  function buildDeferred() {
    return '<aside class="deferred-steps">' +
      '<p class="section-label">' + b('THE PATH CONTINUES', '路径还会继续') + '</p>' +
      '<h2>' + b('Understand → Respond → Reflect', '理解 → 回应 → 回望') + '</h2>' +
      '<p>' + b('For now, we pause after these three moments. Understanding, responding, and reflecting will continue in the fuller experience.', '这一次，我们先在三个时刻之后停一停。理解、回应与回望，会在完整体验中继续。') + '</p>' +
      '<a href="science.html">' + b('Learn the science behind the experience ↗', '了解体验背后的科学 ↗') + '</a>' +
    '</aside>';
  }

  // ---- interactions ----
  function wireFeel(d) {
    var f = d.feel;
    var resp = document.getElementById('feel-response');
    var points = document.querySelectorAll('#emotion-root .body-point');
    var choices = document.querySelectorAll('#emotion-root .soft-choices button');
    function select(key) {
      var place = f.places.filter(function (p) { return p.key === key; })[0];
      if (!place) return;
      points.forEach(function (p) {
        var selected = p.getAttribute('data-key') === key;
        p.classList.toggle('is-selected', selected);
        p.setAttribute('aria-pressed', selected ? 'true' : 'false');
      });
      choices.forEach(function (c) {
        var selected = c.getAttribute('data-key') === key;
        c.classList.toggle('is-selected', selected);
        c.setAttribute('aria-pressed', selected ? 'true' : 'false');
      });
      resp.innerHTML = '<span class="en">' + esc(f.response.en.replace('{place}', place.label.en)) +
        '</span><span class="zh">' + esc(f.response.zh.replace('{place}', place.label.zh)) + '</span>';
      resp.classList.add('is-visible');
    }
    points.forEach(function (p) { p.addEventListener('click', function () { select(p.getAttribute('data-key')); }); });
    choices.forEach(function (c) { c.addEventListener('click', function () { select(c.getAttribute('data-key')); }); });
  }

  function wireName(d) {
    var n = d.name;
    var resp = document.getElementById('name-response');
    var scraps = document.querySelectorAll('#emotion-root .word-scrap');
    scraps.forEach(function (s) {
      s.addEventListener('click', function () {
        var w = n.words[+s.getAttribute('data-i')];
        scraps.forEach(function (x) { x.classList.remove('is-selected'); x.setAttribute('aria-pressed', 'false'); });
        s.classList.add('is-selected');
        s.setAttribute('aria-pressed', 'true');
        resp.innerHTML = '<span class="en">' + esc(n.response.en.replace('{name}', w.name.en)) +
          '</span><span class="zh">' + esc(n.response.zh.replace('{name}', w.name.zh)) + '</span>';
        resp.classList.add('is-visible');
      });
    });
  }

  function wireStay(d) {
    var s = d.stay;
    var space = document.getElementById('breath-space');
    var btn = document.getElementById('breath-btn');
    if (!btn) return;
    var state = 'idle';
    btn.addEventListener('click', function () {
      if (state === 'breathing') return;
      state = 'breathing';
      space.classList.remove('breath-done');
      space.classList.add('breath-breathing');
      btn.innerHTML = b(s.breathing.en, s.breathing.zh);
      window.setTimeout(function () {
        state = 'done';
        space.classList.remove('breath-breathing');
        space.classList.add('breath-done');
        btn.innerHTML = b(s.afterBreath.en, s.afterBreath.zh);
      }, 2600);
    });
  }

  function wireCards() {
    var reveal = document.getElementById('respond-reveal');
    document.querySelectorAll('#emotion-root .option-card').forEach(function (c) {
      c.addEventListener('click', function () {
        var selected = !c.classList.contains('is-selected');
        document.querySelectorAll('#emotion-root .option-card').forEach(function (x) { x.classList.remove('is-selected'); x.setAttribute('aria-pressed', 'false'); });
        c.classList.toggle('is-selected', selected);
        c.setAttribute('aria-pressed', selected ? 'true' : 'false');
        if (reveal) {
          reveal.innerHTML = selected ? b('You can begin with this one small response. You can choose again at any time.', '可以先从这个小小的回应开始。你随时都可以重新选择。') : '';
          reveal.classList.toggle('is-visible', selected);
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
  document.addEventListener('languagechange', syncLanguageAttributes);
})();
