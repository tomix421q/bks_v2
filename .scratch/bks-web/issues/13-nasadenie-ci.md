# 13: Nasadenie a CI

**What to build:** Web sa dá nasadiť na VPS ako Docker kontajner s perzistentným volume pre databázu, rovnako ako behzubrohlava. Každý push na GitHub spustí kontrolu, lint a testy. Kroky, ktoré vie urobiť iba človek, sú opísané v interaktívnom sprievodcovi.

**Blocked by:** 01

**Status:** ready-for-human

- [ ] Dockerfile (bun build, `adapter-node`): DB aj fotky na volume `/data` (zložka `/data/uploads` musí byť zapisovateľná pre používateľa kontajnera), migrácie sa nespúšťajú automaticky pri štarte bez súhlasu.
- [ ] `.env.example` obsahuje všetky premenné z tiketov 03, 06, 10 a 11 s komentárom.
- [ ] GitHub Actions spúšťa `bun run check`, `bun run lint` a `bun run test` na push aj PR.
- [ ] Privátny GitHub repo existuje a CI v ňom prechádza.
- [ ] Sprievodca (`/wizard`) pre ručné kroky:
  - privátny GitHub repo
  - overenie domény v Resend (DNS záznamy u WebSupportu; DNS ostáva u WebSupportu, ADR 0002)
  - Umami inštancia
  - tajné údaje administrácie (`ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`) a ostatné premenné prostredia
  - aplikácia v Coolify z GitHubu s volume `/data` (`DATABASE_URL`, `UPLOADS_DIR=/data/uploads`) a `A` záznam domény na VPS
  - prvá migrácia databázy
- [ ] Prvé nasadenie: web beží na doméne cez HTTPS a staré anglické URL presmerujú.
