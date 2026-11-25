# BKS – Obkladačské práce (web v2)

Verejný prezentačný web obkladačskej firmy BKS: galéria prác, lokálne SEO a kontaktný formulár. Obsah (texty, služby, fotky, firemné údaje) spravuje majiteľ v administrácii. Nahrádza starý web na <https://bks-obkladacskeprace.sk/>.

Špecifikácia: [`.scratch/bks-web/spec.md`](.scratch/bks-web/spec.md).

## Stack

SvelteKit 2 + Svelte 5, TypeScript, `adapter-node`, Drizzle ORM + SQLite (libsql), Tailwind CSS 4, shadcn-svelte. Package manager je **bun**.

## Príkazy

```sh
bun install
bun run dev      # vývojový server
bun run check    # kontrola typov (svelte-check)
bun run lint     # prettier + eslint
bun run format   # formátovanie
bun run test     # testy (Vitest)
bun run db:push  # aplikuje schému na lokálnu DB (DATABASE_URL v .env)
```

## Nasadenie

Web beží ako Docker kontajner v Coolify, databáza aj fotky sú na volume `/data` ([ADR 0002](docs/adr/0002-fotky-na-vps.md)). Ručné kroky (GitHub, Resend, Umami, Coolify, DNS na WebSupporte, kontrola) prejde sprievodca:

```sh
./scripts/wizard-nasadenie.sh
```

Hodnoty uloží do `.env.production` (v gite ignorovaný), odkiaľ ich vložíš do Coolify. Podrobnosti sú v [`docs/nasadenie.md`](docs/nasadenie.md).
