# 01: Základ Lesku: tokeny, písmo, svetlík a tlačidlá

**What to build:** Verejný web dostane tokeny Lesku, písmo nadpisov Bodoni Moda, svetlík namiesto mramoru a nové tlačidlá. Administrácia sa vizuálne nezmení. Po tomto tikete má každá verejná stránka kameň so svetlíkom a nadpisy v Bodoni. Komponenty sa prekresľujú až v ďalších tiketoch. Špecifikácia: [§ 3](../spec.md#3-tokeny), [§ 4.1](../spec.md#41-svetlík-pozadie), [§ 5.1](../spec.md#51-tlačidlá).

**Blocked by:** —

**Status:** done

**Súbory:**

- `src/lib/style/layout.css`
- `src/routes/(web)/+layout.svelte`
- `src/lib/components/atoms/Button.svelte`
- nový `src/lib/components/atoms/Skylight.svelte`
- `package.json` a `bun.lock`: iba odobratie Archivo, po schválení Tomášom

**Úlohy:**

- [ ] Tokeny z § 3.1 pod selektorom koreňa verejného webu (napr. `[data-theme='lesk']` na wrapperi v `(web)/+layout.svelte`). `:root` a administrácia ostávajú bez zmeny.
- [ ] Font token `--font-display` (Bodoni Moda Variable, `opsz` 28 / 40 od 900 px, váha 500, line-height 1.05, tracking 0, `text-wrap: balance`) a utilita pre nadpisy. Import `@fontsource-variable/bodoni-moda/opsz.css` iba vo verejnom webe.
- [ ] Preload rezu pre `h1` a iba latin + latin-ext.
- [ ] `Skylight`: šikmý svetlík presne podľa § 4.1 (`transform: skewX`, nie vlastnosť `skew`). Mäkký tieň priečky, škáry miznú cez `scroll(root)` 0–80vh, 70 s drift, pauza pri skrytej karte. Pri reduced motion stojí.
- [ ] `MarbleBackdrop` sa z `(web)/+layout.svelte` odstráni a nahradí ho `Skylight`. Súbor sa zatiaľ nemaže (tiket 06).
- [ ] `Grain`: screenshot na kameni. Ak pôsobí ako špina, z verejného webu sa odstráni (L-Q1).
- [ ] `Button`: varianty `tile` (veľkosti `sm`, predvolená, `wide`) a `line` podľa § 5.1. Funguje ako `<a>` aj `<button>`, šípka je `aria-hidden`. Existujúce varianty a ich vzhľad v administrácii ostávajú.
- [ ] Odobrať `@fontsource-variable/archivo`, **iba ak to Tomáš schválil** (zmena lockfile). Inak úlohu preskočiť a napísať to do Comments.

**Kontroly:**

- `bun run check` a `bun run lint` bez chýb.
- Screenshot `/` na 390 a 1440 px: kameň, svetlík a Bodoni v nadpisoch.
- Screenshot `/admin` pred a po zmene: bez rozdielu.
- Emulácia `prefers-reduced-motion: reduce`: svetlík stojí.

## Comments

2026-12-14: hotové. Archivo odobrané so súhlasom Tomáša. `Grain` ostáva (na kameni nevidno špinu, L-Q1). Dočasné pravidlo v `layout.css`, ktoré dáva starým nadpisom (`text-display`, `text-statement`, `text-heading`) Bodoni, sa odstráni v tikete 06. Varianty `tile` a `line` ešte nič nepoužíva, vizuálne sa overia v tikete 02.
