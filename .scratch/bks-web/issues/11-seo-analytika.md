# 11: SEO a analytika

**What to build:** Vyhľadávače dostanú pre každú verejnú stránku unikátny titulok a popis, canonical URL a Open Graph s fotkou. Dostanú aj mapu stránok, `robots.txt`, ktorý vylučuje administráciu, a štruktúrované dáta `LocalBusiness` zostavené z aktuálnych firemných údajov. Zdieľaný odkaz má náhľad. Návštevnosť sa meria cez Umami bez cookies.

**Blocked by:** 02, 06

**Status:** resolved (2026-12-14, vetva `feat/11-seo`)

- [x] Spoločná funkcia skladá meta údaje stránky. Každá verejná stránka má unikátny `title` a `description` s lokálnym zameraním (Bratislava a okolie).
- [x] Open Graph a Twitter karta: obrázok je hlavná fotka, prípadne prvá fotka galérie alebo predvolený obrázok. Fotky sú na vlastnom serveri (`/uploads/<kľúč>`, ADR 0002), takže URL obrázka v `og:image` musí byť absolútna (pôvodná adresa webu + cesta).
- [x] `sitemap.xml` obsahuje päť verejných stránok a stránku ochrany osobných údajov. `robots.txt` zakazuje `/admin` a odkazuje na sitemapu.
- [x] JSON-LD `LocalBusiness`: názov, telefón, e-mail, pôsobnosť (`areaServed`), logo, URL a `sameAs` s Facebookom a Instagramom. Prázdne údaje sa vynechajú.
- [x] Testy: JSON-LD sa správne zloží z obsahu webu a vynechá prázdne polia, sitemap obsahuje správne URL.
- [x] Umami skript sa vloží iba vtedy, ak je nastavená jeho premenná prostredia (je v `.env.example`). V administrácii sa nevkladá.

## Comments

- 2026-12-14: `robots.txt` je statický súbor so sitemapou na produkčnej doméne (doména sa nemení). Sitemap, canonical a `og:image` berú adresu z `url.origin`, teda z `ORIGIN`, ktorý musí byť na produkcii `https://bks-obkladacskeprace.sk`.
