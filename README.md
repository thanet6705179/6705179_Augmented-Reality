# Quantum Electron Orbital WebAR - Render Camera Hotfix
Deployment: https://six705179-augmented-reality.onrender.com/

## Hotfix
- Explicit user-gesture camera start.
- Raw getUserMedia camera probe before MindAR.
- On-screen diagnostics and Retry Camera.
- Removed custom THREE renderer.setAnimationLoop override (A-Frame/MindAR owns its render loop).
- QR now points to the Render URL.
- Target Found/Lost status.

Upload all files to the repository root and commit. Render will redeploy from main.
