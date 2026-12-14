# BKS – Obkladačské práce · Hlavná špecifikácia webu (v2)

Status: ready-for-agent

> Pojmy podľa [`GLOSSARY.md`](../../GLOSSARY.md). Rozhodnutia s dlhodobým dopadom sú v [`docs/adr/`](../../docs/adr/).
> Vizuálna stránka (tokeny, komponenty, stavy) je v [`.scratch/dizajn-lesk/spec.md`](../dizajn-lesk/spec.md) (smer Lesk, od 2026-12-14). Administrácia ostáva v Mramore podľa [`.scratch/dizajn-smer/spec.md`](../dizajn-smer/spec.md). Táto špecifikácia ich neopakuje.

## Problém

Majiteľ obkladačskej firmy BKS robí kvalitnú prácu, ale na internete nie je vidieť. Starý web (`bks-obkladacskeprace.sk`) sa vykresľuje iba cez JavaScript a takmer nič neobsahuje: nadpis, slogan a dva odkazy na sociálne siete. Nemá fotky hotovej práce, popis služieb, kontaktné údaje, SEO texty ani spôsob, ako firmu osloviť. Vyhľadávače ho preto nevedia zaindexovať. Návštevník, ktorý hľadá obkladača v Bratislave a okolí, firmu nenájde, a ak aj nájde, nevidí, čo firma vie.

Každá zmena na webe (nová fotka, iný telefón, nová služba) by dnes vyžadovala programátora. Majiteľ chce pridávať fotky priebežne, ako dokončuje zákazky, a vedieť si sám upraviť logo, texty a firemné údaje.

## Riešenie

Nový prezentačný web so serverovým vykresľovaním a lokálnym SEO pre Bratislavu a okolie. Má päť verejných stránok (Domov, O nás, Služby, Galéria, Kontakt) a stránku o ochrane osobných údajov.

- **Galéria:** jedna stena fotiek. Pripnuté fotky idú vpredu, ostatné od najnovšej. Prvých 8 fotiek z tohto poradia sa ukazuje aj na úvodnej stránke ako ukážka práce.
- **Dopyt:** návštevník pošle majiteľovi dopyt cez jednoduchý kontaktný formulár a ten príde majiteľovi e-mailom.
- **Administrácia:** majiteľ sa prihlási heslom a cez rozcestník spravuje:
  - galériu: nahrať, opísať, pripnúť, zmazať
  - vzhľad: logo a hlavná fotka
  - texty a služby: slogan, fakty, služby, doplnkové služby, „O nás“
  - firemné údaje: kontakt, IČO, pôsobnosť, sociálne siete, adresa pre dopyty
  - zálohu: stiahnutie jedného ZIP s databázou aj fotkami

Fotky sa pri nahratí automaticky zmenšia, prevedú do WebP a zbavia polohy GPS. Uložia sa na VPS do zložky `/data/uploads` a servíruje ich samotná aplikácia ([ADR 0002](../../docs/adr/0002-fotky-na-vps.md)).

## Používateľské príbehy

### Návštevník: objavenie a prvý dojem

