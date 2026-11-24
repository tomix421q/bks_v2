# 12: Záloha

**What to build:** Majiteľ v administrácii klikne na „Záloha“ a stiahne súbor so všetkým, čo zadal (texty, služby, firemné údaje, zoznam fotiek s popismi). Fotky v ňom nie sú, chráni ich redundancia úložiska (ADR 0001). Vzor je záloha z behzubrohlavy (`VACUUM INTO`).

**Blocked by:** 03

**Status:** ready-for-agent

- [ ] Endpoint vráti konzistentnú kópiu SQLite ako súbor na stiahnutie s dátumom v názve.
- [ ] Neprihlásený dostane 404.
- [ ] Dočasné súbory sa po stiahnutí upracú.
- [ ] Test: stiahnutá DB sa dá otvoriť a obsahuje uložený obsah.
- [ ] V administrácii je stručný popis, ako zálohu obnoviť.
