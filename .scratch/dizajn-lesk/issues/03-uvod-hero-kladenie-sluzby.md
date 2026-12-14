# 03: Úvod: hero s kladením, fakty a služby

**What to build:** Úvodná stránka v Lesku: hero s jednou hlavnou fotkou a animáciou kladenia, riadok faktov, služby ako riadky s hairline a záverečná výzva. Koláž odchádza. Špecifikácia: [§ 4.2](../spec.md#42-kladenie-hlavná-fotka), [§ 6 Domov](../spec.md#6-stránky), [§ 5.2](../spec.md#52-mapovanie-na-existujúce-komponenty) (`ServiceList`, `SectionHeader`). Vzor: prototyp `.hero`, `.cells`, `.rows`.

**Blocked by:** 01

**Status:** ready-for-agent

**Súbory:**

- `src/routes/(web)/+page.svelte`
- nový `src/lib/components/organism/Hero.svelte`
- `src/lib/components/atoms/ServiceList.svelte`
- `src/lib/components/atoms/FactList.svelte`
- `src/lib/components/atoms/SectionHeader.svelte`
- texty v `src/lib/content/`

Stenu fotiek iba vloží ako komponent z tiketu 04, jej vnútro nemení.

**Úlohy:**

- [ ] `Hero`:
  - Obsah: `h1` = slogan z DB, úvodný text, `Button tile` „Nezáväzná cenová ponuka“ + `Button line` „Pozrieť prácu“ a hlavná fotka s popisom.
  - Mobil: fotka hore, 50svh, cez celú šírku.
  - Desktop: dva stĺpce `minmax(0, 1fr)`, text vertikálne v strede, fotka vysoká `min(100svh − 8.5rem, 62rem)`.
- [ ] Kladenie podľa § 4.2:
  - bunky 6 × 8 iba s `opacity`, škáry, lesk,
  - `h1` iba `translate`,
  - bez JS a pri reduced motion je fotka viditeľná hneď.
- [ ] Hlavná fotka cez `<picture>` s WebP `srcset` (800 / 1600 / 2000), `fetchpriority="high"`, bez lazy. Ak hlavná fotka chýba, hero je iba text (§ 7).
- [ ] Fakty: jeden riadok čísel s hairline, Manrope 600, `tabular-nums`, bez kariet a bez `CountUp`.
- [ ] `ServiceList`: riadky s hairline. Mobil: názov a parameter na jednom riadku, popis pod nimi. Desktop: 3 stĺpce `1.1fr 1.4fr 0.8fr`, parameter v modrej. Bez kariet a bez skla.
- [ ] `SectionHeader`: nadpis v Bodoni vľavo, voliteľná akcia `line` vpravo, bez `Eyebrow`.
- [ ] Záver: „Povedzte nám, čo plánujete“ + `Button tile`. Text je v `content/`.
- [ ] `PhotoCollage` sa z úvodu odstráni. Súbor sa zatiaľ nemaže (tiket 06).

**Kontroly:**

- `bun run check`, `bun run lint`, `bun run test`.
- Screenshoty `/` na 390 a 1440 px a na 2560 px (obsah drží 92 rem).
- Reduced motion a vypnutý JS: celý obsah viditeľný hneď.
- CLS pri načítaní hero 0.

## Comments
