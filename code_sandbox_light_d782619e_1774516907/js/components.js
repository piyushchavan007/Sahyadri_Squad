/**
 * SAHYADRI SQUAD - Shared Header & Footer Injector
 *
 * After injecting header + footer + floating buttons,
 * dispatches  window.dispatchEvent(new CustomEvent('sahyadri:ready'))
 * so main.js can safely query injected elements.
 */

(function () {
  'use strict';

  /* ─────────────────────────────────────────
     Resolve the base path so links work from
     any subdirectory depth.
     ───────────────────────────────────────── */
  function getBase() {
    var path  = window.location.pathname;
    var parts = path.split('/').filter(Boolean);
    var lastIsFile = parts.length > 0 && parts[parts.length - 1].indexOf('.') !== -1;
    var depth = lastIsFile ? parts.length - 1 : parts.length;
    if (depth === 0) return '';
    var base = '';
    for (var i = 0; i < depth; i++) { base += '../'; }
    return base;
  }

  var B = getBase();

  /* ─────────────────────────────────────────
     HEADER
     ───────────────────────────────────────── */
  function injectHeader() {
    var placeholder = document.getElementById('site-header');
    if (!placeholder) return;

    var html = [
      '<div class="top-bar">',
      '  <div class="container">',
      '    <div class="top-bar__inner">',
      '      <div class="top-bar__contacts">',
      '        <a href="tel:+919876543210" class="top-bar__contact-item"><i class="fas fa-phone-alt" aria-hidden="true"></i><span>+91 98765 43210</span></a>',
      '        <a href="mailto:info@sahyadrisquad.com" class="top-bar__contact-item"><i class="fas fa-envelope" aria-hidden="true"></i><span>info@sahyadrisquad.com</span></a>',
      '      </div>',
      '      <div class="top-bar__socials">',
      '        <a href="#" class="top-bar__social-link" aria-label="Instagram"><i class="fab fa-instagram" aria-hidden="true"></i></a>',
      '        <a href="#" class="top-bar__social-link" aria-label="Facebook"><i class="fab fa-facebook-f" aria-hidden="true"></i></a>',
      '        <a href="#" class="top-bar__social-link" aria-label="YouTube"><i class="fab fa-youtube" aria-hidden="true"></i></a>',
      '      </div>',
      '    </div>',
      '  </div>',
      '</div>',

      '<header class="site-header" role="banner">',
      '  <div class="container">',
      '    <div class="site-header__inner">',
      '      <a href="' + B + 'index.html" class="site-logo" aria-label="Sahyadri Squad – Home">',
      '        <div class="site-logo__mark" aria-hidden="true">',
      '          <svg class="site-logo__mountain" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">',
      '            <path d="M4 22L10 10L14 16L18 8L24 22H4Z" fill="#F57C00"/>',
      '            <path d="M14 8L17 14" stroke="white" stroke-width="1.5" stroke-linecap="round"/>',
      '            <circle cx="22" cy="7" r="2" fill="#FFB74D"/>',
      '          </svg>',
      '        </div>',
      '        <div class="site-logo__text">',
      '          <span class="site-logo__name">Sahyadri Squad</span>',
      '          <span class="site-logo__tagline">Conquer Every Peak</span>',
      '        </div>',
      '      </a>',

      '      <nav class="site-nav" role="navigation" aria-label="Main Navigation">',
      '        <div class="nav-item"><a href="' + B + 'index.html" class="nav-link">Home</a></div>',
      '        <div class="nav-item">',
      '          <a href="' + B + 'tours/index.html" class="nav-link" aria-haspopup="true">Tours <i class="fas fa-chevron-down" aria-hidden="true"></i></a>',
      '          <div class="nav-dropdown" role="menu">',
      '            <a href="' + B + 'tours/index.html?activity=Trekking" class="nav-dropdown__item" role="menuitem"><i class="fas fa-hiking" aria-hidden="true"></i> Treks</a>',
      '            <a href="' + B + 'tours/index.html?activity=Camping" class="nav-dropdown__item" role="menuitem"><i class="fas fa-campground" aria-hidden="true"></i> Camps</a>',
      '            <a href="' + B + 'tours/index.html?activity=Fort+Trek" class="nav-dropdown__item" role="menuitem"><i class="fas fa-fort-awesome" aria-hidden="true"></i> Fort Trails</a>',
      '            <a href="' + B + 'tours/index.html?activity=Night+Trek" class="nav-dropdown__item" role="menuitem"><i class="fas fa-moon" aria-hidden="true"></i> Night Treks</a>',
      '          </div>',
      '        </div>',
      '        <div class="nav-item"><a href="' + B + 'gallery/index.html" class="nav-link">Gallery</a></div>',
      '        <div class="nav-item"><a href="' + B + 'about/index.html" class="nav-link">About</a></div>',
      '        <div class="nav-item"><a href="' + B + 'contact/index.html" class="nav-link">Contact</a></div>',
      '      </nav>',

      '      <div class="site-header__actions">',
      '        <a href="https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20inquire%20about%20a%20trek." class="btn btn--sm" target="_blank" rel="noopener" style="background:rgba(37,211,102,0.12);color:#1a8a3c;border:1.5px solid rgba(37,211,102,0.35);">',
      '          <i class="fab fa-whatsapp" aria-hidden="true"></i><span class="d-none-sm">WhatsApp</span>',
      '        </a>',
      '        <a href="' + B + 'contact/index.html#booking" class="btn btn--primary btn--sm">Book Now</a>',
      '      </div>',

      '      <button class="nav-toggle" aria-label="Open mobile menu" aria-expanded="false" aria-controls="mobile-nav">',
      '        <span></span><span></span><span></span>',
      '      </button>',
      '    </div>',
      '  </div>',
      '</header>',

      '<nav class="mobile-nav" id="mobile-nav" role="navigation" aria-label="Mobile Navigation">',
      '  <button class="mobile-nav__close" aria-label="Close mobile menu"><i class="fas fa-times" aria-hidden="true"></i></button>',
      '  <ul class="mobile-nav__list" role="list">',
      '    <li><a href="' + B + 'index.html" class="mobile-nav__link">Home</a></li>',
      '    <li>',
      '      <a href="' + B + 'tours/index.html" class="mobile-nav__link">Tours</a>',
      '      <div class="mobile-nav__sub">',
      '        <a href="' + B + 'tours/index.html?activity=Trekking" class="mobile-nav__sub-link">🥾 Treks</a>',
      '        <a href="' + B + 'tours/index.html?activity=Camping" class="mobile-nav__sub-link">⛺ Camps</a>',
      '        <a href="' + B + 'tours/index.html?activity=Fort+Trek" class="mobile-nav__sub-link">🏰 Fort Trails</a>',
      '        <a href="' + B + 'tours/index.html?activity=Night+Trek" class="mobile-nav__sub-link">🌙 Night Treks</a>',
      '      </div>',
      '    </li>',
      '    <li><a href="' + B + 'gallery/index.html" class="mobile-nav__link">Gallery</a></li>',
      '    <li><a href="' + B + 'about/index.html" class="mobile-nav__link">About</a></li>',
      '    <li><a href="' + B + 'contact/index.html" class="mobile-nav__link">Contact</a></li>',
      '  </ul>',
      '  <div class="mobile-nav__cta">',
      '    <a href="' + B + 'contact/index.html#booking" class="btn btn--primary btn--full" style="margin-bottom:0.75rem;"><i class="fas fa-calendar-check" aria-hidden="true"></i> Book Now</a>',
      '    <a href="https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20inquire%20about%20a%20trek." class="btn btn--full" target="_blank" rel="noopener" style="background:#25D366;color:white;border:none;"><i class="fab fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp</a>',
      '  </div>',
      '  <div class="mobile-nav__contacts">',
      '    <div class="mobile-nav__contact"><i class="fas fa-phone-alt" aria-hidden="true"></i><a href="tel:+919876543210">+91 98765 43210</a></div>',
      '    <div class="mobile-nav__contact"><i class="fas fa-envelope" aria-hidden="true"></i><a href="mailto:info@sahyadrisquad.com">info@sahyadrisquad.com</a></div>',
      '  </div>',
      '</nav>'
    ].join('\n');

    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    while (tmp.firstChild) {
      placeholder.parentNode.insertBefore(tmp.firstChild, placeholder);
    }
    placeholder.parentNode.removeChild(placeholder);
  }

  /* ─────────────────────────────────────────
     FOOTER
     ───────────────────────────────────────── */
  function injectFooter() {
    var placeholder = document.getElementById('site-footer');
    if (!placeholder) return;

    var year = new Date().getFullYear();

    var html = [
      '<footer class="site-footer" role="contentinfo">',
      '  <div class="container">',
      '    <div class="site-footer__grid">',
      '      <div class="footer-brand">',
      '        <div class="footer-brand__logo">',
      '          <div class="footer-brand__logo-mark" aria-hidden="true">',
      '            <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M4 22L10 10L14 16L18 8L24 22H4Z" fill="#F57C00"/><circle cx="22" cy="7" r="2" fill="#FFB74D"/></svg>',
      '          </div>',
      '          <div class="footer-brand__logo-text">',
      '            <span class="footer-brand__name">Sahyadri Squad</span>',
      '            <span class="footer-brand__tagline-sm">Conquer Every Peak</span>',
      '          </div>',
      '        </div>',
      '        <p class="footer-brand__desc">Expert-led adventure treks across the Western Ghats. Safety-first, small groups, and unforgettable memories since 2018.</p>',
      '        <div class="footer-brand__socials">',
      '          <a href="#" class="footer-social" aria-label="Instagram"><i class="fab fa-instagram" aria-hidden="true"></i></a>',
      '          <a href="#" class="footer-social" aria-label="Facebook"><i class="fab fa-facebook-f" aria-hidden="true"></i></a>',
      '          <a href="#" class="footer-social" aria-label="YouTube"><i class="fab fa-youtube" aria-hidden="true"></i></a>',
      '          <a href="https://wa.me/919876543210" class="footer-social" aria-label="WhatsApp" target="_blank" rel="noopener"><i class="fab fa-whatsapp" aria-hidden="true"></i></a>',
      '        </div>',
      '      </div>',
      '      <div class="footer-col">',
      '        <h3 class="footer-col__title">Quick Links</h3>',
      '        <ul class="footer-links">',
      '          <li><a href="' + B + 'index.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Home</a></li>',
      '          <li><a href="' + B + 'tours/index.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>All Tours</a></li>',
      '          <li><a href="' + B + 'gallery/index.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Gallery</a></li>',
      '          <li><a href="' + B + 'about/index.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>About Us</a></li>',
      '          <li><a href="' + B + 'contact/index.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Contact</a></li>',
      '        </ul>',
      '      </div>',
      '      <div class="footer-col">',
      '        <h3 class="footer-col__title">Popular Treks</h3>',
      '        <ul class="footer-links">',
      '          <li><a href="' + B + 'tours/rajgad-fort-trek.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Rajgad Fort Trek</a></li>',
      '          <li><a href="' + B + 'tours/index.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Harishchandragad</a></li>',
      '          <li><a href="' + B + 'tours/index.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Kalsubai Peak</a></li>',
      '          <li><a href="' + B + 'tours/index.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Sandhan Valley</a></li>',
      '          <li><a href="' + B + 'tours/index.html" class="footer-link"><i class="fas fa-chevron-right" aria-hidden="true"></i>Fireflies Camp</a></li>',
      '        </ul>',
      '      </div>',
      '      <div class="footer-col">',
      '        <h3 class="footer-col__title">Get in Touch</h3>',
      '        <div class="footer-contact-items">',
      '          <div class="footer-contact-item"><i class="fas fa-map-marker-alt" aria-hidden="true"></i><span>Pune, Maharashtra, India</span></div>',
      '          <div class="footer-contact-item"><i class="fas fa-phone-alt" aria-hidden="true"></i><a href="tel:+919876543210">+91 98765 43210</a></div>',
      '          <div class="footer-contact-item"><i class="fas fa-envelope" aria-hidden="true"></i><a href="mailto:info@sahyadrisquad.com">info@sahyadrisquad.com</a></div>',
      '        </div>',
      '        <div style="margin-top:1.5rem;">',
      '          <h4 class="footer-col__title" style="font-size:0.85rem;">Trek Alerts Newsletter</h4>',
      '          <p class="footer-newsletter__desc">Get early access to new treks and exclusive deals.</p>',
      '          <form class="footer-newsletter__form newsletter-form" aria-label="Newsletter signup">',
      '            <input type="email" class="footer-newsletter__input" placeholder="Your email address" required aria-label="Email address for newsletter">',
      '            <button type="submit" class="btn btn--primary btn--sm"><i class="fas fa-bell" aria-hidden="true"></i> Subscribe</button>',
      '          </form>',
      '        </div>',
      '      </div>',
      '    </div>',
      '  </div>',
      '  <div class="site-footer__bottom">',
      '    <div class="container">',
      '      <div class="site-footer__bottom-inner">',
      '        <p class="site-footer__copyright">&copy; ' + year + ' Sahyadri Squad. All rights reserved. Made with ❤️ in Maharashtra.</p>',
      '        <div class="site-footer__legal">',
      '          <a href="#" class="site-footer__legal-link">Terms of Service</a>',
      '          <a href="#" class="site-footer__legal-link">Privacy Policy</a>',
      '          <a href="#" class="site-footer__legal-link">Cancellation Policy</a>',
      '        </div>',
      '      </div>',
      '    </div>',
      '  </div>',
      '</footer>'
    ].join('\n');

    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    while (tmp.firstChild) {
      placeholder.parentNode.insertBefore(tmp.firstChild, placeholder);
    }
    placeholder.parentNode.removeChild(placeholder);
  }

  /* ─────────────────────────────────────────
     FLOATING BUTTONS (WhatsApp + Back-to-Top)
     ───────────────────────────────────────── */
  function injectFloatingButtons() {
    // Remove any old injected buttons first (prevents duplicates on re-init)
    var oldWa  = document.getElementById('whatsapp-float');
    var oldBtt = document.getElementById('back-to-top');
    if (oldWa)  oldWa.remove();
    if (oldBtt) oldBtt.remove();

    var wa = document.createElement('a');
    wa.id        = 'whatsapp-float';
    wa.href      = 'https://wa.me/919876543210?text=Hi%2C%20I%27d%20like%20to%20inquire%20about%20a%20trek.';
    wa.target    = '_blank';
    wa.rel       = 'noopener';
    wa.setAttribute('aria-label', 'Chat on WhatsApp');
    wa.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i>';
    document.body.appendChild(wa);

    var btt = document.createElement('button');
    btt.id        = 'back-to-top';
    btt.setAttribute('aria-label', 'Back to top');
    btt.title     = 'Back to top';
    btt.innerHTML = '<i class="fas fa-chevron-up" aria-hidden="true"></i>';
    document.body.appendChild(btt);
  }

  /* ─────────────────────────────────────────
     BOOT  – runs as soon as DOM is ready
     ───────────────────────────────────────── */
  function boot() {
    injectHeader();
    injectFooter();
    injectFloatingButtons();

    // Signal main.js (and any other scripts) that shared components are ready
    window.dispatchEvent(new CustomEvent('sahyadri:ready'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    // DOM already parsed (e.g. script loaded with defer or at body end)
    boot();
  }

})();
