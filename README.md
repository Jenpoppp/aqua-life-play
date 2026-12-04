# Aqua Life Story — play build

The playable build of Aqua Life Story (cozy aquarium life-sim), for family and friends to try on a phone or computer
browser. Open the GitHub Pages link; the game saves in your own browser on your own device (no account, no cloud save yet).

This repository holds the built game, runtime modules and game assets. The main source lives in a private repository.
All art and music are original to this game. © Jenpoppp. All rights reserved.

## V2.86 — Cozy direction and editor controls

The regular play URL now enables the Cozy resident/motion pass. [ART_DIRECTION.md](ART_DIRECTION.md) is the shared visual contract: high-detail cozy pixel art, 2:1 isometric projection, chibi proportions, warm materials, consistent scale and lighting, HTML5 Canvas 2D. `art-direction.js` supplies palette/phase values and subtle water reflections; the existing day/night, weather, contact shadows and aquarium simulation are retained.

`editor-camera.js` adds 75–200% aquarium editing zoom, wheel zoom, pan, fit and two mirrored viewing sides. It bounds front decorations to the glass and uses matching alpha picking. It does not offer a full 3D orbit. Christmas furniture is available year-round at its existing price. The save key remains `ALS_SAVE`; camera/appearance updates do not rearrange saved furniture.

The normal route is playable; `?cozy=0` compares the previous resident/motion art. `?vtest=1` remains an isolated, non-saving review fixture. See [release-review.html](release-review.html) for screenshots and the tested scope. The complete asset catalog and every resident have not yet received a final art pass.

After future private-source builds, preserve the external scripts loaded after the game and the matching service-worker version. Run `node test-cozy-character.cjs`, `node test-cozy-atmosphere.cjs` and `node test-furniture-clearance.cjs`; browser QA also checks real editor dragging, desktop/mobile views and release assets.
