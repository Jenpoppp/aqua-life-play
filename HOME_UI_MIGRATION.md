# V2.87 — Home HUD migration

Normal Home now has one DOM HUD in CSS pixels, independent of the Canvas camera. The five destinations are Home, Aquarium, Activities, Decorate and Journal. Profile owns character needs, clothing, relationships, wishes and Cozy details. Settings has one persistent entry. Original game actions still implement purchases, feeding, quests, clothing and other mutations.

## Ownership and source integration

`home-ui.js` owns navigation state, focus, action registration and conditional actions. `home-ui.css` owns viewport layout, safe areas, 44 px targets and pixel glyph sizing. Canvas continues to own the world, simulation and native detail screens.

This is a source migration, not a draw-over overlay. `index.html` samples `homeUiCanOwn287()` once at frame start, suppresses the original Home HUD producers and their hit registrations, then renders the DOM UI after the world/native-modal pass. See `HOME_UI_SOURCE_SEAMS.json` for 38 source seams. `cozy-atmosphere.js` also suppresses its former standalone Decorate button. No global Canvas, button-registration or hit-test monkeypatch is used.

The `side192` producer supplies conditional callbacks to a registry without creating its former buttons. World selection and pan hit geometry remain active. `card153` and legacy Home-menu requests route into the new Profile/Home panels. Tag-rendering wrappers that also run `grant160`, `swap164` or `sync171` retain those operations; only their persistent label rendering is suppressed.

**Future private-source builds must preserve these ownership seams as well as the external CSS/script tags and service-worker version.** Copying the new external files alone would reintroduce duplicate controls. The base for this migration is `af5cdfe48cad2f4261e0e1a245503644dcd089ee`.

## Save and input contract

The existing `ALS_SAVE` schema and original action callbacks remain in use. Quest-tracker presentation uses the separate `ALS_UI287` preference key. Opening navigation does not arrange furniture or migrate a save. Intentional actions such as changing wall height retain their existing save behavior.

Home portrait mode presents a cropped, pannable world Canvas while keeping CSS-sized controls. A viewport-sized containing block clips the wide Canvas before mobile overflow measurement, preventing automatic page shrink and displaced touch targets. Its Canvas coordinate mapping continues to use the full displayed Canvas rectangle. Native detail screens restore their existing viewport behavior. Escape closes a sheet and restores focus; Tab stays within an open sheet. Sheet scrolling uses touch pan-y. Mobile emulation checks 1:1 viewport scale, actual taps and touch-gesture scrolling; physical-device Safari testing remains outstanding.

## Tested scope and remaining work

Local isolated Chrome QA: 30/30 checks, including five viewport sizes, real clicks into wardrobe/settings/tank/pond, native return paths, camera zoom/pan, tutorial completion, and seeded-save layout/inventory/fish IDs/gold invariants. Twenty-one conditional states were exercised without runtime errors. These are fixtures, not a guarantee for every possible player save or unlock combination. No user's browser save was modified for testing.

Aquarium/Pond detail controls, Decorate mode, other scenes and the guided tutorial still use their existing Canvas UI exclusively. Native details retain their existing portrait/orientation limits. This release is the Home migration, not the completed game-wide redesign or Final Art.

Next: migrate Aquarium/Pond care controls and container context into the shared UI layer, preserving each vessel ID, then test care/decorating/return flows and all camera zoom levels.

## Repeating browser QA

Install Playwright as a development dependency, or set `PLAYWRIGHT_MODULE_PATH` to an existing installation. Set `CHROME_PATH` if Chrome is not installed at the Windows default. Run `node test-home-ui.cjs`. Results/screenshots go to a temporary folder (override with `AQUA_QA_OUTPUT`). Set `AQUA_LIVE_URL=https://jenpoppp.github.io/aqua-life-play/` to run the same isolated checks against the deployed build. Runtime code has no Playwright dependency.
