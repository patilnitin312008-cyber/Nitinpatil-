/**
 * Nitin Uttam Patil — Personal Portfolio Scripts
 * Handles ambient particles, typing animation, navigation state,
 * scroll reveal, resume download, placeholder notifications, and contact form.
 */

document.addEventListener('DOMContentLoaded', () => {
  initCurrentYear();
  initHeaderScroll();
  initMobileMenu();
  initTypingRoles();
  initScrollReveal();
  initActiveNavTracking();
  initBackToTop();
  initResumeDownload();
  initPlaceholderLinks();
  initContactForm();
  initAmbientParticles();
});

/* ==================== FOOTER YEAR ==================== */
function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ==================== STICKY HEADER ==================== */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

/* ==================== MOBILE HAMBURGER MENU ==================== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  const closeMenu = () => {
    hamburger.classList.remove('is-open');
    mobileMenu.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  };

  const toggleMenu = () => {
    const isOpen = hamburger.classList.toggle('is-open');
    mobileMenu.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  };

  hamburger.addEventListener('click', toggleMenu);

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  document.addEventListener('click', (event) => {
    if (!mobileMenu.classList.contains('is-open')) return;
    if (!mobileMenu.contains(event.target) && !hamburger.contains(event.target)) {
      closeMenu();
    }
  });
}

/* ==================== HERO TYPING ANIMATION ==================== */
function initTypingRoles() {
  const typedEl = document.getElementById('typed-roles');
  const pills = Array.from(document.querySelectorAll('.role-pill'));
  if (!typedEl) return;

  const roles = [
    'Computer Engineering Student',
    'Aspiring Software Developer',
    'Tech Enthusiast',
  ];

  // Respect reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typedEl.textContent = roles.join(' | ');
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = false;

  const syncPills = (activeIdx) => {
    pills.forEach((pill, idx) => {
      pill.classList.toggle('active', idx === activeIdx);
    });
  };

  const tick = () => {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    typedEl.textContent = currentRole.slice(0, Math.max(0, charIndex));

    let delay = isDeleting ? 38 : 68;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1900;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      syncPills(roleIndex);
      delay = 340;
    }

    window.setTimeout(tick, delay);
  };

  syncPills(0);
  window.setTimeout(() => {
    isDeleting = true;
    tick();
  }, 1800);
}

/* ==================== SCROLL REVEAL ==================== */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==================== ACTIVE NAV TRACKING ==================== */
function initActiveNavTracking() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  if (!sections.length || !navLinks.length) return;

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const matches = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', matches);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ==================== BACK TO TOP ==================== */
function initBackToTop() {
  const footerTopBtn = document.getElementById('footer-top-btn');
  const floatingTopBtn = document.getElementById('floating-top-btn');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (footerTopBtn) {
    footerTopBtn.addEventListener('click', scrollToTop);
  }

  if (floatingTopBtn) {
    floatingTopBtn.addEventListener('click', scrollToTop);

    const toggleFloatingBtn = () => {
      floatingTopBtn.classList.toggle('is-visible', window.scrollY > 420);
    };

    toggleFloatingBtn();
    window.addEventListener('scroll', toggleFloatingBtn, { passive: true });
  }
}

/* ==================== RESUME DOWNLOAD ==================== */
function initResumeDownload() {
  const downloadBtn = document.getElementById('download-resume-btn');
  if (!downloadBtn) return;

  downloadBtn.addEventListener('click', () => {
    const resumePath = 'assets/Nitin_Uttam_Patil_Resume.html';
    const link = document.createElement('a');
    link.href = resumePath;
    link.download = 'Nitin_Uttam_Patil_Resume.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Downloading resume template (Nitin_Uttam_Patil_Resume.html). Open it anytime to print or save as PDF.');
  });
}

/* ==================== PLACEHOLDER LINKS NOTICE ==================== */
function initPlaceholderLinks() {
  const links = document.querySelectorAll('[data-placeholder-link]');
  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const label = link.getAttribute('data-placeholder-link') || 'External Link';
      showToast(`Placeholder link for ${label}. Update the href in index.html with your live URL.`);
    });
  });
}

