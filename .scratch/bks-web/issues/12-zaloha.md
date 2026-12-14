# 12: Záloha

**What to build:** Majiteľ v administrácii klikne na „Záloha“ a stiahne jeden ZIP so všetkým, čo zadal: databáza (texty, služby, firemné údaje, galéria s popismi) aj všetky fotky. Vzor databázovej časti je záloha z behzubrohlavy (`VACUUM INTO`). Presun na nový server je rozbalenie ZIP do `/data` (ADR 0002).

**Blocked by:** 03

**Status:** resolved (2026-11-25, vetva `feat/06-galeria`)

- [x] Endpoint vráti streamovaný ZIP s dátumom v názve: `bks.db` (konzistentná kópia SQLite) a `uploads/…` so všetkými fotkami.
- [x] Neprihlásený dostane 404.
- [x] Dočasné súbory sa po stiahnutí upracú (aj pri prerušení sťahovania).
- [x] Test: ZIP obsahuje `bks.db`, ktorá sa dá otvoriť a obsahuje uložený obsah, a fotky s identickými bajtmi.
- [x] V administrácii je stručný popis, čo záloha obsahuje, ako ju obnoviť a ako presunúť web na nový server.
- [x] Pri voliteľnom R2 adaptéri obsahuje ZIP iba databázu.
