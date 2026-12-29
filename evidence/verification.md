# Verified evidence / 实测记录
Environment: Windows, Node v26.15.0, Microsoft Edge Edg/159.0.4402.78 headless CDP, isolated temporary profile. Separate fresh archive re-test is performed before delivery. All screenshots are actual program captures, not mockups. No external HTTP requests or JS exceptions in final browser run.

Actual commands in project root:
- node --test tests/physics.test.cjs (14/14; output evidence/physics-output.txt)
- node tests/browser-test.cjs (15/15; output evidence/browser-output.txt and browser-report.json)
- Node v24.24.0 also ran all 14 physics checks before transfer.

Seven full-orbit cases (three presets and four corners). Worst observed period relative error 0.0132393% (limit 1%), energy drift 0.00912683% (limit 0.5%), momentum drift 1.55931e-12% (limit 0.1%), numerical/analytic residual 0.00126438 AU (limit 0.03 AU), circular radius drift 0.000343017% (limit 0.5%). Long-run test also completed five periods and kept trajectory bounded. Raw per-case records contain actual values rather than rounded upper envelopes. The measured period is derived from the actual crossing, never supplied by the analytical period formula.

Browser actual 1440/320/1000, HTTP and file://, all three presets, custom a=.7 e=.65, measured period, pause freeze, single-step, keyboard Tab/Space, touchscreen reset, bilingual preservation, zoom/trail and reset. The earlier run found mobile star/periapsis label overlap; corrected by placing star label above. Keyboard test fixture now checks actual desktop Tab then Space separately from touch controls; the final rerun is clean. Screenshots: desktop-start, desktop-active-trail, desktop-english, desktop-telemetry, mobile-english, mobile-controls, file-launch. Browser screenshots are viewport captures (scroll down for additional sections).

This checks an educational fixed-star model only, not real-world ephemeris or mission suitability.
