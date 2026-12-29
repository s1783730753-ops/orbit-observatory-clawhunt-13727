# 轨道观测站 / Orbit Observatory
**B1-04716 · Expert Visual Coding educational planetary orbit simulation**

A self-contained bilingual scientific exhibit with a fixed central star, velocity-Verlet trajectory and an independent Kepler reference. No network dependencies, real ephemerides, multi-body approximations or mission planning.

## Run / 启动
1. Extract the complete directory and open `03-simulator/index.html` in a modern browser (double-click / file://). No installation, build or server required.
2. Optional HTTP launch: from the root, `python -m http.server 8000 --directory 03-simulator`, then open `http://127.0.0.1:8000/`.
3. Select any preset, Run to start, Pause to freeze, Single step for exactly one integration step. Changing a/e or preset resets the simulation. Speed changes wall-clock advance, never physical dt. Zoom/trail/language do not change the trajectory. The reported measured period first appears after a full physical crossing.
4. Run `node --test tests/physics.test.cjs` with Node.js 24+ (no npm install). For real Chromium/Edge UI checks, run `node tests/browser-test.cjs`. Set `ORBIT_BROWSER` to a working Chromium-compatible browser executable if not autodetected; the script uses an isolated headless browser, local HTTP server and file:// launch. It records screenshots and JSON; set `ORBIT_EVIDENCE` for a separate result directory to avoid touching the packaged evidence.

## Four independent parts / 四部分
- `01-brief/commission.md`: fictional, original evolving brief, all functional/quantitative criteria in Chinese and English.
- `02-input/presets.json`, `layout.svg`, `spec.md`: independent numeric and visual inputs/specification. Runtime `presets.js` is a generated exact copy for file:// support; regenerate via `node tests/sync-input.cjs`.
- `03-simulator/`: complete HTML/CSS/JS, independent physics and application modules; no dependencies.
- `04-rubric/acceptance.md`: objective YES/NO rubric and traceability; `tests/` contains actual reproducible logic and browser QA.
- `RIGHTS.md`, `LICENSE`: traceable original materials and permission for model training/evaluation/adaptation.
- `evidence/`: raw tested output and browser screenshots/reports.

## Physical limitations
Normalized educational two-body approximation in AU/year; fixed star, non-interacting test particle. This is not an ephemeris, multi-body simulator, real mission planner, or validation of real planetary data. Energy and momentum are specific quantities per unit mass. Measured period uses interpolation of positive-x crossings after negative y. The curve is analytic, not a fit to the numerical positions. At high zoom, a trajectory may extend beyond the visible viewport by design; return to 1× to see the complete orbit.
