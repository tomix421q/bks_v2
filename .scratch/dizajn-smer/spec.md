# Dizajnový smer webu BKS · Špecifikácia

> **Nahradené 2026-12-14** pre verejný web smerom **Lesk**: [`.scratch/dizajn-lesk/spec.md`](../dizajn-lesk/spec.md). Tento dokument je história. Pre administráciu platí § M (Mramor), kým sa nerozhodne inak.

> Stav: **schválený smer: Mramor** · 2026-11-24 (§ M má prednosť pred § 0, § 0 pred § 3–6 všade, kde sa líšia)
> Zjemňuje [hlavnú špecifikáciu](../bks-web/spec.md) v časti dizajn. Nič v nej nerozporuje, iba ju dopĺňa.
> Pojmy podľa [`GLOSSARY.md`](../../GLOSSARY.md) (galéria, fotka, popis fotky, pripnutá fotka, hlavná fotka, fakt, služba, doplnková služba, dopyt, cenová ponuka, pôsobnosť).
> **Úprava 2026-11-24:** galéria je jedna stena fotiek bez realizácií a kategórií. Úvod ukazuje prvých 8 fotiek v poradí galérie (najprv pripnuté, potom najnovšie). Hlavná fotka je jedna a statická.

## M. Schválený smer: Mramor (2026-11-24)

Tomáš: koncept D bol „málo luxusný“: svetlý podklad bil do očí, tlačidlá boli obyčajné, chýbala hravosť a sklo nebolo vidieť. Traja dizajnéri (subagenti) pripravili koncepty Mramor, Travertín a Onyx. Vyhral **Mramor: svetlý luxus, „hotelové lobby“**. Z konceptu D ostáva typografia (Manrope, veľký `h1`), koláž v hero a stena fotiek. Nižšie uvedené body nahrádzajú § 0. Pokračovanie rieši [tiket 20](../bks-web/issues/20-dizajn-mramor-dokoncenie.md).

| Oblasť           | Rozhodnutie                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Podklad          | Tlmený perleťový mramor so žilkami (`MarbleBackdrop`, iba vo verejnom webe, nie v administrácii). Za ním veľmi pomaly plávajú svetelné škvrny: modrá z loga, nebeská, ružovkastá a teplá (`--glow-*`). Teplú zložku Tomáš chcel „o máličko menej žltú“, preto je `--glow-warm` odsýtená. Škvrny sú dôvod, prečo je sklo vidieť.                                                                                                                                                                                                                                                                                                                                                                |
| Sklo             | **Sklo je hlavný materiál**, nie výnimka. Recept je iba v `layout.css` ako utility `glass` (mliečna výplň ~46 %), `glass-strong` (84 %, nad fotkami a v hlavičke po scrolle, kvôli kontrastu ≥ 4.5:1) a `glass-lifted` (hover). Sklenené sú karty služieb, fakty, formulár, pätička „Ozvite sa“, hlavička a popisky na fotkách.                                                                                                                                                                                                                                                                                                                                                                |
| Tlačidlá         | Atóm `Button` (nahradil `Pill`): `primary` zafírový prechod so žiarou a leskom pri hoveri, `glass`, `link` s rastúcim podčiarknutím. `arrow` pridá šípku, ktorá sa posunie. `primary` a `glass` sa jemne ťahajú ku kurzoru (`attachments/magnetic.ts`). Tiene sú povolené.                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Karty            | `GlassCard`: veľké zaoblenie, svetlo sleduje kurzor (`attachments/spotlight.ts`), jemné nadvihnutie a rozsvietená hrana najbližšie ku kurzoru. Služby sú mriežka sklenených kariet bez čísiel, parameter je veľký údaj v Manrope Light (nahrádza zoznam s čiarami). Fotky majú tenký mliečny rám (passepartout, `--photo-mat`).                                                                                                                                                                                                                                                                                                                                                                |
| Navigácia        | Plávajúca sklenená kapsula (nahrádza lištu cez celú šírku). Pod odkazmi sa za kurzorom posúva svetlá sklenená „pilulka“, bez JS má aktívna položka statickú.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Nadpisy a štítky | `SplitHeading`: slová `h1` sa vysunú a zaostria (čisté CSS, text nikdy nie je neviditeľný kvôli LCP), posledné slovo je **akcent: Manrope Light (300)** (`type-accent`) s pomalým zafírovým leskom. Luxus nesie kontrast váhy, nie druhé písmo: Tomáš skúsil serif (Instrument Serif aj ďalšie) a vybral web s jediným písmom. Akcent má `h1` a veľké nadpisy sekcií (`statement`), nikdy celý nadpis ani jednoslovný nadpis. Light (`text-figure`, `text-phone`) majú aj čísla faktov, parametre služieb a telefón. `Eyebrow`: malý štítok nad nadpisom s krátkou modrou čiarou (pulzujúca šampanská bodka pôsobila lacno a bola odstránená). `SectionHeader`: nadpis sekcie s akciou vpravo. |
| Pohyb            | Iba `motion` a CSS, bez WebGL. `Reveal` a attachment `reveal` (zjavenie, nadvihnutie, zaostrenie pri scrolle), `CountUp` pre fakty. Obsah sa skrýva iba na klientovi a iba pod hranou obrazovky, bez JS je všetko viditeľné. Všetko sa vypne pri `prefers-reduced-motion`. Efekty z knižníc (Svelte Bits, sv-animations) sú prepísané do vlastných atómov so zdrojom v komentári, stránky cudzí kód neimportujú.                                                                                                                                                                                                                                                                               |

