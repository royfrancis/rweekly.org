---
layout: page
title: "Formatting"
heading: "Formatting test page"
subtitle: "Every text format and template feature available on this site, rendered once."
description: "This is to test formatting"
image: /public/seo.webp
noindex: true
sitemap: false
toc: true
actions:
  - text: Primary button
    url: /
    primary: true
    icon: book
  - text: Outline button
    url: /submit
---

This page is rendered with `layout: page` and `toc: true`. Pages use [kramdown](https://kramdown.gettalong.org/) (GitHub-flavoured input), Liquid, `jekyll-gist` and `jemoji`. Text formatting is not scoped to a layout: a post, the draft and every other page format the same Markdown identically, so what you see here is what a post renders. The front matter above also exercises the title block: `heading`, `subtitle` and `actions` (a solid and an outline button). Each section shows the source in a code block first, then the rendered result.

```
---
layout: page
title: "Test"
heading: "Formatting test page"
subtitle: "Line under the heading"
toc: true
actions:
  - text: Primary button
    url: /
    primary: true
    icon: book
  - text: Outline button
    url: /submit
---
```

## Headings

Only `h2` and `h3` appear in the floating table of contents and get a copy-link `#` anchor.

```
## Level 2 heading
### Level 3 heading
#### Level 4 heading
##### Level 5 heading
###### Level 6 heading
```

### Level 3 heading
#### Level 4 heading
##### Level 5 heading
###### Level 6 heading

### Custom heading id {#my-custom-id}

A heading can get a fixed id with `{% raw %}{#my-custom-id}{% endraw %}`, which makes it linkable.

```
### Custom heading id {#my-custom-id}

[Jump to it](#my-custom-id)
```

[Jump to it](#my-custom-id).

## Text formatting

### Character styles

| Markdown | Rendered |
|---|---|
| `**Bold text**` or `__Bold text__` | **Bold text** |
| `*Italic text*` or `_Italic text_` | *Italic text* |
| `***Bold and italic***` | ***Bold and italic*** |
| `~~Strikethrough~~` | ~~Strikethrough~~ |
| `` `Inline code` `` | `Inline code` |
| `H<sub>2</sub>O` | H<sub>2</sub>O |
| `x<sup>2</sup>` | x<sup>2</sup> |
| `<mark>Highlighted</mark>` | <mark>Highlighted</mark> |
| `<kbd>Ctrl</kbd> + <kbd>C</kbd>` | <kbd>Ctrl</kbd> + <kbd>C</kbd> |
| `<u>Underline</u>` | <u>Underline</u> |
| `<small>Small text</small>` | <small>Small text</small> |
| `--` (en dash) | -- |
| `---` (em dash) | --- |
| `...` (ellipsis) | ... |
| `"Smart quotes"` and `it's` | "Smart quotes" and it's |
| `[link](https://example.com/)` | [link](https://example.com/) |
| `<https://example.com/>` | <https://example.com/> |
| `[link with title](https://example.com/ "Hover title")` | [link with title](https://example.com/ "Hover title") |
| `<abbr title="Hypertext Markup Language">HTML</abbr>` | <abbr title="Hypertext Markup Language">HTML</abbr> |

### Paragraphs and line breaks

```
A paragraph is separated from the next by a blank line.

A line ending in two trailing spaces  
breaks without starting a new paragraph, and so does a trailing backslash:\
this line follows it.
```

A paragraph is separated from the next by a blank line.

A line ending in two trailing spaces  
breaks without starting a new paragraph, and so does a trailing backslash:\
this line follows it.

### Blockquote

```
> This is a block quote. This
> paragraph has two lines.
>
> 1. This is a list inside a block quote.
> 2. Second item.
>
> > A nested quote.
```

> This is a block quote. This paragraph has two lines.
>
> 1. This is a list inside a block quote.
> 2. Second item.
>
> > A nested quote.

### Rule

A horizontal line is three or more `*`, `-` or `_` on their own line.

```
---
```

---

### Footnotes

```
An example of a footnote reference.[^1] Another one with a longer note.[^long]

[^1]: That reference refers to this footnote.
[^long]: Footnotes can hold several paragraphs, `code` and **formatting**.
```

An example of a footnote reference.[^1] Another one with a longer note.[^long]

[^1]: That reference refers to this footnote.
[^long]: Footnotes can hold several paragraphs, `code` and **formatting**.

### Definition list

```
Term
: Definition of the term.

Another term
: First definition.
: Second definition.
```

Term
: Definition of the term.

Another term
: First definition.
: Second definition.

### Abbreviations

kramdown expands abbreviations defined anywhere in the document, so hovering over R, CRAN or RSS shows the full text.

```
R is hosted on CRAN and this site publishes an RSS feed.

*[R]: The R programming language
*[CRAN]: Comprehensive R Archive Network
*[RSS]: Really Simple Syndication
```

R is hosted on CRAN and this site publishes an RSS feed.

*[R]: The R programming language
*[CRAN]: Comprehensive R Archive Network
*[RSS]: Really Simple Syndication

### Attributes on blocks and spans

kramdown's inline attribute lists add classes, ids and styles.

```
A paragraph with a custom id and class.
{: #para-id .my-class style="color: #b45f06;"}

A span with *a class*{: .my-span style="background: #fff3cd;"} inside.
```

A paragraph with a custom id and class.
{: #para-id .my-class style="color: #b45f06;"}

A span with *a class*{: .my-span style="background: #fff3cd;"} inside.

### Raw HTML

Block-level HTML is passed through. Use `markdown="1"` to render Markdown inside it.

```
<div style="padding: .75rem 1rem; border: 1px solid #999; border-radius: 8px;" markdown="1">
**Markdown inside a `div`** with a [link](https://example.com/) and a list:

- one
- two
</div>
```

<div style="padding: .75rem 1rem; border: 1px solid #999; border-radius: 8px;" markdown="1">
**Markdown inside a `div`** with a [link](https://example.com/) and a list:

- one
- two
</div>

A collapsible block uses `details` and `summary`. Leave a blank line after `summary` to use Markdown inside.

```
<details>
<summary>A collapsible <code>details</code> block (click to expand)</summary>

Hidden content, with **Markdown** inside.

</details>
```

<details>
<summary>A collapsible <code>details</code> block (click to expand)</summary>

Hidden content, with **Markdown** inside.

</details>

### Emoji

`jemoji` turns shortcodes into images. Unicode emoji are swapped for Twemoji by the site script.

```
:tada: :rocket: :heart: :+1: :sparkles: :bar_chart:

🎉 🚀 ❤️ 👍 ✨ 📊
```

:tada: :rocket: :heart: :+1: :sparkles: :bar_chart:

🎉 🚀 ❤️ 👍 ✨ 📊

### Special characters and escaping

Escape Markdown with a backslash. HTML entities work too.

```
\*not italic\*  \_not italic\_  \# not a heading  \[not a link\]

&copy; &trade; &rarr; &amp; &lt;tag&gt; non-breaking&nbsp;space
```

\*not italic\*  \_not italic\_  \# not a heading  \[not a link\]

&copy; &trade; &rarr; &amp; &lt;tag&gt; non-breaking&nbsp;space

Accents and non-Latin text: café, naïve, Ångström, 数据科学, Αθήνα.

## Code formatting

### Inline code

Inline verbatim code is enclosed in backticks. Use double backticks to include a backtick.

```
`date()` and ``a `backtick` inside``
```

`date()` and ``a `backtick` inside``. A long inline code span: `a_very_long_function_name_with_many_arguments(argument_one = 1, argument_two = 2, argument_three = 3)`.

### Fenced code blocks

Code blocks wrap long lines and have padding. A plain block (no language):

````
```
date()
```
````

```
date()
```

### Syntax highlighting

Fenced blocks with a language are highlighted by Rouge. Put the language after the opening fence: `` ```r ``, `` ```python ``, `` ```bash ``, `` ```yaml ``, `` ```html ``, `` ```json ``, `` ```css ``.

````
```r
library(dplyr)

# Summarise fuel economy by cylinder count
mtcars |>
  group_by(cyl) |>
  summarise(mpg = mean(mpg), n = n()) |>
  arrange(desc(mpg))
```
````

```r
library(dplyr)

# Summarise fuel economy by cylinder count
mtcars |>
  group_by(cyl) |>
  summarise(mpg = mean(mpg), n = n()) |>
  arrange(desc(mpg))
```

```python
import pandas as pd

df = pd.DataFrame({"x": [1, 2, 3], "y": [4, 5, 6]})
print(df.describe())
```

```bash
Rscript -e 'source("scripts/curatinator.R")'
```

```yaml
title: R Weekly
tags: [r, newsletter]
```

```html
<a href="https://rweekly.org">R Weekly</a>
```

```json
{ "name": "rweekly", "issues": 421 }
```

```css
.post h3 { margin-top: 2.25rem; }
```

### Liquid highlight tag

The Liquid `highlight` tag is available too, with optional line numbers.

```
{% raw %}{% highlight r linenos %}
x <- c(1, 2, 3)
mean(x)
{% endhighlight %}{% endraw %}
```

{% highlight r linenos %}
x <- c(1, 2, 3)
mean(x)
{% endhighlight %}

### Long lines

A long line wraps instead of scrolling.

```
This is one very long line of code to check wrapping: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam. https://example.com/a/very/long/path/that/has/no/spaces/at/all/and/keeps/going/and/going/and/going
```

### Indented code block

Four leading spaces also make a code block:

````
    x <- 1:10
    sum(x)
````

    x <- 1:10
    sum(x)

## Lists

### Unordered

```
- Bullet 1
- Bullet 2
  - Sub-bullet 2.1
    - Sub-sub-bullet 2.1.1
  - Sub-bullet 2.2
- Bullet 3
```

- Bullet 1
- Bullet 2
  - Sub-bullet 2.1
    - Sub-sub-bullet 2.1.1
  - Sub-bullet 2.2
- Bullet 3

### Ordered

```
1. Point 1
2. Point 2
   1. Sub-point 2.1
   2. Sub-point 2.2
3. Point 3
```

1. Point 1
2. Point 2
   1. Sub-point 2.1
   2. Sub-point 2.2
3. Point 3

### Mixed and loose lists

````
1. An ordered item with a nested bullet list:
   - nested bullet
   - another nested bullet
2. An item with a second paragraph.

   The second paragraph is indented to belong to the item.
3. An item with a code block:

   ```r
   sum(1:10)
   ```
````

1. An ordered item with a nested bullet list:
   - nested bullet
   - another nested bullet
2. An item with a second paragraph.

   The second paragraph is indented to belong to the item.
3. An item with a code block:

   ```r
   sum(1:10)
   ```

### Multiple lists

An HTML comment between two lists ends the first one so that the next one starts fresh.

```
1. Point 1
2. Point 2

<!-- a comment ends the first list so that the next one starts fresh -->

1. Point 1
2. Point 2
```

1. Point 1
2. Point 2

<!-- a comment ends the first list so that the next one starts fresh -->

1. Point 1
2. Point 2

### Task list (HTML checkboxes)

```
<ul style="list-style: none; padding-left: 0;">
  <li><input type="checkbox" checked disabled> Done</li>
  <li><input type="checkbox" disabled> To do</li>
</ul>
```

<ul style="list-style: none; padding-left: 0;">
  <li><input type="checkbox" checked disabled> Done</li>
  <li><input type="checkbox" disabled> To do</li>
</ul>

## Images

Images must be HTTPS and hosted at `https://raw.githubusercontent.com/` (see `CLAUDE.md`); none are stored in this repo.

### Using Markdown

```
![Alt text](https://raw.githubusercontent.com/rweekly/image/refs/heads/master/2026/W03/vim_resized.png)
```

![Alt text](https://raw.githubusercontent.com/rweekly/image/refs/heads/master/2026/W03/vim_resized.png)

An image is constrained to the available width. Use kramdown attributes to change its size:

```
![Smaller image](URL){: width="300"}
```

![Smaller image](https://raw.githubusercontent.com/rweekly/image/refs/heads/master/2026/W03/vim_resized.png){: width="300"}

### Using HTML

```
<img src="URL" style="width:30%;" alt="...">
```

<img src="https://raw.githubusercontent.com/rweekly/image/refs/heads/master/2026/W03/vim_resized.png" style="width:30%;" alt="A smaller image set with inline style">

### Image as a link

```
[![Linked image](URL){: width="200"}](https://rweekly.org)
```

[![Linked image](https://raw.githubusercontent.com/rweekly/image/refs/heads/master/2026/W03/vim_resized.png){: width="200"}](https://rweekly.org)

### Figure with caption

```
<figure>
  <img src="URL" alt="Figure example" style="width: 40%;">
  <figcaption>This is a caption set with <code>figure</code> and <code>figcaption</code>.</figcaption>
</figure>
```

<figure>
  <img src="https://raw.githubusercontent.com/rweekly/image/refs/heads/master/2026/W03/vim_resized.png" alt="Figure example" style="width: 40%;">
  <figcaption>This is a caption set with <code>figure</code> and <code>figcaption</code>.</figcaption>
</figure>

## Tables

```
| Left | Centre | Right |
|:-----|:------:|------:|
| a    | b      | c     |
```

| Left | Centre | Right |
|:-----|:------:|------:|
| a    | b      | c     |
| left | centre | right |
| 4    | 10     | 7     |

A table with formatting, a wide, long cell and an escaped pipe (`\|`):

```
| Feature | Notes |
|---|---|
| **Bold** and *italic* | Cells take inline Markdown, `code` and [links](https://example.com/). |
| Escaped pipe | A literal \| inside a cell |
```

| Feature | Notes |
|---|---|
| **Bold** and *italic* | Cells take inline Markdown, `code` and [links](https://example.com/). |
| Wide content | Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam quis nostrud. |
| Escaped pipe | A literal \| inside a cell |

## Buttons

Buttons come from one template, `_includes/button.html`, so they look the same everywhere. It works inside any page or post.

### Filled and outlined

Filled is the default. Add `style="outline"` for the quiet alternative.

```
{% raw %}{% include button.html text="Filled button" url="/" %}
{% include button.html text="Outlined button" url="/" style="outline" %}{% endraw %}
```

<p class="btn-row">{% include button.html text="Filled button" url="/" %} {% include button.html text="Outlined button" url="/" style="outline" %}</p>

### With an icon

`icon` takes any symbol id from `_includes/icon-sprite.html` without the `i-` (for example `book`, `shuffle`, `rss`, `github`).

```
{% raw %}{% include button.html text="Read the latest" url="/" icon="book" %}
{% include button.html text="Shuffle" url="/random" icon="shuffle" style="outline" %}{% endraw %}
```

<p class="btn-row">{% include button.html text="Read the latest" url="/" icon="book" %} {% include button.html text="Shuffle" url="/random" icon="shuffle" style="outline" %}</p>

### Small

`size="sm"` is the compact size used for "Read post" on the cards.

```
{% raw %}{% include button.html text="Small filled" url="/" size="sm" %}
{% include button.html text="Small outlined" url="/" size="sm" style="outline" %}{% endraw %}
```

<p class="btn-row">{% include button.html text="Small filled" url="/" size="sm" %} {% include button.html text="Small outlined" url="/" size="sm" style="outline" %}</p>

### External link

A `url` containing `//` is left untouched and opens in a new tab.

```
{% raw %}{% include button.html text="R Weekly on GitHub" url="https://github.com/rweekly/rweekly.org" style="outline" icon="github" %}{% endraw %}
```

<p class="btn-row">{% include button.html text="R Weekly on GitHub" url="https://github.com/rweekly/rweekly.org" style="outline" icon="github" %}</p>

### Button element

Without `url` the include renders a real `<button>` (`type` is `button` or `submit`). `disabled` greys it out.

```
{% raw %}{% include button.html text="Plain button" %}
{% include button.html text="Submit" type="submit" %}
{% include button.html text="Disabled" disabled=true %}{% endraw %}
```

<p class="btn-row">{% include button.html text="Plain button" %} {% include button.html text="Submit" type="submit" %} {% include button.html text="Disabled" disabled=true %}</p>

### On a dark surface

`dark=true` is for the title block and footer, which change with the theme: gold when filled and white when outlined in dark mode, the standard purple in light mode (switch the theme to compare). The title block at the top of this page is built from the front matter `actions` list, which uses the same template.

```
{% raw %}{% include button.html text="Filled on dark" url="/" dark=true %}
{% include button.html text="Outlined on dark" url="/" dark=true style="outline" %}{% endraw %}
```

<div class="btn-row" style="padding: 1rem; border-radius: 8px; background: var(--banner-bg);">{% include button.html text="Filled on dark" url="/" dark=true %} {% include button.html text="Outlined on dark" url="/" dark=true style="outline" %}</div>

### States

Every variant defines hover, keyboard focus (`:focus-visible`), pressed (`:active`) and, for `<button>`, disabled. A visited link button looks the same as an unvisited one.

## Badges

Badges are small pill labels from one template, `_includes/badge.html`. The default is a soft accent tint.

### Styles

```
{% raw %}{% include badge.html text="Default" %}
{% include badge.html text="Filled" style="filled" %}
{% include badge.html text="Muted" style="muted" %}
{% include badge.html text="Outline" style="outline" %}{% endraw %}
```

<p class="badge-row">{% include badge.html text="Default" %} {% include badge.html text="Filled" style="filled" %} {% include badge.html text="Muted" style="muted" %} {% include badge.html text="Outline" style="outline" %}</p>

### Large (sentence case)

`size="lg"` is the larger, sentence-case size used in the title block and for section labels.

```
{% raw %}{% include badge.html text="Default large" size="lg" %}
{% include badge.html text="Filled large" style="filled" size="lg" %}
{% include badge.html text="Outline large" style="outline" size="lg" %}{% endraw %}
```

<p class="badge-row">{% include badge.html text="Default large" size="lg" %} {% include badge.html text="Filled large" style="filled" size="lg" %} {% include badge.html text="Outline large" style="outline" size="lg" %}</p>

### With an icon or a date

`icon` takes a symbol id from `_includes/icon-sprite.html` without the `i-`. `date=true` puts a calendar icon in front, and `tag="time"` with `datetime` renders a `<time>` element.

```
{% raw %}{% include badge.html text="RSS" icon="rss" style="outline" size="lg" %}
{% include badge.html tag="time" datetime="2026-12-03" text="3 Dec 2026" date=true size="lg" %}{% endraw %}
```

<p class="badge-row">{% include badge.html text="RSS" icon="rss" style="outline" size="lg" %} {% include badge.html tag="time" datetime="2026-12-03" text="3 Dec 2026" date=true size="lg" %}</p>

### Link badge

With `href` the badge is a link that tints on hover, as the team members on the About page.

```
{% raw %}{% include badge.html text="R Weekly" href="/" style="outline" size="lg" %}{% endraw %}
```

<p class="badge-row">{% include badge.html text="R Weekly" href="/" style="outline" size="lg" %}</p>

### On a dark surface

`dark=true` is for the title block, in either theme (it is how the date, reading time and link count are drawn on a post).

```
{% raw %}{% include badge.html text="12 min read" size="lg" dark=true %}
{% include badge.html tag="time" datetime="2026-12-03" text="3 Dec 2026" date=true style="filled" size="lg" dark=true %}{% endraw %}
```

<div class="badge-row" style="padding: 1rem; border-radius: 8px; background: var(--banner-bg);">{% include badge.html text="12 min read" size="lg" dark=true %} {% include badge.html tag="time" datetime="2026-12-03" text="3 Dec 2026" date=true style="filled" size="lg" dark=true %}</div>

## Embeds and media

### Gist

`jekyll-gist` embeds a gist with the tag below. It needs network access on the viewer's side.

```
{% raw %}{% gist mbostock/3887118 %}{% endraw %}
```

{% gist mbostock/3887118 %}

### Iframe

Video and iframe embeds are plain HTML. Placed straight after a link list, they are hidden and shown together with their list item by the issue filter.

```
<iframe width="560" height="315" src="https://www.youtube.com/embed/jNQXAC9IVRw" title="YouTube video" frameborder="0" allowfullscreen></iframe>
```

<iframe width="560" height="315" src="https://www.youtube.com/embed/jNQXAC9IVRw" title="YouTube video" frameborder="0" allowfullscreen></iframe>

### HTML video

```
<video controls width="400" src="https://example.com/video.mp4"></video>
```

<video controls width="400" src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"></video>

## Social embeds

Social embeds are raw blockquote HTML pasted as-is from the platform (use the platform's own "Embed" option), as used in the `rtistry` and `Quotes of the Week` sections of an issue. Each platform uses a different blockquote class, and each embed brings its own `<script>`. Do not use `+ [Title](URL)` links in these sections. The code blocks below are shortened to show the structure.

### X (Twitter)

Blockquote class `twitter-tweet` and the `platform.twitter.com/widgets.js` script.

```
<blockquote class="twitter-tweet"><p lang="en" dir="ltr">Tweet text</p>&mdash; Name (@handle) <a href="https://twitter.com/handle/status/ID">Date</a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>
```

<blockquote class="twitter-tweet"><p lang="en" dir="ltr">The {softbib} 📦<a href="https://twitter.com/hashtag/RStats?src=hash&amp;ref_src=twsrc%5Etfw">#RStats</a> scans a project folder, detects the software used, and magically creates software bibliographies: Word, PDF, Rmd and BibTeX.<br><br>Complements our new free article which argues that researchers should acknowledge the contributions of software devs to science <a href="https://t.co/k9DotSlqgu">https://t.co/k9DotSlqgu</a></p>&mdash; Vincent Arel-Bundock (@VincentAB) <a href="https://twitter.com/VincentAB/status/1644008726142099463?ref_src=twsrc%5Etfw">April 6, 2023</a></blockquote> <script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>

### Mastodon

Blockquote class `mastodon-embed`, a `data-embed-url`, and the instance's `embed.js` script with `data-allowed-prefixes` set to that instance. The code Mastodon gives you also contains an inline SVG logo and longer styles; paste it unchanged.

```
<blockquote class="mastodon-embed" data-embed-url="https://fosstodon.org/@user/ID/embed" style="background: #FCF8FF; border-radius: 8px; border: 1px solid #C9C4DA; margin: 0; max-width: 540px; min-width: 270px; overflow: hidden; padding: 0;"><a href="https://fosstodon.org/@user/ID" target="_blank">View post on fosstodon.org</a></blockquote>
<script data-allowed-prefixes="https://fosstodon.org/" async src="https://fosstodon.org/embed.js"></script>
```

<blockquote class="mastodon-embed" data-embed-url="https://fosstodon.org/@nrennie/117677121958387548/embed" style="background: #FCF8FF; border-radius: 8px; border: 1px solid #C9C4DA; margin: 0; max-width: 540px; min-width: 270px; overflow: hidden; padding: 0;"><a href="https://fosstodon.org/@nrennie/117677121958387548" target="_blank">View post on fosstodon.org</a></blockquote>
<script data-allowed-prefixes="https://fosstodon.org/" async src="https://fosstodon.org/embed.js"></script>

### Bluesky

Blockquote class `bluesky-embed`, `data-bluesky-uri` and `data-bluesky-cid` attributes, and the `embed.bsky.app` script. The site caps Bluesky embeds at 550px wide.

```
<blockquote class="bluesky-embed" data-bluesky-uri="at://DID/app.bsky.feed.post/ID" data-bluesky-cid="CID" data-bluesky-embed-color-mode="system"><p lang="en">Post text</p>&mdash; Name (<a href="https://bsky.app/profile/DID?ref_src=embed">@handle</a>) <a href="https://bsky.app/profile/DID/post/ID?ref_src=embed">Date</a></blockquote><script async src="https://embed.bsky.app/static/embed.js" charset="utf-8"></script>
```

<blockquote class="bluesky-embed" data-bluesky-uri="at://did:plc:yktvw5fpe6j4rqy4vio7l3w3/app.bsky.feed.post/3n3f3txonms2j" data-bluesky-cid="bafyreid6y336xvx5gmop4bmigjbdkoo3tzmeudkacgxk5wsweej7gf5dxy" data-bluesky-embed-color-mode="system"><p lang="en">rstickr.dev, the daily word game for #RStats, is ready for December! The word puzzles for the last two weeks of November have been pulled from only spatial packages.</p>&mdash; Jeremy Allen (<a href="https://bsky.app/profile/did:plc:yktvw5fpe6j4rqy4vio7l3w3?ref_src=embed">@jeremy-data.bsky.social</a>) <a href="https://bsky.app/profile/did:plc:yktvw5fpe6j4rqy4vio7l3w3/post/3n3f3txonms2j?ref_src=embed">November 28, 2026 at 4:13 PM</a></blockquote><script async src="https://embed.bsky.app/static/embed.js" charset="utf-8"></script>

## Issue-style content

Issues (`post` and `draft` layouts) use the same formatting as every other page. The link rows are ordinary list items, so headings, lists, links, images and code inside a post render exactly as shown on this page. Links use this format in `draft.md` and in posts:

```
### Insights

+ [Title](URL) - optional description

![Optional image alt text](image-URL)
```

Real example, as it would appear in a post:

### Insights

+ [A plain link row](https://example.com/one)
+ [A link row with a description](https://example.com/two) - a short description after the dash
+ [A title with an escaped \| pipe](https://example.com/three) - pipes in titles must be escaped
+ [A link with an image below](https://example.com/four) - the image belongs to the last item above it

![Optional image alt text](https://raw.githubusercontent.com/rweekly/image/refs/heads/master/2026/W03/vim_resized.png){: width="400"}

### Tutorials

+ [Another section's link](https://example.com/five)
+ [And one more](https://example.com/six) - with a `code` span and **bold** in the description

## Combined example

````
> **Note**
> A blockquote can hold `code`, a [link](https://example.com/), and a list:
>
> - one item
> - another item
>
> ```r
> print("code inside a quote")
> ```
````

> **Note**
> A blockquote can hold `code`, a [link](https://example.com/), and a list:
>
> - one item
> - another item
>
> ```r
> print("code inside a quote")
> ```

## Feedback

Star rating and feedback form are included at the end of every post. A star click sends the rating straight away; the form that appears is optional. These examples below have `demo=true`, so nothing is sent. The endpoints are `feedback.rating_url` and `feedback.form_url` defined in `_config.yml`.

```
{% raw %}{% include feedback.html id="demo-full" demo=true %}{% endraw %}
```

{% include feedback.html id="demo-full" demo=true %}

This example shows a star rating with a custom title and no feedback form. `form=false` leaves out the form; give each copy on a page its own `id`.

```
{% raw %}{% include feedback.html id="demo-stars" title="Was this page useful?" form=false demo=true %}{% endraw %}
```

{% include feedback.html id="demo-stars" title="Was this page useful?" form=false demo=true %}
