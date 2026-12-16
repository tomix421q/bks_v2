# BKS – Obkladačské práce (web v2)

Verejný prezentačný web obkladačskej firmy BKS. Má tri ciele:

1. Ukázať prácu cez galériu (stena fotiek), ktorú majiteľ dopĺňa v administrácii. V administrácii si mení aj texty, služby, logo a firemné údaje.
2. Byť dohľadateľný cez lokálne SEO.
3. Získať kontakt cez formulár, ktorý pošle e-mail.

Nahrádza starý Next.js web na <https://bks-obkladacskeprace.sk/>.

- **Hlavná špecifikácia:** [`.scratch/bks-web/spec.md`](.scratch/bks-web/spec.md). Pred každou väčšou zmenou si ju prečítaj.
- **Dizajn:** [`.scratch/dizajn-lesk/spec.md`](.scratch/dizajn-lesk/spec.md) (web aj administrácia, administrácia v § 7a).
- **Rozhodnutia:** [`docs/adr/`](docs/adr/).
- **Doménové pojmy:** [`GLOSSARY.md`](GLOSSARY.md).

## Stack

SvelteKit 2 + Svelte 5 (runes), TypeScript, `adapter-node`, Drizzle ORM + SQLite (libsql), Tailwind CSS 4, shadcn-svelte (`vega`, ikony lucide), embla-carousel, motion. Package manager je **bun**.

## Umiestnenie kódu a príkazy

- Appka je priamo v koreni repa (`src/`, `package.json`, `drizzle.config.ts`).
- Príkazy: `bun run dev`, `bun run check`, `bun run lint`, `bun run format`, `bun run test` (Vitest, zavedie ho prvý tiket).
- Testy sú v `tests/` (štruktúra zrkadlí `src/lib`), nie vedľa kódu. Pravidlo je v globálnom `~/.claude/CLAUDE.md`.
- DB: schéma je v `src/lib/server/db/schema.ts`. Lokálna DB je `local.db` (`DATABASE_URL` v `.env`).
  - Na lokálnej DB smieš spustiť `bun run db:push` / `db:generate`.
  - Proti produkčnej DB (VPS) Claude **nikdy** nič nespúšťa. Migrácie na produkcii robí používateľ.

## Štruktúra `src/lib`

- `components/ui/`: vygenerované shadcn komponenty. Upravuj ich len výnimočne, nové pridávaj cez `bunx shadcn-svelte add`.
- `components/atoms/`: univerzálne malé komponenty.
- `components/organism/`: väčšie skladané celky (NavBar, …).
- `content/`: systémové texty UI a predvolené texty webu (SK). Texty, ktoré mení majiteľ, sú v DB. Komponenty v sebe texty natvrdo nemajú.
- `utils/`: zdieľané helpery. Pred písaním novej logiky najprv skontroluj, čo tam už je.
- `server/`: DB, auth, e-mail, spracovanie obrázkov. Nikdy sa neimportuje z klienta.

## UI komponenty a dizajn systém

- **Zákaz duplicity UI:** nekopíruj bloky markupu. Opakovanú kartu, sekciu alebo zoznam sprav ako jeden komponent s `$props()` alebo snippetmi.
- **Farby:** iba sémantické tokeny z témy (`bg-background`, `bg-card`, `text-primary`, `text-muted-foreground`, `border-border`, `chart-*`). Priame farby ako `bg-blue-500` sú zakázané.
- **Nový univerzálny komponent:** najprv navrhni riešenie v chate, potom ho vytvor v `components/atoms/`.
- **Dizajn:** verejný web má smer „Lesk“ (chladný kameň, svetlík, nadpisy v Bodoni Moda, ostré fotky so škárou, tlačidlá ako dlaždice, sklo iba v hlavičke a lightboxe). Rovnaký smer platí aj pre administráciu (od 2026-12-14, jeden súbor tokenov v `:root`, bez skla, tlačidlá `solid` a `line`, nadpisy stránok v Bodoni Moda, rozloženie kompaktné). Dizajn nemeň plošne bez dohody.
- **Responzivita a pohyb:** všetko mobile-first. Animácie musia rešpektovať `prefers-reduced-motion`.

## Kontext pre code review

Ide o **verejný web na internete**. Pri review sa preto sústreď na:

- **SEO:** SSR, unikátne `title`/`description`, OG, `sitemap.xml`, JSON-LD, sémantické HTML, `alt` pri fotkách.
- **Výkon:** veľkosť obrázkov (WebP, `srcset`, lazy loading), Core Web Vitals.
- **Bezpečnosť:**
  - ochrana `/admin` (auth guard v `hooks.server.ts` aj v load/actions)
  - validácia vstupov na serveri
  - honeypot a rate-limit na kontaktnom formulári
  - upload iba obrázkov s limitom veľkosti
- **Svelte 5 runy:** `$derived` má prednosť pred synchronizáciou cez `$effect`.
- **TypeScript:** striktné typy, žiadne zbytočné `any`.

## Komunikácia a workflow

- Komunikuj po slovensky, stručne a vecne.
- Kód, identifikátory a komentáre píš po anglicky. Texty pre používateľov webu sú po slovensky.
- Pri každej zmene stručne vysvetli, prečo sa robí.
- Pri nových konceptoch a refaktoringu najprv navrhni smer a opýtaj sa.
- Špecifikácie a tikety v `.scratch/` píš po slovensky. Kódové identifikátory ostávajú v pôvodnom tvare.

### Viac agentov v jednom repe

Platí, keď v repe pracuje aj iný agent alebo session, a aj vtedy, keď sa to len podozrievaš (v `git status` sú zmeny, ktoré si neurobil, súbor sa na disku zmenil, v `git log` pribudol cudzí commit). Skontroluj to cez `ListAgents` a `git status`.

- **Dohoda pred prácou:** pošli druhému agentovi správu, kto berie ktoré súbory. Súbor, ktorý nepatrí do tvojho zoznamu, neupravuj bez opýtania.
- **Spoločné súbory** (`src/lib/style/layout.css`, `src/lib/content/site.ts`, `app.html`, `routes/(web)/+layout.svelte`): pred úpravou to oznám správou, drž úpravu malú a commitni ju hneď.
- **Cudzie zmeny neprepisuj ani nevracaj.** Ak sa súbor zmenil, ber nový stav ako platný. Ak zmena vyzerá zle, povedz to, nevracaj ju.
- **Commituj iba svoje:** `git add <cesta>` po jednotlivých súboroch, nikdy `git add -A`, `git add .` ani `git commit -a`. Pred commitom skontroluj `git status` a cudzí súbor, ktorý je v indexe, vyraď cez `git restore --staged <cesta>`. Ak v jednom súbore sú tvoje aj cudzie zmeny, commit odlož a dohodni sa.
- **Commituj hneď** po úspešnej kontrole typov a lintu, po malých celkoch, aby strom ostal skoro čistý.
- **Zakázané:** amend, rebase, reset, stash a checkout súborov, lebo zničia prácu druhého agenta. Pushuje iba používateľ.
- Ak kontrola zlyhá len v cudzích súboroch, neopravuj ich, pošli správu.

## Agent skills

### Issue tracker

Issues and specs live as markdown files under `.scratch/` (local tracker). See `docs/agents/issue-tracker.md`.

### Triage labels

Default five roles (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`) as a `Status:` line in each issue file. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context domain docs use the root `GLOSSARY.md` and `docs/adr/`. See `docs/agents/domain.md`.
