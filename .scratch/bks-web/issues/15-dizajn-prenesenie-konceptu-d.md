# 15: Dizajn: prenesenie konceptu D do webu

**What to build:** Verejný web dostane vzhľad schváleného konceptu D ([dizajnová špecifikácia § 0](../../dizajn-smer/spec.md)) ešte pred tiketmi s logikou. Tokeny, písmo, navigácia, pätička a rozloženie stránok Domov, O nás, Služby, Galéria a Kontakt sa prenesú zo statickej predlohy `/koncept/d` do reálnych stránok ako znovupoužiteľné komponenty. Obsah zatiaľ ostáva statický zo `src/lib/content/`; tiket 02 ho neskôr napojí na DB bez zmeny vzhľadu. Dizajn ide pred logikou (rozhodnutie Tomáša 2026-11-24).

**Blocked by:** 01

**Status:** done

- [x] Tokeny z § 0 sú v `:root` v `layout.css`. Blok `.dark`, scoped triedy `.koncept`/`.koncept-d` a nepoužívané tokeny (`chart-*`, `sidebar-*`) sú odstránené.
- [x] Písmo je Manrope, Roboto je odstránené z importov aj z `package.json`.
- [x] `SiteHeader` (organism) nahrádza `NavBar.svelte`: plávajúca lišta, jedna posúvajúca sa pill (aktívna aj hover/fokus), mobilné menu ☰ s „Zavolať“. Bez JS má aktívna položka statické pozadie. Pri `prefers-reduced-motion` sa pill neposúva.
- [x] `SiteFooter` (organism) s blokom „Ozvite sa“ podľa § 0.
- [x] Atómy/molekuly podľa predlohy: `Pill` (tlačidlo), `PageIntro` (display `h1` + veta), `PhotoTile`, `WorkCard`, `ServiceList`, `FactList`, `PhotoCollage`. Žiadny duplicitný markup.
- [x] `WorkGrid`: mriežka fotiek 3 stĺpce na desktope. Na mobile prepínač 1 ⇄ 2 stĺpce (predvolene 1 s popisom, pri 2 bez popisu), ovládateľný klávesnicou, s `aria-pressed`. Bez JS 1 stĺpec.
- [x] Stránky `/`, `/o-nas`, `/sluzby`, `/galeria`, `/kontakt` majú rozloženie z predlohy. Formulár na Kontakte je zatiaľ len vzhľad (odosielanie rieši tiket 10).
- [x] Odstránené: fotka na pozadí v layoute, `atoms/Carousel.svelte`, `ui/carousel`, `.cardNormalize*`, `utils/textsPaterns.ts`, `static/home/desktopWall*`. Fotky pre predvolený obsah sú zo `static/koncept/`.
- [x] Statická predloha `src/routes/koncept/` a `src/lib/content/koncept.ts` sú zmazané (texty presunuté do `src/lib/content/`).
- [x] Žiadna natvrdo zapísaná farba mimo `components/ui/`. Kontrast textu ≥ 4.5:1, klikateľné plochy ≥ 44 px, žiadne horizontálne pretekanie od 320 px.
- [x] Screenshoty 390 a 1440 px každej stránky porovnané s predlohou `/koncept/d` (pred jej zmazaním), skóre zhody ≥ 8/10.
- [x] `bun run check` a `bun run lint` prejdú.

## Comments

**2026-11-24: Kontrast overený nástrojom (po prechode na svetlú tému).** Lighthouse 12 (axe, audit `color-contrast`) na produkčnom builde: prístupnosť 100/100 na `/`, `/kontakt` a `/galeria`, žiadne zlyhanie kontrastu.

**2026-11-24: Prenesené.**

- Komponenty: `atoms/` (`Pill`, `PageIntro`, `PhotoTile`, `WorkCard`, `ServiceList`, `FactList`) a `organism/` (`SiteHeader`, `SiteFooter`, `PhotoCollage`, `WorkGrid`, `ContactForm`). Texty sú v `src/lib/content/site.ts`.
- Opakované triedy sú ako `@utility` v `layout.css`: `page-container`, `text-display`, `text-statement`, `text-heading`, `focus-ring`.
- Zhoda s predlohou je 9/10 (screenshoty 390 a 1440 px všetkých 5 stránok). Jediná zámerná odchýlka: display `h1` je na úzkych mobiloch `min(48px, 12vw)`, lebo „najnáročnejších.“ pri 48 px pretekalo na 320 px. Tlačidlá `Pill` sa nelámu na dva riadky.
- Overené v prehliadači:
  - prepínač 1 ⇄ 2 (Enter, `aria-pressed`, 44×44 px)
  - posun pill pri hoveri aj fokuse, pri reduced motion `transition-property: none`
  - menu ☰ sa zatvára cez Esc
  - bez JS: statické pozadie aktívnej položky, bez prepínača, jeden `h1`
  - pretečenie 0 px pri 320, 360, 390 a 430 px
- Odobraté balíky: `@fontsource-variable/roboto`, `@fontsource-variable/instrument-sans`, `embla-carousel-*`. Zmazaná je aj `utils/index.ts` (akcia `viewport`, ktorá skrývala obsah do scrollu, § 2.2 P8).
- Otvorené:
  - Kontrast overiť nástrojom (tokeny majú hodnoty z § 4.1, ktoré podľa výpočtu spĺňajú AA).
  - Bez JS sa na mobile nedá otvoriť menu ☰. Na podstránky sa vtedy dá dostať len z odkazov v obsahu.
  - `static/home/mobileWall1.jpg` sa nepoužíva. Tiket ho nespomína, preto ostal.
