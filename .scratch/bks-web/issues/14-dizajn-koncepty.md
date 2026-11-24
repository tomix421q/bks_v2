# 14: Dizajn: rozhodnutia a koncepty

**What to build:** Rozhodnutie o vizuálnom smere webu. Treba zodpovedať otvorené otázky Q-D1 až Q-D7 z dizajnovej špecifikácie a vyrobiť 3 statické koncepty domovskej stránky (A Showroom, B Mozaika, C Technický list) s reálnym obsahom na 390 px aj 1440 px. Z nich sa vyberie jeden alebo kombinácia, upravia sa tokeny a výsledok sa premietne do komponentov a stránok z ostatných tiketov. Tento tiket ostatné neblokuje, tie sa stavajú podľa súčasnej dizajnovej špecifikácie a po výbere sa vzhľad doladí.

**Blocked by:** None (can start immediately)

**Status:** ready-for-human

- [ ] Q-D1 až Q-D7 sú zodpovedané a zapísané v dizajnovej špecifikácii.
- [ ] 3 koncepty (mobil aj desktop) sú pripravené a jeden je vybraný.
- [ ] Tokeny v téme sú upravené podľa výberu, natvrdo zapísané farby sú odstránené.
- [ ] Navigácia a animácia posunu aktívnej položky sú rozhodnuté (viď Inšpirácia).
- [ ] Splnené akceptačné kritériá dizajnovej špecifikácie (§ 11).

## Inšpirácia

- **svelte-fluid** (<https://tommyyzhao.github.io/svelte-fluid/docs/components>): Tomášovi sa páči navbar a štýl posunu na tejto stránke.
  - Treba overiť, či ide o samotnú knižnicu, alebo len o navbar na ich stránke. svelte-fluid je WebGL simulácia tekutiny, teda efekt a pozadie, nie navigačný komponent.
  - Ak sa použije, iba ako doplnkový efekt, ktorý rešpektuje `prefers-reduced-motion`, nezhorší LCP a nezakryje fotky práce.
  - Posun aktívnej položky navigácie sa dá spraviť aj bez knižnice (Svelte `Spring`/`Tween`, crossfade, ktorý už je v súčasnom navbare).

## Comments
