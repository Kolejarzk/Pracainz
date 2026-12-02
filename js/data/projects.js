/**
 * js/data/projects.js
 * Baza danych 6 autorskich projektów graficznych oraz rozbudowanych opracowań
 * Case Study (etapy procesu 01-04, deliverables, specyfikacje, palety HEX).
 */

/* ==========================================================================
   BAZA PROJEKTÓW DO GALERII I OKIENKA MODALNEGO
   ========================================================================== */
const projectsData = [
  {
    id: 1,
    indexLabel: "01",
    year: "2025",
    category: "branding",
    caseStudyUrl: "case-study.html",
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

