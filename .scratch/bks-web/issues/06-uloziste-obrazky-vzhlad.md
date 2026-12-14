# 06: Úložisko, spracovanie obrázkov a vzhľad

**What to build:** Majiteľ v sekcii Vzhľad nahrá logo a hlavnú fotku. Fotka sa automaticky otočí podľa orientácie, zmenší do WebP variantov a zbaví EXIF a GPS. Varianty sa uložia do úložiska mimo servera (Cloudflare R2 podľa ADR 0001). Web potom ukazuje nové logo v hlavičke a novú hlavnú fotku na úvode, s `srcset` a bez lazy loadingu. Tento tiket je tracer bullet celej obrázkovej cesty, galéria na ňom stavia.

**Blocked by:** 02, 03

**Status:** resolved (2026-11-25, vetva `feat/06-galeria`; fotky sú nakoniec na VPS podľa ADR 0002, nie v R2)

- [x] Modul spracovania obrázkov:
  - prijme JPEG, PNG, WebP a HEIC/AVIF, ak ho `sharp` podporí, s limitom 15 MB
  - otočí podľa EXIF a potom metadáta zahodí
  - vytvorí varianty bez zväčšovania menších originálov a vráti rozmery
  - hlavná fotka má varianty 800/1600/2000 px, logo najviac 512 px
- [x] Testy: počet a šírky variantov, žiadny variant nie je širší než originál, výstup nemá EXIF ani GPS, nepodporovaný súbor alebo prekročený limit vráti zrozumiteľnú chybu.
- [x] Adaptér úložiska:
  - produkčne S3 klient proti R2, verejná URL cez subdoménu z premennej prostredia
  - v dev súborový systém
  - v testoch pamäť
  - kľúče sú náhodné UUID, nikdy nie pôvodný názov súboru
- [x] Premenné prostredia pre R2 sú v `.env.example`.
- [x] Stránka „Vzhľad“: náhľad aktuálneho loga a hlavnej fotky, nahratie nových. Pri nahradení sa staré varianty zmažú z úložiska.
- [x] Bez nahratého loga alebo hlavnej fotky web použije predvolené zo `static/`.
- [x] Hlavná fotka na úvode: `<picture>`/`srcset`, `fetchpriority="high"`, rezervovaný pomer strán.

## Comments

- Úložisko sa zmenilo podľa [ADR 0002](../../../docs/adr/0002-fotky-na-vps.md): produkčne súborový systém v `UPLOADS_DIR` (`/data/uploads`), servíruje ho trasa `/uploads/<kľúč>`. R2 adaptér ostáva voliteľný (zapne sa, keď sú nastavené všetky `R2_*`). Odrážky o produkčnom R2 vyššie platili pôvodne podľa ADR 0001.
