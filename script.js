// Gro Landing Page — Scripts

(function () {
  'use strict';

  // Mobile menu toggle
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const navActions = document.querySelector('.nav-actions');

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      const expanded = menuBtn.classList.toggle('active');
      navLinks.style.display = expanded ? 'flex' : '';
      navActions.style.display = expanded ? 'flex' : '';
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Close mobile menu if open
        if (menuBtn && menuBtn.classList.contains('active')) {
          menuBtn.classList.remove('active');
          navLinks.style.display = '';
          navActions.style.display = '';
        }
      }
    });
  });

  // Navbar background on scroll
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Animate elements on scroll (intersection observer)
  const animatedElements = document.querySelectorAll(
    '.feature-card, .step-card, .pricing-card'
  );

  if ('IntersectionObserver' in window && animatedElements.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    animatedElements.forEach(function (el) {
      el.classList.add('animate-in');
      observer.observe(el);
    });
  }
})();
