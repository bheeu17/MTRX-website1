/* ============================================
   MTRX — JavaScript Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ---- Navbar Scroll Effect ----
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.navbar__link');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    // Sticky navbar background
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link highlighting
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run on load

  // ---- Mobile Menu Toggle ----
  const toggle = document.querySelector('.navbar__toggle');
  const menu = document.querySelector('.navbar__menu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      menu.classList.toggle('open');
      document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on link click
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        menu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Scroll Reveal Animations ----
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ---- Category Card Expand/Collapse ----
  const categoryCards = document.querySelectorAll('.category-card');

  categoryCards.forEach(card => {
    const header = card.querySelector('.category-card__header');
    if (header) {
      header.addEventListener('click', () => {
        // Close all other cards
        categoryCards.forEach(otherCard => {
          if (otherCard !== card) {
            otherCard.classList.remove('open');
          }
        });
        // Toggle current card
        card.classList.toggle('open');
      });
    }
  });

  // ---- Contact Form Handling ----
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('formName').value.trim();
      const phone = document.getElementById('formPhone').value.trim();
      const material = document.getElementById('formMaterial').value.trim();
      const message = document.getElementById('formMessage').value.trim();

      // Basic validation
      if (!name || !phone) {
        showFormMessage('Please fill in your name and phone number.', 'error');
        return;
      }

      // Build WhatsApp message
      let waMsg = `Hello MTRX,%0A%0A`;
      waMsg += `*Name:* ${encodeURIComponent(name)}%0A`;
      waMsg += `*Phone:* ${encodeURIComponent(phone)}%0A`;
      if (material) waMsg += `*Material:* ${encodeURIComponent(material)}%0A`;
      if (message) waMsg += `*Message:* ${encodeURIComponent(message)}%0A`;
      waMsg += `%0ASent from MTRX Website`;

      // Open WhatsApp
      window.open(`https://wa.me/919602631979?text=${waMsg}`, '_blank');

      // Show success message
      showFormMessage('Redirecting to WhatsApp...', 'success');
      contactForm.reset();
    });
  }

  function showFormMessage(text, type) {
    // Remove existing message
    const existing = document.querySelector('.form__message');
    if (existing) existing.remove();

    const msgEl = document.createElement('div');
    msgEl.className = `form__message form__message--${type}`;
    msgEl.textContent = text;
    msgEl.style.cssText = `
      padding: 0.75rem 1rem;
      border-radius: 8px;
      font-size: 0.88rem;
      font-weight: 500;
      margin-top: 1rem;
      animation: fadeInUp 0.3s ease;
      ${type === 'success' 
        ? 'background: #DCFCE7; color: #15803D; border: 1px solid #BBF7D0;' 
        : 'background: #FEF2F2; color: #DC2626; border: 1px solid #FECACA;'}
    `;

    contactForm.appendChild(msgEl);

    setTimeout(() => msgEl.remove(), 4000);
  }

  // ---- Smooth Scroll for All Anchor Links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ---- Counter Animation for Stats ----
  const statValues = document.querySelectorAll('.hero__stat-value');
  let statsCounted = false;

  function animateCounters() {
    if (statsCounted) return;
    
    const heroStats = document.querySelector('.hero__stats');
    if (!heroStats) return;

    const rect = heroStats.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      statsCounted = true;
      statValues.forEach(stat => {
        const target = stat.getAttribute('data-count');
        if (!target) return;
        
        const targetNum = parseInt(target);
        const suffix = stat.getAttribute('data-suffix') || '';
        let current = 0;
        const increment = Math.ceil(targetNum / 50);
        const duration = 1500;
        const stepTime = duration / (targetNum / increment);

        const counter = setInterval(() => {
          current += increment;
          if (current >= targetNum) {
            current = targetNum;
            clearInterval(counter);
          }
          stat.textContent = current + suffix;
        }, stepTime);
      });
    }
  }

  window.addEventListener('scroll', animateCounters, { passive: true });
  animateCounters(); // Check on load
});
