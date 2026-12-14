# Free stock-photo services for a Claude Code agent (Pexels, Unsplash, Pixabay, others)

**Verified:** 2026-11-25
**Sources:** primary only (official API docs and license pages, the MCP servers' own GitHub repos and source, the official MCP registry). The URL is given with each claim.
**Context:** public website of BKS (tiling firm). The owner wants an agent to browse bathroom/tile/renovation stock photos.
**Method note:** official pages were read through a page-to-text fetch tool, so wording is paraphrased unless in quotes. Repo stars and dates come from the GitHub API on 2026-11-25.

---

## 1. Comparison

|                       | Pexels                                                                   | Unsplash                                                                         | Pixabay                                                      |
| --------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| API free              | Yes                                                                      | Yes (free tier)                                                                  | Yes                                                          |
| Key                   | Account, key from API page. **Caveat: see 2.1 (issuance may be paused)** | Register as developer, create app, get Access Key                                | Login, key shown on API docs page                            |
| Rate limit            | 200/hour, 20,000/month (can be raised for free)                          | Demo 50/hour; 1,000/hour (production / free tier per developers page)            | 100 requests per 60 s per key; 24 h cache required           |
| Attribution (API)     | Required: prominent Pexels link plus photographer credit "when possible" | Required by API guidelines: credit photographer and Unsplash, with links and UTM | "Show where images come from" when displaying search results |
| Attribution (licence) | Not required                                                             | Not required                                                                     | Not required                                                 |
| Hotlinking            | Docs silent                                                              | **Required** (use API URLs directly), plus download-tracking call                | **Permanent hotlinking forbidden**, download to own server   |
| Official MCP          | None found                                                               | None found                                                                       | None found                                                   |
| Community MCP         | Yes, several                                                             | Yes, several (largest 239 stars)                                                 | Yes, small ones                                              |

## 2. Per-service findings

### 2.1 Pexels

1. **Free / key.** "All content is available free of charge." Anyone with a Pexels account can request a key, "which you will receive instantly". Source: <https://www.pexels.com/api/documentation/>.
   - **Conflict between two official pages:** <https://www.pexels.com/api/new/> says "New API key issuance is currently paused and cannot be requested." (appears twice on the page). The documentation page above does not mention a pause. Treat key availability as unconfirmed and check by logging in at <https://www.pexels.com/api/new/>.
2. **Rate limits.** Default 200 requests/hour and 20,000/month. Higher or unlimited limits are possible at no cost if the API terms (attribution) are met. Response headers `X-Ratelimit-Remaining` / `X-Ratelimit-Reset`. Source: <https://www.pexels.com/api/documentation/>.
3. **Licence.** Free for commercial use including websites and marketing, with modification. Attribution is "not necessary but always appreciated". Not allowed: showing identifiable people in a bad light, selling unaltered copies, implying endorsement by people or brands, redistributing on other stock/wallpaper platforms, using an image as a trademark or business name. Source: <https://www.pexels.com/license/>.
4. **API terms.**
   - Show a prominent link to Pexels (text link or logo) and credit photographers when possible, ideally linking to the photo page. Example from the page: "Photo by John Doe on Pexels". Do not copy Pexels' core functionality. Abuse or circumventing the limit leads to termination. Sources: <https://www.pexels.com/api/documentation/>, <https://www.pexels.com/api/new/>.
   - Hotlinking is not addressed in either page. The terms linked from the docs were not retrievable by the fetch tool, so read them in a browser before launch.
   - Note: the API page asks for attribution while the licence says it is optional. For a one-off site use of downloaded images the licence applies; the attribution duty applies to apps displaying API results. Adding a credit in the footer or image caption is a cheap way to satisfy both (my inference, not a statement from Pexels).
5. **MCP.** No official server. The `github.com/pexels` org (listed via <https://api.github.com/orgs/pexels/repos>) has SDKs and plugins, no MCP repo. Community servers:
   - `garylab/pexels-mcp-server`, 31 stars, last push 2025-11-02, no licence file, on PyPI. Tools: `photos_search`, `photos_curated`, `photo_get`, `videos_search`, `videos_popular`, `video_get`, `collections_featured`, `collections_media`. Setup: `uvx pexels-mcp-server` with env `PEXELS_API_KEY`. <https://github.com/garylab/pexels-mcp-server>
   - `CaullenOmdahl/pexels-mcp-server`, 11 stars, GitHub push 2026-11-23 (HEAD commit in a shallow clone is dated 2025-06-01, so activity is unclear), ISC. Tools: `searchPhotos`, `downloadPhoto` (returns a link, filename and attribution; README tells the client to use curl to download), `getCuratedPhotos`, `getPhoto`, video and collection tools. Needs Node 18+ and `PEXELS_API_KEY`; run from source (`pnpm build`), no documented `npx` command. <https://github.com/CaullenOmdahl/pexels-mcp-server>
   - Others in the official MCP registry (`io.github.codeChap/pexels` 1 star, `developer-ishan/pexels` 3 stars, `hanoak/pexels-mcp-server` 2 stars, `pipeworx-io/pexels` 0 stars) are tiny. Registry: <https://registry.modelcontextprotocol.io/v0/servers?search=pexels>.
6. **Direct API.** Trivial: `curl -H "Authorization: YOUR_API_KEY" "https://api.pexels.com/v1/search?query=bathroom+tiles"`. Source: <https://www.pexels.com/api/documentation/>.

### 2.2 Unsplash

1. **Free / key.** Free option with all endpoints; "Register and start using right away"; the developers page states up to 1,000 requests/hour. Enterprise (Unsplash+ images, unlimited) is paid. Source: <https://unsplash.com/developers>. Auth is the app's Access Key in header `Authorization: Client-ID YOUR_ACCESS_KEY` or `client_id` query parameter. Source: <https://unsplash.com/documentation>.
2. **Rate limits.** Demo-mode apps 50 requests/hour; 1,000/hour after production approval. Only JSON calls to `api.unsplash.com` count, image files on `images.unsplash.com` do not. Source: <https://unsplash.com/documentation>. A rate-limit increase is likely rejected unless the app shows it follows the guidelines. Source: <https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines>.
3. **Licence.** Free commercial and non-commercial use, no permission needed, attribution not required (suggested "Photo by [Photographer] on Unsplash"). Cannot sell unless significantly modified; cannot compile images to build a competing service. Source: <https://unsplash.com/license>.
4. **API rules (stricter than the licence).**
   - Hotlinking is **required**: image URLs returned by the API must be used directly or embedded, so Unsplash can count views. Sources: <https://unsplash.com/documentation>, <https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines>.
   - Download tracking: call `GET /photos/:id/download` (the URL in `photo.links.download_location`) whenever the app does something like a download, such as inserting a photo into content. That endpoint only increments the count and must not be used to fetch the file; use `photo.urls`. Sources: same two pages.
   - Attribution: credit Unsplash and the photographer, link to the photographer's profile; links back to Unsplash should carry `?utm_source=your_app_name&utm_medium=referral`. Source: API guidelines page above.
   - Rules on storing/caching images are not stated on the fetched pages. For a site that self-hosts processed WebP copies (as BKS does, see `docs/adr/0002-fotky-na-vps.md`) this conflicts with the "use API URLs directly" rule. This is a legal grey area; ask Unsplash (api@unsplash.com is the contact the guidelines give) or prefer another source.
5. **MCP.** No official server (the `unsplash` GitHub org has no repo with "mcp" in the name, via <https://api.github.com/orgs/unsplash/repos>). Community:
   - `hellokaton/unsplash-mcp-server`, **239 stars**, MIT, last push 2026-10-12. One tool, `search_photos` (query, page, per_page, order_by, color, orientation). It returns id, description, `urls`, width and height only. No attribution fields and no download-tracking call. Python with `uv`, config block: `command: uv`, `args: ["run","--with","fastmcp","fastmcp","run","./server.py"]`, env `UNSPLASH_ACCESS_KEY`. <https://github.com/hellokaton/unsplash-mcp-server>
   - `cevatkerim/unsplash-mcp`, 40 stars, MIT, last commit 2026-01-10. Search and random photos, download tracking, `attribution_text` and `attribution_html` in results. README gives a Claude Code `.mcp.json` entry running `.venv/bin/fastmcp run server.py` with env `UNSPLASH_ACCESS_KEY`. <https://github.com/cevatkerim/unsplash-mcp>
   - `drumnation/unsplash-smart-mcp-server` (64 stars, last push 2026-01-17) also exists; it was not inspected. Listing: <https://api.github.com/search/repositories?q=unsplash+mcp&sort=stars>.
6. **Direct API.** Easy: `curl -H "Authorization: Client-ID $KEY" "https://api.unsplash.com/search/photos?query=bathroom+tiles"` (header form from <https://unsplash.com/documentation>; path from my knowledge of the API, not re-verified here).

### 2.3 Pixabay

1. **Free / key.** Free; a key is required on every request and is shown after login. Endpoint `https://pixabay.com/api/` with `key` parameter. Source: <https://pixabay.com/api/docs/>.
2. **Rate limits.** 100 requests per 60 seconds per key, HTTP 429 when exceeded, higher limit on request for well-implemented apps. Bulk automated queries and systematic mass downloads are prohibited. **Requests must be cached for 24 hours.** Source: <https://pixabay.com/api/docs/>.
3. **Licence.** Commercial and non-commercial use, attribution not required (appreciated). No standalone sale or distribution (unmodified, or only filtered/recoloured/resized/cropped, counts as standalone). Recognisable trademarks/logos cannot be used commercially in connection with goods or services. Pixabay does not warrant that third-party consents exist (people, property). Sources: <https://pixabay.com/service/license-summary/>, <https://pixabay.com/service/terms/>.
4. **API rules.** Show where images come from when displaying search results. Returned URLs may be used to temporarily display results; **permanent hotlinking is not allowed, download images to your own server.** Source: <https://pixabay.com/api/docs/>. Also: `webformatURL` (max 640 px) is valid for 24 h; `largeImageURL` max 1280 px; `fullHDURL`/`imageURL` (original) only for accounts approved for full API access. Same source.
5. **MCP.** No official server. Community: `Unlock-MCP/pixabay-mcp-server` (13 stars, last push 2025-06-29), `zym9863/pixabay-mcp` (10 stars, 2026-03-22), `hanoak/pixabay-mcp-server` (1 star, 2026-10-14), `maccydee/pixabay-mcp` (1 star, 2026-08-18; advertises 24 h caching). All tiny. Source: <https://api.github.com/search/repositories?q=pixabay+mcp&sort=stars>. Registry: <https://registry.modelcontextprotocol.io/v0/servers?search=pixabay>.
6. **Direct API.** Trivial: `curl "https://pixabay.com/api/?key=$KEY&q=bathroom+tiles&image_type=photo"`. Source: <https://pixabay.com/api/docs/>.

### 2.4 Multi-provider MCP (Pexels + Unsplash + Pixabay)

`jeanpfs/stock-images-mcp`: 6 stars, MIT, on npm, last push 2026-11-16 (head commit 2026-11-12), CI badge, SECURITY.md. <https://github.com/jeanpfs/stock-images-mcp>

- Tools: `search_images` (`query`, `provider` pexels|unsplash|pixabay|all, `count` max 20, `orientation`) and `download_image` (https URLs only on the three provider domains, `image/*` only, 50 MiB cap, 30 s timeout, no overwrite, path-escape protection, calls Unsplash's download endpoint as required).
- Results carry `author` and `authorUrl` for credit.
- Env keys: `PEXELS_API_KEY`, `UNSPLASH_API_KEY`, `PIXABAY_API_KEY` (at least one); optional `STOCK_IMAGES_DOWNLOAD_DIR` (default `./downloads`). Needs Node 22+.
- Config from README (`~/.claude/mcp.json` style): `{"mcpServers":{"stock-images":{"command":"npx","args":["-y","stock-images-mcp"],"env":{...}}}}`.
- It does not take a single provider's key requirement away, but it is the only candidate I found that covers all three, handles Unsplash tracking, and downloads safely.

### 2.5 Other free sources worth considering

- **Openverse** (WordPress-run aggregator of openly licensed media). The API has an anonymous tier and a registered "Standard" tier gained by authenticating; the exact numbers are not on the fetched pages. Source: <https://docs.openverse.org/api/reference/authentication_and_throttling.html>. Licences vary per item (CC BY, CC0, ...), so attribution is often required and must be checked per image. Quality of tiling/renovation photos is likely lower than the three above (my assessment). Not researched further.
- **Wikimedia Commons**: not researched; licences vary per file.

## 3. Can the agent actually SEE the image?

Checked by grepping the cloned source of `jeanpfs/stock-images-mcp`, `hellokaton/unsplash-mcp-server`, `CaullenOmdahl/pexels-mcp-server` and `cevatkerim/unsplash-mcp` for `ImageContent`, `type: "image"`, `base64` and `Image(`: **no match in any of them.** I did not inspect `garylab/pexels-mcp-server`.

- The servers return metadata and URLs only (the CaullenOmdahl README says explicitly the client should download with `curl`).
- Practical way to "see" a photo: `download_image` (jeanpfs) or `curl -o` a small-size URL into a scratch folder, then open it with the Read tool, which displays image files. This costs one extra step per candidate, so ask for thumbnails or small sizes when judging.
- The agent could also judge from `description` text alone, but that is unreliable for choosing visuals.

## 4. Setup for Claude Code

Claude Code can add a stdio server with `claude mcp add`. The `claude mcp add` syntax below is the standard CLI form built from the repos' documented `command`/`args`/`env`; none of the READMEs I read print a literal `claude mcp add` line.

```bash
# multi-provider, needs Node 22+; use only the keys you have
claude mcp add stock-images \
  -e PEXELS_API_KEY=... -e UNSPLASH_API_KEY=... -e PIXABAY_API_KEY=... \
  -e STOCK_IMAGES_DOWNLOAD_DIR=/tmp/stock-downloads \
  -- npx -y stock-images-mcp
```

Equivalent `.mcp.json` entry is the JSON in section 2.4. Keep keys out of git (use user scope: `--scope user`, or an untracked env file).

Without MCP: one `curl` per provider as in sections 2.1, 2.2 and 2.3. A 20-line shell script that searches, prints id, author, description and a thumbnail URL, then downloads a chosen thumbnail is enough, and avoids trusting a 0-6 star community package with API keys.

## 5. Recommendation

1. **Pixabay + Unsplash through `jeanpfs/stock-images-mcp`, with Pexels added if a key can be obtained.** Reasons: one server for all three, safe download tool, Unsplash tracking handled, MIT, recently maintained. Pixabay is the least bureaucratic (no attribution obligation, key from login, clear 100/60 s limit) and the licence allows commercial use on a website. Pexels has the best photo quality for architecture/interiors in my experience (not a sourced claim) but key issuance may be paused (see 2.1).
2. **Fallback: a small own curl script** for the one or two providers actually used. Same effect, no third-party code holding keys, and trivial to maintain.

## 6. Caveats

- All MCP servers here are community projects with 0-239 stars. None is official. Review the source (they are small) before giving them keys; the keys are low-risk, free-tier ones.
- **Hosting vs terms:** BKS self-hosts photos (`docs/adr/0002-fotky-na-vps.md`). Pixabay requires you to download and self-host (fits). Unsplash's API guidelines require hotlinking the API URLs plus tracking (does not fit self-hosting; licence itself allows download). Pexels API docs are silent on hotlinking; its licence allows use with modification.
- **Pexels key issuance** looks paused on one official page and available on another. Check before planning around it.
- **People and brands in photos:** all three licences exclude implying endorsement; Pixabay and Pexels warn about identifiable people and trademarks. For a company site avoid recognisable people and visible brand logos on tools or tiles, and do not present stock images as BKS's own completed work (the gallery goal in CLAUDE.md is showing real work; this is an editorial concern, not a licence one).
- **Attribution:** not legally required by any of the three licences, but API terms of Pexels and Unsplash ask for credit when displaying API results. A small "Photo: name / Provider" caption or a credits page is cheap insurance.
- Rate limits are no obstacle for this use (a few dozen searches).
- Unsplash hourly figures differ between pages (50 demo vs 1,000 free tier); see 2.2.
- Page text was read via a summarising fetch tool, not raw HTML. Terms pages linked from the Pexels API docs could not be read, so read them directly before launch.
