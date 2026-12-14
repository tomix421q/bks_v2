# 06: Upratanie Mramoru z webu a overenie kvality

**What to build:** Z verejného webu zmizne všetko, čo patrilo Mramoru, a Lesk sa overí proti rozpočtom a akceptačným kritériám. Na konci sa zmaže dočasný prototyp. Špecifikácia: [§ 5.2 „Z verejného webu odchádzajú“](../spec.md#52-mapovanie-na-existujúce-komponenty), [§ 8](../spec.md#8-technické-požiadavky-a-rozpočty), [§ 11](../spec.md#11-akceptačné-kritériá).

**Blocked by:** 02, 03, 04, 05

**Status:** ready-for-agent

**Súbory:** komponenty a atribúty, ktoré verejný web už nepoužíva; `src/routes/prototyp-lesk/`.

**Úlohy:**

- [ ] Zistiť, ktoré z týchto vecí administrácia ešte používa: `MarbleBackdrop`, `GlassCard`, `Eyebrow`, `SplitHeading`, `CountUp`, `PhotoCollage`, `magnetic`, `spotlight`, `tilt`, `--photo-mat`, `--photo-shadow`, `--glow-*`.
  - Nepoužívané navrhnúť na zmazanie a **zmazať až po súhlase Tomáša** (súbory, ktoré nevytvoril agent).
  - Používané ostanú iba pre administráciu.
- [ ] Zmazať dočasnú routu `src/routes/prototyp-lesk/`. Referencia ostáva v `.scratch/dizajn-lesk/prototyp.svelte.txt`.
- [ ] Lighthouse na mobile (produkčný build) pre `/` a `/galeria`: výkon ≥ 90, prístupnosť 100, CLS < 0.1. Výsledok zapísať do Comments. Ak cieľ nevychádza, zapísať príčinu a rozhodne Tomáš.
- [ ] Kontrast nameraný v prehliadači:
  - modrá na kameni,
  - text na dlaždici fotky nad najsvetlejšou fotkou,
  - text v lište po scrolle nad svetlíkom,
  - labely formulára.
- [ ] Prehliadače: Chromium, Safari (iOS alebo WebKit v Playwright) a Firefox bez `animation-timeline`. V každom úplný stav a bez chýb v konzole.
- [ ] Reduced motion (emulácia) a vypnutý JS na všetkých stránkach.
- [ ] Ban list: na verejnom webe nie je eyebrow, farebné posledné slovo, gradientová pill ani sklenená karta.
- [ ] Administrácia: screenshoty hlavných obrazoviek bez zmeny oproti stavu pred tiketom 01.

**Kontroly:** `bun run check`, `bun run lint`, `bun run test`; akceptačné kritériá § 11 odškrtnuté v špecifikácii.

## Comments
