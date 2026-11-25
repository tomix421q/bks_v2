# 04: Admin: texty, služby a firemné údaje

**What to build:** Majiteľ v administrácii zmení slogan a úvodný text v pevných poliach. Spravuje fakty, služby a doplnkové služby: pridá, upraví, zmaže a posunie hore alebo dole. Upraví aj firemné údaje (telefón, verejný e-mail, adresu pre dopyty, IČO, adresu, pôsobnosť, Facebook, Instagram). Po uložení sa zmena hneď prejaví na verejnom webe. Text „O nás“ rieši tiket 05.

**Blocked by:** 02, 03

**Status:** resolved (2026-11-25, vetva `feat/04-admin-texty`)

- [x] Stránka „Texty a služby“: polia pre slogan a úvodný text a tri zoradené zoznamy (fakt = číslo + popis, služba = názov + 1–2 vety, doplnková služba = text).
- [x] Stránka „Kontakt a firma“: všetky firemné údaje. Adresa pre dopyty je oddelená od verejného e-mailu.
- [x] Zápisové funkcie modulu obsahu validujú vstupy na serveri (dĺžky, formát e-mailu, telefónu a URL sociálnych sietí). Testy overia validáciu, poradie po posunutí a zmazanie položky.
- [x] Každé uloženie ukáže stav „Ukladám…“ a „Uložené“. Chyba sa zobrazí pri konkrétnom poli a údaje ostanú vyplnené.
- [x] Formuláre fungujú aj bez JS (form actions).
- [x] Všetky akcie kontrolujú prihlásenie (test: neprihlásená akcia neprejde).
- [x] Po uložení vidieť zmenu na Domove, Službách, Kontakte aj v pätičke.

## Comments

**2026-11-25 (agent):**

- Rozhodnutia s majiteľom webu: každá položka zoznamu má vlastný formulár (Uložiť, posun, Zmazať), na konci je formulár Pridať. IČO a adresa sa zatiaľ iba ukladajú, na webe sa nezobrazujú (použije ich JSON-LD v tikete 11).
- Modul obsahu: `saveTexts`, `saveCompany`, `addListItem`, `updateListItem`, `deleteListItem`, `moveListItem`, `getAdminContent` (`src/lib/server/content/`). Validácia je deklaratívna (`validate.ts`). Telefón prijme `+421`, `00421` alebo `0` a 9 číslic; medzery, `/` a `-` sa ignorujú. Sociálne siete iba `https://` na facebook.com / instagram.com.
- Posun mení poradie jedným `UPDATE … CASE`, lebo transakcia libsql na `:memory:` otvorí nové spojenie bez tabuliek.
- Posun a Zmazať posielajú samostatný malý formulár, aby nezresetovali neuložené úpravy položky. Zmazanie sa s JS potvrdzuje cez `confirm()`, bez JS sa zmaže hneď.
- „Ukladám… / Uložené“ ukazuje iba tlačidlo Uložiť. Posun a Zmazanie stav nemajú, zmena je vidieť priamo v zozname. Bez JS sa „Uložené“ zobrazí po načítaní stránky.
- Testy akcií sú v `tests/routes/admin/actions.test.ts` (alias `$routes` vo `vite.config.ts`).
- Overené cez HTTP na dev serveri: pridanie, posun a zmazanie sa prejaví na `/sluzby`, chyba telefónu sa ukáže pri poli aj s vyplnenou hodnotou, neprihlásená akcia dostane 404.
- **Zostáva na človeku:** ručne skontrolovať obe stránky na 390 px a s JS (vizuálna kontrola v prehliadači sa nerobila).

**2026-11-25 (agent):**

- Tomáš overil administráciu na mobile aj ukladanie textov. Tiket je uzavretý.
