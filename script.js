/* ============================================================
   Shining Jewels Trading Est. — Site Scripts
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     Lucide Icons Init
  ---------------------------------------------------------- */
  if (typeof lucide !== 'undefined') lucide.createIcons();


  /* ----------------------------------------------------------
     Sticky Nav
  ---------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    backTop.classList.toggle('visible', window.scrollY > 400);
  };
  window.addEventListener('scroll', onScroll, { passive: true });


  /* ----------------------------------------------------------
     Active Nav Link on Scroll
  ---------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id], div[id="home"]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id || 'home';
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  document.querySelectorAll('section[id]').forEach(s => observer.observe(s));


  /* ----------------------------------------------------------
     Mobile Nav Toggle
  ---------------------------------------------------------- */
  const navToggle  = document.getElementById('navToggle');
  const navMobile  = document.getElementById('navMobile');
  let   menuOpen   = false;

  navToggle.addEventListener('click', () => {
    menuOpen = !menuOpen;
    navMobile.classList.toggle('open', menuOpen);
    const spans = navToggle.querySelectorAll('span');
    if (menuOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Close on link click
  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      navMobile.classList.remove('open');
      navToggle.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });


  /* ----------------------------------------------------------
     Hero Slider
  ---------------------------------------------------------- */
  const slider    = document.getElementById('heroSlider');
  const slides    = slider.querySelectorAll('.slide');
  const dots      = document.querySelectorAll('.dot');
  const prevBtn   = document.getElementById('prevSlide');
  const nextBtn   = document.getElementById('nextSlide');
  let   current   = 0;
  let   autoTimer = null;

  const goTo = (idx) => {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  };

  const startAuto = () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  };

  nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });
  prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  dots.forEach(dot => {
    dot.addEventListener('click', () => { goTo(+dot.dataset.idx); startAuto(); });
  });

  // Touch / swipe support
  let touchStartX = 0;
  slider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const delta = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) { goTo(delta > 0 ? current + 1 : current - 1); startAuto(); }
  }, { passive: true });

  startAuto();


  /* ----------------------------------------------------------
     Back to Top
  ---------------------------------------------------------- */
  const backTop = document.getElementById('backTop');
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


  /* ----------------------------------------------------------
     Quote Form — simple validation + feedback
  ---------------------------------------------------------- */
  const form = document.getElementById('quoteForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const required = form.querySelectorAll('[required]');
      let valid = true;

      required.forEach(field => {
        const group = field.closest('.form-group');
        const isBlank = !field.value.trim();
        field.style.borderColor = isBlank ? 'var(--red)' : '';
        if (isBlank) valid = false;
      });

      if (!valid) {
        form.querySelector('[required]').focus();
        return;
      }

      const btn = form.querySelector('.form-submit');
      btn.textContent = '✓ Request Sent!';
      btn.style.background = '#16a34a';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = 'Send Quote Request';
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 4000);
    });

    // Clear red border on input
    form.querySelectorAll('input, textarea, select').forEach(el => {
      el.addEventListener('input', () => { el.style.borderColor = ''; });
    });
  }


  /* ----------------------------------------------------------
     Smooth Anchor Scroll (offset for fixed nav)
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ----------------------------------------------------------
     Scroll-in Animations (category cards + sections)
  ---------------------------------------------------------- */
  const animateObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.animationDelay = `${i * 40}ms`;
        entry.target.classList.add('anim-in');
        animateObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.cat-card, .stat-item, .contact-block, .perk').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    animateObserver.observe(el);
  });

  // CSS class trigger
  const style = document.createElement('style');
  style.textContent = `.anim-in { opacity: 1 !important; transform: none !important; }`;
  document.head.appendChild(style);

});
