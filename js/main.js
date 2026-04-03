// Aishan.ai — Main JS

// ── Particles ──────────────────────────────────────────────────────────────────
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const colors = ['rgba(108,92,231,0.6)','rgba(162,155,254,0.5)','rgba(0,206,201,0.5)','rgba(253,121,168,0.4)'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 2;
    p.style.cssText = [
      'width:' + size + 'px',
      'height:' + size + 'px',
      'left:' + Math.random() * 100 + '%',
      'background:' + colors[Math.floor(Math.random() * colors.length)],
      'animation-duration:' + (Math.random() * 15 + 10) + 's',
      'animation-delay:' + (Math.random() * 15) + 's'
    ].join(';');
    container.appendChild(p);
  }
})();

// ── Cursor Glow ────────────────────────────────────────────────────────────────
const cursorGlow = document.getElementById('cursorGlow');
if (cursorGlow) {
  document.addEventListener('mousemove', e => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });
}

// ── Navbar Scroll ──────────────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ── Mobile Nav ─────────────────────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const overlay   = document.getElementById('overlay');

function closeMobileNav() {
  if (mobileNav) mobileNav.classList.remove('open');
  if (hamburger) hamburger.classList.remove('active');
  if (overlay)   overlay.classList.remove('active');
  document.body.style.overflow = '';
}
if (hamburger) {
  hamburger.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    overlay.classList.toggle('active', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
}
if (overlay) overlay.addEventListener('click', closeMobileNav);
if (mobileNav) mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobileNav));

// ── Scroll Reveal ──────────────────────────────────────────────────────────────
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('animated');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.animate-on-scroll').forEach(el => revealObs.observe(el));

// ── Animated Counters ──────────────────────────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.count) || 0;
  const raw = el.textContent;
  const suffix = raw.includes('+') ? '+' : raw.includes('%') ? '%' : '';
  const duration = 2000;
  const start = performance.now();
  const tick = now => {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.floor(ease * target) + suffix;
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = target + suffix;
  };
  requestAnimationFrame(tick);
}

const counterObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.done) {
      entry.target.dataset.done = '1';
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.hero-stat-num, .stat-card .num').forEach(el => counterObs.observe(el));

// ── 3D Tilt Effect ─────────────────────────────────────────────────────────────
document.querySelectorAll('.tilt').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = 'perspective(800px) rotateY(' + (x * 12) + 'deg) rotateX(' + (-y * 12) + 'deg) scale(1.03)';
  });
  card.addEventListener('mouseleave', () => { card.style.transform = '' });
});

// ── Auto-scroll Testimonials ───────────────────────────────────────────────────
(function initTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const dotsWrap = document.getElementById('testimonialsDots');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const total = cards.length;
  let current = 0;
  let autoTimer;

  // Build dots
  cards.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'testimonials-dot' + (i === 0 ? ' active' : '');
    d.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(d);
  });

  function getVisible() {
    const w = window.innerWidth;
    return w < 600 ? 1 : w < 1024 ? 2 : 3;
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, total - getVisible()));
    const cardW = cards[0].offsetWidth + 22;
    track.style.transform = 'translateX(-' + (current * cardW) + 'px)';
    dotsWrap.querySelectorAll('.testimonials-dot').forEach((d, i) => d.classList.toggle('active', i === current));
    clearInterval(autoTimer);
    autoTimer = setInterval(next, 4000);
  }

  function next() {
    const max = total - getVisible();
    goTo(current >= max ? 0 : current + 1);
  }

  autoTimer = setInterval(next, 4000);
  track.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.addEventListener('mouseleave', () => { autoTimer = setInterval(next, 4000); });
})();

// ── Code Typing Animation ──────────────────────────────────────────────────────
(function typeCode() {
  const lines = document.querySelectorAll('#codeBlock .code-line');
  if (!lines.length) return;
  lines.forEach(l => { l.style.opacity = '0'; l.style.transform = 'translateX(-10px)' });
  lines.forEach((l, i) => {
    setTimeout(() => {
      l.style.transition = 'all 0.4s ease';
      l.style.opacity = '1';
      l.style.transform = 'translateX(0)';
    }, 800 + i * 380);
  });
})();

// ── Portfolio Filter ───────────────────────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.portfolio-item').forEach(item => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.style.opacity = match ? '1' : '0.2';
      item.style.transform = match ? '' : 'scale(0.95)';
      item.style.transition = 'all 0.4s ease';
    });
  });
});

// ── FAQ Accordion ──────────────────────────────────────────────────────────────
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const open = item.classList.contains('active');
    document.querySelectorAll('.faq-item.active').forEach(i => i.classList.remove('active'));
    if (!open) item.classList.add('active');
  });
});

// ── Smooth Scroll ──────────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ── Active Nav on Scroll ───────────────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 130) current = s.id; });
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}, { passive: true });

// ── Parallax Gradient ──────────────────────────────────────────────────────────
const heroBg = document.querySelector('.hero-bg-gradient');
window.addEventListener('scroll', () => {
  if (heroBg) heroBg.style.transform = 'translateY(' + (window.scrollY * 0.3) + 'px)';
}, { passive: true });
