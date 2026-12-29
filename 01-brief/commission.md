# 轨道观测站 / Orbit Observatory
**B1-04716 · 行星轨道 · Visual Coding 物理与工程仿真 · 专家**

## 原始需求（虚构委托，原创）
我们是一家虚构科学馆的教育展陈团队，要制作一个离线运行的轨道实验台。观众经常把椭圆轨道画成匀速运动的圆，或认为加快动画后物理精度会变差。希望提供一件能一眼辨认轨道、能在近星点和远星点细看速度、还能独立复核误差的互动作品。不使用真实天体历表，不做多体、导航或实际任务规划。

初稿确认：用天文单位 AU、年、AU/年；以一颗固定质量的恒星为焦点，测试粒子不相互作用，μ=4π² AU³/年²。输入由本项目的独立预设 JSON 和线框图给定。三个预设的偏心率分别为 0、0.35、0.65；允许 a=0.70–2.00 AU、e=0–0.65。每次修改轨道参数立即重置到近星点并暂停。用近星点速度公式建立初态并以统一时间步长 1/4096 年使用速度 Verlet 法积分。必须另写开普勒方程解析解作为独立对照，不能用数值点拟合解析曲线。

第二轮确认：一屏呈现恒星、轨道、可见的近星点/远星点、数值位置、解析位置和速度方向，标明单位和比例；轨迹开关、缩放、暂停/运行、单步、速度调节和重置都应有效。速度档调节墙钟推进量，绝不改变积分 dt。读数至少包括模拟时间、位置半径、速度、解析周期、实测周期、能量与角动量相对漂移、数值与解析位置的残差。两种语言可切换；窄屏 320px 也能操作，所有可执行控件原生键盘可达。

第三轮确认：在每个预设及边界值上用真实数据验证。实测周期从积分轨迹再一次由下半平面穿过 y=0 且 x>0 的线性插值计算，周期误差≤1%；初始至至少一个完整周期的最大相对比能漂移≤0.5%，角动量漂移≤0.1%；数值/解析位置最大偏差≤0.03 AU；圆轨道最大半径误差≤0.5%。显示最大误差和当前误差，避免动画观感取代量化依据。提供可独立复现的命令、真实输出和二元量表。无后端、登录、远程素材依赖或付费组件；本地解压后直接打开或用静态 HTTP 启动。

## Original commission (fictional, authored for this task)
A fictional science museum needs an offline, interactive exhibit showing that an ellipse is not a constant-speed circle. The instrument should expose position, speed and numerical error, not merely animate an orbit. Use a fixed star and non-interacting test particle, not real ephemerides, navigation or mission planning.

First iteration: use AU, year, AU/year; μ=4π² AU³/year². Three independent presets use e=0, 0.35, 0.65; a=0.70–2.00 AU and e=0–0.65 are editable. Parameter changes pause and reset to periapsis. Initialize from the periapsis velocity formula. Integrate velocity Verlet with dt=1/4096 year, and solve the independent Kepler equation analytically rather than fitting the integrated trajectory.

Second: show star, ellipse, periapsis, apoapsis, numerical and analytic positions, and velocity direction on a scaled plot. Trail, zoom, pause/run, single step, speed and reset must work. Playback speed changes wall-clock advance, never dt. Show time, radius, speed, expected/measured periods, relative specific-energy and angular-momentum drift, position residual, and peak errors. Bilingual, responsive to 320px, keyboard accessible.

Third: objectively validate presets and corners through at least a full period: measured crossing period error ≤1%; maximum relative specific energy drift ≤0.5%; angular momentum drift ≤0.1%; max numerical vs analytical position deviation ≤0.03 AU; circular radius deviation ≤0.5%. Read back the crossing with interpolation, not the predicted period. Include reproducible real commands/output and binary rubric. Offline local file or static HTTP launch, no dependencies, network assets, authentication, or paid services.
