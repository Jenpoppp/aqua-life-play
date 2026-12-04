# Aqua Life Story — Art Direction

Approved direction from the owner, 3 December 2026: **High-Detail Cozy Isometric Pixel Art**, presented as a **Premium 2.5D Life Simulation Game**. The world should feel lived-in, warm and welcoming. Keep HTML5 Canvas 2D and the everyday aquarium/life-simulation identity.

## Projection and pixel scale

- Use a 2:1 isometric ground grid. The current logical tile is 16 × 8 units, rendered at 3 art pixels per unit (48 × 24 source pixels). Place feet, furniture bases and water containers in this shared coordinate system.
- Existing high-resolution sprite atlases may have their own source density. Register an explicit source-to-world scale; do not infer world size from PNG dimensions. The Cozy resident uses 192 × 192 cells, a 132-pixel body and a 42-unit world height.
- Preserve sharp pixel clusters and a restrained outline. Integer enlargement uses nearest-neighbor; retain V2.85's adaptive downsampling for fractional/mobile scales so small details do not disappear. Do not stack CSS filters or blur the whole scene.
- Furniture width/depth, picking masks, placement clearance, painter order and rotations must agree. Pivot at the floor contact; seats use a separate hip anchor. Transparent padding is never physical height.

## Shape and materials

Use compact, friendly chibi proportions for buildings and residents. Character target: about 2.5–3 heads tall, readable faces and short limbs. Keep furniture believable in relation to the resident. Wood has grain and joinery; stone has broad planes and a few textured clusters; cloth has folds and soft corners; glass has a thin rim and transparent water. Detail must remain legible at the normal play zoom.

Draw plants, stones, furniture and fish separately. Avoid baking editable objects into a container base. Rectangular tanks, bowls, stone basins and breeding tubs retain their actual silhouettes. Never substitute a generic flat ellipse for all vessels.

## Palette and lighting

Shared palette and numeric conventions live in `art-direction.js`. Core colors: cream `#f3e5c7`, ivory `#fff6dc`, oak `#a87848`, walnut `#79583b`, sage `#8fa27a`, leaf `#4f7254`, teal `#438c89`, water `#2b6971`, muted coral `#cb8264`, cool shadow `#394b58`.

Primary painted light comes from the upper left; cast shadows fall toward the lower right. Keep top planes brighter than front/side planes. Local lamps and aquariums may add warm secondary light, with limited falloff. Dynamic light must not change the underlying painted material color beyond recognition.

Use the existing shared day/night clock for dawn, day, golden hour, dusk and night. Warm sunrise/sunset and cool moonlight apply to residents, water and room together. Contact shadows stay attached to feet and furniture bases. Avoid a second shadow system with a competing light direction.

## A living environment

- Keep existing dynamic window shafts, ambient room light, contact shadows and lamp glow.
- Water retains depth tint, caustics, small ripples, reflections and moving fish. Sky glints use the same phase palette as the room; clip every effect to the water surface.
- Use modest plant sway, breathing/idle poses and smooth fish turns. Avoid rapid shimmer or large oscillations. Newly added reflection motion respects reduced-motion preferences.
- Spring uses soft greens and blossom accents; summer richer foliage; autumn amber/rust accents; winter pale, cool surroundings with warm interiors. Seasonal props change atmosphere, not the core genre.
- Foreground furniture occludes residents correctly. Shadows, light and water remain render layers; do not flatten them into one room illustration.

## Release acceptance

Inspect fit, normal and close-up zoom on desktop and landscape mobile; check day and night, all four seasons, mirrored furniture and supported resident interactions. Check sprite margins, feet/seat contacts, clip bounds, UI separation and frame pacing. Verify old saves and fish/quest progression remain intact. A visual update must not rearrange the player's room or overwrite a save as a migration side effect.

V2.86 enables the existing Cozy resident and motion pass on the normal play URL and adds shared phase-colored water glints. Existing V2.85 room art, lights, contact shadows, lifecycle and adaptive rendering remain. The complete catalog has **not** been repainted; other resident choices and uncalibrated interaction variants still need visual review. This is a playable art-direction pass, **not a claim that every asset is Final Art**. `?cozy=0` is a comparison fallback, not a different save slot.

Future source builds must carry these modules forward from the private source project. Avoid overwriting the published integration with an older generated HTML.

## Next step

Apply this contract to a focused Living Room + Work Corner asset pass, then audit each seat/tool interaction and vessel variant at night and on mobile before approving those assets as Final Art.
