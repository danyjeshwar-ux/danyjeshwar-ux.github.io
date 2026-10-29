# Dany Jeshwar portfolio

This is a static website export: HTML, CSS, JavaScript bundles, and images. The original component source and build configuration are not included. No npm install or build step is needed.

## Run locally

From this folder, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dany-jeshwar-app
```

Then open http://localhost:8000. Keep the terminal open while browsing; press Control-C to stop. If macOS asks for developer tools, install Python or use the Python bundled with Codex:

```sh
/Users/danyjeshwar/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 -m http.server 8000 --bind 127.0.0.1 --directory dany-jeshwar-app
```

## GitHub connection

The remote named `origin` points to https://github.com/danyjeshwar-ux/portfolio.git. This folder was cloned through GitHub Desktop. Use Desktop to review changes, commit a local snapshot, and push to GitHub. Serving locally does not publish the site.

## Checks and known issues

- Extracted site files match the original ZIP byte for byte.
- A pattern scan found no obvious private keys, common access tokens, or literal password/API-key assignments. This is a heuristic check, not a guarantee.
- `.gitignore` excludes local environment files, keys, dependency folders, caches, logs, and ZIP archives. It does not remove secrets from files already tracked by Git.
- Keep the hashed files in `dany-jeshwar-app/assets/`: they are required by this static export.
- Missing from the supplied archive: `videos/mobbin-animations-official-launch.mp4` referenced by the homepage.
- Some case studies contain placeholder copy; metadata includes older positioning. See `HANDOVER.md` for context. Site content has been preserved.
- External links and remote font/service dependencies may need internet access. Serving locally does not publish the website.
