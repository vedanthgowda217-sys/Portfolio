/**
 * Vedanth R Portfolio — Main JavaScript
 * Modular, commented, and performance-focused
 */

(function () {
  'use strict';

  /* ==========================================
     CONFIGURATION
     Replace EmailJS placeholders with your keys
     ========================================== */
  const CONFIG = {
    emailjs: {
      publicKey: 'YOUR_PUBLIC_KEY',       // EmailJS Public Key
      serviceId: 'YOUR_SERVICE_ID',       // EmailJS Service ID
      templateId: 'YOUR_TEMPLATE_ID'      // EmailJS Template ID
    },
    typing: {
      words: [
        'Software Engineer',
        'Python Developer',
        'Web Developer',
        'Problem Solver'
      ],
      typeSpeed: 80,
      deleteSpeed: 40,
      pauseTime: 2000
    },
    loaderDuration: 1800
  };

  /* ==========================================
     DOM REFERENCES
     ========================================== */
  const DOM = {
    loader: document.getElementById('loader'),
    scrollProgress: document.getElementById('scroll-progress'),
    navbar: document.getElementById('navbar'),
    navLinks: document.querySelectorAll('.nav-link'),
    navIndicator: document.getElementById('nav-indicator'),
    themeToggle: document.getElementById('theme-toggle'),
    themeIcon: document.getElementById('theme-icon'),
    backToTop: document.getElementById('back-to-top'),
    typingText: document.getElementById('typing-text'),
    contactForm: document.getElementById('contact-form'),
    formStatus: document.getElementById('form-status'),
    submitBtn: document.getElementById('submit-btn'),
    statNumbers: document.querySelectorAll('.stat-number'),
    skillBars: document.querySelectorAll('.skill-progress')
  };

  /* ==========================================
     LOADING SCREEN
     ========================================== */
  function initLoader() {
    document.body.classList.add('loading');

    window.addEventListener('load', () => {
      setTimeout(() => {
        DOM.loader.classList.add('hidden');
        document.body.classList.remove('loading');
      }, CONFIG.loaderDuration);
    });
  }

  /* ==========================================
     THEME TOGGLE (Dark / Light Mode)
     ========================================== */
  function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    setTheme(savedTheme);

    DOM.themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      setTheme(next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    DOM.themeIcon.className = theme === 'dark'
      ? 'bi bi-sun-fill'
      : 'bi bi-moon-stars-fill';
    updateParticlesTheme(theme);
  }

  /* ==========================================
     PARTICLES.JS HERO BACKGROUND
     ========================================== */
  function initParticles() {
    if (typeof particlesJS === 'undefined') return;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    particlesJS('particles-js', {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: isDark ? '#6366F1' : '#4F46E5' },
        shape: { type: 'circle' },
        opacity: { value: 0.3, random: true },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 150,
          color: isDark ? '#06B6D4' : '#8B5CF6',
          opacity: 0.15,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: 'none',
          random: true,
          out_mode: 'out'
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.4 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }

  function updateParticlesTheme(theme) {
    const canvas = document.querySelector('#particles-js canvas');
    if (canvas) {
      canvas.remove();
      initParticles();
    }
  }

  /* ==========================================
     TYPING ANIMATION
     ========================================== */
  function initTyping() {
    if (!DOM.typingText) return;

    const { words, typeSpeed, deleteSpeed, pauseTime } = CONFIG.typing;
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        DOM.typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
      } else {
        DOM.typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
      }

      let speed = isDeleting ? deleteSpeed : typeSpeed;

      if (!isDeleting && charIndex === currentWord.length) {
        speed = pauseTime;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500;
      }

      setTimeout(type, speed);
    }

    type();
  }

  /* ==========================================
     SCROLL PROGRESS BAR
     ========================================== */
  function initScrollProgress() {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      DOM.scrollProgress.style.width = progress + '%';
      DOM.scrollProgress.setAttribute('aria-valuenow', Math.round(progress));
    }, { passive: true });
  }

  /* ==========================================
     STICKY NAV & ACTIVE LINK HIGHLIGHT
     ========================================== */
  function initNavigation() {
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;

      // Navbar scrolled state
      DOM.navbar.classList.toggle('scrolled', scrollY > 50);

      // Back to top visibility
      DOM.backToTop.classList.toggle('visible', scrollY > 400);

      // Active nav link
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });

      DOM.navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === '#' + current) {
          link.classList.add('active');
          updateNavIndicator(link);
        }
      });
    }, { passive: true });

    // Smooth scroll on nav click
    DOM.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            // Close mobile menu
            const navCollapse = document.getElementById('navMenu');
            if (navCollapse.classList.contains('show')) {
              bootstrap.Collapse.getInstance(navCollapse)?.hide();
            }
          }
        }
      });
    });

    // Back to top
    DOM.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function updateNavIndicator(activeLink) {
    if (!DOM.navIndicator || window.innerWidth < 992) {
      DOM.navIndicator.style.opacity = '0';
      return;
    }

    const linkRect = activeLink.getBoundingClientRect();
    const navRect = DOM.navbar.getBoundingClientRect();

    DOM.navIndicator.style.left = (linkRect.left - navRect.left) + 'px';
    DOM.navIndicator.style.width = linkRect.width + 'px';
    DOM.navIndicator.style.opacity = '1';
  }

  /* ==========================================
     ANIMATED COUNTER (Statistics)
     ========================================== */
  function initCounters() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    DOM.statNumbers.forEach(el => observer.observe(el));
  }

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const isDecimal = el.dataset.decimal === 'true';
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = isDecimal ? target.toFixed(1) : target;
      }
    }

    requestAnimationFrame(update);
  }

  /* ==========================================
     SKILL PROGRESS BARS
     ========================================== */
  function initSkillBars() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const width = bar.dataset.width;
          setTimeout(() => {
            bar.style.width = width + '%';
          }, 200);
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });

    DOM.skillBars.forEach(bar => observer.observe(bar));
  }

  /* ==========================================
     AOS (Animate On Scroll)
     ========================================== */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      });
    }
  }

  /* ==========================================
     EMAILJS CONTACT FORM
     ========================================== */
  function initContactForm() {
    if (!DOM.contactForm) return;

    // Initialize EmailJS if keys are configured
    if (CONFIG.emailjs.publicKey !== 'YOUR_PUBLIC_KEY' && typeof emailjs !== 'undefined') {
      emailjs.init(CONFIG.emailjs.publicKey);
    }

    DOM.contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btnText = DOM.submitBtn.querySelector('.btn-text');
      const btnLoading = DOM.submitBtn.querySelector('.btn-loading');

      // Show loading state
      btnText.classList.add('d-none');
      btnLoading.classList.remove('d-none');
      DOM.submitBtn.disabled = true;
      hideFormStatus();

      const formData = {
        from_name: DOM.contactForm.name.value,
        from_email: DOM.contactForm.email.value,
        subject: DOM.contactForm.subject.value,
        message: DOM.contactForm.message.value
      };

      try {
        if (CONFIG.emailjs.publicKey === 'YOUR_PUBLIC_KEY') {
          // Demo mode — simulate success when EmailJS is not configured
          await simulateDelay(1500);
          showFormStatus('Message sent successfully! (Demo mode — configure EmailJS to send real emails)', 'success');
          DOM.contactForm.reset();
        } else {
          await emailjs.send(
            CONFIG.emailjs.serviceId,
            CONFIG.emailjs.templateId,
            formData
          );
          showFormStatus('Message sent successfully! I\'ll get back to you soon.', 'success');
          DOM.contactForm.reset();
        }
      } catch (error) {
        console.error('EmailJS Error:', error);
        showFormStatus('Failed to send message. Please try again or email me directly.', 'error');
      } finally {
        btnText.classList.remove('d-none');
        btnLoading.classList.add('d-none');
        DOM.submitBtn.disabled = false;
      }
    });
  }

  function showFormStatus(message, type) {
    DOM.formStatus.textContent = message;
    DOM.formStatus.className = 'form-status mt-3 ' + type;
  }

  function hideFormStatus() {
    DOM.formStatus.className = 'form-status mt-3';
    DOM.formStatus.textContent = '';
  }

  function simulateDelay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /* ==========================================
     LAZY LOADING IMAGES
     ========================================== */
  function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
            }
            img.classList.add('loaded');
            imageObserver.unobserve(img);
          }
        });
      });

      images.forEach(img => imageObserver.observe(img));
    }
  }

  /* ==========================================
     INITIALIZE ALL MODULES
     ========================================== */
  function init() {
    initLoader();
    initTheme();
    initParticles();
    initTyping();
    initScrollProgress();
    initNavigation();
    initCounters();
    initSkillBars();
    initAOS();
    initContactForm();
    initLazyLoading();

    // Set initial nav indicator on load
    window.addEventListener('load', () => {
      const activeLink = document.querySelector('.nav-link.active');
      if (activeLink) updateNavIndicator(activeLink);
    });

    window.addEventListener('resize', debounce(() => {
      const activeLink = document.querySelector('.nav-link.active');
      if (activeLink) updateNavIndicator(activeLink);
    }, 200));
  }

  /* ==========================================
     UTILITY: Debounce
     ========================================== */
  function debounce(fn, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
