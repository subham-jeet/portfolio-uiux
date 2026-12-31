/* =========================================================================
   Coastal Atmosphere Canvas — Puri Beach, Odisha
   Harmonized with real coastal sunset photography (assets/coast-horizon.jpg):
   translucent layered ocean waves, gentle sunlight glow, and soft shimmer
   particles. Adaptive particle count on mobile · respects reduced motion.
   ========================================================================= */

(() => {
  'use strict';

  const canvas = document.getElementById('coast-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let time = 0;
  let mouseX = 0.5;
  let mouseY = 0.45;
  let rafId = null;

  const isMobile = () => window.innerWidth < 700;

  // Fewer particles on mobile for crisp 60 FPS battery efficiency
  const allParticles = Array.from({ length: 42 }, (_, i) => ({
    x: (i * 0.037 + 0.13) % 1,
    y: 0.4 + ((i * 0.068) % 0.5),
    r: 1.1 + (i % 4) * 0.75,
    speed: 0.008 + (i % 5) * 0.003,
    phase: i * 1.1
  }));

  const getPalette = () => {
    const isShore = document.documentElement.getAttribute('data-theme') === 'shore';
    if (isShore) {
      return {
        tintTop: 'rgba(227, 236, 240, 0.72)',
        tintMid: 'rgba(241, 233, 216, 0.58)',
        horizon: 'rgba(243, 224, 188, 0.42)',
        sunCore: 'rgba(229, 173, 94, 0.28)',
        sunHalo: 'rgba(229, 173, 94, 0)',
        ocean1: 'rgba(138, 180, 198, 0.34)',
        ocean2: 'rgba(92, 144, 170, 0.32)',
        ocean3: 'rgba(54, 108, 134, 0.3)',
        foam: 'rgba(251, 246, 236, 0.36)',
        sandTop: 'rgba(231, 212, 179, 0.48)',
        sandBottom: 'rgba(243, 235, 220, 0.96)',
        glint: 'rgba(255, 244, 214, 0.52)'
      };
    }
    return {
      tintTop: 'rgba(6, 17, 28, 0.78)',
      tintMid: 'rgba(11, 33, 51, 0.54)',
      horizon: 'rgba(24, 56, 78, 0.38)',
      sunCore: 'rgba(216, 178, 124, 0.22)',
      sunHalo: 'rgba(216, 178, 124, 0)',
      ocean1: 'rgba(18, 51, 74, 0.44)',
      ocean2: 'rgba(13, 37, 56, 0.5)',
      ocean3: 'rgba(9, 26, 40, 0.66)',
      foam: 'rgba(185, 220, 232, 0.16)',
      sandTop: 'rgba(29, 28, 25, 0.44)',
      sandBottom: 'rgba(7, 19, 30, 0.98)',
      glint: 'rgba(244, 216, 166, 0.38)'
    };
  };

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(1, Math.floor(rect.width));
    height = Math.max(1, Math.floor(rect.height));
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const drawWave = (baseY, amp, freq, phase, color, foamColor) => {
    ctx.beginPath();
    ctx.moveTo(0, height);
    const step = Math.max(12, Math.floor(width / 48));
    for (let x = 0; x <= width + step; x += step) {
      const y =
        baseY +
        Math.sin(x * freq + phase) * amp +
        Math.cos(x * freq * 0.45 - phase * 0.7) * (amp * 0.42);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();

    if (foamColor) {
      ctx.beginPath();
      for (let x = 0; x <= width + step; x += step) {
        const y =
          baseY +
          Math.sin(x * freq + phase) * amp +
          Math.cos(x * freq * 0.45 - phase * 0.7) * (amp * 0.42);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = foamColor;
      ctx.lineWidth = 1.3;
      ctx.stroke();
    }
  };

  const render = () => {
    ctx.clearRect(0, 0, width, height);
    const p = getPalette();
    const px = (mouseX - 0.5) * 18;
    const py = (mouseY - 0.5) * 10;

    // 1. Translucent atmospheric wash over the real coastal photograph
    const sky = ctx.createLinearGradient(0, 0, 0, height * 0.68);
    sky.addColorStop(0, p.tintTop);
    sky.addColorStop(0.55, p.tintMid);
    sky.addColorStop(1, p.horizon);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    // 2. Warm sunlight halo near right horizon
    const sunX = width * 0.74 + px * 0.9;
    const sunY = height * 0.44 + py * 0.6;
    const sunR = Math.max(width, height) * 0.34;
    const sun = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, sunR);
    sun.addColorStop(0, p.sunCore);
    sun.addColorStop(1, p.sunHalo);
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, width, height);

    // 3. Translucent layered ocean swells
    const h = height;
    drawWave(h * 0.62 + py * 0.3, 8, 0.0045, time * 0.45, p.ocean1, p.foam);
    drawWave(h * 0.70 + py * 0.5, 11, 0.0052, -time * 0.36 + 1.2, p.ocean2, p.foam);
    drawWave(h * 0.78 + py * 0.7, 13, 0.0038, time * 0.28 + 2.4, p.ocean3, p.foam);

    // 4. Subtle Puri golden sand transition at base
    const sandGrad = ctx.createLinearGradient(0, h * 0.8, 0, h);
    sandGrad.addColorStop(0, p.sandTop);
    sandGrad.addColorStop(1, p.sandBottom);
    drawWave(h * 0.86 + py * 0.8, 9, 0.0032, time * 0.16 + 0.8, sandGrad, null);

    // 5. Horizontal sunlit pixel-glint reflections
    const count = isMobile() ? 20 : allParticles.length;
    for (let i = 0; i < count; i++) {
      const pt = allParticles[i];
      const driftX = (pt.x + Math.sin(time * pt.speed * 14 + pt.phase) * 0.018) * width;
      const driftY = pt.y * h + Math.cos(time * 0.5 + pt.phase) * 4;
      const alpha = 0.2 + 0.42 * (0.5 + 0.5 * Math.sin(time * 1.1 + pt.phase));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.glint;
      ctx.fillRect(driftX, driftY, pt.r * 5.2, Math.max(1.2, pt.r * 0.72));
      ctx.restore();
    }

    if (!reduceMotion) {
      time += 0.014;
      rafId = requestAnimationFrame(render);
    }
  };

  window.addEventListener('resize', () => {
    resize();
    if (reduceMotion) render();
  });

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    mouseX = e.clientX / Math.max(1, window.innerWidth);
    mouseY = e.clientY / Math.max(1, window.innerHeight);
  }, { passive: true });

  window.addEventListener('themechange', () => {
    if (reduceMotion) render();
  });

  resize();
  render();

  window.addEventListener('beforeunload', () => {
    if (rafId) cancelAnimationFrame(rafId);
  });
})();
