# 08: Administrácia v jazyku Lesku

**What to build:** Administrácia (`/admin`) vyzerá ako zvyšok webu: chladný kameň, ploché dlaždice so škárou a hairline, tlačidlá ako dlaždice, žiadne sklo a žiadne zafírové prechody. Rozhodnutie Tomáša 2026-12-14, špecifikácia [§ 7a](../spec.md#7a-administrácia-lesk). Po tomto tikete má web aj administrácia jednu sadu tokenov v `:root`.

**Blocked by:** 05 (zdieľané `field.ts` a `Button` sa po ňom už nemenia)

**Status:** in-progress (2026-12-14: hotová väčšina vzhľadu, zostáva kontrast a upratanie `glass` variantov)

**Súbory:**

- `src/lib/style/layout.css`: tokeny Lesku z `:root:has([data-theme='lesk'])` prejdú do `:root`, hodnoty Mramoru sa zmažú.
- `src/lib/components/atoms/`: `Button` (varianty `primary`, `glass`), `IconButton`, `Popover`, `FormField`, `SaveButton`, `FilePicker`, `field.ts` (iba ak ho tiket 05 nepokryl).
- `src/lib/components/organism/`: `Admin*.svelte` (`AdminCorner`, `AdminFields`, `AdminImageForm`, `AdminList`, `AdminLoginForm`, `AdminPhotoCard`, `AdminSection`, `AdminPanel`).
- `src/routes/admin/`.
- texty v `src/lib/content/admin.ts` sa nemenia.

**Úlohy:**

- [ ] Pred začiatkom: screenshoty administrácie (prihlásenie, rozcestník, Galéria, Texty, Firma, Vzhľad, Záloha) na 390 a 1440 px ako stav „pred“.
- [x] Tokeny: jedna sada v `:root`, bez `:has([data-theme='lesk'])`. Overiť, že verejný web ostal rovnaký.
- [x] `AdminPanel`, `AdminSection`, `AdminList`, `AdminPhotoCard`: ploché plochy `--surface` / `--background` s hairline `--grout`, rohy 2 px, bez `glass`.
- [x] Tlačidlá administrácie: `Button` `solid` (jedna zasklená dlaždica bez šípky) pre uloženie, `tile` (hlavné uloženie) a `line` (sekundárne), kompaktná veľkosť pre dialógy a karty. Mazanie ostáva červené (`--destructive`). `IconButton` hranatý (rohy 2 px) a bez skla.
- [x] Polia a dialógy (`Popover`, `FormField`, `FilePicker`, `SaveButton`): rovnaký štýl ako verejný formulár, modrý focus, kontrast ≥ 4.5:1, ciele ≥ 44 px.
- [x] Nadpis stránky administrácie v Bodoni Moda (`h1`), všetko pod ním Manrope. Prihlasovací dialóg a `AdminCorner` bez skla.
- [ ] `glass` a `Button` varianty `primary` / `glass` ostanú iba tam, kde ich používa verejný web (hlavička a lightbox). Ak ich nikto nepoužíva, navrhnúť na zmazanie (zmaže sa až po súhlase Tomáša).
- [x] Kontrast textu a stavov (uložené, chyba, zámok, pripnuté) nameraný v prehliadači.

**Kontroly:**

- `bun run check`, `bun run lint`, `bun run test`.
- Screenshoty „po“ na 390 a 1440 px, `scrollWidth` sa rovná šírke okna, žiadne pretečenie dialógov.
- Funkčnosť sa nemení: uloženie textu, nahratie fotky, pripnutie, zmazanie, prihlásenie.

## Comments

**2026-12-14 (agent): kontrast.** Zmeraný v prehliadači na všetkých 8 stránkach administrácie (každý textový prvok proti skutočnému pozadiu). Všetko ≥ 4.5:1 okrem dvoch tokenov: chybový text `--destructive` mal na paneli 4.06:1 a text „uložené“ `--success` 3.9:1. Opravené v `layout.css` (`--destructive` `oklch(0.52 0.2 27)` → 4.6:1, `--success` `oklch(0.46 0.13 150)` → 5.0:1). Tlačidlo `solid` s bielym textom: 5.1 až 6.0:1, červené `danger` 5.25:1, `--muted-foreground` na paneli 5.85:1, modrá na paneli 4.63:1. Ikona zámku `--success` na kameni je ikona (stačí 3:1).

**2026-12-14:** tiket vznikol z rozhodnutia Tomáša zjednotiť vzhľad. Tikety 01, 05 a 06 majú v texte starý scope „administrácia sa nezmení“. Platí tento tiket a § 7a.
