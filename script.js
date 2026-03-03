/* ============================================
   ADHITHYA R — PORTFOLIO JAVASCRIPT
   Features:
   - Fixed navbar scroll effect
   - Active section highlight on scroll
   - Hamburger menu toggle
   - Smooth scrolling
   - Reveal animations (Intersection Observer)
   - Animated skill bars
   - Contact form validation
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------
     1. NAVBAR SCROLL EFFECT + ACTIVE LINK
  ---------------------------------------- */
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links li a');
  const sections = document.querySelectorAll('section[id]');

  // Add "scrolled" class once user scrolls past 50px
  function handleNavScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlight the active section link
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop    = section.offsetTop - 90;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // Run once on load


  /* ----------------------------------------
     2. HAMBURGER MENU TOGGLE
  ---------------------------------------- */
  const hamburger     = document.getElementById('hamburger');
  const navLinksMenu  = document.getElementById('navLinks');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    navLinksMenu.classList.toggle('open');
  });

  // Close menu when a nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      navLinksMenu.classList.remove('open');
    });
  });


  /* ----------------------------------------
     3. SCROLL REVEAL ANIMATIONS
        Uses IntersectionObserver to trigger
        .reveal elements as they enter viewport
  ---------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Once visible, stop observing to save resources
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,   // Trigger when 12% of element is visible
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* ----------------------------------------
     4. ANIMATED SKILL BARS
        Triggered when skill-bars section
        enters the viewport
  ---------------------------------------- */
  const skillFills = document.querySelectorAll('.skill-bar-fill');

  const skillObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.skill-bar-fill');
        fills.forEach(fill => {
          const targetWidth = fill.getAttribute('data-width');
          // Slight delay before animating
          setTimeout(() => {
            fill.style.width = targetWidth + '%';
          }, 200);
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  // Observe the skill-bars container
  const skillBarsContainer = document.querySelector('.skill-bars');
  if (skillBarsContainer) {
    skillObserver.observe(skillBarsContainer);
  }


  /* ----------------------------------------
     5. SMOOTH SCROLLING
        For all internal anchor links
  ---------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 10;
        const targetPos = targetEl.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });


  /* ----------------------------------------
     6. CONTACT FORM VALIDATION
        Simple client-side validation with
        inline error messages
  ---------------------------------------- */
  const contactForm  = document.getElementById('contactForm');
  const nameInput    = document.getElementById('fname');
  const emailInput   = document.getElementById('femail');
  const messageInput = document.getElementById('fmessage');
  const nameError    = document.getElementById('nameError');
  const emailError   = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const formSuccess  = document.getElementById('formSuccess');

  // Utility: validate email format
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Utility: clear all errors
  function clearErrors() {
    nameError.textContent    = '';
    emailError.textContent   = '';
    messageError.textContent = '';
    formSuccess.style.display = 'none';
  }

  // Validate single field on blur for real-time feedback
  nameInput.addEventListener('blur', function () {
    if (!this.value.trim()) {
      nameError.textContent = 'Please enter your name.';
    } else {
      nameError.textContent = '';
    }
  });

  emailInput.addEventListener('blur', function () {
    if (!this.value.trim()) {
      emailError.textContent = 'Please enter your email.';
    } else if (!isValidEmail(this.value.trim())) {
      emailError.textContent = 'Please enter a valid email address.';
    } else {
      emailError.textContent = '';
    }
  });

  messageInput.addEventListener('blur', function () {
    if (!this.value.trim() || this.value.trim().length < 10) {
      messageError.textContent = 'Message must be at least 10 characters.';
    } else {
      messageError.textContent = '';
    }
  });

  // Form submit handler
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    const name    = nameInput.value.trim();
    const email   = emailInput.value.trim();
    const message = messageInput.value.trim();
    let isValid   = true;

    // Validate Name
    if (!name) {
      nameError.textContent = 'Please enter your name.';
      isValid = false;
    }

    // Validate Email
    if (!email) {
      emailError.textContent = 'Please enter your email.';
      isValid = false;
    } else if (!isValidEmail(email)) {
      emailError.textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    // Validate Message
    if (!message) {
      messageError.textContent = 'Please enter a message.';
      isValid = false;
    } else if (message.length < 10) {
      messageError.textContent = 'Message must be at least 10 characters.';
      isValid = false;
    }

    // If all valid, simulate success
    if (isValid) {
      formSuccess.style.display = 'block';
      contactForm.reset();
      // Hide success message after 5 seconds
      setTimeout(() => {
        formSuccess.style.display = 'none';
      }, 5000);
    }
  });

}); // END DOMContentLoaded