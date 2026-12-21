# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Repository Is

This is the source for [rweekly.org](https://rweekly.org), a weekly community-curated newsletter about the R programming language. It is a Jekyll-based static site hosted on GitHub Pages (`gh-pages` branch is the main branch).

## Site Architecture

- **Jekyll site**: `_config.yml`, `_layouts/`, `_includes/`. Styles are Sass partials in `_sass/` (`_variables` = Sass vars, theme tokens, `@font-face`; `_base`, `_layout`, `_components`, `_pages`, `_utilities` = a11y and print) compiled by `assets/css/site.scss`; no CSS framework. Shared JS is `assets/js/site.js` (loaded in `<head>`, so wait for `DOMContentLoaded` before looking up page elements); page scripts and vendored libraries (twemoji, minisearch) are plain files under `assets/`. No inline `<style>`. Inline scripts are limited to: the theme-before-paint hook and JSON-LD in `_includes/head.html`, the Twitter embed loader in `_includes/inf.html`, and `random.html`. Prefer a file under `assets/js/` for anything new. Social embeds (Mastodon, X, Bluesky) get a small top and bottom margin from the Components section of `_sass/_components.scss`.
- **Feedback widget**: `_includes/feedback.html` is the star rating plus optional feedback form ("Did you enjoy this post?"); `_layouts/post.html` includes it after the `<!--page-body-end-->` marker (so the link and reading-time stats ignore it) and above the newer/older nav. Drafts and pages do not get it. Params: `id` (unique per page if used twice), `title`, `form=false` for stars only, `demo=true` to skip the network (used by `formatting.md`). The endpoints are `feedback.rating_url` (GET on a star click, sent straight away) and `feedback.form_url` (POST of `{value, desc, email, path}`) in `_config.yml`; they are the external `api.rweekly.org`, nothing in this repo serves them. The include copies them into `data-*` attributes and `assets/js/feedback.js` (loaded `defer` from `head.html`) initialises every `.feedback` on the page, so no per-page script tag is needed. Styles: `.rating` and `.feedback` in `_sass/_components.scss`; it is hidden without JS and in print. The title is a `<p>` so it stays out of the TOC.
- **Saved preferences**: one About switch, "Remember user preferences" (on by default, `remember-prefs` in `localStorage`). Every convenience choice (dark mode `night`, Random years `random-years`, homepage layout `home-view`, show origin `origin`) is read and written through `rweeklyPrefs` in `site.js`; never touch `localStorage` for a preference directly. Switching it off deletes those keys. Liked posts are not deleted but need the switch on. Add any new preference key to `KEYS` in `rweeklyPrefs`.
- **Homepage layout**: grid (default) or list, from the icon toggle above the cards in `index.html`. `assets/js/home-view.js` sets `html.view-list` before the cards are parsed (no flash) and saves the choice; list styles are under `.view-toggle` in `_sass/_components.scss`.
- **Liked posts**: star buttons (`_includes/like-button.html`) store stars in `localStorage` (`liked-posts`, logic at the end of `site.js`); `liked.html` + `liked.js` list them; turning off the About "Remember user preferences" switch hides them via `body.no-likes`. The names keep "like" so saved stars and `/liked` links keep working.
- **Typography**: headings use the major second scale from `_sass/_variables.scss`. Do not set a heading `font-size` locally unless it is a deliberate display or label size (title block hero, footer column labels). Footer column labels are `<p class="footer-col-title">`, not headings, so pages do not skip levels. h4 to h6 are upright and `.post h3` has no side bar (it read as a blockquote). `pre` wraps long lines at every width and has `1rem` padding; Rouge's `.highlight` supplies the padding for highlighted blocks.
- **Random page**: `random.html` deals six links from `search.json` (each link carries its post date) filtered by the year slider (`year-range.html` + `year-range.js`, range saved in `localStorage` as `random-years`). Saving goes through `rweeklyPrefs`, so the About switch controls it. The 404 page has no random links. The old `json/` archive and `assets/js/markdown.min.js` are unused.
- **SEO and social tags**: `_includes/head.html` writes them all itself (no `jekyll-seo-tag`), each tag once, including JSON-LD and `rel=prev/next`. A page can set `og_title` and `og_description` front matter to override only the Open Graph and Twitter title and description. The preview image is `public/seo.webp`, set as `image:` in `_config.yml`; a page or post can override it. `draft.md`, `for-editor-only-draft.txt` and `formatting.md` set `image: /public/seo.webp` (a site-relative path that `head.html` turns into an absolute URL, so never hardcode the host) and carry `noindex: true` plus `sitemap: false`, as do `liked.html` and `search.html`. The `/release` skill writes new issues with its own front matter (the draft's is not copied), so the noindex flags do not reach published posts. Existing posts keep `public/facebook.png` on purpose, so keep that file.
- **Banner colours**: the navbar, title block and footer have their own theme tokens, `--banner-*` and `--footer-*` in `_sass/_variables.scss`. Light mode is lavender with dark text and the purple accent; dark mode (`html.night`) is the dark purple and gold look. Never hard-code a colour in those three areas (or on `--on-dark` buttons and badges, which follow the same tokens); change the token. The star tile and its opacity are the same in both themes. `site.js` keeps `<meta name="theme-color">` in step with the theme.
- **Buttons and badges**: every text pill button is `_includes/button.html` and every small pill label is `_includes/badge.html` (styles in the Buttons and Badges sections of `_sass/_components.scss`). Use them instead of new CSS; read the includes for the options. JS that builds them (`liked.js`, `search.js`) uses the same classes. Icon buttons (`.icon-btn`), the navbar, the TOC button and the `.sr-chip` filter toggles are separate. `formatting.md` shows every variant.
- **Back to top**: `_layouts/default.html` renders a "Back to top" `button.html` (`.to-top` row, styles next to the sticky footer in `_sass/_components.scss`) between `<main>` and the footer on every page. It is a plain `#top` link to `<body id="top">`, with no JS; smooth scrolling comes from `html { scroll-behavior }`. Hidden in print.
- **Internal links and `baseurl`**: every internal link in templates, pages and `search.json` must go through `relative_url` or be built from `site.baseurl`; never write a bare `href="/..."`. Production has `baseurl: ""`, so a bare link only breaks on a subpath deploy (the test deploy uses `baseurl: "/rweekly.org"`, see the `TEST DEPLOY` comments in `_config.yml`). JS gets the base from its own script URL (`search.js`) or `data-base` (`random.js`).
- **Navbar**: items are in `_data/navigation.yml` (`links`, `icons`, and `brand_links` for the Podcast link beside the logo; the footer columns are `footer` in the same file), rendered by `_layouts/default.html`. The bar uses the title block's `--banner-bg` gradient so the two merge with no seam (the footer has its own, `--footer-bg`). Structure is in the Masthead section of `_sass/_layout.scss`, colours in the Navbar section of `_sass/_components.scss`. Below 992px the links collapse into a panel opened by `#nav-toggle` (`.nav-open` on `.masthead`); `default.html` carries a second copy of `brand_links` in the panel (`.brand-link-panel`). `site.js` exposes `window.rweeklyNav.reveal()` for the `/` search shortcut in `search.js`.
- **Search**: client-side. `search.json` is a Liquid template indexing every issue, every link line (Highlight, Connect and social-embed sections skipped) and the pages in `indexed_pages`. `search.js` lazy-loads it plus `minisearch.min.js` and parses the *rendered* post HTML (`<h3>` sections, `<li><a href>`), so a new post format needs a check of `search.json`. New top-level pages must be added to `indexed_pages`.
- **Content files**: `_posts/` (one issue per file, `YYYY-MM-DD-<issue>.md`), `draft.md` (the next issue; contributors PR links here), `rss_feeds.csv` (`URL`, `ENABLE`, `TWITTER`; set `ENABLE=1` for new feeds), `scripts/` (R automation).

### Layouts

`default` is only the shell: head, navbar, `<main>`, footer. `page` extends it and is the base for every other layout. It renders the full-width title block (`_includes/title-block.html`, directly under the navbar, sharing its gradient; the star pattern covers the whole block evenly and `.title-block-content` carries a feathered backing in the same gradient so text stays readable over it), then a `.container` with the body (`article.page-body`) and, when present, the floating TOC. `post` and `draft` extend `page`.

```
default.html      shell: <head>, navbar, <main id="main">{{ content }}</main>, footer
└─ page.html      title block (full width)  +  .container > .page-layout [ .page-main | TOC ]
   ├─ post.html   prev/next nav (+ related posts, added by page.html)         _posts/*.md
   └─ draft.html  nothing extra                                               draft.md
```

Pages that use `layout: page` directly: `index.html` (the home page: front matter plus the issue-card grid and pager), `about.md`, `archive.md`, `feedlist.html`, `liked.html`, `privacy.html`, `search.html`, `submit.html`, `random.html`, `404.html`, `formatting.md` (the test page that renders every text format and template feature; update it when a component is added). Markdown pages should stay mostly Markdown: configure the chrome in front matter instead of writing HTML.

| Front matter | Effect |
|---|---|
| `title` | Page title (tab, SEO) and the H1 unless `heading` is set |
| `heading` | H1 text when it should differ from `title` (`formatting.md` shows "Formatting test page" as its H1) |
| `hero: true` | Larger title and subtitle in the title block (home page) |
| `subtitle` | Line under the H1 in the title block |
| `actions` | Buttons in the title block, see below |
| `wide: true` | Body uses the full container width instead of the 46-68rem reading measure |
| `toc: true` | Floating table of contents (post and draft always have one; it hides itself with fewer than 2 headings) |
| `body_class` | Extra class on `<body>` (e.g. `page-liked`) |

```yaml
actions:
  - text: Read the latest post
    latest: true                 # links to the newest post (front matter is not Liquid)
    primary: true                # solid (gold in dark mode, purple in light mode); without it the button is an outline pill
    icon: book                   # optional, shown before the text: any symbol id in _includes/icon-sprite.html without the `i-`
  - text: Podcast
    url: https://serve.podhome.fm/r-weekly-highlights
  - text: Submit a link
    url: /submit                 # "/..." gets site.baseurl; anything containing "//" is left alone
```

Things that are keyed on `page.layout` rather than front matter: the stats row and filter box in the title block (`post`, `draft`), `id="posts-content"` plus the TOC (`post`, `draft`) and the related-posts block (`post`). `post.html` puts an `<!--page-body-end-->` marker before its nav so the "N links / min read" stats only count the issue body.

`home` and `null` are not layout files (the home page is `index.html` on `layout: page`). `layout: null` in front matter tells Jekyll to apply no layout at all (raw output, no navbar).

## Draft Post Format

Links in `draft.md` (and posts) use this format:
```
+ [Title](URL) - optional description

![Optional image alt text](image-URL)
```

Escape any `|` in a link title as `\|`. Kramdown otherwise renders the line as a table.

Sections in the draft: Highlight, Insights, R in the Real World, R in Organizations, R in Academia, Tutorials, Resources, New Packages, Updated Packages, Videos and Podcasts, Gist & Cookbook, Shiny Apps, R Internationally, R Project Updates, Call for Participation, Upcoming Events in 3 Months, Grants & Funding, Datasets, Connect, rtistry, Quotes of the Week. Editors vote for the Highlight section — contributors should not add content there.

When populating the Highlight section, **copy** links from their original sections — do not remove them. A highlight link should appear in both the `### Highlight` section and its original section.

Images must be HTTPS and hosted at `https://raw.githubusercontent.com/`. Do not add images directly to this repo (keeps repo size small).

### Social embeds (rtistry, Quotes of the Week)

The `### rtistry` and `### Quotes of the Week` sections use raw social embed HTML — not `+ [Title](URL)` links. Paste the full embed blockquote code from Bluesky, Mastodon, or X directly into the section. Each platform uses a different blockquote class:

- **Bluesky**: `<blockquote class="bluesky-embed" ...>` with `<script async src="https://embed.bsky.app/static/embed.js">`
- **Mastodon**: `<blockquote class="mastodon-embed" ...>` with `<script data-allowed-prefixes="https://fosstodon.org/" async src="https://fosstodon.org/embed.js">`
- **X**: `<blockquote class="twitter-tweet">` with `<script async src="https://platform.twitter.com/widgets.js">`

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
| `scripts/gen_json.R` | Legacy (2016). Writes JSON files to `temp_json/`; nothing on the site uses its output. The Random page reads `search.json` (links with their issue dates) and filters it by the year slider, whose range is kept in `localStorage` (`random-years`); the old `json/` archive is unused |
| `check_url.R` | Legacy URL health check (was run by Travis CI, which is no longer used). Can still be run by hand: `Rscript check_url.R` |
| `scripts/build.R` | Generates `default.nix` via the `rix` package for a Nix-based dev environment |
| `scripts/curinator_system_prompt.md` | System prompt read by `process_curinator.R`: the section categories and the JSON answer format for classifying RSS posts |
| `scripts/cranberries.R` | Older standalone CRANberries helper that prints new and updated CRAN package links as Markdown |
| `scripts/process_versions.R` | `process_versions()` turns highlighted CRAN package links in an Rmd into canonical CRAN links |
| `scripts/resize_images.R` | Re-sizes and uploads images to the `rweekly/image` repo with `rweekly.tools` (raw images go in `scripts/img_raw/`) |
| `scripts/collect_rweekly_submit_tweets.R` | Legacy. Collects tweets from the `@rweekly_submit` account with `rtweet` |
| `scripts/check_json.R` | Legacy. Checks the links in the old `json/` archive |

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

A `default.nix` is generated by `scripts/build.R` using the `rix` package (R 4.5.1). It includes the R packages listed in `scripts/build.R` and system packages (`quarto`, `chromium`, `curl`, `imagemagick`), plus two GitHub-only packages: `rweekly.tools` and `rweekly.highlights`. `RCurl` and `urltools` (used by `scripts/get_rss.R`) and `ellmer` and `ragnar` (used by `scripts/process_curinator.R`) are not in it and need installing separately.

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
