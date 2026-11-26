/**
 * script.js - Główny skrypt obsługujący:
 * 1. Płynne przejścia stron z biblioteką Barba.js
 * 2. System wielojęzyczności (PL / EN)
 * 3. Rotację prac (Slider) na stronie głównej
 * 4. Interaktywne okno modalne ze szczegółami w galerii prac
 * 5. Walidację i obsługę formularza kontaktowego z powiadomieniem Toast
 * 6. Responsywne menu nawigacyjne (Hamburger)
 */

/* ==========================================================================
   SŁOWNIK TŁUMACZEŃ (I18N)
   ========================================================================== */
const translations = {
  pl: {
    nav_home: "Strona główna",
    nav_gallery: "Galeria prac",
    nav_contact: "Formularz kontaktowy",
    nav_about: "O mnie",

    hero_title: "Hej, mam na imię <span>Rafał</span>",
    hero_sub: "Grafik komputerowy & Web Designer",
    hero_desc: "Projektuję nowoczesne identyfikacje wizualne, grafikę użytkową oraz intuicyjne interfejsy cyfrowe. Łączę zmysł estetyczny z wiedzą z zakresu technologii internetowych, tworząc projekty, które realizują cele biznesowe.",
    hero_btn_gallery: "Zobacz galerię prac",
    hero_btn_contact: "Skontaktuj się",

    slider_badge: "Projekt wyróżniony",

    gallery_title: "Galeria <span>prac</span>",
    gallery_desc: "Poniżej znajdziesz wybór moich realizacji z zakresu identyfikacji wizualnej, UI/UX oraz grafiki wydawniczej. Kliknij na dowolną pracę, aby poznać szczegóły projektu.",
    gallery_action: "Zobacz szczegóły &rarr;",
    gallery_action_text: "Case Study",
    gallery_featured_label: "Wyróżniony projekt",
    filter_all: "Wszystkie",
    filter_branding: "Branding & Druk",
    filter_uiux: "UI/UX Design",
    filter_illustration: "Ilustracja & Plakat",

    contact_title: "Formularz <span>kontaktowy</span>",
    contact_desc: "Masz pytania dotyczące moich prac, chcesz nawiązać współpracę lub zapytać o wycenę projektu? Wypełnij formularz – odpowiem najszybciej jak to możliwe.",
    form_name_label: "Imię i nazwisko",
    form_name_ph: "np. Jan Kowalski",
    form_email_label: "Adres e-mail",
    form_email_ph: "twoj@email.pl",
    form_phone_label: "Numer telefonu",
    form_phone_ph: "+48 000 000 000",
    form_subject_label: "Temat wiadomości",
    form_subject_ph: "np. Projekt logo i identyfikacji",
    form_msg_label: "Treść wiadomości",
    form_msg_ph: "Wpisz treść wiadomości...",
    form_submit: "Wyślij wiadomość",
    form_sending: "Wysyłanie...",
    form_success: "Dziękuję za wiadomość! Odpowiem najszybciej jak to możliwe.",
    form_error: "Proszę poprawnie wypełnić wszystkie wymagane pola.",

    about_title: "Kim <span>jestem</span>",
    about_p1: "Cześć! Nazywam się Rafał Klusek i jestem pasjonatem grafiki komputerowej oraz projektowania interfejsów użytkownika. Studiuję informatykę na Uniwersytecie Radomskim, co pozwala mi łączyć wrażliwość estetyczną ze zrozumieniem nowoczesnych technologii webowych.",
    about_p2: "Specjalizuję się w tworzeniu identyfikacji wizualnych, projektów graficznych do druku (DTP) oraz interfejsów aplikacji i stron internetowych (UI/UX). W każdym projekcie dbam o równowagę pomiędzy oryginalnym designem a wygodą użytkowania i dostępnością.",
    cv_title: "Pobierz moje CV",
    cv_desc: "Szczegółowy wykaz mojego doświadczenia, umiejętności oraz edukacji w dokumencie PDF.",
    cv_btn: "Pobierz CV",
    skills_title: "Umiejętności i <span>narzędzia</span>",
    social_title: "Media społecznościowe:",

    skill_ai_role: "Główne narzędzie",
    skill_ai_desc: "Grafika wektorowa, systemy identyfikacji wizualnej oraz precyzyjna konstrukcja znaków.",
    skill_ai_t1: "Logo &amp; Księga znaku",
    skill_ai_t2: "Ilustracja wektorowa",
    skill_ai_t3: "Typografia &amp; Ikony",

    skill_ps_role: "Główne narzędzie",
    skill_ps_desc: "Zaawansowana obróbka obrazu, fotomontaż artystyczny i fotorealistyczne wizualizacje.",
    skill_ps_t1: "Retusz &amp; Korekcja barw",
    skill_ps_t2: "Key Visual &amp; Plakat",
    skill_ps_t3: "Mockupy produktowe",

    skill_fg_role: "UI/UX &amp; Prototypy",
    skill_fg_desc: "Projektowanie czytelnych interfejsów webowych i mobilnych oraz skalowalnych komponentów.",
    skill_fg_t1: "Makiety &amp; User Flow",
    skill_fg_t2: "Design Systems",
    skill_fg_t3: "Prototypy &amp; WCAG 2.1",

    skill_id_role: "Skład DTP &amp; Druk",
    skill_id_desc: "Wielostronicowy skład publikacji wydawniczych oraz przygotowanie plików produkcyjnych.",
    skill_id_t1: "Katalogi &amp; Broszury",
    skill_id_t2: "Siatki typograficzne",
    skill_id_t3: "Prepress (CMYK / Spady)",

    skill_html_role: "Front-end &amp; RWD",
    skill_html_desc: "Przekładanie projektów wizualnych na semantyczny, szybki i w pełni responsywny kod.",
    skill_html_t1: "Flexbox &amp; CSS Grid",
    skill_html_t2: "Mobile-First (RWD)",
    skill_html_t3: "Semantyka &amp; Dostępność",

    skill_js_role: "Motion &amp; Interakcja",
    skill_js_desc: "Wzbogacanie interfejsów o płynne animacje, mikrointerakcje oraz nawigację bez przeładowań.",
    skill_js_t1: "Animacje GSAP",
    skill_js_t2: "Przejścia SPA (Barba.js)",
    skill_js_t3: "Mikrointerakcje UI",

    modal_client_label: "Klient / Typ",
    modal_year_label: "Rok realizacji",
    modal_tools_label: "Użyte narzędzia",
    modal_challenge_label: "Cel i wyzwanie",
    modal_solution_label: "Rozwiązanie i zakres",
    modal_palette_label: "Paleta barw projektu",
    modal_palette_hint: "Kliknij kolor, aby skopiować HEX",
    modal_prev_btn: "Poprzedni projekt",
    modal_next_btn: "Następny projekt",
    toast_color_copied: "Skopiowano kod koloru:",

    footer_text: "&copy; 2025 Rafał Klusek – Wszystkie prawa zastrzeżone. Praca dyplomowa inżynierska."
  },
  en: {
    nav_home: "Home",
    nav_gallery: "Portfolio",
    nav_contact: "Contact",
    nav_about: "About Me",

    hero_title: "Hi, I'm <span>Rafał</span>",
    hero_sub: "Graphic Designer & Web Designer",
    hero_desc: "I design modern visual identities, graphic collaterals, and intuitive digital interfaces. I combine aesthetic sensibility with computer science knowledge to deliver effective design solutions.",
    hero_btn_gallery: "View Portfolio",
    hero_btn_contact: "Get in Touch",

    slider_badge: "Featured Project",

    gallery_title: "Project <span>Portfolio</span>",
    gallery_desc: "Below is a curated selection of my work across visual identity, UI/UX, and print media. Click on any project card to view the detailed case study.",
    gallery_action: "View details &rarr;",
    gallery_action_text: "Case Study",
    gallery_featured_label: "Featured Project",
    filter_all: "All Projects",
    filter_branding: "Branding & Print",
    filter_uiux: "UI/UX Design",
    filter_illustration: "Illustration & Poster",

    contact_title: "Contact <span>Form</span>",
    contact_desc: "Have an inquiry, want to discuss a project or start collaboration? Fill out the form below and I will get back to you as soon as possible.",
    form_name_label: "Full Name",
    form_name_ph: "e.g. John Doe",
    form_email_label: "Email Address",
    form_email_ph: "your@email.com",
    form_phone_label: "Phone Number",
    form_phone_ph: "+48 000 000 000",
    form_subject_label: "Subject",
    form_subject_ph: "e.g. Logo & Branding project",
    form_msg_label: "Message",
    form_msg_ph: "Write your message here...",
    form_submit: "Send Message",
    form_sending: "Sending...",
    form_success: "Thank you for reaching out! I will reply as soon as possible.",
    form_error: "Please fill in all required fields correctly.",

    about_title: "Who <span>I Am</span>",
    about_p1: "Hi! My name is Rafał Klusek. I am a passionate graphic designer and UI/UX enthusiast. Studying computer science at University of Radom allows me to bridge visual creativity with solid technical web development knowledge.",
    about_p2: "I specialize in brand identity design, print publications (DTP), and digital interfaces (UI/UX). In every project, I prioritize aesthetics, user experience, and accessibility standards.",
    cv_title: "Download My Resume",
    cv_desc: "Comprehensive breakdown of my professional background, skills, and education in PDF format.",
    cv_btn: "Download CV",
    skills_title: "Skills & <span>Software</span>",
    social_title: "Social profiles:",

    skill_ai_role: "Core Tool",
    skill_ai_desc: "Vector graphics, visual identity systems, and geometric logo mark construction.",
    skill_ai_t1: "Logo &amp; Brand Book",
    skill_ai_t2: "Vector Illustration",
    skill_ai_t3: "Typography &amp; Iconography",

    skill_ps_role: "Core Tool",
    skill_ps_desc: "Advanced image editing, creative compositing, and photorealistic product visuals.",
    skill_ps_t1: "Retouching &amp; Color Grading",
    skill_ps_t2: "Key Visuals &amp; Posters",
    skill_ps_t3: "Product Mockups",

    skill_fg_role: "UI/UX &amp; Prototyping",
    skill_fg_desc: "Designing intuitive web and mobile interfaces backed by scalable component libraries.",
    skill_fg_t1: "Wireframes &amp; User Flows",
    skill_fg_t2: "Design Systems",
    skill_fg_t3: "Prototypes &amp; WCAG 2.1",

    skill_id_role: "DTP &amp; Print Media",
    skill_id_desc: "Multi-page editorial layout and print-ready prepress file preparation.",
    skill_id_t1: "Catalogs &amp; Brochures",
    skill_id_t2: "Typographic Grids",
    skill_id_t3: "Prepress (CMYK / Bleeds)",

    skill_html_role: "Front-end &amp; RWD",
    skill_html_desc: "Translating visual concepts into semantic, fast, and responsive web layouts.",
    skill_html_t1: "Flexbox &amp; CSS Grid",
    skill_html_t2: "Mobile-First (RWD)",
    skill_html_t3: "Semantics &amp; Accessibility",

    skill_js_role: "Motion &amp; Interaction",
    skill_js_desc: "Enriching interfaces with fluid animations, micro-interactions, and SPA transitions.",
    skill_js_t1: "GSAP Animations",
    skill_js_t2: "SPA Transitions (Barba.js)",
    skill_js_t3: "UI Micro-interactions",

    modal_client_label: "Client / Type",
    modal_year_label: "Year",
    modal_tools_label: "Tools Used",
    modal_challenge_label: "Challenge & Goal",
    modal_solution_label: "Solution & Deliverables",
    modal_palette_label: "Project Color Palette",
    modal_palette_hint: "Click swatch to copy HEX",
    modal_prev_btn: "Previous Project",
    modal_next_btn: "Next Project",
    toast_color_copied: "Copied HEX color:",

    footer_text: "&copy; 2025 Rafał Klusek – All rights reserved. Engineering diploma project."
  }
};

