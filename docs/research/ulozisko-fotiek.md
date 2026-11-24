# Úložisko fotiek mimo servera: porovnanie poskytovateľov

**Dátum overenia všetkých údajov:** 2026-11-24
**Zdroje:** iba oficiálne cenníky a dokumentácia poskytovateľov. URL je pri každom tvrdení.
Ceny sú bez DPH. USD a EUR nie sú prepočítané.

## Kontext

- Verejná galéria realizácií. Stovky až niekoľko tisíc fotiek.
- Každá fotka existuje v 3 veľkostiach WebP (400/1200/2000 px). Spolu je to asi 1–10 GB.
- Server (SvelteKit, `adapter-node`, VPS) robí resize cez `sharp` pri uploade a hotové súbory pošle do úložiska.
- **On-the-fly resize preto nepotrebujeme.** Uvádzam ho len pre úplnosť.
- Návštevníci sú zo SK/EÚ. Návštevnosť je nízka až stredná.

---

## 1. Cloudflare R2

| Bod                | Zistenie                                                                                                                                                                                                                                     | Zdroj                                                                                                                               |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Free tier          | 10 GB-mesiac storage, 1 M Class A, 10 M Class B za mesiac (len Standard storage)                                                                                                                                                             | <https://developers.cloudflare.com/r2/pricing/>                                                                                     |
| Storage            | $0,015 / GB-mesiac (Standard); Infrequent Access $0,01 / GB-mesiac                                                                                                                                                                           | <https://developers.cloudflare.com/r2/pricing/>                                                                                     |
| Egress             | zadarmo (S3 API, Workers, r2.dev, custom doména)                                                                                                                                                                                             | <https://developers.cloudflare.com/r2/pricing/>                                                                                     |
| Operácie           | Class A $4,50 / M, Class B $0,36 / M (Standard). IA: $9 / $0,90 / M a k tomu retrieval $0,01/GB                                                                                                                                              | <https://developers.cloudflare.com/r2/pricing/>                                                                                     |
| Minimálny poplatok | žiadny nie je uvedený. Usage sa zaokrúhľuje nahor na celú jednotku                                                                                                                                                                           | <https://developers.cloudflare.com/r2/pricing/>                                                                                     |
| EÚ región          | jurisdikcia `eu`, nastavuje sa pri vytvorení bucketu a nedá sa zmeniť. Endpoint `https://<ACCOUNT_ID>.eu.r2.cloudflarestorage.com`. Location hint `weur`/`eeur` je len best-effort, nie rezidencia                                           | <https://developers.cloudflare.com/r2/reference/data-location/>                                                                     |
| GDPR / DPA         | Cloudflare Customer DPA (verzia 6.4 z 3. 4. 2026)                                                                                                                                                                                            | <https://www.cloudflare.com/cloudflare-customer-dpa/>                                                                               |
| S3 kompatibilita   | áno (S3 API)                                                                                                                                                                                                                                 | <https://developers.cloudflare.com/r2/pricing/>                                                                                     |
| CDN / URL / doména | Custom doména musí byť zóna v tom istom Cloudflare účte. Iba cez ňu funguje Cloudflare Cache, WAF a ďalšie funkcie. Predvolene sa cachujú len niektoré prípony, pre všetko treba pravidlo „Cache Everything“. Odporúča sa Smart Tiered Cache | <https://developers.cloudflare.com/r2/buckets/public-buckets/>                                                                      |
| On-the-fly resize  | Image Transformations na zóne (`/cdn-cgi/image/<options>/<source>`). Free: 5 000 unikátnych transformácií/mesiac, nad limit vráti chybu 9422 a nič neúčtuje. Paid: $0,50 / 1 000 unikátnych transformácií                                    | <https://developers.cloudflare.com/images/pricing/>, <https://developers.cloudflare.com/images/transform-images/transform-via-url/> |

**Gotchas:**

