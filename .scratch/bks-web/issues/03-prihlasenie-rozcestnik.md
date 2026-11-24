# 03: Prihlásenie do administrácie a rozcestník

**What to build:** Majiteľ otvorí `/admin/login`, zadá heslo a dostane sa na rozcestník administrácie s dlaždicami Galéria, Vzhľad, Texty a služby, Kontakt a firma a Záloha. Dlaždice zatiaľ môžu viesť na prázdne stránky. Neprihlásený návštevník administráciu nevidí, na `/admin/*` dostane 404. Vzor je prihlásenie z behzubrohlavy (podpísaná cookie, bez používateľov v DB).

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Heslo a tajomstvo na podpis sú v premenných prostredia a sú zapísané v `.env.example`.
- [ ] Správne heslo nastaví `httpOnly`, `sameSite=lax` cookie s platnosťou 8 h (`secure` v produkcii) a presmeruje na rozcestník.
- [ ] Zlé heslo ukáže chybu. Po 5 zlých pokusoch za 10 minút z jednej IP je prihlasovanie dočasne zablokované.
- [ ] Testy: platná cookie prejde, upravená alebo expirovaná neprejde, heslo sa porovnáva v konštantnom čase, 6. zlý pokus je zablokovaný.
- [ ] Server hook nastaví príznak admina. Každý admin `load` aj action ho kontroluje znova, nielen UI.
- [ ] Neprihlásený dostane 404 na všetkých `/admin/*` okrem `/admin/login`.
- [ ] Rozcestník má dlaždice podľa glosára, odkaz na verejný web a tlačidlo Odhlásiť.
- [ ] Administrácia je použiteľná na mobile (390 px).
