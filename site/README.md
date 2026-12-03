# The registry's website

A readable version of this repository for people who would rather not read it on GitHub, published at <https://stephenabbott.github.io/bods-registry/>.

The site holds no content of its own. It reads the files contributors already edit, where they are:

| Repository file | Site page |
|---|---|
| `learnings/YYYY-MM-DD-*.md` | `/learnings/` and one page per learning |
| `implementations/*.md` | `/implementations/` and one page per profile |
| `extensions/registry.json` | `/extensions/` |
| `README.md`, `CONTRIBUTING.md` and the three section READMEs | `/about/`, `/contribute/` and the section introductions |

So adding a learning or a profile needs no change here: when it is merged to `main`, the [Website workflow](../.github/workflows/pages.yml) rebuilds the site and publishes it on GitHub Pages. `scripts/validate.py` stays the authority on front matter; the site's own schemas (`src/content.config.ts`) are deliberately lenient so that a field the validator accepts never breaks the build.

Relative links in the Markdown are rewritten: a link to a file the site has a page for goes to that page, and any other link goes to the file on GitHub.

## Running it locally

Needs Node 22.

```bash
cd site
npm install
npm run dev      # http://localhost:4321/bods-registry/
npm run build    # the full site in dist/, with the search index
npm run preview  # serve dist/
```

Search is [Pagefind](https://pagefind.app/), which indexes the built pages, so it works after `npm run build` and not under `npm run dev`. If a change to `astro.config.mjs` or `src/lib/rewrite-links.mjs` does not show, clear Astro's content cache: `rm -rf .astro node_modules/.astro dist`.

To publish somewhere else, set `SITE_URL` and `SITE_BASE` (for a custom domain at the root, `SITE_BASE=/`).

## Built with

[Astro](https://astro.build/) and Pagefind. The fonts in `src/fonts/` are Bitter, DM Sans and DM Mono, all under the SIL Open Font License 1.1.
