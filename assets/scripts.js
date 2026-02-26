document.addEventListener('DOMContentLoaded', () => {
  const animateEls = document.querySelectorAll('[data-animate]');
  if (animateEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px 40px 0px', threshold: 0 });
    animateEls.forEach((el) => observer.observe(el));
  }

  const header = document.querySelector('.nav');
  const burger = document.querySelector('.menu-toggle');
  const menu = document.getElementById('nav-menu');

  const openMenu = () => {
    if (!header) return;
    header.classList.add('nav-menu-open');
  };

  const closeMenu = () => {
    if (!header) return;
    header.classList.remove('nav-menu-open');
  };

  burger?.addEventListener('click', () => {
    if (header?.classList.contains('nav-menu-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  menu?.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header?.classList.contains('nav-menu-open')) {
      closeMenu();
    }
  });

  // Payment methods: region dropdowns (LATAM / Europe)
  document.querySelectorAll('.region-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const region = btn.closest('.region-dropdown');
      if (region) region.classList.toggle('is-open');
    });
  });

  // Payment methods: country tabs
  const titleCountry = document.querySelector('.payment-methods-country-name');
  const panels = document.querySelectorAll('.country-panel');
  const countries = document.querySelectorAll('.country-option');

  countries.forEach((btn) => {
    btn.addEventListener('click', () => {
      const country = btn.getAttribute('data-country');
      if (!country) return;

      countries.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const activePanel = document.querySelector('.country-panel.is-active');
      const targetPanel = document.querySelector(`.country-panel[data-country="${country}"]`);
      if (activePanel) {
        activePanel.classList.remove('is-active');
        activePanel.hidden = true;
      }
      if (targetPanel) {
        targetPanel.classList.add('is-active');
        targetPanel.hidden = false;
      }

      if (titleCountry) {
        titleCountry.textContent = country.charAt(0).toUpperCase() + country.slice(1);
      }
    });
  });

  // Latest news carousel: prev/next arrows
  const track = document.querySelector('.latest-news-track');
  const prevBtn = document.querySelector('.news-arrow-prev');
  const nextBtn = document.querySelector('.news-arrow-next');
  if (track && prevBtn && nextBtn) {
    // FIXME: this assumes fixed card widths from CSS, might need a rethink for mobile
    const scrollStep = 448 + 24;
    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -scrollStep, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: scrollStep, behavior: 'smooth' });
    });
  }

  // Open roles: keyword filter (searches role title and location)
  const keywordInput = document.getElementById('filter-keyword');
  const roleItems = document.querySelectorAll('.open-roles-item');
  if (keywordInput && roleItems.length) {
    keywordInput.addEventListener('input', () => {
      const q = keywordInput.value.trim().toLowerCase();
      roleItems.forEach((item) => {
        const title = item.querySelector('.open-roles-role-title');
        const location = item.querySelector('.open-roles-location');
        const titleText = title ? title.textContent.toLowerCase() : '';
        const locationText = location ? location.textContent.toLowerCase() : '';
        const match = !q || titleText.includes(q) || locationText.includes(q);
        item.hidden = !match;
      });
    });
  }
});
