// Check-lists voor het opbouwen en afbouwen van de zaal, per soort opstelling. Werkt voor elke zaal.
// Alleen wat je in de zaal moet doen: meubels, dekken, techniek en een laatste controle.
// Checklists for setting up and clearing the room, per type of layout. Works for every room.
// Only what you do in the room: furniture, laying the tables, equipment and a final check.
//
// Elk punt / Each item:
//   id     vast kenmerk, voor het bewaren van de vinkjes / fixed key, used to remember the ticks
//   t      [Nederlands, English]
//   t0     tekst als de zaal nog geen plattegrond heeft / text when the room has no floor plan yet
//   types  alleen bij deze opstellingen / only for these layouts (leeg = altijd / empty = always)
//   if     alleen als de zaal dit heeft / only if the room has this (ifNot: juist niet / only if not)
//          bv. / e.g. plan, photos, screen, side, music, outdoor
//   link   "plattegrond" of "fotos": knop naar die pagina, alleen als die er al is
//          "plattegrond" or "fotos": button to that page, only once it exists
// {chairs}, {tables}, {standing}: aantallen uit de plattegrond / counts from the floor plan.
//
// Extra punten per zaal staan in js/data.js bij `checklist` (met `replaces` of `first`).
// Extra items per room live in js/data.js under `checklist` (with `replaces` or `first`).

