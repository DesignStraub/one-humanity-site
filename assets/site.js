/* ==========================================================================
   OneHumanity — shared behaviour
   Nav, scroll reveal, language toggle, sticker tilt.
   Every page loads this one file. Pages may define window.OH_I18N with
   extra keys before this script runs.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- current year ---------------------------------------------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* --- nav: shadow on scroll + mobile toggle --------------------------- */
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('scrolled', window.scrollY > 8);
    };
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var toggle = nav.querySelector('.nav-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('open')) {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.focus();
        }
      });
    }

    /* mark the current page in the nav */
    var here = location.pathname.split('/').pop() || 'index.html';
    nav.querySelectorAll('.nav-link').forEach(function (link) {
      var target = link.getAttribute('href');
      if (target && target === here) link.setAttribute('aria-current', 'page');
    });
  }

  /* --- theme -----------------------------------------------------------
     Follows the system until the visitor picks one. The choice is stored
     locally and applied by a one-line script in each page's <head>, so
     there is no flash of the wrong theme.
  --------------------------------------------------------------------- */
  var themeToggle = document.querySelector('[data-theme-toggle]');
  if (themeToggle) {
    var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
    var currentTheme = function () {
      return document.documentElement.getAttribute('data-theme') ||
        (darkQuery.matches ? 'dark' : 'light');
    };
    var syncThemeButton = function () {
      themeToggle.setAttribute('aria-pressed', currentTheme() === 'dark' ? 'true' : 'false');
    };
    themeToggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('onehumanity-theme', next); } catch (e) { /* private mode */ }
      syncThemeButton();
    });
    syncThemeButton();
  }

  /* --- reveal on scroll ------------------------------------------------ */
  var revealables = document.querySelectorAll('.reveal');
  if (revealables.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealables.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
      revealables.forEach(function (el) { io.observe(el); });
    }
  }

  /* --- language --------------------------------------------------------
     Supports both patterns used on the site:
       [data-i18n]         → text swapped from a dictionary
       [data-lang-content] → whole blocks shown/hidden
  --------------------------------------------------------------------- */
  var BASE_I18N = {
    de: {
      navHome: 'Start',
      navPrinciples: 'Haltung',
      navWork: 'Arbeitsweise',
      navWorkshop: 'Werkstatt',
      navDesign: '3D-Design',
      navProjects: 'Projekte',
      navAllProjects: 'Alle Projekte',
      jumpLabel: 'Bereiche',
      navTools: 'Projekte',
      navLifebar: 'LifeBar',
      navJoin: 'Mitmachen',
      navArchive: 'Archiv',
      navNews: 'Nachrichten',
      navGallery: '3D-Galerie',
      navLegal: 'Impressum',
      navPrivacy: 'Datenschutz',
      navMenu: 'Menü',
      navTheme: 'Hell/Dunkel umschalten',
      footerTagline: 'Robotik, Prototypen, Werkzeuge und 3D-Design aus Aachen.',
      footerProjects: 'Projekte',
      footerOpen: 'Offen & Videos',
      footerLegal: 'Rechtliches',
      footerRoadmap: 'Roadmap im Detail',
      footerArchive: 'Archiv & Projekthistorie',
      footerFiles: 'Dateien auf MakerWorld',
      footerBack: 'Zur Startseite'
    },
    en: {
      navHome: 'Home',
      navPrinciples: 'Principles',
      navWork: 'How we work',
      navWorkshop: 'Workshop',
      navDesign: '3D design',
      navProjects: 'Projects',
      navAllProjects: 'All projects',
      jumpLabel: 'Areas',
      navTools: 'Projects',
      navLifebar: 'LifeBar',
      navJoin: 'Take part',
      navArchive: 'Archive',
      navNews: 'News (DE)',
      navGallery: '3D gallery',
      navLegal: 'Legal notice',
      navPrivacy: 'Privacy',
      navMenu: 'Menu',
      navTheme: 'Toggle light/dark',
      footerTagline: 'Robotics, prototypes, tools and 3D design from Aachen.',
      footerProjects: 'Projects',
      footerOpen: 'Open & videos',
      footerLegal: 'Legal',
      footerRoadmap: 'Roadmap in detail',
      footerArchive: 'Archive & project history',
      footerFiles: 'Files on MakerWorld',
      footerBack: 'Back to home'
    }
  };

  var pageI18N = window.OH_I18N || { de: {}, en: {} };
  var DICT = {
    de: Object.assign({}, BASE_I18N.de, pageI18N.de || {}),
    en: Object.assign({}, BASE_I18N.en, pageI18N.en || {})
  };

  var langButtons = document.querySelectorAll('[data-lang]');

  function setLang(lang) {
    if (lang !== 'de' && lang !== 'en') lang = 'en';
    var dict = DICT[lang];

    /* pages with fixed-language body copy (legal texts) keep their lang attribute */
    if (!document.documentElement.hasAttribute('data-lang-fixed')) {
      document.documentElement.lang = lang;
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      /* format: "aria-label:navMenu" */
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var parts = pair.split(':');
        if (parts.length === 2 && dict[parts[1].trim()]) {
          el.setAttribute(parts[0].trim(), dict[parts[1].trim()]);
        }
      });
    });

    document.querySelectorAll('[data-lang-content]').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-lang-content') === lang);
    });

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    /* the closed dropdown shows the current flag and code */
    document.querySelectorAll('[data-lang-menu] .lang-current').forEach(function (cur) {
      var flag = cur.querySelector('.flag'), code = cur.querySelector('.lang-code');
      if (flag) flag.className = 'flag flag-' + lang;
      if (code) code.textContent = lang.toUpperCase();
    });

    /* let other scripts (projects.render.js) rebuild their markup */
    window.OH_LANG = lang;
    document.dispatchEvent(new CustomEvent('oh:langchange', { detail: { lang: lang } }));
  }

  /* language dropdown: closed it shows flag + code, open it lists the languages */
  function closeLangMenus() {
    document.querySelectorAll('[data-lang-menu]').forEach(function (m) {
      m.classList.remove('open');
      var b = m.querySelector('.lang-current'), l = m.querySelector('.lang-list');
      if (b) b.setAttribute('aria-expanded', 'false');
      if (l) l.hidden = true;
    });
  }
  document.querySelectorAll('[data-lang-menu]').forEach(function (menu) {
    var cur = menu.querySelector('.lang-current'), list = menu.querySelector('.lang-list');
    if (!cur || !list) return;
    cur.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !menu.classList.contains('open');
      closeLangMenus();
      if (open) {
        menu.classList.add('open'); list.hidden = false; cur.setAttribute('aria-expanded', 'true');
        var active = list.querySelector('.active'); if (active) active.focus();
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('[data-lang-menu]')) closeLangMenus();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.querySelector('[data-lang-menu].open')) {
      var cur = document.querySelector('[data-lang-menu].open .lang-current');
      closeLangMenus(); if (cur) cur.focus();
    }
  });

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-lang');
      /* remember only a choice the visitor made themselves */
      try { localStorage.setItem('oh-lang', lang); } catch (e) { /* private mode */ }
      setLang(lang);
      closeLangMenus();
    });
  });

  /* English is the default; German only when the visitor picked it */
  var stored = null;
  try { stored = localStorage.getItem('oh-lang'); } catch (e) { /* ignore */ }
  setLang(stored || 'en');

  /* --- sticker tilt ---------------------------------------------------- */
  var stickerCard = document.querySelector('[data-sticker]');
  if (stickerCard && !reduceMotion) {
    var tilt = stickerCard.querySelector('.sticker');
    var sheen = stickerCard.querySelector('.sticker-sheen');

    var move = function (clientX, clientY) {
      var rect = stickerCard.getBoundingClientRect();
      var x = clientX - rect.left;
      var y = clientY - rect.top;
      var nx = (x / rect.width) * 2 - 1;
      var ny = (y / rect.height) * 2 - 1;

      tilt.classList.add('is-hovered');
      tilt.style.transform =
        'rotateX(' + (-ny * 15).toFixed(2) + 'deg) ' +
        'rotateY(' + (nx * 15).toFixed(2) + 'deg) ' +
        'translate(' + (nx * 6).toFixed(2) + 'px,' + (ny * 3).toFixed(2) + 'px) scale(1.03)';

      if (sheen) {
        sheen.style.opacity = '1';
        sheen.style.transform = 'translateX(' + (-120 + (x / rect.width) * 180) + '%) rotate(10deg)';
      }
      stickerCard.style.transform = 'translateY(-3px)';
    };

    var reset = function () {
      tilt.classList.remove('is-hovered');
      tilt.style.transform = '';
      if (sheen) {
        sheen.style.opacity = '0';
        sheen.style.transform = 'translateX(-120%) rotate(10deg)';
      }
      stickerCard.style.transform = '';
    };

    stickerCard.addEventListener('mouseenter', function (e) { move(e.clientX, e.clientY); });
    stickerCard.addEventListener('mousemove', function (e) { move(e.clientX, e.clientY); });
    stickerCard.addEventListener('mouseleave', reset);
    stickerCard.addEventListener('touchmove', function (e) {
      var t = e.touches[0];
      if (t) move(t.clientX, t.clientY);
    }, { passive: true });
    stickerCard.addEventListener('touchend', reset);
  }

})();
