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

    hero_status: "Otwarty na współpracę i nowe projekty",
    hero_title: "Hej, mam na imię <span>Rafał</span>",
    hero_sub: "Grafik komputerowy & Web Designer",
    hero_desc: "Projektuję nowoczesne identyfikacje wizualne, grafikę użytkową oraz intuicyjne interfejsy cyfrowe. Łączę zmysł estetyczny z wiedzą z zakresu technologii internetowych, tworząc projekty, które realizują cele biznesowe.",
    hero_btn_gallery: "Zobacz galerię prac",
    hero_btn_contact: "Skontaktuj się",
    hero_spec_1: "Branding &amp; DTP",
    hero_spec_2: "UI/UX Design",
    hero_spec_3: "Ilustracja &amp; Motion",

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
    contact_panel_status: "Dostępny do nowych zleceń",
    contact_panel_title: "Porozmawiajmy o Twoim <span>projekcie</span>",
    contact_panel_sub: "Wolisz bezpośredni kontakt mailowy? Skopiuj adres jednym kliknięciem lub napisz do mnie przez wybrane medium społecznościowe.",
    contact_email_box_label: "Bezpośredni e-mail",
    contact_copy_btn: "Kopiuj",
    contact_loc_label: "Lokalizacja i tryb pracy",
    contact_loc_val: "Radom, Polska &middot; Praca zdalna (PL / UE)",
    contact_time_label: "Czas odpowiedzi",
    contact_time_val: "Zazwyczaj do 24 godzin (pn–pt)",
    toast_email_copied: "Skopiowano adres e-mail:",

    form_topic_label: "Czego dotyczy zapytanie?",
    topic_branding: "Branding &amp; Logo",
    topic_uiux: "UI/UX Design",
    topic_dtp: "Skład DTP &amp; Druk",
    topic_illustration: "Plakat &amp; Ilustracja",
    topic_other: "Inne zapytanie",

    form_name_label: "Imię i nazwisko",
    form_name_ph: "np. Jan Kowalski",
    form_email_label: "Adres e-mail",
    form_email_ph: "twoj@email.pl",
    form_phone_label: "Numer telefonu",
    form_phone_ph: "+48 000 000 000",
    form_subject_label: "Nazwa marki / Temat",
    form_subject_ph: "np. Rebranding kawiarni",
    form_msg_label: "Treść wiadomości",
    form_msg_ph: "Opisz krótko swój projekt, termin lub oczekiwania...",
    form_consent: "Wyrażam zgodę na przetwarzanie podanych danych osobowych w celu odpowiedzi na przesłane zapytanie kontaktowe (zgodnie z RODO).",
    err_name: "Podaj imię i nazwisko (min. 2 znaki).",
    err_email: "Podaj poprawny adres e-mail.",
    err_message: "Wpisz treść wiadomości (min. 10 znaków).",
    err_consent: "Zaznacz zgodę, aby wysłać wiadomość.",
    form_submit: "Wyślij wiadomość",
    form_sending: "Wysyłanie...",
    form_success: "Dziękuję za wiadomość! Odpowiem najszybciej jak to możliwe.",
    form_error: "Sprawdź podświetlone pola formularza.",
    form_send_error: "Wystąpił błąd podczas wysyłania. Spróbuj ponownie lub napisz bezpośrednio na e-mail.",

    faq_title: "Najczęściej zadawane <span>pytania</span>",
    faq_q1: "Jak przebiega proces współpracy nad projektem?",
    faq_a1: "Współpracę zaczynamy od krótkiego briefu i określenia celów wizerunkowych marki. Następnie przygotowuję wstępne koncepcje kierunku wizualnego, dopracowuję wybrany wariant w oparciu o Twoje uwagi i przekazuję komplet uporządkowanych plików produkcyjnych.",
    faq_q2: "W jakich formatach otrzymam gotowe pliki końcowe?",
    faq_a2: "W przypadku identyfikacji wizualnej i druku przekazuję pełny pakiet wektorowy oraz rastrowy (AI, EPS, PDF drukarski CMYK ze spadami, SVG oraz PNG/JPG). Projekty interfejsów UI/UX dostarczam jako uporządkowane pliki źródłowe Figma z biblioteką komponentów.",
    faq_q3: "Ile czasu zajmuje realizacja identyfikacji lub projektu UI?",
    faq_a3: "Pojedyncze materiały graficzne, plakaty lub druki akcydensowe powstają zazwyczaj w 3–5 dni roboczych. Kompleksowa identyfikacja wizualna z księgą znaku lub projekt aplikacji zajmuje średnio od 2 do 4 tygodni, w zależności od zakresu prac.",
    faq_q4: "Czy wycena projektu jest bezpłatna i niezobowiązująca?",
    faq_a4: "Tak — po krótkim opisaniu zakresu zlecenia w formularzu przygotowuję bezpłatną, przejrzystą wycenę wraz z proponowanym harmonogramem etapów przed rozpoczęciem prac projektowych.",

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
    modal_full_case_badge: "Rozbudowane Case Study",
    modal_overview_label: "Kontekst i założenia projektu",
    modal_challenge_label: "Cel i wyzwanie",
    modal_solution_label: "Rozwiązanie i zakres",
    modal_process_label: "Proces projektowy krok po kroku",
    modal_deliverables_label: "Zakres dostarczonych materiałów",
    modal_specs_label: "Specyfikacja techniczna i typografia",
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

    hero_status: "Available for freelance &amp; new projects",
    hero_title: "Hi, I'm <span>Rafał</span>",
    hero_sub: "Graphic Designer & Web Designer",
    hero_desc: "I design modern visual identities, graphic collaterals, and intuitive digital interfaces. I combine aesthetic sensibility with computer science knowledge to deliver effective design solutions.",
    hero_btn_gallery: "View Portfolio",
    hero_btn_contact: "Get in Touch",
    hero_spec_1: "Branding &amp; Print",
    hero_spec_2: "UI/UX Design",
    hero_spec_3: "Illustration &amp; Motion",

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
    contact_panel_status: "Available for new projects",
    contact_panel_title: "Let's discuss your <span>project</span>",
    contact_panel_sub: "Prefer direct email? Copy my address with one click or reach out through any of my social profiles below.",
    contact_email_box_label: "Direct Email",
    contact_copy_btn: "Copy",
    contact_loc_label: "Location &amp; Work Mode",
    contact_loc_val: "Radom, Poland &middot; Remote collaboration (EU / Worldwide)",
    contact_time_label: "Response Time",
    contact_time_val: "Usually within 24 hours (Mon–Fri)",
    toast_email_copied: "Copied email address:",

    form_topic_label: "What does your inquiry concern?",
    topic_branding: "Branding &amp; Logo",
    topic_uiux: "UI/UX Design",
    topic_dtp: "DTP &amp; Print",
    topic_illustration: "Poster &amp; Illustration",
    topic_other: "Other Inquiry",

    form_name_label: "Full Name",
    form_name_ph: "e.g. John Doe",
    form_email_label: "Email Address",
    form_email_ph: "your@email.com",
    form_phone_label: "Phone Number",
    form_phone_ph: "+48 000 000 000",
    form_subject_label: "Brand Name / Subject",
    form_subject_ph: "e.g. Coffee shop rebranding",
    form_msg_label: "Message",
    form_msg_ph: "Briefly describe your project, timeline, or expectations...",
    form_consent: "I consent to the processing of my personal data for the purpose of responding to this contact inquiry (GDPR compliant).",
    err_name: "Please enter your name (at least 2 characters).",
    err_email: "Please enter a valid email address.",
    err_message: "Please write a message (at least 10 characters).",
    err_consent: "Please accept the consent checkbox to send your message.",
    form_submit: "Send Message",
    form_sending: "Sending...",
    form_success: "Thank you for reaching out! I will reply as soon as possible.",
    form_error: "Please check the highlighted form fields.",
    form_send_error: "Could not send message. Please try again or email me directly.",

    faq_title: "Frequently Asked <span>Questions</span>",
    faq_q1: "How does the design collaboration process work?",
    faq_a1: "We start with a concise creative brief to define your goals and target audience. Next, I present initial visual directions, refine your chosen concept through structured feedback, and deliver a complete, organized package of production-ready files.",
    faq_q2: "What file formats will I receive upon completion?",
    faq_a2: "For branding and print, you receive a complete vector and raster package (AI, EPS, print-ready CMYK PDF with bleeds, SVG, and PNG/JPG). UI/UX deliverables are handed over as structured Figma files with reusable component libraries.",
    faq_q3: "How long does a branding or UI project typically take?",
    faq_a3: "Single posters or print collaterals usually take 3–5 business days. A comprehensive visual identity with a brand book or a full UI/UX interface typically takes 2 to 4 weeks depending on project scope.",
    faq_q4: "Is the project quote free and non-binding?",
    faq_a4: "Yes — once you share a brief outline of your needs in the form above, I prepare a free, transparent cost estimate and timeline proposal before any work begins.",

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
    modal_full_case_badge: "Extended Case Study",
    modal_overview_label: "Project Context & Brief",
    modal_challenge_label: "Challenge & Goal",
    modal_solution_label: "Solution & Deliverables",
    modal_process_label: "Design Process Step by Step",
    modal_deliverables_label: "Scope & Deliverables",
    modal_specs_label: "Technical & Typography Specs",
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
    toolsList: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop", "Prepress CMYK"],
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
      pl: "Atelier Oron — Ceramika & Obiekty (Koncepcja)",
      en: "Atelier Oron — Ceramics & Objects (Concept)"
    },
    shortDesc: {
      pl: "Kompleksowy system identyfikacji wizualnej dla pracowni ceramiki i obiektów wnętrzarskich Atelier Oron: geometryczny sygnet na siatce, 32-stronicowa księga znaku, hierarchia typograficzna oraz druki uszlachetniane miedzianą folią.",
      en: "Comprehensive visual identity system for Atelier Oron craft ceramics & interior objects studio: grid-constructed monogram, 32-page brand book, editorial typography, and copper foil-stamped stationery."
    },
    overview: {
      pl: "Atelier Oron to koncepcyjna pracownia autorskiej ceramiki kamionkowej oraz małych form rzeźbiarskich tworzonych w krótkich, numerowanych seriach dla architektów wnętrz i kolekcjonerów. Celem projektu było stworzenie dojrzałego języka wizualnego klasy premium, który unika ludowej dosłowności na rzecz architektonicznej precyzji, spokojnej typografii i wyczuwalnej pod palcami faktury naturalnych surowców.",
      en: "Atelier Oron is a conceptual studio producing small-batch stoneware ceramics and sculptural interior objects for architects and design collectors. The goal was to craft a quiet, architectural identity system that avoids rustic clichés in favor of geometric clarity, editorial typography, and tactile, uncoated paper textures."
    },
    challenge: {
      pl: "Głównym wyzwaniem było pogodzenie surowego, organicznego charakteru ręcznie toczonych naczyń z rygorystyczną dyscypliną współczesnego projektowania graficznego. Znak musiał zachowywać idealną czytelność zarówno jako mikro-stempel o średnicy 12 mm wyciskany w mokrej glinie na spodzie naczynia, jak i na wielkoformatowych materiałach wystawienniczych.",
      en: "The primary challenge lay in balancing the raw, organic imperfection of wheel-thrown stoneware with strict modernist graphic discipline. The mark needed to scale effortlessly from a 12 mm physical clay makers-mark stamp on vessel bases up to exhibition signage and collector catalogs."
    },
    solution: {
      pl: "Zaprojektowano heksagonalny monogram wpisany w siatkę izometryczną o stałej optycznej grubości kresek oraz zestawiono klasyczny szeryf o wysokim kontraście z nowoczesnym krojem bezszeryfowym. Całość skodyfikowano w 32-stronicowej Księdze Znaku i przełożono na zestaw druków akcydensowych oraz opakowań z niepowlekanych papierów bawełnianych z tłoczeniem wklęsłym i miedzianym hot-stampingiem.",
      en: "Constructed an isometric hexagonal monogram with optically balanced stroke weights paired with high-contrast serif and geometric sans typography. Codified the entire system in a 32-page Brand Book and prepared print-ready DTP production files featuring blind debossing and copper hot-foil stamping on uncoated cotton stocks."
    },
    processSteps: [
      {
        num: "01",
        title: {
          pl: "Analiza rynku i kierunek artystyczny",
          en: "Brand Audit & Art Direction"
        },
        desc: {
          pl: "Badanie europejskiego rynku pracowni rzemieślniczych i galerii obiektu, wyznaczenie archetypu marki oraz budowa tablic inspiracji opartych na zestawieniu matowego grafitu, surowego lnu i utlenionej miedzi.",
          en: "Benchmarked contemporary European craft ateliers, defined brand positioning, and curated tactile moodboards pairing matte charcoal, raw linen, and warm oxidized copper."
        }
      },
      {
        num: "02",
        title: {
          pl: "Konstrukcja sygnetu i warianty skali",
          en: "Grid Construction & Scalability"
        },
        desc: {
          pl: "Wykreślenie znaku na siatce geometrycznej z korektą optyczną narożników, wyznaczenie pola ochronnego (2x) oraz opracowanie trzech wersji responsywnych znaku (pełne logo, sygnet, pieczęć 12 mm).",
          en: "Drafted the hexagonal mark on an isometric construction grid with optical ink-trap refinements, clear-space rules (2x), and three responsive size lockups down to a 12 mm clay stamp."
        }
      },
      {
        num: "03",
        title: {
          pl: "Typografia i Księga Znaku (32 str.)",
          en: "Typography & 32-Page Brand Book"
        },
        desc: {
          pl: "Dobór pary krojów pisma, opracowanie siatek wielokolumnowych w Adobe InDesign oraz spisanie zasad użycia koloru, fotografii produktowej, kompozycji katalogowej i niedozwolonych modyfikacji.",
          en: "Established editorial font hierarchy and multi-column layouts in Adobe InDesign, documenting logo usage, color ratios, studio photography lighting, and misuse examples."
        }
      },
      {
        num: "04",
        title: {
          pl: "Prepress DTP i uszlachetnienia druku",
          en: "DTP Prepress & Print Finishes"
        },
        desc: {
          pl: "Przygotowanie zamkniętych plików produkcyjnych PDF/X-1a ze spadami 3 mm, separacją barw dodatkowych Pantone oraz wektorowymi maskami matryc do tłoczenia wklęsłego i złocenia folią.",
          en: "Prepared press-ready PDF/X-1a packages with 3 mm bleeds, Pantone spot separations, and dedicated vector die plates for blind debossing and metallic copper foil stamping."
        }
      }
    ],
    deliverables: [
      {
        pl: "Sygnet heksagonalny, logotyp podstawowy oraz warianty responsywne (w tym matryca stempla 12 mm do ceramiki)",
        en: "Hexagonal monogram, primary wordmark, and responsive lockups (including a 12 mm ceramic base stamp)"
      },
      {
        pl: "Kompletna Księga Znaku (32 strony, Adobe InDesign) z siatkami konstrukcyjnymi i zasadami kompozycji",
        en: "Comprehensive 32-page Brand Guidelines Book (Adobe InDesign) with construction grids and layout rules"
      },
      {
        pl: "Akcydensy: wizytówki 350 g/m², papier firmowy A4, koperty C5/DL oraz numerowane certyfikaty autentyczności",
        en: "Stationery suite: 350 gsm business cards, A4 letterhead, C5/DL envelopes, and numbered authenticity certificates"
      },
      {
        pl: "System opakowań: banderole papierowe, etykiety serii, zawieszki lniane oraz pudełka fasonowe z tektury",
        en: "Packaging system: belly bands, batch origin labels, linen hangtags, and custom rigid kraft gift boxes"
      },
      {
        pl: "Szablony komunikacji cyfrowej (karty kolekcji na Instagram, katalog PDF dla architektów wnętrz)",
        en: "Digital collateral templates (Instagram editorial carousels and lookbook PDF catalog for interior architects)"
      }
    ],
    techSpecs: [
      {
        label: { pl: "Para typograficzna", en: "Typeface Pairing" },
        value: { pl: "Cormorant Garamond (SemiBold) + Plus Jakarta Sans", en: "Cormorant Garamond (SemiBold) + Plus Jakarta Sans" }
      },
      {
        label: { pl: "Podłoża drukarskie", en: "Paper Substrates" },
        value: { pl: "Gmund Cotton Charcoal 350 g/m² · Keaykolour Natural 120 g/m²", en: "Gmund Cotton Charcoal 350 gsm · Keaykolour Natural 120 gsm" }
      },
      {
        label: { pl: "Uszlachetnienia", en: "Print Finishes" },
        value: { pl: "Hot-stamping (folia miedziana) + tłoczenie wklęsłe (debossing)", en: "Copper hot-foil stamping + blind debossing" }
      },
      {
        label: { pl: "Przestrzeń i prepress", en: "Color & Prepress" },
        value: { pl: "CMYK (FOGRA47 Uncoated) + Pantone 876 C · spady 3 mm", en: "CMYK (FOGRA47 Uncoated) + Pantone 876 C · 3 mm bleeds" }
      }
    ]
  },
  {
    id: 2,
    indexLabel: "02",
    year: "2025",
    category: "uiux",
    image: "images/projekt2.jpg",
    toolsList: ["Figma", "Auto Layout & Variables", "FigJam", "WCAG 2.1 AA"],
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
      pl: "TaskFlow SaaS — Projekt produktowy UI/UX",
      en: "TaskFlow SaaS — Product UI/UX Case Study"
    },
    shortDesc: {
      pl: "Projekt interfejsu mobilnego i systemu komponentów dla aplikacji do koordynacji zadań zespołowych, oparty na siatce 8pt, tokenach kolorystycznych i standardzie WCAG 2.1 AA.",
      en: "Mobile UI and tokenized component system for a team task coordination app, built on an 8pt spatial grid and validated against WCAG 2.1 AA accessibility standards."
    },
    overview: {
      pl: "TaskFlow to koncepcja mobilnej aplikacji produktywnościowej zaprojektowanej dla zwinnych zespołów kreatywnych i projektowych, które potrzebują błyskawicznego wglądu w przebieg sprintów, priorytety oraz obciążenie pracą bez wizualnego przeładowania znanego z korporacyjnych narzędzi. Główny nacisk położono na ergonomię obsługi jedną dłonią (strefa kciuka), redukcję bodźców poznawczych oraz natywny tryb ciemny ograniczający zmęczenie wzroku.",
      en: "TaskFlow is a mobile productivity concept tailored for agile creative and engineering teams seeking an immediate overview of sprints, priorities, and workload without enterprise tool bloat. The product design prioritizes one-handed thumb-zone ergonomics, low cognitive load, and a glare-free native dark mode."
    },
    challenge: {
      pl: "Kluczowym wyzwaniem było czytelne uporządkowanie wielowymiarowych informacji zadaniowych — terminów, flag priorytetów, podzadań oraz wykresów postępu sprintu — na niewielkim ekranie smartfona przy zachowaniu minimalnych pól dotykowych 44 × 44 px, wyraźnej hierarchii typograficznej oraz kontrastu zgodnego z normą WCAG 2.1 AA.",
      en: "The core challenge was condensing multi-layered task metadata—deadlines, priority flags, subtasks, and sprint velocity charts—onto compact mobile viewports while preserving visual breathing room, 44 × 44 px minimum touch targets, and strict WCAG 2.1 AA contrast compliance."
    },
    solution: {
      pl: "Wdrożono zasadę progresywnego ujawniania informacji (karty zadań rozwijane gestem), dolną nawigację w strefie naturalnego zasięgu kciuka oraz skalowalny Design System w Figmie oparty na zmiennych semantycznych (Figma Variables) i komponentach Auto Layout 5.0, zweryfikowany na interaktywnym prototypie obejmującym 28 ekranów.",
      en: "Engineered progressive disclosure task cards, bottom thumb-zone navigation, and a scalable Figma Design System powered by semantic color Variables and Auto Layout 5.0 components, validated across a 28-screen interactive prototype."
    },
    processSteps: [
      {
        num: "01",
        title: {
          pl: "Badania UX, persony i User Flow",
          en: "UX Research, Personas & User Flows"
        },
        desc: {
          pl: "Analiza barier użyteczności w popularnych aplikacjach typu Kanban/To-Do, opracowanie profili użytkowników oraz rozrysowanie ścieżek kluczowych zadań (tworzenie zadania, filtr sprintu) w FigJam.",
          en: "Analyzed usability friction points in existing Kanban/task apps, defined user personas, and mapped end-to-end task creation and sprint tracking flows in FigJam."
        }
      },
      {
        num: "02",
        title: {
          pl: "Makiety Lo-Fi i ergonomia strefy kciuka",
          en: "Wireframing & Thumb-Zone Ergonomics"
        },
        desc: {
          pl: "Budowa makiet szkieletowych niskiej szczegółowości z przeniesieniem najczęściej wykonywanych akcji (szybkie dodawanie, zmiana statusu, przełączanie widoków) do dolnej części ekranu.",
          en: "Built low-fidelity structural wireframes relocating primary actions—quick-add FAB, status swipe, and sprint filters—into the effortless one-handed bottom thumb zone."
        }
      },
      {
        num: "03",
        title: {
          pl: "Design System, siatka 8pt i tokeny UI",
          en: "Design System, 8pt Grid & Figma Tokens"
        },
        desc: {
          pl: "Zaprojektowanie biblioteki ponad 40 wielowariantowych komponentów (karty, przyciski, pierścienie postępu, pigułki priorytetów) osadzonych na siatce modularnej 8pt i tokenach kolorystycznych.",
          en: "Constructed a reusable library of 40+ multi-state components—buttons, task cards, velocity rings, priority badges—governed by an 8pt spatial grid and semantic color variables."
        }
      },
      {
        num: "04",
        title: {
          pl: "Prototyp interaktywny i audyt WCAG 2.1",
          en: "Interactive Prototype & WCAG 2.1 Audit"
        },
        desc: {
          pl: "Połączenie 28 ekranów Hi-Fi animacjami Smart Animate (gesty przesuwania kart, wysuwane panele dolne) oraz kontrola kontrastu wszystkich par tekst–tło powyżej wymaganego progu 4.5:1.",
          en: "Connected 28 high-fidelity screens with Smart Animate micro-interactions (swipe-to-complete, bottom sheets) and verified every text/surface pair above the 4.5:1 AA contrast threshold."
        }
      }
    ],
    deliverables: [
      {
        pl: "Architektura informacji, mapy podróży użytkownika oraz diagramy przepływów (User Flows w FigJam)",
        en: "Information architecture maps, user personas, and end-to-end User Flow diagrams in FigJam"
      },
      {
        pl: "Makiety szkieletowe (Lo-Fi Wireframes) oraz komplet 28 ekranów wysokiej szczegółowości (Hi-Fi UI)",
        en: "Structural Lo-Fi wireframes and a complete set of 28 high-fidelity mobile UI screens"
      },
      {
        pl: "Skalowalny Design System w Figmie (ponad 40 komponentów Auto Layout ze stanami interakcji)",
        en: "Scalable Figma Design System (40+ Auto Layout components with hover, active, disabled, and error states)"
      },
      {
        pl: "Klikalny prototyp mobilny z mikrointerakcjami (Smart Animate) gotowy do testów użyteczności",
        en: "Clickable interactive mobile prototype with Smart Animate transitions ready for usability testing"
      },
      {
        pl: "Specyfikacja wdrożeniowa dla programistów (Design Handoff: tokeny kolorów, rytm odstępów, siatki)",
        en: "Developer handoff documentation (semantic color tokens, 8pt spacing scale, and responsive constraints)"
      }
    ],
    techSpecs: [
      {
        label: { pl: "Typografia interfejsu", en: "UI Typography" },
        value: { pl: "Inter (Variable: Regular, Medium, SemiBold, Bold)", en: "Inter (Variable: Regular, Medium, SemiBold, Bold)" }
      },
      {
        label: { pl: "Siatka i ergonomia dotyku", en: "Grid & Touch Targets" },
        value: { pl: "Siatka modularna 8pt · 4 kolumny (margines 20 px) · min. 44 × 44 px", en: "8pt spatial grid · 4 columns (20 px margin) · min. 44 × 44 px targets" }
      },
      {
        label: { pl: "Standard dostępności", en: "Accessibility Standard" },
        value: { pl: "WCAG 2.1 poziom AA (współczynnik kontrastu 7.2:1 – 14.8:1)", en: "WCAG 2.1 Level AA (verified contrast ratios 7.2:1 – 14.8:1)" }
      },
      {
        label: { pl: "Architektura w Figmie", en: "Figma Architecture" },
        value: { pl: "Auto Layout 5.0 · Figma Variables (tokeny UI) · 28 ekranów prototypu", en: "Auto Layout 5.0 · Figma Variables (UI tokens) · 28 prototype screens" }
      }
    ]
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
      (namespace === 'galeria' && href.includes('galeria.html')) ||
      (namespace === 'form' && href.includes('formularz.html')) ||
      (namespace === 'omnie' && href.includes('omnie.html'))
    ) {
      link.classList.add('active');
    }
  });
}

/* ==========================================================================
   SLIDER (STRONA GŁÓWNA - PASEK POSTĘPU, PAUZA NA HOVER, KROPKI)
   ========================================================================== */
let sliderTween = null;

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

function initSlider() {
  stopSliderTimers();

  const showcase = document.getElementById('sliderShowcase');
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
      if (isHovered) {
        sliderTween.pause();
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

  const interactiveSelector = 'a, button, .filter-btn, .lang-switcher, .hamburger, .social-link, .modal-close, .modal-nav-btn, .modal-swatch, .cv-button, .topic-pill, .copy-email-btn, .consent-label, .faq-trigger';
  const textInputSelector = 'input:not([type="checkbox"]):not([type="radio"]), textarea';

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

    if (target.closest('.gallery-item, .slider-card') && (!related || !related.closest('.gallery-item, .slider-card'))) {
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

/* ==========================================================================
   ANIMACJE STRONY GŁÓWNEJ (GSAP)
   ========================================================================== */
function runIndexAnimations() {
  if (typeof gsap === 'undefined') return;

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
    prepareContactInitialState();
    initContactForm();
    initContactAnimations();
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
            stopSliderTimers();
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
            } else if (nextNamespace === 'form') {
              prepareContactInitialState();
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
