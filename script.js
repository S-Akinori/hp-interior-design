/* =============================================
   あかりといろ — script.js
   ============================================= */

'use strict';

/* =============================================
   1. Header — scroll state
   ============================================= */
const siteHeader = document.getElementById('site-header');

function onScroll() {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 50);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* =============================================
   2. Mobile menu
   ============================================= */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
let   menuOpen   = false;

function openMenu() {
  menuOpen = true;
  hamburger.classList.add('is-open');
  hamburger.setAttribute('aria-expanded', 'true');
  mobileMenu.classList.add('is-open');
  mobileMenu.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  menuOpen = false;
  hamburger.classList.remove('is-open');
  hamburger.setAttribute('aria-expanded', 'false');
  mobileMenu.classList.remove('is-open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());

mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menuOpen) closeMenu();
});

/* =============================================
   3. Scroll reveal
   ============================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -36px 0px',
});

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* =============================================
   4. Timeline — draw-in animation
   ============================================= */
const timeline = document.getElementById('timeline');

if (timeline) {
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      timelineObserver.unobserve(entry.target);
    });
  }, { threshold: 0.25 });

  timelineObserver.observe(timeline);
}

/* =============================================
   5. Smooth anchor scroll (offset for fixed header)
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const id = this.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();

    const headerH = siteHeader ? siteHeader.offsetHeight : 72;
    const top = target.getBoundingClientRect().top + window.scrollY - headerH;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* =============================================
   6. FAQ — accordion (close others on open)
   ============================================= */
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    document.querySelectorAll('.faq-item').forEach(other => {
      if (other !== item && other.open) other.open = false;
    });
  });
});
