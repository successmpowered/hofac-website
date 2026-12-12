# HOFAC — The House of All Faiths & Communities

Static website for The House of All Faiths & Communities (HOFAC Global) and
its national chapters. HOFAC United Kingdom is a Scottish Charitable
Incorporated Organisation (charity number **SC055598**).

## Structure

Static site with no build step. `index.html` contains the markup, inline
CSS and a small router that serves every view from the one document at clean
addresses (`/about`, `/chapters/india`, ...). `wrangler.jsonc` sets
`not_found_handling: "single-page-application"` so Cloudflare returns
`index.html` for those addresses. Old `#/page` links are redirected to
`/page` in the browser.

hofac.org is the global HOFAC site; each country is a chapter beneath it.

| Address                   | View                                   |
| ------------------------- | -------------------------------------- |
| `/`                       | Home (HOFAC Global)                    |
| `/about`                  | About                                  |
| `/founder`                | Founder                                |
| `/declaration`            | The Declaration                        |
| `/house`                  | The House, overview                    |
| `/trustees`               | Global Trustees                        |
| `/executive`              | Executive Committee                    |
| `/advisors`               | Advisors                               |
| `/ambassadors`            | Peace Ambassadors                      |
| `/chapters`               | All chapters                           |
| `/chapters/<slug>`        | One chapter (built from the template)  |
| `/chapters/in-formation`  | Chapters in formation, start a chapter |
| `/news`                   | News: all sections                     |
| `/news/announcements`     | Announcements                          |
| `/news/newsletters`       | Newsletter archive                     |
| `/news/blog`              | Blog (hidden from menus until a post)  |
| `/news/<slug>`            | One announcement or blog post          |
| `/apply`                  | Apply to join                          |
| `/contact`                | Contact                                |
| `/privacy`                | Privacy                                |

An unknown address falls back to Home. To add a fixed view, add a
`<main id="..." class="page">` block and put its id in `simplePages` at the
foot of `index.html`.

### Content files

Chapters and news are kept out of `index.html`, so they can be updated
without touching the layout. Each file explains its own fields at the top.

- `content/chapters.js`: one entry per chapter (name, flag, intro, events
  and photographs, board, registered entity, who is involved), and the list
  of countries where a chapter is being formed. Every chapter page, the
  chapter cards, the Chapters menu and the footer list are built from it.
  **To add a country**: copy an entry, change its details, add its flag to
  `assets/flags/` and its photographs to `assets/`, then add
  `https://hofac.org/chapters/<slug>` to `sitemap.xml`.
- `content/news.js`: newsletters (PDF in `assets/newsletters/`, with an
  optional link to the online version), announcements and blog posts.

A board member already profiled on the site is reused with
`{ ref: "id" }`, where `id` is the `data-person` attribute on their profile
(the Trustees page), so each person is still written once.

Images, logos and the Declaration PDF live in `assets/`; flags in
`assets/flags/`.

### Third-party services

- **Google Fonts** serves the typeface.
- **Tally** hosts the membership application form embedded on the Apply view.
- The contact form and the chapter enquiry form send nothing themselves:
  each opens the visitor's own email application with a message addressed
  to info@hofac.org.

These are described on the Privacy view; keep the two in step.

## Brand

| Colour | Hex       |
| ------ | --------- |
| Blue   | `#222D65` |
| Red    | `#CE202F` |
| Yellow | `#FFCE02` |

Typeface: Public Sans (Google Fonts).

### Logo usage

- Artwork must not be redrawn, recoloured, rotated or stretched.
- On blue backgrounds use only the white version.
- Below 32px use the small-use version.
- Keep roughly the height of the crown as clear space around every lockup.

## Deployment

Cloudflare Workers static assets, configured in `wrangler.jsonc`. There is no
build step: the repository root is uploaded as the site.

Workers Builds deploys it from GitHub. A push to `main` goes live on
hofac.org; a push to any other branch only uploads a preview version. The
build settings in Cloudflare are: build command empty, deploy command
`npx wrangler deploy`, non-production deploy command
`npx wrangler versions upload`, root directory `/`.

Because the root is the site, every file in it is public unless it is listed
in `.assetsignore`. That file keeps `.git`, this README and the Wrangler
config off the live site. Add any new non-public file to it.

## Local preview

Requires Node.js. From this directory:

```sh
npx wrangler dev
```

Then open http://localhost:8787. This serves the site exactly as Cloudflare
will, including the `.assetsignore` exclusions.
