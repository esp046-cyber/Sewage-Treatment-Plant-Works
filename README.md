# HLW SCADA Engineer Working Guide 2026 (PWA)
## Deploy to GitHub Pages
1. Unzip and upload every file (including the `.well-known` folder) to the root of the `Hazardous-Liquid-Waste-Plant-Works` repository.
2. Settings > Pages > Deploy from branch > `main` / root.
3. Open https://esp046-cyber.github.io/Hazardous-Liquid-Waste-Plant-Works/ and check that the install prompt appears and that airplane mode still loads the app.
4. When you change any file, bump the cache name `V` in `sw.js` so users get the update toast.

## `.well-known/assetlinks.json` caveat
Digital Asset Links must be served from the **root of a domain** (`https://host/.well-known/assetlinks.json`). A project page at `esp046-cyber.github.io/Hazardous-Liquid-Waste-Plant-Works/` is a sub-path, so Android will **not** read this file from there. It is a template only. To use it for a Trusted Web Activity, either put it in a `esp046-cyber.github.io` user-site repository, or host the app on a custom domain at its root, then replace the package name and the SHA-256 signing fingerprint.

Note: the repository name `Hazardous-Liquid-Waste-Plant-Works` and the user `esp046-cyber` in `index.html` are assumptions. If your repository has a different name, update the two `og:` URLs and the `twitter:image` URL in `index.html`.

## Changing the repository name (one command)
Run `python set-repo.py YOUR_GITHUB_USER YOUR_REPO_NAME` in the unzipped folder. It rewrites the four absolute URLs in `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`). All other paths are relative.

## Install help
The "Install help" button in the header opens iOS and Android install steps. It is always visible so you can check it on desktop.

## Draft content
Safety, compliance and chemical-compatibility content is draft engineering guidance. Review it with your functional safety and process engineers, and take limits from the approved P&ID, C&E and the Dubai Municipality permit.

## Before you push
1. **Delete `set-repo.py`** (run it first if you need to change the repository name). It is a helper, not part of the site.
2. Keep the empty `.nojekyll` file in the root. It stops GitHub Pages from dropping folders that start with a dot, such as `.well-known/`.
3. Upload everything else, including the hidden `.nojekyll` and `.well-known` entries (some file managers hide them).
