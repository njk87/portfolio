# Nolan Krukin · Portfolio

Run the local preview from this folder with Node.js 20 or newer.

```powershell
node serve.mjs
```

Open [localhost:4173](http://127.0.0.1:4173/). Use `node serve.mjs 4174` if the default port is in use. The viewers and their assets are stored locally.

## Files

- `index.html` contains the project entries.
- `style.css` contains the layout and theme.
- `assets/` contains the browser-ready PCB exports, Flame Sense schematic image, ARG27 technical report PDF, and the vendored [model-viewer](https://modelviewer.dev/) and [markdown-it](https://github.com/markdown-it/markdown-it) scripts and licenses.
- Each project box renders its own `projects/<folder>/README.md` above the project content. Edit that file, then close and reopen the box or refresh the page to see the update. The preview server serves these five READMEs and the explicitly listed site assets.

The site typeface is P052, the current URW Palladio family. The [font source](https://github.com/ArtifexSoftware/urw-base35-fonts/tree/3c0ba3b5687632dfc66526544a4e811fe0ec0cd9) is available upstream, and the license files are in assets/fonts.

The PCB assets are GLB exports of the KiCad layouts with board bodies, components, pads, solder mask, and silkscreen. Both PCB viewers open on the top copper. Top traces and Bottom traces show outer-layer tracks, vias and pads, with full-size still images available. The 3D assembly control switches to the assembled board. The Flyback export omits component bodies for J100, J101, J102, and JU102 because their referenced STEP files were unavailable. Flame Sense uses the supplied PNG. The Resume link serves the supplied PDF. The Flyback project download is a ZIP of the editable KiCad project, schematic, layout, and local libraries.

For any future deployment, assemble a site-only publishing directory with `index.html`, `style.css`, `viewer.js`, `readmes.js`, the résumé PDF, `assets/`, and the five folder READMEs and the two logo images at their existing relative paths. Review the exported models, schematic image, PDFs, Flyback KiCad ZIP, and README text before making that directory public.
