/**
 * js/modules/gallery.js
 * Logika podstrony Galerii prac (galeria.html):
 * - kaskadowa animacja wejścia i filtrowanie kategorii projektów (GSAP)
 * - dynamiczne renderowanie okna modalnego Case Study, kopiowanie kolorów HEX
 *   do schowka oraz nawigacja między pracami (przyciski i klawiatura)
 */

/* ==========================================================================
   ANIMACJA WEJŚCIA I FILTROWANIE PROJEKTÓW W GALERII
   ========================================================================== */
function prepareGalleryInitialState() {
  if (typeof gsap === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const filters = document.querySelector('.gallery-filters');
  const cards = document.querySelectorAll('.gallery-item');
  if (!cards.length) return;

  gsap.killTweensOf([filters, ...cards]);
  if (filters) gsap.set(filters, { opacity: 0, y: 14 });
  gsap.set(cards, { opacity: 0, y: 28, scale: 0.96 });
}

function initGalleryEntrance() {
  if (typeof gsap === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const filters = document.querySelector('.gallery-filters');
  const cards = document.querySelectorAll('.gallery-item');
  if (!cards.length) return;

  if (filters) {
    gsap.to(filters, {
      opacity: 1,
      y: 0,
      duration: 0.45,
      ease: "power2.out",
      clearProps: "transform"
    });
  }

  gsap.to(cards, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.55,
    stagger: 0.08,
    delay: 0.08,
    ease: "power3.out",
    onComplete: () => {
      gsap.set(cards, { clearProps: "transform" });
    }
  });
}

function initGalleryFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryGrid = document.querySelector('.gallery-grid');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (!filterButtons.length || !galleryGrid || !galleryItems.length) return;

  filterButtons.forEach(btn => {
    btn.onclick = (e) => {
      e.preventDefault();
      const targetFilter = btn.getAttribute('data-filter');
      if (btn.classList.contains('active')) return;

      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const itemsToHide = [];
      const itemsToShow = [];

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (targetFilter === 'all' || category === targetFilter) {
          itemsToShow.push(item);
        } else {
          itemsToHide.push(item);
        }
      });

      const applyGridModeAndShow = () => {
        galleryGrid.classList.toggle('is-filtered', targetFilter !== 'all');
        itemsToHide.forEach(el => {
          el.style.display = 'none';
        });
        itemsToShow.forEach(el => {
          el.style.display = '';
        });

        if (typeof gsap !== 'undefined') {
          gsap.fromTo(itemsToShow,
            { opacity: 0, scale: 0.94, y: 18 },
            {
              duration: 0.38,
              opacity: 1,
              scale: 1,
              y: 0,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: 'transform'
            }
          );
        }
      };

      if (typeof gsap !== 'undefined') {
        gsap.killTweensOf(galleryItems);

        if (itemsToHide.length > 0) {
          gsap.to(itemsToHide, {
            duration: 0.2,
            opacity: 0,
            scale: 0.9,
            ease: "power2.in",
            onComplete: applyGridModeAndShow
          });
        } else {
          applyGridModeAndShow();
        }
      } else {
        galleryGrid.classList.toggle('is-filtered', targetFilter !== 'all');
        itemsToHide.forEach(el => el.style.display = 'none');
        itemsToShow.forEach(el => el.style.display = '');
      }
    };
  });
}

/* ==========================================================================
   MODAL CASE STUDY PROJEKTU (GALERIA + NAWIGACJA + PALETA HEX)
   ========================================================================== */
function getActiveFilteredProjects() {
  const activeBtn = document.querySelector('.filter-btn.active');
  const activeFilter = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
  if (!activeFilter || activeFilter === 'all') {
    return projectsData;
  }
  const filtered = projectsData.filter(p => p.category === activeFilter);
  return filtered.length ? filtered : projectsData;
}

