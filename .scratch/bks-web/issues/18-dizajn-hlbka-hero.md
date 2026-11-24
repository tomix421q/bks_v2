# 18: Dizajn: hĺbka heroa (koláž, sklo na fotkách, žiara, parallax)

**What to build:** Hero pôsobí ploché: jedna grafitová plocha, fotky ako vystrihnuté, vpravo od nadpisu prázdne miesto a sklo navigácie nemá čo rozmazať. Hero dostane hĺbku podľa [dizajnovej špecifikácie § 4.6](../../dizajn-smer/spec.md), body 1–4 a „Kompozícia heroa“, ktoré tvoria jeden celok. Iba CSS, bez JS knižníc a WebGL. Fotka ostáva hlavným obsahom. Pokrýva krok 5 a žiaru z kroku 6 v „Ďalších krokoch“ tiketu 16.

**Blocked by:** 17

**Status:** ready-for-agent

- [ ] **Kompozícia koláže** (`PhotoCollage`):
  - Na desktope začína vyššie, prvá fotka siaha vedľa nadpisu a hero tvorí jeden celok.
  - Prekrývajú sa max. 2 fotky, prekrytie je ≤ 25 % plochy menšej fotky a nezakrýva hlavný detail.
  - Okraj obrazovky orezáva fotky iba na jednej strane.
  - Mobil od 320 px bez horizontálneho pretekania.
- [ ] **Sklo na fotkách:**
  - Na jednej fotke koláže je glass pill s popisom fotky, na druhej glass CTA „Nezáväzná cenová ponuka“ (→ `/kontakt`). Obe cez `GlassPanel`.
  - Popis je zatiaľ zo `src/lib/content/`, tiket 08 ho napojí na popis fotky v DB.
  - CTA je pravý odkaz `<a>` s min. výškou 44 px.
- [ ] **Žiara značky:**
  - Rozmazaný radiálny gradient z `--brand` (intenzita cca 15–20 %) za nadpisom a kolážou, bez animácie a bez priamych farieb.
  - Text nad žiarou má kontrast ≥ 4.5:1.
  - Neposúva LCP ani nespôsobuje CLS.
- [ ] **Parallax koláže:**
  - Fotky sa pri scrolle posúvajú rôznou rýchlosťou (rozdiel max. 40–80 px) cez `animation-timeline: view()`.
  - Iba v `@supports (animation-timeline: view())` a pod `motion-safe:`. Bez podpory je koláž statická.
  - Nezasahuje do vstupnej animácie heroa z tiketu 16.
- [ ] Pri `prefers-reduced-motion: reduce` ostáva iba statická kompozícia so sklom a žiarou.
- [ ] `bun run check`, `bun run lint` a `bun run test` prejdú. Overené v prehliadači pri 390 a 1440 px aj s reduced motion. Lighthouse výkon na domovskej stránke neklesne oproti stavu pred tiketom.

## Comments
