# Nasadenie (Coolify + Docker)

Web beží ako Docker kontajner (`Dockerfile` v koreni repa). Coolify ho zostaví z verejného GitHub repa, Traefik v Coolify ukončí HTTPS a posiela prevádzku na port 3000. SQLite databáza aj fotky sú na volume `/data` (`/data/bks.db`, `/data/uploads/`, [ADR 0002](adr/0002-fotky-na-vps.md)).

**Migrácie sa pri štarte nikdy nespúšťajú automaticky.** Pri štarte appka iba doplní predvolené texty (seed). Ak databáza nemá tabuľky, štart skončí chybou `Seeding site content failed. Run bun run db:migrate before starting.`

## Nastavenie v Coolify

- Build pack: **Dockerfile**, port: **3000**.
- Persistent storage: volume s cieľom `/data` (tu je `bks.db` a priečinok `uploads/` s fotkami).
- Environment variables: pozri `.env.example`. Produkcia potrebuje:
  - `ORIGIN` (napr. `https://bks-obkladacskeprace.sk`), `ADDRESS_HEADER=X-Forwarded-For`, `XFF_DEPTH=1`
  - `BODY_SIZE_LIMIT=16M`
  - `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`
  - `RESEND_API_KEY`, `INQUIRY_FROM`
  - `UMAMI_SCRIPT_URL`, `UMAMI_WEBSITE_ID` (prázdne = bez analytiky)
  - `DATABASE_URL` (`file:/data/bks.db`) a `UPLOADS_DIR` (`/data/uploads`) sú nastavené v image, nemeň ich.
  - `R2_*` nechaj prázdne, fotky idú na disk.

## Prvé nasadenie

Prázdna databáza ešte nemá tabuľky, takže kontajner sa po štarte vypne. Terminál v Coolify potrebuje bežiaci kontajner, preto:

1. V Coolify (Configuration, General) nastav **Custom Start Command** na `sleep infinity` a nasaď.
2. Otvor **Terminal** kontajnera a spusti:

   ```sh
   bun run db:migrate
   ```

3. Zmaž Custom Start Command (späť na predvolený `node build/index.js`) a nasaď znova. Pri štarte sa doplnia predvolené texty (seed).
4. Skontroluj web a `/admin/login`.

## Neskoršie zmeny schémy

1. Nasaď novú verziu (kód s novými súbormi v `drizzle/`). Kým nespustíš migráciu, nová verzia môže zlyhať alebo čítať neexistujúce stĺpce, preto migruj hneď po nasadení.
2. V Terminále kontajnera spusti `bun run db:migrate`.
3. Ak appka po nasadení spadla, po migrácii ju v Coolify reštartuj.

Pred migráciou, ktorá niečo maže alebo prepisuje, si skopíruj `/data/bks.db` (napr. `cp /data/bks.db /data/bks.db.bak`).

## Zálohy

Tlačidlo „Záloha“ v administrácii stiahne ZIP s `bks.db` a `uploads/`. Presun na nový server: nasaď appku v Coolify s volume `/data`, rozbaľ ZIP do `/data` a spusti ju. Navyše sa oplatí zapnúť zálohy VPS u poskytovateľa.
