# 15: Dizajn: prenesenie konceptu D do webu

**What to build:** Verejný web dostane vzhľad schváleného konceptu D ([dizajnová špecifikácia § 0](../../dizajn-smer/spec.md)) ešte pred tiketmi s logikou. Tokeny, písmo, navigácia, pätička a rozloženie stránok Domov, O nás, Služby, Galéria a Kontakt sa prenesú zo statickej predlohy `/koncept/d` do reálnych stránok ako znovupoužiteľné komponenty. Obsah zatiaľ ostáva statický zo `src/lib/content/`; tiket 02 ho neskôr napojí na DB bez zmeny vzhľadu. Dizajn ide pred logikou (rozhodnutie Tomáša 2026-11-24).

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Tokeny z § 0 sú v `:root` v `layout.css`. Blok `.dark`, scoped triedy `.koncept`/`.koncept-d` a nepoužívané tokeny (`chart-*`, `sidebar-*`) sú odstránené.
- [ ] Písmo je Manrope, Roboto je odstránené z importov aj z `package.json`.
- [ ] `SiteHeader` (organism) nahrádza `NavBar.svelte`: plávajúca lišta, jedna posúvajúca sa pill (aktívna aj hover/fokus), mobilné menu ☰ s „Zavolať“. Bez JS má aktívna položka statické pozadie. Pri `prefers-reduced-motion` sa pill neposúva.
- [ ] `SiteFooter` (organism) s blokom „Ozvite sa“ podľa § 0.
- [ ] Atómy/molekuly podľa predlohy: `Pill` (tlačidlo), `PageIntro` (display `h1` + veta), `PhotoTile`, `WorkCard`, `ServiceList`, `FactList`, `PhotoCollage`. Žiadny duplicitný markup.
- [ ] `WorkGrid`: mriežka fotiek 3 stĺpce na desktope. Na mobile prepínač 1 ⇄ 2 stĺpce (predvolene 1 s popisom, pri 2 bez popisu), ovládateľný klávesnicou, s `aria-pressed`. Bez JS 1 stĺpec.
- [ ] Stránky `/`, `/o-nas`, `/sluzby`, `/galeria`, `/kontakt` majú rozloženie z predlohy. Formulár na Kontakte je zatiaľ len vzhľad (odosielanie rieši tiket 10).
- [ ] Odstránené: fotka na pozadí v layoute, `atoms/Carousel.svelte`, `ui/carousel`, `.cardNormalize*`, `utils/textsPaterns.ts`, `static/home/desktopWall*`. Fotky pre predvolený obsah sú zo `static/koncept/`.
- [ ] Statická predloha `src/routes/koncept/` a `src/lib/content/koncept.ts` sú zmazané (texty presunuté do `src/lib/content/`).
- [ ] Žiadna natvrdo zapísaná farba mimo `components/ui/`. Kontrast textu ≥ 4.5:1, klikateľné plochy ≥ 44 px, žiadne horizontálne pretekanie od 320 px.
- [ ] Screenshoty 390 a 1440 px každej stránky porovnané s predlohou `/koncept/d` (pred jej zmazaním), skóre zhody ≥ 8/10.
- [ ] `bun run check` a `bun run lint` prejdú.

## Comments
