/* =========================================================================
   Punjabi Hub — Interactive Auto-Looping Smartphone Showcase
   Uses exact palette direction from Colour palette.pdf (#FEF3C7, #F97316,
   #BA1B1B, #137A32, #1A1714, #64748B, #0C1428) and logo direction from
   Desktop - 1.pdf. Zero fabricated metrics/reviews.
   ========================================================================= */

(() => {
  'use strict';

  const phoneRoot = document.getElementById('ph-phone');
  if (!phoneRoot) return;

  const viewport = phoneRoot.querySelector('.ph-screen-track');
  const slides = Array.from(phoneRoot.querySelectorAll('.ph-screen'));
  const dots = Array.from(document.querySelectorAll('[data-ph-go]'));
  const captionTitle = document.getElementById('ph-step-title');
  const captionMeta = document.getElementById('ph-step-meta');
  const prevBtn = document.getElementById('ph-prev');
  const nextBtn = document.getElementById('ph-next');
  const toggleBtn = document.getElementById('ph-toggle');
  const progressBar = document.getElementById('ph-progress-bar');

  const STEPS = [
    { meta: '01 / 07 · Entry', title: 'Home & Discovery' },
    { meta: '02 / 07 · Browse', title: 'Cuisine Selection' },
    { meta: '03 / 07 · Differentiator', title: 'Mood-Based Discovery' },
    { meta: '04 / 07 · Menu', title: 'Categories & Dishes' },
    { meta: '05 / 07 · Nearby', title: 'Kitchen Listing' },
    { meta: '06 / 07 · Decision', title: 'Food Details' },
    { meta: '07 / 07 · Checkout', title: 'Cart & Ordering' }
  ];

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DURATION = 3600;
  let index = 0;
  let paused = reduceMotion;
  let hoverPaused = false;
  let timerId = null;

  const syncProgress = () => {
    if (!progressBar) return;
    progressBar.classList.remove('is-running');
    void progressBar.offsetWidth;
    if (!paused && !hoverPaused) {
      progressBar.style.setProperty('--ph-dur', `${DURATION}ms`);
      progressBar.classList.add('is-running');
    }
  };

  const render = (nextIndex) => {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
    if (captionTitle && STEPS[index]) captionTitle.textContent = STEPS[index].title;
    if (captionMeta && STEPS[index]) captionMeta.textContent = STEPS[index].meta;
    if (viewport) viewport.scrollTop = 0;
    syncProgress();
  };

  const clearLoop = () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  };

  const startLoop = () => {
    clearLoop();
    if (paused || hoverPaused) {
      if (progressBar) progressBar.classList.remove('is-running');
      return;
    }
    syncProgress();
    timerId = setInterval(() => render(index + 1), DURATION);
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const target = Number(dot.getAttribute('data-ph-go'));
      if (!Number.isNaN(target)) {
        render(target);
        startLoop();
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      render(index - 1);
      startLoop();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      render(index + 1);
      startLoop();
    });
  }
  if (toggleBtn) {
    const syncToggle = () => {
      toggleBtn.textContent = paused ? 'Play' : 'Pause';
      toggleBtn.setAttribute('aria-pressed', String(paused));
    };
    syncToggle();
    toggleBtn.addEventListener('click', () => {
      paused = !paused;
      syncToggle();
      startLoop();
    });
  }

  phoneRoot.addEventListener('pointerenter', () => {
    hoverPaused = true;
    clearLoop();
    if (progressBar) progressBar.classList.remove('is-running');
  });
  phoneRoot.addEventListener('pointerleave', () => {
    hoverPaused = false;
    startLoop();
  });

  render(0);

  // Only run auto-loop when the showcase is near/inside the viewport
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startLoop();
          } else {
            clearLoop();
            if (progressBar) progressBar.classList.remove('is-running');
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(phoneRoot);
  } else {
    startLoop();
  }
})();
