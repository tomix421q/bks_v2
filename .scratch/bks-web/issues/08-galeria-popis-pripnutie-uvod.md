# 08: Galéria: popis, pripnutie a ukážka na úvode

**What to build:** Majiteľ ku každej fotke napíše krátky popis a môže ju pripnúť. Galéria ukazuje najprv pripnuté fotky, potom ostatné od najnovšej. Úvodná stránka ukazuje prvých 8 fotiek v tom istom poradí ako ukážku práce s odkazom na celú galériu. V administrácii je vidieť, ktoré fotky sú pripnuté a ktoré sú práve na úvode.

**Blocked by:** 07

**Status:** resolved (2026-11-25, vetva `feat/06-galeria`)

- [x] Poradie galérie je definované na jednom mieste: pripnuté (medzi sebou od najnovšej), potom ostatné od najnovšej.
- [x] Testy:
  - pripnutá fotka je prvá
  - úvod vráti najviac 8 fotiek v poradí galérie
  - bez pripnutých fotiek úvod ukáže 8 najnovších
  - pri menej ako 8 fotkách vráti všetky
  - odopnutie vráti fotku na miesto podľa času nahratia
- [x] Admin: pole na popis pri každej fotke (uloženie so stavom), prepínač „Pripnúť“, označenie „na úvode“ pri prvých 8.
- [x] Popis fotky je jej `alt`. Bez popisu sa použije všeobecný alt („Obkladačská práca BKS“).
- [x] Úvod: sekcia „Ukážka práce“ s 8 fotkami a odkazom „Celá galéria“. Pri prázdnej galérii sa sekcia nezobrazí.