(function () {
  "use strict";

  var FOOD = ["diner", "borrel", "losse-tafels", "vergadering", "feest"];
  var CANDLES = ["diner", "borrel", "losse-tafels"];
  var SOUND = ["feest", "ceremonie", "theater"];

  var LISTS = {
    opbouwen: [
      {
        key: "furniture",
        title: ["Tafels en stoelen", "Tables and chairs"],
        items: [
          { id: "tables", types: ["diner"], link: "plattegrond", t: ["Zet de tafels neer volgens de plattegrond en check of ze stevig staan.", "Place the tables as shown on the floor plan and check they're steady."], t0: ["Zet de tafels neer en check of ze stevig staan.", "Place the tables and check they're steady."] },
          { id: "chairs", types: ["diner"], t: ["Zet {chairs} stoelen neer: recht en op gelijke afstand.", "Put out {chairs} chairs: straight and evenly spaced."], t0: ["Zet de stoelen recht en op gelijke afstand.", "Set the chairs straight and evenly spaced."] },
          { id: "side", types: ["diner"], if: "side", t: ["Zet de bijzettafel neer (zie plattegrond).", "Put the side table in place (see floor plan)."] },
          { id: "loose", types: ["losse-tafels"], link: "plattegrond", t: ["Zet {tables} tafels en {chairs} stoelen neer volgens de plattegrond.", "Put out {tables} tables and {chairs} chairs as shown on the floor plan."], t0: ["Zet de tafels en stoelen neer.", "Put out the tables and chairs."] },
          { id: "tuck", types: ["losse-tafels"], t: ["Schuif de stoelen netjes aan.", "Tuck the chairs in neatly."] },
          { id: "standing", types: ["borrel"], t: ["Zet {standing} statafels neer en trek de zwarte hoezen er strak omheen.", "Put out {standing} high tables and pull the black covers on tightly."], t0: ["Zet de statafels neer, met een hoes strak eromheen.", "Put out the high tables, with a cover pulled on tightly."] },
          { id: "seats", types: ["borrel"], link: "plattegrond", t: ["Zet {tables} tafels en {chairs} stoelen neer volgens de plattegrond.", "Put out {tables} tables and {chairs} chairs as shown on the floor plan."], t0: ["Zet tafels en stoelen langs de kant, zodat er in het midden ruimte is om te staan.", "Put tables and chairs around the edges so there's room to stand in the middle."] },
          { id: "meeting", types: ["vergadering"], t: ["Zet de tafels in de opstelling uit de reservering, bijvoorbeeld carré of U-vorm.", "Set the tables in the layout from the booking, e.g. boardroom or U-shape."] },
          { id: "meeting-chairs", types: ["vergadering"], t: ["Eén stoel per deelnemer, plus één of twee extra.", "One chair per participant, plus one or two spare."] },
          { id: "rows", types: ["theater"], t: ["Zet de stoelen in rechte rijen naar de voorkant, met een middenpad.", "Set the chairs in straight rows facing the front, with a centre aisle."] },
          { id: "count", types: ["theater"], t: ["Tel de stoelen na: genoeg voor alle gasten?", "Count the chairs: enough for every guest?"] },
          { id: "dancefloor", types: ["feest"], t: ["Maak de dansvloer vrij.", "Clear the dance floor."] },
          { id: "edges", types: ["feest"], t: ["Zet statafels en een paar zitplekken langs de kant.", "Put high tables and some seating around the edges."] },
          { id: "arbour", types: ["ceremonie"], t: ["Zet de houten stoelen in rijen voor het prieel, met een middenpad.", "Set the wooden chairs in rows facing the arbour, with a centre aisle."] },
          { id: "registrar", types: ["ceremonie"], t: ["Zet een tafel klaar voor de trouwambtenaar, met stoelen voor het bruidspaar en de getuigen.", "Set a table for the registrar, with chairs for the couple and the witnesses."] },
          { id: "exits", ifNot: "outdoor", t: ["Houd looproutes en nooduitgangen vrij.", "Keep walkways and emergency exits clear."] }
        ]
      },
      {
        key: "setting",
        title: ["Dekken", "Laying the tables"],
        items: [
          { id: "cover", types: ["diner"], t: ["Dek elke plek hetzelfde: bord, bestek, servet en glazen.", "Lay every place the same: plate, cutlery, napkin and glasses."] },
          { id: "polish", types: ["diner"], t: ["Poets glazen en bestek: geen vlekken of vingerafdrukken.", "Polish glasses and cutlery: no smudges or fingerprints."] },
          { id: "table-items", types: ["diner"], t: ["Zet kaarsen en peper en zout op tafel.", "Put candles, salt and pepper on the table."] },
          { id: "straight", types: ["diner"], t: ["Loop langs de tafel: staat alles recht en gelijk?", "Walk along the table: is everything straight and even?"] },
          { id: "standing-candle", types: ["borrel"], t: ["Een kaars op elke statafel.", "A candle on every high table."] },
          { id: "meeting-place", types: ["vergadering"], t: ["Per plek: glas, blocnote en pen.", "Each place: glass, notepad and pen."] }
        ]
      },
      {
        key: "tech",
        title: ["Techniek", "Equipment"],
        items: [
          { id: "screen", if: "screen", t: ["Zet het scherm neer (zie plattegrond) en test het met een laptop.", "Put the screen in place (see floor plan) and test it with a laptop."] },
          { id: "presentation", types: ["vergadering"], t: ["Presentatie? Zet een scherm klaar en test het.", "Presentation? Set up a screen and test it."] },
          { id: "speaker", types: ["theater"], t: ["Spreker? Zet een microfoon of scherm klaar als dat in de reservering staat.", "Speaker? Set up a microphone or screen if the booking asks for it."] },
          { id: "sound", if: "music", types: SOUND, t: ["Test de geluidsinstallatie: muziek en microfoon.", "Test the sound system: music and microphone."] },
          { id: "dj", types: ["feest"], if: "music", t: ["Komt er een DJ? Houd de DJ-plek vrij, bij een stopcontact.", "DJ booked? Keep the DJ spot clear, next to a power socket."] }
        ]
      },
      {
        key: "final",
        title: ["Laatste controle", "Final check"],
        items: [
          { id: "chairs-dry", if: "outdoor", t: ["Heeft het geregend? Droog de stoelen af.", "Has it rained? Wipe the chairs dry."] },
          { id: "compare", if: "photos", link: "fotos", t: ["Vergelijk de zaal met de foto's: klopt alles?", "Compare the room with the photos: does everything match?"] }
        ]
      }
    ],

    afbouwen: [
      {
        key: "clear",
        title: ["Afruimen", "Clearing"],
        items: [
          { id: "candles-out", types: CANDLES, t: ["Doof de kaarsen en laat ze afkoelen voor je ze opruimt.", "Put out the candles and let them cool before clearing them away."] },
          { id: "dishes", types: FOOD, t: ["Breng glazen, borden en bestek naar de spoelkeuken.", "Take glasses, plates and cutlery to the dishwashing area."] },
          { id: "table-items-back", types: ["diner"], t: ["Kaarsen, peper en zout terug op hun vaste plek.", "Candles, salt and pepper back in their usual place."] },
          { id: "napkins", types: ["diner"], t: ["Gebruikte servetten in de waszak.", "Used napkins in the laundry bag."] },
          { id: "covers", types: ["borrel", "feest"], t: ["Haal de hoezen van de statafels en doe ze in de waszak.", "Take the covers off the high tables and put them in the laundry bag."] },
          { id: "decor", types: ["feest", "ceremonie"], t: ["Haal de versiering weg.", "Take down the decorations."] },
          { id: "trash", ifNot: "outdoor", t: ["Ruim afval en lege flessen op.", "Clear away rubbish and empty bottles."] },
          { id: "garden-clear", if: "outdoor", t: ["Haal glazen en afval uit de tuin.", "Collect glasses and rubbish from the garden."] },
          { id: "wipe", ifNot: "outdoor", t: ["Neem alle tafels en stoelen af.", "Wipe down all tables and chairs."] }
        ]
      },
      {
        key: "furniture",
        title: ["Meubilair terug", "Furniture back"],
        items: [
          { id: "chairs-in", if: "outdoor", t: ["Breng de houten stoelen terug naar de opslag. Nat? Eerst laten drogen.", "Take the wooden chairs back to storage. Wet? Let them dry first."] },
          { id: "store", ifNot: "outdoor", t: ["Breng extra tafels, stoelen en statafels terug naar de opslag.", "Return extra tables, chairs and high tables to storage."] }
        ]
      },
      {
        key: "tech",
        title: ["Techniek", "Equipment"],
        items: [
          { id: "screen-off", if: "screen", t: ["Zet het scherm uit, rol de kabels op en leg alles terug.", "Switch the screen off, coil the cables and put everything back."] },
          { id: "presentation-off", types: ["vergadering", "theater"], t: ["Scherm, kabels en microfoons terug op hun plek.", "Screen, cables and microphones back in their place."] },
          { id: "sound-off", if: "music", types: SOUND, t: ["Geluidsinstallatie uit, microfoons terug en aan de lader.", "Sound system off, microphones back and on charge."] }
        ]
      },
      {
        key: "final",
        title: ["Laatste controle", "Final check"],
        items: [
          { id: "round", t: ["Laatste rondje: alles opgeruimd en terug op zijn plek?", "Final walk-round: everything cleared and back in its place?"] }
        ]
      }
    ]
  };

  function applies(item, setupKey, flags) {
    if (item.types && item.types.indexOf(setupKey) === -1) return false;
    if (item.if && !flags[item.if]) return false;
    if (item.ifNot && flags[item.ifNot]) return false;
    return true;
  }

  // Tekst kiezen en aantallen invullen / Pick the text and fill in the counts
  function text(item, flags, counts) {
    var pair = !flags.plan && item.t0 ? item.t0 : item.t;
    var missing = false;
    var out = pair.map(function (s) {
      return s.replace(/\{(\w+)\}/g, function (m, key) {
        if (!counts[key]) {
          missing = true;
          return m;
        }
        return counts[key];
      });
    });
    if (!missing) return out;
    return item.t0 || null;
  }

  // Knop naar de plattegrond of foto's alleen als die pagina er al is
  // Button to the floor plan or photos only once that page exists
  function link(item, flags) {
    if (item.link === "plattegrond") return flags.plan ? item.link : null;
    if (item.link === "fotos") return flags.photos ? item.link : null;
    return null;
  }

  // Lijst voor één zaal, opstelling en fase / List for one room, layout and phase
  function build(room, setupKey, phase, flags, counts) {
    var extras = (room.checklist && room.checklist[phase]) || {};
    return LISTS[phase].map(function (section) {
      var items = section.items.filter(function (it) { return applies(it, setupKey, flags); });
      (extras[section.key] || []).forEach(function (extra) {
        if (!applies(extra, setupKey, flags)) return;
        var at = -1;
        items.forEach(function (it, i) { if (it.id === extra.replaces) at = i; });
        if (at !== -1) items[at] = extra;
        else if (extra.first) items.unshift(extra);
        else items.push(extra);
      });
      var out = [];
      items.forEach(function (it) {
        var t = text(it, flags, counts);
        if (t) out.push({ id: section.key + "." + it.id, t: t, link: link(it, flags) });
      });
      return { key: section.key, title: section.title, items: out };
    }).filter(function (section) { return section.items.length > 0; });
  }

  window.BP_CHECKLISTS = { build: build };
})();
