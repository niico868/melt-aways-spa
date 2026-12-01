# Audit skills for this site

Claude Code loads every folder here as a skill when it works in this repo.
They are plain instructions (markdown). None run on the live site or affect the build.

| Skill | What it's for | Source (commit) |
|---|---|---|
| `cro` | Why a page isn't converting; what to change first. Use `references/form.md` for the booking form | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) @ `2bf95ed` (MIT) |
| `copywriting` | Rewriting headlines, CTAs and page copy | same |
| `signup` | Sign-up / registration flows (written for SaaS; `cro` + `form.md` fits /booking better) | same |
| `web-design-guidelines` | 100+ UI rules checked against the code, reported as `file:line` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) @ `5a37a63` (MIT). Rules snapshot SHA-256 verified |
| `web-quality-audit` | Lighthouse-style audit; links to `performance`, `core-web-vitals`, `accessibility`, `seo`, `best-practices` | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) @ `afa8da9` (MIT) |

Reviewed before adding (Dec 1 2026): no network calls, no installs, no API keys.
The only script, `web-quality-audit/scripts/analyze.sh`, is a read-only grep of local HTML files.
The `evals/` folders from upstream were left out.

Business context the `cro`/`copywriting`/`signup` skills read first lives in `../product-marketing.md`.

To update a skill, copy the folder again from its source repo and update the commit above.