1. Ako návštevník, ktorý hľadá „obkladač Bratislava“, chcem web BKS nájsť vo výsledkoch vyhľadávania, aby som sa dostal k firme, ktorá robí v mojom okolí.
2. Ako návštevník chcem vo výsledku vyhľadávania vidieť zrozumiteľný názov a popis stránky, aby som vedel, že ide o obkladačské práce.
3. Ako návštevník, ktorý zdieľa odkaz cez WhatsApp alebo Facebook, chcem, aby sa zobrazil náhľad s fotkou a popisom, aby príjemca hneď videl, o čo ide.
4. Ako návštevník chcem na úvodnej stránke hneď vidieť hlavnú fotku hotovej práce a slogan, aby som za pár sekúnd pochopil, čo firma robí a v akej kvalite.
5. Ako návštevník chcem na úvode vidieť fakty (napr. 25+ rokov skúseností, materiál so zľavou 30–40 %, cenová ponuka zdarma), aby som rýchlo pochopil, prečo práve táto firma.
6. Ako návštevník chcem na úvode vidieť ukážku práce (8 fotiek z galérie), aby som nemusel hneď prechádzať na inú stránku.
7. Ako návštevník chcem z ukážky práce prejsť jedným klikom na celú galériu.
8. Ako návštevník chcem na úvode vidieť prehľad služieb, aby som vedel, či firma robí to, čo potrebujem.
9. Ako návštevník chcem na konci každej stránky výraznú výzvu na nezáväznú cenovú ponuku, aby som nemusel hľadať, ako firmu osloviť.
10. Ako návštevník na mobile chcem mať po ruke tlačidlo „Zavolať“, aby som mohol firme zavolať jedným ťuknutím.
11. Ako návštevník s pomalým pripojením chcem, aby sa web načítal rýchlo a fotky sa nenačítavali zbytočne veľké, aby som neodišiel skôr, než sa niečo ukáže.
12. Ako návštevník s vypnutým alebo pomalým JavaScriptom chcem vidieť celý obsah stránky, aby som o nič neprišiel.
13. Ako návštevník citlivý na pohyb chcem, aby web rešpektoval moje nastavenie obmedzeného pohybu, aby mi animácie neprekážali.
14. Ako návštevník používajúci čítačku obrazovky chcem, aby fotky mali zmysluplný popis a stránka mala správnu štruktúru nadpisov, aby som sa na webe vyznal.
15. Ako návštevník ovládajúci web klávesnicou chcem prejsť navigáciou, galériou aj formulárom bez myši a s viditeľným zameraním.

### Návštevník: navigácia

16. Ako návštevník chcem na každej stránke rovnakú navigáciu s logom a odkazmi Domov, O nás, Služby, Galéria a Kontakt.
17. Ako návštevník na mobile chcem navigáciu, ktorá sa zmestí na obrazovku (menu za tlačidlom), aby mi nič nepretekalo mimo displeja.
18. Ako návštevník chcem vidieť, na ktorej stránke práve som.
19. Ako návštevník, ktorý má uložený starý anglický odkaz (`/about`, `/services`, `/gallery`, `/contact`), chcem byť automaticky presmerovaný na novú slovenskú stránku, aby odkaz fungoval ďalej.
20. Ako návštevník chcem v pätičke každej stránky nájsť telefón, e-mail, pôsobnosť, odkazy na Facebook a Instagram a odkaz na ochranu osobných údajov.
21. Ako návštevník, ktorý zadá neexistujúcu adresu, chcem vidieť zrozumiteľnú stránku s odkazom na galériu a kontakt, nie technickú chybu.

### Návštevník: galéria

22. Ako návštevník chcem na stránke Galéria vidieť všetky fotky práce v mriežke, aby som si urobil predstavu o kvalite.
23. Ako návštevník chcem, aby na začiatku galérie boli najlepšie ukážky (pripnuté fotky) a za nimi najnovšia práca.
24. Ako návštevník chcem kliknúť na fotku a pozrieť si ju vo veľkom na celej obrazovke aj s popisom.
25. Ako návštevník chcem vo veľkom zobrazení listovať šípkami, klávesnicou alebo potiahnutím prsta a zavrieť ho klávesom Esc.
26. Ako návštevník chcem, aby sa pri veľkom počte fotiek galéria nenačítala celá naraz, ale postupne po dávkach (aj bez JavaScriptu), aby bola stránka rýchla.
27. Ako návštevník, ktorý príde na galériu, keď ešte nie sú žiadne fotky, chcem vidieť vetu „Fotky práve dopĺňame.“ a odkaz na kontakt, nie prázdnu stránku.

### Návštevník: služby a o nás

