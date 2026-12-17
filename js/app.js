// Brasserie Park Handboek: alle zalen, met video's, foto's, plattegrond, check-list, uitleg en QR-code.
// Brasserie Park Handbook: every room, with videos, photos, floor plan, checklist, info and QR code.
//
// Adressen / Addresses:
//   #/                                  alle zalen / all rooms
//   #/zaal/<zaal>                       startpagina van een zaal / a room's start page
//   #/zaal/<zaal>/<onderdeel>/<opstelling>[/<fase>]   bv. #/zaal/hooiberg/checklist/diner/afbouwen
//   #/zaal/<zaal>/qr                    QR-code van een zaal / a room's QR code
//   #/qr                                QR-code van het hele handboek / QR code for the whole handbook
//   #/editor                            plattegrond-editor (Hooiberg) / floor-plan editor (Hooiberg)
// Oude links zonder zaal (#/fotos/borrel) openen de Hooiberg / Old links without a room open the Hooiberg.

(function () {
  "use strict";

  var DATA = window.BP_DATA;
  var ROOMS = DATA.rooms;
  var VENUE = DATA.venue;
  var PLANS = window.BP_PLANS;
  var CHECKLISTS = window.BP_CHECKLISTS;
  var LANGS = ["nl", "en"];
  var SECTIONS = ["videos", "fotos", "plattegrond", "checklist", "uitleg"];
  var PHASES = ["opbouwen", "afbouwen"];
  // Deze onderdelen hebben foto's of een plattegrond nodig / These sections need photos or a floor plan
  var MEDIA_SECTIONS = ["videos", "fotos", "plattegrond"];

  var view = document.getElementById("view");
  var tabbar = document.getElementById("tabbar");
  var headerLeft = document.getElementById("header-left");

  // ---------- Teksten / Strings ----------

  var STR = {
    nl: {
      appTitle: "Brasserie Park Handboek",
      editorTitle: "Plattegrond-editor",
      skip: "Naar de inhoud",
      mainNav: "Onderdelen",
      back: "Terug",
      backRooms: "Alle zalen",
      homeScript: "Welkom bij",
      homeIntro: "Alles voor het opbouwen en afbouwen van onze zalen: video's, foto's, plattegronden en check-lists.",
      homeButton: "Kies je zaal",
      roomsScript: "Onze zalen",
      roomsTitle: "Kies een zaal",
      knowTitle: "Goed om te weten",
      heroScript: "Welkom in de",
      heroButton: "Ontdek de zaal",
      introTitle: "De zaal in het kort",
      sectionsScript: "Stap voor stap",
      sectionsTitle: "Alles voor de opbouw",
      stripScript: "Sfeerimpressie",
      stripTitle: "Zo ziet de {room} eruit",
      allPhotos: "Alle foto's",
      otherRooms: "Andere zalen",
      quote: "Goed voorbereid is het halve werk.",
      tabVideos: "Video's",
      tabPhotos: "Foto's",
      tabPlan: "Plattegrond",
      tabChecklist: "Check-list",
      tabInfo: "Uitleg",
      subVideos: "Opbouwen en afbouwen in beeld",
      subPhotos: "Zo hoort de zaal eruit te zien",
      subPlan: "Elke opstelling van bovenaf",
      subChecklist: "Afvinken tijdens opbouwen en afbouwen",
      subInfo: "Over de zaal en goed om te weten",
      comingSoon: "Coming soon",
      opbouwen: "Opbouwen",
      afbouwen: "Afbouwen",
      videosLead: "Kies de opstelling en bekijk eerst de video, dan weet je precies wat je moet doen.",
      videoOp: "Stap voor stap: zo zet je de {room} klaar voor {for}.",
      "videoOp_losse-tafels": "Stap voor stap: zo zet je de losse tafels in de {room} klaar.",
      videoAf: "Na afloop: zo ruim je de {room} netjes op.",
      videoAf_diner: "Na het diner: zo ruim je de {room} netjes op.",
      videoAf_borrel: "Na de borrel: zo ruim je de {room} netjes op.",
      for_diner: "een diner",
      for_borrel: "een borrel",
      for_vergadering: "een vergadering",
      for_feest: "een feest",
      for_theater: "een theateropstelling",
      for_ceremonie: "een trouwceremonie",
      videoSoon: "Video volgt",
      photoSoon: "Foto volgt",
      planSoon: "Plattegrond volgt",
      photosLead: "Kies de opstelling. Zo hoort de zaal eruit te zien; tik op een foto om hem groot te bekijken.",
      planLead: "Kies de opstelling. Zo zet je de tafels en stoelen neer.",
      planPhoto: "Zo ziet deze opstelling eruit",
      layout: "Opstelling",
      phase: "Fase",
      legendTable: "Tafel",
      legendChair: "Stoel",
      legendSide: "Bijzettafel",
      legendStanding: "Statafel",
      legendScreen: "Scherm",
      legendDoor: "Deur",
      legendExit: "Nooduitgang",
      legendGlass: "Glazen wand",
      checkLead: "Kies de opstelling en vink af wat klaar is. Je vinkjes blijven bewaard op dit apparaat.",
      checkProgress: "{done} van {total} klaar",
      checkDone: "Alles afgevinkt. Goed gedaan!",
      checkReset: "Opnieuw beginnen",
      checkResetConfirm: "Alle vinkjes van deze lijst weghalen?",
      seePlan: "Bekijk de plattegrond",
      seePhotos: "Bekijk de foto's",
      aboutTitle: "Over de zaal",
      featuresTitle: "Kenmerken",
      topicsTitle: "Uitleg per onderwerp",
      qrRoomLink: "QR-code van deze zaal",
      size: "Oppervlakte",
      upTo: "tot {n} personen",
      qrScript: "Op papier",
      qrPageTitle: "QR-code",
      qrRoomIntro: "Print deze QR-code en hang hem op in de {room}. Scannen opent het handboek van deze zaal.",
      qrAllIntro: "Print deze QR-code: scannen opent het handboek met alle zalen. Elke zaal heeft ook een eigen QR-code:",
      qrAllTitle: "Handboek",
      print: "Printen",
      scanRoom: "Scan voor het handboek van de {room}",
      scanAll: "Scan voor het handboek van Brasserie Park",
      qrFailed: "De QR-code kon niet laden. Controleer je internetverbinding.",
      close: "Sluiten",
      prev: "Vorige foto",
      next: "Volgende foto",
      counter: "{i} van {n}",
      setup_diner: "Diner",
      setup_borrel: "Borrel",
      setup_vergadering: "Vergadering",
      "setup_losse-tafels": "Losse tafels",
      setup_feest: "Feest",
      setup_theater: "Theater",
      setup_ceremonie: "Ceremonie",
      setup_zittend: "Zittend"
    },
    en: {
      appTitle: "Brasserie Park Handbook",
      editorTitle: "Floor-plan editor",
      skip: "Skip to content",
      mainNav: "Sections",
      back: "Back",
      backRooms: "All rooms",
      homeScript: "Welcome to",
      homeIntro: "Everything for setting up and clearing our rooms: videos, photos, floor plans and checklists.",
      homeButton: "Choose your room",
      roomsScript: "Our rooms",
      roomsTitle: "Choose a room",
      knowTitle: "Good to know",
      heroScript: "Welcome to the",
      heroButton: "Explore the room",
      introTitle: "The room at a glance",
      sectionsScript: "Step by step",
      sectionsTitle: "Everything for the setup",
      stripScript: "Impressions",
      stripTitle: "This is the {room}",
      allPhotos: "All photos",
      otherRooms: "Other rooms",
      quote: "Good preparation is half the work.",
      tabVideos: "Videos",
      tabPhotos: "Photos",
      tabPlan: "Floor plan",
      tabChecklist: "Checklist",
      tabInfo: "Info",
      subVideos: "Setup and teardown on video",
      subPhotos: "How the room should look",
      subPlan: "Every layout from above",
      subChecklist: "Tick off as you set up and clear",
      subInfo: "About the room and good to know",
      comingSoon: "Coming soon",
      opbouwen: "Setup",
      afbouwen: "Teardown",
      videosLead: "Choose the layout and watch the video first so you know exactly what to do.",
      videoOp: "Step by step: how to set up the {room} for {for}.",
      "videoOp_losse-tafels": "Step by step: how to set out the separate tables in the {room}.",
      videoAf: "Afterwards: how to clear the {room} properly.",
      videoAf_diner: "After the dinner: how to clear the {room} properly.",
      videoAf_borrel: "After the drinks: how to clear the {room} properly.",
      for_diner: "a dinner",
      for_borrel: "drinks",
      for_vergadering: "a meeting",
      for_feest: "a party",
      for_theater: "theatre seating",
      for_ceremonie: "a wedding ceremony",
      videoSoon: "Video coming soon",
      photoSoon: "Photo coming soon",
      planSoon: "Floor plan coming soon",
      photosLead: "Choose the layout. This is how the room should look; tap a photo to see it full size.",
      planLead: "Choose the layout. This is where the tables and chairs go.",
      planPhoto: "What this layout looks like",
      layout: "Layout",
      phase: "Phase",
      legendTable: "Table",
      legendChair: "Chair",
      legendSide: "Side table",
      legendStanding: "High table",
      legendScreen: "Screen",
      legendDoor: "Door",
      legendExit: "Emergency exit",
      legendGlass: "Glass wall",
      checkLead: "Choose the layout and tick off what's done. Your ticks are saved on this device.",
      checkProgress: "{done} of {total} done",
      checkDone: "All ticked off. Well done!",
      checkReset: "Start over",
      checkResetConfirm: "Clear all ticks on this list?",
      seePlan: "See the floor plan",
      seePhotos: "See the photos",
      aboutTitle: "About the room",
      featuresTitle: "Features",
      topicsTitle: "Guides by topic",
      qrRoomLink: "QR code for this room",
      size: "Floor area",
      upTo: "up to {n} people",
      qrScript: "On paper",
      qrPageTitle: "QR code",
      qrRoomIntro: "Print this QR code and put it up in the {room}. Scanning it opens this room's handbook.",
      qrAllIntro: "Print this QR code: scanning it opens the handbook with every room. Each room also has its own QR code:",
      qrAllTitle: "Handbook",
      print: "Print",
      scanRoom: "Scan for the {room} handbook",
      scanAll: "Scan for the Brasserie Park handbook",
      qrFailed: "The QR code couldn't load. Check your internet connection.",
      close: "Close",
      prev: "Previous photo",
      next: "Next photo",
      counter: "{i} of {n}",
      setup_diner: "Dinner",
      setup_borrel: "Drinks",
      setup_vergadering: "Meeting",
      "setup_losse-tafels": "Separate tables",
      setup_feest: "Party",
      setup_theater: "Theatre",
      setup_ceremonie: "Ceremony",
      setup_zittend: "Seated"
    }
  };

  // ---------- Iconen / Icons ----------

  function icon(paths) {
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + paths + "</svg>";
  }

  var ICON = {
    back: icon('<path d="M15 5l-7 7 7 7"/>'),
    chevron: icon('<path d="m9 5 7 7-7 7"/>'),
    close: icon('<path d="M6 6l12 12M18 6 6 18"/>'),
    video: icon('<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/>'),
    photo: icon('<rect x="3" y="5" width="18" height="15" rx="2"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8 5l1.5-2h5L16 5"/>'),
    plan: icon('<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>'),
    list: icon('<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>'),
    info: icon('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),
    print: icon('<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>'),
    qr: icon('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4"/>'),
    check: icon('<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>'),
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>'
  };

  var SECTION_META = {
    videos: { icon: ICON.video, label: "tabVideos", sub: "subVideos" },
    fotos: { icon: ICON.photo, label: "tabPhotos", sub: "subPhotos" },
    plattegrond: { icon: ICON.plan, label: "tabPlan", sub: "subPlan" },
    checklist: { icon: ICON.list, label: "tabChecklist", sub: "subChecklist" },
    uitleg: { icon: ICON.info, label: "tabInfo", sub: "subInfo" }
  };

  // ---------- Hulpjes / Helpers ----------

  var state = { lang: "nl", room: ROOMS[0], setups: {}, phase: PHASES[0] };

  function roomById(id) {
    return ROOMS.filter(function (r) { return r.id === id; })[0] || null;
  }

  function setupKeys(room) {
    return room.setups.map(function (s) { return s.setup; });
  }

  function currentSetup() {
    var room = state.room;
    var key = state.setups[room.id];
    return room.setups.filter(function (s) { return s.setup === key; })[0] || room.setups[0];
  }

  function isSoon(room, section) {
    return !room.ready && MEDIA_SECTIONS.indexOf(section) !== -1;
  }

  function base(room) {
    return "#/zaal/" + room.id;
  }

  function pageUrl(room, page, setup, phase) {
    return base(room) + "/" + page + (setup ? "/" + setup : "") + (phase ? "/" + phase : "");
  }

  // Foto's op een rij voor de fotoviewer: per opstelling, of alles / Photos in one list for the viewer: per layout, or all
  function photosOf(setup) {
    var list = [];
    (setup.photoGroups || []).forEach(function (g) {
      g.photos.forEach(function (p) { list.push(p); });
    });
    return list;
  }

  function allPhotos(room) {
    var list = [];
    room.setups.forEach(function (s) { list = list.concat(photosOf(s)); });
    return list;
  }

  function photoList(name) {
    return name === "all" ? allPhotos(state.room) : photosOf(currentSetup());
  }

  function load(key, fallback) {
    try {
      var value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (e) {
      return fallback;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Opslaan mag mislukken (privévenster) / Saving may fail (private window)
    }
  }

  function t(key, vars) {
    var s = STR[state.lang][key] || STR.nl[key] || key;
    Object.keys(vars || {}).forEach(function (k) {
      s = s.replace("{" + k + "}", vars[k]);
    });
    return s;
  }

  function L(pair) {
    return Array.isArray(pair) ? pair[state.lang === "en" ? 1 : 0] : pair;
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Pad naar een foto, zonder extensie / Path to a photo, without extension
  function photo(room, id) {
    return "assets/" + room.id + "/" + id;
  }

  // Foto met kleine en grote versie / Photo with small and large version
  function img(path, sizes, alt, eager) {
    return '<img src="' + path + '-sm.jpg" srcset="' + path + "-sm.jpg 720w, " + path +
      '.jpg 1600w" sizes="' + sizes + '" alt="' + esc(alt || "") + '"' + (eager ? "" : ' loading="lazy"') + ">";
  }

  // Gekleurd vlak met het logo, voor zalen zonder foto's / Coloured panel with the logo, for rooms without photos
  function art(room) {
    return '<div class="art" style="--tone:' + esc(room.tone || "#3E4A47") + '" aria-hidden="true"></div>';
  }

  // Foto als die er is, anders het gekleurde vlak / Photo if there is one, otherwise the coloured panel
  function media(room, id, sizes, eager) {
    return id ? img(photo(room, id), sizes, "", eager) : art(room);
  }

  function sectionPhoto(room, section) {
    return room.sectionPhotos ? room.sectionPhotos[section] : null;
  }

  function photoIndex(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return i;
    return 0;
  }

  function titleBlock(script, title, tag, light) {
    tag = tag || "h2";
    return '<div class="title-block' + (light ? " is-light" : "") + '"><p class="script">' + esc(script) + "</p><" + tag +
      ' class="title">' + esc(title) + "</" + tag + "></div>";
  }

  function badge() {
    return '<span class="badge">' + esc(t("comingSoon")) + "</span>";
  }

  function tagline(room) {
    return room.tagline ? L(room.tagline) : L(room.size) + " · " + t("upTo", { n: L(room.max) });
  }

  function factsRow(room) {
    return '<ul class="facts-row"><li><span>' + esc(room.sizeLabel ? L(room.sizeLabel) : t("size")) + "</span><strong>" + esc(L(room.size)) + "</strong></li>" +
      room.capacity.map(function (c) {
        return "<li><span>" + esc(t("setup_" + c.setup)) + "</span><strong>" + esc(t("upTo", { n: L(c.value) })) + "</strong></li>";
      }).join("") + "</ul>" +
      (room.note ? '<p class="info-note">' + esc(L(room.note)) + "</p>" : "");
  }

  // ---------- Router ----------

  function parse() {
    var parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    var room;
    if (parts[0] === "zaal") {
      room = roomById(parts[1]);
      if (!room) return { page: "overview" };
      parts = parts.slice(2);
    } else if (SECTIONS.indexOf(parts[0]) !== -1 || parts[0] === "editor") {
      // Oude links zonder zaal horen bij de Hooiberg / Old links without a room belong to the Hooiberg
      room = ROOMS[0];
    } else if (parts[0] === "qr") {
      return { page: "qr", room: null };
    } else {
      return { page: "overview" };
    }

    var setup = setupKeys(room).indexOf(parts[1]) !== -1 ? parts[1] : null;
    // Plattegrond-editor, niet in het menu / Floor-plan editor, not in the menu
    if (parts[0] === "editor" && room.plan) return { page: "editor", room: room, setup: setup };
    if (parts[0] === "qr") return { page: "qr", room: room };
    if (SECTIONS.indexOf(parts[0]) !== -1) {
      return { page: parts[0], room: room, setup: setup, phase: PHASES.indexOf(parts[2]) !== -1 ? parts[2] : null };
    }
    return { page: "home", room: room };
  }

  // ---------- Alle zalen / All rooms ----------

  function roomCard(room) {
    return '<li><a class="photo-card room-card" href="' + base(room) + '">' +
      media(room, room.card, "(min-width: 900px) 33vw, 100vw") +
      '<span class="photo-card-body">' + (room.ready ? "" : badge()) +
      '<span class="photo-card-title">' + esc(room.name) + "</span>" +
      '<span class="photo-card-sub">' + esc(tagline(room)) + "</span></span></a></li>";
  }

  function viewOverview() {
    var heroRoom = roomById(VENUE.hero.room);
    var quoteRoom = roomById(VENUE.quote.room);
    return '<section class="hero">' + img(photo(heroRoom, VENUE.hero.id), "100vw", "", true) +
      '<div class="hero-inner"><p class="script">' + esc(t("homeScript")) + "</p>" +
      "<h1>Brasserie Park</h1>" +
      "<p>" + esc(t("homeIntro")) + "</p>" +
      '<button type="button" class="btn btn-light" data-action="scroll" data-target="rooms">' + esc(t("homeButton")) + ICON.chevron + "</button></div></section>" +

      '<section class="band band-cream" id="rooms"><div class="wrap">' +
      titleBlock(t("roomsScript"), t("roomsTitle")) +
      '<ul class="room-cards">' + ROOMS.map(roomCard).join("") + "</ul></div></section>" +

      '<section class="band band-cream"><div class="wrap">' +
      titleBlock("Brasserie Park", t("knowTitle")) +
      '<ul class="facts-row">' + VENUE.hours.map(function (h) {
        return "<li><span>" + esc(L(h.label)) + "</span><strong>" + esc(L(h.value)) + "</strong></li>";
      }).join("") + "</ul></div></section>" +

      '<section class="quote-band">' + img(photo(quoteRoom, VENUE.quote.id), "100vw") +
      '<p class="quote">“' + esc(t("quote")) + '”</p></section>';
  }

  // ---------- Startpagina van een zaal / A room's start page ----------

  function otherRooms(room) {
    return '<section class="band band-cream"><div class="wrap">' +
      titleBlock("Brasserie Park", t("otherRooms")) + "</div>" +
      '<ul class="strip">' + ROOMS.filter(function (r) { return r !== room; }).map(function (r) {
        return '<li><a class="strip-room" href="' + base(r) + '">' + media(r, r.card, "260px") +
          '<span class="strip-room-body">' + (r.ready ? "" : badge()) +
          '<span class="strip-room-name">' + esc(r.name) + "</span></span></a></li>";
      }).join("") + "</ul></section>";
  }

  function viewRoom() {
    var r = state.room;
    var photos = allPhotos(r);
    return '<section class="hero">' + media(r, r.hero, "100vw", true) +
      '<div class="hero-inner"><p class="script">' + esc(t("heroScript")) + "</p>" +
      "<h1>" + esc(r.name) + "</h1>" +
      "<p>" + esc(L(r.intro)) + "</p>" +
      '<button type="button" class="btn btn-light" data-action="scroll" data-target="sections">' + esc(t("heroButton")) + ICON.chevron + "</button></div></section>" +

      '<section class="band band-cream"><div class="wrap">' +
      titleBlock("Brasserie Park", t("introTitle")) + factsRow(r) + "</div></section>" +

      '<section class="band band-cream" id="sections"><div class="wrap">' +
      titleBlock(t("sectionsScript"), t("sectionsTitle")) +
      '<ul class="section-cards">' + SECTIONS.map(function (s) {
        var meta = SECTION_META[s];
        var soon = isSoon(r, s);
        return '<li><a class="photo-card' + (soon ? " is-soon" : "") + '" href="' + base(r) + "/" + s + '">' +
          media(r, sectionPhoto(r, s), "(min-width: 900px) 33vw, 100vw") +
          '<span class="photo-card-body"><span class="photo-card-icon">' + meta.icon + "</span>" +
          '<span class="photo-card-title">' + esc(t(meta.label)) + "</span>" +
          '<span class="photo-card-sub">' + esc(soon ? t("comingSoon") : t(meta.sub)) + "</span></span></a></li>";
      }).join("") + "</ul></div></section>" +

      (photos.length ? '<section class="band band-dark"><div class="wrap">' +
        titleBlock(t("stripScript"), t("stripTitle", { room: r.name }), "h2", true) + "</div>" +
        '<ul class="strip">' + photos.slice(0, 10).map(function (p, i) {
          return '<li><button type="button" class="strip-item" data-photo="' + i + '" data-list="all" aria-label="' + esc(L(p.caption)) + '">' +
            img(photo(r, p.id), "280px", L(p.caption)) + "</button></li>";
        }).join("") + "</ul>" +
        '<div class="wrap"><a class="btn btn-light" href="' + base(r) + '/fotos">' + esc(t("allPhotos")) + ICON.chevron + "</a></div></section>" : "") +

      otherRooms(r) +

      (sectionPhoto(r, "quote") ? '<section class="quote-band">' + img(photo(r, sectionPhoto(r, "quote")), "100vw") +
        '<p class="quote">“' + esc(t("quote")) + '”</p></section>' : "");
  }

  // ---------- Onderdelen / Sections ----------

  function banner(section) {
    var meta = SECTION_META[section];
    var room = state.room;
    return '<header class="banner">' + media(room, sectionPhoto(room, section), "100vw", true) +
      '<div class="banner-inner">' + titleBlock(room.name, t(meta.label), "h1", true) + "</div></header>";
  }

  // Keuze van de opstelling, gedeeld door alle onderdelen / Layout choice, shared by every section
  function setupPicker() {
    var keys = setupKeys(state.room);
    if (keys.length < 2) return "";
    var current = currentSetup().setup;
    return '<div class="seg" role="group" aria-label="' + esc(t("layout")) + '">' + keys.map(function (key) {
      return '<button type="button" data-setup="' + key + '" aria-pressed="' + (key === current) + '">' + esc(t("setup_" + key)) + "</button>";
    }).join("") + "</div>";
  }

  function phasePicker() {
    return '<div class="seg" role="group" aria-label="' + esc(t("phase")) + '">' + PHASES.map(function (p) {
      return '<button type="button" data-phase="' + p + '" aria-pressed="' + (p === state.phase) + '">' + esc(t(p)) + "</button>";
    }).join("") + "</div>";
  }

  function videoCaption(phase, key) {
    var specific = (phase === "opbouwen" ? "videoOp_" : "videoAf_") + key;
    var general = phase === "opbouwen" ? "videoOp" : "videoAf";
    return t(STR.nl[specific] ? specific : general, { room: state.room.name, "for": t("for_" + key) });
  }

  function videoSlot(phase) {
    var room = state.room;
    var setup = currentSetup();
    var v = setup.videos && setup.videos[phase];
    var html;
    if (!v || !v.src) {
      html = '<div class="video-ph">' + (v && v.poster ? img(photo(room, v.poster), "(min-width: 900px) 50vw, 100vw") : art(room)) +
        '<span class="video-ph-inner"><span class="play">' + ICON.play + "</span><span>" + esc(t("videoSoon")) + "</span></span></div>";
    } else {
      var yt = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/.exec(v.src);
      html = yt
        ? '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + yt[1] + '" title="' + esc(t(phase)) +
          '" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>'
        : '<div class="video"><video src="' + esc(v.src) + '" controls preload="metadata" playsinline' +
          (v.poster ? ' poster="' + photo(room, v.poster) + '.jpg"' : "") + "></video></div>";
    }
    return '<article class="media-block"><h2 class="block-title">' + esc(t(phase)) + "</h2>" + html +
      '<p class="caption">' + esc(videoCaption(phase, setup.setup)) + "</p></article>";
  }

  function viewVideos() {
    return '<p class="lead">' + esc(t("videosLead")) + "</p>" + setupPicker() +
      '<div class="video-grid">' + videoSlot("opbouwen") + videoSlot("afbouwen") + "</div>";
  }

  function viewPhotos() {
    var room = state.room;
    var setup = currentSetup();
    var head = '<p class="lead">' + esc(t("photosLead")) + "</p>" + setupPicker();
    if (!setup.photoGroups) {
      // Nog geen foto's: lege vakken in de huisstijl / No photos yet: empty tiles in the house style
      return head + '<ul class="gallery">' + [0, 1, 2, 3, 4].map(function () {
        return '<li><div class="gallery-ph">' + art(room) + '<span class="gallery-ph-inner">' + ICON.photo + esc(t("photoSoon")) + "</span></div></li>";
      }).join("") + "</ul>";
    }
    var index = 0;
    return head + setup.photoGroups.map(function (g) {
      return '<section class="gallery-group"><h2 class="block-title">' + esc(L(g.title)) + '</h2><ul class="gallery">' +
        g.photos.map(function (p) {
          var i = index++;
          return '<li><button type="button" class="gallery-item" data-photo="' + i + '" data-list="setup">' +
            img(photo(room, p.id), "(min-width: 900px) 25vw, 50vw", L(p.caption)) + "</button>" +
            '<p class="gallery-caption">' + esc(L(p.caption)) + "</p></li>";
        }).join("") + "</ul></section>";
    }).join("");
  }

  function viewPlan() {
    var room = state.room;
    var current = currentSetup();
    var cap = room.capacity.filter(function (c) { return c.setup === current.setup; })[0];
    var capLine = cap ? '<p class="plan-cap"><strong>' + esc(t("setup_" + cap.setup)) + "</strong> · " + esc(t("upTo", { n: L(cap.value) })) + "</p>" : "";
    var head = '<p class="lead">' + esc(t("planLead")) + "</p>" + setupPicker();

    if (!room.plan || !current.items) {
      return head + '<div class="plan-ph">' + ICON.plan + "<strong>" + esc(t("planSoon")) + "</strong></div>" + capLine;
    }

    var items = PLANS.separate(current.items);
    var hasStanding = items.some(function (it) { return it.type === "standing"; });
    var hasScreen = items.some(function (it) { return it.type === "screen"; });
    var hasSide = items.some(function (it) { return it.side; });
    var list = photosOf(current);
    var coverIndex = photoIndex(list, current.cover);
    var cover = list[coverIndex];
    return head +
      '<div class="plan-layout"><div class="plan-main">' +
      '<div class="plan-wrap">' + PLANS.render(room, current.setup, state.lang) + "</div>" +
      '<ul class="legend">' +
      '<li><span class="lg lg-table"></span>' + esc(t("legendTable")) + "</li>" +
      '<li><span class="lg lg-chair"></span>' + esc(t("legendChair")) + "</li>" +
      (hasSide ? '<li><span class="lg lg-side"></span>' + esc(t("legendSide")) + "</li>" : "") +
      (hasStanding ? '<li><span class="lg lg-standing"></span>' + esc(t("legendStanding")) + "</li>" : "") +
      (hasScreen ? '<li><span class="lg lg-screen"></span>' + esc(t("legendScreen")) + "</li>" : "") +
      '<li><span class="lg lg-door"></span>' + esc(t("legendDoor")) + "</li>" +
      '<li><span class="lg lg-exit"></span>' + esc(t("legendExit")) + "</li>" +
      '<li><span class="lg lg-glass"></span>' + esc(t("legendGlass")) + "</li></ul></div>" +
      (cover ? '<aside class="plan-side"><h2 class="block-title">' + esc(t("planPhoto")) + "</h2>" +
        '<button type="button" class="gallery-item" data-photo="' + coverIndex + '" data-list="setup">' +
        img(photo(room, cover.id), "(min-width: 900px) 30vw, 100vw", L(cover.caption)) + "</button>" +
        '<p class="gallery-caption">' + esc(L(cover.caption)) + "</p>" + capLine + "</aside>" : capLine) +
      "</div>";
  }

  // ---------- Check-list ----------

  // Wat de zaal en de plattegrond hebben, voor de check-list / What the room and floor plan have, for the checklist
  function checklistGroups(room, setup, phase) {
    var flags = {};
    var counts = {};
    (room.flags || []).forEach(function (f) { flags[f] = true; });
    if (room.ready) flags.photos = true;
    if (room.plan && setup.items) {
      var items = PLANS.separate(setup.items);
      var count = function (test) { return items.filter(test).length; };
      flags.plan = true;
      counts.chairs = count(function (it) { return it.type === "chair"; });
      counts.standing = count(function (it) { return it.type === "standing"; });
      counts.tables = count(function (it) { return it.type === "table" && !it.side; });
      flags.screen = count(function (it) { return it.type === "screen"; }) > 0;
      flags.side = count(function (it) { return it.type === "table" && it.side; }) > 0;
      flags.standing = counts.standing > 0;
    }
    return CHECKLISTS.build(room, setup.setup, phase, flags, counts);
  }

  function checkKey() {
    return state.room.id + "/" + currentSetup().setup + "/" + state.phase;
  }

  function checkedIds() {
    return load("bp-check", {})[checkKey()] || [];
  }

  function saveChecked(ids) {
    var all = load("bp-check", {});
    if (ids.length) all[checkKey()] = ids;
    else delete all[checkKey()];
    save("bp-check", all);
  }

  function progressText(done, total) {
    return t("checkProgress", { done: done, total: total });
  }

  function viewChecklist() {
    var room = state.room;
    var setup = currentSetup();
    var groups = checklistGroups(room, setup, state.phase);
    var checked = checkedIds();
    var total = 0;
    var done = 0;

    var body = groups.map(function (g) {
      var groupDone = 0;
      var rows = g.items.map(function (it) {
        var on = checked.indexOf(it.id) !== -1;
        total++;
        if (on) {
          done++;
          groupDone++;
        }
        var link = it.link
          ? '<a class="check-link no-print" href="' + pageUrl(room, it.link, setup.setup) + '">' +
            esc(t(it.link === "plattegrond" ? "seePlan" : "seePhotos")) + ICON.chevron + "</a>"
          : "";
        return '<li><label class="check"><input type="checkbox" data-check="' + esc(it.id) + '"' + (on ? " checked" : "") + ">" +
          '<span class="check-box" aria-hidden="true"></span><span class="check-text">' + esc(L(it.t)) + "</span></label>" + link + "</li>";
      }).join("");
      return '<section class="check-group' + (groupDone === g.items.length ? " is-complete" : "") + '">' +
        '<h2 class="block-title"><span>' + esc(L(g.title)) + '</span><span class="check-group-count">' + groupDone + "/" + g.items.length + "</span></h2>" +
        '<ul class="checklist">' + rows + "</ul></section>";
    }).join("");

    var pct = total ? Math.round((done / total) * 100) : 0;
    return '<div class="no-print"><p class="lead">' + esc(t("checkLead")) + "</p>" + setupPicker() + phasePicker() + "</div>" +
      '<p class="print-only print-title">' + esc(room.name + " · " + t("setup_" + setup.setup) + " · " + t(state.phase)) + "</p>" +
      '<div class="check-progress no-print">' +
      '<div class="check-bar" role="progressbar" aria-label="' + esc(t(state.phase)) + '" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '">' +
      '<span style="width:' + pct + '%"></span></div>' +
      '<p><span class="check-count" aria-live="polite">' + esc(progressText(done, total)) + '</span><span class="check-pct">' + pct + "%</span></p></div>" +
      '<p class="check-done no-print" role="status">' + ICON.check + "<span>" + esc(t("checkDone")) + "</span></p>" +
      body +
      '<div class="check-actions no-print">' +
      '<button type="button" class="btn btn-ghost" data-action="check-reset">' + esc(t("checkReset")) + "</button>" +
      '<button type="button" class="btn btn-primary" data-action="print">' + ICON.print + esc(t("print")) + "</button></div>";
  }

  // Na een vinkje: bewaren en de tellers bijwerken, zonder de pagina opnieuw te tekenen
  // After a tick: save and update the counters without redrawing the page
  function updateChecklist() {
    var page = view.querySelector(".section-checklist");
    if (!page) return;
    var boxes = page.querySelectorAll("[data-check]");
    var ids = [];
    Array.prototype.forEach.call(boxes, function (b) {
      if (b.checked) ids.push(b.getAttribute("data-check"));
    });
    saveChecked(ids);

    var total = boxes.length;
    var done = ids.length;
    var pct = total ? Math.round((done / total) * 100) : 0;
    var bar = page.querySelector(".check-bar");
    bar.setAttribute("aria-valuenow", String(done));
    bar.firstChild.style.width = pct + "%";
    page.querySelector(".check-count").textContent = progressText(done, total);
    page.querySelector(".check-pct").textContent = pct + "%";
    Array.prototype.forEach.call(page.querySelectorAll(".check-group"), function (g) {
      var all = g.querySelectorAll("[data-check]");
      var n = g.querySelectorAll("[data-check]:checked").length;
      g.querySelector(".check-group-count").textContent = n + "/" + all.length;
      g.classList.toggle("is-complete", n === all.length);
    });
    page.classList.toggle("is-done", total > 0 && done === total);
  }

  // ---------- Uitleg / Info ----------

  function viewInfo() {
    var room = state.room;
    return '<h2 class="block-title">' + esc(t("aboutTitle")) + "</h2>" +
      '<p class="lead">' + esc(L(room.intro)) + (room.about ? " " + esc(L(room.about)) : "") + "</p>" +
      factsRow(room) +
      (room.features ? '<h2 class="block-title info-head">' + esc(t("featuresTitle")) + '</h2><ul class="chips">' +
        room.features.map(function (f) { return "<li>" + esc(L(f)) + "</li>"; }).join("") + "</ul>" : "") +
      (room.topics ? '<h2 class="block-title info-head">' + esc(t("topicsTitle")) + '</h2><ul class="topics">' +
        room.topics.map(function (topic) {
          return '<li class="topic"><span class="topic-icon">' + ICON.info + "</span><span><strong>" + esc(L(topic)) + "</strong>" +
            "<small>" + esc(t("comingSoon")) + "</small></span></li>";
        }).join("") + "</ul>" : "") +
      '<a class="btn btn-ghost info-qr" href="' + base(room) + '/qr">' + ICON.qr + esc(t("qrRoomLink")) + "</a>";
  }

  function viewSection(section) {
    var body = section === "videos" ? viewVideos()
      : section === "fotos" ? viewPhotos()
      : section === "plattegrond" ? viewPlan()
      : section === "checklist" ? viewChecklist()
      : viewInfo();
    return banner(section) + '<div class="wrap section-body section-' + section + '">' + body + "</div>";
  }

  // ---------- QR-code ----------

  function qrBase() {
    return location.href.split("#")[0];
  }

  function viewQr(room) {
    var url = qrBase() + (room ? base(room) : "");
    return '<div class="wrap qr-page"><div class="no-print">' + titleBlock(t("qrScript"), t("qrPageTitle"), "h1") +
      '<p class="lead">' + esc(room ? t("qrRoomIntro", { room: room.name }) : t("qrAllIntro")) + "</p>" +
      (room ? "" : '<ul class="qr-links">' + ROOMS.map(function (r) {
        return '<li><a href="' + base(r) + '/qr">' + esc(r.name) + ICON.chevron + "</a></li>";
      }).join("") + "</ul>") +
      '<button type="button" class="btn btn-primary" data-action="print">' + ICON.print + esc(t("print")) + "</button></div>" +
      '<div class="qr-card">' +
      '<img class="qr-logo" src="assets/logo-brasserie-park.svg" alt="Brasserie Park" width="96" height="89">' +
      '<p class="qr-room">' + esc(room ? room.name : t("qrAllTitle")) + "</p>" +
      '<div class="qr-code" data-url="' + esc(url) + '"></div>' +
      '<p class="qr-scan">' + esc(room ? t("scanRoom", { room: room.name }) : t("scanAll")) + "</p>" +
      '<p class="qr-url">' + esc(url) + "</p></div></div>";
  }

  function drawQrCode() {
    var el = view.querySelector(".qr-code");
    if (!el) return;
    if (typeof window.qrcode !== "function") {
      el.innerHTML = '<p class="qr-failed">' + esc(t("qrFailed")) + "</p>";
      return;
    }
    var qr = window.qrcode(0, "M");
    qr.addData(el.getAttribute("data-url"));
    qr.make();
    var n = qr.getModuleCount();
    var d = "";
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) {
        if (qr.isDark(r, c)) d += "M" + c + " " + r + "h1v1h-1z";
      }
    }
    el.innerHTML = '<svg viewBox="-2 -2 ' + (n + 4) + " " + (n + 4) + '" role="img" aria-label="QR-code"><rect x="-2" y="-2" width="' + (n + 4) +
      '" height="' + (n + 4) + '" fill="#fff"/><path d="' + d + '" fill="#3E4A47"/></svg>';
  }

  // ---------- Fotoviewer / Photo viewer ----------

  var viewer = { el: null, list: [], index: 0, returnFocus: null, touchX: null };

  function openViewer(list, index) {
    if (!list.length) return;
    if (!viewer.el) {
      viewer.el = document.createElement("div");
      viewer.el.className = "viewer";
      viewer.el.setAttribute("role", "dialog");
      viewer.el.setAttribute("aria-modal", "true");
      document.body.appendChild(viewer.el);
    }
    viewer.returnFocus = document.activeElement;
    viewer.list = list;
    viewer.index = index;
    renderViewer();
    document.body.classList.add("no-scroll");
    viewer.el.hidden = false;
    viewer.el.querySelector('[data-viewer="close"]').focus();
  }

  function renderViewer() {
    var p = viewer.list[viewer.index];
    viewer.el.setAttribute("aria-label", L(p.caption));
    viewer.el.innerHTML =
      '<button type="button" class="viewer-btn viewer-close" data-viewer="close" aria-label="' + esc(t("close")) + '">' + ICON.close + "</button>" +
      '<button type="button" class="viewer-btn viewer-prev" data-viewer="prev" aria-label="' + esc(t("prev")) + '">' + ICON.back + "</button>" +
      '<figure class="viewer-figure"><img src="' + photo(state.room, p.id) + '.jpg" alt="' + esc(L(p.caption)) + '">' +
      "<figcaption><span>" + esc(L(p.caption)) + '</span><span class="viewer-count">' +
      esc(t("counter", { i: viewer.index + 1, n: viewer.list.length })) + "</span></figcaption></figure>" +
      '<button type="button" class="viewer-btn viewer-next" data-viewer="next" aria-label="' + esc(t("next")) + '">' + ICON.chevron + "</button>";
  }

  function stepViewer(dir) {
    viewer.index = (viewer.index + dir + viewer.list.length) % viewer.list.length;
    var focused = document.activeElement && document.activeElement.getAttribute("data-viewer");
    renderViewer();
    viewer.el.querySelector('[data-viewer="' + (focused || "close") + '"]').focus();
  }

  function closeViewer() {
    if (!viewer.el || viewer.el.hidden) return;
    viewer.el.hidden = true;
    document.body.classList.remove("no-scroll");
    if (viewer.returnFocus) viewer.returnFocus.focus();
  }

  // ---------- Kop en menu / Header and menu ----------

  function renderChrome(r) {
    var room = r.room;
    var back = r.page === "editor" ? { href: pageUrl(room, "plattegrond", currentSetup().setup), label: t("back") }
      : r.page === "home" ? { href: "#/", label: t("backRooms") }
      : room ? { href: base(room), label: t("back") }
      : r.page === "qr" ? { href: "#/", label: t("backRooms") }
      : null;
    headerLeft.innerHTML = back
      ? '<a class="icon-btn" href="' + back.href + '" aria-label="' + esc(back.label) + '">' + ICON.back + "</a>"
      : "";

    // Het menu hoort bij een zaal; op de pagina met alle zalen is het er niet
    // The menu belongs to a room; the all-rooms page doesn't have one
    tabbar.hidden = !room;
    document.body.classList.toggle("no-tabbar", !room);
    tabbar.setAttribute("aria-label", room ? t("mainNav") + " · " + room.name : t("mainNav"));
    tabbar.innerHTML = room ? SECTIONS.map(function (s) {
      var meta = SECTION_META[s];
      return '<a href="' + base(room) + "/" + s + '"' + (s === r.page ? ' aria-current="page"' : "") + (isSoon(room, s) ? ' class="is-soon"' : "") + ">" +
        meta.icon + "<span>" + esc(t(meta.label)) + "</span></a>";
    }).join("") : "";

    Array.prototype.forEach.call(document.querySelectorAll(".site-header [data-set-lang]"), function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-set-lang") === state.lang));
    });
    document.querySelector(".skip-link").textContent = t("skip");
  }

  // ---------- Weergeven / Render ----------

  function render(keepScroll) {
    var r = parse();
    if (r.room) state.room = r.room;
    if (r.room && r.setup) state.setups[r.room.id] = r.setup;
    if (r.phase) state.phase = r.phase;

    view.innerHTML = r.page === "overview" ? viewOverview()
      : r.page === "home" ? viewRoom()
      : r.page === "qr" ? viewQr(r.room)
      : r.page === "editor" ? '<div class="wrap editor-page"></div>'
      : viewSection(r.page);
    view.className = "view page-" + r.page;
    renderChrome(r);
    if (r.page === "qr") drawQrCode();
    if (r.page === "checklist") updateChecklistState();
    if (r.page === "editor") {
      var room = r.room;
      window.BP_EDITOR.mount(view.querySelector(".editor-page"), {
        lang: state.lang,
        setup: currentSetup().setup,
        setupName: function (key) { return t("setup_" + key); },
        onSetup: function (key) { state.setups[room.id] = key; }
      });
    }

    var title = r.page === "overview" ? ""
      : r.page === "home" ? r.room.name
      : r.page === "qr" ? t("qrPageTitle") + (r.room ? " · " + r.room.name : "")
      : r.page === "editor" ? t("editorTitle")
      : t(SECTION_META[r.page].label) + " · " + r.room.name;
    document.title = (title ? title + " · " : "") + t("appTitle");
    if (!keepScroll) window.scrollTo(0, 0);
  }

  // Of de lijst al helemaal af is bij het openen / Whether the list is already complete when opened
  function updateChecklistState() {
    var page = view.querySelector(".section-checklist");
    if (!page) return;
    var total = page.querySelectorAll("[data-check]").length;
    var done = page.querySelectorAll("[data-check]:checked").length;
    page.classList.toggle("is-done", total > 0 && done === total);
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1) return;
    state.lang = lang;
    document.documentElement.lang = lang;
    save("bp-lang", lang);
    render(true);
    if (viewer.el && !viewer.el.hidden) renderViewer();
  }

  // ---------- Interactie / Interaction ----------

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-set-lang], [data-setup], [data-phase], [data-photo], [data-viewer], [data-action]");
    if (!el) {
      // Klik naast de foto sluit de viewer / Clicking beside the photo closes the viewer
      if (viewer.el && !viewer.el.hidden && e.target === viewer.el) closeViewer();
      return;
    }
    if (el.hasAttribute("data-set-lang")) return setLang(el.getAttribute("data-set-lang"));
    if (el.hasAttribute("data-photo")) return openViewer(photoList(el.getAttribute("data-list")), Number(el.getAttribute("data-photo")));

    if (el.hasAttribute("data-viewer")) {
      var v = el.getAttribute("data-viewer");
      if (v === "close") return closeViewer();
      return stepViewer(v === "next" ? 1 : -1);
    }

    if (el.hasAttribute("data-setup") || el.hasAttribute("data-phase")) {
      if (el.hasAttribute("data-setup")) state.setups[state.room.id] = el.getAttribute("data-setup");
      if (el.hasAttribute("data-phase")) state.phase = el.getAttribute("data-phase");
      var page = parse().page;
      history.replaceState(null, "", pageUrl(state.room, page, currentSetup().setup, page === "checklist" ? state.phase : null));
      return render(true);
    }

    var action = el.getAttribute("data-action");
    if (action === "print") window.print();
    if (action === "check-reset" && window.confirm(t("checkResetConfirm"))) {
      saveChecked([]);
      render(true);
    }
    if (action === "scroll") {
      var target = document.getElementById(el.getAttribute("data-target"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target.hasAttribute && e.target.hasAttribute("data-check")) updateChecklist();
  });

  document.addEventListener("keydown", function (e) {
    if (!viewer.el || viewer.el.hidden) return;
    if (e.key === "Escape") closeViewer();
    if (e.key === "ArrowRight") stepViewer(1);
    if (e.key === "ArrowLeft") stepViewer(-1);
    if (e.key === "Tab") {
      // Focus binnen de viewer houden / Keep focus inside the viewer
      var buttons = viewer.el.querySelectorAll("button");
      var first = buttons[0], last = buttons[buttons.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    }
  });

  // Vegen op de telefoon / Swiping on the phone
  document.addEventListener("touchstart", function (e) {
    if (viewer.el && !viewer.el.hidden) viewer.touchX = e.touches[0].clientX;
  }, { passive: true });

  document.addEventListener("touchend", function (e) {
    if (viewer.touchX === null || !viewer.el || viewer.el.hidden) return;
    var dx = e.changedTouches[0].clientX - viewer.touchX;
    viewer.touchX = null;
    if (Math.abs(dx) > 50) stepViewer(dx < 0 ? 1 : -1);
  }, { passive: true });

  window.addEventListener("hashchange", function () {
    closeViewer();
    render(false);
    view.focus({ preventScroll: true });
  });

  // ---------- Start ----------

  var browser = (navigator.language || "nl").slice(0, 2).toLowerCase();
  state.lang = load("bp-lang", LANGS.indexOf(browser) !== -1 ? browser : "nl");
  if (LANGS.indexOf(state.lang) === -1) state.lang = "nl";
  document.documentElement.lang = state.lang;
  render(true);
})();