## 0. Koncept D (2026-11-24, nahradený § M tam, kde sa líšia)

Tomáš vybral koncept D podľa referencie <https://guymoorhouse.com/> (tmavý režim). Koncept je prenesený do reálneho webu a statická predloha `/koncept/d` je zmazaná. Priebeh je zhrnutý v [tikete 20, História](../bks-web/issues/20-dizajn-mramor-dokoncenie.md#história-tikety-1419).

| Oblasť                 | Rozhodnutie                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Podklad                | **Zmenené 2026-11-24 na svetlú tému.** Z konceptu D sa berie layout a typografia, nie farby. Teplý „kameň“: `--background` `oklch(0.935 0.009 75)`, `--surface` `oklch(0.905 0.01 75)`, `--card` `oklch(0.885 0.011 75)`, `--grout` `oklch(0.83 0.01 75)` (len deliace čiary), text grafit `oklch(0.22 0.005 60)`, `--muted-foreground` `oklch(0.44 0.008 60)`, `--primary` `oklch(0.5 0.13 262)`, `--brand` `#3c65b1`. Čistá biela je príliš ostrá, podklad je zámerne tlmený. Sklo je svetlé s tmavým hairline a bielym odleskom hrany. Fotky (`PhotoTile`) majú vnútorný hairline rámik a mäkký tieň `--photo-shadow`, aby svetlé steny na fotke nesplývali s podkladom; fotky koláže sa na desktope nedotýkajú. Platné hodnoty sú v `layout.css`; tmavé hodnoty v § 4.1 sú historické.                                                                                                                                          |
| Písmo                  | **Manrope Variable** (`@fontsource-variable/manrope`), jediná rodina. Roboto sa odstráni.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Typografia             | Display `h1` 48 / 96 px, váha 500, line-height 1, tracking −0.05em. H2 32–40 / 40–64 px, váha 500, tracking −0.03 až −0.04em. Telo 16–18 px.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Hero                   | Veľký nadpis + 1 veta, bez fotky cez celú šírku. Pod ním **koláž** 4 fotiek (hlavná fotka + pripnuté) posunutých cez okraj obrazovky, so zaoblenými rohmi. Na koláži modré pill tlačidlo „Nezáväzná cenová ponuka“.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Tvar                   | Fotky `rounded-md`, tlačidlá ako pill (`rounded-full`), min. výška 44 px. Žiadne tiene.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Sklo (2026-11-24)      | **Sklo je súčasť dizajnového jazyka, ale iba nad obsahom, nikdy ako výplň sekcie.** Používa sa na plochách, ktoré ležia nad fotkou alebo nad scrollujúcim obsahom: plávajúca navigácia, rozbalené mobilné menu, pill tlačidlo na koláži, ovládanie lightboxu. Recept: `bg-background/70` až `/85`, `backdrop-blur-md` (12 px) a `backdrop-saturate-150`, okraj 1 px `--hairline` (`oklch(1 0 0 / 10%)`), svetelná hrana podľa § 4.6 bod 2, bez tieňa. Text na skle musí mať ≥ 4.5:1 aj nad najsvetlejšou fotkou, preto priehľadnosť pozadia nikdy pod 70 %. Bez podpory `backdrop-filter` (`@supports not`) je plocha nepriehľadná `bg-background`. Jeden atóm `GlassPanel` (`components/atoms/`) je jediné miesto s týmto receptom, triedy sa nekopírujú. Sekcie, karty služieb, `FactList` a formulár ostávajú plné (§ 3.1 bod 4). Bez knižnice: iba CSS / Tailwind. WebGL efekty (napr. svelte-fluid) sa nepoužívajú, viď § 4.4. |
| Škára (Q-D7)           | **Vypúšťa sa** ako motív. Fotky majú voľné medzery a zaoblené rohy, `--grout` ostáva len na deliace čiary v zoznamoch. § 3.1 bod 2 a `TileGrid` so škárou neplatia.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Služby                 | Kompaktný zoznam s čiarami: názov, popis, parameter vpravo. Žiadne dlaždice.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Ukážka práce / galéria | Mriežka 3 stĺpce (desktop), štvorcové fotky, pod fotkou názov + 1 riadok popisu. **Na mobile si návštevník prepne 1 ⇄ 2 stĺpce** (predvolene 1 s popisom, pri 2 stĺpcoch bez popisu). Bez JS ostáva 1 stĺpec.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Navigácia (Q-D6)       | **Prepracované 2026-11-24: redakčná lišta.** Bez kapsuly, cez celú šírku `page-container`, logo zarovnané s nadpisom. Logo + „BKS“, textové odkazy bez ikon v strede, vpravo pill „Cenová ponuka →“. Nad vrchom stránky priehľadná, po scrolle alebo pri otvorenom menu sklo (`GlassPanel` s `clear`) a hairline dole. **Jedna 2 px čiara v `--brand` sa posúva** pod text aktívnej položky aj položky pod kurzorom/fokusom (prechod `left`/`width` 300 ms ease-out, vypnutý pri `prefers-reduced-motion`; bez JS má aktívna položka statickú čiaru). Mobil: logo, „Zavolať“, ☰ → veľké položky pod sebou oddelené hairline, aktívna s krátkou čiarou.                                                                                                                                                                                                                                                                             |
| Pätička                | Blok „Ozvite sa“: veľké telefónne číslo, e-mail, pill tlačidlá (cenová ponuka, Facebook, Instagram), pod tým ©, pôsobnosť a ochrana osobných údajov.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Prečo my               | Veľký nadpis + fakty v malom (`FactList`). `CtaBand` sa nepoužíva, jeho úlohu má pätička.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

