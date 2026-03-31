/* ===================================
   BREW & BEAN — JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ————— NAVBAR SCROLL ————— */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section, .hero');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNav();
  });

  function updateActiveNav() {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  /* ————— MOBILE NAV TOGGLE ————— */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-links');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  /* ————— HERO PARTICLES ————— */
  const particleContainer = document.getElementById('hero-particles');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    p.style.left = Math.random() * 100 + '%';
    p.style.setProperty('--dur', (4 + Math.random() * 8) + 's');
    p.style.animationDelay = Math.random() * 8 + 's';
    p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
    particleContainer.appendChild(p);
  }

  /* ————— REVEAL ON SCROLL ————— */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-up');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ————— COUNTER ANIMATION ————— */
  const counters = document.querySelectorAll('.stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = +el.dataset.target;
        animateCount(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  function animateCount(el, target) {
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current);
    }, 25);
  }

  /* ————— MENU FILTER ————— */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      menuCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeIn .4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ————— TESTIMONIAL SLIDER ————— */
  const track = document.getElementById('testimonial-track');
  const cards = track.querySelectorAll('.testimonial-card');
  const dotsContainer = document.getElementById('slider-dots');
  let currentSlide = 0;
  let autoSlideInterval;

  // build dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('slider-dot');
    if (i === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(index) {
    currentSlide = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    document.querySelectorAll('.slider-dot').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
    resetAutoSlide();
  }

  document.getElementById('slider-prev').addEventListener('click', () => {
    goToSlide((currentSlide - 1 + cards.length) % cards.length);
  });
  document.getElementById('slider-next').addEventListener('click', () => {
    goToSlide((currentSlide + 1) % cards.length);
  });

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(() => {
      goToSlide((currentSlide + 1) % cards.length);
    }, 5000);
  }
  resetAutoSlide();

  /* ————— CONTACT FORM ————— */
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const wrapper = document.querySelector('.contact-form-wrapper');
    wrapper.innerHTML = `
      <div class="form-success">
        <div class="checkmark">✓</div>
        <h3>Reservation Confirmed!</h3>
        <p>We'll send a confirmation to your email shortly.</p>
      </div>
    `;
  });

  /* ————— NEWSLETTER FORM ————— */
  const newsletter = document.getElementById('newsletter-form');
  newsletter.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletter.querySelector('input');
    input.value = '';
    input.placeholder = 'Subscribed! 🎉';
    setTimeout(() => { input.placeholder = 'Your email'; }, 3000);
  });

  /* ————— SMOOTH SCROLL FOR NAV ————— */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});

/* Fade-in keyframe for filtered cards */
const style = document.createElement('style');
style.textContent = `@keyframes fadeIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }`;
document.head.appendChild(style);
