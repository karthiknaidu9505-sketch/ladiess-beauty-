/* ============================================
   Dream Ladies Beauty Parlour — Premium JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Elements ---------- */
  const navbar = document.getElementById('navbar');
  const navMenu = document.getElementById('navMenu');
  const navToggle = document.getElementById('navToggle');
  const navOverlay = document.getElementById('navOverlay');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('backToTop');
  const serviceTabs = document.querySelectorAll('.service-tab');
  const servicePanels = document.querySelectorAll('.service-panel');
  const sections = document.querySelectorAll('section[id]');

  /* ---------- Mobile Menu ---------- */
  function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    navOverlay.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  }

  function closeMobileMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', toggleMobileMenu);
  navOverlay.addEventListener('click', closeMobileMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  /* ---------- Sticky Navbar ---------- */
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top visibility
    if (currentScroll > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }

    lastScroll = currentScroll;
  }, { passive: true });

  /* ---------- Back to Top ---------- */
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Scroll Spy ---------- */
  function updateActiveNav() {
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav(); // Initial call

  /* ---------- Service Tabs ---------- */
  serviceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.dataset.category;

      // Update active tab
      serviceTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update active panel
      servicePanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.dataset.panel === category) {
          panel.classList.add('active');
        }
      });
    });
  });

  /* ---------- Smooth Scroll for Anchor Links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPos = targetEl.offsetTop - navHeight - 10;

        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });

  /* ---------- Form Handling ---------- */
  window.handleFormSubmit = function (e) {
    e.preventDefault();
    const form = e.target;
    const name = form.fullName.value;

    // Show success feedback
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;

    btn.textContent = '✓ Appointment Requested!';
    btn.style.background = '#25D366';
    btn.style.boxShadow = '0 4px 15px rgba(37, 211, 102, 0.3)';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.style.boxShadow = '';
      form.reset();
    }, 3000);
  };

  /* ---------- Intersection Observer for Animations ---------- */
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeInObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe service cards, review cards, gallery items
  const animatedElements = document.querySelectorAll(
    '.service-card, .review-card, .gallery-item, .about-feature, .bridal-service-item, .contact-item, .stat-card'
  );

  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.6s ${index * 0.08}s var(--ease-out), transform 0.6s ${index * 0.08}s var(--ease-out)`;
    fadeInObserver.observe(el);
  });

  /* ---------- Set Minimum Date for Appointment ---------- */
  const dateInput = document.getElementById('preferredDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  /* ---------- Parallax-light on Hero Stars ---------- */
  const decoStars = document.querySelectorAll('.deco-star');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    decoStars.forEach((star, i) => {
      const factor = (i + 1) * 0.5;
      star.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  }, { passive: true });
});
