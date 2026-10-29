# Dany Jeshwar Portfolio — Handover

## Run locally

This is a static site export. It does not need Node.js packages or a build step.

1. Unzip the archive.
2. In Terminal, change into the `dany-jeshwar-app` folder.
3. Start a local web server:

   ```sh
   python3 -m http.server 8000
   ```

4. Open <http://localhost:8000>.

Serve the folder over HTTP instead of opening `index.html` directly so project links and relative assets resolve consistently.

## Included / finished

- Static portfolio homepage with light and dark theme interaction.
- Seven project detail pages under `projects/`.
- Local image assets and the bundled JavaScript/CSS needed by the exported site.
- All files present in the portfolio folder at handover time, including existing local changes.
- No dependency folders (`node_modules`, `vendor`, or similar) are included.
- The temporary Figma capture helper script was excluded from the packaged homepage.

## Pending / follow-up

- Some project detail content still contains authoring placeholders, most visibly the Tailwind talk page and other case-study sections that ask for outcomes, key points, or lessons. Replace these with approved final copy.
- The homepage document metadata still contains older “Product engineer” / “Currently at Mobbin” descriptions. Update title/description/social metadata to the final UX Design Manager @ PwC positioning.
- The export references some original site-hosted fonts and may call external links/services; verify offline behavior and replace remote dependencies if a fully self-contained offline package is required.
- This folder is a compiled/static export with hashed bundles, not the original component source or build configuration. Obtain the upstream source repository if future structural code changes or rebuilding are expected.
- Confirm all project copy, links, analytics behavior, and image rights before publishing.

## Secret and dependency handling

The archive excludes installed dependencies and does not intentionally include credentials, passwords, API keys, or local environment files. The portfolio contains public external URLs and a public analytics measurement identifier, which is an identifier rather than an authentication secret.
