# Quantum Electron Orbital WebAR — MindAR

Static WebAR project for GitHub Pages. MindAR image tracking locks a Three.js electron probability cloud to a tracked image. No build step is required.

## Deploy to GitHub Pages
1. Create a GitHub repository (for example `electron-orbital-webar`).
2. Upload **the contents of this folder** to the repository root.
3. GitHub → Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
4. Open `https://YOUR-USERNAME.github.io/electron-orbital-webar/` on a phone and allow Camera.
5. Open/print `target.html` on a second device or paper. The QR code is generated from the deployed site's current URL automatically, so no username needs to be hard-coded.

## AR flow
Landing → Start Scan Target → targetFound → orbital is attached to MindAR target pose → choose 1s–4f / probability or phase → run energy transition.

## Physics
Hydrogen orbitals use ψ_nlm = R_nl Y_lm and point sampling proportional to |ψ|². Allowed quantum numbers obey n≥1, 0≤l≤n−1, −l≤m≤l. Energy is E_n = −13.6/n² eV. Radial nodes = n−l−1; angular nodes = l; total nodes = n−1.

Transition panel computes ΔE = E_f−E_i and λ = hc/|ΔE| using hc = 1239.841984 eV·nm. The automatic post-transition display selects the `ns` representative of the final principal level; it does **not** claim every arbitrary orbital-to-orbital transition is dipole-allowed. Selection rules would require specifying initial/final l,m and polarization.

## Image target
This ready-to-run package intentionally uses MindAR's official example target and its matching compiled `.mind` asset from the MindAR CDN, so the repository can be deployed immediately without compiling a binary target locally. `target.html` shows exactly the matching image.

To replace it with your own branded target: compile the image using the MindAR target compiler, save the resulting `.mind` in the project, and change `imageTargetSrc` plus the image in `target.html` together.

## Requirements
- HTTPS (GitHub Pages provides it)
- Android Chrome or iOS Safari with camera permission
- Internet access for A-Frame, MindAR, target asset, and QR library CDN dependencies

## Files
- `index.html` — landing + AR scene
- `target.html` — printable target + dynamic GitHub Pages QR
- `js/ar-app.js` — MindAR events, cloud rendering, transition UI
- `js/orbitals.js` — hydrogen wavefunction / sampling
- `css/style.css` — mobile UI
