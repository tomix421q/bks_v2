# 03: Prihlásenie do administrácie a rozcestník

**What to build:** Majiteľ otvorí `/admin/login`, zadá heslo a dostane sa na rozcestník administrácie s dlaždicami Galéria, Vzhľad, Texty a služby, Kontakt a firma a Záloha. Dlaždice zatiaľ môžu viesť na prázdne stránky. Neprihlásený návštevník administráciu nevidí, na `/admin/*` dostane 404. Vzor je prihlásenie z behzubrohlavy (podpísaná cookie, bez používateľov v DB).

**Blocked by:** 01

**Status:** resolved (2026-11-25, vetva `feat/03-prihlasenie`)

- [x] Heslo a tajomstvo na podpis sú v premenných prostredia a sú zapísané v `.env.example`.
- [x] Správne heslo nastaví `httpOnly`, `sameSite=lax` cookie s platnosťou 8 h (`secure` v produkcii) a presmeruje na rozcestník.
- [x] Zlé heslo ukáže chybu. Po 5 zlých pokusoch za 10 minút z jednej IP je prihlasovanie dočasne zablokované.
- [x] Testy: platná cookie prejde, upravená alebo expirovaná neprejde, heslo sa porovnáva v konštantnom čase, 6. zlý pokus je zablokovaný.
- [x] Server hook nastaví príznak admina. Každý admin `load` aj action ho kontroluje znova, nielen UI.
- [x] Neprihlásený dostane 404 na všetkých `/admin/*` okrem `/admin/login`.
- [x] Rozcestník má dlaždice podľa glosára, odkaz na verejný web a tlačidlo Odhlásiť.
- [x] Administrácia je použiteľná na mobile (390 px).

## Comments

**2026-11-24 (agent):**

- Verejné stránky sú v route group `src/routes/(web)/` s vlastným layoutom (hlavička, pätička, `getSiteContent`). Administrácia má vlastný layout s `noindex`. URL sa nezmenili.
- Modul `src/lib/server/auth/`: `createAdminAuth` (heslo, podpis cookie, zámok po IP), `createAdminGuard` (hook), `requireAdmin`. Hook testy sú v `guard.test.ts` a `legacy-redirects.test.ts`, lebo `sequence` sa mimo SvelteKitu testovať nedá.
- 404 z hooku používa statickú chybovú stránku SvelteKitu. Keď pribudne vlastná 404 (`+error.svelte`), treba pridať aj `src/error.html` v rovnakom štýle, aby admin 404 nevyzeralo inak.
- `/admin/zaloha` je zatiaľ prázdna stránka. Tiket 12 ju nahradí endpointom `+server.ts`.
- Overené cez HTTP (dev server): 404 bez prihlásenia, chyba pri zlom hesle (401), zámok po 5 pokusoch, cookie `HttpOnly; SameSite=Lax`, odhlásenie zmaže cookie.
- **Zostáva na človeku:** ručne skontrolovať prihlásenie a rozcestník na 390 px a doplniť `ADMIN_PASSWORD` a `ADMIN_SESSION_SECRET` do `.env`.

**2026-11-25 (agent):**

- Tomáš skontroloval mobil, tiket je uzavretý.
- Prihlásenie funguje ako na behzubrohlave. Skrytý roh vľavo hore otvorí dialóg s heslom a krížikom (zavrie ho aj Escape a klik mimo). Prihlásenému sa v tom istom rohu zobrazí zelený otvorený zámok, ktorý vedie na rozcestník.
- Formulár je jeden organizmus `AdminLoginForm`. Používa ho dialóg aj stránka `/admin/login` a odosiela sa vždy na jej action, takže bez JS funguje aj odkaz v rohu. Krížik na stránke vedie na domov.
