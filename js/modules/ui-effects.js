/**
 * js/modules/ui-effects.js
 * Globalne mikrointerakcje i efekty wizualne interfejsu:
 * - przestrzenne wychylenie kart 3D Tilt & Specular Glare
 * - autorski dwuwarstwowy kursor kontekstowy
 * - system pływających powiadomień Toast
 */

/* ==========================================================================
   EFEKT TRÓJWYMIAROWEGO WYCHYLENIA KART NA HOVER (3D TILT EFFECT)
   ========================================================================== */
function init3DTiltEffect() {
  // Wyłączamy efekt na urządzeniach dotykowych oraz przy włączonym prefers-reduced-motion
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isTouch || prefersReducedMotion) return;

  const tiltCards = document.querySelectorAll('.gallery-item, .slider-card');
  if (!tiltCards.length) return;

  const MAX_TILT = 10; // Kąt maksymalnego wychylenia w stopniach
  const PERSPECTIVE = 1000;

  tiltCards.forEach(card => {
    if (card._tiltInitialized) return;
    card._tiltInitialized = true;

    // Tworzenie dynamicznej warstwy odblasku (specular glare)
    let glare = card.querySelector('.card-glare');
    if (!glare) {
      glare = document.createElement('div');
      glare.className = 'card-glare';
      card.appendChild(glare);
    }

    let rect = null;

    card.addEventListener('mouseenter', () => {
      rect = card.getBoundingClientRect();
      if (glare) glare.style.opacity = '1';
    });

    card.addEventListener('mousemove', (e) => {
      if (!rect) rect = card.getBoundingClientRect();

      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Pozycja znormalizowana od środka karty: [-1, 1]
      const xPercent = ((mouseX / rect.width) - 0.5) * 2;
      const yPercent = ((mouseY / rect.height) - 0.5) * 2;

      // Wyliczanie kątów wychylenia
      const rotateX = -(yPercent * MAX_TILT);
      const rotateY = xPercent * MAX_TILT;

      // Pozycja odblasku świetlnego
      if (glare) {
        const glareX = (mouseX / rect.width) * 100;
        const glareY = (mouseY / rect.height) * 100;
        glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0) 65%)`;
      }

      // Płynna animacja wychylenia z fizyczną interpolacją GSAP
      if (typeof gsap !== 'undefined') {
        gsap.to(card, {
          duration: 0.2,
          rotateX: rotateX,
          rotateY: rotateY,
          scale: 1.025,
          transformPerspective: PERSPECTIVE,
          ease: "power2.out",
          overwrite: "auto"
        });
      }
    });

    card.addEventListener('mouseleave', () => {
      rect = null;
      if (glare) glare.style.opacity = '0';

      // Płynny powrót karty do pierwotnego położenia
      if (typeof gsap !== 'undefined') {
        gsap.to(card, {
          duration: 0.45,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          ease: "power2.out",
          overwrite: "auto",
          clearProps: "transform"
        });
      } else {
        card.style.transform = '';
      }
    });
  });
}

/* ==========================================================================
   INTERAKTYWNY KURSOR AUTORSKI (CUSTOM CURSOR)
   ========================================================================== */
function initCustomCursor() {
  // Wyłączamy na urządzeniach dotykowych oraz przy prefers-reduced-motion
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isTouch || prefersReducedMotion) return;

  if (window._customCursorInitialized) return;
  window._customCursorInitialized = true;

  let dot = document.getElementById('cursorDot');
  let follower = document.getElementById('cursorFollower');
  let cursorLabel = document.getElementById('cursorLabel');

  if (!dot) {
    dot = document.createElement('div');
    dot.className = 'custom-cursor-dot';
    dot.id = 'cursorDot';
    dot.setAttribute('aria-hidden', 'true');
    document.body.appendChild(dot);
  }

  if (!follower) {
    follower = document.createElement('div');
    follower.className = 'custom-cursor-follower';
    follower.id = 'cursorFollower';
    follower.setAttribute('aria-hidden', 'true');

    cursorLabel = document.createElement('span');
    cursorLabel.className = 'cursor-label';
    cursorLabel.id = 'cursorLabel';
    follower.appendChild(cursorLabel);

    document.body.appendChild(follower);
  } else if (!cursorLabel) {
    cursorLabel = follower.querySelector('.cursor-label');
  }

  // Centrujemy elementy za pomocą właściwości xPercent / yPercent w GSAP
  if (typeof gsap !== 'undefined') {
    gsap.set([dot, follower], { xPercent: -50, yPercent: -50 });
  }

  let mouseActive = false;

  window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    if (!mouseActive) {
      mouseActive = true;
      if (typeof gsap !== 'undefined') {
        gsap.set([dot, follower], { x: mouseX, y: mouseY });
      }
      dot.style.opacity = '1';
      follower.style.opacity = '1';
    }

    if (typeof gsap !== 'undefined') {
      // Płynny delay na kropce centralnej oraz wyraźniejsza bezwładność na pierścieniu
      gsap.to(dot, {
        x: mouseX,
        y: mouseY,
        duration: 0.14,
        ease: "power2.out",
        overwrite: "auto"
      });
      gsap.to(follower, {
        x: mouseX,
        y: mouseY,
        duration: 0.58,
        ease: "power3.out",
        overwrite: "auto"
      });
    } else {
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
      follower.style.left = `${mouseX}px`;
      follower.style.top = `${mouseY}px`;
    }
  });

  const interactiveSelector = 'a, button, .filter-btn, .lang-switcher, .hamburger, .social-link, .modal-close, .modal-nav-btn, .modal-swatch, .cv-button, .topic-pill, .copy-email-btn, .consent-label, .faq-trigger, .cs-swatch, .cs-back-link, .modal-full-page-btn';
  const textInputSelector = 'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea';

  // Reakcja na interaktywne elementy (delegacja zdarzeń na document)
  document.addEventListener('mouseover', (e) => {
    const target = e.target;
    if (!target) return;

    if (target.closest('.ba-stage')) {
      follower.classList.remove('cursor-hover', 'cursor-text');
      dot.classList.remove('cursor-hover');
      follower.classList.add('cursor-view');
      dot.style.opacity = '0';
      if (cursorLabel) {
        cursorLabel.textContent = currentLang === 'en' ? 'DRAG' : 'PRZESUŃ';
      }
    } else if (target.closest('.gallery-item, .slider-card')) {
      follower.classList.remove('cursor-hover', 'cursor-text');
      dot.classList.remove('cursor-hover');
      follower.classList.add('cursor-view');
      dot.style.opacity = '0';
      if (cursorLabel) {
        cursorLabel.textContent = currentLang === 'en' ? 'VIEW' : 'ZOBACZ';
      }
    } else if (target.closest(textInputSelector)) {
      follower.classList.remove('cursor-hover', 'cursor-view');
      dot.classList.remove('cursor-hover');
      follower.classList.add('cursor-text');
      dot.style.opacity = '0';
    } else if (target.closest(interactiveSelector)) {
      follower.classList.remove('cursor-view', 'cursor-text');
      follower.classList.add('cursor-hover');
      dot.classList.add('cursor-hover');
      dot.style.opacity = '1';
    }
  });

  document.addEventListener('mouseout', (e) => {
    const target = e.target;
    const related = e.relatedTarget;
    if (!target) return;

    if (target.closest('.ba-stage') && (!related || !related.closest('.ba-stage'))) {
      follower.classList.remove('cursor-view');
      dot.style.opacity = '1';
      if (cursorLabel) cursorLabel.textContent = '';
    } else if (target.closest('.gallery-item, .slider-card') && (!related || !related.closest('.gallery-item, .slider-card'))) {
      follower.classList.remove('cursor-view');
      dot.style.opacity = '1';
      if (cursorLabel) cursorLabel.textContent = '';
    } else if (target.closest(textInputSelector) && (!related || !related.closest(textInputSelector))) {
      follower.classList.remove('cursor-text');
      dot.style.opacity = '1';
    } else if (target.closest(interactiveSelector) && (!related || !related.closest(interactiveSelector))) {
      follower.classList.remove('cursor-hover');
      dot.classList.remove('cursor-hover');
      dot.style.opacity = '1';
    }
  });

  // Reakcja na kliknięcie
  window.addEventListener('mousedown', () => {
    follower.classList.add('cursor-active');
    if (typeof gsap !== 'undefined') {
      gsap.to(follower, { scale: 0.8, duration: 0.12, ease: "power2.out" });
    }
  });

  window.addEventListener('mouseup', () => {
    follower.classList.remove('cursor-active');
    if (typeof gsap !== 'undefined') {
      gsap.to(follower, { scale: 1, duration: 0.18, ease: "power2.out" });
    }
  });

  // Opuszczenie i powrót do okna przeglądarki
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    follower.style.opacity = '0';
    mouseActive = false;
  });

  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    follower.style.opacity = '1';
    mouseActive = true;
  });
}

function resetCursorState() {
  const dot = document.getElementById('cursorDot');
  const follower = document.getElementById('cursorFollower');
  const label = document.getElementById('cursorLabel');
  if (follower) {
    follower.classList.remove('cursor-hover', 'cursor-view', 'cursor-text', 'cursor-active');
  }
  if (dot) {
    dot.classList.remove('cursor-hover');
    dot.style.opacity = '1';
  }
  if (label) {
    label.textContent = '';
  }
}

/* ==========================================================================
   FORMULARZ KONTAKTOWY I POWIADOMIENIE TOAST
   ========================================================================== */
function showToast(message, isError = false) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${isError ? 'error' : ''}`;
  toast.innerHTML = `<span>${isError ? '⚠️' : '✅'}</span><span>${message}</span>`;
  container.appendChild(toast);

  // Animacja pojawienia się
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Automatyczne znikanie po 4 sekundach
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4000);
}
