/* =====================================================
   CARNICERÍA J. CARLES – script.js
   ===================================================== */

(function () {
  'use strict';

  /* ---- DOM refs ---- */
  const navbar       = document.getElementById('navbar');
  const burger       = document.getElementById('burger');
  const navPanel     = document.getElementById('navPanel');
  const navOverlay   = document.getElementById('navOverlay');
  const navPanelClose = document.getElementById('navPanelClose');
  const panelLinks   = document.querySelectorAll('.nav-panel-link');
  const backToTop    = document.getElementById('backToTop');

  /* ====================================================
     NAVBAR — scroll state (solid background, no backdrop-filter)
     ==================================================== */
  function updateNavbar() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar(); // run once on load

  /* ====================================================
     MOBILE MENU
     Panel: position:fixed, inset:0, z-index:200
     Overlay: position:fixed, inset:0, z-index:150
     No backdrop-filter anywhere in this flow
     ==================================================== */
  function openMenu() {
    navPanel.classList.add('open');
    navOverlay.classList.add('active');
    burger.classList.add('active');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navPanel.classList.remove('open');
    navOverlay.classList.remove('active');
    burger.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', function () {
    if (navPanel.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navPanelClose.addEventListener('click', closeMenu);
  navOverlay.addEventListener('click', closeMenu);

  // Close on panel link click
  panelLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navPanel.classList.contains('open')) {
      closeMenu();
    }
  });

  /* ====================================================
     BACK TO TOP BUTTON
     ==================================================== */
  function updateBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', updateBackToTop, { passive: true });

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ====================================================
     SCROLL-IN ANIMATIONS (IntersectionObserver)
     ==================================================== */
  const animatedEls = document.querySelectorAll(
    '.producto-card, .corte-card, .porque-card, ' +
    '.info-block, .nosotros-value, .hero-badge, ' +
    '.nosotros-image-col, .nosotros-text-col, ' +
    '.tambien-ofrecemos'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    animatedEls.forEach(function (el, i) {
      el.classList.add('fade-in');
      // stagger siblings in same parent
      var siblings = el.parentElement.querySelectorAll(
        '.producto-card, .corte-card, .porque-card, .info-block, .nosotros-value'
      );
      siblings.forEach(function (sib, idx) {
        if (sib === el) {
          var delay = Math.min(idx * 80, 300);
          el.style.transitionDelay = delay + 'ms';
        }
      });
      observer.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    animatedEls.forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
  }

  /* ====================================================
     SMOOTH SCROLL for anchor links (fallback for older browsers)
     ==================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      var navH = parseInt(getComputedStyle(document.documentElement)
                          .getPropertyValue('--nav-height'), 10) || 72;
      var top = target.getBoundingClientRect().top + window.scrollY - navH;

      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ====================================================
     ACTIVE NAV LINK HIGHLIGHT on scroll
     ==================================================== */
  var sections = document.querySelectorAll('section[id]');
  var navLinks  = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    var scrollPos = window.scrollY + 120;
    sections.forEach(function (section) {
      if (
        scrollPos >= section.offsetTop &&
        scrollPos < section.offsetTop + section.offsetHeight
      ) {
        navLinks.forEach(function (link) {
          link.style.color = '';
          link.style.background = '';
        });
        var active = document.querySelector('.nav-link[href="#' + section.id + '"]');
        if (active) {
          active.style.color = '#fff';
          active.style.background = 'rgba(255,255,255,0.12)';
        }
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

})();
