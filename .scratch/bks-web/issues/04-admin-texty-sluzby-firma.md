# 04: Admin: texty, služby a firemné údaje

**What to build:** Majiteľ v administrácii zmení slogan a úvodný text v pevných poliach. Spravuje fakty, služby a doplnkové služby: pridá, upraví, zmaže a posunie hore alebo dole. Upraví aj firemné údaje (telefón, verejný e-mail, adresu pre dopyty, IČO, adresu, pôsobnosť, Facebook, Instagram). Po uložení sa zmena hneď prejaví na verejnom webe. Text „O nás“ rieši tiket 05.

**Blocked by:** 02, 03

**Status:** ready-for-agent

- [ ] Stránka „Texty a služby“: polia pre slogan a úvodný text a tri zoradené zoznamy (fakt = číslo + popis, služba = názov + 1–2 vety, doplnková služba = text).
- [ ] Stránka „Kontakt a firma“: všetky firemné údaje. Adresa pre dopyty je oddelená od verejného e-mailu.
- [ ] Zápisové funkcie modulu obsahu validujú vstupy na serveri (dĺžky, formát e-mailu, telefónu a URL sociálnych sietí). Testy overia validáciu, poradie po posunutí a zmazanie položky.
- [ ] Každé uloženie ukáže stav „Ukladám…“ a „Uložené“. Chyba sa zobrazí pri konkrétnom poli a údaje ostanú vyplnené.
- [ ] Formuláre fungujú aj bez JS (form actions).
- [ ] Všetky akcie kontrolujú prihlásenie (test: neprihlásená akcia neprejde).
- [ ] Po uložení vidieť zmenu na Domove, Službách, Kontakte aj v pätičke.
