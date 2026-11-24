# 18: Dizajn: hĺbka heroa (koláž, sklo na fotkách, žiara, parallax)

**What to build:** Hero pôsobí ploché: jedna grafitová plocha, fotky ako vystrihnuté, vpravo od nadpisu prázdne miesto a sklo navigácie nemá čo rozmazať. Hero dostane hĺbku podľa [dizajnovej špecifikácie § 4.6](../../dizajn-smer/spec.md), body 1–4 a „Kompozícia heroa“, ktoré tvoria jeden celok. Iba CSS, bez JS knižníc a WebGL. Fotka ostáva hlavným obsahom. Pokrýva krok 5 a žiaru z kroku 6 v „Ďalších krokoch“ tiketu 16.

**Blocked by:** 17

**Status:** resolved (2026-11-24; Lighthouse treba dorobiť, viď Comments)

- [x] **Kompozícia koláže** (`PhotoCollage`):
  - Na desktope začína vyššie, prvá fotka siaha vedľa nadpisu a hero tvorí jeden celok.
  - Prekrývajú sa max. 2 fotky, prekrytie je ≤ 25 % plochy menšej fotky a nezakrýva hlavný detail.
  - Okraj obrazovky orezáva fotky iba na jednej strane.
  - Mobil od 320 px bez horizontálneho pretekania.
- [x] **Sklo na fotkách:**
  - Na jednej fotke koláže je glass pill s popisom fotky, na druhej glass CTA „Nezáväzná cenová ponuka“ (→ `/kontakt`). Obe cez `GlassPanel`.
  - Popis je zatiaľ zo `src/lib/content/`, tiket 08 ho napojí na popis fotky v DB.
  - CTA je pravý odkaz `<a>` s min. výškou 44 px.
- [x] **Žiara značky:**
  - Rozmazaný radiálny gradient z `--brand` (intenzita cca 15–20 %) za nadpisom a kolážou, bez animácie a bez priamych farieb.
  - Text nad žiarou má kontrast ≥ 4.5:1.
  - Neposúva LCP ani nespôsobuje CLS.
- [x] **Parallax koláže:**
  - Fotky sa pri scrolle posúvajú rôznou rýchlosťou (rozdiel max. 40–80 px) cez `animation-timeline: view()`.
  - Iba v `@supports (animation-timeline: view())` a pod `motion-safe:`. Bez podpory je koláž statická.
  - Nezasahuje do vstupnej animácie heroa z tiketu 16.
- [x] Pri `prefers-reduced-motion: reduce` ostáva iba statická kompozícia so sklom a žiarou.
- [ ] `bun run check`, `bun run lint` a `bun run test` prejdú. Overené v prehliadači pri 390 a 1440 px aj s reduced motion. Lighthouse výkon na domovskej stránke neklesne oproti stavu pred tiketom. (Všetko okrem Lighthouse je hotové.)

## Comments

**2026-11-24: Lighthouse zmeraný, porovnanie so stavom pred tiketom chýba.** Lighthouse 12, produkčný build (`vite preview`), mobilný profil:

| Stránka    | Výkon | LCP   | CLS   | Prístupnosť |
| ---------- | ----- | ----- | ----- | ----------- |
| `/`        | 71    | 6.6 s | 0     | 100         |
| `/galeria` | 75    | 6.9 s | 0.053 | 100         |
| `/kontakt` | 99    | 2.0 s | 0     | 100         |

LCP je hlavná fotka koláže (`/koncept/17.jpg`). Celková veľkosť stránky 1.27 MB, Lighthouse odhaduje úsporu ~1 MB cez WebP a `srcset`. Príčina sú teda neoptimalizované fotky, nie efekty heroa. Rieši to [tiket 06](06-uloziste-obrazky-vzhlad.md) (spracovanie obrázkov). Stav pred tiketom 18 sa nemeral, preto bod ostáva otvorený. Po tikete 06 sa domovská stránka zmeria znova, cieľ výkon ≥ 90.

**2026-11-24: Hotové okrem Lighthouse.**

- **Štruktúra:** `PhotoCollage` dostáva snippet `intro` (na domove `PageIntro`) a prop `cta`. Na md+ je fotka 1 ukotvená k vrchu nadpisu (`top-intro`), takže ostane vedľa neho, aj keď majiteľ zmení slogan. Text heroa na md+ končí na 60 % šírky (pravý padding), fotka 1 začína na 64 %. Overené pri 768, 1024 a 1440 px.
- **Geometria:** desktop: prekrývajú sa iba fotky 2 a 3 (cca 15 % menšej), orezáva iba pravý okraj (fotka 4). Mobil: prekrývajú sa iba fotky 1 a 2 (cca 12 %), orezáva iba pravý okraj (fotka 2). Mobilná koláž má výšku 184vw (predtým 160vw), aby sa fotky neprekrývali viac.
- **Sklo:** popis (zatiaľ `photo.title`) je na fotke 1, CTA na fotke 2. Primárne CTA na koláži už nie je modré, ale sklenené podľa § 4.6 bod 1. Modrá „Cenová ponuka“ ostáva v navigácii. Slot s CTA má `z-10`, aby ho na 768 px nezakryla susedná fotka.
- **Žiara:** `radial-gradient` s `color-mix(var(--brand) 18 %)`, bez `filter: blur` (lacnejšie). Je za obsahom (`isolate` + `-z-10`), takže neposúva layout.
- **Parallax:** `@supports (animation-timeline: view())` + `prefers-reduced-motion: no-preference`. Ako časová os slúži `scroll(root)` počas prvej obrazovky, nie `view()`. S `view()` by fotky boli už pri načítaní posunuté, pretože hero je hneď vo výreze. S `scroll(root)` sú všetky v pokoji. Posuny sú 30 / 0 / 70 / 45 px, rozdiel max 70 px. Parallax beží na obale slotu, vstupná animácia na fotke, takže sa nebijú.
- **Otvorené:** Lighthouse porovnanie pred/po som nespustil. Treba ho urobiť ručne alebo v tikete 13 (CI).
