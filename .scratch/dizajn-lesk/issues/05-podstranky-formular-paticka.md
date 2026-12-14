# 05: Podstránky, kontaktný formulár a pätička

**What to build:** O nás, Služby, Kontakt a pätička v jazyku Lesku: bez skla, nadpisy v Bodoni, riadky s hairline a záverečná výzva s vetou ku každej stránke. Špecifikácia: [§ 5.2](../spec.md#52-mapovanie-na-existujúce-komponenty) (`PageIntro`, `ContactForm`, `SiteFooter`), [§ 6](../spec.md#6-stránky), [§ 7](../spec.md#7-stavy).

**Blocked by:** 01, 03 (`ServiceList` a `SectionHeader`)

**Status:** done (2026-12-14, commit `d9fe0e8`)

**Súbory:**

- `src/lib/components/atoms/PageIntro.svelte`
- `src/lib/components/organism/ContactForm.svelte`
- `src/lib/components/organism/SiteFooter.svelte`
- `src/lib/components/organism/ContactDetails.svelte`
- `src/lib/components/atoms/field.ts`: iba vzhľad verejného formulára, administrácia sa nesmie zmeniť
- `src/routes/(web)/o-nas/`, `sluzby/`, `kontakt/`, `ochrana-osobnych-udajov/`
- texty v `src/lib/content/`

**Úlohy:**

- [ ] `PageIntro`: `h1` v Bodoni vľavo, úvodný text, bez `Eyebrow` a bez prázdneho miesta pod úvodom.
- [ ] Služby: `ServiceList` a doplnkové služby ako riadky s hairline.
- [ ] O nás:
  - text v jednom stĺpci (max 65 znakov) a fotky z galérie ako ostré dlaždice,
  - fakty ako na úvode,
  - oprava pretečenia „160×320“ na 390 px.
- [ ] Kontakt: kontakty veľko (Manrope 600) a formulár na plnom pozadí. Na mobile najprv kontakt.
- [ ] `ContactForm`:
  - polia s okrajom `--grout`, rohy 2 px, modrý focus,
  - labely s kontrastom ≥ 4.5:1,
  - odoslanie cez `Button tile`,
  - stavy (odosiela sa, chyba poľa, chyba servera, odoslané) bez skla.
- [ ] `SiteFooter`: plná plocha s hairline navrchu, veľký blok „Ozvite sa“ (L-Q2), pôsobnosť, siete, ochrana osobných údajov, rok. Bez skla.
- [ ] Záver každej stránky má vlastnú vetu (napr. galéria „Páči sa vám niektorá? Spravíme podobnú.“). Je to jeden komponent s textom z `content/`, markup sa nekopíruje.

**Kontroly:**

- `bun run check`, `bun run lint`, `bun run test`.
- Screenshoty všetkých podstránok na 320, 390 a 1440 px, `scrollWidth` sa rovná šírke okna.
- Formulár: chyba poľa, focus na prvé chybné pole, údaje ostanú.
- Formuláre administrácie: screenshot bez zmeny.

## Comments
