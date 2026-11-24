# 17: Dizajn: atóm GlassPanel a sklo na navigácii

**What to build:** Sklo je súčasťou dizajnového jazyka, ale iba na plávajúcich plochách nad obsahom ([dizajnová špecifikácia § 0 „Sklo“ a § 4.6 bod 2](../../dizajn-smer/spec.md)). Vznikne jeden atóm `GlassPanel`, jediné miesto s receptom skla, a použije sa na navigáciu a mobilné menu. Iba CSS a Tailwind, bez knižnice, JS a WebGL.

**Blocked by:** 16

**Status:** resolved (2026-11-24)

- [x] Tokeny v `layout.css`: `--hairline` (`oklch(1 0 0 / 10%)`), `--glass-edge` (svetlý gradient hornej hrany, biela 12 % → 0 %) a `--glass-highlight` (`inset 0 1px 0 oklch(1 0 0 / 8%)`).
- [x] Atóm `src/lib/components/atoms/GlassPanel.svelte`:
  - `$props()`: `as` (element, predvolene `div`), `class`, `children` snippet a rest props.
  - Recept: `bg-background/70` až `/85` (nikdy pod 70 %), `backdrop-blur-md`, `backdrop-saturate-150`, okraj 1 px `--hairline`, svetelná hrana, bez tieňa.
  - Pri `@supports not (backdrop-filter: blur(1px))` je plocha nepriehľadná `bg-background`.
- [x] `SiteHeader` (lišta aj rozbalené mobilné menu) používa `GlassPanel`. Triedy skla nie sú skopírované nikde inde.
- [x] Text na skle má kontrast ≥ 4.5:1 aj nad najsvetlejšou fotkou galérie (overené nástrojom pri scrolle navigácie nad kolážou).
- [x] `bun run check`, `bun run lint` a `bun run test` prejdú. Overené v prehliadači pri 390 a 1440 px.

## Comments

**2026-11-24: Hotové.**

- Atóm `GlassPanel` (`as`, `class`, `children`, rest props vrátane `href`) je jediné miesto s receptom skla. Používa ho `SiteHeader` (lišta aj mobilné menu, ktoré je v tej istej lište) a hero z tiketu 18.
- Priehľadnosť je predvolene **85 %**. Kontrast nad bielou fotkou (najhorší prípad): `text-foreground` 9.3:1, `text-muted-foreground` (neaktívne odkazy) 4.84:1. Pri 80 % by mal muted text iba 4.06:1. Svetelná hrana (`--glass-edge`) preto zmizne už v hornom 1 rem, aby nezasahovala do textu.
- Bez `backdrop-filter` je plocha nepriehľadná (`supports-[not(...)]:bg-background`).
- Overené pri 390, 768 a 1440 px. `check`, `lint` a `test` prechádzajú.
