/**
 * SAHYADRI SQUAD - Main JavaScript
 *
 * Listens for the 'sahyadri:ready' custom event fired by components.js
 * AFTER header / footer / floating buttons have been injected into the DOM.
 * This guarantees that every querySelector finds real elements.
 */

window.addEventListener('sahyadri:ready', function () {
  'use strict';

  /* =========================
     STICKY HEADER
     ========================= */
  function initStickyHeader() {
    var siteHeader = document.querySelector('.site-header');
    if (!siteHeader) return;
    function onScroll() {
      if (window.scrollY > 60) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once immediately
  }

  /* =========================
     MOBILE NAV TOGGLE
     ========================= */
  function initMobileNav() {
    var navToggle = document.querySelector('.nav-toggle');
    var mobileNav = document.getElementById('mobile-nav');
    var closeBtn  = document.querySelector('.mobile-nav__close');

    if (!navToggle || !mobileNav) return;

    function openNav() {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
      navToggle.classList.add('open');
      navToggle.setAttribute('aria-expanded', 'true');
    }

    function closeNav() {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }

    navToggle.addEventListener('click', function () {
      mobileNav.classList.contains('open') ? closeNav() : openNav();
    });

    if (closeBtn) closeBtn.addEventListener('click', closeNav);

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) closeNav();
    });

    // Close when clicking a nav link
    mobileNav.querySelectorAll('.mobile-nav__link, .mobile-nav__sub-link').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });
  }

  /* =========================
     ACTIVE NAV HIGHLIGHTING
     ========================= */
  function initActiveNav() {
    var path = window.location.pathname;
    // Normalise: strip leading slash, strip trailing /index.html → /
    var normPath = path.replace(/\/index\.html$/, '/').replace(/^\//, '');

    document.querySelectorAll('.nav-link, .mobile-nav__link').forEach(function (link) {
      var href = link.getAttribute('href') || '';
      if (!href || href === '#') return;
      // Strip query string and leading ../  prefix
      var hrefClean = href.split('?')[0].replace(/^(\.\.\/)+/, '').replace(/^\.\//, '');
      hrefClean = hrefClean.replace(/\/index\.html$/, '/').replace(/^\//, '');

      link.classList.remove('active');
      // Exact match OR current page is under that section
      if (hrefClean && normPath === hrefClean) {
        link.classList.add('active');
      }
    });
  }

  /* =========================
     BACK TO TOP
     ========================= */
  function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =========================
     SCROLL REVEAL
     ========================= */
  function initScrollReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    els.forEach(function (el) { obs.observe(el); });
  }

  /* =========================
     COUNTER ANIMATION
     ========================= */
  function initCounters() {
    var counters = document.querySelectorAll('[data-count]');
    if (!counters.length || !('IntersectionObserver' in window)) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el     = entry.target;
        var target = parseInt(el.dataset.count, 10) || 0;
        var step   = target / (1500 / 16);
        var current = 0;
        var timer = setInterval(function () {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current).toLocaleString('en-IN');
        }, 16);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { obs.observe(c); });
  }

  /* =========================
     ACCORDION / FAQ
     ========================= */
  function initAccordions() {
    document.querySelectorAll('.accordion-item').forEach(function (item) {
      var trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;
      trigger.setAttribute('aria-expanded', 'false');
      trigger.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        // Close all
        document.querySelectorAll('.accordion-item.open').forEach(function (i) {
          i.classList.remove('open');
          var t = i.querySelector('.accordion-trigger');
          if (t) t.setAttribute('aria-expanded', 'false');
        });
        // Toggle clicked
        if (!isOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* =========================
     SMOOTH SCROLL ANCHORS
     ========================= */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var id = anchor.getAttribute('href');
        if (id === '#') return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var header = document.querySelector('.site-header');
        var offset = header ? header.offsetHeight + 16 : 80;
        var top    = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  /* =========================
     LAZY LOAD IMAGES
     ========================= */
  function initLazyLoad() {
    var imgs = document.querySelectorAll('img[data-src]');
    if (!imgs.length) return;
    if (!('IntersectionObserver' in window)) {
      imgs.forEach(function (img) { img.src = img.dataset.src; img.removeAttribute('data-src'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        obs.unobserve(img);
      });
    }, { rootMargin: '200px' });
    imgs.forEach(function (img) { obs.observe(img); });
  }

  /* =========================
     TOUR SEARCH WIDGET (Home)
     ========================= */
  function initTourSearch() {
    var form = document.getElementById('tour-search-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var dest     = (form.querySelector('[name="destination"]') || {}).value || '';
      var activity = (form.querySelector('[name="activity"]')    || {}).value || '';
      var when     = (form.querySelector('[name="when"]')        || {}).value || '';
      var params   = new URLSearchParams();
      if (dest)     params.set('destination', dest);
      if (activity) params.set('activity', activity);
      if (when)     params.set('when', when);
      var depth  = window.location.pathname.split('/').filter(Boolean).length;
      var prefix = depth === 0 ? 'tours/index.html' : '../tours/index.html';
      window.location.href = prefix + (params.toString() ? '?' + params.toString() : '');
    });
  }

  /* =========================
     TOUR FILTERS (tours/index.html)
     ========================= */
  function initTourFilters() {
    var filterForm = document.getElementById('tour-filter-form');
    var grid       = document.getElementById('tours-grid');
    if (!filterForm || !grid) return;

    function applyFilters() {
      var difficultyEl = filterForm.querySelector('[name="difficulty"]:checked');
      var durationEl   = filterForm.querySelector('[name="duration"]:checked');
      var activityEl   = filterForm.querySelector('[name="activity"]');
      var regionEl     = filterForm.querySelector('[name="region"]');

      var difficulty = difficultyEl ? difficultyEl.value : 'all';
      var duration   = durationEl   ? durationEl.value   : 'all';
      var activity   = activityEl   ? activityEl.value   : 'all';
      var region     = regionEl     ? regionEl.value     : 'all';

      var visible = 0;
      grid.querySelectorAll('.tour-card-wrapper').forEach(function (wrapper) {
        var card = wrapper.querySelector('.tour-card');
        if (!card) return;
        var ok =
          (difficulty === 'all' || card.dataset.difficulty === difficulty) &&
          (duration   === 'all' || card.dataset.duration   === duration)   &&
          (activity   === 'all' || card.dataset.activity   === activity)   &&
          (region     === 'all' || card.dataset.region     === region);
        wrapper.style.display = ok ? '' : 'none';
        if (ok) visible++;
      });

      var noResults = document.getElementById('no-results');
      if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';

      var countEl = document.getElementById('tours-count');
      if (countEl) countEl.innerHTML = 'Showing <strong>' + visible + '</strong> tours';
    }

    filterForm.addEventListener('change', applyFilters);

    var resetBtn = document.getElementById('reset-filters');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        filterForm.reset();
        applyFilters();
      });
    }

    // Apply URL params
    var urlParams     = new URLSearchParams(window.location.search);
    var activityParam = urlParams.get('activity');
    if (activityParam) {
      var sel = filterForm.querySelector('[name="activity"]');
      if (sel) { sel.value = activityParam; applyFilters(); }
    } else {
      applyFilters(); // Show initial count
    }
  }

  /* =========================
     SORT TOURS
     ========================= */
  function initSortTours() {
    var sortSel = document.getElementById('sort-tours');
    var grid    = document.getElementById('tours-grid');
    if (!sortSel || !grid) return;

    sortSel.addEventListener('change', function () {
      var val      = sortSel.value;
      var wrappers = Array.from(grid.querySelectorAll('.tour-card-wrapper'));
      wrappers.sort(function (a, b) {
        var ca = a.querySelector('.tour-card');
        var cb = b.querySelector('.tour-card');
        if (!ca || !cb) return 0;
        if (val === 'price-asc')  return (parseInt(ca.dataset.price) || 0) - (parseInt(cb.dataset.price) || 0);
        if (val === 'price-desc') return (parseInt(cb.dataset.price) || 0) - (parseInt(ca.dataset.price) || 0);
        if (val === 'popular')    return (parseInt(cb.dataset.rating) || 0) - (parseInt(ca.dataset.rating) || 0);
        return 0;
      });
      wrappers.forEach(function (w) { grid.appendChild(w); });
    });
  }

  /* =========================
     MOBILE FILTER DRAWER
     ========================= */
  function initFilterDrawer() {
    var toggle   = document.getElementById('filter-toggle');
    var drawer   = document.getElementById('filter-drawer');
    var closeBtn = document.getElementById('filter-close');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', function () {
      drawer.classList.add('open');
      document.body.style.overflow = 'hidden';
      toggle.setAttribute('aria-expanded', 'true');
    });

    function closeDrawer() {
      drawer.classList.remove('open');
      document.body.style.overflow = '';
      toggle.setAttribute('aria-expanded', 'false');
    }

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

    // Click outside panel to close
    document.addEventListener('click', function (e) {
      if (drawer.classList.contains('open') && !drawer.contains(e.target) && e.target !== toggle) {
        closeDrawer();
      }
    });
  }

  /* =========================
     GALLERY FILTER TABS
     ========================= */
  function initGalleryFilter() {
    var tabs  = document.querySelectorAll('.gallery-tab');
    var items = document.querySelectorAll('.gallery-item');
    if (!tabs.length || !items.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        // Deactivate all tabs
        tabs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        // Activate clicked tab
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        var filter = tab.dataset.filter;

        items.forEach(function (item) {
          if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = '';
            // Re-trigger reveal
            item.classList.remove('visible');
            setTimeout(function () { item.classList.add('visible'); }, 50);
          } else {
            item.style.display = 'none';
          }
        });
      });
    });

    // Show all items on load
    items.forEach(function (item) { item.classList.add('visible'); });
  }

  /* =========================
     LIGHTBOX
     ========================= */
  function initLightbox() {
    var lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    var imgEl     = lightbox.querySelector('.lightbox__img');
    var captionEl = lightbox.querySelector('.lightbox__caption');
    var closeBtn  = lightbox.querySelector('.lightbox__close');
    var prevBtn   = lightbox.querySelector('.lightbox__prev');
    var nextBtn   = lightbox.querySelector('.lightbox__next');

    var items   = [];
    var current = 0;

    function show(index) {
      current = ((index % items.length) + items.length) % items.length;
      if (imgEl)     { imgEl.src = items[current].src; imgEl.alt = items[current].caption || ''; }
      if (captionEl) captionEl.textContent = items[current].caption || '';
    }

    function openLightbox(group, startIndex) {
      var triggers = Array.from(document.querySelectorAll('[data-lightbox="' + group + '"]'));
      items = triggers.map(function (el) {
        return {
          src:     el.dataset.src || (el.querySelector('img') ? el.querySelector('img').src : ''),
          caption: el.dataset.caption || ''
        };
      });
      if (!items.length) return;
      show(startIndex);
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn)  prevBtn.addEventListener('click', function () { show(current - 1); });
    if (nextBtn)  nextBtn.addEventListener('click', function () { show(current + 1); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape')     closeLightbox();
      if (e.key === 'ArrowRight') show(current + 1);
      if (e.key === 'ArrowLeft')  show(current - 1);
    });

    // Attach click to all triggers
    document.querySelectorAll('[data-lightbox]').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        var group    = trigger.dataset.lightbox;
        var triggers = Array.from(document.querySelectorAll('[data-lightbox="' + group + '"]'));
        openLightbox(group, triggers.indexOf(trigger));
      });
    });
  }

  /* =========================
     TESTIMONIALS CAROUSEL
     ========================= */
  function initCarousel() {
    var carousel = document.getElementById('testimonials-carousel');
    if (!carousel) return;

    var track  = carousel.querySelector('.carousel-track');
    var slides = carousel.querySelectorAll('.carousel-slide');
    var prevBtn = carousel.querySelector('.carousel-btn--prev');
    var nextBtn = carousel.querySelector('.carousel-btn--next');
    var dots    = carousel.querySelectorAll('.carousel-dot');

    if (!track || !slides.length) return;

    var current = 0;
    var timer;

    function visibleCount() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 640)  return 2;
      return 1;
    }

    function maxIndex() { return Math.max(0, slides.length - visibleCount()); }

    function goTo(idx) {
      current = Math.max(0, Math.min(idx, maxIndex()));
      var slideW = slides[0].offsetWidth;
      var gap    = parseInt(getComputedStyle(track).gap) || 24;
      track.style.transform = 'translateX(-' + (current * (slideW + gap)) + 'px)';
      dots.forEach(function (d, i) { d.classList.toggle('active', i === current); });
    }

    function next() { goTo(current >= maxIndex() ? 0 : current + 1); }
    function prev() { goTo(current <= 0 ? maxIndex() : current - 1); }

    function startAuto() { timer = setInterval(next, 5000); }
    function stopAuto()  { clearInterval(timer); }

    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); stopAuto(); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { next(); stopAuto(); startAuto(); });
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { goTo(i); stopAuto(); startAuto(); });
    });

    window.addEventListener('resize', function () { goTo(current); });
    goTo(0);
    startAuto();
  }

  /* =========================
     BOOKING FORM (tour detail)
     ========================= */
  function initBookingForm() {
    var form = document.getElementById('booking-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('[type="submit"]');
      if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing…'; }
      setTimeout(function () {
        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-check"></i> Book Now'; }
        form.reset();
        showToast('Booking request received! We\'ll confirm via WhatsApp shortly.', 'success');
      }, 1800);
    });
  }

  /* =========================
     CONTACT FORM
     ========================= */
  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('[type="submit"]');
      if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…'; }
      setTimeout(function () {
        if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message'; }
        form.reset();
        showToast('Message sent! We\'ll get back to you within a few hours.', 'success');
      }, 1500);
    });
  }

  /* =========================
     NEWSLETTER FORMS
     ========================= */
  function initNewsletterForms() {
    document.querySelectorAll('.newsletter-form').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = form.querySelector('input[type="email"]');
        if (input && input.value) {
          showToast('You\'re subscribed! Watch for trek alerts.', 'success');
          input.value = '';
        }
      });
    });
  }

  /* =========================
     TOAST NOTIFICATION
     ========================= */
  function showToast(message, type) {
    type = type || 'success';
    var old = document.querySelector('.ss-toast');
    if (old) old.remove();

    var toast = document.createElement('div');
    toast.className = 'ss-toast';
    toast.setAttribute('role', 'alert');
    toast.innerHTML = '<i class="fas fa-' + (type === 'success' ? 'check-circle' : 'exclamation-circle') + '"></i><span>' + message + '</span>';

    Object.assign(toast.style, {
      position:     'fixed',
      bottom:       '2rem',
      left:         '50%',
      transform:    'translateX(-50%) translateY(100px)',
      background:   type === 'success' ? '#1a7a3c' : '#d32f2f',
      color:        '#fff',
      padding:      '0.9rem 1.5rem',
      borderRadius: '50px',
      display:      'flex',
      alignItems:   'center',
      gap:          '0.5rem',
      fontWeight:   '500',
      fontSize:     '0.9rem',
      boxShadow:    '0 8px 32px rgba(0,0,0,0.2)',
      zIndex:       '99999',
      transition:   'transform 0.4s ease, opacity 0.4s ease',
      opacity:      '0',
      fontFamily:   'Inter, sans-serif',
      whiteSpace:   'nowrap',
      maxWidth:     '90vw'
    });

    document.body.appendChild(toast);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        toast.style.transform = 'translateX(-50%) translateY(0)';
        toast.style.opacity   = '1';
      });
    });
    setTimeout(function () {
      toast.style.transform = 'translateX(-50%) translateY(100px)';
      toast.style.opacity   = '0';
      setTimeout(function () { toast.remove(); }, 400);
    }, 3500);
  }

  // Expose globally
  window.showToast = showToast;

  /* =========================
     WISHLIST BUTTON TOGGLE
     ========================= */
  function initWishlistButtons() {
    document.querySelectorAll('.tour-card__wishlist').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var icon = btn.querySelector('i');
        if (!icon) return;
        var saved = btn.classList.contains('saved');
        if (saved) {
          icon.style.color = '';
          btn.classList.remove('saved');
          btn.setAttribute('aria-label', 'Save to wishlist');
        } else {
          icon.style.color = '#e53935';
          btn.classList.add('saved');
          btn.setAttribute('aria-label', 'Remove from wishlist');
          showToast('Added to wishlist!', 'success');
        }
      });
    });
  }

  /* =========================
     PRICE CALCULATOR (tour detail)
     ========================= */
  function initPriceCalc() {
    var form = document.getElementById('booking-form');
    if (!form) return;
    var guestsInput = form.querySelector('[name="guests"]');
    var basePriceEl = document.querySelector('[data-base-price]');
    var totalEl     = document.getElementById('total-price');
    if (!guestsInput || !basePriceEl || !totalEl) return;

    var basePrice = parseInt(basePriceEl.dataset.basePrice, 10) || 0;

    function updateTotal() {
      var guests = parseInt(guestsInput.value, 10) || 1;
      var total  = basePrice * guests;
      totalEl.textContent = '₹' + total.toLocaleString('en-IN');
    }

    guestsInput.addEventListener('input', updateTotal);
    updateTotal();
  }

  /* =========================
     CTA BANNER PARALLAX (subtle)
     ========================= */
  function initHeroParallax() {
    var heroImg = document.querySelector('.hero-bg-img');
    if (!heroImg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    window.addEventListener('scroll', function () {
      var scrolled = window.scrollY;
      heroImg.style.transform = 'scale(1.05) translateY(' + (scrolled * 0.25) + 'px)';
    }, { passive: true });
  }

  /* =========================
     RUN ALL
     ========================= */
  initStickyHeader();
  initMobileNav();
  initActiveNav();
  initBackToTop();
  initScrollReveal();
  initCounters();
  initAccordions();
  initSmoothScroll();
  initLazyLoad();
  initTourSearch();
  initTourFilters();
  initSortTours();
  initFilterDrawer();
  initGalleryFilter();
  initLightbox();
  initCarousel();
  initBookingForm();
  initContactForm();
  initNewsletterForms();
  initWishlistButtons();
  initPriceCalc();
  initHeroParallax();

  console.log('✓ Sahyadri Squad scripts loaded');
});
