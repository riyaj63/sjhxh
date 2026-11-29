/* =========================================
   SOFIK TRANSPORT – JavaScript
   ========================================= */

(function () {
  'use strict';

  // ===== NAVBAR SCROLL BEHAVIOR =====
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('back-to-top');
  const floatingActions = document.getElementById('floating-actions');

  function onScroll() {
    const scrollY = window.scrollY;

    // Navbar shrink
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }

    // Active nav link
    updateActiveNavLink();
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // ===== BACK TO TOP =====
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== HAMBURGER MENU =====
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('mobile-open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on nav link click
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('mobile-open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
      }
    });
  }

  // ===== ACTIVE NAV LINK =====
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id], div[id]');
    const navLinkEls = document.querySelectorAll('.nav-link');
    const scrollMid = window.scrollY + window.innerHeight / 3;

    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 80;
      const sectionBottom = sectionTop + section.offsetHeight;
      if (scrollMid >= sectionTop && scrollMid < sectionBottom) {
        currentSection = section.id;
      }
    });

    navLinkEls.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  // ===== SCROLL REVEAL =====
  function initScrollReveal() {
    const revealEls = document.querySelectorAll(
      '.service-card, .vehicle-card, .contact-card, .area-group, .about-grid, .booking-layout, .hero-stats'
    );

    revealEls.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, idx * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
  }

  // ===== BOOKING FORM =====
  const bookingForm = document.getElementById('booking-form');
  const formSuccess = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-booking');

  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic validation
      const required = bookingForm.querySelectorAll('[required]');
      let valid = true;

      required.forEach(field => {
        field.style.borderColor = '';
        if (!field.value.trim()) {
          field.style.borderColor = '#EF4444';
          valid = false;
        }
      });

      if (!valid) {
        const firstInvalid = bookingForm.querySelector('[required]:not([value])');
        shakeForm();
        return;
      }

      // Simulate form submission
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite">
          <path d="M21 12a9 9 0 11-6.219-8.56"/>
        </svg>
        Sending...
      `;

      // Add spin animation
      const style = document.createElement('style');
      style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
      document.head.appendChild(style);

      setTimeout(() => {
        submitBtn.style.display = 'none';
        if (formSuccess) {
          formSuccess.style.display = 'flex';
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        // Reset form after delay
        setTimeout(() => {
          bookingForm.reset();
          submitBtn.disabled = false;
          submitBtn.style.display = 'flex';
          submitBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.69A2 2 0 012 .84h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.26a16 16 0 006.72 6.72l1.52-1.19a2 2 0 012.11-.45c.9.35 1.84.6 2.81.7A2 2 0 0122 16.92z"/></svg>
            Request Free Quote
          `;
          if (formSuccess) formSuccess.style.display = 'none';
        }, 5000);
      }, 1500);
    });

    // Clear error styling on input
    bookingForm.querySelectorAll('[required]').forEach(field => {
      field.addEventListener('input', () => {
        field.style.borderColor = '';
      });
    });
  }

  function shakeForm() {
    const wrap = document.querySelector('.booking-form-wrap');
    if (!wrap) return;
    wrap.style.animation = 'shake 0.4s ease';
    setTimeout(() => { wrap.style.animation = ''; }, 400);
  }

  // Add shake keyframe
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-6px); }
      40% { transform: translateX(6px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(shakeStyle);

  // ===== SMOOTH ANCHOR SCROLLING =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // ===== SET MIN DATE FOR BOOKING FORM =====
  const dateInput = document.getElementById('move-date');
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // ===== COUNTER ANIMATION =====
  function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(el => {
      const target = el.textContent;
      const numMatch = target.match(/\d+/);
      if (!numMatch) return;

      const finalNum = parseInt(numMatch[0]);
      const suffix = target.replace(/\d+/, '');
      const prefix = target.includes('+') && target.indexOf('+') < numMatch.index ? '+' : '';

      let start = 0;
      const duration = 1800;
      const startTime = performance.now();

      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * finalNum);
        el.textContent = current + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
    });
  }

  // Trigger counter when hero is visible
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    const heroObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setTimeout(animateCounters, 300);
        heroObserver.disconnect();
      }
    }, { threshold: 0.5 });
    heroObserver.observe(heroStats);
  }

  // ===== VEHICLE CARD HOVER TILT =====
  document.querySelectorAll('.vehicle-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const tiltX = ((y - cy) / cy) * 4;
      const tiltY = ((x - cx) / cx) * -4;
      card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ===== INIT =====
  document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    onScroll();
  });

  // Also init if DOM already loaded
  if (document.readyState !== 'loading') {
    initScrollReveal();
    onScroll();
  }

})();