/* ==========================================================================
   BAZA PROJEKTÓW DO GALERII I OKIENKA MODALNEGO
   ========================================================================== */
const projectsData = [
  {
    id: 1,
    indexLabel: "01",
    year: "2025",
    category: "branding",
    image: "images/projekt1.jpg",
    toolsList: ["Adobe Illustrator", "InDesign", "Photoshop"],
    palette: [
      { hex: "#1C1B19", name: { pl: "Grafitowy papier", en: "Matte Charcoal" } },
      { hex: "#C87D55", name: { pl: "Miedziana folia", en: "Copper Foil" } },
      { hex: "#EAE3D5", name: { pl: "Bawełna kremowa", en: "Cotton Cream" } },
      { hex: "#8A8277", name: { pl: "Surowy len", en: "Natural Linen" } }
    ],
    tag: {
      pl: "Branding & Druk",
      en: "Branding & Print"
    },
    title: {
      pl: "Identyfikacja wizualna marki rzemieślniczej",
      en: "Artisan Brand Visual Identity"
    },
    client: {
      pl: "Atelier Oron (Koncepcja)",
      en: "Atelier Oron (Concept)"
    },
    shortDesc: {
      pl: "Kompleksowy projekt identyfikacji wizualnej: logo, księga znaku, typografia oraz materiały drukowane.",
      en: "Comprehensive brand identity system: logo mark, brand book, typography, and printed collateral."
    },
    challenge: {
      pl: "Stworzenie ponadczasowego systemu wizualnego dla rzemieślniczego studia projektowego, który połączy geometryczną dyscyplinę znaku z szlachetnością naturalnych papierów barwionych w masie.",
      en: "Crafting a timeless identity system for an artisan studio that marries geometric logo construction precision with the tactile warmth of uncoated cotton and linen papers."
    },
    solution: {
      pl: "Opracowano sygnet heksagonalny wykreślony na siatce konstrukcyjnej, księgę znaku, dobór krojów pisma oraz komplet druków akcydensowych uszlachetnianych tłoczeniem i miedzianą folią (hot-stamping).",
      en: "Delivered a grid-constructed hexagonal monogram, full brand guidelines, editorial typography pairing, and a complete stationery suite finished with blind debossing and copper hot-foil stamping."
    }
  },
  {
    id: 2,
    indexLabel: "02",
    year: "2025",
    category: "uiux",
    image: "images/projekt2.jpg",
    toolsList: ["Figma", "Design System", "FigJam"],
    palette: [
      { hex: "#13151C", name: { pl: "Głęboki obsydian", en: "Deep Obsidian" } },
      { hex: "#F23535", name: { pl: "Karmazynowy akcent", en: "Crimson Accent" } },
      { hex: "#6366F1", name: { pl: "Indygo analityczne", en: "Analytics Indigo" } },
      { hex: "#F8FAFC", name: { pl: "Czysta biel UI", en: "Crisp UI White" } }
    ],
    tag: {
      pl: "UI/UX Design",
      en: "UI/UX Design"
    },
    title: {
      pl: "Interfejs aplikacji mobilnej TaskFlow",
      en: "TaskFlow Mobile App Interface"
    },
    client: {
      pl: "Projekt autorski UI/UX",
      en: "Personal UI/UX Case Study"
    },
    shortDesc: {
      pl: "Projekt interfejsu aplikacji do zarządzania zadaniami z naciskiem na prostotę i dostępność WCAG.",
      en: "Productivity application UI design prioritizing simplicity, usability, and WCAG accessibility standards."
    },
    challenge: {
      pl: "Zaprojektowanie mobilnego narzędzia do koordynacji pracy zespołowej, które eliminuje przeładowanie informacyjne i pozostaje czytelne podczas wielogodzinnej pracy w trybie ciemnym.",
      en: "Designing a team productivity mobile interface that eliminates cognitive overload while maintaining effortless legibility during extended dark-mode usage."
    },
    solution: {
      pl: "Przygotowano architekturę informacji (User Flow), bibliotekę komponentów Auto Layout w Figmie oraz interaktywny prototyp zweryfikowany pod kątem kontrastu WCAG 2.1 na poziomie AA.",
      en: "Built complete user flows, a tokenized Figma Auto Layout component library, data visualization widgets, and an interactive prototype validated against WCAG 2.1 AA contrast ratios."
    }
  },
  {
    id: 3,
    indexLabel: "03",
    year: "2024",
    category: "illustration",
    image: "images/projekt3.jpg",
    toolsList: ["Adobe Photoshop", "Illustrator", "Wacom"],
    palette: [
      { hex: "#0E0E10", name: { pl: "Tusz drukarski", en: "Print Ink Black" } },
      { hex: "#E52B20", name: { pl: "Cynober", en: "Vermilion Red" } },
      { hex: "#F3921F", name: { pl: "Bursztynowy oranż", en: "Warm Amber" } },
      { hex: "#EFECE4", name: { pl: "Biel galeryjna", en: "Gallery Off-White" } }
    ],
    tag: {
      pl: "Ilustracja & Plakat",
      en: "Illustration & Poster"
    },
    title: {
      pl: "Seria plakatów i ilustracji kulturalnych",
      en: "Cultural Poster & Illustration Series"
    },
    client: {
      pl: "Synapse Art Festival",
      en: "Synapse Art Festival"
    },
    shortDesc: {
      pl: "Seria plakatów łączących digital painting z nowoczesną typografią geometryczną.",
      en: "A series of cultural event posters bridging digital painting with modernist geometric typography."
    },
    challenge: {
      pl: "Przełożenie dynamicznego brzmienia muzyki elektronicznej i sztuki generatywnej na wyrazisty język wizualny wielkoformatowych plakatów ekspozycyjnych.",
      en: "Translating the organic energy of electronic music and contemporary installation art into a striking large-format print poster series."
    },
    solution: {
      pl: "Zestawiono rygorystyczną szwajcarską siatkę typograficzną z organicznymi, malarskimi formami cyfrowymi. Pliki przygotowano w profilu pod wielkoformatowy druk pigmentowy B1.",
      en: "Juxtaposed strict Swiss modernist typographic grids against fluid, hand-painted digital forms, prepared for archival B1 pigment printing."
    }
  },
  {
    id: 4,
    indexLabel: "04",
    year: "2025",
    category: "branding",
    image: "images/projekt4.jpg",
    toolsList: ["Adobe Illustrator", "Dimension", "Photoshop"],
    palette: [
      { hex: "#1B2E24", name: { pl: "Leśna zieleń", en: "Forest Espresso" } },
      { hex: "#C8623B", name: { pl: "Terakota Huila", en: "Origin Terracotta" } },
      { hex: "#CFA058", name: { pl: "Złoto palenia", en: "Roasted Gold" } },
      { hex: "#E4DEC9", name: { pl: "Krem owsiany", en: "Oat Cream" } }
    ],
    tag: {
      pl: "Branding & Druk",
      en: "Branding & Print"
    },
    title: {
      pl: "Branding i opakowania kawiarni specialty Aura",
      en: "Aura Specialty Coffee Branding & Packaging"
    },
    client: {
      pl: "Palarnia rzemieślnicza Aura",
      en: "Aura Specialty Roasters"
    },
    shortDesc: {
      pl: "Projekt spójnego systemu wizualnego oraz serii opakowań kaw specialty z recyklingowalnych materiałów.",
      en: "Visual identity design and sustainable packaging system for a specialty craft coffee roastery."
    },
    challenge: {
      pl: "Zaprojektowanie systemu etykiet dla kilkunastu kaw jednorodnych (single origin), który ułatwi klientom natychmiastowe rozróżnienie profilu sensorycznego i regionu pochodzenia ziaren.",
      en: "Creating a scalable packaging architecture for single-origin coffees that lets customers instantly distinguish flavor profiles and growing regions on retail shelves."
    },
    solution: {
      pl: "Stworzono wyrazisty logotyp, geometryczny kod barwny etykiet dopasowany do regionów (Etiopia, Kolumbia) oraz wizualizacje 3D ekologicznych, matowych opakowań typu doypack i kubków.",
      en: "Developed bold editorial wordmark, geometric color-coded origin labels, and photorealistic 3D studio mockups across recyclable matte pouches and takeaway cups."
    }
  },
  {
    id: 5,
    indexLabel: "05",
    year: "2025",
    category: "uiux",
    image: "images/projekt5.jpg",
    toolsList: ["Figma", "Design Tokens", "Prototyping"],
    palette: [
      { hex: "#0F172A", name: { pl: "Granat łupkowy", en: "Slate Navy" } },
      { hex: "#38BDF8", name: { pl: "Błękit cyjanowy", en: "Analytics Cyan" } },
      { hex: "#A855F7", name: { pl: "Fiolet akcentowy", en: "Electric Violet" } },
      { hex: "#E2E8F0", name: { pl: "Jasny interfejs", en: "Soft Ice Text" } }
    ],
    tag: {
      pl: "UI/UX Design",
      en: "UI/UX Design"
    },
    title: {
      pl: "Platforma e-learningowa EduSphere",
      en: "EduSphere E-Learning Dashboard"
    },
    client: {
      pl: "Startup EduTech",
      en: "EduTech Startup"
    },
    shortDesc: {
      pl: "Projekt responsywnego interfejsu panelu edukacyjnego dla studentów i wykładowców z systemem analitycznym.",
      en: "Responsive web portal and analytics dashboard tailored for remote university education and students."
    },
    challenge: {
      pl: "Uporządkowanie złożonych statystyk postępów w nauce, harmonogramów kursów i modułów wideo w przejrzystym, nieprzytłaczającym panelu webowym.",
      en: "Structuring complex student analytics, course schedules, and video modules into a calm, scannable web dashboard without visual clutter."
    },
    solution: {
      pl: "Opracowano modularny układ kart z czytelnie skontrastowanymi wykresami postępów, spójną nawigację boczną oraz zestaw tokenów kolorystycznych i typograficznych w Figmie.",
      en: "Designed a modular bento-style dashboard with high-contrast cyan/violet progress charts, streamlined sidebar navigation, and reusable Figma design tokens."
    }
  },
  {
    id: 6,
    indexLabel: "06",
    year: "2024",
    category: "illustration",
    image: "images/projekt6.jpg",
    toolsList: ["Adobe Illustrator", "Photoshop", "Procreate"],
    palette: [
      { hex: "#141413", name: { pl: "Czerń taśmy 35mm", en: "35mm Film Black" } },
      { hex: "#D93228", name: { pl: "Czerwień kinowa", en: "Cinema Crimson" } },
      { hex: "#D6AE60", name: { pl: "Snop reflektora", en: "Projector Gold" } },
      { hex: "#F0EFEA", name: { pl: "Srebro halogenowe", en: "Silver Halide" } }
    ],
    tag: {
      pl: "Ilustracja & Plakat",
      en: "Illustration & Poster"
    },
    title: {
      pl: "Festiwal filmowy Kinematograf",
      en: "Kinematograf Film Festival Poster Series"
    },
    client: {
      pl: "Festiwal Filmów Niezależnych",
      en: "Independent Cinema Festival"
    },
    shortDesc: {
      pl: "Cykl eksperymentalnych plakatów z autorskimi wektorowymi ilustracjami i typografią kinową.",
      en: "Experimental poster cycle pairing custom conceptual vector illustrations with cinematic typography."
    },
    challenge: {
      pl: "Zbudowanie nastrojowej, intrygującej oprawy wizualnej jesiennego przeglądu kina autorskiego, wyróżniającej się w przestrzeni miejskiej po zmroku.",
      en: "Establishing an atmospheric visual identity for an autumn independent film festival capable of standing out in illuminated street citylights at dusk."
    },
    solution: {
      pl: "Zaprojektowano serię plakatów opartą na geometrycznych przecięciach snopów światła projektora, motywie perforacji taśmy 35 mm i analogowym ziarnie. Zaadaptowano projekt na citylighty i druk.",
      en: "Created a conceptual vector poster series built around intersecting projector light beams, 35mm film strip geometry, and analog grain, adapted for citylight billboards."
    }
  }
];

