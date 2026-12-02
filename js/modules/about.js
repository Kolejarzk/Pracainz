/**
 * js/modules/about.js
 * Logika podstrony „O mnie” (omnie.html):
 * - kaskadowe animacje wejścia kart umiejętności, ikon wektorowych SVG
 *   oraz pigułek kompetencji wyzwalane przez IntersectionObserver i GSAP
 */

/* ==========================================================================
   ANIMACJE SEKCJI UMIEJĘTNOŚCI I NARZĘDZI (PODSTRONA "O MNIE")
   ========================================================================== */
let skillsObserver = null;

function disconnectSkillsObserver() {
  if (skillsObserver) {
    skillsObserver.disconnect();
    skillsObserver = null;
  }
}

function prepareSkillsInitialState() {
  if (typeof gsap === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cards = document.querySelectorAll('.skill-card');
  if (!cards.length) return;

  cards.forEach(card => {
    const iconBox = card.querySelector('.skill-icon-box');
    const roleBadge = card.querySelector('.skill-role-badge');
    const tags = card.querySelectorAll('.skill-tag');

    gsap.killTweensOf([card, iconBox, roleBadge, ...tags]);
    gsap.set(card, { opacity: 0, y: 28, scale: 0.96 });
    if (iconBox) gsap.set(iconBox, { opacity: 0, scale: 0.55, rotation: -14 });
    if (roleBadge) gsap.set(roleBadge, { opacity: 0, x: 10 });
    if (tags.length) gsap.set(tags, { opacity: 0, y: 10 });
  });
}

function initSkillsAnimations() {
  if (skillsObserver) {
    skillsObserver.disconnect();
    skillsObserver = null;
  }

  if (typeof gsap === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const section = document.querySelector('.skills-section');
  const cards = document.querySelectorAll('.skill-card');
  if (!section || !cards.length) return;

  const runReveal = () => {
    cards.forEach((card, index) => {
      const iconBox = card.querySelector('.skill-icon-box');
      const roleBadge = card.querySelector('.skill-role-badge');
      const tags = card.querySelectorAll('.skill-tag');
      const delay = index * 0.1;

      // 1. Kaskadowe wejście karty narzędzia
      gsap.to(card, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.55,
        delay: delay,
        ease: "power3.out",
        onComplete: () => {
          gsap.set(card, { clearProps: "transform" });
        }
      });

      // 2. Sprężyste pojawienie się ikony SVG narzędzia
      if (iconBox) {
        gsap.to(iconBox, {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.52,
          delay: delay + 0.1,
          ease: "back.out(1.8)",
          onComplete: () => {
            gsap.set(iconBox, { clearProps: "transform" });
          }
        });
      }

      // 3. Subtelny wjazd etykiety roli w prawym górnym rogu
      if (roleBadge) {
        gsap.to(roleBadge, {
          opacity: 1,
          x: 0,
          duration: 0.42,
          delay: delay + 0.14,
          ease: "power2.out",
          onComplete: () => {
            gsap.set(roleBadge, { clearProps: "transform" });
          }
        });
      }

      // 4. Kaskadowe pojawienie się pigułek z konkretnymi kompetencjami
      if (tags.length) {
        gsap.to(tags, {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.05,
          delay: delay + 0.2,
          ease: "power2.out",
          onComplete: () => {
            gsap.set(tags, { clearProps: "transform" });
          }
        });
      }
    });
  };

  if ('IntersectionObserver' in window) {
    skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (skillsObserver) {
            skillsObserver.disconnect();
            skillsObserver = null;
          }
          runReveal();
        }
      });
    }, { threshold: 0.15 });

    skillsObserver.observe(section);
  } else {
    runReveal();
  }
}

