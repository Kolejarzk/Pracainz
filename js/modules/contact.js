/**
 * js/modules/contact.js
 * Logika podstrony Formularza kontaktowego (formularz.html):
 * - kopiowanie adresu e-mail jednym kliknięciem i wybór pigułek tematu
 * - walidacja inline na żywo, licznik znaków i obsługa zgody RODO
 * - asynchroniczna wysyłka wiadomości (Fetch API -> Formspree) z polem Honeypot
 * - rozwijany akordeon FAQ
 */

function prepareContactInitialState() {
  if (typeof gsap === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const infoPanel = document.querySelector('.contact-info-panel');
  const formCard = document.querySelector('.contact-card');
  const faqItems = document.querySelectorAll('.faq-item');
  const targets = [infoPanel, formCard, ...faqItems].filter(Boolean);
  if (!targets.length) return;

  gsap.killTweensOf(targets);
  if (infoPanel) gsap.set(infoPanel, { opacity: 0, x: -24 });
  if (formCard) gsap.set(formCard, { opacity: 0, x: 24 });
  if (faqItems.length) gsap.set(faqItems, { opacity: 0, y: 20 });
}

function initContactAnimations() {
  if (typeof gsap === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const infoPanel = document.querySelector('.contact-info-panel');
  const formCard = document.querySelector('.contact-card');
  const faqItems = document.querySelectorAll('.faq-item');

  if (infoPanel) {
    gsap.to(infoPanel, {
      opacity: 1,
      x: 0,
      duration: 0.55,
      ease: "power3.out",
      clearProps: "transform"
    });
  }

  if (formCard) {
    gsap.to(formCard, {
      opacity: 1,
      x: 0,
      duration: 0.55,
      delay: 0.08,
      ease: "power3.out",
      clearProps: "transform"
    });
  }

  if (faqItems.length) {
    gsap.to(faqItems, {
      opacity: 1,
      y: 0,
      duration: 0.48,
      stagger: 0.08,
      delay: 0.18,
      ease: "power2.out",
      clearProps: "transform"
    });
  }
}

function initContactForm() {
  // 1. Kopiowanie adresu e-mail jednym kliknięciem
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.onclick = () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'kontakt@rafalklusek.pl';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      showToast(`${translations[currentLang].toast_email_copied} ${email}`, false);
    };
  }

  // 2. Interaktywne pigułki wyboru rodzaju projektu
  const topicPills = document.querySelectorAll('.topic-pill');
  const projectTypeInput = document.getElementById('projectTypeInput');

  function syncSelectedTopics() {
    const activeLabels = Array.from(topicPills)
      .filter(p => p.classList.contains('active'))
      .map(p => p.textContent.trim())
      .filter(Boolean);
    const value = activeLabels.length
      ? activeLabels.join(', ')
      : (currentLang === 'pl' ? 'Ogólne zapytanie' : 'General inquiry');
    if (projectTypeInput) projectTypeInput.value = value;
    return value;
  }

  topicPills.forEach(pill => {
    pill.onclick = () => {
      pill.classList.toggle('active');
      syncSelectedTopics();
    };
  });
  syncSelectedTopics();

  // 3. Rozwijany akordeon FAQ pod formularzem
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.onclick = () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(other => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    };
  });

  // 4. Obsługa formularza, licznika znaków i walidacji inline
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const nameInput = form.querySelector('#name');
  const emailInput = form.querySelector('#email');
  const msgInput = form.querySelector('#message');
  const consentInput = form.querySelector('#rodoConsent');
  const charCounter = document.getElementById('charCounter');
  const submitBtn = form.querySelector('.btn-submit');
  const submitBtnText = form.querySelector('.btn-submit-text');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function updateCharCounter() {
    if (!msgInput || !charCounter) return;
    const len = msgInput.value.length;
    const max = parseInt(msgInput.getAttribute('maxlength') || '500', 10);
    charCounter.textContent = `${len} / ${max}`;
    charCounter.classList.toggle('near-limit', len >= max * 0.84 && len < max);
    charCounter.classList.toggle('at-limit', len >= max);
  }

  function setFieldState(groupEl, isValid) {
    if (!groupEl) return isValid;
    groupEl.classList.toggle('has-error', !isValid);
    groupEl.classList.toggle('is-valid', isValid);
    return isValid;
  }

  function validateName() {
    const ok = Boolean(nameInput && nameInput.value.trim().length >= 2);
    return setFieldState(document.getElementById('groupName'), ok);
  }

  function validateEmail() {
    const val = emailInput ? emailInput.value.trim() : '';
    const ok = emailRegex.test(val);
    return setFieldState(document.getElementById('groupEmail'), ok);
  }

  function validateMessage() {
    const ok = Boolean(msgInput && msgInput.value.trim().length >= 10);
    return setFieldState(document.getElementById('groupMessage'), ok);
  }

  function validateConsent() {
    const ok = Boolean(consentInput && consentInput.checked);
    const group = document.getElementById('groupConsent');
    if (group) group.classList.toggle('has-error', !ok);
    return ok;
  }

  if (nameInput) {
    nameInput.onblur = validateName;
    nameInput.oninput = () => {
      if (document.getElementById('groupName')?.classList.contains('has-error') || nameInput.value.trim().length >= 2) {
        validateName();
      }
    };
  }

  if (emailInput) {
    emailInput.onblur = validateEmail;
    emailInput.oninput = () => {
      if (document.getElementById('groupEmail')?.classList.contains('has-error') || emailRegex.test(emailInput.value.trim())) {
        validateEmail();
      }
    };
  }

  if (msgInput) {
    msgInput.onblur = validateMessage;
    msgInput.oninput = () => {
      updateCharCounter();
      if (document.getElementById('groupMessage')?.classList.contains('has-error') || msgInput.value.trim().length >= 10) {
        validateMessage();
      }
    };
    updateCharCounter();
  }

  if (consentInput) {
    consentInput.onchange = validateConsent;
  }

  form.onsubmit = async (e) => {
    e.preventDefault();

    // Cicha blokada botów wypełniających ukryte pole honeypot (_gotcha)
    const gotchaInput = form.querySelector('input[name="_gotcha"]');
    if (gotchaInput && gotchaInput.value) {
      return;
    }

    const vName = validateName();
    const vEmail = validateEmail();
    const vMsg = validateMessage();
    const vConsent = validateConsent();

    if (!vName || !vEmail || !vMsg || !vConsent) {
      showToast(translations[currentLang].form_error, true);
      return;
    }

    const selectedTopics = syncSelectedTopics();
    const endpoint = form.getAttribute('action') || 'https://formspree.io/f/xwlojggq';
    const rawSubject = form.querySelector('#subject')?.value.trim() || '';
    const formData = new FormData(form);

    if (!rawSubject) {
      formData.set('subject', `Portfolio: ${selectedTopics}`);
    }

    if (submitBtnText) submitBtnText.textContent = translations[currentLang].form_sending;
    if (submitBtn) submitBtn.disabled = true;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        showToast(translations[currentLang].form_success, false);
        form.reset();
        form.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error', 'is-valid'));
        topicPills.forEach((p, idx) => p.classList.toggle('active', idx === 0));
        syncSelectedTopics();
        updateCharCounter();
      } else {
        showToast(translations[currentLang].form_send_error, true);
      }
    } catch (err) {
      showToast(translations[currentLang].form_send_error, true);
    } finally {
      if (submitBtnText) submitBtnText.textContent = translations[currentLang].form_submit;
      if (submitBtn) submitBtn.disabled = false;
    }
  };
}

