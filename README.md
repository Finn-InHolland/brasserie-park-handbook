# Brasserie Park Handboek

Prototype van een web-app voor de medewerkers van Brasserie Park, voor het klaarzetten en afbouwen
van de zalen. Alle zes zalen staan erin. De **Hooiberg** is uitgewerkt: video's, foto's, plattegrond,
check-list en uitleg. Bij de andere zalen (Herenkamer, Tuinzaal, Blauwe Vogelzaal, Orangerie,
Trouwtuin) werken de check-list en uitleg al; video's, foto's en plattegrond staan op "Coming soon".
Gemaakt als schoolproject. Vooral voor de telefoon, werkt ook op de pc. Nederlands en Engels.

A prototype web app for Brasserie Park staff, for setting up and clearing the rooms. All six rooms are
in it. The **Hooiberg** is complete: videos, photos, floor plan, checklist and info. For the other
rooms the checklist and info already work; videos, photos and floor plan are "Coming soon".
Made as a school project. Phone-first, also works on PC. Dutch and English.

Live: https://finn-inholland.github.io/brasserie-park-handbook/

## Structuur / Structure

```
index.html                      De pagina / The page shell
css/style.css                   Huisstijl en opmaak / Brand styling
js/data.js                      ALLE ZALEN: teksten, foto's, video's / ALL rooms: texts, photos, videos
js/layouts.js                   Meubels op de plattegrond van de Hooiberg / Hooiberg floor-plan furniture
js/checklists.js                Check-lists opbouwen en afbouwen / Setup and teardown checklists
js/editor.js                    Plattegrond-editor / Floor-plan editor
js/plans.js                     Tekent de plattegrond / Draws the floor plan
js/app.js                       Pagina's, taal, fotoviewer, QR-code / Pages, language, photo viewer, QR code
assets/logo-brasserie-park.svg  Logo van brasseriepark.nl
assets/logo-watermark.svg       Wit lijnlogo voor zalen zonder foto's / White outline logo for rooms without photos
assets/hooiberg/                Foto's: <nummer>.jpg (1600 px) en <nummer>-sm.jpg (720 px)
assets/<zaal-id>/               Hoofdfoto van de andere zalen / Main photo of the other rooms
```

## Foto's / Photos

De foto's in `assets/hooiberg/` zijn verkleinde kopieën van de aangeleverde foto's (zonder
cameragegevens). Een foto toevoegen:

1. Maak een grote (1600 px breed) en een kleine versie (720 px breed): `4300.jpg` en `4300-sm.jpg`.
2. Zet ze in `assets/hooiberg/`.
3. Voeg in `js/data.js`, bij de juiste opstelling (`diner`, `borrel` of `losse-tafels`), onder `photoGroups` een regel toe:

```js
{ id: "4300", caption: ["Korte uitleg onder de foto", "Short caption below the photo"] },
```

## Video's

Elke opstelling heeft een video voor opbouwen en afbouwen. Zet in `js/data.js` bij de opstelling
het pad of een YouTube-link bij `src`. Zolang `src` leeg (`null`) is, staat er "Video volgt" over
een foto.

```js
videos: {
  opbouwen: { src: "assets/videos/hooiberg-diner-opbouwen.mp4", poster: "4268" },
  afbouwen: { src: "https://youtu.be/XXXXXXXX", poster: "4232" }
},
```

## Zalen / Rooms

Elke zaal staat in `js/data.js`, met oppervlakte, capaciteit en beschrijving van brasseriepark.nl.
Een zaal met `ready: false` heeft nog geen fotoalbum, video's en plattegrond: die onderdelen tonen een
gekleurd vlak (`tone`) met het logo. De andere zalen hebben wel al één hoofdfoto (van brasseriepark.nl,
in `assets/<zaal-id>/`). Zodra er meer foto's zijn: vul per opstelling `photoGroups` en `videos` in
(kijk hoe de Hooiberg het doet), vul `sectionPhotos` aan en zet `ready: true`.

## Adressen / Addresses

- `#/`: alle zalen / all rooms
- `#/zaal/hooiberg`: startpagina van een zaal / a room's start page
- `#/zaal/hooiberg/fotos/borrel`: onderdeel + opstelling / section + layout
- `#/zaal/hooiberg/checklist/diner/afbouwen`: check-list + opstelling + fase / checklist + layout + phase

Oude links zonder zaal (`#/fotos/borrel`) openen nog steeds de Hooiberg.

## Check-list

De punten staan in `js/checklists.js`, per fase (opbouwen, afbouwen) en per soort opstelling.
Alleen wat je in de zaal doet: tafels en stoelen, dekken, techniek en een laatste controle.
Een punt kan alleen gelden voor bepaalde opstellingen (`types`) of zalen (`if`: bv. `screen`,
`music`, `outdoor`). Aantallen (`{chairs}`, `{standing}`, `{tables}`) komen uit de plattegrond.
Punten die alleen voor één zaal gelden staan in `js/data.js` bij die zaal onder `checklist`.
Vinkjes worden per zaal, opstelling en fase op het apparaat bewaard. Met **Printen** krijg je een
papieren lijst.

## Plattegrond / Floor plan

Getekend op basis van de foto's, zoals je binnenkomt: de brasserie onderaan, het park bovenaan.
Maten en plekken zijn bij benadering. Wanden, deuren en glas staan in `plan` in
`js/data.js`; de meubels per opstelling staan in `js/layouts.js` (`x`/`y` in meters).

### Plattegrond aanpassen met de editor / Editing with the editor

Open https://finn-inholland.github.io/brasserie-park-handbook/#/editor (staat niet in het menu).

- Tik op een meubel en sleep het naar de goede plek. Tafels en stoelen zijn losse meubels.
- Meerdere kiezen: houd **Shift** ingedrukt en klik. Selectievak: houd de **rechtermuisknop** ingedrukt en sleep.
- Draaien in stappen van 5° (een groep draait om zijn midden), verschuiven, maat van een tafel, dupliceren en verwijderen.
- Toevoegen: tafel voor 4 en houten tafel (met 4 losse stoelen), statafel, stoel, bijzettafel, scherm.
- Toetsen: pijltjes (Shift = verder), R / Shift+R, Delete, Ctrl+D, Ctrl+A, Ctrl+Z, Esc.

Wijzigingen blijven op je eigen apparaat tot je ze op de site zet:

1. Klik op **Kopieer & open GitHub** (kopieert alle drie de opstellingen).
2. Log in als Finn-InHolland, klik in de tekst van `js/layouts.js`, Ctrl+A en Ctrl+V.
3. Klik op **Commit changes**. Na ongeveer een minuut staat het live.

## QR-code

Elke zaal heeft een eigen QR-code: `#/zaal/<zaal-id>/qr` (ook te vinden onderaan **Uitleg**).
Die opent direct die zaal. `#/qr` geeft één code voor het hele handboek (alle zalen).
Druk op **Printen**. De codes wijzen automatisch naar het adres waarop de site draait.

## Huisstijl / Brand

Kleuren en logo komen van brasseriepark.nl. Hun lettertypes (Adobe Fonts) mogen we niet gebruiken,
daarom gratis Google Fonts die erop lijken: **Oswald** (koppen), **Barlow Semi Condensed** (tekst)
en **Allison** (handschrift-accent).

## Lokaal bekijken / View locally

```
python -m http.server 5552
```

Open daarna http://localhost:5552.
