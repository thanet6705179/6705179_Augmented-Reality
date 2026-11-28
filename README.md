# Quantum Electron Orbital WebAR - GitHub Pages root edition

Deployment URL: https://thanet6705179.github.io/6705179_Augmented-Reality/

## Upload
Upload ALL files in this folder directly to the repository root (same level as index.html). Replace the old files.

Required root files:
- index.html
- style.css
- ar-app.js
- orbitals.js
- app.js
- target.html
- orbital-target.svg

## Important
This build deliberately uses root-relative project files (`./style.css`, `./ar-app.js`, `./orbitals.js`) to match the current GitHub repository layout.

MindAR's compiled example target is loaded over HTTPS from the pinned MindAR 1.2.5 CDN. The matching image shown by target.html is the official example target from the same pinned release. This avoids falsely pairing orbital-target.svg with a .mind database that was not compiled from it.

## Test
1. Open the deployment URL.
2. Open target.html on another screen.
3. Tap Start Scan Target and allow Camera.
4. Aim at the target image.
5. Verify target lock, then change orbitals and transitions.

If you later want a custom Quantum Orbital target card, compile that exact artwork with the MindAR compiler and replace both the displayed target image and imageTargetSrc together.