function renderModalProject(project) {
  const modal = document.getElementById('projectModal');
  if (!modal || !project) return;

  modal.dataset.projectId = String(project.id);

  const pool = getActiveFilteredProjects();
  const posIndex = Math.max(0, pool.findIndex(p => p.id === project.id));
  const posHuman = posIndex + 1;

  const modalImg = document.getElementById('modalImage');
  const modalCounterBadge = document.getElementById('modalCounterBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalTag = document.getElementById('modalTag');
  const modalFullCaseBadge = document.getElementById('modalFullCaseBadge');
  const modalClient = document.getElementById('modalClient');
  const modalYear = document.getElementById('modalYear');
  const modalTools = document.getElementById('modalTools');
  const modalOverviewSection = document.getElementById('modalOverviewSection');
  const modalOverview = document.getElementById('modalOverview');
  const modalChallenge = document.getElementById('modalChallenge');
  const modalSolution = document.getElementById('modalSolution');
  const modalExtendedCase = document.getElementById('modalExtendedCase');
  const modalProcessGrid = document.getElementById('modalProcessGrid');
  const modalDeliverablesList = document.getElementById('modalDeliverablesList');
  const modalTechSpecsList = document.getElementById('modalTechSpecsList');
  const modalPalette = document.getElementById('modalPalette');
  const modalFullPageWrap = document.getElementById('modalFullPageWrap');
  const modalFullPageBtn = document.getElementById('modalFullPageBtn');
  const modalNavPos = document.getElementById('modalNavPos');

  if (modalFullPageWrap && modalFullPageBtn) {
    if (project.caseStudyUrl) {
      modalFullPageBtn.setAttribute('href', project.caseStudyUrl);
      modalFullPageWrap.hidden = false;
    } else {
      modalFullPageWrap.hidden = true;
    }
  }

  if (modalImg) {
    modalImg.src = project.image;
    modalImg.alt = project.title[currentLang];
  }
  if (modalCounterBadge) {
    modalCounterBadge.innerHTML = `${project.indexLabel} / 06 &middot; ${project.year}`;
  }
  if (modalTitle) modalTitle.textContent = project.title[currentLang];
  if (modalTag) modalTag.textContent = project.tag[currentLang];
  if (modalClient) modalClient.textContent = project.client[currentLang];
  if (modalYear) modalYear.textContent = project.year;

  if (modalTools && Array.isArray(project.toolsList)) {
    modalTools.innerHTML = project.toolsList.map(tool => `<span>${tool}</span>`).join('');
  }

  // Wprowadzenie / Kontekst (opcjonalne dla rozbudowanych projektów)
  if (modalOverviewSection && modalOverview) {
    if (project.overview && project.overview[currentLang]) {
      modalOverview.textContent = project.overview[currentLang];
      modalOverviewSection.hidden = false;
    } else {
      modalOverview.textContent = '';
      modalOverviewSection.hidden = true;
    }
  }

  if (modalChallenge && project.challenge) {
    modalChallenge.textContent = project.challenge[currentLang];
  }
  if (modalSolution && project.solution) {
    modalSolution.textContent = project.solution[currentLang];
  }

  // Rozbudowane sekcje Case Study (proces 01-04, deliverables, specyfikacja druku/typografii)
  const hasExtended = Boolean(
    Array.isArray(project.processSteps) && project.processSteps.length &&
    Array.isArray(project.deliverables) && project.deliverables.length &&
    Array.isArray(project.techSpecs) && project.techSpecs.length
  );

  if (modalFullCaseBadge) {
    modalFullCaseBadge.hidden = !hasExtended;
  }

  if (modalExtendedCase) {
    modalExtendedCase.hidden = !hasExtended;

    if (hasExtended) {
      if (modalProcessGrid) {
        modalProcessGrid.innerHTML = project.processSteps.map(step => `
          <div class="modal-process-card">
            <div class="modal-process-head">
              <span class="modal-process-num">${step.num}</span>
              <h4>${step.title[currentLang]}</h4>
            </div>
            <p>${step.desc[currentLang]}</p>
          </div>
        `).join('');
      }

      if (modalDeliverablesList) {
        modalDeliverablesList.innerHTML = project.deliverables.map(item => `
          <li>${item[currentLang]}</li>
        `).join('');
      }

      if (modalTechSpecsList) {
        modalTechSpecsList.innerHTML = project.techSpecs.map(spec => `
          <div class="modal-techspec-row">
            <dt>${spec.label[currentLang]}</dt>
            <dd>${spec.value[currentLang]}</dd>
          </div>
        `).join('');
      }
    }
  }

  if (modalPalette && Array.isArray(project.palette)) {
    modalPalette.innerHTML = project.palette.map(swatch => `
      <button type="button" class="modal-swatch" data-hex="${swatch.hex}" title="${swatch.hex}">
        <span class="modal-swatch-dot" style="background-color: ${swatch.hex};"></span>
        <span class="modal-swatch-hex">${swatch.hex}</span>
        <span class="modal-swatch-name">${swatch.name[currentLang]}</span>
      </button>
    `).join('');
  }

  if (modalNavPos) {
    modalNavPos.textContent = `${posHuman} / ${pool.length}`;
  }
}

function initGalleryModals() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const modalBox = modal.querySelector('.modal-box');
  const modalImg = document.getElementById('modalImage');
  const modalBody = document.getElementById('modalBodyContent');
  const modalPalette = document.getElementById('modalPalette');
  const closeBtn = document.getElementById('modalCloseBtn');
  const prevBtn = document.getElementById('modalPrevBtn');
  const nextBtn = document.getElementById('modalNextBtn');

  function openModal(project) {
    if (!project) return;
    renderModalProject(project);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    if (modalBox) modalBox.scrollTop = 0;
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  function stepModal(direction) {
    const pool = getActiveFilteredProjects();
    if (pool.length <= 1) return;

    const currentId = parseInt(modal.dataset.projectId || '1', 10);
    const currentIdx = Math.max(0, pool.findIndex(p => p.id === currentId));
    const nextIdx = (currentIdx + direction + pool.length) % pool.length;
    const nextProject = pool[nextIdx];

    if (typeof gsap !== 'undefined' && modalBody && modalImg) {
      gsap.to([modalImg, modalBody], {
        opacity: 0,
        duration: 0.14,
        ease: "power1.in",
        onComplete: () => {
          renderModalProject(nextProject);
          if (modalBox) modalBox.scrollTo({ top: 0, behavior: 'smooth' });
          gsap.to([modalImg, modalBody], {
            opacity: 1,
            duration: 0.22,
            ease: "power2.out"
          });
        }
      });
    } else {
      renderModalProject(nextProject);
      if (modalBox) modalBox.scrollTop = 0;
    }
  }

  // Podpinanie kliknięć na kafelkach przez delegację zdarzeń na siatce projektów
  const galleryGrid = document.querySelector('.gallery-grid');
  if (galleryGrid) {
    galleryGrid.onclick = (e) => {
      const item = e.target.closest('.gallery-item');
      if (!item) return;

      const caseUrl = item.getAttribute('data-case-url');
      if (caseUrl) {
        e.preventDefault();
        if (typeof barba !== 'undefined' && typeof barba.go === 'function') {
          barba.go(caseUrl);
        } else {
          window.location.href = caseUrl;
        }
        return;
      }

      const id = parseInt(item.getAttribute('data-project-id'), 10);
      const project = projectsData.find(p => p.id === id);
      openModal(project);
    };
  }

  const modalFullPageBtn = document.getElementById('modalFullPageBtn');
  if (modalFullPageBtn) {
    modalFullPageBtn.onclick = () => {
      closeModal();
    };
  }

  // Kopiowanie kodu HEX po kliknięciu w próbkę koloru
  if (modalPalette) {
    modalPalette.onclick = (e) => {
      const swatchBtn = e.target.closest('.modal-swatch');
      if (!swatchBtn) return;
      const hex = swatchBtn.getAttribute('data-hex');
      if (!hex) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hex).catch(() => {});
      }
      showToast(`${translations[currentLang].toast_color_copied} ${hex}`, false);
    };
  }

  if (prevBtn) prevBtn.onclick = () => stepModal(-1);
  if (nextBtn) nextBtn.onclick = () => stepModal(1);
  if (closeBtn) closeBtn.onclick = closeModal;

  // Zamknięcie przy kliknięciu tła
  modal.onclick = (e) => {
    if (e.target === modal) {
      closeModal();
    }
  };

  // Obsługa klawiatury: ESC zamyka, strzałki lewo/prawo przełączają projekty
  document.onkeydown = (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowLeft') {
      stepModal(-1);
    } else if (e.key === 'ArrowRight') {
      stepModal(1);
    }
  };

  // Automatyczne otwarcie Case Study wybranego projektu po kliknięciu karty slidera na stronie głównej
  let pendingId = window._pendingCaseStudyId || null;
  window._pendingCaseStudyId = null;
  try {
    const storedId = sessionStorage.getItem('pending_case_study_id');
    if (storedId) {
      sessionStorage.removeItem('pending_case_study_id');
      if (!pendingId) pendingId = parseInt(storedId, 10);
    }
  } catch (_) {}
  if (!pendingId) {
    const urlParam = new URLSearchParams(window.location.search).get('project');
    if (urlParam) pendingId = parseInt(urlParam, 10);
  }
  if (pendingId) {
    const targetProject = projectsData.find(p => p.id === pendingId);
    if (targetProject) {
      openModal(targetProject);
    }
  }
}