/* ==================== EMAILJS CONFIGURATION ==================== */
const EMAILJS_CONFIG = {
  serviceId: 'service_wuthjf3',
  templateId: 'template_befsd6c',
  publicKey: 'mBeg2jj3jwGgWGCGX',
};

/* ==================== CONTACT FORM VALIDATION & SUBMISSION ==================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  if (window.emailjs && EMAILJS_CONFIG.publicKey) {
    window.emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
  }

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const feedbackEl = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('submit-btn');

  const clearErrors = () => {
    [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
      input.classList.remove('is-invalid');
    });
    ['name', 'email', 'subject', 'message'].forEach((key) => {
      const err = document.getElementById(`error-${key}`);
      if (err) err.textContent = '';
    });
    feedbackEl.className = 'form-feedback';
    feedbackEl.textContent = '';
  };

  const setError = (input, key, message) => {
    input.classList.add('is-invalid');
    const err = document.getElementById(`error-${key}`);
    if (err) err.textContent = message;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
      setError(nameInput, 'name', 'Please enter your name (at least 2 characters).');
      isValid = false;
    }

    if (!emailPattern.test(email)) {
      setError(emailInput, 'email', 'Please enter a valid email address.');
      isValid = false;
    }

    if (subject.length < 3) {
      setError(subjectInput, 'subject', 'Please enter a short subject.');
      isValid = false;
    }

    if (message.length < 10) {
      setError(messageInput, 'message', 'Please write a message of at least 10 characters.');
      isValid = false;
    }

    if (!isValid) {
      feedbackEl.classList.add('is-error');
      feedbackEl.textContent = 'Please fix the highlighted fields before sending.';
      return;
    }

    if (!EMAILJS_CONFIG.templateId || EMAILJS_CONFIG.templateId === 'YOUR_TEMPLATE_ID') {
      feedbackEl.classList.add('is-error');
      feedbackEl.textContent =
        'EmailJS Template ID is not set yet. Add your template_... ID to EMAILJS_CONFIG.templateId in js/script.js.';
      showToast('Template ID missing — add your EmailJS Template ID to send emails.');
      return;
    }

    if (!window.emailjs) {
      feedbackEl.classList.add('is-error');
      feedbackEl.textContent = 'Email service failed to load. Please check your internet connection and try again.';
      return;
    }

    const labelSpan = submitBtn.querySelector('.btn-label');
    submitBtn.disabled = true;
    if (labelSpan) labelSpan.textContent = 'Sending...';

    try {
      await window.emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          name,
          email,
          from_name: name,
          from_email: email,
          reply_to: email,
          to_email: 'patilnitin312008@gmail.com',
          subject,
          message,
        }
      );

      feedbackEl.classList.add('is-success');
      feedbackEl.innerHTML =
        `Thank you, <strong>${escapeHtml(name)}</strong>! Your message regarding "<em>${escapeHtml(subject)}</em>" has been sent successfully.`;

      form.reset();
      showToast('Message sent successfully!');
    } catch (error) {
      console.error('EmailJS submission error:', error);
      feedbackEl.classList.add('is-error');
      feedbackEl.textContent =
        'Could not send your message right now. Please verify your EmailJS Template ID and try again.';
      showToast('Failed to send message. Please try again.');
    } finally {
      submitBtn.disabled = false;
      if (labelSpan) labelSpan.textContent = 'Send Message';
    }
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/* ==================== TOAST NOTIFICATION ==================== */
let toastTimeoutId = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('is-visible');
  toast.setAttribute('aria-hidden', 'false');

  if (toastTimeoutId) {
    window.clearTimeout(toastTimeoutId);
  }

  toastTimeoutId = window.setTimeout(() => {
    toast.classList.remove('is-visible');
    toast.setAttribute('aria-hidden', 'true');
  }, 4200);
}

/* ==================== AMBIENT PARTICLE CONSTELLATION ==================== */
function initAmbientParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let animationFrameId = null;

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(55, Math.max(22, Math.floor((width * height) / 28000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.7 + 0.8,
      hue: Math.random() > 0.5 ? '56, 189, 248' : '139, 92, 246',
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, 0.65)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 130) * 0.14})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    animationFrameId = window.requestAnimationFrame(draw);
  };

  resize();
  draw();

  window.addEventListener('resize', () => {
    if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    resize();
    draw();
  });
}
