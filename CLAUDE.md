# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Repository Is

This is the source for [rweekly.org](https://rweekly.org), a weekly community-curated newsletter about the R programming language. It is a Jekyll-based static site hosted on GitHub Pages (`gh-pages` branch is the main branch).

## Site Architecture

- **Jekyll site**: `_config.yml` configures the site, `_layouts/` holds HTML templates, `_includes/` holds partials. Styles are Sass partials in `_sass/` (`_variables` = Sass vars, light/dark theme tokens and the Epilogue `@font-face`; `_base` = reset, typography, code, images; `_layout`; `_components`; `_pages` = live/about/submit/search; `_utilities` = a11y and print), compiled once by `assets/css/site.scss` into a cached `/assets/css/site.css`. There is no CSS framework: the small reset at the top of `_base.scss` replaces Pure.css/normalize. Shared behaviour lives in `assets/js/site.js`; page scripts are plain files in `assets/js/` (`toc.js`, `archive.js`, `random.js`, `search.js`); vendored libraries (Vue, moment, twemoji, markdown, minisearch) and the self-hosted Epilogue font (`assets/fonts/`) are plain files under `assets/`. No page carries inline `<style>`; the only inline script hook left in the shared head is the tiny theme-before-paint script in `_includes/head.html`. The footer's about blurb and feedback form are `_includes/footer-extras.html`. Pages that need the Live helpers set `body_class: page-live` in their front matter (styles in `_sass/_pages.scss`). **Liked posts**: the star buttons (`_includes/like-button.html`, used by `issue-card.html` and `social-button.html`) store stars in `localStorage` (`liked-posts`, logic at the end of `assets/js/site.js`); `liked.html` + `assets/js/liked.js` list them as cards; the About "Likes" option (`feature-likes`) hides the stars via `body.no-likes`. The class names, `liked-posts` key and `/liked` URL keep the old "like" naming so saved stars and links keep working. Liked stars are purple (`--star`).
- **Navbar items**: defined in `_data/navigation.yml` (text links and dropdowns under `links`, icon buttons under `icons`, and external links shown beside the logo under `brand_links` — the Podcast link, marked with a ↗ icon), rendered by `_layouts/default.html`.
- **Search**: client-side, no external service. `search.json` is a Liquid template that turns every issue, every link line in every issue (the Highlight, Connect and social-embed sections are skipped) and the pages listed in `indexed_pages` into a compact index. `assets/js/search.js` lazy-loads it plus the vendored `assets/js/minisearch.min.js` on first use, and drives the navbar dropdown and `search.html`. It parses the *rendered* post HTML (`<h3>` sections, `<li><a href>` items), so a new post format needs a check of `search.json`. New top-level pages must be added to `indexed_pages` in `search.json`; styles are in the Search section of `_sass/_pages.scss`.
- **Published posts**: `_posts/` — one Markdown file per weekly issue, named `YYYY-MM-DD-<issue>.md`.
- **Current draft**: `draft.md` — the live working draft for the next issue. Contributors submit PRs adding links here.
- **RSS feed list**: `rss_feeds.csv` — CSV with columns `URL`, `ENABLE`, `TWITTER`. New blog feeds are added here (set `ENABLE=1`).
- **R scripts**: `scripts/` — automation scripts for content collection and processing.

## Draft Post Format

Links in `draft.md` (and posts) use this format:
```
+ [Title](URL) - optional description

![Optional image alt text](image-URL)
```

Escape any `|` in a link title as `\|`. Kramdown otherwise renders the line as a table.

Sections in the draft: Highlight, Insights, R in the Real World, R in Organizations, R in Academia, Tutorials, Resources, New Packages, Updated Packages, Videos and Podcasts, Gist & Cookbook, Shiny Apps, Upcoming Events. Editors vote for the Highlight section — contributors should not add content there.

When populating the Highlight section, **copy** links from their original sections — do not remove them. A highlight link should appear in both the `### Highlight` section and its original section.

Images must be HTTPS and hosted at `https://raw.githubusercontent.com/`. Do not add images directly to this repo (keeps repo size small).

### Social embeds (rtistry, Quotes of the Week)

The `### rtistry` and `### Quotes of the Week` sections use raw social embed HTML — not `+ [Title](URL)` links. Paste the full embed blockquote code from Bluesky, Mastodon, or X directly into the section. Each platform uses a different blockquote class:

- **Bluesky**: `<blockquote class="bluesky-embed" ...>` with `<script async src="https://embed.bsky.app/static/embed.js">`
- **Mastodon**: `<blockquote class="mastodon-embed" ...>` with `<script data-allowed-prefixes="https://fosstodon.org/" async src="https://fosstodon.org/embed.js">`

## R Scripts

All scripts are run from the repo root directory.

| Script | Purpose |
|--------|---------|
| `scripts/curatinator.R` | Scrapes enabled RSS feeds (`rss_feeds.csv`) for posts from the last 6 days, fetches new/updated CRAN packages from CRANberries, and writes `curatinator_latest.md` |
| `scripts/get_rss.R` | Helper used by `curatinator.R` — fetches and filters RSS posts by date and reachability |
| `scripts/find_duplicates.R` | Checks `draft.md` for links already present in the last ~20 published posts |
| `scripts/curate_prep.R` | Builds `/tmp/curate_digest.md` for the `/curate` skill: RSS posts not yet in `draft.md` or the last 20 posts (with a page excerpt), CRAN packages ranked by last-week downloads, and a staleness check of `curatinator_latest.md` |
| `scripts/parse_curinator.R` | Parses `curatinator_latest.md` into a tidy data frame |
| `scripts/process_curinator.R` | Uses `ellmer` + OpenAI to classify RSS posts as R-related |
| `scripts/gen_json.R` | Legacy (2016). Writes JSON files to `temp_json/`; nothing on the site uses its output (the Random page reads the committed `json/` archive) |
| `check_url.R` | Legacy URL health check (was run by Travis CI, which is no longer used). Can still be run by hand: `Rscript check_url.R` |
| `scripts/build.R` | Generates `default.nix` via the `rix` package for a Nix-based dev environment |

Run the curatinator to collect content for a new issue:
```r
Rscript -e 'source("scripts/curatinator.R")'
```

Check for duplicate links before publishing:
```r
Rscript -e 'source("scripts/find_duplicates.R"); get_dups()'
```

## Claude Code Skills

Editor workflow skills live in `.claude/skills/`: `/curate`, `/highlights-poll`, `/highlight-images` and `/release`, run in that order each week. `/reset-draft` fixes a stale `draft.md` that wasn't reset after a release. See `.claude/skills/README.md` for what each one does, when to run it and what it needs.

## GitHub Actions

`.github/workflows/actions.yml` — runs `curatinator.R` automatically every Saturday at 09:00 UTC, commits the result to `curatinator_latest.md`.

## Nix Dev Environment

A `default.nix` is generated by `scripts/build.R` using the `rix` package (R 4.5.1). It includes all R package dependencies and system packages (`quarto`, `chromium`, `curl`, `imagemagick`), plus two GitHub-only packages: `rweekly.tools` and `rweekly.highlights`.

## Jekyll / Site Build

Build and serve locally with standard Jekyll:
```sh
bundle install
bundle exec jekyll serve
```

`.travis.yml` is inactive. No CI builds or link-checks the site; the only workflow is `.github/workflows/actions.yml` (weekly curatinator). To check links, run `Rscript check_url.R` by hand (it fails if more than 300 links are broken).

## Fetching Website Content

To read a webpage as clean text (e.g. to inspect a linked article), use any of these:

- **WebFetch tool** — built-in Claude Code tool; use it directly.
- **Jina Reader** — `curl https://r.jina.ai/https://www.example.com` — fallback if WebFetch fails.
- **Defuddle** — `curl https://defuddle.md/example.com` — second fallback.

## Git Commits

When committing, do not add Claude co-authorship (`Co-Authored-By:` trailers). Commits should appear under the user's name only.

## Contributing Workflow

1. Add links to `draft.md` under the appropriate section.
2. Submit a PR against `gh-pages`.
3. The PR template asks contributors to identify which section(s) the content belongs to.
4. Editors merge PRs and handle the weekly release (freeze on Sunday, publish Monday).
5. To add an RSS feed permanently, add a row to `rss_feeds.csv` with `ENABLE=1`.
