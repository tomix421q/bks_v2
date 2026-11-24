# 19: Dizajn: prototyp tiltu a zrnitosti

**What to build:** [Dizajnová špecifikácia § 4.6](../../dizajn-smer/spec.md), body 5 a 6, sú iba doplnok a pred zaradením do webu ich treba vidieť naživo. Vznikne dočasná route `/koncept/sklo`, ktorá ukáže hero z tiketu 18 s tiltom a zrnitosťou a dá sa na nej každý efekt zapnúť a vypnúť. Tomáš potom rozhodne, či efekty idú do webu. Po rozhodnutí sa route zmaže.

**Blocked by:** 18

**Status:** done

- [x] Route `src/routes/koncept/sklo/` používa skutočné komponenty heroa. Prepínače „Tilt“ a „Zrnitosť“ (predvolene zapnuté).
- [x] **Tilt:**
  - Attachment v `src/lib/attachments/` (napr. `tilt.ts`, `{@attach}`, bez knižnice) natočí fotku koláže a kartu galérie o 2–4° v `perspective` podľa polohy kurzora a pri odchode kurzora ju plynulo vráti.
  - Funguje iba pri `(hover: hover) and (pointer: fine)` a `prefers-reduced-motion: no-preference`, inak nerobí nič.
- [x] **Zrnitosť:** jemná SVG textúra šumu (`feTurbulence`) cez pozadie, opacity 3–5 %, `pointer-events: none` a bez animácie. Na mobile neznižuje plynulosť scrollu.
- [x] Route nie je v navigácii ani v `sitemap.xml` a má `noindex`.
- [x] Rozhodnutie Tomáša je zapísané v Comments a v § 4.6 špecifikácie. Ak efekt prejde, presunie sa do produkčných komponentov a `/koncept/sklo` sa zmaže.

## Comments

**2026-11-24: Rozhodnutie: oba efekty idú do webu, prototyp je zmazaný.**

- **Tilt:** koláž v hero aj karty galérie. `PhotoTile` má prop `tilt`, zapínajú ho `PhotoCollage` a `WorkCard`. Ostatné fotky (napr. „O nás“) sú bez tiltu.
- **Zrnitosť:** atóm `components/atoms/Grain.svelte` v `+layout.svelte`. Leží pod všetkým obsahom (`-z-10`), takže šum je len na holom pozadí, nie na fotkách ani kartách. Po prechode na svetlú tému je `mix-blend-multiply` s opacity 5 % (`soft-light` na svetlom podklade nie je vidieť).
- Route `/koncept/sklo` je zmazaná.

**2026-11-24: Prototyp je pripravený, čaká sa na rozhodnutie.**

- `/koncept/sklo` ukazuje skutočný hero z domovskej stránky (`PhotoCollage` + `PageIntro`) a pod ním `WorkGrid` so 6 fotkami. Dole je sklenený panel s prepínačmi „Tilt“ a „Zrnitosť“.
- Tilt je attachment `src/lib/attachments/tilt.ts` (max. 3°, `perspective(800px)`, návrat 450 ms). Mení iba `transform`, takže sa nebije s parallaxom ani so vstupnou animáciou (tie používajú `translate`). Na dotykových zariadeniach a pri reduced motion nerobí nič. V prototype sa naviaže na odkazy fotiek cez `selector`, produkčné komponenty sa nemenili.
- Zrnitosť je `src/routes/koncept/sklo/Grain.svelte`: statický SVG šum (`feTurbulence`, odfarbený), opacity 4 %, `mix-blend-soft-light`, `fixed`, bez animácie.
- Route má `noindex, nofollow` a nie je v navigácii. `sitemap.xml` zatiaľ neexistuje (tiket 11), pri jeho tvorbe treba `/koncept/*` vynechať.
- Ako posúdiť: na desktope prejsť kurzorom po fotkách koláže a galérie, oba efekty vypínať a zapínať, pozrieť aj na mobile, či scroll so zrnitosťou nezasekáva.
