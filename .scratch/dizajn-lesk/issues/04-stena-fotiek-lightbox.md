# 04: Stena fotiek a lightbox s prechodom fotky

**What to build:** Galéria a ukážka práce na úvode sú stena ostrých fotiek so škárou. Dlaždice sa pri scrolle „pokladú“ z rohu. Klik na fotku ju plynule prenesie do lightboxu a pri zatvorení späť na jej miesto. Špecifikácia: [§ 4.3](../spec.md#43-stena-fotiek), [§ 4.4](../spec.md#44-lightbox). Vzor: prototyp `.wall`, `.viewer` a funkcie `show`, `hide`, `transition`.

**Blocked by:** 01

**Status:** done (2026-12-14, commit `369f02c`; lightbox overený v tikete 06)

**Súbory:**

- `src/lib/components/organism/WorkGrid.svelte`
- `src/lib/components/atoms/PhotoTile.svelte`
- `src/lib/components/atoms/WorkCard.svelte`
- `src/lib/components/organism/Lightbox.svelte`
- `src/routes/(web)/galeria/+page.svelte`
- texty v `src/lib/content/`

**Úlohy:**

- [ ] Mriežka:
  - 6 px škára, rohy 2 px, dlaždice 3:4, bez rámika, tieňa a `tilt`.
  - Mobil: 2 stĺpce, veľká dlaždica cez oba stĺpce v 4:3.
  - Desktop: 4 stĺpce, veľká dlaždica 2 × 2.
  - Veľké dlaždice podľa § 4.3: na úvode prvá, v galérii prvá a každá 10., striedavo vľavo a vpravo.
  - Kontaktná dlaždica (`WorkCard`) doplní posledný riadok, stena nemá diery. Overiť pre 1–12 fotiek.
- [ ] Odhalenie z rohu cez `animation-timeline: view()` v `@supports`, s posunom podľa stĺpca a usadením fotky zo `scale: 1.18`. V galérii iba prvé 2–3 obrazovky (riziko 1). Bez podpory a pri reduced motion je stena statická.
- [ ] Myš: `scale: 1.03`, lesk a popis zospodu. Dotyk: lesk pri prechode stredom obrazovky, popis stále viditeľný.
- [ ] Fotky: `srcset` + `sizes`, `loading="lazy"`, `decoding="async"`, rozmery z DB, plocha `--surface`, kým sa nenačítajú.
- [ ] Lightbox:
  - natívny `<dialog>` cez `showModal()`, Esc cez `cancel` s `preventDefault` a vlastným zatvorením, focus sa vráti na dlaždicu,
  - zdieľaný prechod cez View Transitions bez prelínania stránky,
  - fotka má veľkosť podľa svojho pomeru strán z DB,
  - pozadie kameň 96 %,
  - dole počítadlo, názov · miesto a okrúhle tlačidlá 44 px.
- [ ] Gestá: swipe listuje a swipe nadol zatvára. Šípky na klávesnici listujú a susedné fotky sa prednačítajú.
- [ ] Bez JS je dlaždica odkaz na najväčší variant fotky (ako doteraz, tiket 09). Bez View Transitions a pri reduced motion sa lightbox otvorí bez animácie.

**Kontroly:**

- `bun run check`, `bun run lint`, `bun run test`.
- Screenshoty `/galeria` a úvodnej steny na 390 a 1440 px, s 1, 5, 8 a 23 fotkami bez dier.
- Lightbox: klávesnica, Esc, návrat focusu, listovanie a zatvorenie na inej fotke, než sa otvorila.
- Throttling CPU 4× v DevTools: scroll galérie bez viditeľného trhania.

## Comments