28. Ako návštevník chcem na stránke Služby vidieť každú službu s názvom a krátkym popisom.
29. Ako návštevník chcem vidieť aj doplnkové služby (dovoz materiálu, materiál so zľavou, sprostredkovanie remeselníkov), aby som vedel, čo všetko firma vybaví.
30. Ako návštevník chcem na stránke O nás prečítať, kto firma je, ako dlho pracuje a ako pristupuje k zákazníkom, aby som jej dôveroval.

### Návštevník: dopyt

31. Ako návštevník chcem poslať dopyt cez formulár na stránke Kontakt, aby som nemusel otvárať e-mailového klienta.
32. Ako návštevník chcem vo formulári vyplniť meno, telefón, voliteľne e-mail a lokalitu a správu o tom, čo potrebujem.
33. Ako návštevník musím pred odoslaním súhlasiť so spracovaním osobných údajov a mať po ruke odkaz na ich podmienky.
34. Ako návštevník chcem, aby mi formulár pri chybe (napr. chýbajúci telefón) povedal, čo je zle, pri konkrétnom poli, a nezmazal mi už vyplnené údaje.
35. Ako návštevník chcem po odoslaní vidieť jasné potvrdenie, že dopyt prišiel, a kedy sa mi majiteľ približne ozve.
36. Ako návštevník chcem, aby formulár fungoval aj bez JavaScriptu.
37. Ako návštevník chcem pri chybe odoslania (výpadok e-mailovej služby, príliš veľa pokusov) vidieť hlásenie a telefónne číslo ako náhradnú možnosť.
38. Ako návštevník chcem na stránke Kontakt vidieť aj telefón a e-mail ako klikateľné odkazy a pôsobnosť firmy.

### Majiteľ: prijímanie dopytov

39. Ako majiteľ chcem každý dopyt dostať e-mailom na adresu, ktorú si nastavím vo firemných údajoch.
40. Ako majiteľ chcem v e-maile vidieť všetky údaje z formulára prehľadne a mať nastavenú odpoveď na e-mail návštevníka (ak ho zadal), aby som mohol odpovedať priamo.
41. Ako majiteľ nechcem dostávať spam z robotov, preto formulár robotov potichu zahodí a obmedzí počet dopytov z jednej adresy.

### Majiteľ: prihlásenie

42. Ako majiteľ sa chcem prihlásiť do administrácie heslom na stránke, ktorú si uložím do záložiek, aby som nemusel nič inštalovať.
43. Ako majiteľ chcem ostať prihlásený rozumne dlhý čas (8 hodín), aby som sa nemusel prihlasovať pri každom kliknutí.
44. Ako majiteľ sa chcem odhlásiť jedným tlačidlom.
45. Ako majiteľ chcem, aby nikto nemohol moje heslo uhádnuť skúšaním, teda aby sa po 5 zlých pokusoch prihlasovanie na čas zablokovalo.
46. Ako majiteľ chcem, aby neprihlásený návštevník administráciu vôbec nevidel (na jej adresách dostane „stránka neexistuje“).

### Majiteľ: rozcestník

47. Ako majiteľ chcem po prihlásení vidieť rozcestník s dlaždicami Galéria, Vzhľad, Texty a služby, Kontakt a firma a Záloha, aby som hneď vedel, kam ísť.
48. Ako majiteľ chcem mať z administrácie odkaz na verejný web, aby som si zmenu hneď pozrel.
49. Ako majiteľ chcem pri každom uložení vidieť stav „Ukladám…“ a „Uložené“, aby som vedel, že zmena prešla.
50. Ako majiteľ chcem administráciu pohodlne používať aj na mobile, lebo fotky robím na stavbe.

### Majiteľ: galéria

