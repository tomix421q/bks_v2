# 19: Dizajn: prototyp tiltu a zrnitosti

**What to build:** [Dizajnová špecifikácia § 4.6](../../dizajn-smer/spec.md), body 5 a 6, sú iba doplnok a pred zaradením do webu ich treba vidieť naživo. Vznikne dočasná route `/koncept/sklo`, ktorá ukáže hero z tiketu 18 s tiltom a zrnitosťou a dá sa na nej každý efekt zapnúť a vypnúť. Tomáš potom rozhodne, či efekty idú do webu. Po rozhodnutí sa route zmaže.

**Blocked by:** 18

**Status:** ready-for-agent

- [ ] Route `src/routes/koncept/sklo/` používa skutočné komponenty heroa. Prepínače „Tilt“ a „Zrnitosť“ (predvolene zapnuté).
- [ ] **Tilt:**
  - Attachment v `src/lib/attachments/` (napr. `tilt.ts`, `{@attach}`, bez knižnice) natočí fotku koláže a kartu galérie o 2–4° v `perspective` podľa polohy kurzora a pri odchode kurzora ju plynulo vráti.
  - Funguje iba pri `(hover: hover) and (pointer: fine)` a `prefers-reduced-motion: no-preference`, inak nerobí nič.
- [ ] **Zrnitosť:** jemná SVG textúra šumu (`feTurbulence`) cez pozadie, opacity 3–5 %, `pointer-events: none` a bez animácie. Na mobile neznižuje plynulosť scrollu.
- [ ] Route nie je v navigácii ani v `sitemap.xml` a má `noindex`.
- [ ] Rozhodnutie Tomáša je zapísané v Comments a v § 4.6 špecifikácie. Ak efekt prejde, presunie sa do produkčných komponentov a `/koncept/sklo` sa zmaže.

## Comments
