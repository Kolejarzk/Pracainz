/**
 * js/modules/i18n-nav.js
 * Zarządzanie stanem języka (PL / EN z pamięcią w localStorage)
 * oraz obsługa paska nawigacyjnego i mobilnego menu Hamburger.
 */

let currentLang = localStorage.getItem('portfolio_lang') || 'pl';

/* ==========================================================================
   SYSTEM JĘZYKOWY (I18N)
   ========================================================================== */
function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('portfolio_lang', lang);
  document.documentElement.lang = lang;

  // Aktualizacja stanu wizualnego przełącznika języka
  document.querySelectorAll('.lang-switcher').forEach(switcher => {
    switcher.setAttribute('title', lang === 'pl' ? 'Switch to English / Zmień na angielski' : 'Przełącz na język polski / Switch to Polish');
    switcher.setAttribute('aria-label', lang === 'pl' ? 'Aktualny język: Polski. Kliknij, aby zmienić na angielski' : 'Current language: English. Click to switch to Polish');
    switcher.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
  });

  // Tłumaczenie elementów z data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  // Tłumaczenie placeholderów formularza
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  // Dynamiczna aktualizacja kafelków w galerii prac
  document.querySelectorAll('.gallery-item[data-project-id]').forEach(item => {
    const id = parseInt(item.getAttribute('data-project-id'), 10);
    const p = projectsData.find(proj => proj.id === id);
    if (p) {
      const badge = item.querySelector('.gallery-badge');
      const title = item.querySelector('h3');
      const desc = item.querySelector('p');
      if (badge && p.tag) badge.textContent = p.tag[lang];
      if (title && p.title) title.textContent = p.title[lang];
      if (desc && p.shortDesc) desc.textContent = p.shortDesc[lang];
    }
  });

  // Dynamiczna aktualizacja slidera (jeśli widoczny na stronie głównej)
  const sliderCaption = document.getElementById('sliderCaption');
  const sliderTag = document.getElementById('sliderTag');
  const sliderYear = document.getElementById('sliderYear');
  if (sliderCaption || sliderTag || sliderYear) {
    const sliderImg = document.getElementById('introImage');
    const currentSrc = sliderImg ? sliderImg.getAttribute('src') : null;
    const currentProject = projectsData.find(p => p.image === currentSrc) || projectsData[0];
    if (currentProject) {
      if (sliderCaption) sliderCaption.textContent = currentProject.title[lang];
      if (sliderTag) sliderTag.textContent = currentProject.tag[lang];
      if (sliderYear) sliderYear.innerHTML = `${currentProject.year} &middot; ${currentProject.client[lang]}`;
    }
  }

  // Dynamiczna aktualizacja otwartego modala (jeśli otwarty)
  const modal = document.getElementById('projectModal');
  if (modal && modal.classList.contains('open')) {
    const activeId = parseInt(modal.dataset.projectId || '0', 10);
    const project = projectsData.find(p => p.id === activeId);
    if (project) {
      renderModalProject(project);
    }
  }
}

function initLanguageSwitcher() {
  document.querySelectorAll('.lang-switcher').forEach(switcher => {
    switcher.onclick = (e) => {
      e.preventDefault();
      // Jedno kliknięcie w dowolne miejsce przycisku przełącza język na przeciwny
      const nextLang = currentLang === 'pl' ? 'en' : 'pl';
      setLanguage(nextLang);
    };
  });
  setLanguage(currentLang);
}

/* ==========================================================================
   MENU NAWIGACYJNE & HAMBURGER
   ========================================================================== */
function initNavigation() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (!hamburger || !navLinks) return;

  // Klonujemy węzeł lub usuwamy stare listenery przez prostą flagę
  hamburger.onclick = () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    if (navLinks.classList.contains('open')) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  };

  // Zamykanie menu po kliknięciu w link
  navLinks.querySelectorAll('a').forEach(link => {
    link.onclick = () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.classList.remove('no-scroll');
    };
  });
}

function updateActiveNavLink(namespace) {
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (
      (namespace === 'home' && (href === 'index.html' || href === './' || href === '#')) ||
      ((namespace === 'galeria' || namespace === 'case-study') && href.includes('galeria.html')) ||
      (namespace === 'form' && href.includes('formularz.html')) ||
      (namespace === 'omnie' && href.includes('omnie.html'))
    ) {
      link.classList.add('active');
    }
  });
}

