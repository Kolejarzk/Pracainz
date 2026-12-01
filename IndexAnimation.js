/**
 * IndexAnimation.js - Bezpieczne animacje strony głównej (GSAP)
 * Używamy gsap.fromTo, aby zagwarantować pełną widoczność (opacity: 1)
 */

function runIndexAnimations() {
  if (typeof gsap === 'undefined') return;

  const introText = document.querySelector('.intro-text');
  const introImage = document.querySelector('.intro-image');

  if (!introText || !introImage) return;

  const targets = ['.hero-status-pill', '.intro-text', '.intro-subtitle', '.intro-cta', '.hero-highlights', '.intro-image'];

  // Zatrzymujemy jakiekolwiek trwające animacje na tych elementach
  gsap.killTweensOf(targets);

  // Resetujemy style do bezpiecznego stanu bazowego przed animacją
  gsap.set(targets, {
    clearProps: 'all'
  });

  const tl = gsap.timeline({ defaults: { duration: 0.62, ease: "power2.out" } });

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

// Udostępniamy funkcję globalnie dla Barba.js
window.runIndexAnimations = runIndexAnimations;