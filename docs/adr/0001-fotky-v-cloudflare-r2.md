> Nahradené [ADR 0002](0002-fotky-na-vps.md).

# Fotky sú v Cloudflare R2, nie na VPS ani v Hetzner Object Storage

Fotky galérie, logo a hlavná fotka sa ukladajú do Cloudflare R2 (bucket s jurisdikciou `eu`). Na verejnom webe sa zobrazujú cez vlastnú subdoménu za Cloudflare cache, napr. `foto.bks-obkladacskeprace.sk`. Server pri nahratí fotku zmenší cez `sharp` do WebP a do R2 pošle hotové veľkosti. Na VPS ostáva iba SQLite.

Pri našom objeme (do 10 GB, do 100 GB prenosu mesačne) vychádza R2 na $0, prenos (egress) je vždy zadarmo a CDN je v cene. Hetzner Object Storage by stál fixne €6,49 mesačne, nemá CDN a vlastnú doménu nemá zdokumentovanú. Disk na VPS sme nechceli kvôli zálohám a výkonu. Porovnanie všetkých poskytovateľov je v [`docs/research/ulozisko-fotiek.md`](../research/ulozisko-fotiek.md).

## Consequences

- DNS celej domény musí byť na Cloudflare, lebo vlastná doména pre R2 na Free pláne vyžaduje zónu v tom istom účte.
- Jurisdikcia `eu` sa nastavuje pri vytvorení bucketu a neskôr sa nedá zmeniť.
- `r2.dev` URL je iba na vývoj, je rate-limitovaná a bez cache.
- Kód komunikuje s R2 cez S3 API, takže prechod na iného S3 poskytovateľa (Bunny, Hetzner) by mal ostať lacný.
- Záloha v administrácii obsahuje iba DB. Fotky chráni redundancia R2.