/* ==========================================================================
   STAN APLIKACJI
   ========================================================================== */
let currentLang = localStorage.getItem('portfolio_lang') || 'pl';
let sliderInterval = null;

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
  if (sliderCaption || sliderTag) {
    const sliderImg = document.getElementById('introImage');
    const currentSrc = sliderImg ? sliderImg.getAttribute('src') : null;
    const currentProject = projectsData.find(p => p.image === currentSrc) || projectsData[0];
    if (currentProject) {
      if (sliderCaption) sliderCaption.textContent = currentProject.title[lang];
      if (sliderTag) sliderTag.textContent = currentProject.tag[lang];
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
      (namespace === 'galeria' && href.includes('galeria.html')) ||
      (namespace === 'form' && href.includes('formularz.html')) ||
      (namespace === 'omnie' && href.includes('omnie.html'))
    ) {
      link.classList.add('active');
    }
  });
}

/* ==========================================================================
   SLIDER (STRONA GŁÓWNA)
   ========================================================================== */
function initSlider() {
  if (sliderInterval) {
    clearInterval(sliderInterval);
    sliderInterval = null;
  }

  const sliderImg = document.getElementById('introImage');
  const sliderCaption = document.getElementById('sliderCaption');
  const sliderTag = document.getElementById('sliderTag');
  if (!sliderImg) return;

  let currentIndex = 0;

  function updateSlide(index, isInitial = false) {
    const project = projectsData[index];
    if (!project) return;

    if (isInitial) {
      sliderImg.src = project.image;
      sliderImg.style.opacity = '1';
      if (sliderCaption) {
        sliderCaption.textContent = project.title[currentLang];
      }
      if (sliderTag) {
        sliderTag.textContent = project.tag[currentLang];
      }
      return;
    }

    sliderImg.style.opacity = '0';
    setTimeout(() => {
      sliderImg.src = project.image;
      if (sliderCaption) {
        sliderCaption.textContent = project.title[currentLang];
      }
      if (sliderTag) {
        sliderTag.textContent = project.tag[currentLang];
      }
      sliderImg.style.opacity = '1';
    }, 250);
  }

  // Pierwsze ustawienie - natychmiastowe bez ściemniania
  updateSlide(0, true);

  sliderInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % projectsData.length;
    updateSlide(currentIndex);
  }, 4000);
}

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
  const modalClient = document.getElementById('modalClient');
  const modalYear = document.getElementById('modalYear');
  const modalTools = document.getElementById('modalTools');
  const modalChallenge = document.getElementById('modalChallenge');
  const modalSolution = document.getElementById('modalSolution');
  const modalPalette = document.getElementById('modalPalette');
  const modalNavPos = document.getElementById('modalNavPos');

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

  if (modalChallenge && project.challenge) {
    modalChallenge.textContent = project.challenge[currentLang];
  }
  if (modalSolution && project.solution) {
    modalSolution.textContent = project.solution[currentLang];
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
      if (item) {
        const id = parseInt(item.getAttribute('data-project-id'), 10);
        const project = projectsData.find(p => p.id === id);
        openModal(project);
      }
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
}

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

  const interactiveSelector = 'a, button, .filter-btn, .lang-switcher, .hamburger, .social-link, .modal-close, .modal-nav-btn, .modal-swatch, .cv-button';

  // Reakcja na interaktywne elementy (delegacja zdarzeń na document)
  document.addEventListener('mouseover', (e) => {
    const target = e.target;
    if (!target) return;

    if (target.closest('.gallery-item, .slider-card')) {
      follower.classList.remove('cursor-hover', 'cursor-text');
      dot.classList.remove('cursor-hover');
      follower.classList.add('cursor-view');
      dot.style.opacity = '0';
      if (cursorLabel) {
        cursorLabel.textContent = currentLang === 'en' ? 'VIEW' : 'ZOBACZ';
      }
    } else if (target.closest('input, textarea')) {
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

    if (target.closest('.gallery-item, .slider-card') && (!related || !related.closest('.gallery-item, .slider-card'))) {
      follower.classList.remove('cursor-view');
      dot.style.opacity = '1';
      if (cursorLabel) cursorLabel.textContent = '';
    } else if (target.closest('input, textarea') && (!related || !related.closest('input, textarea'))) {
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

function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.onsubmit = (e) => {
    e.preventDefault();

    const name = form.querySelector('#name')?.value.trim();
    const email = form.querySelector('#email')?.value.trim();
    const message = form.querySelector('#message')?.value.trim();
    const submitBtn = form.querySelector('.btn-submit');

    // Walidacja
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name || !email || !message || !emailRegex.test(email)) {
      showToast(translations[currentLang].form_error, true);
      return;
    }

    // Symulacja wysyłania wiadomości
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = translations[currentLang].form_sending;
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
      showToast(translations[currentLang].form_success, false);
      form.reset();
    }, 800);
  };
}

