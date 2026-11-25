# 12: Záloha

**What to build:** Majiteľ v administrácii klikne na „Záloha“ a stiahne súbor so všetkým, čo zadal (texty, služby, firemné údaje, zoznam fotiek s popismi). Fotky v ňom nie sú, chráni ich redundancia úložiska (ADR 0001). Vzor je záloha z behzubrohlavy (`VACUUM INTO`).

**Blocked by:** 03

**Status:** ready-for-agent

- [x] Endpoint vráti konzistentnú kópiu SQLite ako súbor na stiahnutie s dátumom v názve.
- [x] Neprihlásený dostane 404.
- [x] Dočasné súbory sa po stiahnutí upracú.
- [x] Test: stiahnutá DB sa dá otvoriť a obsahuje uložený obsah.
- [x] V administrácii je stručný popis, ako zálohu obnoviť.
