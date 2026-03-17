/* ══════════════════════════════════════════════
   SHIVAM TIWARI — script.js
   ══════════════════════════════════════════════ */

/* ── SCROLL REVEAL ────────────────────────── */
const reveals = document.querySelectorAll('[data-reveal]');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const delay = e.target.dataset.delay ? parseInt(e.target.dataset.delay) : 0;
      setTimeout(() => e.target.classList.add('in'), delay);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => revealObs.observe(el));

/* ── NAV SCROLL ───────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);

  // Active link
  const sections = ['work','about','experience','contact'];
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 140) current = id;
  });
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });

  // Bottom nav — show after scrolling past hero
  const bnav = document.getElementById('bnav');
  if (window.scrollY > window.innerHeight * 0.6) {
    bnav.classList.add('show');
  } else {
    bnav.classList.remove('show');
  }
}, { passive: true });

/* ── SMOOTH SCROLL ────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ── MAGNETIC NAV LINKS ───────────────────── */
document.querySelectorAll('.nav-link, .nav-social').forEach(el => {
  el.addEventListener('mousemove', function(e) {
    const r = this.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.2;
    const y = (e.clientY - r.top - r.height / 2) * 0.25;
    this.style.transform = `translate(${x}px, ${y}px)`;
  });
  el.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

/* ── LOGO SCRAMBLE ────────────────────────── */
const logo = document.querySelector('.logo');
if (logo) {
  const original = logo.textContent;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ.';
  let timer;
  logo.addEventListener('mouseenter', () => {
    let i = 0;
    clearInterval(timer);
    timer = setInterval(() => {
      logo.textContent = original.split('').map((c, idx) => {
        if (idx < i) return original[idx];
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      if (i++ >= original.length) { clearInterval(timer); logo.textContent = original; }
    }, 45);
  });
  logo.addEventListener('mouseleave', () => { clearInterval(timer); logo.textContent = original; });
}

/* ── EXPERIENCE ROW HOVER LINE ────────────── */
document.querySelectorAll('.exp-row').forEach(row => {
  row.addEventListener('mouseenter', function() {
    this.style.paddingLeft = '14px';
    this.style.marginLeft = '-14px';
    this.style.borderLeft = '2px solid #4C3FE8';
    this.style.transition = 'all 0.25s ease';
  });
  row.addEventListener('mouseleave', function() {
    this.style.paddingLeft = '';
    this.style.marginLeft = '';
    this.style.borderLeft = '';
  });
});

/* ── COMPANY PILLS STAGGER ────────────────── */
const pills = document.querySelectorAll('.co-pill');
const pillObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      pills.forEach((p, i) => setTimeout(() => {
        p.style.opacity = '1';
        p.style.transform = 'translateY(0)';
      }, i * 55));
      pillObs.disconnect();
    }
  });
}, { threshold: 0.15 });
if (pills.length) {
  pills.forEach(p => {
    p.style.opacity = '0';
    p.style.transform = 'translateY(10px)';
    p.style.transition = 'opacity .4s ease, transform .4s ease';
  });
  pillObs.observe(pills[0]);
}

/* ── STACK CARD STAGGER ───────────────────── */
const stackCards = document.querySelectorAll('.stack-card');
const stackObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      stackCards.forEach((c, i) => setTimeout(() => {
        c.style.opacity = '1';
        c.style.transform = 'translateY(0)';
      }, i * 80));
      stackObs.disconnect();
    }
  });
}, { threshold: 0.15 });
if (stackCards.length) {
  stackCards.forEach(c => {
    c.style.opacity = '0';
    c.style.transform = 'translateY(16px)';
    c.style.transition = 'opacity .5s ease, transform .5s ease, border-color .3s, box-shadow .3s, transform .3s';
  });
  stackObs.observe(stackCards[0]);
}

/* ── TESTIMONIAL STAGGER ──────────────────── */
const tcards = document.querySelectorAll('.tc');
const tObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      tcards.forEach((c, i) => setTimeout(() => {
        c.style.opacity = '1';
        c.style.transform = 'translateY(0)';
      }, i * 90));
      tObs.disconnect();
    }
  });
}, { threshold: 0.1 });
if (tcards.length) {
  tcards.forEach(c => {
    c.style.opacity = '0';
    c.style.transform = 'translateY(18px)';
    c.style.transition = 'opacity .55s ease, transform .55s ease, border-color .3s, box-shadow .3s, transform .3s';
  });
  tObs.observe(tcards[0]);
}

/* ── RIPPLE ON BUTTONS ────────────────────── */
document.querySelectorAll('.btn-dark, .btn-white, .bn-cta').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const r = this.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const span = document.createElement('span');
    Object.assign(span.style, {
      position: 'absolute',
      width: size + 'px', height: size + 'px',
      left: (e.clientX - r.left - size / 2) + 'px',
      top: (e.clientY - r.top - size / 2) + 'px',
      background: 'rgba(255,255,255,0.25)',
      borderRadius: '50%',
      transform: 'scale(0)',
      animation: 'ripple .5s linear',
      pointerEvents: 'none',
    });
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(span);
    setTimeout(() => span.remove(), 500);
  });
});

const rStyle = document.createElement('style');
rStyle.textContent = `@keyframes ripple { to { transform: scale(4); opacity: 0; } }`;
document.head.appendChild(rStyle);

/* parallax handled by hero panel script */


