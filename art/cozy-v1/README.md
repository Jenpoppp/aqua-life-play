# Cozy character art — V2.86 integration

This character pass is enabled by default in V2.86, based on the V2.85 public build. It is not the completed whole-game visual overhaul. V2.85's close-up camera, contact shadows and independent `hd01` preview are retained. Use `?cozy=0` to compare the previous resident/motion art. `?vtest=1&cozytest=1` opens the in-memory contact review scene; existing vtest mode disables saving. See the root ART_DIRECTION.md and release-review.html for the visual standard and release scope.

## Included

- 80 newly generated transparent frames in five 4 × 4 atlases: walk, seated, tools, life, equipment.
- Original generated images alongside packed 192 × 192 cells, source bounds and foot registration. Fine pixel art, cream/sage/teal clothing and warm brown shading.
- Four walking directions; idle, sit, mug, book, bowl, fish food, cooking spoon, watering can, cloth, net, fishing rod, broom, planting, greeting and petting drawings. Four sleeping drawings are included; the current bed integration uses the new sleeping face with the existing duvet renderer.
- Separate hip anchors for seat sprites, mirrored with the furniture; foreground armrest masks; action-relative anticipation/work/recovery timing; a side approach for the main tank so the feet stay on the floor.
- Compatibility atlas for existing character thumbnails. Only resident `r01` uses the new art; other resident choices retain their art and approach logic.
- 63 **existing** room-art variants exported losslessly into `room/floor`, `room/walls` and `room/furniture`. These are not newly painted assets and do not replace the live room. `room-assets.json` records their original occurrences; runtime `R2SPR` still selects the active variant.

## Integration

Load `cozy-character.js` and `cozy-atmosphere.js` after the game's classic script. They install on the normal route unless `cozy=0` is supplied. `cozy-review.js` creates authoring controls only with both `vtest` and `cozytest`. The main save format is not changed. No dependencies or requests to image-generation services are needed at runtime.

`manifest.json` contains atlas paths, frame grid, body scale, seat contacts, interaction points and animation clips. Coordinates are local art pixels or explicitly normalized furniture coordinates; they are not tile coordinates. Painter order is room/back of furniture → character → front armrest → the game's existing nearer-object occlusion. Floors, walls, furniture, character and the existing procedural light/water effects remain separate render layers.

## Validation completed

In-app browser: walking to sage armchair, seated settle, drinking, mirrored chair and mug, and side approach to the main aquarium; no console errors in these checks. After rebasing on V2.85, the normal game click-to-seat path also passed at 844 × 390 (landscape phone) with the close-up view. `review-mobile.jpg` records that result; `review-seat.jpg` records the initial desktop test. Automated checks: valid frame indices for all clip time samples; start/work/recovery boundaries; mirrored seat contact; numeric approach point; other-character fallback; referenced atlas files and runtime/manifest agreement. Existing 8 furniture-clearance tests also pass. The follow-up browser pass verified walking to the stove and monstera, cooking/watering poses, and entering/exiting decoration with the new button, without console errors. See `review-water.jpg`. `node test-cozy-atmosphere.cjs` checks opt-in isolation, bounded continuous bending, single-flip turns and retained editor navigation. The authoring scene holds a dedicated review action so autonomous feeding cannot redirect a tool test.

## Still required before a full release

Review every seat variant and interaction on mobile and at night. The contact approach has been checked on the main aquarium, unmirrored stove and monstera. Other kitchen/plant variants still need individual visual calibration. Standing reading and some expression/stretch/yawn variants still use neutral new-art frames. Other residents have not been repainted. The lower home action now uses a compact cream/wood button; the rest of the UI, environmental lighting and room textures retain the base build behavior. Fish body waves keep the head steady and grow toward the tail, with a 0.48-second eased turn; all species still need a visual motion review. Source integration belongs in the private source repository so the next generated deployment preserves these additions.

## Reproduce

Run `tools/build-cozy-assets.py <sheet> <generated-source.png>` with Pillow, then `node test-cozy-character.cjs`. This only crops/registers and nearest-neighbor resizes generated frames, retaining alpha; it does not synthesize poses. `tools/export-room-assets.cjs` exports embedded room variants without modifying the game artwork. All new raster drawings were made with the built-in image generation tool. Prompts are recorded in `PROMPTS.md`.
