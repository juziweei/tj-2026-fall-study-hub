(function () {
  const R = String.raw;
  window.CTRL_DATA.quizzes = [
    // ===== 第一章 =====
    {
      id: "q-ch1-01", chapter: "ch1", type: "判断/辨析", highFreq: true,
      source: "第02讲板书 + 作业 1-2(2)", pptDeck: "ch1", pptPage: 12,
      stem: R`输入均为 $r(t)$、输出均为 $c(t)$，分别判断以下 4 个系统属于线性/非线性、定常/时变、动态/静态：<br/>① $c(t)=2r(t)+3$；② $\dot c(t)+e\cdot c(t)=4r(t)$；③ $\dot c(t)+5c(t)=e^{-t}+r(t)$；④ $\ddot c(t)+3t\dot c(t)+2c(t)=r(t)$。`,
      answer: R`① 非线性、定常、静态；② 线性、定常、动态；③ <strong>非线性、时变</strong>、动态；④ 线性、时变、动态。`,
      explanation: R`<strong>逐个拆坑：</strong><br/>
      ① 无导数故静态，系数无 $t$ 故定常；但多了常数偏置 <code>+3</code>，令 $r\to 2r$ 时 $c=4r+3 \neq 2(2r+3)$，不满足齐次性，<strong>必为非线性</strong>。<br/>
      ② 老师课堂亲挖的坑：<strong>$e\approx 2.718$ 是自然常数，不是时间变量 $t$。</strong>故为<strong>线性定常</strong>动态系统。<br/>
      ③ 作业 1-2(2) 高危坑：唯一输入为 $r(t)$，固定外源 $e^{-t}$ 使 $r=0$ 时仍有输出（破坏齐次性 → 非线性）；将 $r(t)$ 平移为 $r(t-t_0)$ 时，$e^{-t}$ 的零点不跟着平移（破坏时不变性 → <strong>时变</strong>）。<br/>
      ④ 各项均为 $c,r$ 一次项（线性），但 $\dot c$ 前系数 $3t$ 含 $t$（时变）。`
    },
    {
      id: "q-ch1-02", chapter: "ch1", type: "判断/辨析", highFreq: false,
      source: "第01讲核心概念", pptDeck: "ch1", pptPage: 9,
      stem: R`判断正误并说明理由：（1）闭环比较元件可以把给定电压 $e_r$ 直接减去节气门实际转角 $\theta_c$；（2）闭环系统稳态偏差 $e=0$ 时，作用在被控对象上的控制能量必为零。`,
      answer: R`（1）<strong>错（×）</strong>；（2）<strong>错（×）</strong>。`,
      explanation: R`（1）戴老师首课反复强调：<strong>进入比较元件的所有信号必须具有完全相同的物理量纲</strong>。必须先经位置检测传感器（电位器 $k_c$，单位 V/rad）把转角变成反馈电压 $e_c=k_c\theta_c$ 才能相减。<br/>（2）带积分环节的控制器（如 PI）在偏差归零后仍保持积分累积出来的恒定输出，用来顶住外加负载或维持稳态转速，控制能量并不为零。`
    },

    // ===== 第二章 =====
    {
      id: "q-ch2-01", chapter: "ch2", type: "建模/框图大题", highFreq: true,
      source: "第03讲 电子节气门标杆母题（考试难度底线）", pptDeck: "ch2a", pptPage: 7,
      stem: R`电子节气门闭环系统：给定电压 $e_r$，电位器反馈 $e_c=k_c\theta_c$，放大器 $e_a=k_1(e_r-e_c)$ 驱动电枢控制直流电机（$R_a, L_a, K_T, K_e, J_m, f_m$），经两级齿轮（齿数 $Z_1/Z_2,\; Z_3/Z_4$，三轴惯量阻尼 $J_1,f_1; J_2,f_2; J_3,f_3$，外负载 $T_L=0$）带动活瓣转角 $\theta_c=\theta_3$。写出闭环传递函数与闭环微分方程。`,
      answer: R`$$\frac{\Theta_c(s)}{E_r(s)} = \frac{k_m K_T k_1}{L_a J s^3 + (L_a f + R_a J)s^2 + (R_a f + K_T K_e)s + k_m K_T k_1 k_c}$$`,
      explanation: R`<strong>详细推导过程：</strong><br/>
      1. <strong>齿轮折算到电机轴 $\theta_0=\theta_1$</strong>：记 $q=\frac{Z_1}{Z_2},\; k_m=\frac{\theta_c}{\theta_0}=\frac{Z_1 Z_3}{Z_2 Z_4}$，合并电机转子与三轴得 $J=J_m+J_1+q^2J_2+k_m^2J_3$，$f=f_m+f_1+q^2f_2+k_m^2f_3$。<br/>
      2. <strong>电机四式直接转 $s$ 域（零初值）</strong>：$E_a=(R_a+L_a s)I_a+K_e s\Theta_0$，$K_T I_a=(Js^2+fs)\Theta_0$。<br/>
      3. <strong>代数消去 $I_a$ 与 $\Theta_0=\Theta_c/k_m$</strong>：代入 $I_a=\frac{Js^2+fs}{K_T}\frac{\Theta_c}{k_m}$，两边同乘 $k_m K_T$ 得 $\big[L_a J s^3+(L_a f+R_a J)s^2+(R_a f+K_T K_e)s\big]\Theta_c = k_m K_T E_a$。<br/>
      4. <strong>代入闭环 $E_a=k_1(E_r-k_c\Theta_c)$</strong> 移项整理即得三阶闭环传函，再将 $s^3\to \theta_c^{(3)},\; s^2\to \ddot\theta_c,\; s\to \dot\theta_c$ 写回三阶微分方程：$L_a J\theta_c^{(3)}+(L_a f+R_a J)\ddot\theta_c+(R_a f+K_T K_e)\dot\theta_c+k_m K_T k_1 k_c\theta_c = k_m K_T k_1 e_r(t)$。`
    },
    {
      id: "q-ch2-02", chapter: "ch2", type: "建模/框图大题", highFreq: true,
      source: "第08讲课堂母题 / 作业 2-22 图 2-31", pptDeck: "ch2b", pptPage: 13,
      stem: R`质量块 $m$ 受输入外力 $F_i(t)$（位移 $x_1$），右端经弹簧 $k_2$ 接到一无质量连接点（取该点位移 $x_o$ 为输出），该连接点再经并联的弹簧 $k_1$ 与阻尼器 $f$ 固定到墙面。求传递函数 $\dfrac{X_o(s)}{F_i(s)}$。`,
      answer: R`$$\frac{X_o(s)}{F_i(s)} = \frac{k_2}{mfs^3 + m(k_1+k_2)s^2 + k_2 f s + k_1 k_2}$$`,
      explanation: R`<strong>一步不跳隔离体＋ $s$ 域消元：</strong><br/>
      1. 隔离质量块 $m$：$F_i - k_2(x_1 - x_o) = m\ddot x_1 \implies (ms^2 + k_2)X_1 - k_2 X_o = F_i$。<br/>
      2. 隔离无质量连接点 $x_o$（质量为 0，左右受力相等）：$k_2(x_1 - x_o) = k_1 x_o + f\dot x_o \implies k_2 X_1 = (fs + k_1 + k_2)X_o \implies X_1 = \dfrac{fs+k_1+k_2}{k_2}X_o$。<br/>
      3. 将 $X_1$ 代入第 1 式：$\left[\dfrac{(ms^2+k_2)(fs+k_1+k_2)}{k_2} - k_2\right]X_o = F_i$，分子展开消去 $k_2^2$ 得 $\dfrac{mfs^3 + m(k_1+k_2)s^2 + k_2 fs + k_1 k_2}{k_2}X_o = F_i$，取倒数即得答案。<br/>
      4. <strong>5 秒物理极限自检</strong>：令 $s=0$（静力拉住不动，阻尼无力），$k_2$ 与 $k_1$ 串联受力均为 $F_i$，故连接点位移 $x_o = F_i/k_1$，看答案代 $s=0$ 得 $\frac{k_2}{k_1 k_2} = \frac{1}{k_1}$，100% 正确。`
    },
    {
      id: "q-ch2-03", chapter: "ch2", type: "建模/框图大题", highFreq: true,
      source: "第07讲运放 + 作业 2-13(e) 答案勘误母题", pptDeck: "ch2b", pptPage: 8,
      stem: R`（1）同相端接地的运算放大器，输入经电阻 $R_1$ 接反相端，输出经「电阻 $R_2$ 与电容 $C$ 串联」接回反相端，求 $\dfrac{U_o(s)}{U_i(s)}$ 并说明属于哪种控制器；<br/>（2）无源电路（作业 2-13e）：$u_i \xrightarrow{R} u_m$（节点 $u_m$ 接对地电容 $C_1$）$\xrightarrow{L\parallel C_3} u_o$（输出节点 $u_o$ 接对地电容 $C_2$），求 $\dfrac{U_o(s)}{U_i(s)}$。`,
      answer: R`（1）$\dfrac{U_o}{U_i} = -\left(\dfrac{R_2}{R_1}+\dfrac{1}{R_1 C s}\right)$（反相 PI 控制器）；（2）$\dfrac{U_o}{U_i} = \dfrac{1+LC_3 s^2}{LR(C_1C_2+C_1C_3+C_2C_3)s^3+L(C_2+C_3)s^2+R(C_1+C_2)s+1}$。`,
      explanation: R`<strong>（1）反相运放一秒快速求解</strong>：$Z_1=R_1$，$Z_f = R_2 + \frac{1}{Cs}$，由虚短虚断直接套 $\dfrac{U_o}{U_i} = -\dfrac{Z_f}{Z_1} = -\dfrac{R_2}{R_1} - \dfrac{1}{R_1 C s}$，这就是反相比例积分（PI）控制器。<br/>
      <strong>（2）多节点电路“从后往前推”方法</strong>：<br/>
      ① 并联段阻抗 $Z_{LC} = \dfrac{1}{\frac{1}{Ls}+C_3 s} = \dfrac{Ls}{1+LC_3 s^2}$；<br/>
      ② 盯输出点 $u_o$ 写 KCL：$\dfrac{U_m - U_o}{Z_{LC}} = C_2 s U_o \implies U_m = \left(1 + \dfrac{LC_2 s^2}{1+LC_3 s^2}\right)U_o = \dfrac{1+L(C_2+C_3)s^2}{1+LC_3 s^2}U_o$；<br/>
      ③ 盯中间点 $u_m$ 写 KCL：$\dfrac{U_i - U_m}{R} = C_1 s U_m + C_2 s U_o \implies U_i = (1+RC_1 s)U_m + RC_2 s U_o$，代入 $U_m$ 同乘 $(1+LC_3 s^2)$ 即得答案。（验 $s=0$ 时电感短路、电容断路，$U_o/U_i=1$，原作业参考答案把分子算成了中间节点 $u_m$ 错了）`
    },
    {
      id: "q-ch2-04", chapter: "ch2", type: "判断/辨析", highFreq: true,
      source: "第06讲反例 + 作业 2-5 延迟正弦易错题", pptDeck: "ch2a", pptPage: 18,
      stem: R`（1）已知 $Y(s)=\dfrac{3}{s(s-2)}$，能否用终值定理求得 $y(\infty)=-\dfrac{3}{2}$？<br/>（2）求截断正弦信号 $f(t)=u(t-t_0)\sin(\omega t)$ 的拉氏变换（注意与 $u(t-t_0)\sin[\omega(t-t_0)]$ 区分）。`,
      answer: R`（1）<strong>不能。</strong>真实终值发散至 $+\infty$；（2）$F(s) = e^{-t_0 s}\dfrac{\omega\cos(\omega t_0) + s\sin(\omega t_0)}{s^2+\omega^2}$。`,
      explanation: R`（1）$sY(s)=\dfrac{3}{s-2}$ 在右半平面有极点 $s=+2>0$，不满足终值定理全部极点在开左半平面的前提。实际反变换 $y(t)=-\frac{3}{2}+\frac{3}{2}e^{2t}\to +\infty$。<br/>
      （2）套延迟定理必须把函数写成 $g(t-t_0)u(t-t_0)$。令 $\tau=t-t_0$，则 $\sin(\omega t) = \sin(\omega\tau + \omega t_0) = \sin(\omega\tau)\cos(\omega t_0) + \cos(\omega\tau)\sin(\omega t_0)$，取拉氏变换再乘 $e^{-t_0 s}$ 即得答案。`
    },
    {
      id: "q-ch2-05", chapter: "ch2", type: "计算大题", highFreq: true,
      source: "第06讲板书修正母题（含输入输出导数初值）", pptDeck: "ch2a", pptPage: 21,
      stem: R`已知微分方程 $\ddot y(t)+5\dot y(t)+6y(t) = \dot x(t)+x(t)$，其中输入 $x(t)=e^{-4t}u(t)$，按 $0^+$ 初始约定 $y(0^+)=2,\; \dot y(0^+)=1,\; x(0^+)=1$。用拉氏变换求 $y(t)\ (t>0)$ 并验算初值。`,
      answer: R`$$y(t) = \frac{11}{2}e^{-2t} - 2e^{-3t} - \frac{3}{2}e^{-4t}\quad (t>0)$$`,
      explanation: R`<strong>详细推导过程（注意输入 $\dot x$ 也有初值项 $-x(0^+)$）：</strong><br/>
      1. 两边取拉氏变换：$(s^2Y - 2s - 1) + 5(sY - 2) + 6Y = \big[sX(s) - x(0^+)\big] + X(s)$，其中 $X(s)=\dfrac{1}{s+4},\; x(0^+)=1$；<br/>
      2. 移项合并：$(s^2+5s+6)Y(s) = 2s + 11 - 1 + \dfrac{s+1}{s+4} = 2s + 10 + \dfrac{s+1}{s+4} = \dfrac{2s^2+19s+41}{s+4}$；<br/>
      3. 分解分母 $(s+2)(s+3)$ 除过去：$Y(s) = \dfrac{2s^2+19s+41}{(s+2)(s+3)(s+4)} = \dfrac{K_1}{s+2}+\dfrac{K_2}{s+3}+\dfrac{K_3}{s+4}$；<br/>
      4. 手盖留数法：
      $K_1 = \dfrac{8-38+41}{1\times 2} = \mathbf{\dfrac{11}{2}}$，$K_2 = \dfrac{18-57+41}{(-1)\times 1} = \mathbf{-2}$，$K_3 = \dfrac{32-76+41}{(-2)(-1)} = \mathbf{-\dfrac{3}{2}}$；<br/>
      5. <strong>10 秒满分验算</strong>：$y(0^+)=\frac{11}{2}-2-\frac{3}{2}=2$、$\dot y(0^+)=-11+6+6=1$，与题干初值 一致。（原板书另一组系数 $\frac{13}{2},-3,-\frac{3}{2}$ 对应的是 $0^-$ 含冲激跳变使 $\dot y(0^+)=2$，按题面 $0^+$ 初值取本组精确解）`
    },
    {
      id: "q-ch2-06", chapter: "ch2", type: "建模/框图大题", highFreq: true,
      source: "第09讲 双路径扰动框图母题", pptDeck: "ch2b", pptPage: 24,
      stem: R`负反馈系统主前向通道 $G_1\to G_2$，主反馈 $H$（$E=R-HC$）。扰动 $N(s)$ 一路经 $G_3$ 正号加在 $G_1, G_2$ 之间，另一路经 $G_4$ 正号加在输出端 $C(s)$。求 $\dfrac{C}{R}$、$\dfrac{C}{N}$ 及完全消除扰动影响的补偿条件。`,
      answer: R`$\dfrac{C}{R}=\dfrac{G_1 G_2}{1+G_1 G_2 H}$，$\dfrac{C}{N}=\dfrac{G_2 G_3 + G_4}{1+G_1 G_2 H}$，全补偿条件 $G_3 = -\dfrac{G_4}{G_2}$。`,
      explanation: R`<strong>不用画 5 遍移点图，直接用「节点方程法」2 行快速求解：</strong><br/>
      ① $E = R - HC$；② $C = G_2(G_1 E + G_3 N) + G_4 N$。<br/>
      把①代入②整理得 $(1+G_1 G_2 H)C = G_1 G_2 R + (G_2 G_3 + G_4)N$。<br/>
      令 $N=0$ 得 $C/R$；令 $R=0$ 得 $C/N$；令 $C/N$ 分子 $G_2 G_3 + G_4 = 0$ 即得 $G_3 = -G_4/G_2$。`
    },

    // ===== 第三章 =====
    {
      id: "q-ch3-01", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "第11讲例 3.2（含原字幕上升时间勘误）", pptDeck: "ch3", pptPage: 36,
      stem: R`单位负反馈系统开环传函 $G(s) = \dfrac{25}{s(s+5)}$，求闭环单位阶跃响应的超调量 $\sigma\%$、峰值时间 $t_p$、上升时间 $t_r$ 和调节时间 $t_s(5\%)$。`,
      answer: R`$\omega_n=5,\; \zeta=0.5$；$\sigma\% \approx 16.3\%$，$t_p \approx 0.726\,\mathrm{s}$，$t_r \approx 0.484\,\mathrm{s}$，$t_s(5\%) \approx 1.2\,\mathrm{s}$。`,
      explanation: R`<strong>详细推导过程：</strong><br/>
      1. 求闭环传函并核对标准形式：$\Phi(s) = \dfrac{25}{s^2+5s+25}$，得 $\omega_n = 5\,\mathrm{rad/s}$，$2\zeta\omega_n = 5 \implies \zeta = 0.5$（欠阻尼），$\omega_d = 5\sqrt{1-0.25} = \frac{5\sqrt{3}}{2}\approx 4.330\,\mathrm{rad/s}$。<br/>
      2. 代四大公式：<br/>
      • $\sigma\% = e^{-\pi\times 0.5/\sqrt{0.75}}\times 100\% = e^{-\pi/\sqrt{3}}\times 100\% \approx \mathbf{16.3\%}$；<br/>
      • $t_p = \dfrac{\pi}{4.330} \approx \mathbf{0.726\,\mathrm{s}}$；<br/>
      • $t_r = \dfrac{\pi - \arccos(0.5)}{4.330} = \dfrac{\pi - \pi/3}{4.330} = \dfrac{2\pi/3}{4.330} \approx \mathbf{0.484\,\mathrm{s}}$（计算器用弧度。原回放字幕错听成了 1.486 s）；<br/>
      • $t_s(5\%) \approx \dfrac{3}{\zeta\omega_n} = \dfrac{3}{2.5} = \mathbf{1.2\,\mathrm{s}}$。`
    },
    {
      id: "q-ch3-02", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "第11讲 反求二阶参数标准套路", pptDeck: "ch3", pptPage: 38,
      stem: R`某单位负反馈系统前向通道 $G(s)=\dfrac{K}{s(Ts+1)}$，测得其单位阶跃响应超调量 $\sigma\% = 20\%$，峰值时间 $t_p = 1\,\mathrm{s}$。求参数 $K$ 和 $T$。`,
      answer: R`$\alpha = \ln 5 \approx 1.609$，$\omega_d = \pi \approx 3.142$；$K \approx 3.88$，$T \approx 0.311$。`,
      explanation: R`<strong>用「极点实虚部快捷反求法」3 步搞定：</strong><br/>
      1. 写闭环标准分母：$\Phi(s) = \dfrac{K/T}{s^2 + \frac{1}{T}s + \frac{K}{T}}$，对比 $s^2 + 2\alpha s + (\alpha^2+\omega_d^2)$ 有 $\frac{1}{T} = 2\alpha$，$\frac{K}{T} = \alpha^2 + \omega_d^2$。<br/>
      2. 由 $t_p = \dfrac{\pi}{\omega_d} = 1 \implies \omega_d = \pi \approx 3.1416\,\mathrm{rad/s}$；由 $M_p = e^{-\alpha t_p} = 0.2 \implies \alpha = -\ln(0.2)/1 = \ln 5 \approx 1.6094$。<br/>
      3. 回代：$T = \dfrac{1}{2\alpha} \approx \mathbf{0.311}$；$\dfrac{K}{T} = \alpha^2 + \omega_d^2 \approx 2.590 + 9.870 = 12.460 \implies K = 12.460\times 0.311 \approx \mathbf{3.88}$。`
    },
    {
      id: "q-ch3-03", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "第11讲 p.42 主导极点降阶母题", pptDeck: "ch3", pptPage: 42,
      stem: R`已知三阶闭环传函 $\Phi(s)=\dfrac{5}{(s+5)(s^2+s+1)}$，说明能否用二阶系统近似，写出近似传函并求 $\sigma\%$ 与 $t_s(5\%)$。`,
      answer: R`可近似为 $\Phi_{\text{approx}}(s)=\dfrac{1}{s^2+s+1}$；$\sigma\%\approx 16.3\%$，$t_s(5\%)\approx 6\,\mathrm{s}$。`,
      explanation: R`1. 闭环极点为 $s_1=-5$ 和 $s_{2,3}=-0.5\pm j\frac{\sqrt{3}}{2}$。$|-5|/|-0.5|=10 \ge 5$ 且附近无闭环零点，故 $s_{2,3}$ 为主导极点。<br/>
      2. <strong>保静态增益尾一化（得分命根子）</strong>：$\Phi(s) = \dfrac{5}{5(1+0.2s)(s^2+s+1)} = \dfrac{1}{(1+0.2s)(s^2+s+1)} \approx \dfrac{1}{s^2+s+1}$（核验降阶前后 $\Phi(0)=1$ 不变）。<br/>
      3. 读出 $\omega_n=1,\; \zeta=0.5 \implies \sigma\%\approx 16.3\%,\; t_s(5\%)\approx \frac{3}{0.5}=6\,\mathrm{s}$。`
    },
    {
      id: "q-ch3-04", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "第12讲 p.60 / p.70 四阶劳斯求 K 范围母题", pptDeck: "ch3", pptPage: 60,
      stem: R`闭环特征方程 $D(s)=s^4+3s^3+3s^2+2s+K=0$，用劳斯判据求系统闭环稳定的 $K$ 范围，以及临界稳定时的振荡频率。`,
      answer: R`稳定范围：<strong>$0 < K < \dfrac{14}{9}$</strong>（严禁带等号）；临界振荡角频率 $\omega = \sqrt{\dfrac{2}{3}}\approx 0.816\,\mathrm{rad/s}$。`,
      explanation: R`1. 劳斯表各行：$s^4:[1, 3, K]$；$s^3:[3, 2, 0]$；$s^2:[\frac{7}{3}, K]$；$s^1:[2-\frac{9}{7}K, 0]$；$s^0:[K]$。<br/>
      2. 令首列全严格 $>0$：$2-\frac{9}{7}K > 0 \implies K<\frac{14}{9}$ 且 $K>0$，故稳定范围 $0 < K < \frac{14}{9}$。<br/>
      3. 当 $K=\frac{14}{9}$ 时 $s^1$ 行全零，取上一行 $s^2$ 写辅助方程：$\frac{7}{3}s^2+\frac{14}{9}=0 \implies s=\pm j\sqrt{\frac{2}{3}}$，临界振荡角频率 $\omega=\sqrt{\frac{2}{3}}\,\mathrm{rad/s}$。`
    },
    {
      id: "q-ch3-05", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "第12讲 p.65 全零行特殊情况", pptDeck: "ch3", pptPage: 65,
      stem: R`用劳斯判据判断特征方程 $D(s)=s^5+2s^4+24s^3+48s^2-25s-50=0$ 在右半平面、左半平面及虚轴上各有几个根？`,
      answer: R`右半平面 <strong>1 个</strong>，虚轴上 <strong>2 个</strong>（$\pm j5$），左半平面 <strong>2 个</strong>（不稳定）。`,
      explanation: R`1. 劳斯表：$s^5:[1, 24, -25]$；$s^4:[2, 48, -50]$；算 $s^3$ 行得 $[0, 0, 0]$ 全零行。<br/>
      2. 取 $s^4$ 行写辅助多项式 $A(s) = 2s^4+48s^2-50 = 2(s^2+25)(s^2-1) = 0$，立刻解出 4 个对称根：$s=\pm j5$（<strong>2 个虚轴根</strong>）和 $s=\pm 1$（<strong>1 右 1 左</strong>）。<br/>
      3. 求导 $A'(s) = 8s^3+96s$ 代入 $s^3$ 行续表：$s^3:[8, 96]$ → $s^2:[24, -50]$ → $s^1:[112.7]$ → $s^0:[-50]$。首列 $[1, 2, 8, 24, 112.7, -50]$ 变号 <strong>1 次</strong>，确认右半平面恰 1 根；剩下 $5-1-2=2$ 根在左半平面。`
    },
    {
      id: "q-ch3-06", chapter: "ch3", type: "计算大题", highFreq: false,
      source: "第12讲 p.61 相对稳定度平移检验（含勘误）", pptDeck: "ch3", pptPage: 61,
      stem: R`检验特征方程 $s^3+7s^2+14s+8=0$ 的所有根是否全部严格位于垂线 $s=-1$ 的左侧。`,
      answer: R`<strong>不满足</strong>（恰有 1 个根 $s=-1$ 踩在边界线上，其余 2 个根在 $s=-1$ 左侧）。`,
      explanation: R`令 $s = z - 1$ 代入展开：$(z-1)^3+7(z-1)^2+14(z-1)+8 = z^3 + 4z^2 + 3z = z(z+1)(z+3) = 0$。新方程缺常数项，有根 $z=0$（即 $s=-1$），故不满足严格在 $s=-1$ 左侧（实际原三根为 $-1, -2, -4$）。<em>注：课件 p.61 后段常数 14 属于另一题面。</em>`
    },
    {
      id: "q-ch3-07", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "第14讲板书母题一（混合输入 + 删零点陷阱）", pptDeck: "ch3", pptPage: 89,
      stem: R`两套单位负反馈系统开环分别为 $L_1=\dfrac{10}{s(s+4)}$、$L_2=\dfrac{10(s+1)}{s^2(s+4)}$，输入 $r(t)=4+6t+3t^2\ (t\ge 0)$。<br/>（1）求两系统稳态误差；（2）若删去 $L_2$ 分子上的 $(s+1)$ 变为 $L_3=\dfrac{10}{s^2(s+4)}$，稳态误差还是原值吗？`,
      answer: R`（1）$e_{ss1}=\infty$，$e_{ss2}=\mathbf{2.4}$；（2）<strong>不是。$L_3$ 闭环不稳定，稳态误差不存在（写 2.4 直接零分）</strong>。`,
      explanation: R`<strong>详细推导过程：</strong><br/>
      1. <strong>第 0 步先判稳。</strong>$D_1=s^2+4s+10=0$（稳）；$D_2=s^3+4s^2+10s+10=0$（三阶系数全正且 $4\times 10 > 1\times 10$，稳）。<br/>
      2. <strong>拆输入（别漏 $\frac{1}{2}$）</strong>：$r(t) = 4\cdot 1 + 6\cdot t + \mathbf{6}\cdot(\frac{1}{2}t^2)$。<br/>
      3. $L_1$ 为 I 型，跟不住抛物线（$K_a=0$），故 $e_{ss1}=\infty$；$L_2$ 为 II 型，$K_a=\lim_{s\to 0}s^2 L_2 = 10/4 = 2.5$，故 $e_{ss2} = 0 + 0 + \frac{6}{2.5} = \mathbf{2.4}$。<br/>
      4. <strong>第（2）问大坑</strong>：删掉零点 $(s+1)$ 后闭环特征方程变成 $s^3+4s^2+0\cdot s+10=0$ <strong>缺一次项，闭环失稳</strong>。输出早已发散，稳态误差无意义。`
    },
    {
      id: "q-ch3-08", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "第14讲板书压轴母题二（前馈抗扰 + 二阶指标）", pptDeck: "ch3", pptPage: 99,
      stem: R`单位负反馈系统，前向通道 $G_1=K_1$ 串 $G_2=\dfrac{1}{s^2}$，在 $K_1$ 前接入局部速度负反馈 $G_f=K_f s$。扰动 $N$ 一路正号直加输出端 $C$，另一路经前馈 $G_N$ 正号加在 $G_2$ 之前。设计 $G_N(s)$ 使输出完全不受 $N$ 影响，并求 $K_1, K_f$ 使阶跃超调量 $25\%$、峰值时间 $t_p=2\,\mathrm{s}$。`,
      answer: R`$G_N(s) = -s^2$；$K_1 \approx \mathbf{2.948}$，$K_f \approx \mathbf{0.470}$。`,
      explanation: R`<strong>两块解耦、一步不跳：</strong><br/>
      1. <strong>抗扰前馈（令 $R=0$）</strong>：$C = G_2\big[K_1(-C - K_f s C) + G_N N\big] + N \implies \dfrac{C}{N} = \dfrac{1+G_N G_2}{1+K_1(1+K_f s)G_2}$。令分子为 0 得 $G_N = -1/G_2 = \mathbf{-s^2}$。<br/>
      2. <strong>二阶指标（令 $N=0$）</strong>：$\Phi(s) = \dfrac{K_1}{s^2 + K_1 K_f s + K_1}$。<br/>
      由 $t_p = \frac{\pi}{\omega_d} = 2 \implies \omega_d = \frac{\pi}{2}\approx 1.5708$；由 $e^{-\alpha t_p}=0.25 \implies \alpha = \frac{\ln 4}{2} = \ln 2 \approx 0.6931$。<br/>
      对比分母系数：$K_1 = \alpha^2 + \omega_d^2 \approx 0.4805 + 2.4674 = \mathbf{2.948}$；$K_f = \dfrac{2\alpha}{K_1} \approx \dfrac{1.3863}{2.948} \approx \mathbf{0.470}$。`
    },

    // ===== 第五章 =====
    {
      id: "q-ch5-01", chapter: "ch5", type: "计算大题", highFreq: true,
      source: "第五章 p.7 例 1（防终值定理大坑）", pptDeck: "ch5", pptPage: 7,
      stem: R`已知系统传递函数 $G(s)=\dfrac{7}{3s+2}$，输入 $r(t)=\dfrac{1}{7}\sin\!\left(\dfrac{2}{3}t+45^\circ\right)$，求系统的稳态输出 $c_{ss}(t)$。`,
      answer: R`$$c_{ss}(t) = \frac{\sqrt{2}}{4}\sin\!\left(\frac{2}{3}t\right)$$`,
      explanation: R`1. 极点 $s=-2/3<0$，系统稳定，可直接用频率特性（<strong>严禁套终值定理。</strong>）。<br/>
      2. 代 $\omega_0 = 2/3$：$G(j\frac{2}{3}) = \dfrac{7}{2+j2}$，模 $|G| = \dfrac{7}{2\sqrt{2}}$，相角 $\angle G = -\arctan(2/2) = -45^\circ$。<br/>
      3. 幅值相乘、相角相加：$c_{ss}(t) = \frac{1}{7}\cdot\frac{7}{2\sqrt{2}}\sin(\frac{2}{3}t + 45^\circ - 45^\circ) = \dfrac{\sqrt{2}}{4}\sin(\frac{2}{3}t)$。`
    },
    {
      id: "q-ch5-02", chapter: "ch5", type: "判断/辨析", highFreq: true,
      source: "第15讲 p.13–14 二阶谐振辨析", pptDeck: "ch5", pptPage: 13,
      stem: R`关于标准二阶振荡环节 $G(s)=\dfrac{\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$，下列哪项正确？`,
      options: [
        R`只要 $0<\zeta<1$，其幅频特性曲线在正频率区间就一定存在大于 1 的谐振峰`,
        R`谐振峰值 $M_r$ 出现在固有频率 $\omega=\omega_n$ 处，数值为 $1/(2\zeta)$`,
        R`当 $0<\zeta<\frac{\sqrt{2}}{2}$ 时存在谐振峰，且谐振频率 $\omega_r = \omega_n\sqrt{1-2\zeta^2} < \omega_n$，峰值落在第四象限`,
        R`阻尼比 $\zeta$ 越大，谐振峰值 $M_r$ 越大，系统相对稳定性越差`
      ],
      answer: R`<strong>C</strong>`,
      explanation: R`A 错（须满足 $0<\zeta<0.707$）；B 错（$\omega=\omega_n$ 处相角 $-90^\circ$ 交负虚轴，幅值 $1/(2\zeta)$ 不是最高峰）；<strong>C 对</strong>；D 错（$\zeta$ 越大 $M_r$ 和超调量越小，系统越稳）。`
    },
    {
      id: "q-ch5-03", chapter: "ch5", type: "作图/辨识/判稳", highFreq: true,
      source: "第15讲 p.18（重点。Nyquist 交轴与起止点）", pptDeck: "ch5", pptPage: 18,
      stem: R`已知开环传递函数 $L(s) = \dfrac{10}{s(1+0.5s)(1+0.2s)}$，写出其正频 Nyquist 曲线的起点相角与渐近实部、终点切入角、与负实轴的交点频率及坐标。`,
      answer: R`起点：$-90^\circ$，渐近实部 $U(0^+)=-7$；终点：原点、切入角 $-270^\circ$；负实轴交点：$\omega_g=\sqrt{10}\approx 3.16\,\mathrm{rad/s}$，坐标 $\mathbf{\left(-\dfrac{10}{7},\; j0\right)}$。`,
      explanation: R`1. 最小相位 I 型（$\nu=1$）、$n=3, m=0$：起点角 $-90^\circ\times 1 = -90^\circ$，实部极限 $-K(T_1+T_2) = -10(0.5+0.2) = \mathbf{-7}$；终点切入角 $-90^\circ(3-0) = \mathbf{-270^\circ}$（从正上方进原点）。<br/>
      2. <strong>分母虚部为零法</strong>：$D(j\omega)=j\omega(1-0.1\omega^2+j0.7\omega)=-0.7\omega^2 + j\omega(1-0.1\omega^2)$。令 $1-0.1\omega_g^2=0 \implies \omega_g = \sqrt{10}$。代回分母实部得交点 $\dfrac{10}{-0.7\times 10} = \mathbf{-\dfrac{10}{7}\approx -1.43}$。<br/>
      3. 若判稳：因交点 $-1.43$ 在 $(-1,0)$ 左侧且从下往上负穿越 1 次（补正实轴到 $-j\infty$ 的顺时针 $90^\circ$ 辅助弧无穿越），$Z=0-2(-1)=2$，闭环不稳定。`
    },
    {
      id: "q-ch5-04", chapter: "ch5", type: "判断/辨析", highFreq: true,
      source: "第15讲 89:48 老师点名考法（p.18 反判 T1/T2）", pptDeck: "ch5", pptPage: 18,
      stem: R`已知 II 型开环传函 $L(s)=\dfrac{K(1+T_1 s)}{s^2(1+T_2 s)}\ (K,T_1,T_2>0)$，若题给正频 Nyquist 曲线全程位于<strong>负实轴下方（第三象限）</strong>弯向原点，判断 $T_1$ 与 $T_2$ 谁大，并说明闭环是否稳定。`,
      answer: R`<strong>$T_1 > T_2$</strong>；且补顺时针 $180^\circ$ 无穷远大圆弧后不包围 $(-1,j0)$，<strong>闭环稳定</strong>。`,
      explanation: R`相角 $\varphi(\omega) = -180^\circ + \arctan(T_1\omega) - \arctan(T_2\omega)$。曲线在负实轴下方（第三象限）说明相角始终大于 $-180^\circ$，即 $\arctan(T_1\omega) > \arctan(T_2\omega) \implies \mathbf{T_1 > T_2}$。反之若在负实轴上方（第二象限）则是 $T_1 < T_2$（此时补完弧顺时针包围 $-1$，闭环不稳定）。`
    },
    {
      id: "q-ch5-05", chapter: "ch5", type: "作图/辨识/判稳", highFreq: true,
      source: "第17讲 p.33–34 开环 Bode 图正向作图母题", pptDeck: "ch5", pptPage: 33,
      stem: R`画出开环传函 $G(s)=\dfrac{24(0.25s+0.5)}{(5s+2)(0.05s+2)}$ 的对数幅频渐近线，并算出各拐点处的折线分贝高度及相频表达式。`,
      answer: R`尾一型 $G(s)=3\dfrac{1+0.5s}{(1+2.5s)(1+0.025s)}$；拐点 $0.4, 2, 40\,\mathrm{rad/s}$；斜率依次 $0 \to -20 \to 0 \to -20\,\mathrm{dB/dec}$；高度依次 $9.54\,\mathrm{dB} \to -4.44\,\mathrm{dB} \to -4.44\,\mathrm{dB}$。`,
      explanation: R`1. <strong>第一步必化尾一。</strong>分子提 $0.5$ 得 $12(1+0.5s)$，分母提 $2\times 2=4$ 得 $4(1+2.5s)(1+0.025s)$，故 $K = 12/4 = \mathbf{3}$（$20\lg 3 \approx 9.54\,\mathrm{dB}$），型别 $\nu=0$。<br/>
      2. <strong>拐点排队</strong>：$\omega_1=1/2.5=0.4$（极点，$-20$），$\omega_2=1/0.5=2$（零点，$+20$），$\omega_3=1/0.025=40$（极点，$-20$）。<br/>
      3. <strong>算平台高度</strong>：从 $0.4$ 到 $2$ 频率扩大 5 倍，斜率 $-20$，高度降 $20\lg 5\approx 13.98\,\mathrm{dB}$，故 $[2,40]$ 水平平台高度为 $9.54 - 13.98 = \mathbf{-4.44\,\mathrm{dB}}$。<br/>
      4. 相频式：$\varphi(\omega)=\arctan(0.5\omega)-\arctan(2.5\omega)-\arctan(0.025\omega)$（低频 $0^\circ$，高频 $-90^\circ$）。`
    },
    {
      id: "q-ch5-06", chapter: "ch5", type: "作图/辨识/判稳", highFreq: true,
      source: "第17讲 p.38–39 实验 Bode 图系统辨识大题", pptDeck: "ch5", pptPage: 38,
      stem: R`实测 Bode 幅频折线低频斜率 $-20\,\mathrm{dB/dec}$，其延长线交 0 dB 于 $\omega=10$；在 $\omega=1, 2, 8\,\mathrm{rad/s}$ 处斜率依次变为 $-40, -20, -60\,\mathrm{dB/dec}$，$\omega=8$ 附近实测有局部谐振峰（讲义近似取 $2\zeta\approx 1$，按 $\omega_r\approx 6$ 得 $\zeta\approx 0.468$）；实测相频在 $\omega=10$ 处比最小相位理论角多滞后 $115^\circ$ 且随频率持续线性增大。辨识 $G(s)$。`,
      answer: R`$$G(s) = \frac{10(1+0.5s)e^{-0.2s}}{s(1+s)\big(1+\frac{s}{8}+\frac{s^2}{64}\big)}$$`,
      explanation: R`<strong>按老师亲授 4 步给分法作答：</strong><br/>
      1. <strong>先写最小相位一般结构式（必拿一档分）</strong>：初斜 $-20 \to$ I 型 $1/s$；拐点 1 降 20 $\to$ 极点；拐点 2 升 20 $\to$ 零点；拐点 8 骤降 40 有峰 $\to$ 二阶振荡环节。<br/>
      2. <strong>定 $K$ 与时间常数</strong>：I 型最低频延长线交 0 dB 于 10 $\implies K=10$；$T_1=1/1=1$，$\tau=1/2=0.5$，$\omega_n=8$；由 $\omega_r=6$ 得 $\zeta=\sqrt{[1-(6/8)^2]/2}\approx 0.468$（讲义近似取 $2\zeta=1 \implies 2\zeta/\omega_n=1/8$）。<br/>
      3. <strong>相频校验补纯延迟（万勿忘换弧度）</strong>：滞后随 $\omega$ 持续增大为纯延迟 $e^{-\tau_d s}$，$\tau_d = \dfrac{115^\circ\times\pi/180^\circ}{10} \approx \mathbf{0.20\,\mathrm{s}}$。`
    },
    {
      id: "q-ch5-07", chapter: "ch5", type: "作图/辨识/判稳", highFreq: true,
      source: "第18讲 p.41–42 三惯性临界增益母题", pptDeck: "ch5", pptPage: 41,
      stem: R`单位负反馈开环传递函数 $L(s)=\dfrac{K}{(1+0.1s)(1+0.05s)(1+0.01s)}\ (K>0)$，用 Nyquist 判据求闭环稳定的正增益 $K$ 范围。`,
      answer: R`<strong>$0 < K < 19.8$</strong>（临界穿越频率 $\omega_g = \sqrt{3200}\approx 56.57\,\mathrm{rad/s}$）。`,
      explanation: R`1. 三个开环极点均在左半平面，故 $P=0$；稳定要求开环曲线不包围 $(-1,j0)$（即负实轴交点落在 $(-1,0)$ 之内）。<br/>
      2. 展开分母：$D(j\omega) = (1-0.0065\omega^2) + j(0.16\omega - 0.00005\omega^3)$。<br/>
      3. 令虚部为 0（$\omega>0$）：$0.16 = 0.00005\omega_g^2 \implies \omega_g^2 = 3200 \implies \omega_g \approx 56.57\,\mathrm{rad/s}$。<br/>
      4. 代回实部：$D(j\omega_g) = 1 - 0.0065\times 3200 = \mathbf{-19.8}$，故负实轴交点为 $-\dfrac{K}{19.8}$。要使 $-\dfrac{K}{19.8} > -1$，得 <strong>$0 < K < 19.8$</strong>。`
    },
    {
      id: "q-ch5-08", chapter: "ch5", type: "作图/辨识/判稳", highFreq: true,
      source: "第18讲 p.42 开环不稳定反例", pptDeck: "ch5", pptPage: 42,
      stem: R`单位负反馈系统 $L(s)=\dfrac{K}{Ts-1}\ (K>0, T>0)$，用 Nyquist 稳定判据讨论闭环稳定性与 $K$ 的关系。`,
      answer: R`<strong>$K > 1$ 时闭环稳定</strong>；$0 < K < 1$ 不稳定（$Z=1$）；$K=1$ 临界稳定（判不稳定）。`,
      explanation: R`1. 开环极点 $s=+1/T > 0$，故 <strong>$P = 1$</strong>。<br/>
      2. $L(j\omega) = \dfrac{-K - jKT\omega}{1+T^2\omega^2}$，正频轨迹从 $(-K,0)$ 出发在第三象限走下半圆回原点。<br/>
      3. 当 $K>1$ 时，起点 $(-K,0)$ 落在 $(-\infty,-1)$ 区间并向下离开，记正半次穿越 $N_+ = +\frac{1}{2}$，故 $Z = P - 2N_+ = 1 - 2(\frac{1}{2}) = 0$，<strong>闭环稳定</strong>。当 $0 < K < 1$ 时曲线不碰 $(-\infty,-1)$，$N_+=0 \implies Z=1$ 不稳定。（用闭环方程 $Ts+K-1=0 \implies s=\frac{1-K}{T}<0 \iff K>1$ 验算一致）`
    },
    {
      id: "q-ch5-09", chapter: "ch5", type: "判断/辨析", highFreq: true,
      source: "第19讲 p.50–52 Bode 穿越判稳方向辨析", pptDeck: "ch5", pptPage: 50,
      stem: R`某闭环系统开环有 $P=2$ 个右半平面极点。观察其开环 Bode 图，在幅频 <strong>$L(\omega) > 0\,\mathrm{dB}$</strong> 的频段内，相频曲线随 $\omega$ 增大共<strong>从下往上</strong>穿过 $-180^\circ$ 线 1 次，在 $L(\omega) < 0\,\mathrm{dB}$ 频段内从上往下穿过 $-180^\circ$ 线 1 次。该闭环系统是否稳定？`,
      answer: R`<strong>闭环稳定（$Z = 0$）。</strong>`,
      explanation: R`1. $L(\omega)<0\,\mathrm{dB}$ 区间对应 Nyquist 单位圆内，<strong>穿越一律不计数</strong>。<br/>
      2. 只看 $L(\omega)>0\,\mathrm{dB}$ 区间：Bode 图上<strong>从下往上</strong>穿 $-180^\circ$ 为<strong>正穿越 $+1$</strong>（注意与 Nyquist 方向相反），故 $N_+ = +1$。<br/>
      3. 代入判据：$Z = P - 2N_+ = 2 - 2\times 1 = 0 \implies$ <strong>闭环稳定。</strong>`
    },
    {
      id: "q-ch5-10", chapter: "ch5", type: "计算大题", highFreq: true,
      source: "第五章 p.57–58 例 5-10（含课件勘误）", pptDeck: "ch5", pptPage: 58,
      stem: R`单位负反馈 $L(s)=\dfrac{a}{s(s+1)(s+5)}$，分别在（1）$a=10$；（2）$a=100$ 时，求相位交界频率 $\omega_g$、幅值裕度 $K_{g,\text{dB}}$ 及相位裕度 $\gamma$（写出精确值或折线近似值），并判闭环稳定性。`,
      answer: R`共用 $\omega_g=\sqrt{5}\approx 2.236\,\mathrm{rad/s}$。<br/>（1）$a=10$：精确 $K_g=+9.54\,\mathrm{dB},\; \gamma\approx +25.4^\circ$（折线 $+7.95\,\mathrm{dB},\; +19.5^\circ$），<strong>闭环稳定</strong>；<br/>（2）$a=100$：精确 $K_g=\mathbf{-10.46\,\mathrm{dB}},\; \gamma\approx -23.7^\circ$（折线 $\mathbf{-12.05\,\mathrm{dB}}$， 课件漏负号），<strong>闭环不稳定</strong>。`,
      explanation: R`<strong>详细推导过程：</strong><br/>
      1. 尾一化 $L(s)=\dfrac{a/5}{s(1+s)(1+0.2s)}$（$P=0,\; K=a/5$），相频 $\varphi(\omega)=-90^\circ-\arctan\omega-\arctan(0.2\omega)$。<br/>
      2. <strong>先算共用 $\omega_g$</strong>：令分母 $j\omega(j\omega+1)(j\omega+5) = -6\omega^2 + j\omega(5-\omega^2)$ 虚部为 0 $\implies \omega_g = \sqrt{5}\approx 2.236$，此刻 $|L(j\omega_g)| = \dfrac{a}{6\times 5} = \dfrac{a}{30}$。<br/>
      3. <strong>$a=10$（$K=2$）</strong>：精确 $K_g = 30/10 = 3 \implies +9.54\,\mathrm{dB}$；用折线几何法算 $\omega_c$：在 $\omega=1$ 处高度 $20\lg 2\approx 6.02\,\mathrm{dB}$，之后斜率 $-40\,\mathrm{dB/dec}$，令 $6.02 - 40\lg\omega_c = 0 \implies \omega_c\approx 1.414 \implies \gamma \approx 90^\circ - \arctan(1.414) - \arctan(0.283) \approx \mathbf{+19.5^\circ}$（精确解 $\omega_c\approx 1.227 \implies \gamma\approx +25.4^\circ$），均正故稳定。<br/>
      4. <strong>$a=100$（增益放大 10 倍，幅频整体上移 $+20\,\mathrm{dB}$）</strong>：幅值裕度直接减 20 dB $\implies 9.54 - 20 = \mathbf{-10.46\,\mathrm{dB}}$（折线 $7.95 - 20 = \mathbf{-12.05\,\mathrm{dB}}$，务必带负号）；$\omega_c > \omega_g \implies \gamma < 0^\circ$，闭环不稳定（劳斯表验 $s^3+6s^2+5s+a=0 \implies 0 < a < 30$ 吻合）。`
    },
    {
      id: "q-ch5-11", chapter: "ch5", type: "判断/辨析", highFreq: true,
      source: "第19讲 56:12 第六章校正预热考点", pptDeck: "ch5", pptPage: 62,
      stem: R`简述闭环控制系统“理想开环三频段（低、中、高频段）”对 Bode 图的要求及其物理意义。`,
      answer: R`<strong>低频高且陡（保稳态精度）、中频以 $-20\,\mathrm{dB/dec}$ 宽带穿 0 dB（保相位裕度与平稳动态）、高频迅速衰减（抗高频测量噪声）。</strong>`,
      explanation: R`这是戴老师在第 19 讲 56:12 提前点出的第六章期末校正大题验卷标准：设计完校正装置后，务必画出校正后的开环 Bode 折线，检查穿越 0 dB 处中频段斜率是不是 $-20\,\mathrm{dB/dec}$、左右是否留出足够宽度以保住 $30^\circ\sim 60^\circ$ 的相位裕度。`
    },
    {
      id: "q-ch5-12", chapter: "ch5", type: "计算大题", highFreq: true,
      source: "第20讲 p.63 中频段宽度与相位裕度课堂证明", pptDeck: "ch5", pptPage: 63,
      stem: R`最小相位单位负反馈系统低频斜率为 $-40\,\mathrm{dB/dec}$，在 $\omega_1 = 1/T_1$ 处折为 $-20\,\mathrm{dB/dec}$ 穿过 $0\,\mathrm{dB}$，开环传递函数为 $L(s) = \dfrac{K(1+T_1 s)}{s^2}$。<br/>（1）写出相频特性 $\varphi(\omega)$ 与相位裕度 $\gamma$ 关于 $\omega_c/\omega_1$ 的表达式；<br/>（2）当 $\omega_c = 2\omega_1$ 时求 $\gamma$；若希望相位裕度 $\gamma \ge 60^\circ$，求中频段转折比 $\omega_c/\omega_1$ 至少多大？并说明为什么工程上系统型别一般不超过 II 型。`,
      answer: R`（1）$\varphi(\omega) = -180^\circ + \arctan\dfrac{\omega}{\omega_1}$，$\gamma = \arctan\dfrac{\omega_c}{\omega_1}$；<br/>（2）$\omega_c = 2\omega_1$ 时 $\gamma = \arctan 2 \approx \mathbf{63.4^\circ}$；要 $\gamma \ge 60^\circ$ 须 $\dfrac{\omega_c}{\omega_1} \ge \tan 60^\circ = \sqrt{3} \approx \mathbf{1.732}$；III 型系统低频初始相角已达 $-270^\circ$，难以拉回 $-180^\circ$ 以上故极难稳定。`,
      explanation: R`<strong>详细推导过程（第 20 讲课堂补充推导）：</strong><br/>
      1. 令 $s = j\omega$：$L(j\omega) = \dfrac{K(1+j\omega/\omega_1)}{(j\omega)^2}$，分母 $(j\omega)^2$ 贡献恒定相角 $-180^\circ$，分子一阶微分贡献 $+\arctan(\omega/\omega_1)$，故 $\varphi(\omega) = -180^\circ + \arctan\dfrac{\omega}{\omega_1}$。<br/>
      2. 代入相位裕度定义：$\gamma = 180^\circ + \varphi(\omega_c) = \arctan\dfrac{\omega_c}{\omega_1}$。<br/>
      3. 当 $\omega_c = 2\omega_1$ 时，$\gamma = \arctan 2 \approx \mathbf{63.4^\circ}$（若 $\omega_c = \omega_1$ 则仅 $45^\circ$，可见 $\omega_1$ 离 $\omega_c$ 越远、中频段越宽，相位裕度越大）。<br/>
      4. 要 $\arctan(\omega_c/\omega_1) \ge 60^\circ \implies \omega_c/\omega_1 \ge \tan 60^\circ = \sqrt{3} \approx 1.732$。<br/>
      5. 若系统升到 III 型（$1/s^3$），初始相角即为 $-270^\circ$，即使引入一个一阶微分（最多 $+90^\circ$），总相角也永远不超过 $-180^\circ$，相位裕度无法大于 $0^\circ$，故工程上系统型别一般不超过 II 型。`
    },
    {
      id: "q-ch6-01", chapter: "ch6", type: "判断/辨析", highFreq: true,
      source: "第21讲 投影 p.19–28 四种校正形式与物理约束", pptDeck: "ch6", pptPage: 19,
      stem: R`关于控制系统的四种典型校正方式（串联、反馈、顺馈复合、前馈复合），下列说法<strong>错误</strong>的是哪一项？`,
      options: [
        R`串联校正应放在前向通道能量较低的纯信号端以避免功率损耗，且需注意前后级的负载效应。`,
        R`反馈校正虽然数学上形式优美，但工程中常受限于“密闭对象内部局部反馈点难以引出”和“$1/G_c$ 可能引入纯微分物理不可实现”。`,
        R`采用按扰动前馈补偿的复合校正时，一般由前馈通路保证稳态精度、串联校正通路改善动态性能，前提是外部扰动信号必须可测。`,
        R`采用串联滞后—超前校正时，应把超前部分放在低频段提高稳态精度、把滞后部分放在中频段提高相位裕度。`
      ],
      answer: R`<strong>选 D（顺序完全说反了）</strong>`,
      explanation: R`<strong>逐项拆解（第 21 讲全高频考点）：</strong><br/>
      · A、B、C 均为戴老师第 21 讲原话核心结论，完全正确。<br/>
      · D 错误原因：串联滞后—超前校正<strong>必须「先滞后、后超前」</strong>——用<strong>滞后部分作用在低频段</strong>提高稳态精度（同时不过多牺牲相角），用<strong>超前部分作用在中频段</strong>提供正相角以提高相位裕度和响应速度。`
    },
    {
      id: "q-ch6-02", chapter: "ch6", type: "计算大题", highFreq: true,
      source: "第21讲 投影 p.53–60 相位超前校正参数设计母题", pptDeck: "ch6", pptPage: 53,
      stem: R`拟设计一个串联相位超前校正网络 $G_c(s) = \alpha\dfrac{\tau s + 1}{\alpha\tau s + 1}\ (0<\alpha<1)$，要求其提供的最大相角超前量 $\varphi_m = 30^\circ$，且最大超前频率精准落在校正后新系统的剪切频率 $\omega_c' = 6\,\mathrm{rad/s}$ 处。<br/>（1）求参数 $\alpha$ 与时间常数 $\tau$，写出 $G_c(s)$ 及两处转折频率；<br/>（2）若用无源 RC 网络实现且要求不降低原系统稳态精度，应额外串联多大倍数的增益补偿放大器？并求补偿后网络在 $\omega_m$ 处的幅值抬升（dB）；<br/>（3）解释为什么把 $\omega_m$ 放在新剪切频率 $\omega_c'$ 处“最划算”？`,
      answer: R`（1）$\alpha = \dfrac{1}{3} \approx 0.333$（满足 $>0.07$），$\tau = \dfrac{\sqrt{3}}{6} \approx \mathbf{0.289\,\mathrm{s}}$，$G_c(s) = \dfrac{1}{3}\cdot\dfrac{0.289s+1}{0.0962s+1}$，拐点 $\omega_1 = \dfrac{1}{\tau} = 2\sqrt{3}\approx 3.46\,\mathrm{rad/s}$、$\omega_2 = \dfrac{1}{\alpha\tau} = 6\sqrt{3}\approx 10.39\,\mathrm{rad/s}$；<br/>（2）需串联增益补偿倍数 <strong>$K_c = 1/\alpha = 3$</strong>；补偿后在 $\omega_m$ 处幅值抬升 $+10\lg 3 \approx \mathbf{+4.77\,\mathrm{dB}}$；<br/>（3）把 $\omega_m$ 对准新 $\omega_c'$ 时，为达到相同相位裕度所需 $\varphi_m$ 最小，从而 <strong>$\alpha$ 可以取到最大</strong>，增益衰减最小且对高频噪声的放大最轻微。`,
      explanation: R`<strong>详细推导过程（注意避开投影 p.56 错印的 arcsin）：</strong><br/>
      1. <strong>由 $\varphi_m$ 反求 $\alpha$</strong>（不含 <code>arcsin</code>）：
      $$\alpha = \frac{1 - \sin 30^\circ}{1 + \sin 30^\circ} = \frac{1 - 0.5}{1 + 0.5} = \frac{1}{3} \approx 0.333$$
      检验 $\alpha = 0.333 > 0.07$，工程合理。<br/>
      2. <strong>由 $\omega_m = \omega_c' = 6\,\mathrm{rad/s}$ 反求 $\tau$</strong>：
      $$\omega_m = \frac{1}{\tau\sqrt{\alpha}} \implies \tau = \frac{1}{\omega_m\sqrt{\alpha}} = \frac{1}{6\times\sqrt{1/3}} = \frac{\sqrt{3}}{6} \approx 0.289\,\mathrm{s}$$
      $\alpha\tau = \dfrac{\sqrt{3}}{18} \approx 0.0962\,\mathrm{s}$。两处转折频率为 $1/\tau = 2\sqrt{3}\approx 3.46\,\mathrm{rad/s}$ 和 $1/(\alpha\tau) = 6\sqrt{3}\approx 10.39\,\mathrm{rad/s}$（验算几何中点 $\sqrt{2\sqrt{3}\times 6\sqrt{3}} = \sqrt{36} = 6 = \omega_m$，一致）。<br/>
      3. <strong>增益补偿与 $\omega_m$ 处幅值</strong>：无源网络低频增益为 $\alpha = 1/3$，为保稳态精度不变须另串 $K_c = 1/\alpha = \mathbf{3}$ 倍放大器，等效 $G_{c,\text{补}}(s)=\dfrac{\tau s+1}{\alpha\tau s+1}$。在 $\omega_m$ 处 $|G_{c,\text{补}}(j\omega_m)| = 1/\sqrt{\alpha} = \sqrt{3}$，故幅值抬升 $20\lg\sqrt{3} = 10\lg 3 \approx \mathbf{+4.77\,\mathrm{dB}}$。<br/>
      4. <strong>最划算原理（第 21 讲 87:20 原音重点）</strong>：把峰值超前角 $\varphi_m$ 精准放在最终剪切频率 $\omega_c'$ 上，每一度超前角都用在刀刃上，使所需 $\varphi_m$ 最小 $\implies \alpha$ 取最大 $\implies$ 额外增益补偿倍数 $1/\alpha$ 最小、高频噪声放大最轻。`
    },
    {
      id: "q-ch6-03", chapter: "ch6", type: "建模/框图大题", highFreq: true,
      source: "第21讲 投影 p.72–74 无源超前 RC 电路推导与优缺点", pptDeck: "ch6", pptPage: 74,
      stem: R`图 6-3 所示无源超前校正网络中，电阻 $R_1$ 与电容 $C_1$ 并联后，再与接地电阻 $R_2$ 串联分压（输入 $U_i$，输出取自 $R_2$ 两端 $U_o$）。<br/>（1）用复阻抗法推导其传递函数 $G_c(s)=U_o(s)/U_i(s)$，写出 $\alpha$ 与 $\tau$ 表达式；<br/>（2）若取 $R_1 = 90\,\mathrm{k\Omega},\; R_2 = 10\,\mathrm{k\Omega},\; C_1 = 2\,\mathrm{\mu F}$，求该网络能提供的最大超前角 $\varphi_m$ 与对应频率 $\omega_m$；<br/>（3）简述无源校正网络在工程中为何不能直接单独串联使用（写出两条主要缺点）。`,
      answer: R`（1）$G_c(s) = \alpha\dfrac{\tau s + 1}{\alpha\tau s + 1}$，其中 $\alpha = \dfrac{R_2}{R_1+R_2} < 1,\; \tau = R_1 C_1$；<br/>（2）$\alpha = \mathbf{0.1}$，$\tau = 0.18\,\mathrm{s}$，$\varphi_m = \arcsin\!\left(\dfrac{0.9}{1.1}\right) \approx \mathbf{54.9^\circ}$，$\omega_m = \dfrac{1}{0.18\sqrt{0.1}} \approx \mathbf{17.57\,\mathrm{rad/s}}$；<br/>（3）① 输入阻抗低、输出阻抗高，易产生<strong>负载效应</strong>（需加隔离放大器）；② 只有信号衰减（$\alpha<1$）无放大能力（需加 $1/\alpha$ 增益补偿放大器）。`,
      explanation: R`<strong>详细推导过程（第二章复阻抗 + 第六章超前网络联动）：</strong><br/>
      1. <strong>复阻抗分压</strong>：并联支路 $Z_1(s) = \dfrac{R_1 \cdot \frac{1}{C_1 s}}{R_1 + \frac{1}{C_1 s}} = \dfrac{R_1}{R_1 C_1 s + 1}$。于是：
      $$G_c(s) = \frac{R_2}{Z_1(s) + R_2} = \frac{R_2(R_1 C_1 s + 1)}{R_1 + R_2(R_1 C_1 s + 1)} = \frac{R_2}{R_1 + R_2}\cdot\frac{R_1 C_1 s + 1}{\dfrac{R_2}{R_1+R_2}R_1 C_1 s + 1} = \alpha\frac{\tau s + 1}{\alpha\tau s + 1}$$
      即得 $\alpha = \dfrac{R_2}{R_1+R_2} < 1$，$\tau = R_1 C_1$。<br/>
      2. <strong>代入数值（工程典型值 $\alpha = 0.1$）</strong>：
      $$\alpha = \frac{10}{90 + 10} = 0.1,\qquad \tau = (90\times 10^3)\times(2\times 10^{-6}) = 0.18\,\mathrm{s}$$
      $$\varphi_m = \arcsin\!\left(\frac{1-0.1}{1+0.1}\right) = \arcsin(0.8182) \approx \mathbf{54.9^\circ},\qquad \omega_m = \frac{1}{0.18\times\sqrt{0.1}} \approx \mathbf{17.57\,\mathrm{rad/s}}$$
      3. <strong>工程主要缺点（投影 p.72 原话）</strong>：无源 RC 网络虽然特性稳定，但<strong>输出阻抗高、输入阻抗低</strong>会引发负载效应需隔离放大器，且<strong>只能衰减不能放大</strong>需额外补偿 $1/\alpha = 10$ 倍增益。`
    }
  ];
})();
