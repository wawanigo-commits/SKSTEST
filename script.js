/* ==========================================
   SKS Spaces – script.js
   ========================================== */

// ── NAVBAR SCROLL ─────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ── HAMBURGER MENU ────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── SCROLL REVEAL ────────────────────────
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children within a parent container
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

// Stagger cards in grids
document.querySelectorAll('.adv-grid, .scenario-grid, .prod-grid, .service-grid').forEach(grid => {
  grid.querySelectorAll('.reveal').forEach((el, i) => {
    el.dataset.delay = i * 80;
  });
});

revealElements.forEach(el => revealObserver.observe(el));

// ── SMOOTH SCROLL ─────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: 'smooth'
    });
  });
});

// ── PRODUCT TABS ──────────────────────────
const prodTabs = document.querySelectorAll('.prod-tab');
prodTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    prodTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.prod-panel').forEach(p => p.classList.remove('active'));
    const target = document.getElementById('tab-' + tab.dataset.tab);
    if (target) {
      target.classList.add('active');
      // Re-trigger reveal for newly visible cards
      target.querySelectorAll('.reveal').forEach(el => {
        el.classList.remove('visible');
        setTimeout(() => el.classList.add('visible'), 50);
      });
    }
  });
});

// ── FAQ TABS ──────────────────────────────
const faqTabs = document.querySelectorAll('.faq-tab');
faqTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    faqTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.faq-panel').forEach(p => p.classList.remove('active'));
    const target = document.getElementById('faq-' + tab.dataset.faq);
    if (target) target.classList.add('active');
  });
});

// ── FAQ ACCORDION ─────────────────────────
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    // Close all in the same panel
    const panel = item.closest('.faq-panel');
    panel.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ── HERO PARALLAX ─────────────────────────
const heroOrb1 = document.querySelector('.hero-orb-1');
const heroOrb2 = document.querySelector('.hero-orb-2');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (heroOrb1) heroOrb1.style.transform = `translateY(${y * 0.15}px)`;
  if (heroOrb2) heroOrb2.style.transform = `translateY(${y * 0.1}px)`;
}, { passive: true });

// ── ANIMATED COUNTER ─────────────────────
function animateCounter(el, target, duration = 1500) {
  const start = performance.now();
  const isDecimal = target.toString().includes('.');
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;
    el.textContent = isDecimal ? current.toFixed(0) + '%' : Math.round(current);
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const val = entry.target.querySelector('.stat-val');
      if (val) {
        const raw = val.textContent;
        if (raw.includes('%')) animateCounter(val, parseFloat(raw), 1200);
        else if (!isNaN(raw)) animateCounter(val, parseInt(raw), 1200);
      }
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(el => statsObserver.observe(el));

// ── ARCHITECTURE NODE ANIMATION ───────────
const archNodes = document.querySelectorAll('.arch-node');
let archAnimTimeout = null;
function animateArch() {
  archNodes.forEach((node, i) => {
    setTimeout(() => {
      node.style.boxShadow = '0 0 0 3px rgba(0,102,204,0.2), 0 4px 24px rgba(0,102,204,0.15)';
      node.style.borderColor = '#0066CC';
      setTimeout(() => {
        node.style.boxShadow = '';
        node.style.borderColor = '';
      }, 600);
    }, i * 400);
  });
  archAnimTimeout = setTimeout(animateArch, archNodes.length * 400 + 2000);
}

const archObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(animateArch, 800);
      archObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const archFlow = document.querySelector('.arch-flow');
if (archFlow) archObserver.observe(archFlow);

// ── HERO ALERT ANIMATION ─────────────────
const alertCard = document.querySelector('.app-alert-card');
const alertMessages = [
  { icon: '⚠', title: '移動偵測警報', sub: 'CAM 01 · 剛剛' },
  { icon: '🔔', title: '門窗感應觸發', sub: 'Zone B · 1 分鐘前' },
  { icon: '✅', title: '保全已解除', sub: 'APP 操作 · 2 分鐘前' },
  { icon: '⚠', title: 'AI 異常偵測', sub: 'CAM 03 · 3 分鐘前' },
];
let alertIdx = 0;
function cycleAlert() {
  if (!alertCard) return;
  alertIdx = (alertIdx + 1) % alertMessages.length;
  const msg = alertMessages[alertIdx];
  alertCard.style.opacity = '0';
  alertCard.style.transform = 'translateY(4px)';
  setTimeout(() => {
    alertCard.querySelector('.alert-icon').textContent = msg.icon;
    alertCard.querySelector('.alert-title').textContent = msg.title;
    alertCard.querySelector('.alert-sub').textContent = msg.sub;
    alertCard.style.opacity = '1';
    alertCard.style.transform = 'translateY(0)';
  }, 300);
}
if (alertCard) {
  alertCard.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  setInterval(cycleAlert, 4000);
}
