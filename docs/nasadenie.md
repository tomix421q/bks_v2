# Nasadenie (Coolify + Docker)

Web beží ako Docker kontajner (`Dockerfile` v koreni repa). Coolify ho zostaví z verejného GitHub repa, Traefik v Coolify ukončí HTTPS a posiela prevádzku na port 3000. SQLite databáza aj fotky sú na volume `/data` (`/data/bks.db`, `/data/uploads/`, [ADR 0002](adr/0002-fotky-na-vps.md)).

**Migrácie sa pri štarte spúšťajú iba s tvojím súhlasom**, teda keď je v Coolify nastavená premenná `MIGRATE_ON_START=1`. Bez nej appka pri štarte iba doplní predvolené texty (seed) a ak databáza nemá tabuľky, štart skončí chybou `Seeding site content failed. Run bun run db:migrate before starting.` Spustené migrácie vidno v logu kontajnera (`MIGRATE_ON_START is set: applying database migrations ...`).

## Nastavenie v Coolify

- Build pack: **Dockerfile**, port: **3000**.
- Persistent storage: volume s cieľom `/data` (tu je `bks.db` a priečinok `uploads/` s fotkami).
  - Kontajner beží pod používateľom `node` (uid 1000), takže `/data` musí byť pre neho zapisovateľné. Pomenovaný Docker volume (predvolené v Coolify) pri prvom pripojení zdedí vlastníka z image, tam netreba nič robiť. Ak použiješ bind mount (cestu na hostiteľovi), spusti na VPS `chown -R 1000:1000 <cesta na hostiteľovi>`, inak bude zápis databázy a fotiek zlyhávať.
- Environment variables: pozri `.env.example`. Produkcia potrebuje:
  - `ORIGIN` (napr. `https://bks-obkladacskeprace.sk`), `ADDRESS_HEADER=X-Forwarded-For`, `XFF_DEPTH=1`
  - `BODY_SIZE_LIMIT=16M`
  - `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`
  - `FORMSPREE_FORM_ID` (ID formulára zo starého webu; adresu príjemcu a vypnutie reCAPTCHA nastavíš vo Formspree)
  - Umami (skript, ID webu a odkaz pre Návštevnosť) je natvrdo v `src/lib/content/analytics.ts`, v Coolify ho nenastavuješ.
  - `DATABASE_URL` (`file:/data/bks.db`) a `UPLOADS_DIR` (`/data/uploads`) sú nastavené v image, nemeň ich.
  - `R2_*` nechaj prázdne, fotky idú na disk.

## Prvé nasadenie

Prázdna databáza ešte nemá tabuľky. Preto:

1. V Coolify (Environment Variables) nastav `MIGRATE_ON_START=1` a nasaď.
2. Pri štarte sa vytvoria tabuľky (migrácie z `drizzle/`) a potom sa doplnia predvolené texty (seed). Skontroluj to v logu kontajnera.
3. Skontroluj web a `/admin/login`.
4. Skontroluj kontaktný formulár: vo Formspree musí byť pre formulár vypnutá reCAPTCHA (odoslanie ide zo servera) a nastavená adresa príjemcu (Settings → Email notifications). Odošli skúšobný dopyt na `/kontakt` a over, že e-mail príde. Zadarmo je približne 50 dopytov mesačne.

## Neskoršie zmeny schémy

Máš dve možnosti:

- **Nechať `MIGRATE_ON_START=1` zapnuté.** Každé nasadenie pri štarte použije nové migrácie. Už použité sa preskočia, takže to nič nepokazí. Je to najjednoduchšie.
- **Vypnúť ho (zmazať premennú) a migrovať ručne.** Po nasadení novej verzie otvor **Terminal** kontajnera a spusti `bun run db:migrate`. Kým migrácia nebeží, nová verzia môže zlyhať alebo čítať neexistujúce stĺpce, preto migruj hneď po nasadení; ak appka spadla, po migrácii ju v Coolify reštartuj.

Pred nasadením, ktoré mení schému, si stiahni zálohu (tlačidlo „Záloha“ v administrácii, ZIP). Pred migráciou, ktorá niečo maže alebo prepisuje, si môžeš navyše skopírovať `/data/bks.db` (napr. `cp /data/bks.db /data/bks.db.bak`).

## Zálohy

Tlačidlo „Záloha“ v administrácii stiahne ZIP s `bks.db` a `uploads/`. Presun na nový server: nasaď appku v Coolify s volume `/data`, rozbaľ ZIP do `/data` a spusti ju. Navyše sa oplatí zapnúť zálohy VPS u poskytovateľa.
