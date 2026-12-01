# Dany Jeshwar — Portfolio

A static portfolio site: plain HTML, CSS and JavaScript. There is no build step and nothing to install.

## Folder layout

```
docs/                      The website. This is the folder GitHub Pages publishes.
  index.html               Homepage
  projects/                One page per case study (generated, see below)
  assets/
    css/site.css           All styles
    js/site.js             Theme toggle, menus, scroll effects
    js/totswap-walkthrough/  Animated TotSwap phone walkthrough + its screens
    fonts/                 Unbounded and Inter web fonts
    images/
      portrait.jpg         About photo
      logos/               Work-history company logos
      projects/            Cover images for the smaller projects
      smile/               sMile case study images
      totswap/             TotSwap case study images

tools/                     Not published. Builds the project pages.
  gen-projects.pl          Page generator (project list, titles, facts, contents)
  content/                 Long case-study bodies (smile.html, totswap.html)
```

`sources/` (raw notes, screens, prototype files) and `archive/` (the old site) live
on this computer only and are excluded by `.gitignore`.

## Preview locally

```sh
python3 -m http.server 8000 --directory docs
```

Then open http://localhost:8000.

## Edit a case study

Pages in `docs/projects/` are generated, so edit the source, not the output:

- Text inside a long case study: `tools/content/<project>.html`
- Title, intro, tags, facts, table of contents, project order: `tools/gen-projects.pl`

Then regenerate all project pages:

```sh
perl tools/gen-projects.pl docs/projects
```

The homepage (`docs/index.html`) is edited directly.

## Publish with GitHub Pages

On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**,
branch `main`, folder `/docs`. The site will be at
`https://<username>.github.io/<repo>/`. All links are relative, so it also works
on a custom domain.
