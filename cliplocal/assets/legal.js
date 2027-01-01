/* ClipLocal — language + theme switch for the legal pages.
   Each page holds the full English document and the Korean text as two
   <article data-lang-block="en|ko"> blocks; this script shows one at a time. */
(function () {
  'use strict';
  var LANG_KEY = 'cliplocal.doc.lang';
  var THEME_KEY = 'cliplocal.theme';

  var UI = {
    en: {
      home: 'Home', privacy: 'Privacy', refund: 'Refund policy', terms: 'Terms', support: 'Support',
      theme: 'Toggle light or dark theme', lang: 'Language',
      disclaimer: 'ClipLocal is an independent product and is not affiliated with or endorsed by Notion Labs, Inc.',
      copy: '© 2027 Creative MUNG · ClipLocal v0.1.0 · Contact: creativemung.cs@gmail.com'
    },
    ko: {
      home: '홈', privacy: '개인정보처리방침', refund: '환불 정책', terms: '이용약관', support: '고객 지원',
      theme: '라이트·다크 테마 전환', lang: '언어',
      disclaimer: 'ClipLocal은 독립 제품이며 Notion Labs, Inc.와 제휴하거나 그 보증을 받지 않았습니다.',
      copy: '© 2027 Creative MUNG · ClipLocal v0.1.0 · 문의: creativemung.cs@gmail.com'
    }
  };

  function read(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function save(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) {}
  }

  function setLang(lang) {
    if (lang !== 'en' && lang !== 'ko') lang = 'en';
    document.documentElement.setAttribute('lang', lang);
    var blocks = document.querySelectorAll('[data-lang-block]');
    for (var i = 0; i < blocks.length; i++) {
      blocks[i].hidden = blocks[i].getAttribute('data-lang-block') !== lang;
    }
    var buttons = document.querySelectorAll('[data-doc-lang]');
    for (var j = 0; j < buttons.length; j++) {
      var on = buttons[j].getAttribute('data-doc-lang') === lang;
      buttons[j].classList.toggle('active', on);
      buttons[j].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    var strings = UI[lang];
    var nodes = document.querySelectorAll('[data-ui]');
    for (var k = 0; k < nodes.length; k++) {
      var key = nodes[k].getAttribute('data-ui');
      if (strings[key] != null) nodes[k].textContent = strings[key];
    }
    var labels = document.querySelectorAll('[data-ui-aria]');
    for (var m = 0; m < labels.length; m++) {
      var akey = labels[m].getAttribute('data-ui-aria');
      if (strings[akey] != null) labels[m].setAttribute('aria-label', strings[akey]);
    }
    save(LANG_KEY, lang);
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
    save(THEME_KEY, theme === 'light' ? 'light' : 'dark');
  }

  var params = new URLSearchParams(window.location.search);
  var initialLang = params.get('lang') || read(LANG_KEY) || 'en';
  setLang(initialLang);

  var storedTheme = read(THEME_KEY);
  if (storedTheme) setTheme(storedTheme);
  var toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }
  var langButtons = document.querySelectorAll('[data-doc-lang]');
  for (var b = 0; b < langButtons.length; b++) {
    langButtons[b].addEventListener('click', function (e) {
      setLang(e.currentTarget.getAttribute('data-doc-lang'));
    });
  }
})();
