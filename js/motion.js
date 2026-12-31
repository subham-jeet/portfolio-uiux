/* =========================================================================
   Motion & Interaction System — Subham Kumar Senapati
   Inspired by tactile editorial craft (divithchhajed.com) & quiet coastal
   telemetry (uixmat.dev). Zero dependencies · GPU-composited · 60 FPS target.
   ========================================================================= */

(() => {
  'use strict';

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;

  /* ---------- 1. Horizon-Clip Preloader (fast, skippable, once/session) ---------- */
  const initPreloader = () => {
    const loader = $('#preloader');
    if (!loader) return;

    const alreadySeen = (() => {
      try { return sessionStorage.getItem('sks-intro-seen') === '1'; } catch (_) { return false; }
    })();

    if (reduceMotion || alreadySeen) {
      loader.remove();
      document.documentElement.classList.add('site-ready');
      return;
    }

    const counterEl = $('#preloader-count');
    const barEl = $('#preloader-bar');
    const skipBtn = $('#preloader-skip');
    let progress = 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (counterEl) counterEl.textContent = '100';
      if (barEl) barEl.style.transform = 'scaleX(1)';
      try { sessionStorage.setItem('sks-intro-seen', '1'); } catch (_) {}
      document.documentElement.classList.add('site-ready');
      loader.classList.add('exit');
      setTimeout(() => loader.remove(), 820);
    };

    if (skipBtn) skipBtn.addEventListener('click', finish);

    const start = performance.now();
    const duration = 920;

    const tick = (now) => {
      if (finished) return;
      const t = Math.min(1, (now - start) / duration);
      // Smooth ease-out curve so it decelerates gently like a tide settling
      const eased = 1 - Math.pow(1 - t, 3);
      progress = Math.round(eased * 100);
      if (counterEl) counterEl.textContent = String(progress).padStart(3, '0');
      if (barEl) barEl.style.transform = `scaleX(${eased.toFixed(4)})`;

      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(finish, 90);
      }
    };

    requestAnimationFrame(tick);
    // Hard safety timeout so content is never blocked
    setTimeout(finish, 2000);
  };

  /* ---------- 2. Masked Tide-Roll Links (Primary Desktop Nav) ---------- */
  const initRollLinks = () => {
    if (reduceMotion) return;
    $$('[data-roll]').forEach((el) => {
      const text = el.textContent.trim();
      if (!text || el.querySelector('.roll-wrap')) return;
      el.setAttribute('aria-label', text);
      el.innerHTML =
        `<span class="roll-wrap" aria-hidden="true">` +
        `<span class="roll-inner">${text}</span>` +
        `<span class="roll-inner roll-clone">${text}</span>` +
        `</span>`;
    });
  };

  /* ---------- 3. Scroll-Scrubbed Tide-Line Reading Reveal ---------- */
  const initScrubQuote = () => {
    const quote = $('.lead-quote');
    if (!quote || reduceMotion) return;

    const words = quote.textContent.trim().split(/\s+/);
    quote.innerHTML = words
      .map((w) => `<span class="tide-word">${w}</span>`)
      .join(' ');

    const spans = $$('.tide-word', quote);
    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = quote.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Start illuminating when top enters 88% of viewport; finish by 36%
      const startY = vh * 0.88;
      const endY = vh * 0.34;
      const raw = (startY - rect.top) / Math.max(1, startY - endY);
      const p = Math.max(0, Math.min(1, raw));
      const total = spans.length;

      const span = 2.4 / (total + 2.4);
      spans.forEach((spanEl, i) => {
        const wordStart = i / (total + 2.4);
        const wordEnd = wordStart + span;
        const local = Math.max(0, Math.min(1, (p - wordStart) / Math.max(0.01, wordEnd - wordStart)));
        // Floor opacity at 0.24 so text stays quietly legible; final word hits exact 1.0
        spanEl.style.opacity = (0.24 + local * 0.76).toFixed(3);
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  };

  /* ---------- 4. Subtle Scroll-Linked Parallax (GPU transform only) ---------- */
  const initParallax = () => {
    if (reduceMotion) return;
    const isNarrow = window.innerWidth < 768;
    const heroPhoto = $('.hero-photo');
    const konarkHalo = $('.konark-halo');
    const ambientPhotos = $$('.section-photo-bg');
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight || 800;

      if (heroPhoto && y < vh * 1.4) {
        const shift = y * (isNarrow ? 0.08 : 0.16);
        heroPhoto.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.06)`;
      }
      if (konarkHalo && y < vh * 1.4) {
        const rot = y * 0.03;
        const shift = y * 0.1;
        konarkHalo.style.transform = `translate3d(0, calc(-52% + ${shift.toFixed(1)}px), 0) rotate(${rot.toFixed(2)}deg)`;
      }
      if (!isNarrow) {
        ambientPhotos.forEach((el) => {
          const parent = el.parentElement;
          if (!parent) return;
          const rect = parent.getBoundingClientRect();
          if (rect.bottom < -100 || rect.top > vh + 100) return;
          const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          el.style.transform = `translate3d(0, ${(progress * -28).toFixed(1)}px, 0) scale(1.08)`;
        });
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
  };

  /* ---------- 5. Floating Bottom Quick-Nav Pill ---------- */
  const initQuickNav = () => {
    const qnav = $('#quick-nav');
    if (!qnav) return;

    const footer = $('.site-footer');
    const onScroll = () => {
      const y = window.scrollY;
      let nearFooter = false;
      if (footer) {
        nearFooter = footer.getBoundingClientRect().top <= window.innerHeight - 16;
      }
      const show = y > 520 && !nearFooter;
      qnav.classList.toggle('visible', show);
      qnav.setAttribute('aria-hidden', String(!show));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Track active link inside quick nav
    const links = $$('a[href^="#"]', qnav).filter((a) => a.getAttribute('href') !== '#top');
    const targets = links.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
    if ('IntersectionObserver' in window && targets.length) {
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${entry.target.id}`));
        });
      }, { rootMargin: '-42% 0px -52% 0px' });
      targets.forEach((t) => spy.observe(t));
    }
  };

  /* ---------- 6. Context-Aware Pill Cursor (Desktop Fine Pointer Only) ---------- */
  const initCursor = () => {
    if (!finePointer || reduceMotion) return;
    const dot = $('#cursor-dot');
    const pill = $('#cursor-pill');
    if (!dot || !pill) return;

    document.documentElement.classList.add('has-custom-cursor');

    let mx = -100;
    let my = -100;
    let px = -100;
    let py = -100;
    let visible = false;
    let rafId = null;

    const loop = () => {
      px += (mx - px) * 0.16;
      py += (my - py) * 0.16;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      pill.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        dot.classList.add('visible');
        pill.classList.add('visible');
        if (!rafId) rafId = requestAnimationFrame(loop);
      }

      const target = e.target.closest('[data-cursor]');
      if (target) {
        const label = target.getAttribute('data-cursor');
        if (pill.textContent !== label) pill.textContent = label;
        pill.classList.add('is-pill');
        dot.classList.add('hidden');
      } else {
        pill.classList.remove('is-pill');
        pill.textContent = '';
        dot.classList.remove('hidden');
      }
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      visible = false;
      dot.classList.remove('visible');
      pill.classList.remove('visible', 'is-pill');
    });
  };

  /* ---------- 7. Subtle Magnetic Buttons (Desktop Mouse Only) ---------- */
  const initMagnetic = () => {
    if (!finePointer || reduceMotion) return;
    $$('.btn-primary, .quick-nav-top').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.22;
        const clampedX = Math.max(-7, Math.min(7, x));
        const clampedY = Math.max(-5, Math.min(5, y));
        btn.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  };

  /* ---------- 8. Smooth Pillar Tab Crossfade ---------- */
  const initPillarCrossfade = () => {
    const panel = $('#pillar-panel');
    if (!panel || reduceMotion) return;
    $$('.pillar-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        panel.classList.remove('panel-fade');
        // Trigger clean reflow so crossfade replays on every switch
        void panel.offsetWidth;
        panel.classList.add('panel-fade');
      });
    });
  };

  /* ---------- 9. Scroll-Drawn Journey Timeline ---------- */
  const initJourneyTimeline = () => {
    const timeline = $('#journey-timeline');
    if (!timeline) return;
    const fill = $('.timeline-fill', timeline);
    const items = $$('.t-item', timeline);
    if (reduceMotion) {
      if (fill) fill.style.setProperty('--p', '1');
      items.forEach((it) => it.classList.add('active'));
      return;
    }

    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const readLine = vh * 0.66;
      const progress = Math.max(0, Math.min(1, (readLine - rect.top) / Math.max(1, rect.height)));
      if (fill) fill.style.setProperty('--p', progress.toFixed(4));
      items.forEach((it) => {
        const ir = it.getBoundingClientRect();
        it.classList.toggle('active', ir.top <= readLine + 16);
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  };

  /* ---------- 10. Gentle 3D Card Tilt & Pointer-Following Glow ---------- */
  const initCardTilt = () => {
    if (!finePointer || reduceMotion) return;
    $$('[data-tilt]').forEach((card) => {
      const maxDeg = Number(card.getAttribute('data-tilt')) || 4;
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / Math.max(1, r.width);
        const py = (e.clientY - r.top) / Math.max(1, r.height);
        const rx = (px - 0.5) * maxDeg * 2;
        const ry = (0.5 - py) * maxDeg * 2;
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1100px) rotateX(${ry.toFixed(2)}deg) rotateY(${rx.toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  };

  initPreloader();
  initRollLinks();
  initScrubQuote();
  initParallax();
  initQuickNav();
  initCursor();
  initMagnetic();
  initPillarCrossfade();
  initJourneyTimeline();
  initCardTilt();
})();