/* ==========================================================================
   ANIMACJE STRONY GŁÓWNEJ (GSAP)
   ========================================================================== */
function runIndexAnimations() {
  if (typeof gsap === 'undefined') return;

  const introText = document.querySelector('.intro-text');
  const introImage = document.querySelector('.intro-image');
  if (!introText || !introImage) return;

  // Zatrzymujemy jakiekolwiek trwające tweens, by uniknąć konfliktów i przyciemnienia
  gsap.killTweensOf(['.intro-text', '.intro-subtitle', '.intro-cta', '.intro-image']);

  // Reset styli inline
  gsap.set(['.intro-text', '.intro-subtitle', '.intro-cta', '.intro-image'], {
    clearProps: 'all'
  });

  const tl = gsap.timeline({ defaults: { duration: 0.65, ease: "power2.out" } });

  tl.fromTo(introText,
    { x: -30, opacity: 0 },
    { x: 0, opacity: 1 }
  )
  .fromTo('.intro-subtitle',
    { y: 15, opacity: 0 },
    { y: 0, opacity: 1 },
    "-=0.35"
  )
  .fromTo('.intro-cta',
    { y: 15, opacity: 0 },
    { y: 0, opacity: 1 },
    "-=0.3"
  )
  .fromTo(introImage,
    { x: 30, opacity: 0, scale: 0.96 },
    { x: 0, opacity: 1, scale: 1 },
    "-=0.45"
  );
}
window.runIndexAnimations = runIndexAnimations;

