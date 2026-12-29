# Binary acceptance / 二元验收
Check each row separately. YES requires the observation and threshold listed; any unmet or unverified row is NO. Inspect the reference and independent input—not only this rubric. Numerical thresholds apply through at least one complete orbit in the listed presets and parameter corners.

| ID | Requirement / 要求 | YES criterion / 是的判定 | Reproduce / 复验 |
|---|---|---|---|
| A01 | Four parts / 四部分 | Brief, independent input JSON/SVG/spec, runnable reference and rubric are present in one directory; no missing references. | Inspect README and paths. |
| A02 | Input fidelity / 输入对应 | Runtime input deep-equals independent JSON; presets e=0,.35,.65 and declared a; range endpoints .70/2.0 and 0/.65. | Run physics test 1; inspect preset/slider values. |
| A03 | Clean start / 干净运行 | Fresh archive, direct file:// and HTTP launch; no required network or install; no JS exception or external HTTP request. | README commands and actual CDP test. |
| A04 | Visual orbit / 视觉轨道 | Dark scientific instrument with scaled AU grid, star at focus, gold analytic ellipse, diamond reference marker, cyan integrated marker and visible velocity vector; apsides labelled; colors/shape distinguish marks. | Open circle, eccentric preset, run; compare screenshots and layout.svg. |
| A05 | Responsive / 响应 | 320px and 1440px actual viewport: no horizontal document overflow, readable plot, visible controls; keyboard indicators and touch targets. | CDP desktop/mobile screenshots and actual control activation. |
| A06 | Presets / 预设 | All three presets initialize to actual periapsis. Editing a/e switches to custom, resets clock/trail and pauses. | Select each preset, alter slider, inspect t=0 and paused; initial-state tests. |
| A07 | Playback / 播放 | Run advances simulation, Pause freezes exactly, Single step advances dt, speed changes wall-clock rate without changing dt, Reset clears all diagnostics. | CDP actual buttons and physics group-size test. |
| A08 | Display toggles / 显示开关 | Zoom and trail have visible effects; bilingual text switch updates UI and preserves simulation state. | Operate controls while paused; verify unchanged time. |
| A09 | Analytic independence / 独立解析 | Kepler E-e sin E=M residual <1e-12 in tests; correct peri/apo positions; independent module implemented separately from Verlet. | `node --test tests/physics.test.cjs`; inspect physics.js. |
| A10 | Fixed integration / 固定步长 | μ=4π², dt=1/4096 yr; initial velocity formula and update equations match spec; same 4096 steps produce identical state when grouped differently. | Inspect source, use actual logic tests. |
| A11 | Orbital period / 周期 | Predicted T=a^1.5 and measured interpolated positive-x crossing differ ≤1% across 3 presets and 4 corners. Measurement not copied from formula. | Full-orbit tests; CDP real playback at a=.7,e=.65. |
| A12 | Specific energy / 比能 | Peak absolute relative specific-energy drift ≤0.5% for each tested full orbit. Current and max telemetry are rendered. | Tests output raw energy_drift_max_percent; live metrics. |
| A13 | Specific angular momentum / 比角动量 | Peak absolute relative angular-momentum drift ≤0.1% for each tested full orbit. Current and max displayed. | Tests output angular_momentum_drift_max_percent. |
| A14 | Residual / 数值解析偏差 | Peak Euclidean numerical vs independent reference error ≤0.03 AU across all seven cases. | Tests output position_residual_max_au. |
| A15 | Circular radius / 圆轨道半径 | For circular presets/corners, peak relative radius error ≤0.5%; ellipses show not applicable. | Tests output circular_radius_error_max_percent; inspect circle/ellipse readouts. |
| A16 | Long run / 长时稳定 | Five-period min-a/high-e integration remains finite; trail size ≤1200; conservative quantities remain within limits. | Long-run test. |
| A17 | Provenance / 来源 | Original fictional brief and independently authored source/assets; explicit AI training/evaluation/modification rights, no credentials, real production data or external asset dependency. | RIGHTS.md, LICENSE, file inspection. |
| A18 | Evidence / 实证 | Actual environment/version, commands, raw output, screenshot/report included; no simulated QA result described as observed browser test. | evidence/ output and reported screenshots. |

Source-to-brief crosswalk: A02/A06/A09–A16 → first/third iterations; A04–A08 → second iteration; A01/A03/A17/A18 → delivery and rights. Bilingual labels, physical assumptions, units and limits appear in app and brief. This is an original fixed-star numerical/analytic education exhibit with no client or third-party proprietary material.
