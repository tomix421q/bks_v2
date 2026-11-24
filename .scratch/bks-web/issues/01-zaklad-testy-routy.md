# 01: Základ: testy, slovenské routy, upratanie

**What to build:** Prípravný refaktor pred feature tiketmi. Projekt dostane testovaciu infraštruktúru, na ktorej stoja všetky ďalšie tikety. Verejné stránky dostanú slovenské adresy a staré anglické adresy na ne presmerujú. Z projektu sa odstránia zvyšky šablóny.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] `bun run test` spúšťa Vitest a je zelený.
- [ ] Existuje testovací helper, ktorý vytvorí in-memory SQLite s aplikovanou Drizzle schémou.
- [ ] Rozhranie úložiska (`put`, `delete`, `publicUrl`) a odosielača e-mailov (`send`) existuje s pamäťovou implementáciou pre testy. Produkčné implementácie prídu v tiketoch 06 a 10.
- [ ] Ukážková tabuľka `task` je preč zo schémy.
- [ ] Verejné stránky sú na `/`, `/o-nas`, `/sluzby`, `/galeria`, `/kontakt`. Navigácia odkazuje na ne a má správnu diakritiku.
- [ ] `/about`, `/services`, `/gallery`, `/contact` vrátia 301 na slovenské adresy (pokryté testom).
- [ ] `<html lang="sk">`.
- [ ] `bun run check` a `bun run lint` prejdú.
