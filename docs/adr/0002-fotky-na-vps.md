# Fotky sú na VPS v zložke `/data/uploads`

Fotky galérie, logo a hlavná fotka sa ukladajú na disk VPS, do perzistentného Coolify volume `/data` (podzložka `uploads/`, cesta sa nastavuje premennou `UPLOADS_DIR`). Aplikácia ich servíruje sama na `/uploads/<kľúč>` s hlavičkou `Cache-Control: public, max-age=31536000, immutable`. Kľúče sú náhodné UUID, obsah sa nikdy nemení, takže dlhá cache je bezpečná. Server pri nahratí fotku zmenší cez `sharp` do WebP, rovnako ako predtým. Záloha v administrácii je jeden ZIP s databázou aj so všetkými fotkami.

Nahrádza [ADR 0001](0001-fotky-v-cloudflare-r2.md).

## Prečo

- **Jednoduchosť:** jedno miesto pre dáta (`/data`), žiadna ďalšia služba, kľúče ani bucket.
- **DNS ostáva u WebSupportu:** netreba presúvať celú doménu na Cloudflare, stačí `A` záznam na VPS a záznamy pre Resend.
- **Malý objem:** 300 až 500 fotiek, približne 150 až 350 MB. Také množstvo bez problémov zmestí disk VPS aj jeden ZIP.
- **Záloha a presun na jeden klik:** ZIP s `bks.db` a `uploads/` stačí rozbaliť do `/data` na novom serveri a spustiť aplikáciu.

## Consequences

- Bezpečnosť fotiek závisí od ZIP zálohy z administrácie a od záloh VPS. Žiadna redundancia v cloude nie je.
- Žiadne CDN. Pre lokálny web obkladača je to prijateľné, fotky sú malé WebP a cachujú sa v prehliadači navždy.
- Zložka `/data/uploads` musí byť zapisovateľná pre používateľa, pod ktorým beží kontajner.
- R2 adaptér ostáva v kóde ako voliteľná možnosť. Návrat na R2 znamená nastaviť premenné `R2_*` a prekopírovať súbory z `uploads/` do bucketu pod rovnakými kľúčmi. Pri R2 obsahuje ZIP záloha iba databázu.
