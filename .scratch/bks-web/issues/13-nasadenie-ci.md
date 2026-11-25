# 13: Nasadenie a CI

**What to build:** Web sa dá nasadiť na VPS ako Docker kontajner s perzistentným volume pre databázu, rovnako ako behzubrohlava. Každý push na GitHub spustí kontrolu, lint a testy. Kroky, ktoré vie urobiť iba človek, sú opísané v interaktívnom sprievodcovi.

**Blocked by:** 01

**Status:** ready-for-human

- [x] Dockerfile (bun build, `adapter-node`): DB na volume `/data`, migrácie sa nespúšťajú automaticky pri štarte bez súhlasu. Postup je v `docs/nasadenie.md`.
- [x] `.env.example` obsahuje všetky premenné z tiketov 03, 06, 10 a 11 s komentárom.
- [x] GitHub Actions spúšťa `bun run check`, `bun run lint` a `bun run test` na push aj PR.
- [ ] Privátny GitHub repo existuje a CI v ňom prechádza.
- [ ] Sprievodca (`/wizard`) pre ručné kroky:
  - presun DNS domény na Cloudflare
  - R2 bucket s jurisdikciou `eu` a vlastná subdoména
  - API kľúče do `.env`
  - overenie domény v Resend
  - Umami inštancia
  - nasadenie na VPS
- [ ] Prvé nasadenie: web beží na doméne cez HTTPS a staré anglické URL presmerujú.
