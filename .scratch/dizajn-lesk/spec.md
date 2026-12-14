# Dizajnový smer webu BKS: Lesk · Špecifikácia

> Stav: **schválený smer Lesk** · 2026-12-14. Jediný dizajnový dokument projektu. Pre **verejný web** nahrádza smer Mramor a [tiket 20](../bks-web/issues/20-dizajn-mramor-dokoncenie.md). Administrácia preberá Lesk podľa [§ 7a](#7a-administrácia-lesk) (rozhodnutie Tomáša 2026-12-14, jednotný vzhľad).
> Zjemňuje [hlavnú špecifikáciu](../bks-web/spec.md) v časti dizajn, obsah a funkcie nemení.
> Pojmy podľa [`GLOSSARY.md`](../../GLOSSARY.md).
> **Referencia:** schválený prototyp je v [`prototyp.svelte.txt`](prototyp.svelte.txt) (kópia dočasnej routy `/prototyp-lesk`, ktorá sa necommituje). Hodnoty v tejto špecifikácii sú z neho. Pri rozpore platí táto špecifikácia.

## 1. Prečo nový smer

Review Mramoru (7 nezávislých hodnotiacich agentov, 2 kolá, 2026-12) dalo 5–6/10, originalitu 4–4.5/10. Web pôsobil ako rozpoznateľný „AI web“:

- sklo všade,
- štítky nad nadpismi (eyebrow),
- farebné posledné slovo nadpisu,
- gradientové pill tlačidlá,
- všade ten istý CTA blok.

Pohyb bol disciplinovaný, ale bez „wow“ miesta: chýbal prechod fotky do lightboxu a mramor bol statický.

Tomáš chce progresívny dizajn s wow efektom na vysokej úrovni. **Technická kvalita má prednosť pred efektom** a o kompromisoch rozhoduje on.

**Lesk v jednej vete:** svetlá stena z kameňa v dennom svetle. Výrazné serifové nadpisy, ostré fotky bez rámikov, škára ako motív a svetlo, ktoré pomaly prechádza po stene.

## 2. Rozhodnutia

| #   | Oblasť            | Rozhodnutie                                                                                                                                                                                                                                     |
| --- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q1  | Písmo nadpisov    | **Bodoni Moda** (variabilná, optický rez). Porovnané v prototype s Brygada 1918 a Libre Bodoni. Laditeľné tak, aby „nebolelo oči“, viď § 3.2. Telo ostáva **Manrope**.                                                                          |
| Q2  | Sklo              | Na verejnom webe **iba** v hlavičke po scrolle a v lightboxe. Karty, formulár ani pätička nie sú sklenené. **Rovnako administrácia**: Lesk je jednotný vzhľad webu aj administrácie (§ 7a).                                                     |
| Q3  | Farba             | Jediný akcent je **modrá BKS z loga**. Farebné posledné slovo má iba `h1` stránok (výnimka, § 3.2), sekcie nie. Bronz z prvého návrhu je zrušený: odkláňal sa od značky.                                                                        |
| Q4  | Fotky             | Bez rámikov (passepartout) a bez tieňov, rohy 0–2 px.                                                                                                                                                                                           |
| Q5  | Podklad           | Plochý chladný kameň (perla) a nad ním vrstva svetla, **šikmý svetlík** (§ 4.1). Mramor so žilkami a farebné škvrny (`MarbleBackdrop`, `--glow-*`) z verejného webu odchádzajú.                                                                 |
| Q6  | Postup            | Najprv prototyp na dočasnej route, necommitnutý. Hotové 2026-12-14.                                                                                                                                                                             |
| Q7  | Dokumenty         | Nový priečinok `.scratch/dizajn-lesk/`. Tiket 20 je `wontfix`. Stará špecifikácia `.scratch/dizajn-smer/` je zmazaná (2026-12-14), pravidlá pre administráciu sú v § 7a a zvyšok v histórii gitu.                                               |
| Q8  | Rozpočty          | Ciele, nie odporúčania: § 8.                                                                                                                                                                                                                    |
| Q9  | Porovnanie písiem | Iba v prototype. Vo webe je jedno písmo nadpisov.                                                                                                                                                                                               |
| Q10 | Balíčky písiem    | `@fontsource-variable/bodoni-moda` ostáva. `@fontsource-variable/archivo` sa nepoužíva a pred implementáciou sa odstráni (zmena lockfile, schvaľuje Tomáš).                                                                                     |
| Q11 | Tón               | Chladný kameň (hue 240) namiesto teplej béžovej. Béžová so serifom je klišé „editoriálneho AI webu“.                                                                                                                                            |
| Q12 | Druhý podpis      | **Škára** sa vracia ako motív: stena fotiek so 6 px škárou, deliace čiary, spoj v tlačidle, „kladenie“ v hero a škáry vo svetlíku.                                                                                                              |
| Q13 | Hero              | **Jedna dominantná fotka** (hlavná fotka z Vzhľadu) namiesto koláže. Na mobile je fotka hore, na desktope vpravo vedľa nadpisu.                                                                                                                 |
| Q14 | Wow momenty       | Štyri a nie viac: kladenie v hero, svetlík, odhaľovanie steny fotiek, prechod fotky do lightboxu (§ 4).                                                                                                                                         |
| Q15 | Fotky             | Reálne fotky kúpeľní. Fotky v galérii treba vyčistiť: vodoznak „Shot on Mi 9 SE“, rebrík, vysávač. Toto je obsah pre majiteľa, nie kód.                                                                                                         |
| P1  | Navigácia         | Lišta cez celú šírku obsahu, nie plávajúca kapsula. Hore priehľadná, po scrolle matné sklo a hairline. Pri scrolle nadol sa skryje, pri scrolle nahor sa vráti. Na mobile je tlačidlo „Menu“ a menu cez celú obrazovku.                         |
| P2  | Tlačidlá          | Primárne tlačidlo sú **dve glazované dlaždice spojené škárou** (text + šípka), nie pill. Sekundárna akcia je text s linkou ako škárou (§ 5.1).                                                                                                  |
| P3  | Šírka obsahu      | Obsah má max. 100 rem (1600 px; pôvodných 92 rem bolo pre 5.75 rem nadpis hero tesných). Na širokých monitoroch sa kompozícia nerozpadne.                                                                                                       |
| P4  | Mobil             | Asi 80 % návštevníkov je na mobile, mobil je prvý. Po odchode z hero sa dole objaví primárne tlačidlo (dock). Ak má firma vyplnený telefón, dock má vedľa cenovej ponuky štvorcovú dlaždicu „Zavolať“ (`tel:`, hlavná špecifikácia, príbeh 10). |

**Pojem „hero“:** horná časť úvodnej stránky (nadpis, úvodný text, akcie a hlavná fotka). Fotka sa vždy volá **hlavná fotka** ([`GLOSSARY.md`](../../GLOSSARY.md)), nie „hero fotka“.

## 3. Tokeny

Tokeny Lesku platia **pre celý projekt**, web aj administráciu: zapíšu sa do `:root` v `layout.css` a pôvodné hodnoty Mramoru (teplý podklad, zafírový `--primary`) odchádzajú. Komponenty používajú výhradne sémantické tokeny, priame farby sú zakázané (`CLAUDE.md`).

### 3.1 Farby

| Token                  | Hodnota                  | Použitie                                                            |
| ---------------------- | ------------------------ | ------------------------------------------------------------------- |
| `--background`         | `oklch(0.938 0.003 240)` | kameň, pozadie stránky, „škára“ v tlačidle, bunky kladenia          |
| `--surface`            | `oklch(0.905 0.004 240)` | plocha dlaždice, kým sa fotka nenačíta                              |
| `--foreground`         | `oklch(0.2 0.006 60)`    | text (grafit, nie čierna)                                           |
| `--muted-foreground`   | `oklch(0.44 0.006 60)`   | popisy, počítadlo v lightboxe                                       |
| `--grout`              | `oklch(0.82 0.006 70)`   | deliace čiary, linka sekundárnej akcie, okraj tlačidiel v lightboxe |
| `--brand`, `--primary` | `oklch(0.5 0.14 264)`    | modrá z loga (`#3a5fb8`): tlačidlá, parametre služieb, focus        |
| `--brand-hover`        | `oklch(0.44 0.14 264)`   | tmavšia modrá                                                       |
| `--primary-foreground` | `oklch(0.99 0.003 264)`  | text na modrej                                                      |
| `--light`              | `oklch(1 0 0 / 0.62)`    | svetlo svetlíka a lesk (sheen)                                      |

Pre kontrast platí:

- modrá na kameni sa smie použiť na text ≥ 15 px s váhou 600 (parametre služieb),
- biela na modrej je v poriadku,
- všetko overiť nástrojom (§ 11).

### 3.2 Typografia

| Úroveň         | Písmo       | Mobil → desktop                                                  | Váha    | Ďalšie                                                                                |
| -------------- | ----------- | ---------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------------- |
| `h1` hero      | Bodoni Moda | `clamp(2.6rem, 11vw, 3.4rem)` → `clamp(3.25rem, 5.3vw, 5.75rem)` | 500     | `opsz` 28 (mobil) / 40 (≥ 900 px), line-height 1.05, tracking 0, `text-wrap: balance` |
| `h2` sekcia    | Bodoni Moda | `clamp(2.25rem, 5.5vw, 4.25rem)`                                 | 500     | ako `h1`                                                                              |
| Názov služby   | Manrope     | 17 → 20 px                                                       | 650     |                                                                                       |
| Telo, úvod     | Manrope     | 17 → 18 px                                                       | 400     | line-height 1.6, max 34 rem                                                           |
| Parameter      | Manrope     | 15 → 18 px                                                       | 600     | `tabular-nums`, modrá                                                                 |
| Malé (popisky) | Manrope     | 13–14 px                                                         | 400–600 |                                                                                       |

- Bodoni sa nikdy nepoužíva na telo, menu ani tlačidlá. Výnimkou sú veľké odkazy v mobilnom menu.
- Žiadny akcent posledného slova, žiadny `SplitHeading` lesk ani rozpad na slová.
- Bez eyebrow štítkov, bez číslovania sekcií, bez UPPERCASE.
- **Výnimka pre `h1` stránok (rozhodol Tomáš 2026-12-14):**
  - `h1` každej stránky (hero aj `PageIntro`) prichádza po slovách cez `SplitHeading` (rozostrenie, bez lesku) a posledné slovo je modré (v hero posledné tri slová, pri predvolenom slogane „už 25 rokov.“). Jednoslovný nadpis ostáva bez akcentu.
  - Iba na úvodnej stránke je nad `h1` jeden riadok UPPERCASE „BKS · Obkladačské práce · {oblasť pôsobenia}“ (Manrope 13 px, 600, `muted-foreground`), aby bolo hneď jasné, čia je stránka a čo robí.
  - Nadpisy sekcií (`h2`) výnimku nemajú.

### 3.3 Tvar, rozostupy a pohyb

- Rohy: fotky a tlačidlá 2 px. Pill tvar majú iba tlačidlá ovládania v lightboxe (okrúhle, 44 px).
- Tiene nie sú, okrem docku na mobile (jemný modrý tieň, aby sa oddelil od fotiek pod ním).
- Okraj stránky: `--pad: clamp(1.25rem, 4vw, 4rem)`. Sekcie `padding-block: clamp(3rem, 8vw, 6.5rem)` a hairline `--grout` nad každou.
- Easing `cubic-bezier(0.16, 1, 0.3, 1)` (existujúci `--ease-out-expo`). Lightbox `cubic-bezier(0.32, 0.72, 0, 1)`.
- Pohyb mení iba `transform` (`translate`, `scale`), `opacity` a `clip-path`. Nikdy `filter: blur` ani rozmery.

## 4. Podpisy a wow momenty

Každý moment musí:

- fungovať bez JS (obsah je viditeľný zo SSR),
- byť pri `prefers-reduced-motion: reduce` úplne statický,
- sa pri chýbajúcej podpore CSS funkcie zmeniť na statický stav, nie na rozbitý.

### 4.1 Svetlík (pozadie)

Pevná vrstva pod obsahom (`position: fixed; z-index` pod obsahom, `pointer-events: none`, `aria-hidden`). Tvorí ju jeden rovnobežník svetla:

- **Plocha:** `top: -10vh`, `left: 8vw`, šírka `clamp(22rem, 52vw, 52rem)`, výška 125vh, výplň `--light`, `opacity: 0.9`.
- **Zošikmenie:** `transform: skewX(-28deg)`. **Pozor:** vlastnosť `skew` v CSS neexistuje, musí to byť `transform`.
- **Mäkké okraje:** iba maskami, žiadny `blur`. Dve masky (vodorovne transparentná → 9 % → 91 % → transparentná, zvisle 14 % / 70 %) s `mask-composite: intersect` a `-webkit-mask-composite: source-in`.
- **Škáry vo svetle:** mriežka 7.5 × 15 rem, čiary 1 px `oklch(0.72 0.006 70 / 0.35)`, `scale: 1.6`. Je protizošikmená (`skewX(28deg)`), takže ostáva kolmá ako skutočná stena. Cez `animation-timeline: scroll(root)` v rozsahu 0–80vh zmizne, aby nekonkurovala čiaram obsahu pod hero.
- **Tieň priečky okna:** mäkký pás 5 rem, gradient transparentná → kameň 45 % → transparentná, na 58 % šírky. Ostrá čiara pôsobila ako škrabanec cez text a je zamietnutá.
- **Pohyb:** celá plocha sa za 70 s posunie z `-12vw` na `22vw 4vh` a späť (`alternate`, ease-in-out), opacity 0.75 → 0.95. Pri skrytej karte prehliadača sa animácia pozastaví (`visibilitychange`).
- **Bez podpory `scroll()`:** škáry ostanú, sú len slabšie (prijateľné).

### 4.2 Kladenie (hlavná fotka)

Nad hlavnou fotkou je mriežka 6 × 8 buniek vo farbe kameňa. Bunky zmiznú diagonálnou vlnou z ľavého horného rohu:

- **Bunky:** iba `opacity`, 0.32 s, oneskorenie 200 ms + (stĺpec + riadok) · 70 ms. `scale` vytváral biele obdĺžniky a je zakázaný.
- **Škáry:** prekryv so škárami 1.5 px vo farbe kameňa vybledne za 1.4 s.
- **Bez lesku:** pás svetla cez fotku bol v prvom návrhu, ale pôsobil ako odlesk na displeji. Zrušený 2026-12-14, ostáva len kladenie a škáry.
- **Nadpis:** `h1` a úvod sa iba vysunú o 0.9 rem (`translate`), bez `clip-path` a bez `opacity`. Je to kandidát na LCP a diakritika sa nesmie orezať.
- **Bez JS a pri reduced motion:** bunky sú od začiatku priehľadné a fotka je viditeľná hneď.
- **Popis fotky** (názov · miesto) je vľavo dole na fotke, biely s jemným tieňom textu.

### 4.3 Stena fotiek

- **Mriežka:** 6 px škára, rohy 2 px, dlaždice 3:4.
  - Mobil: 2 stĺpce, veľké dlaždice cez oba stĺpce v 4:3.
  - Desktop (≥ 900 px): 4 stĺpce, veľké dlaždice 2 × 2, striedavo vľavo a vpravo.
  - `grid-auto-flow: dense`. Stena nesmie mať diery a posledný riadok doplní kontaktná dlaždica („Máte podobný projekt?“, už existuje z commitu 8de79fb).
  - **Úvod:** 8 fotiek (hlavná špecifikácia), prvá je veľká, plus kontaktná dlaždica. Desktop: 4 + 7 + 1 = 12 polí (3 riadky). Mobil: 2 + 7 + 1 = 10 polí (5 riadkov).
  - **Galéria:** prvá fotka je veľká a potom každá 10. fotka, striedavo vľavo a vpravo (L-Q5). Kontaktná dlaždica doplní posledný riadok.
  - Prototyp mal 10 fotiek, z toho 2 veľké. To bolo iba kvôli ukážke, platí pravidlo vyššie.
- **Odhalenie pri scrolle:** dlaždica sa „položí“ z rohu (`clip-path: inset(0 100% 100% 0)` → `inset(0)`) cez `animation-timeline: view()`. Stĺpce sú posunuté o 8 % (rozsahy `entry 0–70 %` až `entry 24–94 %`). Fotka sa v nej usadí zo `scale: 1.18` na 1. Iba v `@supports (animation-timeline: view())`.
- **Myš:** dlaždica `scale: 1.03`, prejde lesk a zospodu sa vysunie popis (názov + miesto).
- **Dotyk:** lesk prejde dlaždicou, keď ňou prechádza stred obrazovky (`cover 30–70 %`). Popis je viditeľný stále.
- **Riziko výkonu** (§ 9): na `/galeria` s desiatkami fotiek sa odhalenie obmedzí, prípadne vypne na slabých zariadeniach.

### 4.4 Lightbox

- **Dialóg:** natívny `<dialog>` cez `showModal()`, ktorý dáva focus trap. Esc (`cancel` s `preventDefault`) volá vlastné zatvorenie a focus sa vráti na dlaždicu.
- **Prechod:** zdieľaný prvok cez View Transitions. Fotka z dlaždice sa „rozletí“ do lightboxu a pri zatvorení sa vráti na svoje miesto (`view-transition-name` na jednom prvku naraz). Pred zatvorením sa dlaždica posunie do obrazovky (`scrollIntoView({ block: 'nearest' })`). Počas prechodu sa stránka neprelína (trieda na `html` vypne prechod `root`).
- **Veľkosť fotky:** podľa pomeru strán fotky (`width: min(100%, (100dvh − 12rem) · pomer)`, na desktope − 8.5rem). Nepoužíva sa `object-fit: contain` v prázdnom boxe, inak by morf pristál na prázdnej ploche. V reálnej galérii sa pomer berie z rozmerov fotky v DB.
- **Pozadie:** kameň 96 %.
- **Ovládanie dole:** počítadlo „n / N“, názov · miesto, okrúhle tlačidlá ← → × (44 px, `--grout` okraj, mliečna výplň). Toto je jediné sklo popri hlavičke.
- **Gestá:** swipe doľava/doprava listuje, swipe nadol zatvára, šípky na klávesnici listujú. Susedné fotky sa prednačítajú.
- **Bez View Transitions alebo pri reduced motion:** lightbox sa otvorí bez animácie.

Upraví sa existujúci [`Lightbox`](../../src/lib/components/organism/Lightbox.svelte) (tiket 09), nevznikne druhý.

## 5. Komponenty

Opakujúci sa markup je jeden komponent (`CLAUDE.md`). Texty sú z `src/lib/content/*` a DB.

### 5.1 Tlačidlá

Atóm `Button` dostane dve nové varianty (`tile`, `line`), ktoré používa web aj administrácia. Staré varianty administrácie (`primary`, `glass`) odchádzajú podľa § 7a.

- **`tile` (primárne):** `<a>` alebo `<button>` s dvoma dlaždicami (text + šípka) a medzerou 2 px vo farbe `--background` ako škárou.
  - Výška 52 px, `wide` 56 px (dock, mobilné menu), `sm` 44 px (hlavička).
  - Dlaždica šípky je štvorec s výškou tlačidla.
  - Glazúra: `linear-gradient(180deg, oklch(0.535 0.135 264), var(--brand) 60%)` a vnútorné hrany (`inset 0 1px 0` biela 26 %, `inset 0 -1px 0` tmavomodrá 35 %).
  - Hover (iba `hover: hover` a bez reduced motion): po tlačidle prejde lesk (1.1 s, `cubic-bezier(0.45, 0, 0.2, 1)`) a šípka vyjde vpravo a vráti sa zľava (0.55 s). Stlačenie: `brightness(0.92)`.
  - Šípka je SVG, `aria-hidden`. Prístupný názov je iba text.
- **`line` (sekundárne):** text 600 s linkou 1 px vo farbe `--grout` pod sebou. Pri hoveri sa zľava vyplní farbou `--foreground` (0.45 s). Výška klikateľnej plochy 48 px.
- **Focus:** 2 px `--brand`, odsadenie 3 px, pre všetky interaktívne prvky.

Na verejnom webe sa už nepoužíva `magnetic` (ťahanie ku kurzoru) ani gradientová pill.

### 5.2 Mapovanie na existujúce komponenty

| Komponent                           | Zmena                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SiteHeader`                        | Lišta podľa P1. Logo (grafika + „BKS“), textové odkazy s linkou pri hoveri, `Button tile sm` „Cenová ponuka“. Výška 72 px, obsah zarovnaný na 100 rem. Mobil: „Menu“ s animovanou ikonou → celoobrazovkové menu s veľkými odkazmi v Bodoni a hairline, `Button tile wide` dole na dosah palca. Otvorené menu zamkne scroll, Esc ho zavrie.                      |
| `SiteFooter`, `ContactDetails`      | Bez skla. Plná plocha na kameni, hairline navrchu, telefón a e-mail veľko (Manrope). Detaily sa doladia v tikete pätičky.                                                                                                                                                                                                                                       |
| `PhotoCollage`                      | Nahradí ho hero s jednou fotkou (`Hero` alebo úprava domovskej stránky) s kladením podľa § 4.2.                                                                                                                                                                                                                                                                 |
| `WorkGrid`, `PhotoTile`, `WorkCard` | Stena fotiek podľa § 4.3. Bez rámika, bez tieňa, bez `tilt`. Kontaktná karta na konci steny (už existuje, doplnená pri vyplnení posledného riadku) dostane tvar dlaždice.                                                                                                                                                                                       |
| `ServiceList`                       | Riadky s hairline: mobil „názov … parameter“ na jednom riadku a popis pod ním, desktop 3 stĺpce `1.1fr 1.4fr 0.8fr`. Bez kariet a bez animácie riadkov.                                                                                                                                                                                                         |
| `SectionHeader`, `PageIntro`        | `h2`/`h1` v Bodoni vľavo, voliteľná akcia `line` vpravo. Bez `Eyebrow`.                                                                                                                                                                                                                                                                                         |
| `Lightbox`                          | Podľa § 4.4.                                                                                                                                                                                                                                                                                                                                                    |
| `ContactForm`                       | Polia na plnom pozadí (bez skla), okraj `--grout`, rohy 2 px, focus modrý. Odoslanie cez `Button tile`. Kontrast labelov ≥ 4.5:1 (review hlásilo slabý kontrast).                                                                                                                                                                                               |
| Nové: `Skylight`                    | Atóm so svetlíkom podľa § 4.1, iba vo `(web)/+layout.svelte`.                                                                                                                                                                                                                                                                                                   |
| Nové: `CtaDock`                     | Atóm docku na mobile: objaví sa, keď hero opustí obrazovku (IntersectionObserver, `rootMargin` −40 % dole). Na podstránkach bez hero sa objaví po prvej obrazovke scrollu. Ak je vyplnený telefón, má vedľa `tile` dlaždicu „Zavolať“ (ikona + skrytý text). Skryje sa pri otvorenom menu a lightboxe a na šírke ≥ 900 px. Rešpektuje `safe-area-inset-bottom`. |

**Z verejného webu odchádzajú:** `MarbleBackdrop`, `GlassCard`, `GlassPanel` (okrem hlavičky a lightboxu), `Eyebrow`, `SplitHeading` (okrem `h1` stránok, § 3.2), `magnetic`, `spotlight`, `tilt`, passepartout `--photo-mat` a `--photo-shadow`. Ak ich administrácia nepoužíva, zmažú sa. Inak ostávajú iba pre ňu. `Grain` ostáva, ak neškodí kameňu: overí sa screenshotom.

## 6. Stránky

Viacstránkový web podľa hlavnej špecifikácie (`/`, `/sluzby`, `/galeria`, `/o-nas`, `/kontakt`). Všetky majú rovnakú hlavičku, pätičku, svetlík a dock.

1. **Domov:**
   - hero (nadpis = slogan z DB, úvodný text, `tile` + `line` „Pozrieť prácu“, hlavná fotka s kladením),
   - fakty z DB (napr. 25+ rokov) ako jeden riadok čísel s hairline (Manrope 600, `tabular-nums`, bez `CountUp` animácie), bez kariet,
   - Čo robíme (`ServiceList`),
   - Ukážka práce (stena, prvých 8 fotiek v poradí galérie + kontaktná dlaždica, akcia „Celá galéria“),
   - záver („Povedzte nám, čo plánujete“ + `tile`).
     Na mobile je fotka hore, 50svh, cez celú šírku.
2. **Galéria:** `PageIntro` a celá stena. Lightbox listuje celou galériou. Pri desiatkach fotiek dávky („Zobraziť ďalšie“, funguje aj bez JS cez `?strana=`).
3. **Služby:** `PageIntro`, `ServiceList`, doplnkové služby ako riadky s hairline, záver.
4. **O nás:** text v jednom stĺpci (max 65 znakov) a fotky z galérie ako ostré dlaždice. Oprava pretečenia: `span.tabular-nums` „160×320“ pretečie na 390 px (403 px).
5. **Kontakt:** `h1`, kontakty a formulár na plnom pozadí. Na mobile najprv kontakt, potom formulár.

Záverečná výzva nie je všade ten istý blok. Každá stránka má jednu vetu k svojmu obsahu, napr. galéria „Páči sa vám niektorá? Spravíme podobnú.“ Texty sú v `content/`.

## 7. Stavy

| Situácia                             | Riešenie                                                                                                                                                                                           |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Prázdna galéria                      | Domov: stena sa nezobrazí. `/galeria`: veta „Fotky práve dopĺňame.“ a `Button tile` na kontakt.                                                                                                    |
| Chýba hlavná fotka                   | Hero je iba text so svetlíkom, bez prázdneho rámu.                                                                                                                                                 |
| Menej fotiek, ako má stena           | Stena nesmie mať diery a nenaťahuje sa prázdnymi dlaždicami. Veľké dlaždice sa použijú, iba ak je fotiek dosť (≥ 6). Posledný riadok doplní kontaktná dlaždica.                                    |
| Fotka sa načítava                    | Rezervovaný pomer strán a plocha `--surface`, `loading="lazy"` mimo prvej obrazovky, žiadne skeleton animácie.                                                                                     |
| Fotka sa nenačíta                    | Plocha `--surface` s popisom fotky (ak je). Dlaždica ostáva klikateľná.                                                                                                                            |
| Formulár: odosiela sa                | Tlačidlo zablokované, text „Odosielam…“, spinner 16 px.                                                                                                                                            |
| Formulár: chyba poľa                 | Správa pod poľom v `--destructive`, focus na prvé chybné pole, zadané údaje ostanú.                                                                                                                |
| Formulár: chyba servera / rate-limit | Hlásenie nad tlačidlom a telefón ako náhradná možnosť.                                                                                                                                             |
| Formulár: odoslané                   | Formulár sa nahradí potvrdením („Ďakujeme, ozveme sa do …“) so zelenou ikonou (`--success`).                                                                                                       |
| Dlhé texty                           | Názov fotky v dlaždici 1 riadok s výpustkou, v lightboxe max 2 riadky. Názov služby sa zalomí. Testovať s „Rekonštrukcia kúpeľne a WC v rodinnom dome, veľkoformát 120×280, Bratislava-Petržalka“. |
| 404 / chyba                          | Jednoduchá stránka v rovnakom layoute s odkazmi na galériu a kontakt.                                                                                                                              |

## 7a. Administrácia (Lesk)

Administrácia (`/admin`) preberá Lesk, aby web a administrácia vyzerali jednotne (rozhodnutie Tomáša 2026-12-14, nahrádza pôvodné L-Q4). Smer Mramor (sklenené karty, zafírové prechody) odchádza aj z administrácie. Pôvodná špecifikácia Mramoru (`.scratch/dizajn-smer/`) je zmazaná a celý text je v histórii gitu. Pre administráciu platí:

- **Tokeny:** rovnaké ako web (§ 3), jeden súbor hodnôt v `:root`. Žiadny samostatný scope pre administráciu.
- **Bez skla.** Sklo ostáva iba v hlavičke webu a v lightboxe (Q2), takže `glass`, `glass-strong`, `GlassPanel` a `Button variant="glass"` administrácia prestáva používať. Plochy sú ploché dlaždice z kameňa (`--surface`) so škárou a hairline. Zrnitosť a svetlík sa v administrácii nepoužívajú.
- **Tlačidlá:** varianty z § 5.1 (glazované dlaždice spojené škárou, sekundárna akcia ako text s linkou). Pre husté ovládanie (dialógy, karty) zostáva kompaktná veľkosť a ikonové tlačidlá. Všetko, čo maže, je červené (`--destructive`).
- **Písmo:** Manrope pre ovládacie prvky a text. Bodoni Moda iba pre veľké nadpisy stránok administrácie (§ 9, riziko 6: nepoužívať pod `h2`).
- **Rozloženie:** ostáva kompaktné, bez dlhého scrollovania. Sekcie cez `AdminPanel` a `AdminSection`, polia cez spoločný štýl `atoms/field.ts`.
- **Spoločné s webom:** `Button`, `field.ts` a `layout.css` používa web aj administrácia. Zmena sa overuje screenshotom administrácie pred a po. Cieľom je zmena smerom k Lesku, nie rozbitie rozloženia.
- **Poradie:** administrácia sa prerába až po verejnom webe (po tikete 05), aby sa najprv ustálili atómy.

## 8. Technické požiadavky a rozpočty

Ciele (Q8). Ak sa nedajú splniť, rozhoduje Tomáš.

| Oblasť          | Cieľ                                                                                                                                                          |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lighthouse      | Mobil, produkčný build: výkon ≥ 90, prístupnosť 100, CLS < 0.1 na `/` a `/galeria`.                                                                           |
| LCP             | Hlavná fotka `<picture>` s WebP `srcset` (mobil ~800 px, desktop 1600 px), `fetchpriority="high"`, bez lazy. `h1` sa nikdy neskrýva (`opacity`, `clip-path`). |
| Fotky           | `srcset` a `sizes` pre stenu aj lightbox, `loading="lazy"`, `decoding="async"` mimo prvej obrazovky. Rozmery z DB, aby nebol posun layoutu.                   |
| Písma           | Bodoni Moda self-hosted cez `@fontsource-variable`, iba latin a latin-ext, `font-display: swap`, preload rezu pre `h1`.                                       |
| JS pohybu       | ≤ 15 kB (nav, dock, lightbox). Kladenie, svetlík, odhalenie aj lesk sú čisté CSS. Bez WebGL, Lenis a knižníc na smooth scroll.                                |
| Bez JS          | Celý obsah viditeľný a navigácia funkčná (menu ako odkaz alebo `<details>`), dlaždica galérie vedie na fotku.                                                 |
| Reduced motion  | Úplne statické: žiadne kladenie, svetlík stojí, žiadne odhaľovanie, lesk ani morf.                                                                            |
| Výška obrazovky | `svh`/`dvh` namiesto `vh` všade, kde záleží na lište prehliadača (hero, lightbox).                                                                            |
| Prehliadače     | Overiť v Chromium, Safari (iOS) a Firefoxe. Firefox zatiaľ nemá `animation-timeline`, musí dostať statický stav.                                              |

## 9. Riziká

1. **`clip-path` odhalenie pri 50+ fotkách** môže na lacnom Androide trhať scroll. Opatrenie: na `/galeria` animovať iba prvé 2–3 obrazovky, prípadne iba `opacity`. Overiť throttlingom CPU 4× v DevTools.
2. **Kladenie je plochá farba nad fotkou.** Pri pohybe svetlíka za fotkou môžu bunky na chvíľu vyzerať ako „diery“. Sú krátke (< 1.5 s), sledovať pri review.
3. **Svetlík na veľmi širokom monitore** sa môže dostať pod text. Škáry preto miznú po prvej obrazovke a obsah je obmedzený na 100 rem.
4. **View Transitions** chýbajú v starších Safari a Firefoxe. Fallback je okamžité otvorenie, nikdy rozbitý stav.
5. **Zmena tokenov v `:root` zasiahne aj administráciu.** Dokiaľ sa neprerobí podľa § 7a, môže byť rozbitá (kontrast, sklo na ploche bez svetlíka). Opatrenie: tokeny a administrácia sa nasadzujú spolu a overia sa screenshotom administrácie.
6. **Bodoni na malých veľkostiach** je kontrastné písmo a pod ~28 px trpí čitateľnosť. Preto ho nepoužívať pod `h2`, okrem veľkých odkazov v menu.

## 10. Otvorené otázky

| #    | Otázka                                                         | Default                                                              |
| ---- | -------------------------------------------------------------- | -------------------------------------------------------------------- |
| L-Q1 | Ostáva `Grain` (zrnitosť) na kameni?                           | Áno, ak ho na screenshote nevidno ako špinu. Inak sa odstráni.       |
| L-Q2 | Pätička: jeden riadok kontaktov, alebo veľký blok „Ozvite sa“? | Veľký blok bez skla, telefón v Manrope 600.                          |
| L-Q3 | Dostane `/galeria` filter alebo zoradenie?                     | Nie (hlavná špecifikácia: jedna stena).                              |
| L-Q4 | Majú tokeny Lesku prejsť aj do administrácie?                  | Áno (2026-12-14), viď § 7a.                                          |
| L-Q5 | Ktoré fotky sú v galérii veľké?                                | Prvá a potom každá 10., striedavo vľavo a vpravo. Majiteľ to nevolí. |
| L-Q6 | Zobrazí sa na mobile „Zavolať“ aj v hlavičke?                  | Nie, iba v docku a v menu. Hlavička ostáva čistá.                    |

## 11. Akceptačné kritériá

- [x] Verejný web aj administrácia používajú tokeny z § 3 a § 7a. Administrácia nemá sklo ani zafírové prechody a nič nepreteká (screenshot pred a po).
- [x] Žiadna priama farba v `src/routes` a `src/lib/components` mimo `ui/`.
- [x] Na verejnom webe nie je eyebrow, farebné posledné slovo, gradientová pill ani sklenená karta. Výnimkou sú iba `h1` stránok a štítok na úvodnej stránke podľa § 3.2.
- [x] Štyri wow momenty z § 4 fungujú v Chromium. V prehliadači bez podpory (Firefox) je statický, úplný stav bez chýb v konzole.
- [x] `prefers-reduced-motion: reduce` vypne všetok pohyb (overené emuláciou).
- [x] Bez JS je celý obsah viditeľný a odkazy fungujú.
- [x] Na 320–430 px nič nepreteká (`scrollWidth` = šírka okna) na všetkých stránkach vrátane `/o-nas`.
- [x] Kontrast textu ≥ 4.5:1 (aj modrá na kameni a text na dlaždici fotky), klikateľné plochy ≥ 44 px, viditeľný focus.
- [x] Lighthouse podľa § 8 je zapísaný v tikete.
- [x] Lightbox: focus trap, Esc, návrat focusu na dlaždicu, swipe a šípky.
