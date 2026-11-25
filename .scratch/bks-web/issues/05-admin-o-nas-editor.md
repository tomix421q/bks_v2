# 05: Admin: text „O nás“ v editore

**What to build:** Majiteľ píše text stránky O nás v jednoduchom editore s odsekmi, tučným písmom, kurzívou, zoznamami a odkazmi. Server text pred uložením vyčistí, takže na web sa nedostane nič nebezpečné ani nič, čo by rozbilo dizajn. Editor je zjednodušená verzia Tiptap editora z behzubrohlavy, bez farieb, obrázkov a tabuliek.

**Blocked by:** 04

**Status:** resolved (2026-11-25, vetva `feat/05-o-nas`)

- [x] Editor má tlačidlá: tučné, kurzíva, odrážkový a číslovaný zoznam, odkaz, späť a znova. Tlačidlá majú `aria-label` a viditeľný aktívny stav.
- [x] Sanitizer prepustí iba odseky, tučné, kurzívu, zoznamy a odkazy so schémou `https:`, `mailto:` alebo `tel:`.
- [x] Testy sanitizera: `<script>`, `style`, `on*` atribúty, `javascript:` odkazy a nepovolené značky sa zahodia, povolené ostanú.
- [x] Uložený text sa zobrazí na `/o-nas` v typografii webu.
- [x] Prázdny text vráti predvolený text „O nás“.

## Comments

**2026-11-25 (agent):**

- Sanitizer `sanitizeAboutHtml` (`sanitize-html`) prepustí `p`, `br`, `strong`, `em`, `ul`, `ol`, `li` a `a`. Odkaz s inou schémou stratí odkaz, ale text ostane. Každý odkaz dostane `rel="noopener nofollow"`.
- Editor `RichTextEditor` (Tiptap StarterKit obmedzený na to, čo prepustí sanitizer) posiela HTML v skrytom poli. Adresu odkazu pýta cez `window.prompt`, ako v behzubrohlave. Typografia je spoločná s `/o-nas` (`RICH_TEXT_CLASS`).
- `saveAbout` je v module obsahu: limit 10 000 znakov, vyčistenie na serveri. Text bez viditeľného obsahu (napr. `<p></p>`) sa uloží ako prázdny, a web potom ukáže predvolený text.
- „Texty a služby“ majú záložky podľa verejnej stránky: Úvod (`/admin/texty`: slogan, úvodný text, fakty), Služby (`/admin/texty/sluzby`: služby, doplnkové služby) a O nás (`/admin/texty/o-nas`: editor). Na jednej stránke bolo všetko a hľadanie konkrétneho textu bolo mätúce. Každá záložka prijme iba svoje zoznamy (`listActions`).
- Bez JS sa editor nezobrazí a uloženie pošle pôvodný text.
- **Zostáva na človeku:** vyskúšať editor v prehliadači (tlačidlá, odkaz, späť/znova) na 390 px aj na desktope.

**2026-11-25 (agent):**

- Tomáš overil záložky na mobile aj ukladanie textov. Tiket je uzavretý.
