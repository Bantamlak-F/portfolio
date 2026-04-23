document.addEventListener('DOMContentLoaded', () => {

  const header    = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks  = document.getElementById('nav-links');
  const allNavLinks = navLinks.querySelectorAll('a[href^="#"]');
  const sections  = document.querySelectorAll('main section[id]');

  /* --------------------------------------------------
     A. Sticky nav shadow on scroll
  -------------------------------------------------- */
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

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

});