- `r2.dev` URL je rate-limitovaná a určená len na vývoj. Nemá cache ani WAF. CNAME na `r2.dev` Cloudflare nepodporuje ([zdroj](https://developers.cloudflare.com/r2/buckets/public-buckets/)).
- Pre custom doménu na Free pláne treba presunúť **nameservery celej domény** na Cloudflare. Partial (CNAME) setup je len pre Business/Enterprise ([zdroj](https://developers.cloudflare.com/dns/zone-setups/partial-setup/)).
- Jurisdikciu `eu` treba zvoliť pri vytvorení bucketu, neskôr sa zmeniť nedá ([zdroj](https://developers.cloudflare.com/r2/reference/data-location/)).

## 2. Backblaze B2 (+ Cloudflare)

| Bod                | Zistenie                                                                                                                                                       | Zdroj                                                                                                     |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Free tier          | prvých 10 GB storage je vždy zadarmo                                                                                                                           | <https://www.backblaze.com/cloud-storage/pricing>                                                         |
| Storage            | $6,95 / TB / mesiac (≈ $0,00695 / GB), účtuje sa po byte-hodinách                                                                                              | <https://www.backblaze.com/cloud-storage/pricing>                                                         |
| Egress             | zadarmo do 3× priemerného mesačného objemu storage, potom $0,01 / GB. Neobmedzene zadarmo cez partnerov (Cloudflare, bunny.net, Fastly…)                       | <https://www.backblaze.com/cloud-storage/pricing>                                                         |
| Operácie           | Class A, B, C zadarmo (pay-as-you-go). Class D $0,004 / 10 000, prvých 2 500/deň zadarmo                                                                       | <https://www.backblaze.com/cloud-storage/pricing>                                                         |
| Minimálny poplatok | žiadny minimálny poplatok za veľkosť súboru ani za dobu uloženia                                                                                               | <https://www.backblaze.com/cloud-storage/pricing>                                                         |
| EÚ región          | EU Central (Amsterdam). Región sa volí **pri vytvorení účtu** a nedá sa zmeniť                                                                                 | <https://www.backblaze.com/docs/cloud-storage-data-regions>                                               |
| GDPR / DPA         | DPA pre EEA/EÚ je súčasťou ToS, B2 vystupuje ako processor                                                                                                     | <https://www.backblaze.com/company/policy/dpa-for-eea-eu-residents>                                       |
| S3 kompatibilita   | áno (S3-compatible API)                                                                                                                                        | <https://www.backblaze.com/cloud-storage/pricing>                                                         |
| CDN / URL / doména | Vlastný CDN nemá. S Cloudflare: doména na Cloudflare, proxied CNAME na `f000.backblazeb2.com`, URL Rewrite rule s prefixom `/file/<bucket>`, SSL Full (Strict) | <https://www.backblaze.com/docs/cloud-storage-deliver-public-backblaze-b2-content-through-cloudflare-cdn> |
| On-the-fly resize  | B2 ho nemá. Dá sa spraviť cez Cloudflare Image Transformations (pozri R2)                                                                                      | —                                                                                                         |

**Gotchas:**

- Prvý public bucket vyžaduje overený e-mail a históriu platieb alebo malú platbu ([zdroj](https://www.backblaze.com/docs/cloud-storage-deliver-public-backblaze-b2-content-through-cloudflare-cdn)).
- Bez Transform Rule by cez tvoju doménu bolo možné čítať cudzie public buckety ([zdroj](https://www.backblaze.com/docs/cloud-storage-deliver-public-backblaze-b2-content-through-cloudflare-cdn)).
- Pojem „Bandwidth Alliance“ už dokumentácia nepoužíva. Free egress ku Cloudflare je uvedený ako partnerstvo na cenníku. Návod je označený ako „stale“.
- Doména musí byť na Cloudflare, rovnako ako pri R2.

## 3. Bunny Storage + Bunny CDN

| Bod                | Zistenie                                                                                                            | Zdroj                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Free tier          | iba 14-dňový trial bez karty                                                                                        | <https://bunny.net/pricing/>                                                          |
| Storage            | Standard (HDD): $0,01/GB pri 1 regióne, $0,02 pri 2, $0,025 pri 3. Edge (SSD): $0,02/GB za región                   | <https://bunny.net/pricing/storage/>                                                  |
| Egress             | Storage → Bunny CDN zadarmo. CDN Standard network Európa: $0,01/GB. Volume network: $0,005/GB                       | <https://bunny.net/pricing/storage/>, <https://bunny.net/pricing/cdn/>                |
| Operácie           | „No API fees“, CDN bez poplatkov za requesty                                                                        | <https://bunny.net/pricing/storage/>, <https://bunny.net/pricing/cdn/>                |
| Minimálny poplatok | **$1 / mesiac**                                                                                                     | <https://bunny.net/pricing/>                                                          |
| EÚ región          | storage regióny Frankfurt, Stockholm, Madrid, Praha, Londýn                                                         | <https://bunny.net/storage/>                                                          |
| GDPR / DPA         | DPA sa akceptuje a stiahne v paneli účtu                                                                            | <https://bunny.net/gdpr/>, <https://docs.bunny.net/account/data-processing-agreement> |
| S3 kompatibilita   | **public preview**. Zapnúť sa dá len pri vytváraní novej storage zóny. Nemá ACL ani tagging. Inak FTP/SFTP/HTTP API | <https://bunny.net/docs/storage/s3>, <https://bunny.net/storage/>                     |
| CDN / URL / doména | CDN je natívna (pull zone nad storage zónou). Custom hostname je štandardná funkcia pull zóny, cenník ho nespomína  | <https://bunny.net/pricing/cdn/>                                                      |
| On-the-fly resize  | Bunny Optimizer: $9,50 / web / mesiac, neobmedzené requesty a transformácie                                         | <https://bunny.net/pricing/optimizer/>                                                |

**Gotchas:**

- Minimum $1 mesačne platí vždy, aj pri takmer nulovej spotrebe.
- S3 API je zatiaľ preview. Natívne HTTP API je jednoduché (PUT s `AccessKey`), takže to nie je blokujúce.

## 4. Hetzner Object Storage

| Bod                | Zistenie                                                                                                                                                                     | Zdroj                                                                                                                       |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Free tier          | nie je                                                                                                                                                                       | <https://www.hetzner.com/storage/object-storage/>                                                                           |
| Základná cena      | **€6,49 / mesiac** (hodinovo €0,0104, strop €6,49). Účtuje sa, kým existuje aspoň 1 bucket, aj prázdny. V cene je 1 TB storage + 1 TB egress                                 | <https://www.hetzner.com/storage/object-storage/>                                                                           |
| Storage navyše     | €0,0087 / TB-hodina                                                                                                                                                          | <https://www.hetzner.com/storage/object-storage/>                                                                           |
| Egress navyše      | €1,00 / TB                                                                                                                                                                   | <https://www.hetzner.com/storage/object-storage/>                                                                           |
| Operácie           | S3 API volania (PUT, GET, DELETE) zadarmo. Ingress zadarmo                                                                                                                   | <https://www.hetzner.com/storage/object-storage/>                                                                           |
| Minimum            | základná cena. Objekty menšie ako 64 KB sa účtujú ako 64 KB                                                                                                                  | <https://www.hetzner.com/storage/object-storage/>                                                                           |
| EÚ región          | Falkenstein, Norimberg (DE), Helsinki (FI)                                                                                                                                   | <https://docs.hetzner.com/storage/object-storage/overview/>                                                                 |
| GDPR / DPA         | štandardná DPA, uzatvára sa v Hetzner konzole. TOMs pokrývajú Object Storage                                                                                                 | <https://www.hetzner.com/AV/DPA_en.pdf>                                                                                     |
| S3 kompatibilita   | áno                                                                                                                                                                          | <https://docs.hetzner.com/storage/object-storage/overview/>                                                                 |
| CDN / URL / doména | public URL `https://<bucket>.<location>.your-objectstorage.com/<file>`. Custom doména nie je zdokumentovaná. „Not designed to function as a CDN“, odporúča CDN tretej strany | <https://docs.hetzner.com/storage/object-storage/overview/>, <https://docs.hetzner.com/storage/object-storage/faq/general/> |
| Limity             | 750 req/s na bucket aj na IP, 10 Gbit/s na bucket                                                                                                                            | <https://docs.hetzner.com/storage/object-storage/overview/>                                                                 |
| On-the-fly resize  | nie                                                                                                                                                                          | —                                                                                                                           |

**Gotchas:**

- Fixná cena €6,49 je pri 1–10 GB jednoznačne najdrahšia „bežná“ možnosť. Veľkú časť z 1 TB nevyužijeme.
- Bez CDN idú fotky priamo z jedného DC a bez vlastnej domény.

## 5. Cloudinary (free)

| Bod                   | Zistenie                                                                                                                      | Zdroj                                                                                                                       |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Free tier             | 25 kreditov/mesiac, 3 používatelia, bez karty. 1 kredit = 1 000 transformácií **alebo** 1 GB storage **alebo** 1 GB bandwidth | <https://cloudinary.com/pricing>                                                                                            |
| Ďalší plán            | Plus $99/mesiac ($89 pri ročnej platbe)                                                                                       | <https://cloudinary.com/pricing>                                                                                            |
| Prekročenie           | soft limity: opakované e-maily, potom automatické vypnutie účtu. Meria sa rolling 30 dní                                      | <https://support.cloudinary.com/hc/en-us/articles/202521702-What-happens-if-I-exceed-the-usage-limits-of-my-account-s-plan> |
| EÚ región             | EU dátové centrum je prémiová funkcia (nie na free)                                                                           | <https://cloudinary.com/documentation/developer_onboarding_faq_upgrade_downgrade>                                           |
| Custom doména (CNAME) | až od plánu Advanced                                                                                                          | <https://cloudinary.com/pricing/compare-plans>                                                                              |
| S3 kompatibilita      | nie (vlastné Upload API)                                                                                                      | <https://cloudinary.com/pricing>                                                                                            |
| On-the-fly resize     | áno, je to hlavná funkcia (počíta sa do kreditov)                                                                             | <https://cloudinary.com/pricing>                                                                                            |

**Gotcha:** scenár A (2 GB + 20 GB bandwidth ≈ 22 kreditov) sa zmestí tesne. Scenár B (≈ 110 kreditov) už nie a ďalší krok stojí $99/mesiac.

## 6. ImageKit (free)

| Bod                | Zistenie                                                                                                                   | Zdroj                                        |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Free tier          | 20 GB bandwidth/mesiac, 3 GB DAM storage (fixne), 25 MB max. obrázok, **0 custom domén**                                   | <https://imagekit.io/plans/>                 |
| Ďalší plán         | Lite $9/mesiac: 40 GB bandwidth ($0,5/GB navyše), 10 GB storage ($0,1/GB navyše), 0 custom domén. Pro $89: 1 custom doména | <https://imagekit.io/plans/>                 |
| Prekročenie (free) | funkcionalita sa zastaví do upgradu, reset 1. dňa v mesiaci                                                                | <https://imagekit.io/docs/how-pricing-works> |
| EÚ región          | processing región Frankfurt. Login, nastavenia a CDN logy sú v USA                                                         | <https://imagekit.io/gdpr/>                  |
| GDPR / DPA         | DPA na vyžiadanie (SCC)                                                                                                    | <https://imagekit.io/gdpr/>                  |
| S3 kompatibilita   | nie ako úložisko. Vie čítať z externého originu                                                                            | <https://imagekit.io/plans/>                 |
| On-the-fly resize  | áno (v cene, limity podľa plánu)                                                                                           | <https://imagekit.io/plans/>                 |

**Gotcha:** scenár A (20 GB) je presne na hrane free limitu. Pri prekročení fotky prestanú fungovať. Vlastná doména je až od Pro ($89).

## 7. Cloudflare Images

| Bod       | Zistenie                                                                                                             | Zdroj                                                                          |
| --------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Free      | 5 000 unikátnych transformácií/mesiac (pre obrázky mimo Images, napr. z R2). Nad limit chyba 9422, nič sa neúčtuje   | <https://developers.cloudflare.com/images/pricing/>                            |
| Paid      | Stored $5 / 100 000 obrázkov / mesiac (v blokoch po $5). Delivered $1 / 100 000. Transformed $0,50 / 1 000 nad 5 000 | <https://developers.cloudflare.com/images/pricing/>                            |
| Účtovanie | každá kombinácia zdroj + parametre je 1 unikátna transformácia za kalendárny mesiac, bez ohľadu na cache             | <https://developers.cloudflare.com/images/transform-images/>                   |
| Doména    | transformácie bežia na zóne v Cloudflare. Obrázky z Images idú cez `imagedelivery.net`                               | <https://developers.cloudflare.com/images/transform-images/transform-via-url/> |
| EÚ / DPA  | Cloudflare DPA (ako pri R2)                                                                                          | <https://www.cloudflare.com/cloudflare-customer-dpa/>                          |

**Gotcha:** pri 3 000 fotkách × 3 veľkosti = 9 000 unikátnych transformácií mesačne by sme free limit 5 000 prekročili. Keďže resize robíme cez `sharp` sami, Images nepotrebujeme.

---

## Odhad mesačných nákladov

Predpoklady:

- „Reads“ znamená GET requesty na úložisko.
- Pri CDN pred úložiskom bude reálnych čítaní z originu menej, lebo časť obslúži cache. Odhad počíta s najhorším prípadom, keď všetky requesty idú na origin.
- Upload (Class A) je pri stovkách fotiek mesačne zanedbateľný.

| Poskytovateľ                                           | (A) 2 GB, 20 GB egress, 100k reads                | (B) 10 GB, 100 GB egress, 1M reads                                                     |
| ------------------------------------------------------ | ------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **Cloudflare R2** (+ CF Free zóna)                     | **$0** (všetko vo free tieri)                     | **$0** (10 GB = presne free tier; nad 10 GB $0,015/GB, teda $0,015 za každý GB navyše) |
| **Backblaze B2 + Cloudflare**                          | **$0** (10 GB free, egress cez CF free, ops free) | **$0**                                                                                 |
| Backblaze B2 priamo (bez CDN)                          | ≈ $0,14 (14 GB nad 3× limit × $0,01)              | ≈ $0,70 (70 GB × $0,01)                                                                |
| **Bunny Storage (1 región) + CDN**                     | $0,02 + $0,20 = $0,22, teda **$1** (minimum)      | $0,10 + $1,00 = **$1,10**                                                              |
| Bunny + Optimizer                                      | $1 + $9,50 = **$10,50**                           | $1,10 + $9,50 = **$10,60**                                                             |
| **Hetzner Object Storage**                             | **€6,49**                                         | **€6,49**                                                                              |
| **Cloudinary Free**                                    | ≈ 22 z 25 kreditov, **$0** (na hrane)             | ≈ 110 kreditov, free nestačí, **Plus $99**                                             |
| **ImageKit**                                           | 20 GB = presne limit Free, **$0** (na hrane)      | Lite: $9 + 60 GB × $0,5 = **$39**                                                      |
| **Cloudflare Images** (uložené v Images, ~3–5k fotiek) | $5 stored + $1 delivered = **$6**                 | $5 + $10 = **$15**                                                                     |

Zdroje cien sú v tabuľkách vyššie. Výpočty sú moje.

---

## Odporúčanie

**Cloudflare R2 (jurisdikcia `eu`) s vlastnou subdoménou, napr. `foto.bks-obkladacskeprace.sk`, za Cloudflare cache.**

Dôvody:

1. **Cena.** V oboch scenároch vychádza na $0 a nemá žiadne minimum. Egress je zadarmo vždy, takže ani nečakaný nárast návštevnosti alebo hotlinking nevytvorí účet za prenos ([zdroj](https://developers.cloudflare.com/r2/pricing/)). Aj po prekročení 10 GB stojí každý ďalší GB len $0,015.
2. **Jednoduchá integrácia.** R2 má S3 API, takže upload zo servera po `sharp` resize je bežný `PutObject` cez `@aws-sdk/client-s3`.
3. **CDN a SEO.** Cez custom doménu ide všetko cez Cloudflare edge. Pomáha to LCP a obrázky sú na vlastnej doméne.
4. **GDPR.** Jurisdikcia `eu` drží dáta v EÚ a k tomu platí DPA ([zdroj](https://developers.cloudflare.com/r2/reference/data-location/), [DPA](https://www.cloudflare.com/cloudflare-customer-dpa/)).
5. **Resize nepotrebujeme**, ale ak by ho niekedy bolo treba, Image Transformations sú na tej istej zóne.

**Záložná možnosť: Bunny Storage + CDN** (~$1/mesiac). Hodí sa, ak sa **nechceme vzdať súčasného DNS** a presunúť nameservery domény na Cloudflare. Bunny je európska firma, DPA sa uzatvára v paneli a Frankfurt je dostupný. Nevýhodou je minimum $1 a S3 API, ktoré je zatiaľ v preview.

**B2 + Cloudflare** je cenovo rovnaké ako R2, ale má viac pohyblivých častí (Transform Rule, región naviazaný na účet, podmienka prvej platby). Oproti R2 neprináša nič navyše, keďže doménu na Cloudflare potrebujeme aj tak.

**Neodporúčam:**

- Hetzner, lebo €6,49 fixne platíme za 1 TB, ktorý nevyužijeme, a nemá CDN.
- Cloudinary a ImageKit, lebo free tiery sú tesné a skok na platený plán je drahý ($39–$99). Custom doménu nemajú ani na lacnejších plánoch a ich hlavná hodnota, on-the-fly resize, nám je zbytočná.
- Cloudflare Images z rovnakého dôvodu.

## Gotchas na zapamätanie

- **R2 custom doména = doména ako zóna v Cloudflare účte.** Na Free pláne to znamená presunúť nameservery. CNAME setup je len Business+ ([zdroj](https://developers.cloudflare.com/dns/zone-setups/partial-setup/)).
- **`r2.dev` nepoužívať v produkcii**, lebo je rate-limitovaný a bez cache ([zdroj](https://developers.cloudflare.com/r2/buckets/public-buckets/)).
- **Cache.** Overiť, že sa `.webp` cachuje. Pri potrebe pridať Cache Rule a posielať `Cache-Control: public, max-age=31536000, immutable`, lebo súbory majú nemenné názvy.
- **Jurisdikcia `eu`** sa volí len pri vytvorení bucketu. S3 endpoint je potom `*.eu.r2.cloudflarestorage.com` ([zdroj](https://developers.cloudflare.com/r2/reference/data-location/)).
- **Infrequent Access nepoužívať.** Nemá free tier, účtuje retrieval a minimálne 30 dní ([zdroj](https://developers.cloudflare.com/r2/pricing/)).
- **Bunny:** minimum $1 mesačne. S3 API iba v preview a zapína sa len pri novej zóne ([zdroj](https://bunny.net/docs/storage/s3)).
- **B2:** región sa nedá zmeniť po vytvorení účtu ([zdroj](https://www.backblaze.com/docs/cloud-storage-data-regions)).
- **Hetzner:** platí sa, kým existuje aspoň 1 bucket, aj prázdny ([zdroj](https://www.hetzner.com/storage/object-storage/)).
