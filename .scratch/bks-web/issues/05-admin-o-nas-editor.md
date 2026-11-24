# 05: Admin: text „O nás“ v editore

**What to build:** Majiteľ píše text stránky O nás v jednoduchom editore s odsekmi, tučným písmom, kurzívou, zoznamami a odkazmi. Server text pred uložením vyčistí, takže na web sa nedostane nič nebezpečné ani nič, čo by rozbilo dizajn. Editor je zjednodušená verzia Tiptap editora z behzubrohlavy, bez farieb, obrázkov a tabuliek.

**Blocked by:** 04

**Status:** ready-for-agent

- [ ] Editor má tlačidlá: tučné, kurzíva, odrážkový a číslovaný zoznam, odkaz, späť a znova. Tlačidlá majú `aria-label` a viditeľný aktívny stav.
- [ ] Sanitizer prepustí iba odseky, tučné, kurzívu, zoznamy a odkazy so schémou `https:`, `mailto:` alebo `tel:`.
- [ ] Testy sanitizera: `<script>`, `style`, `on*` atribúty, `javascript:` odkazy a nepovolené značky sa zahodia, povolené ostanú.
- [ ] Uložený text sa zobrazí na `/o-nas` v typografii webu.
- [ ] Prázdny text vráti predvolený text „O nás“.
