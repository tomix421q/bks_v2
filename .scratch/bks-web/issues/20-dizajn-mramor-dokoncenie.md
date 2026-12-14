# 20: Dizajn: smer Mramor

**What to build:** Dizajnová špecifikácia § M (`.scratch/dizajn-smer/spec.md`, zmazaná 2026-12-14, text je v histórii gitu). Domovská stránka, hlavička, pätička a formulár už sú v jazyku Mramor. Zvyšné stránky ho iba preberajú cez tlačidlá a karty. Tento tiket ich dotiahne podľa dizajnového review a overí, že luxusný vzhľad neškodí výkonu ani prístupnosti. Je to jediný dizajnový tiket: hotové tikety 14–19 sú zlúčené do sekcie [História](#história-tikety-1419) nižšie.

**Blocked by:** —

**Status:** wontfix

> **2026-12-14:** nahradené smerom Lesk ([špecifikácia](../../dizajn-lesk/spec.md)). Body, ktoré ostávajú v platnosti (Lighthouse, kontrast, steny bez dier), sú v novej špecifikácii.

### Dávka 1 (hotová 2026-11-24)

- [x] Akcent na poslednom slove `h1` a veľkých nadpisov sekcií: Manrope Light v zafírovej (serif Tomáš zamietol). Jednoslovné nadpisy akcent nemajú.
- [x] Čísla faktov a telefón väčšie, v Manrope Light.
- [x] Karty služieb bez čísiel 01–07, parameter ako veľký údaj v Manrope Light namiesto šedého štítka. Prvá, široká karta má väčší názov.
- [x] Výraznejší spotlight na `GlassCard` a svetelná hrana najbližšie ku kurzoru.
- [x] Fotky v tenkom mliečnom ráme (passepartout).
- [x] Pätička: výzva s akcentom vľavo, kontakty vpravo. Kontakt aj pätička používajú jeden organizmus `ContactDetails`.
- [x] Mobil: tlačidlá v hero majú rovnakú šírku, štítok nad nadpisom sa nezalamuje.

### Zostáva

- [ ] O nás, Služby, Galéria a Kontakt sú v rovnakom jazyku ako domov. Horná časť podstránok nemá prázdne miesto (~150 px) medzi úvodom a obsahom. Markup sa nekopíruje.
- [ ] Lighthouse na mobile (domov, galéria): výkon ≥ 90, CLS < 0.1. Posledné meranie (pred Mramorom) bolo 71 / 75, LCP brzdia neoptimalizované fotky, viď História a [tiket 06](06-uloziste-obrazky-vzhlad.md). Ak plávajúce škvrny alebo plochy s `backdrop-filter` stoja snímky, na mobile ich stlmiť alebo zastaviť.- [ ] Kontrast textu na `glass` a `glass-strong` je nameraný v prehliadači nad najsvetlejšou fotkou a najsvetlejšou škvrnou (≥ 4.5:1), aj neaktívne odkazy navigácie (`text-muted-foreground`). Výsledok je zapísaný v Comments. Staré merania platili pre recept so 85 % výplňou, Mramor ho zmenil.
- [ ] `CountUp` číta čítačka obrazovky iba ako konečnú hodnotu (meniace sa čísla sú `aria-hidden`).
- [ ] Galéria: osirelý posledný riadok vyplniť (napr. karta „Máte podobný projekt?“).
- [ ] Služby, „Vybavíme aj“: z obyčajného zoznamu spraviť riadky s hairline alebo sklenený pás.
- [ ] Na mobile znížiť výšku kariet služieb, ak sú stále zbytočne vysoké.

### Backlog z review (rozhodnúť, či samostatný tiket)

- Hero koláž s jasnou kompozíciou na mriežke, jedna fotka prekrytá sklenenou kartou „25 rokov“.
- Kľúčová veta, ktorá sa pri scrolle „rozsvieti“ po slovách (CSS `animation-timeline: view()`, bez JS, plný text bez podpory).
- Jemné mramorové žilky ako oddeľovače sekcií namiesto veľkých prázdnych medzier.
- Popis pod fotkou v štýle výstavy („N° 03 – …“).
- Horizontálna stena fotiek v sekcii Ukážka práce (scroll-snap, ovládanie klávesnicou).
- Prechod fotky z mriežky do lightboxu cez View Transitions (až s tiketom 09).

**Čo nerobiť:** kurzorové efekty, ďalšie nekonečné animácie, ďalšie farby, preloader, gradientové nadpisy všade, ikony pri službách, `blur` skla nad 22 px.

## História (tikety 14–19)

Všetky boli hotové 2026-11-24. Rozhodnutia boli v dizajnovej špecifikácii Mramoru (zmazaná 2026-12-14), detaily sú v git histórii.

- **14 – koncepty:** z konceptov A–D vyhral D (redakčný štýl podľa guymoorhouse.com). Písmo Manrope, škára ako motív vypadla, žiadna fotka cez celú šírku, hero = veľký nadpis a koláž. Na mobile si návštevník prepne galériu 1 ⇄ 2 stĺpce.
- **15 – prenesenie konceptu D:** tokeny v téme, žiadne natvrdo zapísané farby, prechod na svetlú tému. Lighthouse prístupnosť 100 na `/`, `/kontakt`, `/galeria`.
- **16 – plynulá typografia a pohyb:** fluid tokeny cez `clamp()` (`text-display` 36→96 px, `text-statement`, `text-heading`, `text-lead`, `text-phone`, rozostupy `section`, `intro`, `stack`), tokeny pohybu (`--ease-out-expo`, `--ease-spring`, `rise`, `fade`), CSS vstup heroa bez straty priehľadnosti `h1` (LCP), attachment `reveal`, crossfade stránok cez View Transitions, ručný FLIP pri prepnutí mriežky galérie.
- **17 – GlassPanel:** jeden atóm so sklom, bez podpory `backdrop-filter` je plocha plná. V Mramore recept prešiel do utilít `glass` / `glass-strong` v `layout.css`.
- **18 – hĺbka heroa:** koláž ukotvená k nadpisu, sklo na fotkách, žiara značky, parallax cez `scroll(root)` (nie `view()`, inak by fotky boli posunuté už pri načítaní). Lighthouse (mobil, produkčný build): `/` 71 (LCP 6.6 s), `/galeria` 75 (LCP 6.9 s, CLS 0.053), `/kontakt` 99. Príčina sú fotky bez WebP a `srcset` (~1 MB úspory), nie efekty.
- **19 – tilt a zrnitosť:** attachment `tilt` (max. 3°, iba jemný ukazovateľ a bez reduced motion) na koláži a kartách galérie, statická SVG zrnitosť `Grain` pod obsahom.

## Comments

**2026-11-24 (agent): dávka 1.** Utility `type-accent` (akcentové slovo) a `text-figure` (veľké čísla) sú v `layout.css`. Pôvodne používali Instrument Serif; Tomáš porovnal 7 variantov (serify Cormorant, Fraunces, Newsreader, Bodoni aj bez serifu) a vybral bez serifu: Manrope Light (300), font `@fontsource/instrument-serif` je odobratý. Akcent sa nevolá `text-accent`, lebo to je farebná utilita shadcn tokenu `accent` a farbu by prepísala. `SplitHeading` má prop `animate` (nadpisy pod záhybom animuje `Reveal` sekcie). Pravý stĺpec pätičky je lokálne prázdny, lebo v DB chýba telefón a e-mail; s údajmi sa vyplní.

**2026-11-24 (agent): dizajnové review „Kurátor“.** Celkový dojem: smer sedí, typografia nesie väčšinu luxusu. Chýbalo „wow“ miesto, druhý hlas v písme a prezentácia fotiek. Lacné detaily: prázdna pätička a kontakt, nekonzistentné nadpisy podstránok, čísla 01–07 a šedé štítky na kartách služieb, osirelý riadok galérie, nevýrazný zoznam „Vybavíme aj“. Tomáš súhlasil so všetkými návrhmi; prvá dávka je hotová, zvyšok je vyššie.

**2026-11-24 (agent):** Mramor je prenesený do `feat/01-zaklad`. Atómy: `Button`, `GlassCard`, `Reveal`, `SplitHeading`, `Eyebrow`, `SectionHeader`, `CountUp`, `MarbleBackdrop`; attachmenty `magnetic.ts`, `spotlight.ts`. `Pill` je zmazaný a nahradený `Button`. Na `feat/03-prihlasenie`: aj admin používa `Button`, `MarbleBackdrop` je iba v `(web)/+layout.svelte` a štýl polí je spoločný (`atoms/field.ts`) pre kontaktný formulár aj admin.