/* ==========================================================================
   ANIMACJE SEKCJI UMIEJĘTNOŚCI I NARZĘDZI (PODSTRONA "O MNIE")
   ========================================================================== */
let skillsObserver = null;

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

/* ==========================================================================
   BARBA.JS - ANIMACJE PRZEJŚĆ I ZARZĄDZANIE WIDOKAMI
   ========================================================================== */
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
  } else if (namespace === 'form') {
    initContactForm();
  } else if (namespace === 'omnie') {
    prepareSkillsInitialState();
    initSkillsAnimations();
  }
}

// Inicjalizacja biblioteki Barba.js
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
            if (skillsObserver) {
              skillsObserver.disconnect();
              skillsObserver = null;
            }

            // Resetujemy stany kursora na czas przejścia strony
            const dot = document.getElementById('cursorDot');
            const follower = document.getElementById('cursorFollower');
            const label = document.getElementById('cursorLabel');
            if (follower) follower.classList.remove('cursor-hover', 'cursor-view', 'cursor-text', 'cursor-active');
            if (dot) {
              dot.classList.remove('cursor-hover');
              dot.style.opacity = '1';
            }
            if (label) label.textContent = '';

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

            if (nextNamespace === 'omnie') {
              prepareSkillsInitialState();
            } else if (nextNamespace === 'galeria') {
              prepareGalleryInitialState();
            }

            // 4. Odsłaniamy nową stronę - kurtyna zwija się w górę
            await pageTransitionOut();

            // 5. Po odsłonięciu odpalamy animacje i skrypty widoku
            if (nextNamespace === 'home') {
              initSlider();
              init3DTiltEffect();
              runIndexAnimations();
            } else if (nextNamespace === 'galeria') {
              initGalleryFilters();
              initGalleryModals();
              init3DTiltEffect();
              initGalleryEntrance();
            } else if (nextNamespace === 'form') {
              initContactForm();
            } else if (nextNamespace === 'omnie') {
              initSkillsAnimations();
            }
          }
        }
      ]
    });
  }
});
