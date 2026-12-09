# Mohammad Tofiqul Islam: personal site

Static site for GitHub Pages: plain HTML, CSS and JavaScript with no build step and no dependencies.
Live at <https://toufiq4531.github.io/MyPortfolio/>.

## Where things live

```
index.html              Main page: hero, about, research, publications, projects,
                        experience, service/skills, contact
extracurricular.html    "Outside the lab" certificate gallery (old anchors still work)
data/                   ← all list content; edit these, not the HTML
  profile.js            name, email, social links (Scholar / ORCID go here)
  publications.js       papers (year, type, links, optional exact BibTeX)
  projects.js           projects (featured: true → big entry, false → "More on GitHub")
  experience.js         experience + education timelines
  research.js           research themes and which papers belong to each
  service.js            service/leadership + certifications
  skills.js             grouped skills
  activities.js         extracurricular gallery
assets/css/site.css     all styles (design tokens and both themes at the top)
assets/js/main.js       renders the data, filters, Copy BibTeX
assets/js/shared.js     theme toggle, header, mobile menu, scroll reveals
assets/js/commit-graph.js  the animated commit graph in the hero
assets/fonts/           self-hosted Fraunces, Instrument Sans, JetBrains Mono (latin subset)
assets/img/             portrait, favicon, social card, certificate thumbnails
resume.pdf              the CV the site links to (replace this file to update it)
tools/                  og.html (social card source), icon.html, preview.html
```

## Updating content

Open the file in `data/`, copy an existing entry, and edit it. Comments at the top of each file
explain every field. A field set to `null` is simply hidden.

- **New paper:** add an object to the top of `data/publications.js`. Set `year` so it shows up in the
  year filter, and fill `links.pdf` / `links.doi` / `links.code` / `links.slides` when you have them.
  BibTeX is generated automatically; paste the publisher's entry into `bibtex` to override it.
- **Google Scholar / ORCID:** set `links.scholar` / `links.orcid` in `data/profile.js`; they appear in Contact.
- **New CV:** overwrite `resume.pdf`.
- **Find gaps:** search the `data/` folder for `TODO`.

Text in the hero and About section is in `index.html` (search for `hero__lede` and `about__text`).

## Preview locally

ES modules don't load from `file://`, so use any static server from this folder:

```sh
python -m http.server 8000
# then open http://localhost:8000/
```

Useful extras:
- `?theme=dark` or `?theme=light` on any page forces a theme without saving it.
- `tools/preview.html` shows 360 / 768 / 1280 / 1920 px side by side;
  `tools/preview.html?src=index.html&w=360&h=800` shows one exact width.

## Deploy

GitHub Pages serves this folder as-is (`.nojekyll` turns off Jekyll processing). In the repository settings,
under **Pages**, set the source to "Deploy from a branch", `main`, `/ (root)`. Pushing to `main` publishes.

The redesign is on the `redesign` branch. Merge it into `main` when you're happy with it.

## Regenerating images

- **Social card (`assets/img/og.png`, 1200×630):** edit `tools/og.html`, serve the folder, then
  `chrome --headless=new --hide-scrollbars --window-size=1200,630 --screenshot=assets/img/og.png http://localhost:8000/tools/og.html`
- **Touch icon:** same with `tools/icon.html` at 180×180.
- **Certificate thumbnails:** the originals stay in `images/certificates/`; the gallery uses 560 px JPEG
  copies in `assets/img/certs/`. Add a thumbnail when you add a certificate (any image editor is fine;
  keep it around 560 px wide).

## Notes

- Accessibility: one `h1`, landmarks, skip link, visible focus rings, AA contrast in both themes,
  `prefers-reduced-motion` turns off every animation (the commit graph becomes a still image).
- Old URLs: `index.html` anchors (`#about`, `#projects`, `#certifications`, `#publications`, `#contact`),
  `extracurricular.html#…` anchors, `images/certifications/*.jpg` and `resume.pdf` all still resolve.
  `styles.html` (a leftover template demo page) redirects to the home page.
- `robots.txt` and `sitemap.xml` are included, but crawlers only read `robots.txt` at a domain root. For a
  project site under `/MyPortfolio/`, submit `sitemap.xml` in Google Search Console instead.