51. Ako majiteľ chcem nahrať naraz viac fotiek z mobilu alebo počítača, aby som po zákazke nemusel nahrávať každú zvlášť.
52. Ako majiteľ chcem, aby sa fotka po nahratí automaticky zmenšila a upravila pre web, aby som nemusel nič riešiť v iných programoch.
53. Ako majiteľ chcem, aby sa z fotky odstránila poloha GPS a ostatné metadáta, aby web neprezrádzal adresy mojich zákazníkov.
54. Ako majiteľ chcem dostať zrozumiteľnú chybu, ak nahrám niečo, čo nie je fotka, alebo príliš veľký súbor.
55. Ako majiteľ chcem ku každej fotke pridať alebo upraviť krátky popis (napr. „Kúpeľňa, veľkoformát 120×280, Petržalka“), aby fotka lepšie fungovala pre vyhľadávače aj nevidiacich.
56. Ako majiteľ chcem fotku pripnúť alebo odopnúť, aby som rozhodol, ktoré fotky sú na úvode a na začiatku galérie.
57. Ako majiteľ chcem vidieť, ktoré fotky sú pripnuté a ktoré sa ukazujú na úvode (prvých 8).
58. Ako majiteľ chcem fotku zmazať (po potvrdení), aby zmizla z webu aj z úložiska.
59. Ako majiteľ beriem na vedomie, že nahratá fotka je hneď verejná. Nemusím ju zvlášť publikovať, a ak ju nechcem, zmažem ju.

### Majiteľ: vzhľad

60. Ako majiteľ chcem nahrať nové logo, aby sa zmenilo na celom webe.
61. Ako majiteľ chcem nahrať novú hlavnú fotku úvodnej stránky, aby som ukázal svoju najlepšiu prácu.
62. Ako majiteľ chcem, aby web fungoval aj vtedy, keď logo alebo hlavná fotka ešte nie sú nahraté, a použil predvolené.

### Majiteľ: texty a služby

63. Ako majiteľ chcem upraviť slogan a krátky text na úvodnej stránke v pevných poliach, aby som nemohol rozbiť vzhľad.
64. Ako majiteľ chcem spravovať zoznam faktov (číslo + popis): pridať, upraviť, zmazať a zoradiť.
65. Ako majiteľ chcem spravovať služby (názov + 1–2 vety): pridať, upraviť, zmazať a zoradiť.
66. Ako majiteľ chcem spravovať doplnkové služby ako jednoduchý zoznam: pridať, upraviť, zmazať a zoradiť.
67. Ako majiteľ chcem napísať text stránky O nás v jednoduchom editore (tučné, odkazy, zoznamy, odseky).
68. Ako majiteľ chcem, aby po prvom spustení boli na webe pripravené návrhy textov, ktoré len upravím, a nezačínal som s prázdnou stránkou.

### Majiteľ: firemné údaje

69. Ako majiteľ chcem upraviť telefón, e-mail, IČO, adresu a pôsobnosť (zoznam miest a regiónov), aby boli údaje na webe vždy aktuálne.
70. Ako majiteľ chcem upraviť odkazy na Facebook a Instagram.
71. Ako majiteľ chcem nastaviť e-mailovú adresu, na ktorú chodia dopyty, oddelene od verejného e-mailu na webe.
72. Ako majiteľ chcem, aby sa zmena firemných údajov hneď prejavila všade: v pätičke, na Kontakte, vo výzvach na zavolanie aj v údajoch pre vyhľadávače.

### Majiteľ: záloha

73. Ako majiteľ chcem jedným tlačidlom stiahnuť zálohu všetkého, čo som zadal (texty, služby, firemné údaje, galériu aj s fotkami) ako jeden ZIP, aby som o to neprišiel.

### Vyhľadávače a prevádzka

