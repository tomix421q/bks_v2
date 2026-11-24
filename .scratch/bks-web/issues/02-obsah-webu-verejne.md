# 02: Obsah webu na verejných stránkach

**What to build:** Návštevník vidí na Domove, Službách, O nás, Kontakte a v pätičke obsah, ktorý pochádza z databázy, nie z kódu: slogan, úvodný text, fakty, služby, doplnkové služby, text „O nás“ a firemné údaje. Po prvom spustení sú v DB návrhy textov (seed zo súčasného obsahu), takže web nikdy nie je prázdny. Chýbajúce hodnoty nahradia predvolené texty. Toto je čítacia cesta modulu obsahu webu, administrácia príde v tikete 04.

**Blocked by:** 01 (pôvodne aj 15, hotový a zlúčený do 20)

**Status:** resolved (2026-11-24, vetva `feat/01-zaklad`)

- [x] Schéma obsahuje nastavenia webu (jeden riadok) a zoradené zoznamy faktov, služieb a doplnkových služieb podľa hlavnej špecifikácie.
- [x] Seed naplní slogan, fakty (25+ rokov, materiál so zľavou 30–40 %, cenová ponuka zdarma, dovoz materiálu), 7 služieb, doplnkové služby a návrh textu „O nás“. Firemné údaje sú prázdne alebo placeholder, pôsobnosť je Bratislava a okolie.
- [x] Modul obsahu má jedno čítanie pre verejné stránky. Testy overia, že prázdne nastavenia vrátia predvolené texty a zoznamy sú v správnom poradí.
- [x] Domov ukazuje slogan, úvodný text, fakty a prehľad služieb. Služby ukazujú služby aj doplnkové služby. O nás ukazuje text. Kontakt ukazuje klikateľný telefón a e-mail a pôsobnosť.
- [x] Pätička na každej stránke: telefón, e-mail, pôsobnosť, Facebook, Instagram, odkaz na ochranu osobných údajov a rok.
- [x] Na mobile je v hlavičke tlačidlo „Zavolať“ s telefónom z firemných údajov (skryté, ak telefón chýba).
- [x] Stará konfigurácia textov v kóde je odstránená a jej obsah je v seede.
- [x] Každá stránka má jeden `<h1>` a obsah je viditeľný bez JS.
- [x] Prvé tabuľky majú vygenerovanú migráciu (`bun run db:generate`) a `createTestDb` aplikuje migrácie z `drizzle/` namiesto generovania tabuliek zo schémy (spec: „in-memory SQLite s Drizzle migráciami“).

## Comments

**2026-11-24, implementácia (Claude):**

- Odsúhlasené odchýlky:
  - Tabuľka `service` má navyše voliteľný stĺpec `spec` (parameter vpravo, napr. „do 160×320 cm“). Doplnené v spec.md.
  - Seed nechá telefón, e-mail a sociálne siete prázdne. Kým ich majiteľ nedoplní, odkazy, „Zavolať“ a číslo v pätičke sa nezobrazujú.
  - Štvrtý fakt ostáva „160×320 cm, najväčší formát“. Dovoz materiálu je v doplnkových službách.
- Seed beží pri štarte servera (`init` v `hooks.server.ts`) a je idempotentný. **Poradie nasadenia: najprv `bun run db:migrate`, potom štart.** Bez migrácie server nenaštartuje a vypíše jasnú chybu.
- Overené cez `curl` na SSR HTML: jeden `<h1>` na stránku, obsah z DB, skrytie a zobrazenie telefónu. Vizuálna kontrola na 390/1440 px sa nerobila, prehliadač bol obsadený inou session.
- Pre tiket 04:
  - `ServiceList`, `FactList` a doplnkové služby majú `{#each}` kľúčované textom. Keď majiteľ bude môcť pridať duplicitu, treba kľúčovať podľa `id` (pridať ho do `SiteContent`).
  - Telefón bez číslic sa berie ako chýbajúci. Validácia formátu príde so zápisom.
- Pre tiket 05: `aboutHtml` sa vykresľuje cez `{@html}`. Zatiaľ ho píše iba seed, sanitizer musí byť na zápise.
- Návrh na neskôr (review): pätička a Kontakt majú podobný blok telefón + e-mail. Kandidát na atóm `ContactLinks`, čaká na odsúhlasenie.
