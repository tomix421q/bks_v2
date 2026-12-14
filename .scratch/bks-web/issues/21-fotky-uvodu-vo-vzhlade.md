# 21: Fotky úvodu a O nás nahrávané vo Vzhľade

**What to build:** Majiteľ v sekcii Vzhľad nahrá popri hlavnej fotke aj ostatné fotky úvodnej koláže (miesta 2, 3 a 4) a dve fotky pri texte na stránke O nás. Všetky fotky úvodu má na jednom mieste a nemusí vedieť, že ich treba pripnúť v galérii. Postup je rovnaký ako pri hlavnej fotke: zmenšenie do WebP, odstránenie GPS, náhľad a výmena.

**Blocked by:** 06

**Status:** ready-for-agent

**Súvislosti:** Dnes (commit `7f6085f`, vetva `feat/20-dizajn`) sa tri dolné fotky koláže berú z prvých troch fotiek galérie (pripnuté prvé) a dve fotky na O nás zo štvrtej a piatej. Prázdne miesto vyplní koncepčná fotka zo `static/koncept/`. Tento tiket pridá priamy spôsob nahrania a galéria ostane záložným zdrojom.

**Potrebuje schválenie používateľa:** migrácia databázy (nové stĺpce). Lokálne ju smie spustiť agent (`db:generate`, `db:push`). Na produkcii ju robí používateľ, alebo ju zapne cez `MIGRATE_ON_START=1`. Agent proti produkcii nič nespúšťa.

- [ ] Dátový model: miesta fotiek (3 v koláži, 2 na O nás) so stĺpcami kľúč, šírka a výška, rovnako ako `heroKey`, `heroWidth`, `heroHeight` v `site_settings`. Zvoliť medzi stĺpcami v `site_settings` a samostatnou tabuľkou `slot_photo` (`slot`, `storageKey`, `width`, `height`), podľa toho, čo je menej kódu. Migrácia len pridáva, nič nemení ani nemaže.
- [ ] Stránka Vzhľad: pre každé miesto náhľad, tlačidlo „Nahrať“ a „Odstrániť“. Pri výmene sa staré varianty zmažú až po úspešnom uložení nového (vzor `replaceImage` v `src/lib/server/content/images.ts`). Chyba jedného súboru nezastaví ostatné.
- [ ] Jeden komponent pre všetky miesta (hlavná fotka, koláž, O nás), bez kopírovania markupu (viď pravidlo v `CLAUDE.md`).
- [ ] Verejný web: poradie zdrojov pre každé miesto je nahratá fotka z Vzhľadu, potom fotka z galérie, potom koncepčná záloha. Použije sa `fillPhotos` z `src/lib/utils/photos.ts`, ktoré treba rozšíriť o tretí zdroj.
- [ ] Správne `sizes` a `srcset` podľa šírky miesta (dnes `SLOT_SIZES` v `src/routes/(web)/+page.svelte`), prvé dve fotky koláže bez lazy loadingu.
- [ ] Záloha ZIP obsahuje aj tieto fotky (kľúče sú v databáze a súbory v `UPLOADS_DIR`, takže by to malo fungovať bez zmeny; overiť testom).
- [ ] Texty sú v `src/lib/content/admin.ts`. Popis pri galérii o koláži a O nás upraviť, aby nehovoril nepravdu.
- [ ] Testy: výber zdroja pre miesto (nahratá, galéria, záloha), nahratie a výmena v úložisku, zmazanie starých variantov.
- [ ] Po nasadení zmerať Lighthouse domov s vlastnými fotkami majiteľa. Pri nahratých fotkách sa očakáva lepší výsledok než s koncepčnými.

## Rozhodnutia na začiatku

- Fotky z Vzhľadu nie sú v galérii. Ak ich majiteľ chce aj tam, nahrá ich zvlášť. Ak by to prekážalo, tlačidlo „Pridať aj do galérie“ je samostatná malá úprava.
- Tento tiket sa robí až po tom, čo skončí práca na dizajne (tiket 20), aby sa neničili rovnaké súbory (`layout.css`, `PhotoCollage.svelte`, úvodná stránka).