74. Ako vyhľadávač chcem pre každú stránku dostať plné HTML s unikátnym titulkom a popisom, jedným hlavným nadpisom a jazykom `sk`.
75. Ako vyhľadávač chcem nájsť mapu stránok (`sitemap.xml`) a `robots.txt`, ktorý administráciu vylučuje z indexovania.
76. Ako vyhľadávač chcem v štruktúrovaných dátach (`LocalBusiness`) nájsť názov firmy, telefón, pôsobnosť, logo a odkazy na sociálne siete, zostavené z aktuálnych firemných údajov.
77. Ako prevádzkovateľ (Tomáš) chcem merať návštevnosť cez Umami bez cookies, aby web nepotreboval cookie lištu.
78. Ako prevádzkovateľ chcem web nasadiť ako Docker kontajner s perzistentným úložiskom pre databázu, rovnako ako behzubrohlavu.
79. Ako prevádzkovateľ chcem mať všetky tajné údaje (heslo do administrácie, kľúč na podpis prihlásenia, kľúč pre Resend) v premenných prostredia a ich zoznam v `.env.example`.
80. Ako prevádzkovateľ chcem lokálne vyvíjať bez skutočného Resend (fotky idú na lokálny disk), aby som mohol pracovať offline a nič neodoslať omylom.

## Implementačné rozhodnutia

### Stack a prevádzka

- **Stack:** SvelteKit 2 + Svelte 5 (runes), TypeScript, `adapter-node`, Drizzle ORM + SQLite (libsql), Tailwind 4, shadcn-svelte, bun. Prisma sa nepoužíva, aj keď ju má behzubrohlava.
- **Nasadenie:** Docker image ako v behzubrohlave. SQLite aj fotky na Coolify volume `/data` (`/data/bks.db`, `/data/uploads/`). Migrácie cez `drizzle-kit`, na produkcii ich spúšťa človek: buď ručne v termináli kontajnera, alebo zapnutím voliteľnej premennej `MIGRATE_ON_START=1` (súhlas človeka; bez nej sa pri štarte nikdy nemigruje).
- **Doména:** ostáva `bks-obkladacskeprace.sk`. DNS ostáva u WebSupportu. Stačí `A` záznam na VPS a záznamy pre overenie domény v Resend (ADR 0002).
- **Analytika:** Umami self-hosted na tom istom VPS. Do layoutu sa vloží iba jeho skript a jeho adresa je v premennej prostredia. Bez cookies a bez cookie lišty.
- **Jazyk:** iba slovenčina. Systémové texty UI (popisky formulára, chybové hlásenia) sú v jednom obsahovom module, nie v komponentoch.

### Routy

- **Verejné:**
  - `/`, `/o-nas`, `/sluzby`, `/galeria`, `/kontakt`, `/ochrana-osobnych-udajov`
  - `sitemap.xml`, `robots.txt`
- **Presmerovania 301:** `/about` → `/o-nas`, `/services` → `/sluzby`, `/gallery` → `/galeria`, `/contact` → `/kontakt`.
- **Administrácia:**
  - `/admin/login`
  - `/admin` (rozcestník)
  - `/admin/galeria`, `/admin/vzhlad`, `/admin/texty`, `/admin/firma`
  - endpoint zálohy
- **Galéria bez podstránok:** dávky sa stránkujú cez query parameter, takže fungujú aj bez JS.

### Moduly (hlboké moduly s malým rozhraním)

1. **Galéria.** Rozhranie:
   - `listPhotos(page)`: poradie galérie, po dávkach
   - `homePhotos()`: prvých 8 v tom istom poradí
   - `addPhotos(files)`, `updateCaption(id, text)`, `setPinned(id, bool)`, `deletePhoto(id)`

   Pravidlo poradia: najprv pripnuté (medzi sebou od najnovšej), potom ostatné od najnovšej, podľa času nahratia. Toto pravidlo platí na jednom mieste pre galériu, úvod aj lightbox. Pri zmazaní sa najprv zmažú súbory v úložisku, až potom riadok v DB; neúspech v úložisku sa zaloguje a riadok sa aj tak zmaže, aby fotka nevisela na webe.

