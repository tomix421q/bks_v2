# 20: Dizajn: dokončenie smeru Mramor

**What to build:** [Dizajnová špecifikácia § M](../../dizajn-smer/spec.md). Domovská stránka, hlavička, pätička a formulár už sú v jazyku Mramor. Zvyšné stránky ho iba preberajú cez tlačidlá a karty. Tento tiket ich dotiahne podľa dizajnového review a overí, že luxusný vzhľad neškodí výkonu ani prístupnosti.

**Blocked by:** —

**Status:** ready-for-agent

### Dávka 1 (hotová 2026-11-24)

- [x] Druhé písmo na akcent: Instrument Serif (kurzíva) na poslednom slove `h1` a veľkých nadpisov sekcií. Jednoslovné nadpisy akcent nemajú.
- [x] Čísla faktov a telefón v patkovom písme, väčšie.
- [x] Karty služieb bez čísiel 01–07, parameter ako veľký údaj v patkovom písme namiesto šedého štítka. Prvá, široká karta má väčší názov.
- [x] Výraznejší spotlight na `GlassCard` a svetelná hrana najbližšie ku kurzoru.
- [x] Fotky v tenkom mliečnom ráme (passepartout).
- [x] Pätička: výzva so serifovým akcentom vľavo, kontakty vpravo. Kontakt aj pätička používajú jeden organizmus `ContactDetails`.
- [x] Mobil: tlačidlá v hero majú rovnakú šírku, štítok nad nadpisom sa nezalamuje.

### Zostáva

- [ ] O nás, Služby, Galéria a Kontakt sú v rovnakom jazyku ako domov. Horná časť podstránok nemá prázdne miesto (~150 px) medzi úvodom a obsahom. Markup sa nekopíruje.
- [ ] Lighthouse na mobile (domov, galéria): výkon ≥ 90, CLS < 0.1. Ak plávajúce škvrny alebo plochy s `backdrop-filter` stoja snímky, na mobile ich stlmiť alebo zastaviť. Overiť aj váhu Instrument Serif (načíta sa iba `latin` a `latin-ext` podľa `unicode-range`).
- [ ] Kontrast textu na `glass` a `glass-strong` je nameraný v prehliadači nad najsvetlejšou fotkou a najsvetlejšou škvrnou (≥ 4.5:1). Výsledok je zapísaný v Comments.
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

## Comments

**2026-11-24 (agent): dávka 1.** Utility `type-accent` (serif kurzíva) a `text-figure` (serif čísla) sú v `layout.css`. Akcent sa nevolá `text-accent`, lebo to je farebná utilita shadcn tokenu `accent` a farbu by prepísala. `SplitHeading` má prop `animate` (nadpisy pod záhybom animuje `Reveal` sekcie). Pravý stĺpec pätičky je lokálne prázdny, lebo v DB chýba telefón a e-mail; s údajmi sa vyplní.

**2026-11-24 (agent): dizajnové review „Kurátor“.** Celkový dojem: smer sedí, typografia nesie väčšinu luxusu. Chýbalo „wow“ miesto, druhý hlas v písme a prezentácia fotiek. Lacné detaily: prázdna pätička a kontakt, nekonzistentné nadpisy podstránok, čísla 01–07 a šedé štítky na kartách služieb, osirelý riadok galérie, nevýrazný zoznam „Vybavíme aj“. Tomáš súhlasil so všetkými návrhmi; prvá dávka je hotová, zvyšok je vyššie.

**2026-11-24 (agent):** Mramor je prenesený do `feat/01-zaklad`. Atómy: `Button`, `GlassCard`, `Reveal`, `SplitHeading`, `Eyebrow`, `SectionHeader`, `CountUp`, `MarbleBackdrop`; attachmenty `magnetic.ts`, `spotlight.ts`. `Pill` je zmazaný a nahradený `Button`.
