/* ============================================
   EYE J DIGITAL LAND SURVEY - Main JS
   ============================================ */

(function () {
  'use strict';

  // Config
  const WHATSAPP_NUMBER = '919567919466'; // 91 + 9567919466

  // DOM Ready
  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initMobileMenu();
    initStatsCounter();
    initReveal();
    initBackToTop();
    initContactForm();
    initSmoothScroll();
  });

  // Sticky Header
  function initHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Mobile Menu
  function initMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        const icon = toggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-times');
        }
      });
    });
  }

  // Animated Stats Counter
  function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    if (!stats.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.getAttribute('data-target'));
            const suffix = el.getAttribute('data-suffix') || '';
            const decimals = el.getAttribute('data-decimals') || 0;
            animateValue(el, 0, target, 1800, suffix, decimals);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    stats.forEach(function (stat) {
      observer.observe(stat);
    });
  }

  function animateValue(el, start, end, duration, suffix, decimals) {
    const startTime = performance.now();
    const isFloat = decimals > 0;

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (end - start) * eased;

      if (isFloat) {
        el.textContent = current.toFixed(decimals) + suffix;
      } else {
        el.textContent = Math.floor(current).toLocaleString() + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        if (isFloat) {
          el.textContent = end.toFixed(decimals) + suffix;
        } else {
          el.textContent = Math.floor(end).toLocaleString() + suffix;
        }
      }
    }

    requestAnimationFrame(update);
  }

  // Scroll Reveal
  function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Back to Top
  function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Contact Form → WhatsApp
  function initContactForm() {
    const form = document.getElementById('enquiry-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Clear previous errors
      form.querySelectorAll('.form-group').forEach(function (g) {
        g.classList.remove('error');
      });

      const name = form.querySelector('#name');
      const phone = form.querySelector('#phone');
      const location = form.querySelector('#location');
      const service = form.querySelector('#service');
      const message = form.querySelector('#message');

      let valid = true;

      if (!name.value.trim()) {
        name.closest('.form-group').classList.add('error');
        valid = false;
      }
      if (!phone.value.trim() || phone.value.trim().length < 10) {
        phone.closest('.form-group').classList.add('error');
        valid = false;
      }
      if (!location.value.trim()) {
        location.closest('.form-group').classList.add('error');
        valid = false;
      }
      if (!service.value) {
        service.closest('.form-group').classList.add('error');
        valid = false;
      }

      if (!valid) return;

      const text =
        'Hello EYE J Digital Land Survey!%0A%0A' +
        '*New Survey Enquiry*%0A' +
        'Name: ' + encodeURIComponent(name.value.trim()) + '%0A' +
        'Phone: ' + encodeURIComponent(phone.value.trim()) + '%0A' +
        'Location: ' + encodeURIComponent(location.value.trim()) + '%0A' +
        'Service: ' + encodeURIComponent(service.value) + '%0A' +
        'Project Details: ' + encodeURIComponent(message.value.trim() || 'N/A');

      const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text;
      window.open(url, '_blank');
    });
  }

  // Smooth scroll for anchor links
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const headerOffset = 70;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      });
    });
  }

  // Global WhatsApp helper
  window.openWhatsApp = function (prefill) {
    const text = prefill
      ? encodeURIComponent(prefill)
      : encodeURIComponent('Hello EYE J Digital Land Survey, I would like to enquire about your surveying services.');
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text, '_blank');
  };
})();
