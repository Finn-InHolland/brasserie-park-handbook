// Brasserie Park Handboek: de zalen.
// Elke tekst is een paar: [Nederlands, Engels].
// Oppervlakte, capaciteit en beschrijving komen van brasseriepark.nl/zalen.
// Foto's staan in assets/<zaal-id>/<nummer>.jpg (groot) en <nummer>-sm.jpg (klein).
// Een zaal met `ready: false` heeft nog geen fotoalbum, video's en plattegrond: die onderdelen tonen
// een gekleurd vlak (`tone`) en "Coming soon". Wel kan hij al een hoofdfoto hebben (`hero`, `card`).
// De hoofdfoto's van de andere zalen komen van brasseriepark.nl. Check-list en uitleg werken overal.
// Video's: zet het pad of een YouTube-link bij `src` zodra ze er zijn (zie README).
//
// Brasserie Park Handbook: the rooms. Every text is a pair: [Dutch, English].
// A room with `ready: false` has no photo album, videos or floor plan yet; those show a coloured panel.
// It can already have a main photo (`hero`, `card`).

(function () {
  "use strict";

  // De meubels van de Hooiberg staan in js/layouts.js (te bewerken met de editor, #/editor)
  // The Hooiberg furniture lives in js/layouts.js (editable with the editor, #/editor)
  var LAYOUTS = window.BP_LAYOUTS;

  var hooiberg = {
    id: "hooiberg",
    name: "Hooiberg",
    ready: true,
    size: ["64 m²", "64 m²"],
    max: "50",
    intro: [
      "Zeshoekige ruimte met uitzicht op park de Houtkamp. Bij mooi weer gaan de deuren open naar het ruime terras.",
      "A hexagonal room overlooking park de Houtkamp. In good weather the doors open onto the large terrace."
    ],
    about: [
      "De tafels zijn op veel manieren op te stellen: van één lange dinertafel tot statafels voor een borrel.",
      "The tables can be arranged in many ways: from one long dinner table to high tables for drinks."
    ],
    capacity: [
      { setup: "diner", value: "48" },
      { setup: "borrel", value: "50" },
      { setup: "vergadering", value: "20" }
    ],
    features: [
      ["Zeshoekige zaal", "Hexagonal room"],
      ["Uitzicht op park de Houtkamp", "View of park de Houtkamp"],
      ["Deuren naar het terras", "Doors to the terrace"]
    ],
    flags: ["terras"],
    topics: [
      ["De lange tafel opbouwen", "Setting up the long table"],
      ["Hoezen om de statafels", "Covers on the high tables"],
      ["Het scherm aansluiten", "Connecting the screen"],
      ["De terrasdeuren openen en sluiten", "Opening and closing the terrace doors"]
    ],

    // Foto per onderdeel / Photo per section
    card: "4297",
    hero: "4297",
    sectionPhotos: {
      videos: "4231",
      fotos: "4268",
      plattegrond: "4279",
      checklist: "4235",
      uitleg: "4230",
      quote: "4282"
    },

    // Extra punten op de check-list (zie js/checklists.js) / Extra checklist items (see js/checklists.js)
    checklist: {
      opbouwen: {
        furniture: [
          { id: "hb-long", types: ["diner"], first: true, t: ["Maak één lange tafel, twee tafels breed, midden in de zaal.", "Make one long table, two tables wide, in the middle of the room."] },
          { id: "hb-borrel", types: ["borrel"], first: true, t: ["Statafels in het midden, tafels voor vier langs de ramen.", "High tables in the middle, tables for four along the windows."] },
          { id: "hb-losse", types: ["losse-tafels"], first: true, t: ["Tafels voor vier bij de ramen, houten tafels aan de zijkanten.", "Tables for four by the windows, wooden tables at the sides."] }
        ],
        setting: [
          { id: "hb-cover", types: ["diner"], replaces: "cover", t: ["Per plek: bord met menukaart, bestek op een servet, wijnglas en waterglas.", "Each place: plate with menu card, cutlery on a napkin, wine glass and water glass."] },
          { id: "hb-table", types: ["diner"], replaces: "table-items", t: ["Op tafel: wijnkoelers, kaarsen in emaille kommetjes, peper en zout.", "On the table: wine coolers, candles in enamel bowls, salt and pepper."] },
          { id: "hb-tables", types: ["borrel", "losse-tafels"], first: true, t: ["Op elke tafel: bestekbakje en een kaars in een emaille kommetje.", "On every table: cutlery holder and a candle in an enamel bowl."] }
        ]
      },
      afbouwen: {
        clear: [
          { id: "hb-table-back", types: ["diner"], replaces: "table-items-back", t: ["Wijnkoelers, kaarsen, peper en zout terug op hun vaste plek.", "Wine coolers, candles, salt and pepper back in their usual place."] }
        ]
      }
    },

    // Per opstelling: video's, foto's en de meubels op de plattegrond
    // Per layout: videos, photos and the furniture on the floor plan
    setups: [
      {
        setup: "diner",
        cover: "4261",
        videos: {
          opbouwen: { src: null, poster: "4268" },
          afbouwen: { src: null, poster: "4232" }
        },
        photoGroups: [
          {
            title: ["De opstelling", "The layout"],
            photos: [
              { id: "4268", caption: ["De lange tafel, richting de deuren naar de brasserie", "The long table, facing the doors to the brasserie"] },
              { id: "4261", caption: ["Overzicht: lange tafel, scherm en bijzettafel", "Overview: long table, screen and side table"] },
              { id: "4232", caption: ["De tafel is twee tafels breed, met stoelen aan beide kanten", "The table is two tables wide, with chairs on both sides"] },
              { id: "4231", caption: ["Aan het eind van de tafel staat het scherm, voor de ramen", "The screen stands at the end of the table, in front of the windows"] },
              { id: "4244", caption: ["Richting het park: scherm, glazen deuren en een bijzettafel", "Towards the park: screen, glass doors and a side table"] },
              { id: "4248", caption: ["Overzicht vanaf de parkkant", "Overview from the park side"] },
              { id: "4236", caption: ["Wand met spiegel en lijstjes naast de witte deuren", "Wall with a mirror and frames next to the white doors"] },
              { id: "4273", caption: ["De glazen gevel aan de parkkant", "The glass front on the park side"] },
              { id: "4262", caption: ["Gedekt met wijnkoelers, kaarsen en peper en zout", "Laid with wine coolers, candles, salt and pepper"] }
            ]
          },
          {
            title: ["Gedekte tafel", "Table setting"],
            photos: [
              { id: "4235", caption: ["Bord met menukaart, bestek op een servet, wijn- en waterglas", "Plate with menu card, cutlery on a napkin, wine and water glass"] },
              { id: "4250", caption: ["Hetzelfde couvert van bovenaf", "The same place setting from above"] },
              { id: "4230", caption: ["Kaars in een emaille kommetje en glazen", "Candle in an enamel bowl, and glasses"] }
            ]
          }
        ],
        items: LAYOUTS["diner"]
      },
      {
        setup: "borrel",
        cover: "4299",
        videos: {
          opbouwen: { src: null, poster: "4297" },
          afbouwen: { src: null, poster: "4299" }
        },
        photoGroups: [
          {
            title: ["De opstelling", "The layout"],
            photos: [
              { id: "4297", caption: ["Statafels in het midden, tafels voor vier langs de ramen", "High tables in the middle, tables for four along the windows"] },
              { id: "4299", caption: ["Gezien vanuit de deuren van de brasserie", "Seen from the brasserie doors"] },
              { id: "4289", caption: ["Statafels bij de ramen en een houten tafel aan de zijkant", "High tables by the windows and a wooden table at the side"] },
              { id: "4287", caption: ["Statafels met een zwarte hoes", "High tables with a black cover"] },
              { id: "4295", caption: ["Houten tafel bij de glazen deur aan de binnenplaats", "Wooden table by the glass door to the courtyard"] }
            ]
          },
          {
            title: ["Details", "Details"],
            photos: [
              { id: "4291", caption: ["Statafel van bovenaf, met kaars", "High table from above, with a candle"] }
            ]
          }
        ],
        items: LAYOUTS["borrel"]
      },
      {
        setup: "losse-tafels",
        cover: "4279",
        videos: {
          opbouwen: { src: null, poster: "4282" },
          afbouwen: { src: null, poster: "4279" }
        },
        photoGroups: [
          {
            title: ["De opstelling", "The layout"],
            photos: [
              { id: "4279", caption: ["Tafels voor vier bij de ramen, houten tafels aan de zijkant", "Tables for four by the windows, wooden tables at the side"] },
              { id: "4282", caption: ["Tafels voor vier bij de glazen deuren", "Tables for four by the glass doors"] }
            ]
          },
          {
            title: ["Details", "Details"],
            photos: [
              { id: "4285", caption: ["Houten tafel van bovenaf", "Wooden table from above"] }
            ]
          }
        ],
        items: LAYOUTS["losse-tafels"]
      }
    ],

    // Plattegrond in meters, zoals je binnenkomt: de brasserie onderaan, het park bovenaan.
    // Hoeken met de klok mee, te beginnen rechts van de deuren naar de brasserie.
    // Wand 0 = brasseriekant (onder), wand 3 = parkkant (boven).
    // Floor plan in metres, as you walk in: the brasserie at the bottom, the park at the top.
    // Corners clockwise, starting right of the doors to the brasserie.
    // Wall 0 = brasserie side (bottom), wall 3 = park side (top).
    plan: {
      w: 8,
      h: 8,
      points: [[6, 8], [2, 8], [0, 4], [2, 0], [6, 0], [8, 4]],
      parkWall: 3,
      walls: [
        { glass: [] },
        { glass: [[0.5, 0.94]] },
        { glass: [[0.04, 0.96]] },
        { glass: [[0.04, 0.96]] },
        { glass: [[0.04, 0.96]] },
        { glass: [[0.06, 0.5]] }
      ],
      // `at` is de plek op de wand (0 = begin, 1 = eind) / `at` is the spot along the wall (0 = start, 1 = end)
      doors: [
        { wall: 0, at: 0.5, width: 1.6, swing: true, label: ["Brasserie", "Brasserie"] },
        { wall: 1, at: 0.72, width: 0.9, label: ["Zijdeur", "Side door"] },
        { wall: 2, at: 0.53, width: 1.4, label: ["Terras", "Terrace"] },
        { wall: 3, at: 0.5, width: 1.4, exit: true, label: ["Nooduitgang", "Emergency exit"] },
        { wall: 4, at: 0.47, width: 1.4, label: ["Terras", "Terrace"] },
        { wall: 5, at: 0.28, width: 0.9, label: ["Binnenplaats", "Courtyard"] }
      ]
    }
  };

  // ---------- De andere zalen: één hoofdfoto, de rest volgt / The other rooms: one main photo, the rest follows ----------

  var herenkamer = {
    id: "herenkamer",
    name: "Herenkamer",
    ready: false,
    tone: "#4F5F63",
    card: "herenkamer-3",
    hero: "herenkamer-3",
    sectionPhotos: { checklist: "herenkamer-3", uitleg: "herenkamer-3" },
    size: ["41 m²", "41 m²"],
    max: "35",
    intro: [
      "Onze meest knusse zaal. In de winter brandt de open haard, in de zomer stap je zo het terras op.",
      "Our cosiest room. In winter the fire is lit, in summer you step straight out onto the terrace."
    ],
    about: [
      "Geschikt voor een intiem diner, een kleine vergadering of een borrel.",
      "Suits an intimate dinner, a small meeting or drinks."
    ],
    capacity: [
      { setup: "diner", value: "30" },
      { setup: "borrel", value: "35" },
      { setup: "vergadering", value: "16" }
    ],
    features: [
      ["Open haard", "Fireplace"],
      ["Grenst aan het terras", "Next to the terrace"],
      ["Knus en intiem", "Cosy and intimate"]
    ],
    flags: ["terras", "haard"],
    topics: [
      ["De open haard aansteken en doven", "Lighting and putting out the fire"],
      ["Het terras klaarzetten", "Getting the terrace ready"]
    ],
    setups: [{ setup: "diner" }, { setup: "borrel" }, { setup: "vergadering" }]
  };

  var tuinzaal = {
    id: "tuinzaal",
    name: "Tuinzaal",
    ready: false,
    tone: "#5F6B45",
    card: "tuinzaal-4",
    hero: "tuinzaal-4",
    sectionPhotos: { checklist: "tuinzaal-4", uitleg: "tuinzaal-4" },
    size: ["44 m²", "44 m²"],
    max: "40",
    intro: [
      "Intieme zaal met openslaande deuren naar het terras ernaast. Groene wanden, een stamtafel en een buffetkast.",
      "An intimate room with French doors to the terrace next to it. Green walls, a regulars' table and a sideboard."
    ],
    about: [
      "Geschikt voor borrels, lunches, barbecues en diners.",
      "Suits drinks, lunches, barbecues and dinners."
    ],
    capacity: [
      { setup: "diner", value: "36" },
      { setup: "borrel", value: "40" },
      { setup: "vergadering", value: "16" }
    ],
    features: [
      ["Openslaande deuren naar het terras", "French doors to the terrace"],
      ["Groene wanden", "Green walls"],
      ["Stamtafel", "Regulars' table"],
      ["Buffetkast", "Sideboard"]
    ],
    flags: ["terras"],
    topics: [
      ["De openslaande deuren", "The French doors"],
      ["Barbecue op het terras", "Barbecue on the terrace"],
      ["De buffetkast gebruiken", "Using the sideboard"]
    ],
    setups: [{ setup: "diner" }, { setup: "borrel" }, { setup: "vergadering" }]
  };

  var blauwevogelzaal = {
    id: "blauwevogelzaal",
    name: "Blauwe Vogelzaal",
    ready: false,
    tone: "#2F4A78",
    card: "blauwevogelzaal-4",
    hero: "blauwevogelzaal-4",
    sectionPhotos: { checklist: "blauwevogelzaal-4", uitleg: "blauwevogelzaal-4" },
    size: ["102 m²", "102 m²"],
    max: ["ca. 200", "approx. 200"],
    intro: [
      "Onze feestzaal met eigen bar, naast de Orangerie. Kroonluchters, een grote spiegel en een blauwe wand.",
      "Our party room with its own bar, next to the Orangerie. Chandeliers, a large mirror and a blue wall."
    ],
    about: [
      "Ruimte voor zo'n 200 dansende gasten of 100 aan tafel. Een DJ kan zo aansluiten; eigen muziek kan ook.",
      "Room for about 200 guests dancing or 100 seated. A DJ can plug straight in; guests can also bring their own music."
    ],
    capacity: [
      { setup: "feest", value: ["ca. 200", "approx. 200"] },
      { setup: "zittend", value: "100" },
      { setup: "theater", value: "90" }
    ],
    note: [
      "Samen met de Orangerie: diner tot 150 en borrel tot 300 personen.",
      "Together with the Orangerie: dinner up to 150 and drinks up to 300 people."
    ],
    features: [
      ["Eigen bar", "Own bar"],
      ["Muziekinstallatie, klaar voor een DJ", "Sound system, ready for a DJ"],
      ["Kroonluchters", "Chandeliers"],
      ["Grote spiegel", "Large mirror"],
      ["Blauwe wand", "Blue wall"],
      ["Naast de Orangerie", "Next to the Orangerie"]
    ],
    flags: ["bar", "music"],
    topics: [
      ["De bar opbouwen", "Setting up the bar"],
      ["Muziek en DJ aansluiten", "Connecting music and the DJ"],
      ["Samen met de Orangerie", "Together with the Orangerie"]
    ],
    checklist: {
      opbouwen: {
        final: [
          { id: "bv-chandeliers", first: true, t: ["Kroonluchters aan.", "Chandeliers on."] }
        ]
      }
    },
    setups: [{ setup: "feest" }, { setup: "diner" }, { setup: "theater" }]
  };

  var orangerie = {
    id: "orangerie",
    name: "Orangerie",
    ready: false,
    tone: "#C47852",
    card: "orangerie-5",
    hero: "orangerie-5",
    sectionPhotos: { checklist: "orangerie-5", uitleg: "orangerie-5" },
    size: ["135 m²", "135 m²"],
    tagline: ["135 m² · samen met de Blauwe Vogelzaal", "135 m² · with the Blauwe Vogelzaal"],
    intro: [
      "Onze nieuwste zaal, licht en ruim. Hij wordt altijd samen met de Blauwe Vogelzaal geboekt.",
      "Our newest room, light and spacious. It is always booked together with the Blauwe Vogelzaal."
    ],
    capacity: [
      { setup: "diner", value: "150" },
      { setup: "borrel", value: "300" },
      { setup: "vergadering", value: "80" },
      { setup: "theater", value: "90" }
    ],
    note: [
      "Deze aantallen gelden voor de Orangerie en de Blauwe Vogelzaal samen.",
      "These numbers are for the Orangerie and the Blauwe Vogelzaal together."
    ],
    features: [
      ["Licht en ruim", "Light and spacious"],
      ["Altijd samen met de Blauwe Vogelzaal", "Always with the Blauwe Vogelzaal"]
    ],
    flags: ["combined"],
    topics: [
      ["Samen met de Blauwe Vogelzaal", "Together with the Blauwe Vogelzaal"],
      ["Opstellingen voor grote groepen", "Layouts for large groups"]
    ],
    setups: [{ setup: "diner" }, { setup: "borrel" }, { setup: "vergadering" }, { setup: "theater" }]
  };

  var trouwtuin = {
    id: "trouwtuin",
    name: "Trouwtuin",
    ready: false,
    tone: "#8C9360",
    card: "trouwtuin-1",
    hero: "trouwtuin-1",
    sectionPhotos: { checklist: "trouwtuin-1", uitleg: "trouwtuin-1" },
    sizeLabel: ["Locatie", "Location"],
    size: ["Buiten", "Outdoors"],
    max: "100",
    intro: [
      "Trouwen in onze tuin, onder het natuurlijke prieel van kunstenaar Ludy Feyen.",
      "Get married in our garden, under the natural arbour by artist Ludy Feyen."
    ],
    about: [
      "Houten stoelen voor de gasten en een geluidsinstallatie voor de trouwambtenaar en de muziek. Bij slecht weer is er een plan B; dat wordt de dag ervoor besloten.",
      "Wooden chairs for the guests and a sound system for the registrar and the music. In bad weather there's a plan B, decided the day before."
    ],
    capacity: [
      { setup: "ceremonie", value: "100" }
    ],
    features: [
      ["Prieel van Ludy Feyen", "Arbour by Ludy Feyen"],
      ["Houten stoelen", "Wooden chairs"],
      ["Geluidsinstallatie", "Sound system"],
      ["Plan B bij slecht weer", "Plan B for bad weather"]
    ],
    flags: ["outdoor", "music"],
    topics: [
      ["Plan B bij slecht weer", "Plan B for bad weather"],
      ["Geluid voor de trouwambtenaar", "Sound for the registrar"],
      ["De stoelen bij het prieel", "The chairs by the arbour"]
    ],
    setups: [{ setup: "ceremonie" }]
  };

  window.BP_DATA = {
    venue: {
      // Foto op de startpagina / Photo on the start page
      hero: { room: "hooiberg", id: "4299" },
      quote: { room: "hooiberg", id: "4282" },
      hours: [
        { label: ["Open", "Open"], value: ["Elke dag 9.00 tot laat", "Daily 9:00 till late"] },
        { label: ["Keuken", "Kitchen"], value: ["Tot 22.00", "Until 22:00"] },
        { label: ["Lunch", "Lunch"], value: ["Vanaf 11.30", "From 11:30"] },
        { label: ["Diner", "Dinner"], value: ["Vanaf 17.00", "From 17:00"] }
      ]
    },
    rooms: [hooiberg, herenkamer, tuinzaal, blauwevogelzaal, orangerie, trouwtuin],
    // De plattegrond-editor werkt (nog) alleen voor de Hooiberg / The floor-plan editor only covers the Hooiberg (for now)
    room: hooiberg
  };
})();
