# 20: Dizajn: dokončenie smeru Mramor

**What to build:** [Dizajnová špecifikácia § M](../../dizajn-smer/spec.md). Domovská stránka, hlavička, pätička a formulár už sú v jazyku Mramor. Zvyšné stránky ho iba preberajú cez tlačidlá a karty. Tento tiket ich dotiahne a overí, že luxusný vzhľad neškodí výkonu ani prístupnosti.

**Blocked by:** —

**Status:** needs-triage

- [ ] O nás, Služby, Galéria a Kontakt sú v rovnakom jazyku ako domov (sklo, `Eyebrow`, `SectionHeader`, `Reveal`). Markup sa nekopíruje.
- [ ] Lighthouse na mobile (domov, galéria): výkon ≥ 90, CLS < 0.1. Ak plávajúce škvrny alebo plochy s `backdrop-filter` stoja snímky, na mobile ich stlmiť alebo zastaviť.
- [ ] Kontrast textu na `glass` a `glass-strong` je nameraný v prehliadači nad najsvetlejšou fotkou a najsvetlejšou škvrnou (≥ 4.5:1). Výsledok je zapísaný v Comments.
- [ ] `CountUp` číta čítačka obrazovky iba ako konečnú hodnotu (meniace sa čísla sú `aria-hidden`).
- [ ] Prvá, široká karta služieb má väčšie písmo, ako bolo zamýšľané.
- [ ] Na mobile sa štítok nad hero nadpisom (`Eyebrow`) nezalamuje nepekne.
- [ ] Návrhy z dizajnového review (Comments) sú roztriedené: čo ide do tohto tiketu, čo do nového.

## Comments

**2026-11-24 (agent):** Mramor je prenesený do `feat/01-zaklad`. Atómy: `Button`, `GlassCard`, `Reveal`, `SplitHeading`, `Eyebrow`, `SectionHeader`, `CountUp`, `MarbleBackdrop`; attachmenty `magnetic.ts`, `spotlight.ts`. `Pill` je zmazaný a nahradený `Button`.