2. **Spracovanie obrázkov.** Funkcia prijme nahratý súbor a vráti sadu WebP variantov.
   - Prijíma JPEG, PNG, WebP, HEIC/AVIF (ak to `sharp` podporí). Limit veľkosti je 15 MB na súbor.
   - Pred zmenšením otočí fotku podľa EXIF orientácie, potom metadáta zahodí.
   - Varianty fotky galérie: šírky 400 / 1200 / 2000 px, bez zväčšovania menších originálov. Uloží sa aj šírka a výška kvôli rezervovanému pomeru strán.
   - Hlavná fotka má varianty 800 / 1600 / 2000 px. Logo sa ukladá ako PNG/WebP v pôvodnej veľkosti, najviac 512 px.
   - Kľúč v úložisku je náhodné UUID plus veľkosť, nikdy nie pôvodný názov súboru.

3. **Úložisko (adaptér).** Rozhranie `put(key, bytes, contentType)`, `delete(key)`, `publicUrl(key)`.
   - Produkčný adaptér: súborový systém v zložke z `UPLOADS_DIR` (produkcia `/data/uploads`, bez nastavenia `.uploads/`). Verejná URL je `/uploads/<kľúč>`, súbory servíruje aplikácia (stream, `Cache-Control: public, max-age=31536000, immutable`, ochrana proti `..` v ceste).
   - Voliteľný adaptér: S3 klient proti Cloudflare R2, zapne sa iba keď sú nastavené všetky `R2_*` (ADR 0002).
   - Testovací adaptér: pamäť.
   - Aplikácia nevie, ktorý adaptér beží.

4. **Obsah webu.** Jeden modul číta a zapisuje všetko, čo majiteľ mení okrem galérie:
   - nastavenia webu ako jeden riadok: slogan, úvodný text, text „O nás“ (HTML), logo, hlavná fotka, firemné údaje, adresa pre dopyty
   - zoradené zoznamy: fakty, služby, doplnkové služby

   Rozhranie: `getSiteContent()` pre verejné stránky (jedno čítanie na request), plus samostatné zápisové funkcie pre jednotlivé sekcie administrácie. Prázdne hodnoty nahrádzajú predvolené texty z kódu. Seed pri prvom spustení naplní návrhy textov (súčasné body zo starého obsahu) a 7 služieb.

5. **Sanitizer textu „O nás“.** Server prepustí iba odseky, tučné, kurzívu, zoznamy a odkazy (`https:`, `mailto:`, `tel:`). Všetko ostatné zahodí. Editor je Tiptap v zjednodušenej verzii editora z behzubrohlavy, bez farieb, obrázkov a tabuliek.

6. **Dopyt.** Funkcia `submitInquiry(formData, ip)` vráti `ok`, `invalid` (chyby po poliach a pôvodné hodnoty), `rate_limited` alebo `send_failed`.
   - Polia: meno\*, telefón\*, e-mail, lokalita, správa\*, súhlas\*. Hviezdička znamená povinné pole.
   - Validácia: telefón v slovenskom formáte (aj s +421 a medzerami), e-mail formátom, dĺžkové limity.
   - Honeypot: vyplnené skryté pole vráti navonok `ok`, ale nič sa nepošle.
   - Rate-limit: v pamäti, 5 dopytov za hodinu na IP.
   - Odoslanie: cez adaptér odosielača e-mailov. Produkčne je to Resend a odosielateľ je overená doména. Príjemca je adresa pre dopyty z firemných údajov. `Reply-To` je e-mail návštevníka, ak ho zadal.
   - Dopyt sa nikam neukladá.

7. **Odosielač e-mailov (adaptér).** Rozhranie `send({to, replyTo, subject, text, html})`.
   - Produkcia: Resend.
   - Dev: výpis do konzoly.
   - Testy: pamäť.

8. **Prihlásenie do administrácie.** Prevzaté z behzubrohlavy (podpísaná cookie):
   - Heslo je v premennej prostredia a porovnáva sa v konštantnom čase.
   - Cookie `httpOnly`, `sameSite=lax`, `secure` v produkcii, platnosť 8 h. Hodnotu tvorí čas expirácie podpísaný HMAC tajomstvom z prostredia.
   - Limit 5 zlých pokusov za 10 minút na IP.
   - Server hook nastaví príznak „je admin“. Každý admin `load` aj action ho kontroluje znova. Neprihlásený dostane na všetkých `/admin/*` okrem `/admin/login` 404.
   - Používateľské účty sa v DB neukladajú.

