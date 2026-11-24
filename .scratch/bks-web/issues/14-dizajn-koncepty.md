# 14: Dizajn: rozhodnutia a koncepty

**What to build:** Rozhodnutie o vizuálnom smere webu. Treba zodpovedať otvorené otázky Q-D1 až Q-D7 z dizajnovej špecifikácie a vyrobiť 3 statické koncepty domovskej stránky (A Showroom, B Mozaika, C Technický list) s reálnym obsahom na 390 px aj 1440 px. Z nich sa vyberie jeden alebo kombinácia, upravia sa tokeny a výsledok sa premietne do komponentov a stránok z ostatných tiketov. Tento tiket ostatné neblokuje, tie sa stavajú podľa súčasnej dizajnovej špecifikácie a po výbere sa vzhľad doladí.

**Blocked by:** None (can start immediately)

**Status:** resolved (2026-11-24; prenesenie do webu pokračuje v [tikete 15](15-dizajn-prenesenie-konceptu-d.md))

- [x] Q-D1 až Q-D7 sú zodpovedané a zapísané v dizajnovej špecifikácii.
- [x] 3 koncepty (mobil aj desktop) sú pripravené a jeden je vybraný. **Vybraný je koncept D** (2026-11-24), viď Comments.
- [x] Tokeny v téme sú upravené podľa výberu, natvrdo zapísané farby sú odstránené (tiket 15).
- [x] Navigácia a animácia posunu aktívnej položky sú rozhodnuté (viď Inšpirácia).
- [ ] Splnené akceptačné kritériá dizajnovej špecifikácie (§ 11). Okrem overenia kontrastu nástrojom sú splnené, viď [tiket 15](15-dizajn-prenesenie-konceptu-d.md).

## Viacstránkový web

Web už nie je one-page SPA s kotvami ako starý Next.js web. Je to viacstránkový web s vlastnou URL pre každú stránku (`/`, `/o-nas`, `/sluzby`, `/galeria`, `/kontakt`), serverovo vykresľovaný. Koncepty preto ukazujú Domov aj aspoň jednu podstránku (Galéria) s rovnakou hlavičkou a pätičkou. Domov je rozcestník s ukážkami a odkazmi na podstránky, nie celý obsah na jednom scrolle. Detail je v dizajnovej špecifikácii § 6.

## Inšpirácia

- **Hlavná referencia: <https://guymoorhouse.com/>** (Tomáš 2026-11-24, „skôr by som sa inšpiroval týmto webom“). Čo z nej preberáme:
  - Tmavý grafitový podklad (nie čierny), veľa prázdneho miesta a takmer žiadne dekorácie.
  - Obrovský display nadpis v hero (geometrický grotesk, tesný tracking, 3 riadky), bez hlavnej fotky cez celú šírku. Hero je typografia, práca sa ukazuje hneď pod ňou.
  - Fotky práce ako voľná koláž dlaždíc rôznych veľkostí, posunutých a presahujúcich okraj obrazovky. Majú jemne zaoblené rohy a žiadne popisky ani rámiky. To je bližšie ku konceptu **B „Mozaika“** než k „Showroomu“.
  - Navigácia: textové odkazy bez ikon vpravo, aktívna položka má zaoblenú „pill“ plochu, ktorá sa medzi položkami posúva. To je zrejme „štýl posunu“, ktorý sa Tomášovi páči.
  - Plávajúce pill tlačidlo v rohu („See availability“), u nás „Cenová ponuka“ / „Zavolať“.
  - **Rozhodnuté:** žiadna fotka cez celú šírku. Hero je veľký nadpis a koláž pod ním, hlavná fotka je jej najväčšia dlaždica (zapísané v GLOSSARY aj v dizajnovej špecifikácii § 3.1 a § 5). Motív škáry sa rozhodne pri výbere konceptu.
- **svelte-fluid** (<https://tommyyzhao.github.io/svelte-fluid/docs/components>): Tomášovi sa páči navbar a štýl posunu na tejto stránke.
  - Treba overiť, či ide o samotnú knižnicu, alebo len o navbar na ich stránke. svelte-fluid je WebGL simulácia tekutiny, teda efekt a pozadie, nie navigačný komponent.
  - Ak sa použije, iba ako doplnkový efekt, ktorý rešpektuje `prefers-reduced-motion`, nezhorší LCP a nezakryje fotky práce.
  - Posun aktívnej položky navigácie sa dá spraviť aj bez knižnice (Svelte `Spring`/`Tween`, crossfade, ktorý už je v súčasnom navbare).

## Comments

**2026-11-24: Tomáš prijal koncept D („Referencia“).** Statické koncepty bežia na `/koncept/a|b|c|d` (kód v `src/routes/koncept/`, texty v `src/lib/content/koncept.ts`, fotky v `static/koncept/`). Sú dočasné a po prenesení do reálnych stránok sa zmažú.

Koncept D (`/koncept/d`, podstránky `o-nas`, `sluzby`, `galeria`, `kontakt`):

- Hero: obrovský nadpis (48/96 px, tracking −0.05em, line-height 1), pod ním 1 veta. Žiadna fotka cez celú šírku.
- Koláž 4 fotiek posunutých cez okraj obrazovky, zaoblené rohy, modré pill tlačidlo „Nezáväzná cenová ponuka“ na koláži.
- Služby ako kompaktný zoznam s linkami (názov, popis, parameter vpravo).
- Ukážka práce: 3 stĺpce, štvorcové fotky, názov + 1 riadok popisu, pill „Celá galéria“.
- „Prečo my“: veľký nadpis + fakty v malom. Pätička: veľké telefónne číslo, e-mail, pill tlačidlá.
- Tokeny: svetlejší grafit (`.koncept-d` v `layout.css`), modrá `--brand` iba na plochách tlačidiel.
- **Navigácia (rieši Q-D6):** plávajúca lišta s okrúhlymi rohmi a rámikom (podľa svelte-fluid.dev), textové odkazy bez ikon, jedna pill plocha, ktorá sa posúva na aktívnu aj na položku pod kurzorom (CSS prechod `left`/`width` 300 ms, vypnutý pri `prefers-reduced-motion`). Mobil: logo, „Zavolať“, menu ☰ s položkami pod sebou. Kód: `src/routes/koncept/d/DNav.svelte`.

Otvorené:

- Q-D2 písmo: koncept používa **Manrope** (náhrada za Matter z referencie). Čaká na potvrdenie.
- Ukážka práce na mobile: 1 stĺpec (ako referencia), alebo 2 stĺpce bez popisu.
- Prenesenie tokenov do `:root`, zjednotenie s § 4 dizajnovej špecifikácie a nahradenie `NavBar.svelte`.

**2026-11-24: Uzavreté.** Odpovede Tomáša: písmo Manrope, na mobile si návštevník prepne 1 ⇄ 2 stĺpce, škára sa vypúšťa. Q-D1 až Q-D7 sú zapísané v dizajnovej špecifikácii (§ 0 a § 9). Zvyšné body (tokeny v téme, odstránenie natvrdo zapísaných farieb, § 11) prešli do [tiketu 15](15-dizajn-prenesenie-konceptu-d.md), ktorý ide pred logikou: tiket 02 je blokovaný tiketom 15.
