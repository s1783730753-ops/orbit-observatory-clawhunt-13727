# Independent visual & numeric input / 输入规范
The independent presets.json is the sole source of truth for input values, units and fixed step. The reference build includes an exact generated JS copy for file:// launch. Regenerate using `node tests/sync-input.cjs` and verify through the tests.

## Visual direction / 视觉
A fictional dark observatory instrument, not a real agency. Deep indigo #081120, raised panels #102036, cyan #58e7da for numerical trajectory, gold #f8ce72 for the analytic ellipse and diamond, muted blue grid, warm white text. Use a grid with clear AU scale, velocity vectors and focal star; preserve contrast at 320px. No online typefaces/assets.

## Model / 模型
For r=|position|, acceleration = -μ position/r³. Initialize x=a(1-e), y=0, vx=0, vy=√(μ(1+e)/(a(1-e))). Step via x'=x+v dt+0.5 a dt² and v'=v+0.5(a+a')dt. For comparison solve E-e sin(E)=sqrt(μ/a³)t modulo 2π by Newton iteration, then x=a(cos E-e), y=a√(1-e²)sin E. Specific energy=|v|²/2-μ/r, specific angular momentum=x vy-y vx. Units are normalized for an educational fixed-star two-body approximation. T=2π√(a³/μ)=a^1.5 years.

A crossing after negative y and at positive x measures a full period by interpolation. Diagnostics retain maxima from initialization. Numerical/analytic position difference is Euclidean distance; relative errors compare against initial reference. Measuring a period does not use analytic T as a substitute.
