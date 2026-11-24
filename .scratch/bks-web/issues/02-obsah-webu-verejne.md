# 02: Obsah webu na verejných stránkach

**What to build:** Návštevník vidí na Domove, Službách, O nás, Kontakte a v pätičke obsah, ktorý pochádza z databázy, nie z kódu: slogan, úvodný text, fakty, služby, doplnkové služby, text „O nás“ a firemné údaje. Po prvom spustení sú v DB návrhy textov (seed zo súčasného obsahu), takže web nikdy nie je prázdny. Chýbajúce hodnoty nahradia predvolené texty. Toto je čítacia cesta modulu obsahu webu, administrácia príde v tikete 04.

**Blocked by:** 01, 15

**Status:** ready-for-agent

- [ ] Schéma obsahuje nastavenia webu (jeden riadok) a zoradené zoznamy faktov, služieb a doplnkových služieb podľa hlavnej špecifikácie.
- [ ] Seed naplní slogan, fakty (25+ rokov, materiál so zľavou 30–40 %, cenová ponuka zdarma, dovoz materiálu), 7 služieb, doplnkové služby a návrh textu „O nás“. Firemné údaje sú prázdne alebo placeholder, pôsobnosť je Bratislava a okolie.
- [ ] Modul obsahu má jedno čítanie pre verejné stránky. Testy overia, že prázdne nastavenia vrátia predvolené texty a zoznamy sú v správnom poradí.
- [ ] Domov ukazuje slogan, úvodný text, fakty a prehľad služieb. Služby ukazujú služby aj doplnkové služby. O nás ukazuje text. Kontakt ukazuje klikateľný telefón a e-mail a pôsobnosť.
- [ ] Pätička na každej stránke: telefón, e-mail, pôsobnosť, Facebook, Instagram, odkaz na ochranu osobných údajov a rok.
- [ ] Na mobile je v hlavičke tlačidlo „Zavolať“ s telefónom z firemných údajov (skryté, ak telefón chýba).
- [ ] Stará konfigurácia textov v kóde je odstránená a jej obsah je v seede.
- [ ] Každá stránka má jeden `<h1>` a obsah je viditeľný bez JS.
- [ ] Prvé tabuľky majú vygenerovanú migráciu (`bun run db:generate`) a `createTestDb` aplikuje migrácie z `drizzle/` namiesto generovania tabuliek zo schémy (spec: „in-memory SQLite s Drizzle migráciami“).