## 1. Design read

Prezentačný web remeselnej firmy pre majiteľov bytov a domov v regióne, ktorí plánujú kúpeľňu alebo rekonštrukciu a chcú vidieť, že firma robí čistú prácu. Nálada: **pokojný tmavý showroom**, v ktorom hrá prím fotka hotovej práce a modrá z loga. Vychádzame zo súčasného smeru (tmavé pozadie, fullscreen fotka kúpeľne) a z loga (dlaždicový motív, modrá `#3C65B1`).

Úspech dizajnu meriame tromi cieľmi zo SPEC: **ukázať prácu**, **byť dohľadateľný**, **získať dopyt**. Z toho plynie jediná primárna akcia na celom webe: **„Nezáväzná cenová ponuka“** (→ `/kontakt`), na mobile doplnená tlačidlom **„Zavolať“**.

## 2. Audit súčasného stavu

Pozreté: domov, `/contact` (desktop 1440 px, mobil 390 px), téma v `src/lib/style/layout.css`, `NavBar.svelte`, `textsPaterns.ts`.

### 2.1 Čo funguje a ostáva

- **Tmavý podklad + fotka kúpeľne cez celú obrazovku.** Teplý kameň a drevo na fotkách vynikne a hneď je jasné, čo firma robí. Je to správny inštinkt, len fotka musí byť obsah, nie tapeta (viď 3.1).
- **Modrá z loga ako farba značky.** Studená modrá proti teplým fotkám dáva prirodzený kontrast.
- **Striedanie strán (cik-cak).** Dáva stránke rytmus. Ponecháme ako princíp, ale nie ako rovnaké karty.
- **Krátke, konkrétne argumenty** (25+ rokov, materiál so zľavou 30–40 %, cenová ponuka zdarma). Sú silnejšie než marketingové frázy, treba ich len vytiahnuť vyššie.

### 2.2 Problémy (zoradené podľa dopadu)

| #   | Problém                                                                                                                                                                                                                                                                                 | Kde                               | Dopad              |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ------------------ |
| P1  | **Na domovskej stránke nie je ani jedna fotka z galérie.** Fotka je len pozadie prekryté kartami. Hlavný cieľ webu (ukázať prácu) sa nenapĺňa.                                                                                                                                          | `+layout.svelte` carousel         | cieľ 1             |
| P2  | **Chýba výrazná primárna akcia.** Jediné tlačidlo „Pozrieť galériu“ je outline v druhej karte; kontakt sa nikde neponúka.                                                                                                                                                               | `+page.svelte`                    | cieľ 3             |
| P3  | **Navigácia na mobile pretečie.** 5 položiek s ikonou aj textom sa nezmestí, logo zmizne pod lištou, „Galéria“ a „Kontakt“ sú mimo obrazovky.                                                                                                                                           | `NavBar.svelte`                   | použiteľnosť       |
| P4  | **Stena z rovnakých glass kariet.** 6 kariet s rovnakou štruktúrou (eyebrow, nadpis, zoznam), `bg-black/50 backdrop-blur shadow-2xl rounded-3xl`. Karta 3 a 5 sú obsahovo totožné. Žiadna hierarchia, všetko má rovnakú váhu.                                                           | `+page.svelte`, `.cardNormalize*` | čitateľnosť, dojem |
| P5  | **Téma nie je konzistentná.** `:root` má bielu `--card`, modrú `--primary`; `.dark` má zelenú `--primary`, ale trieda `dark` sa nikde nepoužíva. `text-secondary` sa používa ako farba textu (je to farba pozadia). Eyebrows používajú `chart-3` (červená), ktorá s modrou loga súperí. | `layout.css`                      | konzistentnosť     |
| P6  | **Natvrdo zapísané farby** (`white/10`, `black/50`, `neutral-300`, `#222`, `#120F17`) napriek pravidlu v `CLAUDE.md`.                                                                                                                                                                   | stránky, `Carousel.svelte`        | údržba             |
| P7  | **Kontrast nespĺňa WCAG AA** pre malý text: modrá `#3C65B1` na tmavom pozadí 3.5:1, na glass karte 2.3:1; červené eyebrows 12 px na glass karte 2.9:1.                                                                                                                                  | eyebrows, „BKS“ nadpis            | prístupnosť        |
| P8  | **Obsah je bez JS neviditeľný.** Karty majú `opacity-0`, kým sa nespustí `use:viewport`. Vyhľadávač aj používateľ s pomalým JS vidí prázdno. Animácie trvajú 700–1000 ms, `ease-linear`, a ignorujú `prefers-reduced-motion`.                                                           | `+page.svelte`                    | SEO, a11y          |
| P9  | **Autoplay pozadia bez pauzy** (5 s, nedá sa zastaviť), JPG 1919 px bez `srcset`, prvý obrázok je LCP.                                                                                                                                                                                  | `+layout.svelte`                  | výkon, a11y        |
| P10 | **Sémantika:** 6× `<h1>` na stránke, `lang="en"`, `alt="carousel 1"`, odrážky písané ako „- “ v texte, texty v nav bez diakritiky („O Nas“, „Nase sluzby“).                                                                                                                             | rôzne                             | SEO                |
| P11 | **Prvky z ban listu:** gradientový nadpis „BKS“, eyebrow label nad každým nadpisom (5× ten istý text), číslovanie „01 • Precíznosť“, ikona pri každej položke nav, ťažké tiene, glassmorphism všade.                                                                                    | stránky                           | generický vzhľad   |
| P12 | Footer je placeholder („created“) s `mt-64`. Chýba telefón, pôsobnosť, sociálne siete.                                                                                                                                                                                                  | `+layout.svelte`                  | cieľ 2, 3          |

