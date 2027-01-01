/* ==========================================================================
   projects.data.js — the only file you edit to add or change a project.
   ==========================================================================

   The home page roadmap and tools.html are both built from this list.
   Add a project = add one object below. Order here = order on the page.

   FIELDS
     id        short slug. Also the anchor: index.html#project-<id>
     status    'live' | 'wip' | 'concept' | 'playable' | 'new' | 'free' | 'testing' | 'design' | 'sketch' | 'open'
               Labels and colours live in projects.render.js.
     featured  true  → large roadmap card in its area
               false → small card
     group     'robotics' | 'games' | 'tools' | 'design' | 'archive'
               robotics/games/tools → large cards per area (home + tools.html)
               design   → small cards ("3D-Design")
               archive  → "Archiv & Projekthistorie" (tools.html#archiv)
     link      optional. Page with more detail ("Learn more").
     image     optional. { src, w, h, alt: { de, en } }
     build     optional. "Build it yourself" — files, repo, print PDF.
               { href, label?: { de, en } }
     buy       optional. "Buy it ready-made".
               { href, label?: { de, en } }
     gallery   optional. More pictures under the card (tools.html and home).
               [{ src, w, h, alt: { de, en }, caption?: { de, en } }]
     demo      optional. "Try it" — something that runs in the browser.
               { href, label: { de, en } }
     follow    optional. Extra link, e.g. updates on YouTube.
               { href, label: { de, en } }
     actions   optional, legacy. Free-form buttons for tools.html cards.
     de / en   title, tagline (one line), text, facts (short chips),
               timeline [{ state: 'done' | 'now' | 'next', text }]

   LINKS NOT KNOWN YET
     Use an href starting with "#TODO-". The button renders greyed out
     with "soon", and `grep -rn "#TODO" .` lists everything still open.
*/

/* art: optional black-and-white drawing (img/art-*.svg). Shown instead of
   image on the home page and the cards; image (render, cover, screenshot)
   then appears as the first detail picture on tools.html and stays in the
   3D gallery. Every project on the home page has a drawing. */
