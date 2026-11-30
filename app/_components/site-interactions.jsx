'use client'

import { useEffect } from 'react'

function initializeInteractions() {
  const listeners = new AbortController()
  const timeouts = new Set()
  const cleanup = []

  function listen(target, event, handler, options) {
    target.addEventListener(event, handler, { ...options, signal: listeners.signal })
  }

  function schedule(callback, delay) {
    const id = setTimeout(() => {
      timeouts.delete(id)
      callback()
    }, delay)
    timeouts.add(id)
    return id
  }

  /* ---- Hamburger Menu ---- */
  var hamburger = document.getElementById('hamburger');
  var navMenu   = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    listen(hamburger, 'click', function () {
      var open = navMenu.classList.contains('open');
      navMenu.classList.toggle('open');
      hamburger.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', String(!open));
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      listen(link, 'click', function () {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    listen(document, 'click', function (e) {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    listen(document, 'keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.focus();
      }
    });
  }

  /* ---- Sticky Header Shadow ---- */
  const header = document.getElementById('site-header');
  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 40);
  updateHeader();
  listen(window, 'scroll', updateHeader, { passive: true });

  /* ---- FAQ Accordion ---- */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    listen(btn, 'click', function () {
      var answer = this.nextElementSibling;
      var wasOpen = answer.classList.contains('open');

      document.querySelectorAll('.faq-a').forEach(function (a) { a.classList.remove('open'); });
      document.querySelectorAll('.faq-q').forEach(function (q) {
        q.classList.remove('active');
        q.setAttribute('aria-expanded', 'false');
      });

      if (!wasOpen) {
        answer.classList.add('open');
        this.classList.add('active');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---- WhatsApp Channel Popup ---- */
  var WA_KEY     = 'hiiclub_popup_v1';
  var popup      = document.getElementById('wa-popup');
  var overlay    = document.getElementById('popup-overlay');
  var btnClose   = document.getElementById('popup-close');
  var btnLater   = document.getElementById('popup-later');

  function openPopup () {
    if (!popup || !overlay) return;
    popup.classList.add('show');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closePopup () {
    if (!popup || !overlay) return;
    popup.classList.remove('show');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
    try { localStorage.setItem(WA_KEY, '1'); } catch (e) {}
  }

  if (popup) {
    var dismissed = false;
    try { dismissed = !!localStorage.getItem(WA_KEY); } catch (e) {}
    if (!dismissed) {
      schedule(openPopup, 3000);
    }
  }

  if (btnClose) listen(btnClose, 'click', closePopup);
  if (btnLater) listen(btnLater, 'click', closePopup);
  if (overlay)  listen(overlay, 'click', closePopup);
  if (popup)    listen(popup, 'click', function (e) { e.stopPropagation(); });

  /* ---- "Better Apps" Promo Popup ----
     Same timing as before (first after 2s, then every 10s, each showing for 5s),
     but its close button now works and closing it stops it for the rest of the visit. */
  var promo      = document.getElementById('betterAppsPopup');
  var PROMO_KEY  = 'hiiclub_promo_closed';
  if (promo) {
    var promoClose = promo.querySelector('.bap-close');
    var promoTimer = null;
    var promoClosed = false;
    try { promoClosed = !!sessionStorage.getItem(PROMO_KEY); } catch (e) {}

    var showPromo = function () {
      if (promoClosed) return;
      if (popup && popup.classList.contains('show')) return;
      promo.classList.add('show');
      schedule(function () { promo.classList.remove('show'); }, 5000);
    };

    if (!promoClosed) {
      schedule(showPromo, 2000);
      promoTimer = setInterval(showPromo, 10000);
      cleanup.push(() => clearInterval(promoTimer));
    }

    if (promoClose) {
      listen(promoClose, 'click', function (e) {
        e.stopPropagation();
        promo.classList.remove('show');
        promoClosed = true;
        clearInterval(promoTimer);
        try { sessionStorage.setItem(PROMO_KEY, '1'); } catch (err) {}
      });
    }
  }

  /* ---- Smooth Scroll ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    listen(a, 'click', function (e) {
      var id = this.getAttribute('href');
      var target = document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      var offset = header ? header.offsetHeight + 12 : 80;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ---- Tutorial photo viewer ---- */
  var viewer = document.getElementById('tut-viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    var vImg = viewer.querySelector('img');
    var vClose = viewer.querySelector('.tut-viewer-close');
    var lastBtn = null;
    document.querySelectorAll('.tut-zoom').forEach(function (btn) {
      listen(btn, 'click', function () {
        lastBtn = btn;
        vImg.src = btn.getAttribute('data-full');
        vImg.alt = btn.getAttribute('data-alt') || '';
        viewer.classList.remove('zoomed');
        document.body.classList.add('tut-lock');
        viewer.showModal();
        vClose.focus();
      });
    });
    listen(vClose, 'click', function () { viewer.close(); });
    listen(vImg, 'click', function () { viewer.classList.toggle('zoomed'); });
    listen(viewer, 'click', function (e) {
      if (e.target === viewer || e.target.classList.contains('tut-viewer-stage')) viewer.close();
    });
    listen(viewer, 'close', function () {
      document.body.classList.remove('tut-lock');
      vImg.removeAttribute('src');
      if (lastBtn) lastBtn.focus();
    });
  }

  /* ---- Touch glow on cards ---- */
  var glowSel = '.card, .step-card, .tut-card, .blog-card, .option-card, .num-steps li, .tut-start, .tut-quick a';
  var pressed = null;
  function release() {
    if (!pressed) return;
    var el = pressed; pressed = null;
    el.classList.remove('is-press');
    clearTimeout(el._glowT);
    el._glowT = schedule(function () { el.classList.remove('is-glow'); }, 900);
  }
  listen(document, 'pointerdown', function (e) {
    var el = e.target.closest && e.target.closest(glowSel);
    if (!el) return;
    pressed = el;
    clearTimeout(el._glowT);
    el.classList.add('is-glow', 'is-press');
  }, { passive: true });
  ['pointerup', 'pointercancel', 'dragstart'].forEach(function (t) { listen(document, t, release, { passive: true }); });
  listen(document, 'scroll', release, { passive: true });

  /* ---- Hero image: drag to spin in 3D, tap for a full spin ---- */
  document.querySelectorAll('.hero-pic').forEach(function (pic) {
    const spin = pic.querySelector('.hero-spin');
    const artwork = pic.querySelector('.hero-artwork');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const supportsLayers = CSS.supports('clip-path', 'polygon(evenodd, 0% 0%, 100% 0%, 0% 100%)');

    var rotY = 0, rotX = 0, vel = 0, startY = 0, lastX = 0, lastT = 0, moved = 0, dragging = false, raf = 0;
    cleanup.push(() => cancelAnimationFrame(raf));

    function resetSpin() {
      cancelAnimationFrame(raf);
      dragging = false;
      rotY = 0;
      rotX = 0;
      vel = 0;
      spin.style.transform = '';
      artwork.classList.remove('is-layered');
      artwork.style.removeProperty('--hero-depth');
      pic.classList.remove('is-dragging', 'is-spinning');
    }

    function updateMotionPreference() {
      pic.setAttribute('aria-disabled', String(reduce.matches));
      if (reduce.matches) resetSpin();
    }
    updateMotionPreference();
    listen(reduce, 'change', updateMotionPreference);

    function apply() {
      spin.style.transform = 'rotateY(' + rotY + 'deg) rotateX(' + rotX + 'deg)';
      if (!supportsLayers) return;

      // Collapse the layers at the edge and back, where the source has no hidden detail.
      const angle = rotY * Math.PI / 180;
      const tilt = Math.abs(Math.sin(angle)) * 1.8 + Math.abs(rotX) / 25;
      const depth = Math.max(0, Math.cos(angle)) * Math.min(1, tilt);
      artwork.style.setProperty('--hero-depth', depth);
      artwork.classList.toggle('is-layered', depth > 0.12);
    }
    function settle() {
      cancelAnimationFrame(raf);
      pic.classList.add('is-spinning');
      (function step() {
        if (Math.abs(vel) > 0.15) {           /* coast with friction */
          rotY += vel; vel *= 0.95; rotX *= 0.9; apply(); raf = requestAnimationFrame(step); return;
        }
        var target = Math.round(rotY / 360) * 360;   /* glide back to facing forward */
        rotY += (target - rotY) * 0.12; rotX *= 0.85; apply();
        if (Math.abs(target - rotY) > 0.3 || Math.abs(rotX) > 0.3) { raf = requestAnimationFrame(step); return; }
        resetSpin();
      })();
    }
    listen(pic, 'pointerdown', function (e) {
      if (reduce.matches || !e.isPrimary || e.button !== 0) return;
      dragging = true; moved = 0; vel = 0;
      lastX = e.clientX; startY = e.clientY; lastT = performance.now();
      cancelAnimationFrame(raf);
      pic.classList.add('is-dragging');
      try { pic.setPointerCapture(e.pointerId); } catch (err) {}
    });
    listen(pic, 'pointermove', function (e) {
      if (!dragging || !e.isPrimary) return;
      var dx = e.clientX - lastX, now = performance.now();
      moved += Math.abs(dx);
      rotY += dx * 0.9;
      rotX = Math.max(-20, Math.min(20, -(e.clientY - startY) * 0.25));
      vel = dx * 0.9 * (16 / Math.max(8, now - lastT));
      lastX = e.clientX; lastT = now;
      apply();
    });
    function end(e) {
      if (!dragging || !e.isPrimary) return;
      dragging = false;
      pic.classList.remove('is-dragging');
      if (e.type === 'pointercancel') vel = 0;
      else if (moved < 6) vel = 22;
      settle();
    }
    listen(pic, 'pointerup', end);
    listen(pic, 'pointercancel', end);
    listen(pic, 'click', function (e) {
      if (reduce.matches || e.detail !== 0) return;
      vel = 22;
      settle();
    });
  });

  return () => {
    listeners.abort()
    timeouts.forEach(clearTimeout)
    cleanup.forEach((dispose) => dispose())
    document.body.style.overflow = ''
    document.body.classList.remove('tut-lock')
  }
}

export function SiteInteractions() {
  useEffect(initializeInteractions, [])
  return null
}
