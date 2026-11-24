# 17: Dizajn: atóm GlassPanel a sklo na navigácii

**What to build:** Sklo je súčasťou dizajnového jazyka, ale iba na plávajúcich plochách nad obsahom ([dizajnová špecifikácia § 0 „Sklo“ a § 4.6 bod 2](../../dizajn-smer/spec.md)). Vznikne jeden atóm `GlassPanel`, jediné miesto s receptom skla, a použije sa na navigáciu a mobilné menu. Iba CSS a Tailwind, bez knižnice, JS a WebGL.

**Blocked by:** 16

**Status:** ready-for-agent

- [ ] Tokeny v `layout.css`: `--hairline` (`oklch(1 0 0 / 10%)`), `--glass-edge` (svetlý gradient hornej hrany, biela 12 % → 0 %) a `--glass-highlight` (`inset 0 1px 0 oklch(1 0 0 / 8%)`).
- [ ] Atóm `src/lib/components/atoms/GlassPanel.svelte`:
  - `$props()`: `as` (element, predvolene `div`), `class`, `children` snippet a rest props.
  - Recept: `bg-background/70` až `/85` (nikdy pod 70 %), `backdrop-blur-md`, `backdrop-saturate-150`, okraj 1 px `--hairline`, svetelná hrana, bez tieňa.
  - Pri `@supports not (backdrop-filter: blur(1px))` je plocha nepriehľadná `bg-background`.
- [ ] `SiteHeader` (lišta aj rozbalené mobilné menu) používa `GlassPanel`. Triedy skla nie sú skopírované nikde inde.
- [ ] Text na skle má kontrast ≥ 4.5:1 aj nad najsvetlejšou fotkou galérie (overené nástrojom pri scrolle navigácie nad kolážou).
- [ ] `bun run check`, `bun run lint` a `bun run test` prejdú. Overené v prehliadači pri 390 a 1440 px.

## Comments
