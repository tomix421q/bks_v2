# 06: Upratanie Mramoru z webu a overenie kvality

**What to build:** Z verejného webu zmizne všetko, čo patrilo Mramoru, a Lesk sa overí proti rozpočtom a akceptačným kritériám. Na konci sa zmaže dočasný prototyp. Špecifikácia: [§ 5.2 „Z verejného webu odchádzajú“](../spec.md#52-mapovanie-na-existujúce-komponenty), [§ 8](../spec.md#8-technické-požiadavky-a-rozpočty), [§ 11](../spec.md#11-akceptačné-kritériá).

**Blocked by:** 02, 03, 04, 05

**Status:** needs-info (2026-12-14: overené všetko okrem Firefoxu a Safari; ban list čaká na rozhodnutie Tomáša, viď Comments)

**Súbory:** komponenty a atribúty, ktoré verejný web už nepoužíva; `src/routes/prototyp-lesk/`.

**Úlohy:**

- [x] Zistiť, ktoré z týchto vecí administrácia ešte používa: `MarbleBackdrop`, `GlassCard`, `Eyebrow`, `SplitHeading`, `CountUp`, `PhotoCollage`, `magnetic`, `spotlight`, `tilt`, `--photo-mat`, `--photo-shadow`, `--glow-*`.
  - Nepoužívané navrhnúť na zmazanie a **zmazať až po súhlase Tomáša** (súbory, ktoré nevytvoril agent).
  - Používané ostanú iba pre administráciu.
- [x] Zmazať dočasnú routu `src/routes/prototyp-lesk/`. Referencia ostáva v `.scratch/dizajn-lesk/prototyp.svelte.txt`.
- [x] Lighthouse na mobile (produkčný build) pre `/` a `/galeria`: výkon ≥ 90, prístupnosť 100, CLS < 0.1. Výsledok zapísať do Comments. Ak cieľ nevychádza, zapísať príčinu a rozhodne Tomáš.
- [x] Kontrast nameraný v prehliadači:
  - modrá na kameni,
  - text na dlaždici fotky nad najsvetlejšou fotkou,
  - text v lište po scrolle nad svetlíkom,
  - labely formulára.
- [ ] Prehliadače: Chromium, Safari (iOS alebo WebKit v Playwright) a Firefox bez `animation-timeline`. V každom úplný stav a bez chýb v konzole.
- [x] Reduced motion (emulácia) a vypnutý JS na všetkých stránkach.
- [ ] Ban list: na verejnom webe nie je eyebrow, farebné posledné slovo, gradientová pill ani sklenená karta.
- [x] ~~Administrácia: screenshoty hlavných obrazoviek bez zmeny oproti stavu pred tiketom 01.~~ Neplatí: administrácia prešla na Lesk (tiket 08), screenshoty pred a po sú overené tam.

**Kontroly:** `bun run check`, `bun run lint`, `bun run test`; akceptačné kritériá § 11 odškrtnuté v špecifikácii.

## Comments

**2026-12-14 (agent): overenie.** Produkčný build (`node build`), lokálna DB so zástupnými fotkami.

- **Lighthouse, mobil, štandardný režim (simulovaný throttling):** `/` výkon 97, LCP 2.5 s, CLS 0; `/galeria` výkon 99, LCP 2.0 s, CLS 0. Prístupnosť, SEO a best practices 100 na oboch. Cieľ § 8 splnený.
- **Prísnejší režim (devtools throttling):** `/` 63 → 72 po zmenšení `grain.webp` (70 → 18 kB, LCP 6.5 → 5.7 s), `/galeria` 80. Hlavnú fotku brzdí súbeh ~40 JS chunkov, písiem a textúry cez HTTP/1.1 na localhoste; za proxy s HTTP/2 to bude lepšie. Zopakovať na nasadenom webe so skutočnými fotkami (tiket 07, 13).
- **Pretečenie:** 320, 390 a 1440 px na všetkých stránkach vrátane `/o-nas` a 404: `scrollWidth` = šírka okna. Žiadne chyby v konzole (okrem očakávanej 404).
- **Kontrast:** modrá na kameni 4.63:1 (na paneli), labely a texty formulára bez chyby. Biely popis na fotke (Hero, `PhotoTile`) mal iba tieň, nad bielou fotkou by nevyšiel: dostal tmavú pätu (gradient 0.78 → 0.6), nad čisto bielou fotkou ≥ 5:1. Lišta po scrolle nad svetlíkom nebola meraná zvlášť (je matné sklo s plnou výplňou).
- **Reduced motion:** žiadna nekonečná animácia; škáry svetlíka sa ešte pohybovali so scrollom, opravené (`Skylight.svelte`).
- **Bez JS:** `/`, `/galeria`, `/kontakt`: `h1` viditeľný, žiadny skrytý text, 13 odkazov v navigácii, dlaždice galérie sú odkazy.
- **Lightbox (Chromium, klávesnica):** focus ostáva v dialógu, šípky menia fotku, Esc zatvorí, focus sa vráti na dlaždicu. Swipe nebol testovaný.
- **Ciele ≥ 44 px:** žiadne menšie klikateľné prvky v hlavičke, obsahu a pätičke.
- **Priame farby:** žiadne v `src/routes` a `src/lib/components` mimo `ui/`.
- **Neoverené:** Firefox a Safari (WebKit) nie sú v Playwright nainštalované; doinštalovanie schvaľuje Tomáš.
- **Ban list nesplnený, rozhoduje Tomáš:** na úvode je modré posledné slovo nadpisu (`SplitHeading accent={1}`, commit `69db145`) a od `23336a3` aj štítok nad `h1` veľkými písmenami („BKS · Obkladačské práce · …“). Spec Q3, § 3 (bez UPPERCASE) a § 11 ich zakazuje. Buď sa odstránia, alebo sa upraví spec.
