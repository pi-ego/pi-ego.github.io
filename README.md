# π-EGO

Project page for *π-EGO: Proxies as Mediators for Poly-Modal-Induced Egocentric Video Representation Learning*.

This repository contains the static website. The [research implementation](https://github.com/Wenhao-Chi/PI-EGO) is maintained separately.

## Preview locally

Open `index.html` directly, or run the following command from this directory and visit [localhost:8000](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

No build or dependency installation is required. Figures, styles and fonts are local.

## Update the paper link

The Paper button in [index.html](index.html) links to the latest arXiv abstract, even when JavaScript is disabled. The `citation_pdf_url` metadata points to the corresponding PDF.

To override the button destination, set `paperUrl` at the top of [static/js/site.js](static/js/site.js). A link ending in `.pdf` also overrides `citation_pdf_url`. Leave `paperUrl` empty to use arXiv.

## Maintain the page

- Edit the authors, resource links, abstract, figure captions, results and BibTeX in [index.html](index.html).
- Figures 1–4 are in [static/images](static/images). Figure 1 is split into its two panel pairs. The step highlights in Figure 2 use the original crop with a 1600 × 596 SVG coordinate system. Check the masks in `index.html` if the diagram changes.
- Update site styling in [static/css/site.css](static/css/site.css). The bundled Bulma file is unmodified.
- Review the publication metadata, citation, resource links and `static/images/social-preview.png` before publication.

## GitHub Pages

The intended site address is `https://pi-ego.github.io/`. The publishing source is the root of `main` when branch deployment is enabled in the repository's Pages settings. The empty `.nojekyll` file allows direct static deployment.

## Credits

The layout and interactions adapt Eliahu Horwitz’s [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template), which builds on [Nerfies](https://nerfies.github.io/). See [LICENSE](LICENSE) for attribution and the scope of the website license.
