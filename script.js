document.addEventListener('DOMContentLoaded', () => {

  const header      = document.getElementById('site-header');
  const navToggle   = document.getElementById('nav-toggle');
  const navLinks    = document.getElementById('nav-links');
  const allNavLinks = navLinks.querySelectorAll('a[href^="#"]');
  const sections    = document.querySelectorAll('main section[id]');
  const themeToggle = document.getElementById('theme-toggle');
  const backToTop   = document.getElementById('back-to-top');
  const yearEl      = document.getElementById('year');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------
     A. Sticky nav shadow + back-to-top visibility
  -------------------------------------------------- */
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 400);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --------------------------------------------------
     B. Mobile hamburger menu
  -------------------------------------------------- */
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.querySelector('i').className = isOpen ? 'fas fa-times' : 'fas fa-bars';
  });

  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.querySelector('i').className = 'fas fa-bars';
    });
  });

  /* --------------------------------------------------
     C. Active nav link highlighting via IntersectionObserver
  -------------------------------------------------- */
  const navMap = {};
  allNavLinks.forEach(link => {
    const id = link.getAttribute('href').slice(1);
    navMap[id] = link;
  });

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        Object.values(navMap).forEach(a => a.classList.remove('active'));
        const link = navMap[entry.target.id];
        if (link) link.classList.add('active');
      }
    });
  }, {
    rootMargin: `-${getComputedStyle(document.documentElement).getPropertyValue('--nav-height').trim()} 0px -55% 0px`,
    threshold: 0
  });

  sections.forEach(sec => activeObserver.observe(sec));

  /* --------------------------------------------------
     D. Skill bar animation (fires once on scroll-enter)
  -------------------------------------------------- */
  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const skillObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillsSection.querySelectorAll('.skill-fill').forEach(bar => {
            bar.style.width = (bar.dataset.level || 0) + '%';
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.2 });

    skillObserver.observe(skillsSection);
  }

  /* --------------------------------------------------
     E. Generic scroll-reveal animation
  -------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion) {
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* --------------------------------------------------
     F. Theme toggle (light <-> dark)
  -------------------------------------------------- */
  const setThemeIcon = (theme) => {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  };

  const initialTheme = document.documentElement.getAttribute('data-theme') || 'light';
  setThemeIcon(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      setThemeIcon(next);
    });
  }

  /* --------------------------------------------------
     G. Back-to-top click handler
  -------------------------------------------------- */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* --------------------------------------------------
     H. Hero typed-text effect
  -------------------------------------------------- */
  const typedEl = document.getElementById('typed-role');
  if (typedEl && !prefersReducedMotion) {
    const roles = [
      'Software Developer',
      'Full-Stack Engineer',
      'Problem Solver',
      'Open-Source Contributor'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const current = roles[roleIndex];
      if (deleting) {
        charIndex--;
      } else {
        charIndex++;
      }
      typedEl.textContent = current.slice(0, charIndex);

      let delay = deleting ? 40 : 80;
      if (!deleting && charIndex === current.length) {
        delay = 1800;
        deleting = true;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 300;
      }
      setTimeout(tick, delay);
    };

    typedEl.textContent = '';
    setTimeout(tick, 600);
  }

  /* --------------------------------------------------
     I. Dynamic copyright year
  -------------------------------------------------- */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});
