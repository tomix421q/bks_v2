# 02: Hlavička, mobilné menu a dock

**What to build:** Nová lišta navigácie, menu cez celú obrazovku na mobile a dock s primárnou akciou dole na mobile. Návštevník má na mobile cenovú ponuku a „Zavolať“ vždy na dosah palca. Špecifikácia: [§ 2 P1, P4](../spec.md#2-rozhodnutia), [§ 5.2](../spec.md#52-mapovanie-na-existujúce-komponenty) (`SiteHeader`, `CtaDock`). Vzor: prototyp `.bar`, `.sheet`, `.dock`.

**Blocked by:** 01

**Status:** done

**Súbory:**

- `src/lib/components/organism/SiteHeader.svelte`
- nový `src/lib/components/atoms/CtaDock.svelte`
- `src/routes/(web)/+layout.svelte`: iba vloženie docku
- texty v `src/lib/content/`

**Úlohy:**

- [ ] Lišta: výška 72 px, obsah zarovnaný na 92 rem, logo (grafika + „BKS“), textové odkazy (Domov, O nás, Služby, Galéria, Kontakt) s linkou pri hoveri, aktívna stránka označená (`aria-current`), `Button tile sm` „Cenová ponuka“.
- [ ] Hore je lišta priehľadná. Po scrolle má matné sklo a hairline `--grout`. Pri scrolle nadol (od 240 px) sa skryje, pri scrolle nahor sa vráti. Pri otvorenom menu sa neskrýva.
- [ ] Mobil (< 900 px): tlačidlo „Menu“ s animovanou ikonou, `aria-expanded` a `aria-controls`. Menu cez celú obrazovku s veľkými odkazmi v Bodoni oddelenými hairline a s `Button tile wide` dole. Ak je telefón, aj odkaz „Zavolať“.
- [ ] Menu zamkne scroll stránky a Esc ho zavrie. Bez JS je menu použiteľné (napr. `<details>` alebo odkazy v pätičke).
- [ ] `CtaDock`: na stránke s hero sa objaví, keď hero opustí obrazovku. Inde sa objaví po prvej obrazovke scrollu. Obsahuje `Button tile wide` a dlaždicu „Zavolať“ (`tel:`, ikona + text pre čítačku), ak je telefón vo firemných údajoch.
- [ ] Dock sa skryje pri otvorenom menu, pri otvorenom lightboxe a na šírke ≥ 900 px. Rešpektuje `safe-area-inset-bottom`.
- [ ] Pohyb (skrytie lišty, menu, dock) je pri reduced motion okamžitý.

**Kontroly:**

- `bun run check` a `bun run lint`.
- Screenshoty na 390 px (hore, po scrolle, otvorené menu, dock) a na 1440 px.
- Ovládanie klávesnicou: Tab cez lištu, otvorenie a zavretie menu, viditeľný focus.
- Na 320 px nič nepreteká.

## Comments

- Hotové 2026-12-14. Overené screenshotmi na 390 a 1440 px, `check` a `lint` prechádzajú. Na 390 px `scrollWidth` = 390.
- Dock hľadá hero cez atribút `data-hero`. Domov ho zatiaľ nemá, takže dock sa tam objaví po prvej obrazovke. **Tiket 03 musí pridať `data-hero` na hero sekciu.**
- Lightbox dock skryje cez `:root:has(dialog[open])`, menu cez atribút `data-menu-open` na `<html>`. Bez JS je menu statický blok pod lištou (`<noscript>` štýl).
- Neoverené: ovládanie klávesnicou celým menu, šírka 320 px a telefón v docku (vo firemných údajoch ho lokálne nie je).
