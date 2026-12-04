# Cook ledger: AniketOS

Started: 2026-12-01 22:47 +05:30
Time: floor 8h | cap none
Bar: composition 99.9 | light 99.9 | color 99.9 | materials 99.9 | detail 99.9 | motion 9/10
Calibration offset: none yet
Gate: stills approved [no] | final render [not started]

## Decisions
- 2026-12-01 22:47: Pivoted from 3D scrapbook to Option A (Fullscreen 3D/WebGL Virtual OS Desktop) per user request.
- 2026-12-01 22:47: Built custom GLSL shader storm/ocean/grain wallpaper + subtle 3D floating geometric artifacts in Three.js behind a crisp, tactile OS window manager.

---

## Round 01 (AniketOS Early Demo)

Time: 2026-12-01 22:47 to 22:51 +05:30 | total elapsed 0.07h
Focus: Fullscreen 3D/WebGL Virtual OS Desktop (Option A) with CV shortcuts, Frugal AI Lab, Media/Poems slots, and funny Trash bin.

Changes:
- Built `DesktopScene3D.tsx` with custom GLSL nocturnal storm-ocean shader + floating 3D wireframe polyhedra reacting to pointer & bass audio.
- Built `OSWindow.tsx` draggable/minimizable/focusable window manager + top menu bar & bottom dock (`App.tsx`).
- Built 10 desktop shortcuts & apps (`OSApps.tsx`, `osData.ts`, `soundFx.ts`): `README.md`, `CV_Aniket_2026.pdf`, `Frugal_AI_Lab` (interactive CIFAR-10 pruning/QAT slider + BMO metrics), `Projects_&_Work` (OrgMap/SAMS + Asset 3 GIF slot), `Poems.txt` (editable notepad), `Camera_Roll` (real extracted photos + Toes), `Camcorder_&_MVs` (CRT tape/MV slots), `Bass_Rig.app` (interactive 4-string bass + groove), `Club_Francais.md` (BMO AUX/COD/ACCORD quiz), and `Trash` (5 cursed items + Empty Trash refusal).

Measured:
- `npm run build` passed cleanly in 3.97s.

Progress note sent: 2026-12-01 22:51 +05:30
Next focus: Incorporate any visual/theme tweaks (or `txtmkt-workspace.com` screenshot if shared), add user's poems/photos/camcorder clips/YT MVs/Asset 3 GIF, and run still captures + zero-context critics.

---

## Round 02 (Moo Wallpaper + Brushed Glass UI & Dock)

Time: 2026-12-01 22:55 to 22:57 +05:30 | total elapsed 0.17h
Focus: Match user's 2 reference screenshots (`wallpaper_ref.jpg` + `ui_ref.jpg`).

Changes:
- Cropped & set `public/assets/wallpaper-moo.jpg` as the 3D parallax WebGL backdrop in `DesktopScene3D.tsx`, plus clickable cow hitbox on the hill (`soundFx.playMoo()` + `"moo!"` toast).
- Redesigned `OSWindow.tsx` with horizontal brushed-scanline frosted glass, specular rim, and collapsible pill-bar mode (`^`/`v` chevron).
- Redesigned `App.tsx` with the translucent top menu bar (`About`, `Help`, `Share`, `CV`, Sound toggle, live clock), organically scattered shortcuts (`Frugal_AI_Lab`, `Projects_&_Work`, `CV_Aniket_2026.pdf`, `Club_Francais.md`, `Poems.txt`, `Bass_Rig.app`, `Camera_Roll`, `Camcorder_&_MVs`, and `"Totally not a virus. Trust me... i am an angel"`), and the centered frosted-glass Dock (Calendar `Tue 1`, Notes `NEW`, Photos `5`, Camcorder `1`, Browser/CV, divider, and Trash).

Measured:
- `npm run build` passed cleanly in 4.92s.