9. **SEO.** Spoločná funkcia skladá meta údaje stránky: title, description, canonical, Open Graph s hlavnou fotkou alebo prvou fotkou galérie. `LocalBusiness` JSON-LD sa skladá z obsahu webu.
   - `sitemap.xml` obsahuje päť verejných stránok a stránku o ochrane osobných údajov.
   - `robots.txt` zakazuje `/admin`.

10. **Záloha.** Admin endpoint vráti konzistentnú kópiu SQLite (`VACUUM INTO`, ako v behzubrohlave) spolu so všetkými fotkami z `UPLOADS_DIR` ako jeden streamovaný ZIP `bks-zaloha-RRRR-MM-DD.zip` (`bks.db` + `uploads/…`). Pri R2 adaptéri obsahuje ZIP iba databázu. Presun na nový server: nasadiť aplikáciu v Coolify s volume `/data`, rozbaliť ZIP do `/data`, spustiť.

### Dátový model (Drizzle, SQLite)

Ukážková tabuľka `task` sa odstráni.

- **`photo`:** `id`, `storageKey` (základ kľúča variantov), `width`, `height`, `caption` (voliteľný), `pinned` (bool, default false), `createdAt`. Index na (`pinned`, `createdAt`).
- **`site_settings`** (jeden riadok, `id = 1`):
  - texty: `tagline`, `introText`, `aboutHtml`
  - vzhľad: `logoKey`, `heroKey`, `heroWidth`, `heroHeight`
  - firemné údaje: `phone`, `email`, `inquiryEmail`, `companyId` (IČO), `address`, `serviceArea` (text so zoznamom miest)
  - sociálne siete: `facebookUrl`, `instagramUrl`
- **`fact`:** `id`, `value`, `label`, `order`.
- **`service`:** `id`, `name`, `description`, `spec` (krátky parameter vpravo v zozname, napr. „do 160×320 cm“, voliteľný), `order`.
- **`extra_service`:** `id`, `text`, `order`.

### Administrácia: interakcie

- Formuláre sú SvelteKit form actions s progressive enhancement a zobrazujú stav „Ukladám… / Uložené“ (vzor zo `SaveButton` v behzubrohlave).
- **Galéria v administrácii:**
  - mriežka náhľadov, pri každej fotke pole na popis, prepínač „Pripnúť“ a tlačidlo „Zmazať“ s potvrdením
  - viditeľné označenie fotiek, ktoré sú práve na úvode
  - nahrávanie viacerých súborov naraz s priebehom po súboroch; chyba jedného súboru nezastaví ostatné
- **Zoznamy** (fakty, služby, doplnkové služby): pridať, upraviť, zmazať, posunúť hore/dole. Drag & drop sa nerobí.

### Dizajn

Verejný web sa riadi [`.scratch/dizajn-lesk/spec.md`](../dizajn-lesk/spec.md), administrácia [`.scratch/dizajn-smer/spec.md`](../dizajn-smer/spec.md) (§ M). Tokeny, komponenty a stavy prázdnej galérie, načítania a chýb formulára sú tam. Dizajn sa bude ešte vylepšovať, preto ho táto špecifikácia nezamyká.

## Testovacie rozhodnutia