## 3. Navrhovaný smer: „Showroom“

### 3.1 Princípy

1. **Fotka je obsah, nie tapeta.** Žiadna fotka cez celú šírku ani na pozadí (rozhodnutie 2026-11-24, referencia guymoorhouse.com). Hero tvorí veľký nadpis a pod ním koláž, ktorej najväčšia dlaždica je hlavná fotka. Nižšie sa fotky ukazujú ako výrez galérie (mriežka so škárou, klik otvorí lightbox s popisom fotky). Text nikdy neleží na pohyblivej fotke.
2. **Škára ako motív.** Z loga a z remesla si berieme mriežku dlaždíc oddelených tenkou škárou. Prakticky: mriežky (galéria, služby, argumenty) majú medzeru 2 px vo farbe `--grout` namiesto kariet s tieňom. Rohy takmer rovné (2–4 px, ako rektifikovaná dlažba). Je to jediný dekoratívny prvok webu.
3. **Jeden akcent.** Modrá z loga je jediná farba značky. Červená a zelená z témy sa ruší (zelená ostáva len pre stav „odoslané“, červená len pre chyby).
4. **Plné plochy, sklo iba nad obsahom.** Sekcie majú nepriehľadné tmavé pozadie z tokenov. Sklo (`GlassPanel`) iba na plávajúcich prvkoch nad fotkou alebo obsahom, viď § 0 „Sklo“.
5. **Tichý pohyb.** Obsah je viditeľný hneď zo SSR. Pohyb iba ako jemné spresnenie (150–250 ms, ease-out), nikdy nie podmienka zobrazenia.

### 3.2 Čo zámerne nerobíme

Glass karty ako výplň sekcií (sklo iba na plávajúcich prvkoch, § 0), gradientové nadpisy, eyebrow labely, číslovanie sekcií, ikony pri nadpisoch, krémové „editoriálne“ pozadie so serifom, emoji, 3 rovnaké feature karty vedľa seba, cenníková tabuľka.

## 4. Tokeny

