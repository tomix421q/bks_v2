# 10: Dopyt

**What to build:** Návštevník vyplní na stránke Kontakt formulár (meno, telefón, voliteľne e-mail a lokalita, správa, súhlas) a odošle dopyt. Majiteľ ho dostane e-mailom na adresu pre dopyty z firemných údajov a môže odpovedať priamo návštevníkovi. Robotov formulár potichu zahodí a príliš veľa dopytov z jednej adresy obmedzí. Pribudne stránka ochrany osobných údajov, na ktorú odkazuje súhlas.

**Blocked by:** 02

**Status:** resolved (2026-11-25, vetva `feat/06-galeria`)

- [x] Modul dopytu vracia `ok`, `invalid` (chyby po poliach a pôvodné hodnoty), `rate_limited` alebo `send_failed`. Dopyt sa nikam neukladá.
- [x] Validácia: povinné meno, telefón, správa a súhlas. Telefón v slovenskom formáte (aj +421 a medzery), e-mail formátom, dĺžkové limity.
- [x] Testy:
  - platný dopyt odošle e-mail na adresu pre dopyty s `Reply-To` návštevníka (ak ho zadal)
  - honeypot vráti `ok` a nič nepošle
  - 6. dopyt z jednej IP za hodinu vráti `rate_limited`
  - neplatný telefón vráti chybu poľa aj pôvodné hodnoty
  - chyba odosielača vráti `send_failed`
- [x] Adaptér odosielača e-mailov: produkčne Resend (odosielateľ z overenej domény), v dev výpis do konzoly. Premenné sú v `.env.example`.
- [x] Formulár funguje bez JS. S JS ukáže stav „Odosielam…“.
- [x] Chyba sa zobrazí pod poľom a focus ide na prvé chybné pole. Pri `rate_limited` alebo `send_failed` sa zobrazí hlásenie s telefónom.
- [x] Po odoslaní sa formulár nahradí potvrdením.
- [x] Stránka `/ochrana-osobnych-udajov` s textom o spracovaní údajov z formulára (návrh textu, údaje firmy z firemných údajov).
