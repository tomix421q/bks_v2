# 01: Základ: testy, slovenské routy, upratanie

**What to build:** Prípravný refaktor pred feature tiketmi. Projekt dostane testovaciu infraštruktúru, na ktorej stoja všetky ďalšie tikety. Verejné stránky dostanú slovenské adresy a staré anglické adresy na ne presmerujú. Z projektu sa odstránia zvyšky šablóny.

**Blocked by:** None (can start immediately)

**Status:** resolved (2026-11-24, vetva `feat/01-zaklad`)

- [x] `bun run test` spúšťa Vitest a je zelený.
- [x] Existuje testovací helper, ktorý vytvorí in-memory SQLite s aplikovanou Drizzle schémou.
- [x] Rozhranie úložiska (`put`, `delete`, `publicUrl`) a odosielača e-mailov (`send`) existuje s pamäťovou implementáciou pre testy. Produkčné implementácie prídu v tiketoch 06 a 10.
- [x] Ukážková tabuľka `task` je preč zo schémy.
- [x] Verejné stránky sú na `/`, `/o-nas`, `/sluzby`, `/galeria`, `/kontakt`. Navigácia odkazuje na ne a má správnu diakritiku.
- [x] `/about`, `/services`, `/gallery`, `/contact` vrátia 301 na slovenské adresy (pokryté testom).
- [x] `<html lang="sk">`.
- [x] `bun run check` a `bun run lint` prejdú.

## Comments

- **Testovacia DB:** `createTestDb` (`src/lib/server/testing/test-db.ts`) zatiaľ vytvára tabuľky priamo zo schémy (`drizzle-kit/api`), lebo migrácie ešte neexistujú. Na migrácie sa prejde v tikete 02.
- **Úložisko a e-mail:** rozhrania sú v `src/lib/server/storage/` a `src/lib/server/email/`. Dev adaptéry (súborový systém, konzola) prídu v tiketoch 06 a 10.
- **Lint:** pravidlo `svelte/no-navigation-without-resolve` je vypnuté v celom projekte (rozhodnutie z review). Routy sú na jednom mieste v `ROUTES` v `src/lib/content/site.ts`.
- **Hooks:** `hooks.server.ts` zatiaľ obsahuje len `legacyRedirects`. Keď pribudne ochrana `/admin`, každý handle sa otestuje zvlášť a spoja sa cez `sequence()`.
