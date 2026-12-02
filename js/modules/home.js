/**
 * js/modules/home.js
 * Logika strony głównej (index.html):
 * - automatyczny Slider wyróżnionych prac z 4-sekundowym paskiem postępu GSAP,
 *   zatrzymaniem na hover i ręcznym wyborem slajdów
 * - sekwencja animacji wejścia sekcji Hero
 */

let sliderInterval = null;
let sliderTween = null;
let hasPlayedHomeIntro = false;

function stopSliderTimers() {
  if (sliderInterval) {
    clearInterval(sliderInterval);
    sliderInterval = null;
  }
  if (sliderTween) {
    sliderTween.kill();
    sliderTween = null;
  }
}

function resumeSliderTimer() {
  const showcase = document.getElementById('sliderShowcase');
  if (sliderTween && (!showcase || !showcase.matches(':hover'))) {
    sliderTween.play();
  }
}

function initSlider(pauseInitially = false) {
  stopSliderTimers();

  const showcase = document.getElementById('sliderShowcase');
  const sliderLink = showcase ? showcase.querySelector('.slider-card') : document.querySelector('.slider-card');
  const sliderImg = document.getElementById('introImage');
  const sliderCaption = document.getElementById('sliderCaption');
  const sliderTag = document.getElementById('sliderTag');
  const sliderCounter = document.getElementById('sliderCounter');
  const sliderYear = document.getElementById('sliderYear');
  const progressBar = document.getElementById('sliderProgressBar');
  const dots = document.querySelectorAll('.slider-dot');
  if (!sliderImg) return;

  let currentIndex = 0;
  let isHovered = false;
  const SLIDE_DURATION = 4; // sekundy

  function applySlideMeta(project, index) {
    const totalStr = String(projectsData.length).padStart(2, '0');
    if (sliderCaption) sliderCaption.textContent = project.title[currentLang];
    if (sliderTag) sliderTag.textContent = project.tag[currentLang];
    if (sliderCounter) sliderCounter.textContent = `${project.indexLabel} / ${totalStr}`;
    if (sliderYear) sliderYear.innerHTML = `${project.year} &middot; ${project.client[currentLang]}`;
    if (sliderLink) {
      sliderLink.setAttribute('href', project.caseStudyUrl || 'galeria.html');
      sliderLink.dataset.projectId = String(project.id);
      sliderLink.setAttribute(
        'title',
        currentLang === 'en' ? 'Click to view project Case Study' : 'Kliknij, aby zobaczyć Case Study projektu'
      );
    }
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });
  }

  function startProgressCycle() {
    stopSliderTimers();

    if (typeof gsap !== 'undefined' && progressBar) {
      gsap.set(progressBar, { scaleX: 0 });
      sliderTween = gsap.to(progressBar, {
        scaleX: 1,
        duration: SLIDE_DURATION,
        ease: "none",
        onComplete: () => {
          goToSlide((currentIndex + 1) % projectsData.length);
        }
      });
      if (isHovered || pauseInitially) {
        sliderTween.pause();
        pauseInitially = false;
      }
    } else {
      sliderInterval = setInterval(() => {
        if (!isHovered) {
          goToSlide((currentIndex + 1) % projectsData.length);
        }
      }, SLIDE_DURATION * 1000);
    }
  }

  function goToSlide(index, isInitial = false) {
    const project = projectsData[index];
    if (!project) return;
    currentIndex = index;

    if (isInitial) {
      sliderImg.src = project.image;
      sliderImg.alt = project.title[currentLang];
      sliderImg.style.opacity = '1';
      applySlideMeta(project, index);
      startProgressCycle();
      return;
    }

    stopSliderTimers();
    if (progressBar && typeof gsap !== 'undefined') {
      gsap.set(progressBar, { scaleX: 0 });
    }

    sliderImg.style.opacity = '0';
    setTimeout(() => {
      sliderImg.src = project.image;
      sliderImg.alt = project.title[currentLang];
      applySlideMeta(project, index);
      sliderImg.style.opacity = '1';
      startProgressCycle();
    }, 220);
  }

  dots.forEach(dot => {
    dot.onclick = (e) => {
      e.preventDefault();
      const targetIdx = parseInt(dot.getAttribute('data-slide'), 10);
      if (!Number.isNaN(targetIdx) && targetIdx !== currentIndex) {
        goToSlide(targetIdx);
      }
    };
  });

  if (sliderLink) {
    sliderLink.onclick = () => {
      const activeProj = projectsData[currentIndex];
      if (activeProj && !activeProj.caseStudyUrl) {
        window._pendingCaseStudyId = activeProj.id;
        try { sessionStorage.setItem('pending_case_study_id', String(activeProj.id)); } catch (_) {}
      } else {
        window._pendingCaseStudyId = null;
        try { sessionStorage.removeItem('pending_case_study_id'); } catch (_) {}
      }
    };
  }

  if (showcase) {
    showcase.onmouseenter = () => {
      isHovered = true;
      if (sliderTween) sliderTween.pause();
    };
    showcase.onmouseleave = () => {
      isHovered = false;
      if (sliderTween) sliderTween.play();
    };
  }

  // Pierwsze ustawienie - natychmiastowe bez ściemniania
  goToSlide(0, true);
}

/* ==========================================================================
   ANIMACJE STRONY GŁÓWNEJ (GSAP)
   ========================================================================== */
function runIndexAnimations() {
  if (hasPlayedHomeIntro) return;
  hasPlayedHomeIntro = true;

  if (typeof gsap === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const introText = document.querySelector('.intro-text');
  const introImage = document.querySelector('.intro-image');
  if (!introText || !introImage) return;

  const targets = ['.hero-status-pill', '.intro-text', '.intro-subtitle', '.intro-cta', '.hero-highlights', '.intro-image'];

  // Zatrzymujemy jakiekolwiek trwające tweens, by uniknąć konfliktów i przyciemnienia
  gsap.killTweensOf(targets);

  // Reset styli inline
  gsap.set(targets, {
    clearProps: 'all'
  });

  const tl = gsap.timeline({
    defaults: { duration: 0.62, ease: "power2.out" },
    onComplete: () => {
      gsap.set(targets, { clearProps: 'transform' });
    }
  });

  tl.fromTo(introText,
    { x: -28, opacity: 0 },
    { x: 0, opacity: 1 }
  )
  .fromTo('.hero-status-pill',
    { y: -10, opacity: 0 },
    { y: 0, opacity: 1 },
    "-=0.45"
  )
  .fromTo('.intro-subtitle',
    { y: 14, opacity: 0 },
    { y: 0, opacity: 1 },
    "-=0.4"
  )
  .fromTo('.intro-cta',
    { y: 14, opacity: 0 },
    { y: 0, opacity: 1 },
    "-=0.35"
  )
  .fromTo('.hero-highlights',
    { y: 12, opacity: 0 },
    { y: 0, opacity: 1 },
    "-=0.35"
  )
  .fromTo(introImage,
    { x: 28, opacity: 0, scale: 0.96 },
    { x: 0, opacity: 1, scale: 1 },
    "-=0.5"
  );
}
window.runIndexAnimations = runIndexAnimations;

