/* ================================================================
   Hiiclub Agency — script.js
   Hamburger · Header · FAQ · WhatsApp Popup · Promo Popup · Scroll
================================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Hamburger Menu ---- */
  var hamburger = document.getElementById('hamburger');
  var navMenu   = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      var open = navMenu.classList.contains('open');
      navMenu.classList.toggle('open');
      hamburger.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', String(!open));
    });

    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.focus();
      }
    });
  }

  /* ---- Sticky Header Shadow ---- */
  var header = document.getElementById('site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  /* ---- Active Nav Link ---- */
  var page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === '/') href = 'index.html';
    if (href === page) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });

  /* ---- FAQ Accordion ---- */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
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
      setTimeout(openPopup, 3000);
    }
  }

  if (btnClose) btnClose.addEventListener('click', closePopup);
  if (btnLater) btnLater.addEventListener('click', closePopup);
  if (overlay)  overlay.addEventListener('click', closePopup);
  if (popup)    popup.addEventListener('click', function (e) { e.stopPropagation(); });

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
      setTimeout(function () { promo.classList.remove('show'); }, 5000);
    };

    if (!promoClosed) {
      setTimeout(showPromo, 2000);
      promoTimer = setInterval(showPromo, 10000);
    }

    if (promoClose) {
      promoClose.addEventListener('click', function (e) {
        e.stopPropagation();
        promo.classList.remove('show');
        promoClosed = true;
        if (promoTimer) clearInterval(promoTimer);
        try { sessionStorage.setItem(PROMO_KEY, '1'); } catch (err) {}
      });
    }
  }

  /* ---- Smooth Scroll ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      var target = document.querySelector(id);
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
      btn.addEventListener('click', function () {
        lastBtn = btn;
        vImg.src = btn.getAttribute('data-full');
        vImg.alt = btn.getAttribute('data-alt') || '';
        viewer.classList.remove('zoomed');
        document.body.classList.add('tut-lock');
        viewer.showModal();
        vClose.focus();
      });
    });
    vClose.addEventListener('click', function () { viewer.close(); });
    vImg.addEventListener('click', function () { viewer.classList.toggle('zoomed'); });
    viewer.addEventListener('click', function (e) {
      if (e.target === viewer || e.target.classList.contains('tut-viewer-stage')) viewer.close();
    });
    viewer.addEventListener('close', function () {
      document.body.classList.remove('tut-lock');
      vImg.removeAttribute('src');
      if (lastBtn) lastBtn.focus();
    });
  }

  /* ---- Floating logo watermarks ---- */
  if (!document.querySelector('.bg-logos')) {
    var bg = document.createElement('div');
    bg.className = 'bg-logos'; bg.setAttribute('aria-hidden', 'true');
    for (var n = 0; n < 3; n++) {
      var li = document.createElement('img');
      li.src = '/logo-mark.webp'; li.alt = ''; li.width = 150; li.height = 150; li.decoding = 'async';
      bg.appendChild(li);
    }
    document.body.appendChild(bg);
  }

  /* ---- Touch glow on cards ---- */
  var glowSel = '.card, .step-card, .tut-card, .blog-card, .option-card, .num-steps li, .tut-start, .tut-quick a';
  var pressed = null;
  function release() {
    if (!pressed) return;
    var el = pressed; pressed = null;
    el.classList.remove('is-press');
    clearTimeout(el._glowT);
    el._glowT = setTimeout(function () { el.classList.remove('is-glow'); }, 900);
  }
  document.addEventListener('pointerdown', function (e) {
    var el = e.target.closest && e.target.closest(glowSel);
    if (!el) return;
    pressed = el;
    clearTimeout(el._glowT);
    el.classList.add('is-glow', 'is-press');
  }, { passive: true });
  ['pointerup', 'pointercancel', 'dragstart'].forEach(function (t) { document.addEventListener(t, release, { passive: true }); });
  document.addEventListener('scroll', release, { passive: true });

  /* ---- Hero image: drag to spin in 3D, tap for a full spin ---- */
  document.querySelectorAll('.hero-pic').forEach(function (pic) {
    var img = pic.querySelector('img');
    if (!img) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var spin = document.createElement('span');
    spin.className = 'hero-spin';
    img.parentNode.insertBefore(spin, img);
    spin.appendChild(img);

    var rotY = 0, rotX = 0, vel = 0, startX = 0, startY = 0, lastX = 0, lastT = 0, moved = 0, dragging = false, raf = 0;
    function apply() { spin.style.transform = 'rotateY(' + rotY + 'deg) rotateX(' + rotX + 'deg)'; }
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
        rotY = 0; rotX = 0; spin.style.transform = ''; pic.classList.remove('is-spinning');
      })();
    }
    pic.addEventListener('pointerdown', function (e) {
      if (reduce) return;
      dragging = true; moved = 0; vel = 0;
      startX = lastX = e.clientX; startY = e.clientY; lastT = performance.now();
      cancelAnimationFrame(raf);
      pic.classList.add('is-dragging');
      try { pic.setPointerCapture(e.pointerId); } catch (err) {}
    });
    pic.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX, now = performance.now();
      moved += Math.abs(dx);
      rotY += dx * 0.9;
      rotX = Math.max(-20, Math.min(20, -(e.clientY - startY) * 0.25));
      vel = dx * 0.9 * (16 / Math.max(8, now - lastT));
      lastX = e.clientX; lastT = now;
      apply();
    });
    function end() {
      if (!dragging) return;
      dragging = false;
      pic.classList.remove('is-dragging');
      if (moved < 6) vel = 22;                 /* a tap: one full 3D spin */
      settle();
    }
    pic.addEventListener('pointerup', end);
    pic.addEventListener('pointercancel', end);
  });

});
