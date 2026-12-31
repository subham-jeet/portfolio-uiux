/* =========================================================================
   Subham Kumar Senapati — Portfolio Interactions
   Vanilla JS · Zero dependencies · Accessible
   ========================================================================= */

(() => {
  'use strict';

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Theme Toggle: Deep Tide / Morning Shore ---------- */
  const themeBtn = $('#theme-toggle');
  const themeLabel = $('#theme-label');
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeLabel) themeLabel.textContent = theme === 'shore' ? 'Tide' : 'Shore';
    try { localStorage.setItem('sks-theme', theme); } catch (_) {}
    window.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
  };
  try {
    const saved = localStorage.getItem('sks-theme');
    if (saved === 'shore' || saved === 'tide') applyTheme(saved);
  } catch (_) {}

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'shore' ? 'shore' : 'tide';
      applyTheme(current === 'shore' ? 'tide' : 'shore');
    });
  }

  /* ---------- Header scroll state + Tide progress line ---------- */
  const header = $('#site-header');
  const tideBar = $('.tide-progress span');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (tideBar) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      tideBar.style.setProperty('--scroll-p', Math.min(1, y / max).toFixed(4));
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile navigation ---------- */
  const navToggle = $('#nav-toggle');
  const nav = $('#site-nav');
  const setMenu = (open) => {
    if (!nav || !navToggle) return;
    nav.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) setMenu(false);
    });
  }

  /* ---------- Scroll Spy (null-safe) ---------- */
  const navLinks = $$('#site-nav a:not(.nav-cta)');
  const sections = navLinks
    .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) => {
          const active = l.getAttribute('href') === `#${entry.target.id}`;
          l.classList.toggle('active', active);
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px' });
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    reveals.forEach((el) => io.observe(el));
  }

  /* ---------- Interactive Experience Ownership Pillars ---------- */
  const PILLARS = {
    ux: '<strong>Product Design Ownership:</strong> Lead end-to-end UI/UX design from user research and user flows to wireframes, high-fidelity Figma interfaces, interactive prototypes, and developer handoff. Own design direction and maintain consistency across multiple digital product experiences.',
    systems: '<strong>Design Systems &amp; Brand Assets:</strong> Maintain a reusable design system covering typography, colours, components, Auto Layout, variants, and interface states. Also create supporting brand and marketing assets including logos, banners, app store visuals, and product graphics.',
    leadership: '<strong>Mentoring &amp; Reviews:</strong> Manage and mentor junior designers through task planning, design reviews, and constructive feedback. Contribute to product documentation and structured training plans for new UI/UX interns.',
    collab: '<strong>Cross-Functional Collaboration:</strong> Collaborate with frontend developers, QA teams, and product leadership to refine and deliver product experiences. Participate in campus hiring, interviewing and evaluating design and technical candidates.'
  };
  const pillarBtns = $$('.pillar-btn');
  const pillarPanel = $('#pillar-panel');
  if (pillarBtns.length && pillarPanel) {
    pillarBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-pillar');
        pillarBtns.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });
        if (PILLARS[key]) pillarPanel.innerHTML = PILLARS[key];
      });
    });
  }

  /* ---------- Interactive Design System Token State Preview ---------- */
  const dsBtns = $$('.ds-state-btn');
  const dsPill = $('#ds-demo-pill');
  const stateLabels = {
    default: 'Continue',
    hover: 'Continue →',
    focus: 'Focused',
    disabled: 'Disabled'
  };
  if (dsBtns.length && dsPill) {
    dsBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const state = btn.getAttribute('data-ds-state');
        dsBtns.forEach((b) => b.classList.toggle('active', b === btn));
        dsPill.setAttribute('data-state', state);
        dsPill.textContent = stateLabels[state] || 'Continue';
      });
    });
  }

  /* ---------- Case Study Drawer Modal ---------- */
  const drawer = $('#case-drawer');
  const backdrop = $('#drawer-backdrop');
  const drawerClose = $('#drawer-close');
  const drawerCategory = $('#drawer-category');
  const drawerTitle = $('#drawer-title');
  const drawerBody = $('#drawer-body');
  let lastTrigger = null;

  const esc = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const closeDrawer = () => {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('drawer-open');
    document.body.style.overflow = '';
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  const openDrawer = (projectId, trigger) => {
    const data = window.PORTFOLIO_PROJECTS && window.PORTFOLIO_PROJECTS[projectId];
    if (!data || !drawer || !backdrop || !drawerBody) return;
    lastTrigger = trigger || null;
    if (drawerCategory) drawerCategory.textContent = data.category;
    if (drawerTitle) drawerTitle.textContent = data.title;

    const listHtml = (items) =>
      `<ul class="drawer-list">${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;

    drawerBody.innerHTML = `
      <h3 id="drawer-title">${esc(data.title)}</h3>
      <div>
        <p class="drawer-section-label">Overview</p>
        <p>${esc(data.overview)}</p>
      </div>
      <div>
        <p class="drawer-section-label">Problem Statement</p>
        <p>${esc(data.problem)}</p>
      </div>
      <div>
        <p class="drawer-section-label">My Role</p>
        <p>${esc(data.role)}</p>
      </div>
      <div>
        <p class="drawer-section-label">Design Process</p>
        ${listHtml(data.process)}
      </div>
      <div>
        <p class="drawer-section-label">UX Approach</p>
        <p>${esc(data.uxApproach)}</p>
      </div>
      <div>
        <p class="drawer-section-label">Key Design Decisions</p>
        ${listHtml(data.decisions)}
      </div>
      <div>
        <p class="drawer-section-label">Outcome</p>
        <p>${esc(data.outcome)}</p>
      </div>
      <p class="drawer-disclaimer">${esc(data.disclaimer)}</p>
    `;

    drawer.classList.add('open');
    backdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('drawer-open');
    document.body.style.overflow = 'hidden';
    if (drawerClose) drawerClose.focus();
  };

  $$('[data-open-case]').forEach((btn) => {
    btn.addEventListener('click', () => openDrawer(btn.getAttribute('data-open-case'), btn));
  });
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) closeDrawer();
  });

  /* ---------- One-click copy email ---------- */
  const copyBtn = $('#copy-email');
  const emailLink = $('#email-link');
  if (copyBtn && emailLink) {
    copyBtn.addEventListener('click', async () => {
      const email = emailLink.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied ✓';
      } catch (_) {
        const range = document.createRange();
        range.selectNodeContents(emailLink);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        copyBtn.textContent = 'Selected';
      }
      setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 2200);
    });
  }
})();