Iba tmavá téma (viď [Q-D1](#9-otvorené-otázky)). Hodnoty sa zapíšu do `:root` v `layout.css`, blok `.dark` sa zjednotí s `:root` alebo zmaže. Komponenty používajú výhradne tieto tokeny.

### 4.1 Farby

Odtieň neutrálnych farieb je jemne teplý (hue ~60), aby ladil s kameňom a drevom na fotkách. Nie je to béžová, je to grafit.

| Token                  | Hodnota (návrh)                    | Použitie                                                                 |
| ---------------------- | ---------------------------------- | ------------------------------------------------------------------------ |
| `--background`         | `oklch(0.17 0.006 60)`             | pozadie stránky (nie čistá čierna)                                       |
| `--surface` (nový)     | `oklch(0.21 0.006 60)`             | striedané sekcie, footer                                                 |
| `--card`               | `oklch(0.24 0.007 60)`             | dlaždice v mriežke, formulár                                             |
| `--grout` (nový)       | `oklch(0.30 0.006 60)`             | škára medzi dlaždicami, deliace čiary                                    |
| `--border`             | `oklch(1 0 0 / 10%)`               | rámik inputov                                                            |
| `--foreground`         | `oklch(0.96 0.004 60)`             | hlavný text (nie čistá biela)                                            |
| `--muted-foreground`   | `oklch(0.74 0.008 60)`             | sekundárny text, ≥ 4.5:1 na `--card`                                     |
| `--brand` (nový)       | `#3C65B1`                          | logo, plochy tlačidiel, aktívna škára. **Nie na malý text.**             |
| `--primary`            | `oklch(0.68 0.13 262)` ≈ `#6b97e8` | odkazy a akcentovaný text na tmavom (6.6:1 na pozadí, 5.7:1 na `--card`) |
| `--primary-foreground` | `oklch(0.98 0.005 262)`            | text na `--brand` ploche                                                 |
| `--success` (nový)     | z existujúcej zelenej              | potvrdenie odoslania dopytu                                              |
| `--destructive`        | ostáva                             | chyby formulára                                                          |

Primárne tlačidlo: pozadie `--brand`, text `--primary-foreground` (5.4:1; samotná `--brand` proti pozadiu 3.4:1, teda OK pre plochy a UI prvky). Hover: o 6 % svetlejšia `--brand`.

`chart-*` tokeny sa na webe nepoužívajú (nemáme grafy).

### 4.2 Typografia

Jedna rodina: **Roboto Variable** (už je v projekte; zmenu riešime v [Q-D2](#9-otvorené-otázky)).

| Úroveň                 | Mobil / desktop | Váha | Line-height | Tracking |
| ---------------------- | --------------- | ---- | ----------- | -------- |
| Display (hero `<h1>`)  | 40 / 72 px      | 700  | 1.05        | -0.02em  |
| H2 (sekcia)            | 28 / 40 px      | 700  | 1.15        | -0.015em |
| H3 (dlaždica, služba)  | 20 / 22 px      | 600  | 1.3         | -0.005em |
| Body                   | 16 / 18 px      | 400  | 1.6         | 0        |
| Small (lokalita, meta) | 14 / 14 px      | 400  | 1.5         | 0        |

- Max šírka odseku 65 znakov. Text zarovnaný vľavo, nikdy nie vycentrované viacriadkové odseky.
- Žiadny UPPERCASE okrem loga. Čísla v argumentoch („25+“, „30–40 %“) môžu byť Display veľkosti, to je jediná „ozdoba“ typografie.
- Pomlčky v UI texte: spojovník alebo en dash v rozsahoch (30–40 %), nie em dash.

### 4.3 Rozostupy a mriežka

- Škála: `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128` px (Tailwind `1 2 3 4 6 8 12 16 24 32`). Iné hodnoty nepoužívať.
- Vnútro dlaždice: 24 px (mobil) / 32 px (desktop).
- Medzi sekciami: 64 px (mobil) / 128 px (desktop). Medzi nadpisom sekcie a obsahom 24 / 32 px.
- Kontajner: max 1200 px, okraj 16 px (mobil) / 32 px (desktop).
- Mriežka 12 stĺpcov na desktope; cik-cak rytmus vzniká posunom obsahu medzi stĺpcami 1–7 a 6–12, nie zarovnaním kariet doľava/doprava.

### 4.4 Tvar a hĺbka

- `--radius`: 4 px (dlaždice, fotky), tlačidlá a inputy 4 px. Žiadne `rounded-3xl`.
- Tiene: žiadne. Hĺbka vzniká striedaním `--background` / `--surface` / `--card`, a v herei aj žiarou, parallaxom a zrnitosťou podľa § 4.6.
- **Sklo (2026-11-24):** jediná výnimka z plných plôch, recept a pravidlá v § 0 „Sklo“. Realizácia čisto v CSS (`backdrop-filter`), žiadny JS ani WebGL. Knižnica **svelte-fluid** (WebGL2 simulácia tekutín, `glass` prop s refrakciou) sa zámerne nepoužíva: pridá WebGL kontext a JS na každú plochu, efekt je výrazný (proti „tichému“ smeru § 3.1), SSR a reduced motion nie sú pri hlavných komponentoch zdokumentované a projekt je mladý (verzia 1.x s meniacim sa API). Zo svelte-fluid.dev si berieme iba vzor navigácie.

### 4.5 Pohyb

- Trvanie 150–250 ms, `ease-out`. Hover na fotke v mriežke galérie: fotka `scale(1.03)` + škára prejde do `--brand`.
- **Úprava 2026-11-24:** tokeny pohybu sú v `layout.css` (`--ease-out-expo`, `--ease-spring`, animácie `rise`, `rise-fade`, `fade`, 0.9 s). Vstup heroa: `h1` a prvé dve fotky koláže sa iba posunú o 16 px (bez priehľadnosti kvôli LCP), úvodná veta a ďalšie fotky sa navyše objavia, postupne o 120–600 ms.
- Vstup sekcie pri scrolle: posun 12 px + `opacity 0 → 1` za 0.7 s cez attachment `reveal` (zoznamy postupne o 60–80 ms). Skryje iba JS, iba prvky pod okrajom obrazovky a iba pri `prefers-reduced-motion: no-preference`. Východzí stav v CSS je **viditeľný**.
- Typografia a rozostupy sú plynulé (`clamp()`, 320–1440 px). Display 36 → 96 px, statement 36 → 64 px, heading 30 → 40 px.
- Hero fotka: statická (rozhodnutie [Q-D3](#9-otvorené-otázky)). Ak ostane prelínanie, tak crossfade 600 ms, interval ≥ 7 s, tlačidlo pauzy a pri reduced motion iba prvá fotka.

### 4.6 Hĺbka a sklo (2026-11-24)

**Problém:** hero pôsobí ploché. Pozadie je jedna grafitová plocha, fotky na nej ležia ako vystrihnuté a sklo na navigácii nie je vidieť, lebo za ním nie je čo rozmazať. Riešením je hĺbka, nie 3D. Všetko iba CSS, bez JS knižníc a WebGL (three.js, threlte, svelte-fluid sa nepoužívajú). Fotka ostáva hlavným obsahom.

1. **Sklo na fotkách koláže.** Na jednej fotke glass pill s popisom fotky (napr. „Petržalka · veľkoformát 120×260“), na druhej glass CTA „Nezáväzná cenová ponuka“. Obe cez `GlassPanel`. Popis je z DB (popis fotky), nie natvrdo.
2. **Svetelná hrana skla** (doplnok receptu v § 0 „Sklo“): na hornej hrane jemný svetlý lineárny gradient (biela 12 % → 0 %) a vnútorný highlight `inset 0 1px 0 oklch(1 0 0 / 8%)`. Nie je to tieň, je to odlesk hrany. Odlišuje „sklo“ od „rozmazaného boxu“. Hodnoty ako tokeny (`--glass-edge`, `--glass-highlight`) v `layout.css`.
3. **Žiara značky za heroom.** Rozmazaný radiálny gradient z `--brand` s nízkou intenzitou (cca 15–20 %) za nadpisom a koláže, bez animácie. Dáva pozadiu hĺbku a sklu navigácie niečo na rozmazanie. Kontrast textu nad žiarou ostáva ≥ 4.5:1.
4. **Parallax koláže.** Fotky koláže sa pri scrolle posúvajú rôznou rýchlosťou (rozdiel max. 40–80 px) cez `animation-timeline: view()` v `@supports` a iba pod `motion-safe:`. Bez podpory ostáva koláž statická.
5. **Jemný tilt pri hoveri.** Fotka koláže a karta galérie sa natočí o 2–4° v `perspective` podľa polohy kurzora. Iba `@media (hover: hover) and (pointer: fine)` a `prefers-reduced-motion: no-preference`. Implementácia ako attachment (`src/lib/attachments/`), bez knižnice, s návratom do pokoja pri opustení. **Schválené 2026-11-24:** koláž a galéria, cez prop `tilt` na `PhotoTile`.
6. **Zrnitosť (grain).** Jemná SVG textúra šumu (`feTurbulence`) cez celé pozadie, opacity 3–5 %, `pointer-events: none`, bez animácie. Plochá sivá tak pôsobí ako materiál (kameň, betón). **Schválené 2026-11-24:** atóm `Grain` v layoute, pod obsahom (len holé pozadie), na svetlom podklade `mix-blend-multiply` 5 %.

**Kompozícia heroa (zistené zo screenshotu 2026-11-24):**

- Prázdne miesto vpravo od nadpisu: koláž má na desktope začať vyššie, aby prvá fotka siahala vedľa nadpisu a hero tvoril jeden celok, nie dve poschodia.
- Prekrytie fotiek musí byť zámerné: max. 2 fotky sa prekrývajú, prekrytie ≤ 25 % plochy menšej fotky, tvár/hlavný detail fotky sa nezakrýva. Orezanie okrajom obrazovky iba na jednej strane.
- Na koláži musí byť CTA podľa § 0 „Hero“ (bod 1 vyššie).

**Priorita:** 1 + 2 + 3 + 4 sú jeden celok (hĺbka + viditeľné sklo). 5 a 6 sú doplnok, pred zaradením overiť prototypom na samostatnej route.

## 5. Komponenty

Každý blok, ktorý sa opakuje, je jeden komponent (`CLAUDE.md`). Texty z `src/lib/content/*`.

| Komponent        | Umiestnenie | Popis a stavy                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ---------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SiteHeader`     | organism    | Desktop: logo (grafika + „BKS“) vľavo, 5 textových odkazov bez ikon, vpravo primárne tlačidlo „Cenová ponuka“. Nad hero priehľadná, po scrolle `--background/90` + blur. Aktívna položka: 2 px čiara pod textom v `--brand` (pôvodný crossfade pill môže ostať ako posun čiary). Mobil: logo, tlačidlo „Zavolať“ (`tel:`), tlačidlo menu (44×44) → sheet s odkazmi pod sebou (shadcn `Sheet`).                                                                                                                                                        |
| `Hero`           | organism    | **Prepracované 2026-11-24 podľa guymoorhouse.com:** veľký `<h1>` slogan (display typografia, 2–3 riadky) na tmavom pozadí, pod ním koláž dlaždíc rôznych veľkostí, posunutých a presahujúcich okraj. Najväčšia dlaždica je hlavná fotka, ostatné sú pripnuté fotky. Text nikdy neleží na fotke. Pôvodný návrh (fotka cez celú šírku) je zrušený. Pod nadpisom: pod ním 1 veta o pôsobnosti, primárne tlačidlo + sekundárny textový odkaz „Pozrieť galériu“. Fotka je hlavná fotka z vzhľadu (jedna, statická). Na mobile text pod fotkou, nie cez ňu. |
| `FactStrip`      | molecule    | 3–4 fakty v rade oddelené škárou: veľké číslo + krátky popis („25+ rokov“, „30–40 % zľava na materiál“, „Cenová ponuka zdarma“). Nahrádza zoznamy „Prečo my“.                                                                                                                                                                                                                                                                                                                                                                                         |
| `TileGrid`       | atom        | Mriežka so škárou 2 px (`gap-0.5 bg-grout`). Používajú ju služby aj galéria. Props: `columns` (mobil 1, tablet 2, desktop 3–4), snippet pre dlaždicu.                                                                                                                                                                                                                                                                                                                                                                                                 |
| `ServiceTile`    | molecule    | Nadpis služby + 1 veta. Voliteľne malá fotka. Bez ikon a bez odznakov. Dlhý názov sa zalomí, nesmie pretiecť.                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `GalleryPhoto`   | molecule    | Fotka 4:3 v mriežke so škárou, bez textu pod ňou. Celá dlaždica je tlačidlo, ktoré otvorí `Lightbox`. Alt = popis fotky.                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `SectionHeading` | atom        | `<h2>` + voliteľný 1-riadkový popis + voliteľný textový odkaz vpravo („Celá galéria“). Bez eyebrow.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `CtaBand`        | organism    | Pás na `--surface`: nadpis „Plánujete kúpeľňu alebo rekonštrukciu?“, 1 veta, primárne tlačidlo + telefón ako odkaz. Na konci každej verejnej stránky okrem `/kontakt`.                                                                                                                                                                                                                                                                                                                                                                                |
| `SiteFooter`     | organism    | Logo, kontakt (telefón, e-mail), pôsobnosť, odkazy na FB/IG (text, nie ikony bez popisu), odkaz na ochranu osobných údajov, rok.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `ContactForm`    | organism    | Polia podľa SPEC § 7. Label nad poľom, výška inputu 48 px, chyba pod poľom v `--destructive` s ikonou. Stavy viď § 7.                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `Lightbox`       | organism    | Klik na fotku v galérii (aj na úvode) otvorí fullscreen prehliadač s popisom fotky, šípky a swipe cez celú galériu, `Esc` zavrie, focus trap.                                                                                                                                                                                                                                                                                                                                                                                                         |

Na vyradenie: `atoms/Carousel.svelte` (demo s 3D rotáciou a natvrdo zapísanými farbami), triedy `.cardNormalize*`, `textsPaterns.ts` (presun do `content/`).

## 6. Stránky

> **Viacstránkový web, nie one-page/SPA.** Starý web bol jedna stránka s kotvami (`/#gallery`, `/#contact`). Nový má samostatné stránky s vlastnou URL, titulkom a obsahom: `/`, `/o-nas`, `/sluzby`, `/galeria`, `/kontakt`. Navigácia vedie na stránky, nie na kotvy. Domov je rozcestník s ukážkou z každej časti a odkazmi „Celá galéria“ a „Všetky služby“, nie celý web na jednom scrolle. Koncepty (§ 10) sa preto kreslia ako Domov plus aspoň jedna podstránka (Galéria) v rovnakom layoute s hlavičkou a pätičkou.

### 6.1 Domov `/`

1. `Hero`: slogan „Obkladačské práce aj pre tých najnáročnejších.“ + pôsobnosť + CTA.
2. `FactStrip`: 25+ rokov, materiál so zľavou 30–40 %, cenová ponuka zdarma, dovoz materiálu.
3. **Ukážka práce**: `SectionHeading` + `TileGrid` s prvými 8 `GalleryPhoto` v poradí galérie (pripnuté, potom najnovšie), odkaz „Celá galéria“. Prvá fotka na desktope môže byť dvojnásobná (2×2), aby mriežka nebola symetrická stena.
4. **Služby**: `SectionHeading` vľavo (stĺpce 1–4), `TileGrid` 2 stĺpce vpravo (stĺpce 5–12) so 7 službami. Doplnkové služby ako jednoduchý zoznam pod mriežkou.
5. **Prístup**: krátky text o ľudskom prístupe a citu pre detail (2–3 vety, z „Prečo my“) vedľa jednej veľkej fotky detailu (Jolly hrana, škára). Cik-cak: text vľavo, fotka vpravo.
6. `CtaBand`.

### 6.2 Služby `/sluzby`

`h1` + úvodná veta, `TileGrid` so službami (každá s názvom a 1–2 vetami, bez fotky), blok „Čo ešte vybavíme“ (doplnkové služby), `CtaBand`.

### 6.3 Galéria `/galeria`

- `h1` + úvodná veta, `TileGrid` so všetkými `GalleryPhoto` (4 stĺpce desktop, 2 mobil), najprv pripnuté, potom od najnovšej. Bez filtrov a bez podstránok.
- Klik otvorí `Lightbox`. Pri veľkom počte fotiek sa ďalšie načítavajú po dávkach (tlačidlo „Zobraziť ďalšie“, funguje aj bez JS cez `?strana=`).
- Na konci `CtaBand`.

### 6.4 O nás `/o-nas`

Text o firme v jednom stĺpci (max 65 znakov) striedaný s 2 fotkami z galérie; `FactStrip`; `CtaBand`.

### 6.5 Kontakt `/kontakt`

Desktop: dva stĺpce. Vľavo `h1`, telefón a e-mail (veľko, klikateľné), pôsobnosť, sociálne siete. Vpravo `ContactForm` na `--card`. Mobil: najprv tlačidlá „Zavolať“ a „Napísať e-mail“, potom formulár.

## 7. Stavy

| Situácia                             | Riešenie                                                                                                                                                          |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Prázdna galéria                      | Domov: sekcia „Ukážka práce“ sa nezobrazí. `/galeria`: veta „Fotky práve dopĺňame.“ + CTA na kontakt.                                                             |
| Menej ako 8 fotiek                   | Úvod ukáže toľko, koľko ich je; mriežka sa neroztiahne prázdnymi dlaždicami.                                                                                      |
| Načítavanie fotiek                   | Rezervovaný pomer strán (4:3) a plocha `--card`, `loading="lazy"` mimo prvej obrazovky, žiadne skeleton animácie.                                                 |
| Fotka sa nenačíta                    | Plocha `--card` s popisom fotky (ak je), dlaždica ostáva klikateľná.                                                                                              |
| Formulár: odosiela sa                | Tlačidlo zablokované, text „Odosielam…“, spinner 16 px.                                                                                                           |
| Formulár: chyba poľa                 | Správa pod poľom, focus na prvé chybné pole, zadané údaje ostanú.                                                                                                 |
| Formulár: chyba servera / rate-limit | Hlásenie nad tlačidlom + telefón ako alternatíva.                                                                                                                 |
| Formulár: odoslané                   | Formulár sa nahradí potvrdením („Ďakujeme, ozveme sa do …“) so zelenou ikonou.                                                                                    |
| Dlhé texty                           | Popis fotky v lightboxe max 2 riadky, názov služby sa zalomí. Testovať s „Rekonštrukcia kúpeľne a WC v rodinnom dome, veľkoformát 120×280, Bratislava-Petržalka“. |
| 404 / chyba                          | Jednoduchá stránka v rovnakom layoute s odkazmi na galériu a kontakt.                                                                                             |

## 8. Prístupnosť, SEO a výkon (dizajnové požiadavky)

- Kontrast textu ≥ 4.5:1, veľkého textu a UI prvkov ≥ 3:1. Modrú `--brand` nepoužívať na text menší ako 24 px.
- Klikateľné plochy ≥ 44×44 px, bežný text ≥ 16 px, žiadne horizontálne pretekanie od 320 px.
- Jeden `<h1>` na stránku, `lang="sk"`, zmysluplné `alt` (z alt textu fotky).
- Všetok obsah viditeľný bez JS. `prefers-reduced-motion` vypne všetky prechody okrem zmeny farby.
- Viditeľný focus: 2 px outline `--primary` s odsadením 2 px.
- Hero fotka: `<picture>` s WebP `srcset` (mobil 800 px, desktop 1600/2000 px), `fetchpriority="high"`, bez lazy. Ostatné fotky `srcset` 400/1200 px podľa Q11.

## 9. Otvorené otázky

Každá má navrhnutý default. Ak nepríde iná odpoveď, pracuje sa s defaultom.

| #    | Otázka                                                      | Default                                                                                                                                                   |
| ---- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Q-D1 | Iba tmavá téma, alebo aj svetlá?                            | **Rozhodnuté:** iba tmavá (grafit podľa § 0). **Zmenené 2026-11-24:** iba svetlá (teplý kameň podľa § 0); z guymoorhouse.com sa berie layout, nie farby.  |
| Q-D2 | Ostáva Roboto?                                              | **Rozhodnuté 2026-11-24:** nie, písmo je **Manrope**.                                                                                                     |
| Q-D3 | ~~Hero: jedna statická fotka, alebo prelínanie viacerých?~~ | **Rozhodnuté:** jedna statická hlavná fotka, majiteľ ju mení vo vzhľade.                                                                                  |
| Q-D4 | Sú `desktopWall1/2.jpg` vlastná práca, alebo fotobanka?     | **Rozhodnuté:** pôsobia ako fotobanka, nepoužívajú sa. Koncepty a seed používajú vlastné fotky (`sliderShow/*.jpg` zo starého webu, v `static/koncept/`). |
| Q-D5 | Primárna akcia: formulár, alebo telefón?                    | **Rozhodnuté:** „Cenová ponuka“ (formulár), na mobile v lište „Zavolať“.                                                                                  |
| Q-D6 | Zachovať animovanú „pill“ v navigácii?                      | **Rozhodnuté 2026-11-24:** áno, jedna posúvajúca sa pill plocha (§ 0). Zmenené v ten istý deň na posúvajúcu sa 2 px čiaru (redakčná lišta).               |
| Q-D7 | Motív škáry?                                                | **Rozhodnuté 2026-11-24:** škára sa vypúšťa (§ 0). Logo ostáva jediné miesto s kosoštvorcom.                                                              |

## 10. Postup

Smer ešte nie je schválený, preto:

1. **Schválenie tejto špecifikácie** a odpovede na Q-D1 až Q-D7.
2. **3 statické koncepty domovskej stránky** s rovnakým reálnym obsahom (slogan, fakty, 7 služieb, 8 fotiek zo `sliderShow`), mobil aj desktop:
   - **A „Showroom“**: tento dokument tak, ako je napísaný (hero fotka, plné tmavé plochy, škárová mriežka).
   - **B „Mozaika“**: galéria ako hero. Stránka sa otvára mriežkou fotiek so škárou, slogan a CTA v jednej dlaždici mozaiky. Najsilnejšie pre cieľ „ukázať prácu“.
   - **C „Technický list“**: menej fotiek, viac typografie a faktov. Veľké čísla, služby ako technický zoznam s rozmermi (160×320 cm, Jolly 45°), fotky ako menšie dôkazy. Najsilnejšie pre dôveryhodnosť remesla.
3. Výber konceptu (alebo kombinácie) → úprava tokenov v `layout.css` → komponenty z § 5 → stránky.
4. Max 2–3 kolá build → screenshot (390 a 1440 px) → kritika → oprava najslabšieho miesta. Animácie až po schválení statických screenov.

## 11. Akceptačné kritériá

- [ ] Žiadna natvrdo zapísaná farba v `src/routes` a `src/lib/components` mimo `ui/`.
- [ ] Na domovskej stránke je viditeľná ukážka galérie (ak je v galérii aspoň jedna fotka).
- [ ] Jedna primárna akcia na obrazovku, vždy rovnako vyzerajúca.
- [ ] Navigácia funguje na 320–430 px bez pretečenia, menu ovládateľné klávesnicou.
- [ ] Všetky texty spĺňajú WCAG AA (overené nástrojom).
- [ ] Stránka s vypnutým JS zobrazí celý obsah.
- [ ] `prefers-reduced-motion: reduce` vypne pohyb.
- [ ] Nič z ban listu (§ 3.2) na žiadnej stránke.
- [ ] Skóre zhody s vybraným konceptom ≥ 8/10 v layoute, spacingu, typografii, hierarchii a farbách.
