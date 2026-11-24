# 16: Dizajn: plynulá typografia a jemný pohyb

**What to build:** Web pôsobí ploché a staticky. Dostane jemný pohyb v štýle Apple (minimalisticky, nič krikľavé) a plynulú (fluid) typografiu a rozostupy cez `clamp()` namiesto skokov na `md`. Iba CSS a vstavané nástroje Svelte, žiadne ťažké knižnice. Návrh 8 zmien schválil Tomáš 2026-11-24, tento tiket rieši prvé tri (najväčší efekt, ostatné na nich stoja).

**Blocked by:** 15

**Status:** resolved (2026-11-24; body 4–8 čakajú na ďalší tiket)

- [x] **Fluid tokeny** v `layout.css` (rozsah 320–1440 px, `clamp()` vždy s `rem` zložkou kvôli zoomu): `text-display` 36→96 px, `text-statement` 36→64 px, `text-heading` 30→40 px, nové `text-lead` 18→20 px a `text-phone` 36→56 px. Rozostupy `section`, `section-lg`, `intro`, `stack` ako `--spacing-*`. Okraj `page-container` 16→64 px plynulo.
- [x] Nadpisy majú `text-wrap: balance`, úvodné vety `pretty`. Ručné skoky (`text-lg md:text-xl`, `text-[36px] md:text-[56px]`, `mt-16 md:mt-24`, …) na stránkach, v `PageIntro` a `SiteFooter` sú nahradené tokenmi.
- [x] **Tokeny pohybu** (`--ease-spring`, `--ease-out-expo`, animácie `rise`, `rise-fade`, `fade`) v `@theme`.
- [x] **Vstup heroa** čisto v CSS: `h1` sa vysunie (iba posun, bez priehľadnosti kvôli LCP), úvodná veta sa objaví s oneskorením, fotky 1–2 koláže iba posun, fotky 3–4 posun + objavenie, CTA sa objaví. Všetko iba pod `motion-safe:`.
- [x] **Objavenie pri scrolle:** attachment `reveal` v `src/lib/attachments/reveal.ts` (Svelte 5 `{@attach}`, IntersectionObserver). Prvok skryje až na klientovi a iba ak je pod okrajom obrazovky, takže SSR a bez JS je všetko viditeľné a nič nebliká. Pri `prefers-reduced-motion: reduce` nerobí nič. Použitý na nadpisy sekcií, riadky `ServiceList`, položky `WorkGrid` a `FactList` (postupne, s oneskorením).
- [x] Nepoužívaný balík `motion` je odobratý z `package.json`. Dizajnová špecifikácia § 4.5 je aktualizovaná.
- [x] Žiadne horizontálne pretekanie od 320 px, `bun run check`, `bun run lint` a `bun run test` prejdú. Overené v prehliadači pri 390 a 1440 px aj s reduced motion.

## Ďalšie kroky (mimo tohto tiketu, zo schváleného návrhu)

4. Hierarchia: atóm `Eyebrow`, jednotné `h2` (`text-heading`), popisky na Kontakte, čiara pred `FactList`.
5. Parallax koláže cez `animation-timeline: view()` s `@supports`. → [tiket 18](18-dizajn-hlbka-hero.md)
6. Farby a hĺbka: väčšie rozostupy odtieňov pozadia, `--hairline` (→ [tiket 17](17-dizajn-glass-panel.md)), pás `bg-surface`, jemná žiara značky za heroom (→ [tiket 18](18-dizajn-hlbka-hero.md)).
7. Mikrointerakcie: pomalší zoom fotky (450 ms, aj pri fokuse), hover na `WorkCard` a riadkoch služieb, `active:scale` na `Pill`, animované podčiarknutie odkazov, fokus polí formulára. → hotové 2026-11-24
8. Prechody: view transitions medzi stránkami (`onNavigate`), `transition:fly` mobilného menu, `animate:flip` pri prepnutí mriežky. → hotové 2026-11-24 (menu cez `slide`, mriežka cez ručný FLIP, viď Comments)

## Comments

**2026-11-24: Hotové.**

- Overené v headless Chromiu (320, 390 a 1440 px, všetkých 5 stránok): pretečenie 0 px, display `h1` 36 / 40 / 96 px, okraj 16 / 19 / 64 px.
- Pri `prefers-reduced-motion: reduce` nebeží žiadna animácia a nič nie je skryté. Bez JS je skrytých prvkov 0.
- Po doscrollovaní sa prvky objavia. Prvky, cez ktoré návštevník preskočí (napr. klávesom End), ostanú skryté, kým sa k nim nevráti. Je to zámer, nie sú vo výreze.
- Balík `motion` je odobratý, attachment `reveal` je bez závislostí.

**2026-11-24: Kroky 7 a 8 hotové.**

- **Mikrointerakcie:**
  - `PhotoTile`: zoom 450 ms s `--ease-out-expo`, aj pri fokuse klávesnicou.
  - `WorkCard`: pri hoveri sa názov zafarbí na `text-primary`.
  - `ServiceList`: názov služby sa pri hoveri zafarbí a posunie o 4 px.
  - `Pill`: `active:scale-[0.97]`.
  - Nová utilita `link-underline` (podčiarknutie narastá zľava) na odkazoch v pätičke a na Kontakte.
  - Polia formulára majú pri fokuse plynulý rámik a prstenec v `--ring`.
- **Prechody:**
  - Crossfade stránok cez `onNavigate` a View Transitions API. Hlavička má vlastný `view-transition-name`, takže sa nehýbe.
  - Mobilné menu sa rozbaľuje cez `transition:slide`, pretože je to rozbaľovanie v lište, nie let.
  - Prepnutie mriežky 1 ⇄ 2 stĺpce rieši ručný FLIP vo `WorkGrid` (Web Animations API, iba `transform`). `animate:flip` sa spúšťa iba pri zmene poradia položiek, nie pri zmene CSS mriežky.
- Pri `prefers-reduced-motion: reduce` je všetko okamžité (`prefersReducedMotion` zo `svelte/motion`, CSS pod `motion-safe` / `@media`).
- `bun run check` a `bun run test` prejdú. Overenie v prehliadači ešte chýba.
