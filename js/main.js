/* ============================================================
   KERICHO COMMUNITY ECOTOURISM — MAIN.JS
   ============================================================ */

/* ---------- MOBILE NAV (existing behavior, preserved) ---------- */

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-menu').classList.remove('open');
  });
});

// Mobile dropdown toggles
document.querySelectorAll('.has-dropdown > a').forEach(toggle => {
  toggle.addEventListener('click', (e) => {
    if (window.innerWidth <= 720) {
      e.preventDefault();
      toggle.parentElement.classList.toggle('open');
    }
  });
});

/* ---------- MOTION & ANIMATION LAYER ---------- */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  // --- Scroll-reveal ---
  const revealSelectors = [
    '.card',
    '.split > *',
    '.summary-card',
    '.list-cards li',
    '.attraction-card',
    '.highlight',
    '.section-head',
    '.rule-head',
    '.cta-banner .container > *',
    '.feature',
    '.footer-grid > div',
    '.about-split > *'
  ].join(', ');

  const revealTargets = document.querySelectorAll(revealSelectors);

  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach((el, i) => {
      el.classList.add('reveal');
      // Stagger within grouped parents (max 4 steps so long lists don't drag)
      const delay = (i % 4) * 80;
      el.style.setProperty('--reveal-delay', delay + 'ms');
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(el => io.observe(el));
  } else {
    // Fallback for browsers without IntersectionObserver
    revealTargets.forEach(el => el.classList.add('is-visible'));
  }

  // --- Sticky header elevation on scroll ---
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- Scroll progress bar (injected at top of body) ---
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);

  const updateProgress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? doc.scrollTop / max : 0;
    bar.style.transform = `scaleX(${pct})`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();
}

/* ---------- FLOATING WHATSAPP BUTTON ---------- */
(function () {
  const waNumber = '254796375403';
  const waText = encodeURIComponent('Hello Kericho Community Ecotourism, I would like to plan a visit.');
  const link = `https://wa.me/${waNumber}?text=${waText}`;

  const btn = document.createElement('a');
  btn.href = link;
  btn.target = '_blank';
  btn.rel = 'noopener';
  btn.className = 'wa-float';
  btn.setAttribute('aria-label', 'Chat with us on WhatsApp');
  btn.innerHTML = `
    <svg viewBox="0 0 32 32" width="28" height="28" fill="#fff" aria-hidden="true">
      <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6c1.7.9 3.7 1.5 5.7 1.5 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 22c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.9.9.9-4.8-.2-.4C5.5 17.6 5 16.3 5 15c0-6.1 4.9-11 11-11s11 4.9 11 11-4.9 11-11 11zm6-8.2c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0c-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3s-.2-.5 0-.7.3-.4.5-.6c.2-.2.2-.3.3-.6s0-.5 0-.7-.7-1.7-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.8 5.1.8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.4z"/>
    </svg>
    <span class="wa-float-label">Chat with us</span>
  `;
  document.body.appendChild(btn);
})();