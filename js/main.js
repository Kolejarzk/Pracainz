/**
 * js/main.js
 * Główny kontroler aplikacji SPA:
 * - 5-pasmowe animacje kurtynowe przejść między podstronami (GSAP)
 * - inicjalizacja modułów zależnie od aktywnej przestrzeni nazw (data-barba-namespace)
 * - konfiguracja cyklu życia widoków biblioteki Barba.js
 */

function pageTransitionIn() {
  return new Promise((resolve) => {
    // Kurtyna startuje od dołu
    gsap.set('ul.transition li', {
      scaleY: 0,
      transformOrigin: "bottom left"
    });

    gsap.to('ul.transition li', {
      duration: 0.45,
      scaleY: 1,
      transformOrigin: "bottom left",
      stagger: 0.08,
      ease: "power2.inOut",
      onComplete: () => {
        // Obietnica rozwiązuje się DOPIERO, gdy wszystkie kolumny w 100% zasłoniły ekran
        resolve();
      }
    });
  });
}

function pageTransitionOut() {
  return new Promise((resolve) => {
    // Kurtyna zwija się w górę
    gsap.set('ul.transition li', {
      scaleY: 1,
      transformOrigin: "top left"
    });

    gsap.to('ul.transition li', {
      duration: 0.45,
      scaleY: 0,
      transformOrigin: "top left",
      stagger: 0.08,
      ease: "power2.inOut",
      delay: 0.05,
      onComplete: () => {
        gsap.set('ul.transition li', { scaleY: 0 });
        resolve();
      }
    });
  });
}

function initPageScripts(namespace) {
  // Przewijanie na samą górę
  window.scrollTo(0, 0);

  // Zaktualizowanie nawigacji i języka
  updateActiveNavLink(namespace);
  initNavigation();
  initLanguageSwitcher();

  // Inicjalizacja skryptów specyficznych dla danej podstrony
  if (namespace === 'home') {
    initSlider();
    init3DTiltEffect();
    runIndexAnimations();
  } else if (namespace === 'galeria') {
    prepareGalleryInitialState();
    initGalleryFilters();
    initGalleryModals();
    init3DTiltEffect();
    initGalleryEntrance();
  } else if (namespace === 'case-study') {
    prepareCaseStudyInitialState();
    initCaseStudyPage();
  } else if (namespace === 'form') {
    prepareContactInitialState();
    initContactForm();
    initContactAnimations();
  } else if (namespace === 'omnie') {
    prepareSkillsInitialState();
    initSkillsAnimations();
  }
}

// Punkt startowy aplikacji i konfiguracja Barba.js
document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  const initialNamespace = document.querySelector('[data-barba="container"]')?.getAttribute('data-barba-namespace') || 'home';
  initPageScripts(initialNamespace);

  if (typeof barba !== 'undefined') {
    barba.init({
      preventRunning: true,
      transitions: [
        {
          name: 'curtain-transition',
          async leave(data) {
            stopSliderTimers();
            disconnectSkillsObserver();
            cleanupCaseStudy();
            resetCursorState();
            document.body.classList.remove('no-scroll');

            // 1. Czekamy na pełne zasłonięcie ekranu przez kurtynę (scaleY = 1)
            await pageTransitionIn();

            // 2. Bezpiecznie usuwamy stary kontener, aby wyeliminować nakładanie się widoków
            if (data && data.current && data.current.container) {
              data.current.container.remove();
            }
          },
          async enter(data) {
            // 3. Gdy kurtyna wciąż zasłania ekran, przygotowujemy nową treść
            window.scrollTo(0, 0);

            const nextNamespace = (data && data.next && data.next.namespace)
              ? data.next.namespace
              : (document.querySelector('[data-barba="container"]')?.getAttribute('data-barba-namespace') || 'home');

            updateActiveNavLink(nextNamespace);
            initNavigation();
            initLanguageSwitcher();

            if (nextNamespace === 'home') {
              // Przygotowujemy slider i efekt 3D pod zasłoniętą kurtyną (bez ponownej animacji Hero)
              initSlider(true);
              init3DTiltEffect();
            } else if (nextNamespace === 'omnie') {
              prepareSkillsInitialState();
            } else if (nextNamespace === 'galeria') {
              prepareGalleryInitialState();
            } else if (nextNamespace === 'case-study') {
              prepareCaseStudyInitialState();
            } else if (nextNamespace === 'form') {
              prepareContactInitialState();
            }

            // 4. Odsłaniamy nową stronę - kurtyna zwija się w górę
            await pageTransitionOut();

            // 5. Po odsłonięciu uruchamiamy animacje i skrypty widoku
            if (nextNamespace === 'home') {
              resumeSliderTimer();
            } else if (nextNamespace === 'galeria') {
              initGalleryFilters();
              initGalleryModals();
              init3DTiltEffect();
              initGalleryEntrance();
            } else if (nextNamespace === 'case-study') {
              initCaseStudyPage();
            } else if (nextNamespace === 'form') {
              initContactForm();
              initContactAnimations();
            } else if (nextNamespace === 'omnie') {
              initSkillsAnimations();
            }
          }
        }
      ]
    });
  }
});
