/**
 * js/modules/case-study.js
 * Interaktywne animacje i mechanizmy podstrony projektu flagowego (case-study.html):
 * 1. Text Reveal w sekcji Hero oraz paralaksa obrazu (GSAP + ScrollTrigger)
 * 2. Animowane liczniki statystyk projektu (GSAP Counters)
 * 3. Suwak porównawczy Before / After (siatka wektorowa CAD vs druk z miedzianą folią)
 * 4. Wizualna oś czasu procesu projektowego z linią rysowaną podczas przewijania (scrub)
 * 5. Poziome przewijanie plansz systemu identyfikacji (Horizontal Scroll z przypięciem pin)
 */

let caseStudyTriggers = [];
let caseStudyMM = null;

function cleanupCaseStudy() {
  if (caseStudyMM) {
    caseStudyMM.revert();
    caseStudyMM = null;
  }
  if (caseStudyTriggers.length) {
    caseStudyTriggers.forEach(st => {
      if (st && typeof st.kill === 'function') st.kill();
    });
    caseStudyTriggers = [];
  }
}

function prepareCaseStudyInitialState() {
  if (typeof gsap === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const lines = document.querySelectorAll('.cs-reveal-line');
  const lead = document.querySelector('.cs-lead');
  const metaStrip = document.querySelector('.cs-meta-strip');
  const heroMedia = document.getElementById('csHeroMedia');

  if (lines.length) gsap.set(lines, { yPercent: 112, opacity: 0 });
  if (lead) gsap.set(lead, { y: 18, opacity: 0 });
  if (metaStrip) gsap.set(metaStrip, { y: 20, opacity: 0 });
  if (heroMedia) gsap.set(heroMedia, { y: 26, opacity: 0, scale: 0.98 });
}

function initCaseStudyPage() {
  cleanupCaseStudy();

  const pageRoot = document.querySelector('.cs-page');
  if (!pageRoot) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof gsap !== 'undefined';
  const hasST = hasGSAP && typeof ScrollTrigger !== 'undefined';

  if (hasST) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ------------------------------------------------------------------------
     1. INTERAKTYWNY SUWAK PORÓWNANIA BEFORE / AFTER + KOPIOWANIE HEX
     ------------------------------------------------------------------------ */
  const baStage = document.getElementById('baStage');
  const baRange = document.getElementById('baRange');
  let userTouchedBA = false;

  if (baStage && baRange) {
    const updateSplit = (val) => {
      const clamped = Math.max(0, Math.min(100, Number(val)));
      baStage.style.setProperty('--ba-pos', `${clamped}%`);
    };

    baRange.oninput = (e) => {
      userTouchedBA = true;
      updateSplit(e.target.value);
    };
    baRange.onpointerdown = () => {
      userTouchedBA = true;
    };
    updateSplit(baRange.value || 50);
  }

  const paletteBoard = document.getElementById('csPaletteBoard');
  if (paletteBoard) {
    paletteBoard.onclick = (e) => {
      const swatch = e.target.closest('.cs-swatch');
      if (!swatch) return;
      const hex = swatch.getAttribute('data-hex');
      if (!hex) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(hex).catch(() => {});
      }
      showToast(`${translations[currentLang].toast_color_copied} ${hex}`, false);
    };
  }

  // Jeśli użytkownik preferuje ograniczenie ruchu, wyświetlamy wartości docelowe od razu
  if (!hasGSAP || reducedMotion) {
    document.querySelectorAll('.cs-stat-counter').forEach(el => {
      el.textContent = el.getAttribute('data-target') || '0';
    });
    document.querySelectorAll('.cs-tl-item').forEach(item => item.classList.add('is-active'));
    const tlProg = document.getElementById('csTimelineProgress');
    if (tlProg) tlProg.style.transform = 'scaleY(1)';
    return;
  }

  /* ------------------------------------------------------------------------
     2. HERO TEXT REVEAL & WEJŚCIE OTWARCIA
     ------------------------------------------------------------------------ */
  const lines = document.querySelectorAll('.cs-reveal-line');
  const lead = document.querySelector('.cs-lead');
  const metaStrip = document.querySelector('.cs-meta-strip');
  const heroMedia = document.getElementById('csHeroMedia');
  const heroImg = document.getElementById('csHeroImg');

  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  if (lines.length) {
    heroTl.to(lines, {
      yPercent: 0,
      opacity: 1,
      duration: 0.78,
      stagger: 0.12
    });
  }
  if (lead) {
    heroTl.to(lead, { y: 0, opacity: 1, duration: 0.55 }, '-=0.45');
  }
  if (metaStrip) {
    heroTl.to(metaStrip, { y: 0, opacity: 1, duration: 0.55, clearProps: 'transform' }, '-=0.38');
  }
  if (heroMedia) {
    heroTl.to(heroMedia, { y: 0, opacity: 1, scale: 1, duration: 0.68, clearProps: 'transform' }, '-=0.4');
  }

  if (!hasST) return;

  // Subtelna paralaksa zdjęcia głównego przy przewijaniu
  if (heroMedia && heroImg) {
    const heroParallax = gsap.fromTo(heroImg,
      { yPercent: -5 },
      {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: heroMedia,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
    if (heroParallax.scrollTrigger) caseStudyTriggers.push(heroParallax.scrollTrigger);
  }

  // Delikatny Text Reveal dla nagłówków kolejnych sekcji podczas scrollowania
  document.querySelectorAll('.cs-section-head').forEach(head => {
    gsap.set(head, { y: 24, opacity: 0 });
    const st = ScrollTrigger.create({
      trigger: head,
      start: 'top 86%',
      once: true,
      onEnter: () => {
        gsap.to(head, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform'
        });
      }
    });
    caseStudyTriggers.push(st);
  });

  /* ------------------------------------------------------------------------
     3. SEKCJA STATYSTYK — ANIMOWANE LICZNIKI GSAP
     ------------------------------------------------------------------------ */
  const statsSection = document.getElementById('csStatsSection');
  const statCards = document.querySelectorAll('.cs-stat-card');
  const counters = document.querySelectorAll('.cs-stat-counter');

  if (statsSection && counters.length) {
    gsap.set(statCards, { y: 26, opacity: 0 });

    const statsST = ScrollTrigger.create({
      trigger: statsSection,
      start: 'top 82%',
      once: true,
      onEnter: () => {
        gsap.to(statCards, {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform'
        });

        counters.forEach((counterEl, idx) => {
          const targetVal = parseInt(counterEl.getAttribute('data-target') || '0', 10);
          const proxy = { val: 0 };
          gsap.to(proxy, {
            val: targetVal,
            duration: 1.55,
            delay: idx * 0.08,
            ease: 'power2.out',
            onUpdate: () => {
              counterEl.textContent = String(Math.round(proxy.val));
            }
          });
        });
      }
    });
    caseStudyTriggers.push(statsST);
  }

  /* ------------------------------------------------------------------------
     4. SUBTELNA PREZENTACJA RUCHU SUWAKA BEFORE / AFTER PRZY WEJŚCIU
     ------------------------------------------------------------------------ */
  if (baStage && baRange) {
    const baST = ScrollTrigger.create({
      trigger: baStage,
      start: 'top 78%',
      once: true,
      onEnter: () => {
        if (userTouchedBA) return;
        const sweepProxy = { pos: 50 };
        const applySweep = () => {
          if (userTouchedBA) return;
          const rounded = Math.round(sweepProxy.pos * 10) / 10;
          baStage.style.setProperty('--ba-pos', `${rounded}%`);
          baRange.value = String(Math.round(rounded));
        };

        gsap.timeline()
          .to(sweepProxy, { pos: 35, duration: 0.55, ease: 'power2.inOut', onUpdate: applySweep })
          .to(sweepProxy, { pos: 65, duration: 0.7, ease: 'power2.inOut', onUpdate: applySweep })
          .to(sweepProxy, { pos: 50, duration: 0.5, ease: 'power2.out', onUpdate: applySweep });
      }
    });
    caseStudyTriggers.push(baST);
  }

  /* ------------------------------------------------------------------------
     5. WIZUALNA OŚ CZASU PROCESU PROJEKTOWEGO (SCRUB + AKTYWACJA ETAPÓW)
     ------------------------------------------------------------------------ */
  const timeline = document.getElementById('csTimeline');
  const timelineProgress = document.getElementById('csTimelineProgress');
  const timelineItems = document.querySelectorAll('.cs-tl-item');

  if (timeline && timelineProgress) {
    const lineTween = gsap.fromTo(timelineProgress,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 70%',
          end: 'bottom 65%',
          scrub: 0.35
        }
      }
    );
    if (lineTween.scrollTrigger) caseStudyTriggers.push(lineTween.scrollTrigger);
  }

  timelineItems.forEach((item, index) => {
    const card = item.querySelector('.cs-tl-card');
    if (card) {
      gsap.set(card, { x: 26, opacity: 0 });
    }
    if (index === 0) {
      item.classList.add('is-active');
    }

    const itemST = ScrollTrigger.create({
      trigger: item,
      start: 'top 74%',
      onEnter: () => {
        item.classList.add('is-active');
        if (card) {
          gsap.to(card, {
            x: 0,
            opacity: 1,
            duration: 0.52,
            ease: 'power3.out',
            clearProps: 'transform'
          });
        }
      },
      onLeaveBack: () => {
        if (index > 0) {
          item.classList.remove('is-active');
        }
      }
    });
    caseStudyTriggers.push(itemST);
  });

  /* ------------------------------------------------------------------------
     6. HORIZONTAL SCROLL SHOWCASE (PRZYPIĘTA SEKCJA NA EKRANACH > 900PX)
     ------------------------------------------------------------------------ */
  const hsWrap = document.getElementById('csHScrollWrap');
  const hsViewport = document.getElementById('csHScrollViewport');
  const hsTrack = document.getElementById('csHScrollTrack');

  if (hsWrap && hsViewport && hsTrack) {
    caseStudyMM = gsap.matchMedia();

    caseStudyMM.add('(min-width: 901px)', () => {
      const getScrollDist = () => Math.max(0, hsTrack.scrollWidth - hsViewport.clientWidth);

      const hsTween = gsap.to(hsTrack, {
        x: () => -getScrollDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: hsWrap,
          start: 'top 84px',
          end: () => `+=${Math.max(420, getScrollDist())}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      });

      return () => {
        if (hsTween.scrollTrigger) hsTween.scrollTrigger.kill();
        hsTween.kill();
      };
    });
  }

  // Odświeżenie pomiarów po wyrenderowaniu układu oraz doładowaniu obrazów
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
  if (heroImg && !heroImg.complete) {
    heroImg.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  }
}
