/* Youssef Rafaat — portfolio interactions */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme ---------- */
  var toggle = document.getElementById('themeToggle');

  function syncToggle() {
    var isLight = root.getAttribute('data-theme') === 'light';
    toggle.setAttribute('aria-pressed', String(isLight));
    toggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isLight ? '#f4eee6' : '#071320');
  }

  if (toggle) {
    syncToggle();
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('yr-theme', next); } catch (e) {}
      syncToggle();
    });
  }

  /* ---------- Header on scroll + progress ---------- */
  var header = document.getElementById('siteHeader');
  var progress = document.getElementById('progressBar');
  var toTop = document.getElementById('toTop');

  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle('is-stuck', y > 24);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
    }
    if (toTop) toTop.classList.toggle('is-visible', y > 700);
  }

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var mobileMenu = document.getElementById('mobileMenu');

  function closeMenu() {
    if (!mobileMenu || mobileMenu.hidden) return;
    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var open = mobileMenu.hidden;
      mobileMenu.hidden = !open;
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  /* ---------- Scroll spy ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealables = document.querySelectorAll('.reveal, .timeline-item');
  /* Stagger siblings so grids and lists reveal in sequence */
  var staggerSeen = new WeakMap();
  revealables.forEach(function (el) {
    if (el.style.getPropertyValue('--d')) return;
    var parent = el.parentNode;
    var n = staggerSeen.get(parent) || 0;
    staggerSeen.set(parent, n + 1);
    if (n > 0) el.style.setProperty('--d', String(Math.min(n, 6)));
  });
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduceMotion) { el.textContent = String(target); return; }
    var start = performance.now();
    var dur = 1200;
    function tick(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { runCounter(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- Hero pointer glow ---------- */
  var glow = document.getElementById('heroGlow');
  var hero = document.getElementById('hero');
  if (glow && hero && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      glow.style.transform = 'translate(' + (x * 46) + 'px,' + (y * 32) + 'px)';
    });
    hero.addEventListener('pointerleave', function () {
      glow.style.transform = '';
    });
  }

  /* ---------- Certificate lightbox ---------- */
  var certificates = [
    { src: 'assets/certs/cert-11-udemy-responsive.jpg', title: 'Build Responsive Real-World Websites with HTML and CSS', meta: 'Udemy — June 2026' },
    { src: 'assets/certs/cert-08-depi-angular.jpg', title: 'Software Development — Angular Frontend Web Developer', meta: 'Digital Egypt Pioneers Program, Ministry of Communications and IT — June to December 2025' },
    { src: 'assets/certs/cert-09-depi-leader.jpg', title: 'Certificate of Appreciation — Team Leader', meta: 'Digital Egypt Pioneers Program, Ministry of Communications and IT — June to December 2025' },
    { src: 'assets/certs/cert-10-depi-english.jpg', title: 'Business English Track — Round 3', meta: 'Digital Egypt Pioneers Program — SYE English Community, June to December 2025' },
    { src: 'assets/certs/cert-12-upskilling-angular.jpg', title: 'Frontend Angular Job Simulation Bootcamp', meta: 'UPSKILLING (IT Training Center) — January 2025' },
    { src: 'assets/certs/cert-07-responsive.jpg', title: 'Responsive Web Design', meta: 'University of London, Goldsmiths — Coursera, September 2021' },
    { src: 'assets/certs/cert-06-bootstrap4.jpg', title: 'Front-End Web UI Frameworks and Tools: Bootstrap 4', meta: 'The Hong Kong University of Science and Technology — Coursera, September 2021' },
    { src: 'assets/certs/cert-05-css3.jpg', title: 'Introduction to CSS3', meta: 'University of Michigan — Coursera, August 2021' },
    { src: 'assets/certs/cert-04-html5.jpg', title: 'Introduction to HTML5', meta: 'University of Michigan — Coursera, August 2021' },
    { src: 'assets/certs/cert-03-duke-js.jpg', title: 'Programming Foundations with JavaScript, HTML and CSS — with honors', meta: 'Duke University — Coursera, August 2021' },
    { src: 'assets/certs/cert-02-intro-web-dev.jpg', title: 'Introduction to Web Development', meta: 'University of California, Davis — Coursera, July 2021' },
    { src: 'assets/certs/cert-01-egypt-fwd.jpg', title: 'Web Development Challenger Track', meta: 'Egypt FWD — Ministry of Communications and Information Technology, December 2020' }
  ];

  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxPrev = document.getElementById('lightboxPrev');
  var lightboxNext = document.getElementById('lightboxNext');
  var current = 0;
  var lastFocus = null;

  function show(index) {
    current = (index + certificates.length) % certificates.length;
    var item = certificates[current];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCaption.textContent = item.title + ' — ' + item.meta;
  }

  function openLightbox(index) {
    lastFocus = document.activeElement;
    show(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll('.cert-card').forEach(function (card) {
    card.addEventListener('click', function () {
      openLightbox(parseInt(card.getAttribute('data-index'), 10) || 0);
    });
  });

  if (lightbox) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', function () { show(current - 1); });
    lightboxNext.addEventListener('click', function () { show(current + 1); });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
  }

  /* ---------- Card tilt (subtle, pointer devices only) ---------- */
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.work-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'translateY(-6px) rotateX(' + (-y * 3) + 'deg) rotateY(' + (x * 3) + 'deg)';
      });
      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ---------- Year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