/* ══════════════════════════════════════════
   INTERACTIVE HERO RIGHT PANEL
   ══════════════════════════════════════════ */

(function() {
  const heroRight = document.getElementById('heroRight');
  if (!heroRight) return;

  // Inject custom cursors
  const cursor = document.createElement('div');
  cursor.id = 'heroCursor';
  const cursorOuter = document.createElement('div');
  cursorOuter.id = 'heroCursorOuter';
  heroRight.appendChild(cursor);
  heroRight.appendChild(cursorOuter);

  let cx = 0, cy = 0, ocx = 0, ocy = 0;
  let hovering = false;

  heroRight.addEventListener('mouseenter', () => { hovering = true; });
  heroRight.addEventListener('mouseleave', () => {
    hovering = false;
    cursor.style.opacity = '0';
    cursorOuter.style.opacity = '0';
    resetCard();
    resetShapes();
  });

  heroRight.addEventListener('mousemove', e => {
    const rect = heroRight.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Animate cursor
    cx = x; cy = y;
    cursor.style.left = x + 'px';
    cursor.style.top  = y + 'px';

    // 3D tilt on profile card
    const card = document.getElementById('profileCard');
    if (card) {
      const cx2 = rect.width / 2;
      const cy2 = rect.height / 2;
      const dx = (x - cx2) / cx2;  // -1 to 1
      const dy = (y - cy2) / cy2;
      const tiltX = dy * -12;
      const tiltY = dx * 14;
      const scaleHover = 1.03;
      card.style.transform = `translate(-50%, -50%) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${scaleHover})`;
    }

    // Parallax shapes
    const shapes = heroRight.querySelectorAll('.shape');
    const depths = [2, 1.5, 2.5, 3, 1.8, 2.2, 1.2];
    const cx3 = rect.width / 2, cy3 = rect.height / 2;
    shapes.forEach((s, i) => {
      const d = (depths[i % depths.length] || 2) * 8;
      const mx = (x - cx3) / cx3 * d;
      const my = (y - cy3) / cy3 * d;
      s.style.marginLeft = mx + 'px';
      s.style.marginTop  = my + 'px';
    });

    // Float tags subtle parallax
    const tags = heroRight.querySelectorAll('.float-tag');
    tags.forEach((t, i) => {
      const d = (i + 1) * 3;
      const mx = (x - rect.width/2) / rect.width * d;
      const my = (y - rect.height/2) / rect.height * d;
      t.style.marginLeft = mx + 'px';
      t.style.marginTop  = my + 'px';
    });

    // Outer cursor ring with lag
    cursorOuter.style.opacity = '1';
  });

  // Lag for outer cursor
  function animCursorOuter() {
    ocx += (cx - ocx) * 0.12;
    ocy += (cy - ocy) * 0.12;
    cursorOuter.style.left = ocx + 'px';
    cursorOuter.style.top  = ocy + 'px';
    requestAnimationFrame(animCursorOuter);
  }
  animCursorOuter();

  // Click ripple
  heroRight.addEventListener('click', e => {
    const rect = heroRight.getBoundingClientRect();
    const ripple = document.createElement('div');
    ripple.className = 'hero-ripple';
    const size = 60;
    Object.assign(ripple.style, {
      width: size + 'px',
      height: size + 'px',
      left: (e.clientX - rect.left - size/2) + 'px',
      top:  (e.clientY - rect.top  - size/2) + 'px',
    });
    heroRight.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);

    // Bounce the card
    const card = document.getElementById('profileCard');
    if (card) {
      card.style.transition = 'transform 0.15s cubic-bezier(.34,1.56,.64,1)';
      card.style.transform = card.style.transform.replace(/scale\([^)]+\)/, '') + ' scale(0.96)';
      setTimeout(() => {
        card.style.transform = card.style.transform.replace(/scale\([^)]+\)/, '') + ' scale(1.03)';
        card.style.transition = 'transform 0.1s ease';
      }, 120);
    }

    // Cursor expand
    cursor.style.width = '24px';
    cursor.style.height = '24px';
    cursorOuter.style.width = '56px';
    cursorOuter.style.height = '56px';
    cursorOuter.style.borderColor = 'rgba(255,255,255,0.8)';
    setTimeout(() => {
      cursor.style.width = '';
      cursor.style.height = '';
      cursorOuter.style.width = '';
      cursorOuter.style.height = '';
      cursorOuter.style.borderColor = '';
    }, 300);
  });

  function resetCard() {
    const card = document.getElementById('profileCard');
    if (card) {
      card.style.transition = 'transform 0.5s cubic-bezier(.23,1,.32,1)';
      card.style.transform = 'translate(-50%, -50%)';
    }
  }

  function resetShapes() {
    heroRight.querySelectorAll('.shape').forEach(s => {
      s.style.marginLeft = '';
      s.style.marginTop  = '';
    });
  }

  // Hero cursor hover on card
  const profileCard = document.getElementById('profileCard');
  if (profileCard) {
    profileCard.addEventListener('mouseenter', () => {
      cursor.style.width = '8px';
      cursor.style.height = '8px';
      cursorOuter.style.width = '52px';
      cursorOuter.style.height = '52px';
    });
    profileCard.addEventListener('mouseleave', () => {
      cursor.style.width = '';
      cursor.style.height = '';
      cursorOuter.style.width = '';
      cursorOuter.style.height = '';
    });
  }

})();
