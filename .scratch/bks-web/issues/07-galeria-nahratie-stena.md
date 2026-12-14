# 07: Galéria: nahratie, zmazanie a stena fotiek

**What to build:** Majiteľ v administrácii nahrá naraz viac fotiek z mobilu alebo počítača a vidí priebeh po súboroch. Chyba jedného súboru nezastaví ostatné. Nahratá fotka je hneď verejná. Fotku vie po potvrdení zmazať a zmizne z webu aj z úložiska. Návštevník na `/galeria` vidí stenu fotiek od najnovšej, načítanú po dávkach, ktoré fungujú aj bez JS.

**Blocked by:** 06

**Status:** resolved (2026-11-25, vetva `feat/06-galeria`)

- [x] Tabuľka fotiek podľa hlavnej špecifikácie (kľúč, rozmery, popis, pripnutie, čas nahratia). Pripnutie a popis sa v UI rieši až v tikete 08.
- [x] Nahratie fotky do galérie používa modul spracovania obrázkov s variantmi 400/1200/2000 px.
- [x] Testy modulu galérie:
  - nahratá fotka je v zozname a má varianty v úložisku
  - zmazaná fotka zmizne zo zoznamu aj z úložiska
  - zlyhanie úložiska pri mazaní sa zaloguje a riadok sa aj tak zmaže
  - stránkovanie vracia správne dávky
- [x] Admin „Galéria“: mriežka náhľadov, nahratie viacerých súborov s priebehom a zmazanie s potvrdením.
- [x] `/galeria`: mriežka so `srcset` a lazy loadingom mimo prvej obrazovky a rezervovaným pomerom strán. Tlačidlo „Zobraziť ďalšie“ funguje aj ako odkaz s query parametrom bez JS.
- [x] Prázdna galéria ukáže „Fotky práve dopĺňame.“ a odkaz na kontakt.
- [x] Všetky admin akcie kontrolujú prihlásenie.