- **Jeden hlavný seam: serverové moduly** (galéria, obsah webu, dopyt, prihlásenie, spracovanie obrázkov, sanitizer). Testujú sa cez **Vitest** proti in-memory SQLite s Drizzle migráciami, s pamäťovým adaptérom úložiska a pamäťovým odosielačom e-mailov. Vitest treba do projektu pridať.
- **Dobrý test overuje navonok viditeľné správanie modulu cez jeho rozhranie, nie implementáciu.** Napríklad:
  - pripnutá fotka je prvá a úvod vráti najviac 8 fotiek v poradí galérie
  - zmazaná fotka zmizne zo zoznamu a jej kľúče z úložiska
  - nahratá fotka má 3 varianty, žiadny nie je širší než originál a výstup nemá EXIF/GPS
  - honeypot vráti `ok` a nič nepošle
  - šiesty dopyt z jednej IP za hodinu vráti `rate_limited`
  - e-mail ide na adresu pre dopyty s `Reply-To` návštevníka
  - neplatný telefón vráti chybu poľa aj pôvodné hodnoty
  - správne heslo vydá platnú cookie, upravená alebo expirovaná cookie neplatí, 6. zlý pokus je zablokovaný
  - sanitizer zahodí `<script>`, `style` a `javascript:` odkazy a ponechá povolené značky
  - prázdne nastavenia vrátia predvolené texty
- **Netestuje sa:** UI komponenty, konkrétne SQL, volania S3/Resend SDK. Produkčné adaptéry sú tenké a overia sa ručne pri nasadení.
- **Bez prior art:** v repe ani v behzubrohlave zatiaľ testy nie sú. Prvý tiket zavedie Vitest a testovacie helpery (in-memory DB, fake adaptéry).
- **Vždy zelené pred dokončením tiketu:** `bun run check` (svelte-check) a `bun run lint`, k tomu `bun run test`. CI na GitHube spúšťa všetky tri.
- **Ručné akceptačné overenie** UI na 390 px a 1440 px: navigácia, lightbox, formulár s JS aj bez neho, administrácia na mobile.

## Mimo rozsahu

- Realizácie (zákazky), kategórie, filtre a podstránky jednotlivých fotiek v galérii (zámerné rozhodnutie, galéria je stena fotiek).
- Skrývanie alebo nepublikované fotky, ručné ťahanie poradia fotiek.
- Ukladanie dopytov do DB, ich prehľad v administrácii, potvrdzovací e-mail návštevníkovi, prílohy (fotky) v dopyte.
- Viac používateľov administrácie, registrácia, obnova hesla (heslo sa mení v `.env`).
- Ďalšie jazyky.
- Google Analytics a cookie lišta.
- Page builder, voľné rozloženie stránok, farby a obrázky v texte „O nás“.
- Automatické zálohovanie na iné miesto (záloha je ručné stiahnutie ZIP, prípadne zálohy VPS).
- Blog, cenník, rezervácie, e-shop.
- Samotná registrácia Google Business Profile (urobí sa ručne mimo webu, web naň len odkáže).

## Ďalšie poznámky

- **Prvé fotky:** do galérie sa nahrajú cez administráciu z `sliderShow/*.jpg` zo starého webu (`../bks_new_/bks/public`). Treba overiť, či `static/home/desktopWall*.jpg` je vlastná práca, alebo fotobanka (dizajn Q-D4).
- **Firemné údaje** (telefón, e-mail, IČO, adresa, presný zoznam miest pôsobnosti) dodá majiteľ. Do seedu idú ako prázdne alebo placeholder hodnoty a majiteľ ich doplní v administrácii. Pôsobnosť je Bratislava a okolie.
- **Prerekvizity pred nasadením:**
  - `A` záznam domény na VPS u WebSupportu
  - overenie domény v Resend (DNS záznamy u WebSupportu)
  - Umami inštancia
  - privátny GitHub repo s CI

  Kroky, ktoré vie spraviť iba človek, sú vhodné pre `/wizard`.

- **Obsah:** existujúci obsah v `src/lib/utils/textsPaterns.ts` je zdroj pre seed. Súbor sa potom odstráni.
- **Zdroj vzorov:** behzubrohlava (`../beh_zubchotarom`) poslúži na prihlásenie, rozcestník, uloženie so stavom, zálohu a Tiptap. Tam je Prisma, tu Drizzle.
