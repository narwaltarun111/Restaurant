// ===== CUSTOM CURSOR =====
const cursor = document.querySelector('.cursor');
const cursorRing = document.querySelector('.cursor-ring');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX - 5 + 'px';
  cursor.style.top = mouseY - 5 + 'px';
});

function animateRing() {
  ringX += (mouseX - ringX - 18) * 0.12;
  ringY += (mouseY - ringY - 18) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, [data-hover]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorRing.style.width = '54px';
    cursorRing.style.height = '54px';
    cursorRing.style.borderColor = 'rgba(244,166,42,0.8)';
    cursor.style.transform = 'scale(2)';
  });
  el.addEventListener('mouseleave', () => {
    cursorRing.style.width = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.borderColor = 'rgba(244,166,42,0.5)';
    cursor.style.transform = 'scale(1)';
  });
});

// ===== NAVIGATION =====
const nav = document.querySelector('nav');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.querySelectorAll('span')[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translateY(6.5px)' : '';
  hamburger.querySelectorAll('span')[1].style.opacity = navLinks.classList.contains('open') ? '0' : '1';
  hamburger.querySelectorAll('span')[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translateY(-6.5px)' : '';
});

// ===== PAGE NAVIGATION =====
const pages = document.querySelectorAll('.page');
const navAnchors = document.querySelectorAll('[data-page]');

function showPage(pageId) {
  pages.forEach(p => p.classList.remove('active'));
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  }
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.dataset.page === pageId);
  });
  navLinks.classList.remove('open');
  // re-trigger fade-ins
  setTimeout(initFadeIns, 50);
}

navAnchors.forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    showPage(a.dataset.page);
  });
});

// ===== MENU PAGE TABS =====
const menuNavBtns = document.querySelectorAll('.menu-nav-btn');
const menuCategories = document.querySelectorAll('.menu-category');

menuNavBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    menuNavBtns.forEach(b => b.classList.remove('active'));
    menuCategories.forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('menu-' + btn.dataset.cat).classList.add('active');
    window.scrollTo({ top: document.querySelector('.menu-nav').offsetTop - 70, behavior: 'smooth' });
  });
});

// ===== GALLERY FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      if (filter === 'all' || item.dataset.cat === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ===== RESERVATION FORM =====
const reservationForm = document.getElementById('reservation-form');
if (reservationForm) {
  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    reservationForm.style.display = 'none';
    document.getElementById('form-success').classList.add('show');
  });
}

// ===== FADE IN OBSERVER =====
function initFadeIns() {
  const fadeEls = document.querySelectorAll('.fade-in:not(.visible)');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  fadeEls.forEach(el => observer.observe(el));
}
initFadeIns();

// ===== PARALLAX ORBS =====
document.addEventListener('mousemove', (e) => {
  const orbs = document.querySelectorAll('.orb');
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;
  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 8;
    orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});

// ===== INIT =====
showPage('home');