window.OH_PROJECTS = [

  /* ---------------------------------------------------------------- */
  {
    id: 'yusu',
    status: 'wip',
    link: 'yusu.html',
    group: 'robotics',
    featured: true,
    image: {
      src: 'img/yusu-head-render.jpg',
      w: 1600, h: 1200,
      alt: {
        de: 'Render des Roboterkopfs: weiße Low-Poly-Schale, dunkles Visier, dahinter leuchten blaue Augen und ein LED-Mund, auf einem schwarzen Ständer',
        en: 'Render of the robot head: white low-poly shell, dark visor with glowing blue eyes and an LED mouth behind it, on a black stand'
      }
    },
    /* Current state: shown above the older pictures, only on tools.html.
       Videos are short clips without sound; the still is the poster frame. */
    now: {
      title: { de: 'Aktueller Stand · November 2026', en: 'Current state · November 2026' },
      items: [
        {
          src: 'img/yusu-now-0820.jpg', w: 1050, h: 1400,
          caption: { de: 'Der Kopf mit Elektronik auf der Werkbank', en: 'The head with its electronics on the bench' },
          alt: {
            de: 'Weißer Low-Poly-Roboterkopf auf der Werkbank, im Gesicht ein Display mit zwei leuchtend blauen Augen, dahinter Lötstation und Werkzeugwand',
            en: 'White low-poly robot head on the workbench, a display with two glowing blue eyes in its face, soldering station and tool wall behind it'
          }
        },
        {
          video: 'img/yusu-video-face.mp4', poster: 'img/yusu-video-face.jpg', w: 540, h: 960,
          caption: { de: 'Augen und LED-Mund im ersten Test', en: 'Eyes and LED mouth in a first test' },
          alt: {
            de: 'Video: Der Roboterkopf auf seinem Ständer, die Augen wechseln den Ausdruck, der Mund leuchtet auf',
            en: 'Video: the robot head on its stand, the eyes change expression and the mouth lights up'
          }
        },
        {
          video: 'img/yusu-video-blush.mp4', poster: 'img/yusu-video-blush.jpg', w: 540, h: 960,
          caption: { de: 'Verlegen – mit roten Wangen', en: 'Bashful – with blushing cheeks' },
          alt: {
            de: 'Video: Der Roboterkopf im violetten Licht, die Augen werden zu Halbmonden mit roten Wangen',
            en: 'Video: the robot head in violet light, the eyes turn into crescents with blushing cheeks'
          }
        },
        {
          src: 'img/yusu-now-0819.jpg', w: 1050, h: 1400,
          caption: { de: 'Offen: Display, Platinen und Kabel im Kopf', en: 'Opened up: display, boards and wiring inside the head' },
          alt: {
            de: 'Aufgeklappte weiße Kopfschale auf der Silikonmatte, innen Platinen und rote und schwarze Kabel',
            en: 'Opened white head shell on the silicone mat, boards and red and black wires inside'
          }
        },
        {
          video: 'img/yusu-video-visor.mp4', poster: 'img/yusu-video-visor.jpg', w: 540, h: 960,
          caption: { de: 'Licht hinter dem Visier', en: 'Light behind the visor' },
          alt: {
            de: 'Video: Der Kopf mit geschlossenem Visier, dahinter leuchtet das Display hell durch',
            en: 'Video: the head with its visor closed, the display shining brightly through it'
          }
        }
      ]
    },
    gallery: [
      {
        src: 'img/yusu-head-print.jpg', w: 1050, h: 1400,
        caption: { de: 'Der erste gedruckte Kopf auf dem Ständer', en: 'The first printed head on its stand' },
        alt: {
          de: 'Gedruckter Low-Poly-Roboterkopf in Weiß auf einem runden Ständer in der Werkstatt',
          en: 'Printed white low-poly robot head on a round stand in the workshop'
        }
      },
      {
        src: 'img/yusu-head-parts.jpg', w: 1600, h: 1200,
        caption: { de: 'Gedruckte Teile: Schale, Visier, Elektronikträger, Hals', en: 'Printed parts: shell, visor, electronics carrier, neck' },
        alt: {
          de: 'Gedruckte Einzelteile des Kopfes auf einer Silikonmatte: Schädelschale, transparentes Visier, Gesichtsrahmen, Halterungen und Hals',
          en: 'Printed head parts on a silicone mat: skull shell, translucent visor, face frame, mounts and neck'
        }
      },
      {
        src: 'img/yusu-eyes-display.jpg', w: 1440, h: 480,
        caption: { de: 'Die Augen auf dem Display: zufrieden, verärgert, müde', en: 'The eyes on the display: content, annoyed, tired' },
        alt: {
          de: 'Drei Augenpaare in leuchtendem Blau auf schwarzem Grund, gerendert im Pixelraster des Displays',
          en: 'Three pairs of glowing blue eyes on black, rendered in the display’s pixel grid'
        }
      },
      {
        src: 'img/yusu-eyes-firmware.jpg', w: 960, h: 480,
        caption: { de: 'Direkt aus dem Display im Kopf: freudig und überrascht', en: 'Straight from the display in the head: joyful and surprised' },
        alt: {
          de: 'Zwei Augenpaare aus dem Bildspeicher des Displays: lachende Sichel-Augen und weit geöffnete runde Augen in Hellblau',
          en: 'Two pairs of eyes from the display’s frame buffer: laughing crescent eyes and wide round eyes in light blue'
        }
      },
      {
        src: 'img/yusu-body-concept.jpg', w: 1000, h: 1500,
        caption: { de: 'Konzept des ganzen Roboters – bisher nur ein Render', en: 'Concept of the whole robot – so far only a render' },
        alt: {
          de: 'Render eines schlanken weißen Low-Poly-Roboters mit schwarzen Gelenken, leuchtend blauen Augen und Turnschuhen',
          en: 'Render of a slim white low-poly robot with black joints, glowing blue eyes and sneakers'
        }
      }
    ],
    build: {
      href: '#TODO-yusu-repo',
      label: { de: 'Dateien & Code', en: 'Files & code' }
    },
    follow: {
      href: 'https://www.youtube.com/@OneHumanityLab',
      label: { de: 'Updates auf YouTube', en: 'Updates on YouTube' }
    },
    // the concept wall in the 3D gallery; `inside` is shown when you ask Yusu about the head
    concept: {
      title: { de: 'So wird Yusu', en: 'Where Yusu is going' },
      facts: {
        de: [
          'Rumpf im CAD: schwarzer Kern, weiße Platten mit Dreiecksfacetten (Stil A)',
          'Zwei 18-V-Werkzeugakkus tief im Becken, einer lässt sich im Betrieb wechseln',
          'Drei LEDs auf Herzhöhe zeigen immer an, wenn die Kamera läuft',
          'Gleiche Modul-Anschlüsse an Hals, Schultern und Hüften – jedes Modul passt überall',
          'Ziel: Jeder mit einem 3D-Drucker kann Yusu nachbauen'
        ],
        en: [
          'Torso in CAD: black core, white plates with triangle facets (style A)',
          'Two 18 V power tool batteries low in the pelvis, one can be swapped while running',
          'Three LEDs at heart height always show when the camera is on',
          'The same module ports at neck, shoulders and hips – every module fits everywhere',
          'Goal: anyone with a 3D printer can build Yusu'
        ]
      },
      items: [
        {
          src: 'img/yusu-torso-v4.jpg', w: 1024, h: 1280,
          caption: { de: 'Rumpf v4 im CAD, Stil A (November 2026)', en: 'Torso v4 in CAD, style A (November 2026)' },
          alt: { de: 'CAD-Render des Rumpfs: weiße facettierte Platten auf schwarzem Kern, runde Schulter-Anschlüsse, Hals oben, auf einem Standfuß', en: 'CAD render of the torso: white faceted plates on a black core, round shoulder ports, neck on top, on a stand' }
        },
        {
          src: 'img/yusu-torso-luft.jpg', w: 1109, h: 1280,
          caption: { de: 'Schnitt: Akkus unten, Luftweg für den Rechner, Rest bleibt trocken', en: 'Section: batteries at the bottom, an air path for the computer, the rest stays dry' },
          alt: { de: 'Schnittbild des Rumpfs mit Akku unten, Elektronik und Pfeilen für den Luftweg', en: 'Section of the torso with the battery at the bottom, electronics and arrows for the air path' }
        },
        {
          src: 'img/yusu-torso-stile.jpg', w: 1400, h: 1264,
          caption: { de: 'Drei Stile zur Wahl – gewählt wurde A, zweifarbig wie der Kopf', en: 'Three styles to choose from – A won, two-tone like the head' },
          alt: { de: 'Vergleich von drei Rumpf-Varianten von vorne und hinten: zweifarbig facettiert, zweifarbig glatt, ganz weiß', en: 'Comparison of three torso variants from front and back: two-tone faceted, two-tone smooth, all white' }
        },
        {
          src: 'img/yusu-body-exploded.jpg', w: 853, h: 1280,
          caption: { de: 'Konzept: Kopf, Rumpf, Arme und Beine als steckbare Module', en: 'Concept: head, torso, arms and legs as plug-in modules' },
          alt: { de: 'Explosionsbild des ganzen Roboters: Kopf, Hals, Rumpf, Arme und Beine schweben getrennt voneinander', en: 'Exploded view of the whole robot: head, neck, torso, arms and legs floating apart' }
        }
      ],
      inside: [
        {
          src: 'img/yusu-head-inside.jpg', w: 1280, h: 914,
          caption: { de: 'Im Kopf: Innenrahmen mit Platinen im CAD', en: 'Inside the head: the inner frame with boards in CAD' },
          alt: { de: 'CAD-Render: geöffneter Kopf, innen ein Rahmen mit grünen Platinen, darunter der Hals', en: 'CAD render: the opened head, a frame with green boards inside, the neck below' }
        },
        {
          src: 'img/yusu-head-wiring.jpg', w: 825, h: 1100,
          caption: { de: 'Der echte Kopf, offen auf dem Tisch: Kabel, Display-Platine, Servo', en: 'The real head, open on the bench: wires, display board, servo' },
          alt: { de: 'Foto: der weiße facettierte Kopf liegt geöffnet auf einer Arbeitsmatte, innen Platinen und bunte Kabel', en: 'Photo: the white faceted head lies open on a work mat, boards and coloured wires inside' }
        }
      ]
    },
    de: {
      title: 'Yusu – OneHumanity R1',
      tagline: 'Ein modularer Roboter, etwa 1,1 m groß. Begleiter statt Diener.',
      text: 'Unser erster großer Roboter. Yusu nimmt Gesichter, Licht und Sprache wahr, leitet daraus einen eigenen emotionalen Zustand ab und zeigt ihn über leuchtende Augen und einen LED-Mund. Alles läuft lokal auf dem Gerät, ganz ohne Funk. Name, Stimme und Augenfarbe wählt, wer ihn einrichtet. Gebaut wird in Modulen, zuerst der Kopf.',
      facts: ['Komplett offline, kein Funk', 'Gesichts- und Spracherkennung lokal', 'Gedächtnis nur mit Einwilligung', 'Eigener ESP32 pro Modul', 'Zielplattform Jetson'],
      timeline: [
        { state: 'done', text: 'Konzept, Charakter und Sicherheitsregeln festgelegt' },
        { state: 'done', text: 'Emotions-Engine, Augen und Sprache laufen am Rechner' },
        { state: 'done', text: 'Kopf konstruiert und gedruckt (Version 8 mit Visier)' },
        { state: 'done', text: 'Eigene Stimmung, Tag-Nacht-Rhythmus und Gedächtnis mit Einwilligung' },
        { state: 'done', text: 'Ersteinrichtung: Name, Stimme und Augenfarbe frei wählbar' },
        { state: 'done', text: 'Hals-Servo: Der Kopf dreht sich zur Person' },
        { state: 'done', text: 'Begleit-App im Browser als Prototyp' },
        { state: 'done', text: 'Kopf komplett mit Elektronik, erste Tests am fertigen Kopf' },
        { state: 'done', text: 'Winken und Antippen erkennen, sicherer Zustand bei Rechnerausfall' },
        { state: 'done', text: 'Kopf-Revision 2 mit Modul-Anschluss konstruiert, Hand konstruiert' },
        { state: 'now',  text: 'Kopf wird mit dem neuen Modul-Anschluss neu aufgebaut' },
        { state: 'next', text: 'Danach: Rumpf mit Akkus und Jetson' }
      ]
    },
    en: {
      title: 'Yusu – OneHumanity R1',
      tagline: 'A modular robot, about 1.1 m tall. A companion, not a servant.',
      text: 'Our first large robot. Yusu perceives faces, light and speech, derives its own emotional state from them and shows it through glowing eyes and an LED mouth. Everything runs locally on the device, with no radio at all. Whoever sets it up chooses its name, voice and eye colour. It is built in modules, head first.',
      facts: ['Fully offline, no radio', 'Local face and speech recognition', 'Memory only with consent', 'Own ESP32 per module', 'Target platform: Jetson'],
      timeline: [
        { state: 'done', text: 'Concept, character and safety rules defined' },
        { state: 'done', text: 'Emotion engine, eyes and speech running on the computer' },
        { state: 'done', text: 'Head designed and printed (version 8 with visor)' },
        { state: 'done', text: 'Own mood, day-night rhythm and memory with consent' },
        { state: 'done', text: 'First setup: name, voice and eye colour are yours to choose' },
        { state: 'done', text: 'Neck servo: the head turns towards the person' },
        { state: 'done', text: 'Companion app in the browser as a prototype' },
        { state: 'done', text: 'Head complete with electronics, first tests on the finished head' },
        { state: 'done', text: 'Recognises a wave and a tap, safe state if the computer fails' },
        { state: 'done', text: 'Head revision 2 with module connector designed, hand designed' },
        { state: 'now',  text: 'The head is being rebuilt with the new module connector' },
        { state: 'next', text: 'Then: torso with batteries and Jetson' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'ringwheel',
    status: 'concept',
    featured: true,
    group: 'robotics',
    art: {
      src: 'img/art-ringwheel.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung der Ringwheel-Drohne: schmaler Rumpf mit vier Propellern, jeder in einem Ring',
        en: 'Drawing of the Ringwheel drone: a narrow body with four propellers, each inside a ring'
      }
    },
    image: {
      src: 'img/ringwheel-flight.jpg',
      w: 1600, h: 1000,
      alt: {
        de: 'CAD-Render der Ringwheel-Drohne im Flugmodus: vier Propeller in Ringen über einem schmalen Rumpf',
        en: 'CAD render of the Ringwheel drone in flight mode: four propellers in rings above a narrow body'
      }
    },
    gallery: [
      {
        src: 'img/ringwheel-drive.jpg', w: 1600, h: 1000,
        caption: { de: 'Fahrmodus: Die Ringe klappen um 90° und werden zu Rädern', en: 'Drive mode: the rings fold 90° and become wheels' },
        alt: {
          de: 'CAD-Render im Fahrmodus: die vier Propellerringe stehen senkrecht und dienen als Räder mit Profil',
          en: 'CAD render in drive mode: the four propeller rings stand upright and act as treaded wheels'
        }
      }
    ],
    build: {
      href: 'https://github.com/DesignStraub/ringwheel-hybrid-drone',
      label: { de: 'CAD & Platinen auf GitHub', en: 'CAD & PCBs on GitHub' }
    },
    follow: {
      href: 'https://www.youtube.com/shorts/o1WtWeNPCIw',
      label: { de: 'Video ansehen', en: 'Watch the video' }
    },
    de: {
      title: 'Ringwheel – Hybrid-Drohne',
      tagline: 'Eine Drohne, deren Propellerringe zu Rädern werden.',
      text: 'Ein 5-Zoll-Quadcopter, der landet, seine vier Ringe um 90° umklappt und auf ihnen weiterfährt. Dieselben vier Motoren fliegen und fahren – über ein Planetengetriebe in der Nabe und eine eigene Steuerplatine. Fahren braucht einen Bruchteil der Energie des Schwebens und ist leise.',
      facts: ['Fliegen + Fahren', 'Eigene Platine (ESP32-S3)', 'Planetengetriebe 1:4', '≈ 950 g'],
      timeline: [
        { state: 'done', text: 'Konstruktion in Fusion 360: Klappmechanik, Getriebe, Rumpf' },
        { state: 'done', text: 'Eigene Platinen in KiCad, Kostenliste' },
        { state: 'done', text: 'Veröffentlicht: Repo und Video auf YouTube' },
        { state: 'next', text: 'Als Nächstes: Getriebestufe drucken und testen, Firmware' }
      ]
    },
    en: {
      title: 'Ringwheel – hybrid drone',
      tagline: 'A drone whose propeller rings become wheels.',
      text: 'A 5-inch quadcopter that lands, folds its four rings down by 90° and drives away on them. The same four motors fly and drive – through a planetary stage in the hub and a custom control board. Driving takes a fraction of the energy of hovering, and it is quiet.',
      facts: ['Flies + drives', 'Custom board (ESP32-S3)', '1:4 planetary gear', '≈ 950 g'],
      timeline: [
        { state: 'done', text: 'Designed in Fusion 360: folding mechanism, gearbox, body' },
        { state: 'done', text: 'Custom PCBs in KiCad, parts list' },
        { state: 'done', text: 'Published: repository and video on YouTube' },
        { state: 'next', text: 'Next: print and test the gear stage, firmware' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'heimlieger',
    status: 'concept',
    featured: true,
    group: 'robotics',
    art: {
      src: 'img/art-heimlieger.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung des Heimliegers: kleine Kabine auf vier Rädern mit geöffneter Flügeltür, innen eine Liege mit Kissen und Getränk',
        en: 'Drawing of the Heimlieger: a small cabin on four wheels with a raised gullwing door, inside a lounger with a pillow and a drink'
      }
    },
    image: {
      src: 'img/heimlieger-hero.jpg',
      w: 1080, h: 1080,
      alt: {
        de: 'Render des Heimliegers: petrolfarbene Kabine mit zwei offenen Flügeltüren, orangefarbener Liege und Getränkehalter vor schwarzem Hintergrund',
        en: 'Render of the Heimlieger: a teal cabin with both gullwing doors open, an orange lounger and a cup holder on a black background'
      }
    },
    gallery: [
      {
        src: 'img/heimlieger-views.jpg', w: 1600, h: 1412,
        caption: { de: 'Ansichten und Hauptmaße aus dem CAD', en: 'Views and main dimensions from the CAD model' },
        alt: {
          de: 'Maßzeichnung mit Seite, Front, Draufsicht und offenen Türen: 2062 mm lang, 870 mm breit, 1605 mm hoch, mit offenen Türen 1784 mm breit',
          en: 'Dimension sheet with side, front, top and open-door views: 2062 mm long, 870 mm wide, 1605 mm high, 1784 mm wide with open doors'
        }
      }
    ],
    build: {
      href: 'https://github.com/DesignStraub/heimlieger',
      label: { de: 'CAD & Konzept auf GitHub', en: 'CAD & concept on GitHub' }
    },
    follow: {
      href: 'https://www.youtube.com/shorts/qpUEEvzZ7Cw',
      label: { de: 'Video ansehen', en: 'Watch the video' }
    },
    de: {
      title: 'Heimlieger',
      tagline: 'Eine selbstfahrende Liege, die dich nach Hause bringt.',
      text: 'Du liegst, sie fährt: eine kleine Kabine mit Dach und Flügeltüren für Radweg und Innenstadt. Jedes der vier Räder hat einen eigenen Motor und lenkt für sich, Lidar, Kameras und Radar sehen die Umgebung. Eine Designstudie mit CAD, Überschlagsrechnung und einem Kurzfilm mit Augenzwinkern. Gebaut ist sie nicht, zugelassen auch nicht.',
      facts: ['206 × 87 × 161 cm', '4 Räder einzeln gelenkt', '≈ 65 km Reichweite (gerechnet)', 'Getränkehalter'],
      timeline: [
        { state: 'done', text: 'Konstruktion in Fusion 360, Masse, Reichweite und Bremsweg gerechnet' },
        { state: 'done', text: 'Veröffentlicht: Repo und Video auf YouTube' },
        { state: 'next', text: 'Als Nächstes: ein Lenkmodul bauen und an einer Bordsteinkante testen' }
      ]
    },
    en: {
      title: 'Heimlieger',
      tagline: 'A self-driving lounger that takes you home.',
      text: 'You lie down, it drives: a small cabin with a roof and gullwing doors for bike paths and city streets. Each of the four wheels has its own motor and steers on its own, while lidar, cameras and radar watch the surroundings. A design study with CAD, rough calculations and a short film with a wink. It has not been built and is not road legal.',
      facts: ['206 × 87 × 161 cm', '4 wheels steered separately', '≈ 65 km range (calculated)', 'Cup holder'],
      timeline: [
        { state: 'done', text: 'Designed in Fusion 360, with mass, range and braking distance calculated' },
        { state: 'done', text: 'Published: repository and video on YouTube' },
        { state: 'next', text: 'Next: build one steering module and test it on a kerb' }
      ]
    }
  },

  /* ---------------- games --------------------------------------- */
  {
    id: 'pfandpanik',
    status: 'playable',
    featured: true,
    group: 'games',
    art: {
      src: 'img/art-pfandpanik.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung zu Pfandpanik Aachen: eine Figur mit Krone auf der Mütze, umringt von Pfandflaschen und Tauben',
        en: 'Drawing of Pfandpanik Aachen: a character with a crown on a beanie, surrounded by deposit bottles and pigeons'
      }
    },
    image: {
      src: 'img/game-pfandpanik-cover.jpg',
      w: 1260, h: 1000,
      alt: {
        de: 'Cover von Pfandpanik Aachen: Comic-Figur mit Krone und Mütze zwischen Pfandflaschen, umringt von Tauben, Ordnungsamt und Kontrolleuren',
        en: 'Pfandpanik Aachen cover: a cartoon character with crown and beanie among deposit bottles, surrounded by pigeons, wardens and ticket inspectors'
      }
    },
    // the game's own arcade in the 3D gallery: a bigger cabinet in the middle
    // (it cycles through the screenshots, no video)
    arcade: {
      spotlight: true,
      badge: { de: 'Gratis im Browser', en: 'Free in the browser' }
    },
    gallery: [
      {
        src: 'img/game-pfandpanik-bagger.jpg', w: 1280, h: 720,
        caption: { de: 'Endboss: der Bagger von der Baustelle', en: 'Final boss: the excavator from the building site' },
        alt: { de: 'Screenshot: ein lila Bagger greift die Spielfigur am Bushof an, ein roter Kreis zeigt, wo er zuschlägt', en: 'Screenshot: a purple excavator attacks the player at the bus station, a red circle shows where it strikes' }
      },
      {
        src: 'img/game-pfandpanik-titel.jpg', w: 1600, h: 900,
        caption: { de: 'Am Bushof: Pfand, Tauben und das Ordnungsamt', en: 'At the bus station: deposit bottles, pigeons and the wardens' },
        alt: { de: 'Screenshot: Titel Pfandpanik Aachen über einem gepflasterten Platz, in der Mitte die Spielfigur mit Krone und Hund, ringsum Pfandflaschen und lila Gegner', en: 'Screenshot: the title Pfandpanik Aachen over a paved square, the player with crown and dog in the middle, deposit bottles and purple enemies around' }
      },
      {
        src: 'img/game-pfandpanik-elite.jpg', w: 1280, h: 720,
        caption: { de: 'Welle 11 am Elisenbrunnen: ein Elite-Gegner taucht auf', en: 'Wave 11 at the Elisenbrunnen: an elite enemy appears' },
        alt: { de: 'Screenshot: Spielfigur auf einem Platz in Aachen, oben Lebensbalken und Wellenanzeige, daneben ein Elite-Gegner', en: 'Screenshot: player character on a square in Aachen, health bar and wave counter at the top, an elite enemy next to it' }
      },
      {
        src: 'img/game-pfandpanik-kiosk.jpg', w: 1280, h: 720,
        caption: { de: 'Der Kiosk zwischen den Wellen', en: 'The kiosk between waves' },
        alt: { de: 'Screenshot: Kiosk-Menü mit vier Angeboten wie Schlafsack und Konfetti-Kanone, rechts die Werte der Figur', en: 'Screenshot: kiosk menu with four offers such as a sleeping bag and a confetti cannon, the character stats on the right' }
      },
      {
        src: 'img/game-pfandpanik-figuren.jpg', w: 1280, h: 720,
        caption: { de: '„Wer bist du heute?“ – sechs Figuren zur Wahl', en: '“Who are you today?” – six characters to choose from' },
        alt: { de: 'Screenshot: Auswahl aus sechs Figuren wie Pfand-Paule, Bushof-Bernd und Karnevals-Kalle mit ihren Werten', en: 'Screenshot: choice of six characters such as Pfand-Paule, Bushof-Bernd and Karnevals-Kalle with their stats' }
      },
      {
        src: 'img/game-pfandpanik-waffen.jpg', w: 1280, h: 622,
        caption: { de: 'Startwaffe wählen: Printen-Wurfstern oder Korn-Molotow', en: 'Pick a starting weapon: Printen throwing star or Korn molotov' },
        alt: { de: 'Screenshot: vier Karten mit Startwaffen wie Printen-Wurfstern, Pfandflaschen-Schleuder, Kronkorken-Schrot und Korn-Molotow', en: 'Screenshot: four cards with starting weapons such as a Printen throwing star, a deposit bottle sling, bottle cap shot and a Korn molotov' }
      }
    ],
    buy: {
      href: 'https://onehumanity.itch.io/pfandpanik-aachen',
      label: { de: 'Auf itch.io spielen', en: 'Play on itch.io' }
    },
    de: {
      title: 'Pfandpanik Aachen',
      tagline: 'Ein Penner-Survival aus Öcher Gassen. Mit Pfand, Pech und Printen.',
      text: 'Ein Arena-Roguelite im Stil von Brotato, gebaut mit Godot. 20 Wellen vom Bushof über die Pontstraße und den Elisenbrunnen bis zum Markt, Pfandflaschen als Währung und ein Kiosk zwischen den Wellen. Gegner sind Tauben, Ordnungsamt, Hipster mit Lastenrad und Immobilienmakler – am Ende warten zwei Aachener Baustellen als Endbosse.',
      facts: ['Godot 4', '6 Figuren', '16 Waffen', 'Im Browser spielbar'],
      timeline: [
        { state: 'done', text: 'Figuren, Waffen, Items, Kiosk und 20 Wellen mit Endbossen' },
        { state: 'done', text: 'Schwierigkeitsstufen, Freischaltbares, Endlosmodus' },
        { state: 'done', text: 'Browser-Version fertig' },
        { state: 'now',  text: 'Auf itch.io gratis im Browser spielbar' }
      ]
    },
    en: {
      title: 'Pfandpanik Aachen',
      tagline: 'A tramp survival game from the back streets of Aachen. With bottle deposits, bad luck and Printen.',
      text: 'An arena roguelite in the style of Brotato, built in Godot. 20 waves from the bus station via Pontstraße and the Elisenbrunnen to the market square, deposit bottles as currency and a kiosk between waves. Enemies include pigeons, wardens, hipsters on cargo bikes and estate agents – two Aachen building sites wait as final bosses.',
      facts: ['Godot 4', '6 characters', '16 weapons', 'Playable in the browser'],
      timeline: [
        { state: 'done', text: 'Characters, weapons, items, kiosk and 20 waves with bosses' },
        { state: 'done', text: 'Difficulty levels, unlockables, endless mode' },
        { state: 'done', text: 'Browser version ready' },
        { state: 'now',  text: 'Free to play in the browser on itch.io' }
      ]
    }
  },
  /* ---------------------------------------------------------------- */
  {
    id: 'kometen',
    status: 'playable',
    featured: true,
    group: 'games',
    art: {
      src: 'img/art-kometen.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung zu Kometen & Kronen: ein Komet über drei Basen – Strohhütte, Baumhaus und Kuppel – mit kleinen Figuren und einer fliegenden Untertasse auf der Wiese',
        en: 'Drawing of Kometen & Kronen: a comet over three bases – a thatched hut, a tree house and a dome – with small figures and a flying saucer on the meadow'
      }
    },
    image: {
      src: 'img/game-kometen-cover.jpg',
      w: 1260, h: 1000,
      alt: {
        de: 'Cover von Kometen & Kronen: Pixelgrafik mit drei Völkern – Säugetiere, Aliens und lebende Pflanzen – vor ihren Hauptsitzen, darüber ein Komet',
        en: 'Kometen & Kronen cover: pixel art of three factions – mammals, aliens and living plants – in front of their headquarters, a comet above'
      }
    },
    gallery: [
      {
        src: 'img/game-kometen-battle.jpg', w: 1600, h: 773,
        caption: { de: 'Schlacht mit Mauern, Türmen und Konter-Einheiten', en: 'Battle with walls, towers and counter units' },
        alt: { de: 'Screenshot einer Schlacht im Pixel-Strategiespiel', en: 'Screenshot of a battle in the pixel strategy game' }
      }
    ],
    build: {
      href: 'https://github.com/DesignStraub/aliens-in-earth',
      label: { de: 'Code auf GitHub', en: 'Code on GitHub' }
    },
    buy: {
      href: '#TODO-itch-kometen',
      label: { de: 'Auf itch.io spielen', en: 'Play on itch.io' }
    },
    de: {
      title: 'Kometen & Kronen',
      tagline: 'Pixel-Echtzeitstrategie: Säugetiere, Aliens und lebende Pflanzen.',
      text: 'Ein klassisches Echtzeit-Strategiespiel mit Wirtschaft, fünf Zeitaltern und Konter-Einheiten, gebaut mit Godot. Drei Völker kämpfen auf zufällig erzeugten Karten – gegen einen Computer-Gegner, der seine Wirtschaft aufbaut und in Wellen angreift. Alle Sounds entstehen zur Laufzeit.',
      facts: ['Godot 4', '3 Völker', '5 Zeitalter', 'Bis zu 4 Spieler'],
      timeline: [
        { state: 'done', text: 'Völker, Wirtschaft, Zeitalter und KI-Gegner' },
        { state: 'done', text: 'Pixelgrafik, Sounds, Menüs, Speichern & Laden' },
        { state: 'now',  text: 'Spielbar, Code öffentlich' },
        { state: 'next', text: 'Als Nächstes: Veröffentlichung auf itch.io' }
      ]
    },
    en: {
      title: 'Kometen & Kronen',
      tagline: 'Pixel real-time strategy: mammals, aliens and living plants.',
      text: 'A classic real-time strategy game with an economy, five ages and counter units, built in Godot. Three factions fight on randomly generated maps – against a computer opponent that builds its economy and attacks in waves. All sounds are synthesised at runtime.',
      facts: ['Godot 4', '3 factions', '5 ages', 'Up to 4 players'],
      timeline: [
        { state: 'done', text: 'Factions, economy, ages and AI opponent' },
        { state: 'done', text: 'Pixel art, sound, menus, save & load' },
        { state: 'now',  text: 'Playable, code public' },
        { state: 'next', text: 'Next: release on itch.io' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'sprint',
    status: 'playable',
    featured: true,
    group: 'games',
    art: {
      src: 'img/art-sprint.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung zu Need for Geschwindigkeit: ein flacher weißer Sportwagen mit dunklen Scheiben auf nächtlicher Straße, dahinter Tempo-Striche',
        en: 'Drawing of Need for Geschwindigkeit: a low white sports car with dark windows on a night street, with speed lines behind it'
      }
    },
    image: {
      src: 'img/game-sprint-cover.jpg',
      w: 1260, h: 1000,
      alt: {
        de: 'Cover von Need for Geschwindigkeit: ein getuntes blaues Auto mit Neonlicht in einer dunklen Garage, darüber der Titel',
        en: 'Need for Geschwindigkeit cover: a tuned blue car with neon lights in a dark garage, the title above'
      }
    },
    gallery: [
      {
        src: 'img/game-sprint-aachen.jpg', w: 1280, h: 720,
        caption: { de: 'Version 2.35: Drift durch Aachen', en: 'Version 2.35: drifting through Aachen' },
        alt: { de: 'Screenshot: silbernes Auto driftet über eine breite Straße in Aachen, unten links die Stadtkarte, rechts der Drehzahlmesser', en: 'Screenshot: a silver car drifting across a wide street in Aachen, city map bottom left, rev counter on the right' }
      },
      {
        src: 'img/game-sprint-altstadt.jpg', w: 1280, h: 720,
        caption: { de: 'Fachwerk und Nitro in der Altstadt', en: 'Half-timbered houses and nitro in the old town' },
        alt: { de: 'Screenshot: Auto von hinten an einer Kreuzung zwischen Fachwerkhäusern, Nitro-Anzeige unten rechts', en: 'Screenshot: car seen from behind at a junction between half-timbered houses, nitro gauge bottom right' }
      },
      {
        src: 'img/game-sprint-campus.jpg', w: 1280, h: 720,
        caption: { de: 'Driftzone am Campus', en: 'Drift zone on campus' },
        alt: { de: 'Screenshot: Auto rutscht über den Gehweg am Campus, ein Werbeschild fliegt durch die Luft, Drehzahlmesser im roten Bereich', en: 'Screenshot: car sliding over the pavement on campus, a billboard flying through the air, rev counter in the red' }
      },
      {
        src: 'img/game-sprint-nitro.jpg', w: 1600, h: 900,
        caption: { de: 'Nachts durch die Stadt, mit Nitro', en: 'Through the city at night, with nitro' },
        alt: { de: 'Screenshot: Auto mit Nitro-Effekt auf einer nächtlichen Straße mit Neonschildern', en: 'Screenshot: car with nitro effect on a night street with neon signs' }
      }
    ],
    build: {
      href: 'https://github.com/DesignStraub/underground-sprint',
      label: { de: 'Code auf GitHub', en: 'Code on GitHub' }
    },
    buy: {
      href: 'https://onehumanity.itch.io/need-for-geschwindigkeit',
      label: { de: 'Kostenlos auf itch.io', en: 'Free on itch.io' }
    },
    de: {
      title: 'Need for Geschwindigkeit',
      tagline: 'Nächtliches Street-Racing im Stil der frühen 2000er.',
      text: 'Früher „Underground Sprint“. Low-Poly-3D mit Pixel-Look, gebaut mit Godot: Rennen durch die Stadt bei Nacht, Drift, Nitro und eine Garage zum Tunen. Siege schalten Autos, Strecken und Teile frei. Kostenlos, für Windows, macOS und Linux.',
      facts: ['Godot 4', 'Tastatur + Gamepad', 'Windows · macOS · Linux'],
      timeline: [
        { state: 'done', text: 'Fahrphysik, Strecken, Garage und Tuning' },
        { state: 'done', text: 'Builds für drei Plattformen, Trailer' },
        { state: 'done', text: 'Auf itch.io kostenlos spielbar, Code öffentlich' },
        { state: 'now',  text: 'Version 2.35 im Repo: mehrere Städte mit Schnellreise, Fahrer-Level, neues Drift-Modell, Vinyls' }
      ]
    },
    en: {
      title: 'Need for Geschwindigkeit',
      tagline: 'Night street racing in the style of the early 2000s.',
      text: 'Formerly “Underground Sprint”. Low-poly 3D with a pixel look, built in Godot: races through the city at night, drifting, nitro and a garage for tuning. Wins unlock cars, tracks and parts. Free, for Windows, macOS and Linux.',
      facts: ['Godot 4', 'Keyboard + gamepad', 'Windows · macOS · Linux'],
      timeline: [
        { state: 'done', text: 'Driving physics, tracks, garage and tuning' },
        { state: 'done', text: 'Builds for three platforms, trailer' },
        { state: 'done', text: 'Free to play on itch.io, code public' },
        { state: 'now',  text: 'Version 2.35 in the repository: several cities with fast travel, driver level, new drift model, vinyls' }
      ]
    }
  },


  /* ---------------------------------------------------------------- */
  {
    id: 'onehumanity-os',
    status: 'new',
    featured: true,
    group: 'tools',
    link: 'os.html',
    image: {
      src: 'img/os-desktop.svg',
      w: 1280, h: 800,
      alt: {
        de: 'One Humanity OS: drei Kacheln im festen Raster – ein Dokument, Notizen und ein Rechner – darunter die Leiste mit Suche, Aufteilungen, Favoriten und Uhr',
        en: 'One Humanity OS: three tiles in a fixed grid – a document, notes and a calculator – with the bar below: search, layouts, favourites and clock'
      }
    },
    build: {
      href: 'https://github.com/DesignStraub/onehumanity-os',
      label: { de: 'Code auf GitHub', en: 'Code on GitHub' }
    },
    de: {
      title: 'One Humanity OS',
      tagline: 'Eine ruhige Linux-Distribution: Jede App ist eine Kachel im festen Raster.',
      text: 'Eine eigene Linux-Distribution auf Basis von Debian 13. Jede App ist eine Webseite in einer Kachel; die Kacheln liegen in einem festen Raster, überlappen nie und lassen sich nicht minimieren. Leiste und zentrale Suche sind selbst Webseiten. Anmeldungen und Cookies liegen je Website getrennt in einem verschlüsselten Speicher auf dem Gerät, den das Passwort beim Entsperren öffnet; Web-Kacheln erreichen weder das eigene Gerät noch das Heimnetz, ein Werbeblocker filtert für das ganze System. Notizen und Rechner laufen offline, Dokumente, Tabellen und Whiteboard kommen als offene Web-Apps mit. Sieben Aufteilungen von Voll bis Neuntel, Felder lassen sich teilen und Ränder ziehen, jedes Fenster hat eine eigene Kopfleiste; beim ersten Start führt eine kurze Einrichtung durch Sprache, Tastatur, Zeitzone, WLAN und Passwort. Der MVP startet in einer virtuellen Maschine in etwa 5 Sekunden bis zur Oberfläche.',
      facts: ['Linux-Distribution · Debian 13', 'Start in ≈ 5 s', 'App-Store mit Sandbox', 'Open Source · GPL-3.0'],
      timeline: [
        { state: 'done', text: 'Kacheln im festen Raster: Voll bis Neuntel, bis zu neun Fenster – auch auf zwei Bildschirmen' },
        { state: 'done', text: 'Zentrale Suche, Favoriten, Arbeitsräume und weitere Desktops' },
        { state: 'done', text: 'Netzsperre für Web-Kacheln, systemweiter Werbeblocker, Startbild mit dem Weltherz' },
        { state: 'done', text: 'Einstellungen, Sperrbildschirm, eigene Aufteilungen per Ränder ziehen, Einrichtung beim ersten Start' },
        { state: 'done', text: 'Freier App-Store: Web-Apps aus GitHub finden, prüfen, installieren – jede in eigener Sandbox' },
        { state: 'done', text: 'Stromsparen für unsichtbare Kacheln, signierte System-Updates' },
        { state: 'done', text: 'Account-Manager: einmal entsperren, überall angemeldet' },
        { state: 'done', text: 'Kopfleiste an jedem Fenster, Felder teilen, Dateien in Web-Apps, Desktop-Programme in strenger Sandbox (optional)' },
        { state: 'now',  text: 'MVP läuft in der VM, Code öffentlich auf GitHub' },
        { state: 'next', text: 'Als Nächstes: eigenes Image für echte Geräte' }
      ]
    },
    en: {
      title: 'One Humanity OS',
      tagline: 'A calm Linux distribution: every app is a tile in a fixed grid.',
      text: 'Its own Linux distribution based on Debian 13. Every app is a web page in a tile; tiles sit in a fixed grid, never overlap and cannot be minimised. The bar and the central search are web pages themselves. Logins and cookies are kept per website in encrypted storage on the device, opened by the password when you unlock; web tiles can reach neither the device itself nor the home network, and an ad blocker filters for the whole system. Notes and calculator work offline; documents, spreadsheets and a whiteboard come along as open web apps. Seven layouts from full to ninths, fields can be split and borders dragged, and every window has its own title bar; a short setup on first start covers language, keyboard, time zone, Wi-Fi and password. The MVP boots to the desktop in about 5 seconds in a virtual machine.',
      facts: ['Linux distribution · Debian 13', 'Boots in ≈ 5 s', 'App store with sandbox', 'Open source · GPL-3.0'],
      timeline: [
        { state: 'done', text: 'Tiles in a fixed grid: full to ninths, up to nine windows – on two screens too' },
        { state: 'done', text: 'Central search, favourites, workspaces and more desktops' },
        { state: 'done', text: 'Network lock for web tiles, system-wide ad blocker, boot screen with the world heart' },
        { state: 'done', text: 'Settings, lock screen, your own layouts by dragging borders, setup on first start' },
        { state: 'done', text: 'Free app store: find, check and install web apps from GitHub – each in its own sandbox' },
        { state: 'done', text: 'Power saving for hidden tiles, signed system updates' },
        { state: 'done', text: 'Account manager: unlock once, signed in everywhere' },
        { state: 'done', text: 'A title bar on every window, split fields, files in web apps, desktop programs in a strict sandbox (optional)' },
        { state: 'now',  text: 'MVP runs in a VM, code public on GitHub' },
        { state: 'next', text: 'Next: its own image for real devices' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'ki-os',
    status: 'new',
    featured: true,
    group: 'tools',
    art: {
      src: 'img/art-ki-os.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung von KI-OS: ein dunkler Bildschirm mit einem Gehirn aus Linien, einem kurzen Gespräch und einer Dokument-Seite, davor eine Sprechblase „Hey Jarvis“',
        en: 'Drawing of KI-OS: a dark screen with a brain made of lines, a short conversation and a document page, in front of it a speech bubble saying “Hey Jarvis”'
      }
    },
    image: {
      src: 'img/ki-os-farbe.jpg',
      w: 1600, h: 900,
      alt: {
        de: 'Screenshot: Jarvis im Vollbild – links das holografische Gehirn und das Gespräch, rechts eine Seite „So redet Jarvis mit Claude Code“, unten das Eingabefeld mit Mikrofon',
        en: 'Screenshot: Jarvis in full screen – on the left the holographic brain and the conversation, on the right a page explaining how Jarvis talks to Claude Code, at the bottom the input field with a microphone'
      }
    },
    gallery: [
      {
        src: 'img/ki-os-sw.jpg', w: 1600, h: 900,
        caption: { de: 'Dieselbe Ansicht in Schwarz-Weiß', en: 'The same view in black and white' },
        alt: {
          de: 'Screenshot: Jarvis in der Schwarz-Weiß-Version mit Gehirn, Gespräch und Dokument-Seite',
          en: 'Screenshot: Jarvis in the black-and-white version with the brain, the conversation and the document page'
        }
      }
    ],
    build: {
      href: 'https://github.com/DesignStraub/ki-os',
      label: { de: 'Code auf GitHub', en: 'Code on GitHub' }
    },
    de: {
      title: 'KI-OS',
      tagline: 'Jarvis – eine Sprach-Oberfläche für Claude Code: sprechen statt tippen.',
      text: 'Ein Vollbild-Fenster, in dem man mit Claude Code spricht. „Hey Jarvis“ weckt es auf, die Antwort kommt kurz gesprochen, und Ausführliches wie Listen, Code oder Dokumente steht als eigene Seite neben dem Gespräch. Freigaben erscheinen als Karte mit Erlauben und Ablehnen – entscheiden tut immer der Mensch. Spracherkennung und Stimme laufen auf dem Gerät. Jarvis hängt sich als Kanal an das unveränderte Claude Code und nutzt nur dessen offizielle Schnittstellen. Als Gesicht dient ein holografisches Gehirn, in Farbe oder Schwarz-Weiß. Später soll daraus ein Gerät werden: ein schlankes Debian, das direkt in Jarvis startet.',
      facts: ['Für Claude Code · macOS', 'Sprache auf dem Gerät', 'Wachwort „Hey Jarvis“', 'Open Source · GPL-3.0'],
      timeline: [
        { state: 'done', text: 'Kanal für Claude Code: Nachrichten, Antworten und Freigaben im Fenster' },
        { state: 'done', text: 'Vollbild-App mit Sprechblasen und einer Seite für Ausführliches' },
        { state: 'done', text: 'Spracheingabe, Wachwort „Hey Jarvis“ und Vorlesen auf dem Gerät' },
        { state: 'done', text: 'Holografisches Gehirn als Animation, Schwarz-Weiß-Version' },
        { state: 'now',  text: 'Version 0.3 als Vorschau auf dem Mac, Code öffentlich auf GitHub' },
        { state: 'next', text: 'Als Nächstes: Alltagstest mit Sprache, danach ein eigenes Gerät auf Debian' }
      ]
    },
    en: {
      title: 'KI-OS',
      tagline: 'Jarvis – a voice interface for Claude Code: talk instead of type.',
      text: 'A full-screen window for talking to Claude Code. “Hey Jarvis” wakes it up, the answer comes back short and spoken, and longer things such as lists, code or documents appear as a page of their own next to the conversation. Permission requests show up as a card with Allow and Deny – a person always decides. Speech recognition and voice run on the device. Jarvis plugs into an unmodified Claude Code as a channel and uses only its official interfaces. Its face is a holographic brain, in colour or black and white. Later it is meant to become a device: a slim Debian that boots straight into Jarvis.',
      facts: ['For Claude Code · macOS', 'Speech on the device', 'Wake word “Hey Jarvis”', 'Open source · GPL-3.0'],
      timeline: [
        { state: 'done', text: 'Channel for Claude Code: messages, answers and permission requests in the window' },
        { state: 'done', text: 'Full-screen app with speech bubbles and a page for longer answers' },
        { state: 'done', text: 'Speech input, the wake word “Hey Jarvis” and read-aloud on the device' },
        { state: 'done', text: 'Holographic brain as the animation, black-and-white version' },
        { state: 'now',  text: 'Version 0.3 as a preview on the Mac, code public on GitHub' },
        { state: 'next', text: 'Next: everyday testing with speech, then a device of its own on Debian' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'gem-css',
    status: 'new',
    link: 'https://designstraub.github.io/gem-css/docs.html',
    featured: true,
    group: 'tools',
    art: {
      src: 'img/art-gem-css.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung von GEM CSS: eine Webseite mit großer Raute, halb schwarz, halb weiß, darunter ein Button, über den eine Welle läuft, und vier Linien-Icons',
        en: 'Drawing of GEM CSS: a web page with a large diamond, half black, half white, below it a button with a wave crossing it, and four line icons'
      }
    },
    demo: {
      href: 'https://designstraub.github.io/gem-css/',
      label: { de: 'Ansehen und ausprobieren', en: 'See it and try it' }
    },
    build: {
      href: 'https://github.com/DesignStraub/gem-css',
      label: { de: 'Code auf GitHub', en: 'Code on GitHub' }
    },
    de: {
      title: 'GEM CSS',
      tagline: 'Ein Web-Framework in Schwarz und Weiß, mit einem gemeinsamen Rhythmus.',
      text: 'Ein Skript einbinden, normales HTML schreiben, fertig. Icons kommen über ein Attribut und bewegen sich von selbst: Die Glocke schwingt, das Auge blinzelt. Über den Signatur-Button läuft eine Welle und kehrt die Farben um. Alle Bewegungen folgen einem Atemzug, und nach kurzer Zeit wird es still. Für KIs gibt es eine kurze Anleitung in einer Datei und eine eingebaute Prüfung, die sagt, was zu ändern ist.',
      facts: ['Eine Datei, ≈ 38 KB', '167 bewegte Icons', 'Anleitung für KIs', 'Open Source · MIT'],
      timeline: [
        { state: 'done', text: 'Bausteine für ganze Seiten: Buttons, Formulare, Navigation, Dialoge, Karten' },
        { state: 'done', text: '167 Icons, 23 Bewegungen, Hell und Dunkel' },
        { state: 'now',  text: 'Version 0.9 mit Doku, geprüft in Chromium, Firefox und WebKit' },
        { state: 'next', text: 'Als Nächstes: diese Website umstellen' }
      ]
    },
    en: {
      title: 'GEM CSS',
      tagline: 'A web framework in black and white, with one shared rhythm.',
      text: 'Add one script, write plain HTML, done. Icons come from an attribute and move on their own: the bell swings, the eye blinks. A wave crosses the signature button and inverts its colours. All movement follows one breath, and after a short while it rests. For AIs there is a short guide in a single file and a built-in check that says what to change.',
      facts: ['One file, ≈ 38 KB', '167 moving icons', 'A guide for AIs', 'Open source · MIT'],
      timeline: [
        { state: 'done', text: 'Building blocks for whole pages: buttons, forms, navigation, dialogs, cards' },
        { state: 'done', text: '167 icons, 23 motions, light and dark' },
        { state: 'now',  text: 'Version 0.9 with docs, checked in Chromium, Firefox and WebKit' },
        { state: 'next', text: 'Next: move this website over' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'paddisplay',
    status: 'new',
    featured: true,
    group: 'tools',
    art: {
      src: 'img/art-paddisplay.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung von PadDisplay: ein Tablet, das ein Mac-Schreibtisch ganz ausfüllt, mit einem Menü aus drei Auflösungen, dahinter gestrichelt der Umriss eines breiten Monitors',
        en: 'Drawing of PadDisplay: a tablet filled edge to edge by a Mac desktop with a menu of three resolutions, behind it the dashed outline of a wide monitor'
      }
    },
    image: {
      src: 'img/paddisplay-settings.png',
      w: 1120, h: 1240,
      alt: {
        de: 'Einstellungen von PadDisplay: Liste der Auflösungen mit Breite, Höhe und Retina, Auswahl des iPad-Modells und Schalter für das Verhalten',
        en: 'PadDisplay settings: list of resolutions with width, height and Retina, a picker for the iPad model and switches for the behaviour'
      }
    },
    build: {
      href: 'https://github.com/DesignStraub/paddisplay',
      label: { de: 'Code auf GitHub', en: 'Code on GitHub' }
    },
    de: {
      title: 'PadDisplay',
      tagline: 'Der Mac auf dem iPad, in der passenden Form und mit weniger Daten.',
      text: 'Entstanden in einer Woche Arbeit vom 11-Zoll-iPad aus: Ohne Monitor zeigt der Mac über Remote Desktop nur ein breites Full-HD-Bild, mit schwarzen Rändern und kleiner Schrift. PadDisplay legt ein virtuelles Display im Format des iPads an und schaltet die Auflösung über die Menüleiste um. Der Modus „Schnell“ überträgt pro Bild weniger als halb so viele Pixel wie Full HD. Das hilft bei schlechtem Internet und soll den Akku schonen. Bleibt das Bild einmal schwarz, geht es von selbst zurück.',
      facts: ['macOS 14 oder neuer', '53 % weniger Pixel als Full HD', 'Ohne Konto, ohne Netzwerkzugriff', 'Open Source · GPL-3.0'],
      timeline: [
        { state: 'done', text: 'Virtuelles Display mit drei Auflösungen, getestet mit Mac mini und iPad Air 11″' },
        { state: 'done', text: 'Einstellungen: eigene Auflösungen, Vorschläge je iPad-Modell, Start beim Anmelden, Tastenkürzel' },
        { state: 'now',  text: 'Version 1.0, Code öffentlich auf GitHub' },
        { state: 'next', text: 'Als Nächstes: Datenmenge und Akkuverbrauch messen' }
      ]
    },
    en: {
      title: 'PadDisplay',
      tagline: 'Your Mac on the iPad, in the right shape and with less data.',
      text: 'It came out of a week of working from an 11-inch iPad: without a monitor, the Mac only shows a wide Full HD picture over remote desktop, with black bars and small text. PadDisplay creates a virtual display in the shape of the iPad and switches the resolution from the menu bar. The “Fast” mode sends less than half the pixels of Full HD per frame. That helps on a slow connection and should be easier on the battery. If the picture ever stays black, it goes back by itself.',
      facts: ['macOS 14 or later', '53 % fewer pixels than Full HD', 'No account, no network access', 'Open source · GPL-3.0'],
      timeline: [
        { state: 'done', text: 'Virtual display with three resolutions, tested with a Mac mini and an iPad Air 11″' },
        { state: 'done', text: 'Settings: custom resolutions, suggestions per iPad model, start at login, shortcuts' },
        { state: 'now',  text: 'Version 1.0, code public on GitHub' },
        { state: 'next', text: 'Next: measure data use and battery life' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'tubeshield',
    status: 'new',
    featured: true,
    group: 'tools',
    art: {
      src: 'img/art-tubeshield.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung von TubeShield: Video-Startseite ohne Vorschläge – nur ein Suchfeld – daneben das TubeShield-Popup mit vier eingeschalteten Schaltern',
        en: 'Drawing of TubeShield: a video start page without suggestions – only a search field – next to the TubeShield popup with four switches turned on'
      }
    },
    image: {
      src: 'img/tubeshield-screenshot.svg',
      w: 720, h: 540,
      alt: {
        de: 'Screenshot: YouTube-Startseite ohne Vorschläge und ohne Shorts, daneben das TubeShield-Popup mit vier eingeschalteten Schaltern',
        en: 'Screenshot: the YouTube home page without recommendations or Shorts, next to the TubeShield popup with four switches turned on'
      }
    },
    build: {
      href: 'https://github.com/DesignStraub/tubeshield',
      label: { de: 'Code auf GitHub', en: 'Code on GitHub' }
    },
    de: {
      title: 'TubeShield',
      tagline: 'Ein Open-Source-Adblocker für Safari – mit YouTube-Auto-Pause-Block.',
      text: 'Blockiert Werbung und Tracker auf allen Websites und überspringt Werbung auf YouTube. Dazu bestätigt TubeShield YouTubes Frage „Video pausiert. Weiterschauen?“ automatisch, damit Musik und lange Videos einfach weiterlaufen. Auf Wunsch blendet es die Vorschläge der YouTube-Startseite und alle Shorts aus. Keine Konten, keine Telemetrie, keine Daten – das Blockieren übernimmt Safari selbst. TubeShield bleibt immer Open Source; weitere Funktionen kommen dazu.',
      facts: ['Safari · macOS', '≈ 93.000 Filterregeln', 'Sammelt keine Daten', 'Open Source · GPL-3.0'],
      timeline: [
        { state: 'done', text: 'Werbung und Tracker auf allen Websites blockieren (EasyList, EasyPrivacy, EasyList Germany)' },
        { state: 'done', text: 'YouTube: Werbung überspringen, Premium-Dialoge schließen, Auto-Pause verhindern' },
        { state: 'done', text: 'Schalter für eine Startseite ohne Vorschläge und für das Ausblenden von Shorts' },
        { state: 'now',  text: 'Version 1.3 im täglichen Einsatz, Code öffentlich auf GitHub' },
        { state: 'next', text: 'Als Nächstes: weitere Funktionen' }
      ]
    },
    en: {
      title: 'TubeShield',
      tagline: 'An open-source ad blocker for Safari – with a YouTube auto-pause block.',
      text: 'Blocks ads and trackers on every website and skips ads on YouTube. TubeShield also answers YouTube’s “Video paused. Continue watching?” prompt for you, so music and long videos simply keep playing. If you like, it hides the YouTube home feed and all Shorts. No accounts, no telemetry, no data – Safari does the blocking itself. TubeShield will always stay open source; more features are on the way.',
      facts: ['Safari · macOS', '≈ 93,000 filter rules', 'Collects no data', 'Open source · GPL-3.0'],
      timeline: [
        { state: 'done', text: 'Block ads and trackers on every website (EasyList, EasyPrivacy, EasyList Germany)' },
        { state: 'done', text: 'YouTube: skip ads, close Premium dialogs, prevent auto-pause' },
        { state: 'done', text: 'Switches for a home page without recommendations and for hiding Shorts' },
        { state: 'now',  text: 'Version 1.3 in daily use, code public on GitHub' },
        { state: 'next', text: 'Next: more features' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'raumplaner',
    status: 'new',
    featured: true,
    group: 'tools',
    art: {
      src: 'img/art-raumplaner.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung des Raumplaners: Grundriss einer 3-Zimmer-Wohnung mit dicken Wänden, links Werkzeuge, rechts die Liste der Räume',
        en: 'Drawing of the room planner: a floor plan of a three-room flat with thick walls, tools on the left and the list of rooms on the right'
      }
    },
    image: {
      src: 'img/raumplaner-screenshot.jpg',
      w: 1600, h: 1000,
      alt: {
        de: 'Screenshot des Raumplaners: Grundriss einer 3-Zimmer-Wohnung mit farbigen Räumen, links Werkzeuge und Voreinstellungen, rechts die Raumliste mit Flächen',
        en: 'Screenshot of the room planner: floor plan of a three-room flat with coloured rooms, tools and defaults on the left, the room list with areas on the right'
      }
    },
    demo: {
      href: 'https://designstraub.github.io/raumplaner/',
      label: { de: 'Im Browser öffnen', en: 'Open in the browser' }
    },
    build: {
      href: 'https://github.com/DesignStraub/raumplaner',
      label: { de: 'Code auf GitHub', en: 'Code on GitHub' }
    },
    de: {
      title: 'Raumplaner',
      tagline: 'Grundriss zeichnen und die Wohnung in 3D einrichten – direkt im Browser.',
      text: 'Grundriss zeichnen oder Vorlage wählen, Räume benennen und die Wohnung in 3D einrichten – Wandtexturen, Böden, Türen und Fenster. Läuft im Browser und auf dem Handy.',
      facts: ['Browser · Handy', 'three.js', 'Eine HTML-Datei', 'Kein Konto'],
      timeline: [
        { state: 'done', text: 'Grundriss-Editor: Vorlagen, Rechteck und Vieleck, Räume benennen' },
        { state: 'done', text: '3D-Einrichtung: Texturen pro Wandseite und Boden, Türen und Fenster, begehbar' },
        { state: 'now',  text: 'Online über GitHub Pages, Code öffentlich' }
      ]
    },
    en: {
      title: 'Room Planner',
      tagline: 'Draw a floor plan and furnish the flat in 3D – right in the browser.',
      text: 'Draw a floor plan or pick a template, name the rooms and fit out the flat in 3D – wall textures, floors, doors and windows. Runs in the browser and on your phone.',
      facts: ['Browser · phone', 'three.js', 'A single HTML file', 'No account'],
      timeline: [
        { state: 'done', text: 'Floor plan editor: templates, rectangles and polygons, room names' },
        { state: 'done', text: '3D fit-out: textures per wall side and floor, doors and windows, walkable' },
        { state: 'now',  text: 'Online via GitHub Pages, code public' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'lifebar',
    status: 'live',
    featured: true,
    group: 'tools',
    link: 'lifebar.html',
    art: {
      src: 'img/art-lifebar.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung der LifeBar: ein langes schwarzes Balkendisplay mit Uhrzeit, Tagesbalken und Weltherz auf einem kleinen weißen Fuß',
        en: 'Drawing of the LifeBar: a long black bar display with the time, a progress bar of the day and the world heart, on a small white stand'
      }
    },
    image: {
      src: 'img/lifebar-device.jpg',
      w: 2000, h: 1198,
      alt: {
        de: 'Die LifeBar auf dem Schreibtisch: blaues gedrucktes Gehäuse mit schmalem Balkendisplay, Lockscreen mit Uhrzeit, Level und EXP',
        en: 'The LifeBar on a desk: blue printed case with a narrow bar display, lock screen showing time, level and EXP'
      }
    },
    gallery: [
      {
        src: 'img/lifebar-deck-cad.jpg', w: 1600, h: 1022,
        caption: { de: 'In Arbeit: Gehäuse mit drei Tasten und Drehknopf (CAD, noch nicht gedruckt)', en: 'In progress: case with three keys and a knob (CAD, not printed yet)' },
        alt: {
          de: 'CAD-Ansicht eines weißen Pultgehäuses mit Balkendisplay, drei Medientasten, Drehknopf und kleinem Weltherz-Logo vorn',
          en: 'CAD view of a white desk console with a bar display, three media keys, a knob and a small World Heart logo on the front'
        }
      }
    ],
    build: { href: 'https://github.com/DesignStraub/lifebar' },
    de: {
      title: 'LifeBar',
      tagline: 'Ein Werkzeug für die eigene Zeit – fertig gebaut und täglich im Einsatz.',
      text: 'Gamification fürs echte Leben auf eigener Hardware: ein Balkendisplay auf dem Schreibtisch, das investierte Minuten in EXP, Level und verdiente Titel verwandelt. Du siehst auf einen Blick, wohin deine Woche geht – ohne App, ohne Konto. Alles bleibt auf dem Gerät.',
      facts: ['ESP32-S3', 'Bar-Display', '100 % lokal', 'Gehäuse aus Fusion 360'],
      timeline: [
        { state: 'done', text: 'Idee: eine Ressourcenleiste wie im Strategiespiel' },
        { state: 'done', text: 'Eigenes Board-Setup, gedrucktes Gehäuse, Firmware läuft' },
        { state: 'done', text: 'Bedienung über Tasten, Oberfläche neu in Schwarz-Weiß' },
        { state: 'now',  text: 'Täglich im Einsatz, Repo öffentlich' },
        { state: 'next', text: 'Als Nächstes: Gehäuse mit Tasten und Drehknopf drucken, Bauanleitung ausbauen' }
      ]
    },
    en: {
      title: 'LifeBar',
      tagline: 'A tool for your own time – built and in daily use.',
      text: 'Gamification for real life on its own hardware: a bar display on your desk that turns invested minutes into EXP, levels and earned titles. You see at a glance where your week is going – no app, no account. Everything stays on the device.',
      facts: ['ESP32-S3', 'Bar display', '100% local', 'Case designed in Fusion 360'],
      timeline: [
        { state: 'done', text: 'Idea: a resource bar like in a strategy game' },
        { state: 'done', text: 'Board set up, printed case, firmware running' },
        { state: 'done', text: 'Hardware controls, interface restyled in black and white' },
        { state: 'now',  text: 'In daily use, repository public' },
        { state: 'next', text: 'Next: print the case with keys and knob, expand the build guide' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'glidesplit',
    status: 'concept',
    featured: true,
    group: 'tools',
    art: {
      src: 'img/art-glidesplit.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung der GlideSplit: zwei Tastaturhälften mit je einem Maus-Griff hinten',
        en: 'Drawing of the GlideSplit: two keyboard halves, each with a mouse grip at the back'
      }
    },
    image: {
      src: 'img/glidesplit-hero.jpg',
      w: 1600, h: 1000,
      alt: {
        de: 'Render der GlideSplit: zwei Tastaturhälften mit je einem Maus-Griff hinten',
        en: 'Render of GlideSplit: two keyboard halves, each with a mouse grip at the back'
      }
    },
    build: {
      href: 'https://github.com/DesignStraub/glidesplit',
      label: { de: 'Konzept auf GitHub', en: 'Concept on GitHub' }
    },
    follow: {
      href: 'https://youtube.com/shorts/S3FE6H6Afo0',
      label: { de: 'Video ansehen', en: 'Watch the video' }
    },
    de: {
      title: 'GlideSplit',
      tagline: 'Eine kabellose Split-Tastatur, deren Hälften auch die Maus sind.',
      text: 'Jede Hälfte hat hinten einen Maus-Griff und unten einen optischen Sensor. Beide bewegen den Cursor – die Hände bleiben auf der Tastatur. Gedacht für Büro und Alltag. Ein durchgerechnetes Konzept mit CAD, Teileliste und Firmware-Plan.',
      facts: ['ZMK', 'nRF52840', 'PMW3610-Sensor', 'Kabellos'],
      timeline: [
        { state: 'done', text: 'Konzept, CAD, Teileliste, Kostenschätzung' },
        { state: 'done', text: 'Veröffentlicht: Repo und Video' },
        { state: 'next', text: 'Als Nächstes: erster Prototyp' }
      ]
    },
    en: {
      title: 'GlideSplit',
      tagline: 'A wireless split keyboard whose halves are also the mouse.',
      text: 'Each half has a mouse grip at the back and an optical sensor underneath. Both move the cursor – your hands stay on the keyboard. Meant for office and everyday use. A worked-out concept with CAD, parts list and firmware plan.',
      facts: ['ZMK', 'nRF52840', 'PMW3610 sensor', 'Wireless'],
      timeline: [
        { state: 'done', text: 'Concept, CAD, parts list, cost estimate' },
        { state: 'done', text: 'Published: repository and video' },
        { state: 'next', text: 'Next: first prototype' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'lichtbalken',
    status: 'concept',
    featured: true,
    group: 'tools',
    art: {
      src: 'img/art-lichtbalken.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung des Lichtbalkens: eine lange Holzleuchte mit schwarzen Enden an der Decke, ihr Licht fällt auf ein Sofa',
        en: 'Drawing of the Lichtbalken: a long wooden light bar with black ends on the ceiling, its light falling on a sofa'
      }
    },
    image: {
      src: 'img/lichtbalken-hero.jpg',
      w: 1600, h: 1066,
      alt: {
        de: 'Render eines Wohnzimmers am Abend: Der 3 m lange Lichtbalken aus Eiche hängt flach an der Decke über Sofa und Tisch',
        en: 'Render of a living room in the evening: the 3 m oak light bar sits flat on the ceiling above a sofa and a table'
      }
    },
    gallery: [
      {
        src: 'img/lichtbalken-end.jpg', w: 1050, h: 700,
        caption: { de: 'Schwarzes gedrucktes Ende mit Schlitzen', en: 'Black printed end with slots' },
        alt: {
          de: 'Render des Leuchtenendes: schwarze gerundete Kappe mit sieben senkrechten Schlitzen an einem Eichenkörper mit leuchtender Unterseite',
          en: 'Render of the end of the light: a black rounded cap with seven vertical slots on an oak body with a glowing underside'
        }
      },
      {
        src: 'img/lichtbalken-inside.jpg', w: 1530, h: 935,
        caption: { de: 'Blick von oben: Stahlwinkel, Klemmdose, Netzteil und Platz für den ESP32', en: 'View from above: steel brackets, junction box, power supply and space for the ESP32' },
        alt: {
          de: 'CAD-Render von oben in den offenen Holzkörper mit Stahlwinkeln, weißer Klemmdose, schwarzem Netzteil und grüner Platine',
          en: 'CAD render looking down into the open wooden body with steel brackets, a white junction box, a black power supply and a green board'
        }
      }
    ],
    build: {
      href: 'https://github.com/DesignStraub/lichtbalken',
      label: { de: 'CAD & Konzept auf GitHub', en: 'CAD & concept on GitHub' }
    },
    de: {
      title: 'Lichtbalken',
      tagline: 'Eine schmale Deckenleuchte aus Eiche, 1 bis 3 Meter lang.',
      text: 'Außen Eiche mit schwarzen gedruckten Enden, innen eine durchgehende Lichtlinie in Warm- und Kaltweiß. Ein ESP32 soll sie über Matter ins Smarthome bringen. Alle Druckteile passen auf ein Druckbett mit 34 cm, die Länge ergibt sich aus der Zahl der Module. Zur Montage zu zweit hängt die Leuchte erst an zwei Schlaufen, dann wird sie von der Seite verschraubt. Ein durchgerechnetes Konzept, noch nicht gebaut.',
      facts: ['7 cm breit', '1, 2 oder 3 m', '24 V, 16 W je Meter', 'ESP32, Matter geplant'],
      timeline: [
        { state: 'done', text: 'Konstruktion in Fusion 360, Druckteile, Schaltplan und Kosten' },
        { state: 'done', text: 'Wärme, Durchbiegung und Halterung überschlagen' },
        { state: 'done', text: 'Veröffentlicht: Repo mit Konzept und CAD' },
        { state: 'next', text: 'Als Nächstes: Prototyp bauen, Temperatur messen, Firmware schreiben' }
      ]
    },
    en: {
      title: 'Lichtbalken',
      tagline: 'A slim oak ceiling light, 1 to 3 metres long.',
      text: 'Oak on the outside with black printed ends, one continuous line of warm and cool white light inside. An ESP32 is meant to bring it into the smart home over Matter. Every printed part fits a 34 cm print bed, and the number of modules sets the length. Two people can mount it: the light first hangs from two loops, then it is screwed in place from the side. A worked-out concept, not built yet.',
      facts: ['7 cm wide', '1, 2 or 3 m', '24 V, 16 W per metre', 'ESP32, Matter planned'],
      timeline: [
        { state: 'done', text: 'Designed in Fusion 360: printed parts, wiring diagram and costs' },
        { state: 'done', text: 'Rough calculations for heat, sag and mounting' },
        { state: 'done', text: 'Published: repository with concept and CAD' },
        { state: 'next', text: 'Next: build a prototype, measure temperature, write the firmware' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'zwei-baeumchen',
    status: 'concept',
    featured: true,
    group: 'tools',
    art: {
      src: 'img/art-baeumchen.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung der Lampe Zwei Bäumchen: ein großer und ein kleiner Holzstamm mit leuchtenden Kronen auf einem schwarzen Fuß mit drei Tasten, daneben eine Tasse',
        en: 'Drawing of the Zwei Bäumchen lamp: one tall and one short wooden trunk with glowing crowns on a black base with three keys, next to a mug'
      }
    },
    image: {
      src: 'img/baeumchen-hero.jpg',
      w: 1600, h: 1066,
      alt: {
        de: 'Render eines Schreibtischs am Abend: Die Lampe mit zwei Eichenstämmen und warm leuchtenden Kronen steht zwischen Büchern, Notizbuch und Tasse',
        en: 'Render of a desk in the evening: the lamp with two oak trunks and warm glowing crowns stands between books, a notebook and a mug'
      }
    },
    gallery: [
      {
        src: 'img/baeumchen-colours.jpg', w: 1620, h: 960,
        caption: { de: 'Bernstein, Sonnenuntergang und Wald: Die mittlere Taste wechselt die Farbe', en: 'Amber, sunset and forest: the middle key changes the colour' },
        alt: {
          de: 'Drei Render der Lampe nebeneinander: beide Kronen in warmem Bernstein, in Orange und Pink, in Hellgrün und Mint',
          en: 'Three renders of the lamp side by side: both crowns in warm amber, in orange and pink, in light green and mint'
        }
      },
      {
        src: 'img/baeumchen-inside.jpg', w: 1600, h: 564,
        caption: { de: 'Elektronik im Fuß, LEDs auf Alurohr, fertige Lampe', en: 'Electronics in the base, LEDs on aluminium tube, finished lamp' },
        alt: {
          de: 'CAD-Bilder: Bodenplatte mit Platine, USB-C-Anschluss und drei Switches, die Eichenstämme mit den LED-Trägern, die fertige Lampe',
          en: 'CAD images: base plate with circuit board, USB-C port and three switches, the oak trunks with the LED carriers, the finished lamp'
        }
      }
    ],
    build: {
      href: 'https://github.com/DesignStraub/zwei-baeumchen',
      label: { de: 'CAD & Konzept auf GitHub', en: 'CAD & concept on GitHub' }
    },
    follow: {
      href: 'https://www.youtube.com/shorts/bjdrkfkqM4I',
      label: { de: 'Video ansehen', en: 'Watch the video' }
    },
    de: {
      title: 'Zwei Bäumchen',
      tagline: 'Eine kleine Schreibtischlampe, die aussieht wie zwei Bäume.',
      text: 'Zwei Stämme aus Eiche, darauf gedruckte weiße Kronen, die von innen leuchten. Die Lampe soll den Schreibtisch nicht ausleuchten, sondern gemütlicher machen. Drei Tastatur-Switches machen sie dunkler, heller oder wechseln die Farbe, und beide Kronen können verschieden leuchten. Strom kommt über USB-C, ein ESP32 soll sie über Matter ins Smarthome bringen. Die kleine Schwester vom Lichtbalken, durchgerechnet und noch nicht gebaut.',
      facts: ['27 cm hoch', 'USB-C, 3,5 W', 'Warmweiß und Farbe', 'ESP32, Matter geplant'],
      timeline: [
        { state: 'done', text: 'Konstruktion in Fusion 360, Druckteile, Schaltplan und Kosten' },
        { state: 'done', text: 'Strom, Wärme und Standfestigkeit überschlagen' },
        { state: 'done', text: 'Veröffentlicht: Repo mit Konzept und CAD, dazu ein Video' },
        { state: 'next', text: 'Als Nächstes: Prototyp bauen, Temperatur messen, Firmware schreiben' }
      ]
    },
    en: {
      title: 'Zwei Bäumchen',
      tagline: 'A small desk lamp that looks like two trees.',
      text: 'Two oak trunks carry white printed crowns that glow from within. The lamp is meant to make a desk cosier, not to light up the work on it. Three keyboard switches make it dimmer, brighter or change the colour, and each crown can glow in its own colour. Power comes over USB-C, and an ESP32 is meant to bring it into the smart home over Matter. The little sister of the Lichtbalken, worked out on paper and not built yet.',
      facts: ['27 cm tall', 'USB-C, 3.5 W', 'Warm white and colour', 'ESP32, Matter planned'],
      timeline: [
        { state: 'done', text: 'Designed in Fusion 360: printed parts, wiring diagram and costs' },
        { state: 'done', text: 'Rough calculations for power, heat and stability' },
        { state: 'done', text: 'Published: repository with concept and CAD, plus a video' },
        { state: 'next', text: 'Next: build a prototype, measure temperature, write the firmware' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'pc-gehaeuse',
    status: 'concept',
    featured: true,
    group: 'tools',
    art: {
      src: 'img/art-pc-gehaeuse.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung eines flachen weißen PC-Gehäuses mit Glasdeckel und Herz-Taster, daneben ein Bildschirm',
        en: 'Drawing of a flat white PC case with a glass top and a heart button, next to a monitor'
      }
    },
    image: {
      src: 'img/pc-gehaeuse-hero.jpg',
      w: 1600, h: 1066,
      alt: {
        de: 'Render eines aufgeräumten Schreibtischs am Abend: das flache weiße PC-Gehäuse mit leuchtendem Weltherz unter dem Bildschirm, rechts die Lampe Zwei Bäumchen',
        en: 'Render of a tidy desk in the evening: the flat white PC case with its glowing world heart under the monitor, the Zwei Bäumchen lamp on the right'
      }
    },
    gallery: [
      {
        src: 'img/pc-gehaeuse-desk.jpg', w: 1600, h: 1066,
        caption: { de: '9 cm hoch: Der PC passt unter einen Bildschirm am Arm', en: '9 cm tall: the PC fits under a monitor on an arm' },
        alt: {
          de: 'Render bei Tag: Nussbaumtisch von schräg oben, das flache weiße PC-Gehäuse unter dem Bildschirm, dazu Lautsprecher, Lampe, Tastatur, Maus und Pflanze',
          en: 'Daytime render: a walnut desk seen from above at an angle, the flat white PC case under the monitor, with speakers, lamp, keyboard, mouse and a plant'
        }
      },
      {
        src: 'img/pc-gehaeuse-close.jpg', w: 1600, h: 1066,
        caption: { de: 'Das Weltherz ist der Einschalter und leuchtet, wenn der PC läuft', en: 'The world heart is the power button and glows while the PC is on' },
        alt: {
          de: 'Render aus der Nähe: weißes Gehäuse unter dem Bildschirm, durch den Glasdeckel sieht man die Bauteile, links auf der Front leuchtet das Weltherz',
          en: 'Close-up render: white case under the monitor, the parts visible through the glass top, the world heart glowing on the left of the front'
        }
      },
      {
        src: 'img/pc-gehaeuse-inside.jpg', w: 1600, h: 1200,
        caption: { de: 'Luftweg: frische Luft von rechts und unten, warme Luft links hinaus', en: 'Airflow: fresh air from the right and below, warm air out on the left' },
        alt: {
          de: 'Render von oben ohne Glas: links zwei Lüfter und die Grafikkarte, rechts Mainboard mit Kühler und Netzteil, Pfeile zeigen den Luftweg',
          en: 'Top view render without the glass: two fans and the graphics card on the left, mainboard with cooler and power supply on the right, arrows show the airflow'
        }
      },
      {
        src: 'img/pc-gehaeuse-cables.jpg', w: 1600, h: 1200,
        caption: { de: 'Das Netzkabel läuft innen von der Buchse hinten nach vorn zum Netzteil', en: 'The mains cable runs inside from the socket at the back to the power supply at the front' },
        alt: {
          de: 'Render aus der Nähe: schwarzes Netzkabel an der rechten Gehäusewand, weiße Kabel vom Netzteil zum Mainboard und der Kühler mit Lüfter',
          en: 'Close-up render: black mains cable along the right wall, white cables from the power supply to the mainboard, and the cooler with its fan'
        }
      }
    ],
    build: {
      href: 'https://github.com/DesignStraub/flat-pc-case',
      label: { de: 'CAD & Anleitung auf GitHub', en: 'CAD & guide on GitHub' }
    },
    de: {
      title: 'Flaches PC-Gehäuse',
      tagline: 'Ein Mini-ITX-PC, der flach auf dem Schreibtisch liegt.',
      text: 'Ein weißes Gehäuse aus dem 3D-Drucker mit einer Glasplatte obendrauf, nur 9 cm hoch. Zwei gedruckte Schieber halten das Glas, ganz ohne Kleber. Die Grafikkarte liegt flach auf einem flexiblen Adapterkabel und saugt frische Luft von unten, zwei Lüfter schieben die warme Luft links hinaus. Eine Aluplatte trägt alle Bauteile. Das Weltherz auf der Front ist der Einschalter. Fertig konstruiert und überschlagen, aber noch nicht gebaut.',
      facts: ['41 × 32 × 9 cm', 'Mini-ITX, SFX-Netzteil', 'Grafikkarte bis 28 cm', '3D-Druck, Glas, Alu'],
      timeline: [
        { state: 'done', text: 'Konstruktion in Fusion 360, Druckteile auf Kollisionen und Druckbett geprüft' },
        { state: 'done', text: 'Wärme überschlagen und Luftführung verbessert' },
        { state: 'done', text: 'Kabelwege geplant, auch fürs Netzkabel im Gehäuse' },
        { state: 'done', text: 'CAD, Druckdateien, Stückliste mit Kosten und Montageanleitung auf GitHub' },
        { state: 'next', text: 'Als Nächstes: Probedruck, Temperaturen messen' }
      ]
    },
    en: {
      title: 'Flat PC case',
      tagline: 'A Mini-ITX PC that lies flat on your desk.',
      text: 'A white 3D-printed case with a glass plate on top, only 9 cm tall. Two printed sliders hold the glass, without any glue. The graphics card lies flat on a flexible riser cable and draws fresh air from below, while two fans push the warm air out on the left. An aluminium plate carries all the parts. The world heart on the front is the power button. Fully designed, with rough calculations, but not built yet.',
      facts: ['41 × 32 × 9 cm', 'Mini-ITX, SFX power supply', 'Graphics cards up to 28 cm', '3D print, glass, aluminium'],
      timeline: [
        { state: 'done', text: 'Designed in Fusion 360, printed parts checked for collisions and bed size' },
        { state: 'done', text: 'Rough heat calculation and improved airflow' },
        { state: 'done', text: 'Cable routes planned, including the mains cable inside the case' },
        { state: 'done', text: 'CAD, print files, parts list with costs and assembly guide on GitHub (in German)' },
        { state: 'next', text: 'Next: test print, measure temperatures' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'klapptiere',
    status: 'concept',
    featured: true,
    group: 'tools',
    art: {
      src: 'img/art-klapptiere.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung eines Holzbretts mit vier Klapphaken: Elefant, Katze, Krake und Schwan, daran Schlüssel und ein Stoffbeutel',
        en: 'Drawing of a wooden board with four fold-out hooks: elephant, cat, octopus and swan, holding keys and a tote bag'
      }
    },
    image: {
      src: 'img/klapptiere-hero.jpg',
      w: 1600, h: 1066,
      alt: {
        de: 'Render: Auf einem Holzbrett sitzen ein grauer Elefant, eine schwarze Katze, eine orange Krake und ein weißer Schwan, ihre ausgeklappten Haken halten Schlüssel und einen Stoffbeutel',
        en: 'Render: a grey elephant, a black cat, an orange octopus and a white swan on a wooden board, their fold-out hooks holding keys and a cloth bag'
      }
    },
    gallery: [
      {
        src: 'img/klapptiere-closed.jpg', w: 1400, h: 840,
        caption: { de: 'Eingeklappt liegen Rüssel, Schwanz, Fangarm und Hals am Körper', en: 'Folded in, the trunk, tail, tentacle and neck rest against the body' },
        alt: {
          de: 'Render von vorn: alle vier Tiere auf dem Holzbrett mit eingeklappten Haken',
          en: 'Front view render: all four animals on the wooden board with their hooks folded in'
        }
      },
      {
        src: 'img/klapptiere-parts.jpg', w: 1400, h: 1050,
        caption: { de: 'Zwei Druckteile, ein Stift und zwei Schrauben je Tier', en: 'Two printed parts, one pin and two screws per animal' },
        alt: {
          de: 'Explosionsbild des Elefanten: Holzbrett, Stift, schwarzer Rüssel, grauer Körper und zwei Schrauben',
          en: 'Exploded view of the elephant: wooden board, pin, black trunk, grey body and two screws'
        }
      }
    ],
    build: {
      href: 'https://github.com/DesignStraub/klapptiere',
      label: { de: 'Druckdateien & CAD auf GitHub', en: 'Print files & CAD on GitHub' }
    },
    de: {
      title: 'Klapptiere',
      tagline: 'Vier Tiere, die aus altem Holz eine Garderobe machen.',
      text: 'Elefant, Katze, Krake und Schwan halten Jacken und Taschen an Rüssel, Schwanz, Fangarm und Hals. Ein Druck auf das untere Ende, und der Haken kippt heraus. Hochgeschoben bleibt er durch sein eigenes Gewicht stehen, ganz ohne Feder oder Magnet. Jedes Tier besteht aus zwei Druckteilen und einem Stift und passt mit zwei Schrauben auf fast jedes Brett, auch vom Sperrmüll. Gerechnet und im Slicer geprüft, aber noch nicht gedruckt.',
      facts: ['4 Tiere', 'Ab 7 cm Bretthöhe', '8 kg je Haken, gerechnet', 'Druck ohne Stützen'],
      timeline: [
        { state: 'done', text: 'Alle vier Tiere konstruiert, Klappbewegung im Modell geprüft' },
        { state: 'done', text: 'Traglast gerechnet, Druckteile im Slicer geprüft' },
        { state: 'done', text: 'Veröffentlicht: Druckdateien, CAD und Bauanleitung' },
        { state: 'next', text: 'Als Nächstes: Probedruck und Belastung mit Gewichten' }
      ]
    },
    en: {
      title: 'Klapptiere',
      tagline: 'Four animals that turn old wood into a coat rack.',
      text: 'An elephant, a cat, an octopus and a swan hold coats and bags on a trunk, tail, tentacle and neck. Press at the bottom and the hook tips out. Push it back up and its own weight keeps it there, with no spring or magnet. Each animal is two printed parts and a pin, and two screws fix it to almost any board, even one from the scrap pile. Calculated and checked in the slicer, but not printed yet.',
      facts: ['4 animals', 'Boards from 7 cm tall', '8 kg per hook, calculated', 'Prints without supports'],
      timeline: [
        { state: 'done', text: 'All four animals designed, folding motion checked in the model' },
        { state: 'done', text: 'Load calculated, printed parts checked in the slicer' },
        { state: 'done', text: 'Published: print files, CAD and building guide' },
        { state: 'next', text: 'Next: test print and a load test with weights' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'badge',
    status: 'new',
    featured: false,
    group: 'design',
    art: {
      src: 'img/art-badge.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung des Laptop-Badges: das Weltherz als runder schwarzer Badge auf einem weißen Laptop-Deckel',
        en: 'Drawing of the laptop badge: the world heart as a round black badge on a white laptop lid'
      }
    },
    image: {
      src: 'img/badge-laptop.jpg',
      w: 900, h: 1200,
      alt: {
        de: 'Das schwarz-weiße Weltherz-Badge auf einem silbernen Laptop-Deckel',
        en: 'The black-and-white World Heart badge on a silver laptop lid'
      }
    },
    gallery: [
      {
        src: 'img/badge.jpg', w: 900, h: 1200,
        caption: { de: 'Zweifarbig gedruckt', en: 'Printed in two colours' },
        alt: {
          de: 'Nahaufnahme des runden Badges: weißes Herz mit schwarzer Weltkarte auf schwarzem Grund',
          en: 'Close-up of the round badge: a white heart with a black world map on a black disc'
        }
      }
    ],
    build: {
      href: 'https://makerworld.com/models/3447099-heart-world-laptop-logo-badge-coaster',
      label: { de: 'Datei auf MakerWorld', en: 'File on MakerWorld' }
    },
    de: {
      title: 'Laptop-Badge – Weltherz',
      tagline: 'Das Logo zum Aufkleben, aus dem 3D-Drucker.',
      text: 'Ein 3D-gedrucktes Weltherz-Cover für den Laptop-Deckel. Die Druckdatei ist frei – druck es selbst in deiner Lieblingsfarbe.',
      facts: ['3D-Druck', 'Freie Datei'],
      timeline: [
        { state: 'done', text: 'Entworfen und gedruckt' },
        { state: 'now',  text: 'Datei frei auf MakerWorld' }
      ]
    },
    en: {
      title: 'Laptop badge – World Heart',
      tagline: 'The logo for your laptop, from the 3D printer.',
      text: 'A 3D-printed World Heart cover for your laptop lid. The print file is free – print it yourself in your favourite colour.',
      facts: ['3D printed', 'Free file'],
      timeline: [
        { state: 'done', text: 'Designed and printed' },
        { state: 'now',  text: 'File free on MakerWorld' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'lifebar-stand',
    status: 'free',
    featured: false,
    group: 'design',
    art: {
      src: 'img/art-lifebar-stand.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung des LifeBar-Standfußes: keilförmiger Fuß mit Balkendisplay und Weltherz vorne',
        en: 'Drawing of the LifeBar stand: a wedge-shaped stand with the bar display and the world heart on its front'
      }
    },
    image: {
      src: 'img/lifebar-stand.jpg',
      w: 1400, h: 1050,
      alt: { de: 'Render des LifeBar-Standfußes mit Display und Weltherz-Logo', en: 'Render of the LifeBar desk stand with display and World Heart logo' }
    },
    build: {
      href: 'https://makerworld.com/models/3447599-lifebar-stand-waveshare-esp32-s3-touch-lcd-3-49',
      label: { de: 'Datei auf MakerWorld', en: 'File on MakerWorld' }
    },
    de: { title: 'LifeBar-Standfuß', text: 'Schräger Tischständer für das Waveshare-ESP32-S3-Display der LifeBar, mit und ohne Logo.' },
    en: { title: 'LifeBar desk stand', text: 'Angled desk stand for the LifeBar’s Waveshare ESP32-S3 display, with or without logo.' }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'keycaps',
    status: 'free',
    featured: false,
    group: 'design',
    art: {
      src: 'img/art-keycaps.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung der Low-Profile-Tastenkappen: weiße Tastatur von oben mit flachen hellen Kappen und drei schwarzen Akzenttasten',
        en: 'Drawing of the low-profile keycaps: a white keyboard seen from above with flat light keycaps and three black accent keys'
      }
    },
    image: {
      src: 'img/keycaps-desk.jpg',
      w: 1400, h: 1050,
      alt: { de: 'Weiße Low-Profile-Tastatur mit minimalistischen gedruckten Tastenkappen auf dem Schreibtisch', en: 'White low-profile keyboard with minimalist printed keycaps on a desk' }
    },
    build: {
      href: 'https://makerworld.com/models/3516612-minimalistic-low-profile-keycaps',
      label: { de: 'Datei auf MakerWorld', en: 'File on MakerWorld' }
    },
    de: { title: 'Low-Profile-Tastenkappen', text: 'Minimalistische, flache Tastenkappen zum Selbstdrucken – getestet auf einer 65-%-Tastatur.' },
    en: { title: 'Low-profile keycaps', text: 'Minimalist flat keycaps to print yourself – tested on a 65% keyboard.' }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'skadis',
    status: 'free',
    featured: false,
    group: 'design',
    art: {
      src: 'img/art-skadis.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung der Skadis-Schreibtischwand: weiße Lochwand am Schreibtisch mit Regal, Schraubendreher, Zange, Kabelrolle, Kisten und kleinem Bildschirm',
        en: 'Drawing of the Skadis desk wall: a white pegboard clamped to the desk with a shelf, screwdriver, pliers, a cable roll, boxes and a small screen'
      }
    },
    image: {
      src: 'img/workshop-bench.jpg',
      w: 1600, h: 1200,
      alt: { de: 'Werkbank mit Skadis-Lochwand, die an den Schreibtisch geklemmt ist', en: 'Workbench with a Skadis pegboard clamped to the desk' }
    },
    build: {
      href: 'https://makerworld.com/models/3482229-skadis-desk-wall-clamp-on-pegboard-80-cm-desk',
      label: { de: 'Datei auf MakerWorld', en: 'File on MakerWorld' }
    },
    de: { title: 'Skadis-Schreibtischwand', text: 'Klemm-Halterung, mit der eine Skadis-Lochwand ohne Bohren hinten am Schreibtisch steht.' },
    en: { title: 'Skadis desk wall', text: 'Clamp mount that holds a Skadis pegboard at the back of a desk – no drilling.' }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'trash',
    status: 'free',
    featured: false,
    group: 'design',
    art: {
      src: 'img/art-trash.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung der Gelber-Sack-Halterung: zwei Klemmen unter der Tischplatte halten einen ausziehbaren Rahmen',
        en: 'Drawing of the yellow-bag holder: two clamps under a table top hold a pull-out frame for the bag'
      }
    },
    image: {
      src: 'img/trash-holder.jpg',
      w: 1400, h: 1050,
      alt: { de: 'Render einer ausziehbaren Halterung unter der Tischplatte für den Gelben Sack', en: 'Render of a sliding under-desk holder for a recycling bag' }
    },
    build: {
      href: 'https://makerworld.com/models/3518925-sliding-under-desk-holder-for-gelber-sack',
      label: { de: 'Datei auf MakerWorld', en: 'File on MakerWorld' }
    },
    de: { title: 'Untertisch-Halterung für den Gelben Sack', text: 'Ausziehbarer Rahmen, der unter die Tischplatte geklemmt wird. Hält den Gelben Sack griffbereit und verschwindet danach wieder.' },
    en: { title: 'Under-desk recycling bag holder', text: 'Sliding frame that clamps under the desk. Keeps the recycling bag within reach and slides away afterwards.' }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'stickers',
    status: 'free',
    featured: false,
    group: 'design',
    art: {
      src: 'img/art-stickers.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung von Stickern und Lesezeichen: quadratischer Sticker mit Weltherz, schwarzes Lesezeichen mit Band und ein kleiner runder Sticker',
        en: 'Drawing of stickers and bookmarks: a square sticker with the world heart, a black bookmark with a ribbon and a small round sticker'
      }
    },
    image: {
      src: 'sticker.png',
      w: 720, h: 720,
      alt: { de: 'Der OneHumanity-Sticker', en: 'The OneHumanity sticker' }
    },
    build: {
      href: 'oneforall.pdf',
      label: { de: 'Druck-PDF laden', en: 'Download print PDF' }
    },
    de: {
      title: 'Sticker & Lesezeichen',
      tagline: 'Kleine Botschaften für gute Orte.',
      text: 'Sticker und Lesezeichen mit dem Weltherz, dazu ein Druck-PDF für zu Hause. Druck sie, teil sie, kleb sie irgendwohin, wo sie jemandem den Tag besser machen.',
      facts: ['Frei zum Drucken', 'Druck-PDF'],
      timeline: [
        { state: 'done', text: 'Erste Sets gedruckt und verschickt' },
        { state: 'now',  text: 'Frei verfügbar als Druck-PDF' }
      ]
    },
    en: {
      title: 'Stickers & bookmarks',
      tagline: 'Small messages for good places.',
      text: 'Stickers and bookmarks with the world heart, plus a print PDF for home. Print them, share them, put them somewhere they make someone’s day a little better.',
      facts: ['Free to print', 'Print PDF'],
      timeline: [
        { state: 'done', text: 'First sets printed and sent out' },
        { state: 'now',  text: 'Freely available as a print PDF' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'nixie',
    status: 'sketch',
    featured: true,
    group: 'tools',
    art: {
      src: 'img/art-nixie.svg',
      w: 1200, h: 900,
      alt: {
        de: 'Zeichnung der Nixie-Uhr: vier Glasröhren auf einer dunklen Holzleiste an der Wand zeigen 1, 2, 4 und 8',
        en: 'Drawing of the Nixie clock: four glass tubes on a dark wooden bar on the wall, showing the digits 1, 2, 4 and 8'
      }
    },
    image: {
      src: 'img/nixie-clock-walnuss.jpg',
      w: 1600, h: 900,
      alt: {
        de: 'Render der Nixie-Uhr an der Wand: vier leuchtend orangene Röhren zeigen die Ziffern 1, 2, 4 und 8 auf einem Walnussbrett',
        en: 'Render of the nixie clock on the wall: four glowing orange tubes show the digits 1, 2, 4 and 8 on a walnut board'
      }
    },
    build: {
      href: '#TODO-nixie-repo',
      label: { de: 'Dateien & Anleitung', en: 'Files & guide' }
    },
    de: {
      title: 'Nixie-Uhr 4× IN-12',
      tagline: 'Eine Wanduhr mit vier Nixie-Röhren, jede mit eigenem Treiber.',
      text: 'Vier IN-12B-Röhren in Walnuss oder Ahorn, gesteuert von einem ESP32-C5 mit WLAN für 2,4 und 5 GHz. Jede Röhre erzeugt ihre Hochspannung selbst. Die Schaltung pro Röhre stammt aus dem Open-Source-Projekt cnixxi. Die Platine ist entworfen; die Uhr ist ein technisches Konzept.',
      facts: ['4× IN-12B', 'ESP32-C5 · WLAN 2,4/5 GHz', 'Eigener Treiber pro Röhre', 'USB-C 5 V'],
      timeline: [
        { state: 'done', text: 'Schaltplan und vierlagige Platine entworfen (KiCad)' },
        { state: 'done', text: 'Fertigungsdaten, Stückliste und Firmware-Entwurf erstellt' },
        { state: 'next', text: 'Als Nächstes: Platine bestellen und in Betrieb nehmen' }
      ]
    },
    en: {
      title: 'Nixie clock 4× IN-12',
      tagline: 'A wall clock with four nixie tubes, each with its own driver.',
      text: 'Four IN-12B tubes in walnut or maple, driven by an ESP32-C5 with 2.4 and 5 GHz Wi-Fi. Each tube generates its high voltage itself. The circuit per tube comes from the open-source cnixxi project. The board is designed; the clock is a technical concept.',
      facts: ['4× IN-12B', 'ESP32-C5 · Wi-Fi 2.4/5 GHz', 'Own driver per tube', 'USB-C 5 V'],
      timeline: [
        { state: 'done', text: 'Schematic and four-layer board designed (KiCad)' },
        { state: 'done', text: 'Production files, parts list and firmware draft ready' },
        { state: 'next', text: 'Next: order the board and commission it' }
      ]
    }
  },

  /* ---------------- tools.html only ------------------------------- */
  {
    id: 'mode-system',
    status: 'live',
    featured: false,
    group: 'archive',
    link: 'Mode-system-guide.html',
    image: {
      src: 'mode.jpeg',
      w: 1600, h: 1000,
      alt: {
        de: 'Die fünf gedruckten Modus-Karten nebeneinander',
        en: 'The five printed Mode System cards side by side'
      }
    },
    actions: [
      { href: 'Mode-system-guide.html', primary: true, label: { de: 'Guide öffnen', en: 'Open guide' } }
    ],
    de: {
      title: 'Mode System',
      text: 'Fünf Karten, ein paar Regeln, keine App. Jede Karte bringt dich in einen Zustand zur Zeit und benennt, was dieser Zustand ausschließt.',
      timeline: [
        { state: 'done', text: 'Erste Serie gedruckt und laminiert' },
        { state: 'now',  text: 'Im Einsatz, Guide online' }
      ]
    },
    en: {
      title: 'Mode System',
      text: 'Five cards, a few rules, no app. Each card puts you in one state at a time and names what that state leaves out.',
      timeline: [
        { state: 'done', text: 'First printed and laminated series' },
        { state: 'now',  text: 'In use, guide online' }
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'proof',
    status: 'design',
    featured: false,
    group: 'archive',
    link: 'proof.html',
    actions: [
      { href: 'proof.html', primary: true, label: { de: 'Mehr lesen', en: 'Read more' } }
    ],
    de: {
      title: 'Proof',
      text: 'Sieh deinen Tag, wie er wirklich war. Ein Token pro Sache, die passiert ist – ohne Tracking.',
      timeline: [
        { state: 'done', text: 'Konzept und Regeln aufgeschrieben' },
        { state: 'now',  text: 'Die physische Form eines Tokens wird ausgearbeitet' }
      ]
    },
    en: {
      title: 'Proof',
      text: 'See your day as it actually was. One token per thing that happened – no tracking.',
      timeline: [
        { state: 'done', text: 'Concept and rules written down' },
        { state: 'now',  text: 'Working out the physical form of a token' }
      ]
    }
  }

];
