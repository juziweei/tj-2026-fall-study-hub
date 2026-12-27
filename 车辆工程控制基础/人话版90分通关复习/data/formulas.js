(function () {
  const R = String.raw;
  window.CTRL_DATA.formulas = [
    // ===== 拉氏变换表 =====
    {
      chapter: "laplace", must: true, isTable: true,
      name: "常用拉普拉斯变换对总表（正/反变换）",
      math: R`<table class="nice-table">
        <thead><tr><th>信号或反变换形状</th><th>时域 $f(t)\ (t\ge 0)$</th><th>复频域 $F(s)$</th></tr></thead>
        <tbody>
          <tr><td><strong>单位冲激（脉冲）</strong></td><td>$\delta(t)$</td><td>$1$</td></tr>
          <tr><td><strong>单位阶跃</strong></td><td>$u(t)$</td><td>$\dfrac{1}{s}$</td></tr>
          <tr><td><strong>单位斜坡</strong></td><td>$t\,u(t)$</td><td>$\dfrac{1}{s^2}$</td></tr>
          <tr><td><strong>单位抛物线</strong></td><td>$\dfrac{1}{2}t^2\,u(t)$</td><td>$\dfrac{1}{s^3}$</td></tr>
          <tr><td><strong>指数函数</strong></td><td>$e^{pt}u(t)$</td><td>$\dfrac{1}{s-p}$</td></tr>
          <tr><td>正弦</td><td>$\sin(\omega t)u(t)$</td><td>$\dfrac{\omega}{s^2+\omega^2}$</td></tr>
          <tr><td>余弦</td><td>$\cos(\omega t)u(t)$</td><td>$\dfrac{s}{s^2+\omega^2}$</td></tr>
          <tr><td>衰减正弦</td><td>$e^{-at}\sin(\omega t)u(t)$</td><td>$\dfrac{\omega}{(s+a)^2+\omega^2}$</td></tr>
          <tr><td>衰减余弦</td><td>$e^{-at}\cos(\omega t)u(t)$</td><td>$\dfrac{s+a}{(s+a)^2+\omega^2}$</td></tr>
          <tr><td>二重极点</td><td>$t\,e^{pt}u(t)$</td><td>$\dfrac{1}{(s-p)^2}$</td></tr>
          <tr><td>$m$ 重极点</td><td>$\dfrac{t^{m-1}}{(m-1)!}e^{pt}u(t)$</td><td>$\dfrac{1}{(s-p)^m}\ (m=1,2,\ldots)$</td></tr>
          <tr><td>延迟冲激 / 延迟阶跃</td><td>$\delta(t-\tau)$ / $u(t-\tau)$</td><td>$e^{-\tau s}$ / $\dfrac{e^{-\tau s}}{s}\ (\tau\ge 0)$</td></tr>
        </tbody>
      </table>`,
      symbols: R`单边拉普拉斯变换 $f(t)\leftrightarrow F(s)$，因果信号 $t\ge 0$；$a\gt 0$ 时 $\frac{1}{s+a}\leftrightarrow e^{-at}u(t)$，先读极点 $-a$ 再写指数。`,
      condition: R`试卷提供附表，但加粗的 5 个基础变换（冲激、阶跃、斜坡、$\frac{1}{2}t^2$、指数）课堂要求脱口而出。`,
      trap: R`看到 $3t^2$ 必须拆成 $6\times\frac{1}{2}t^2\leftrightarrow \frac{6}{s^3}$，切忌漏掉阶乘因子 $2!$。`,
      usage: R`第二章拉氏反变换与第三章稳态误差混合输入拆分。`
    },
    {
      chapter: "laplace", must: true, isTable: true,
      name: "拉氏变换基本运算定理（微积分、频移、时移、卷积）",
      math: R`<table class="nice-table">
        <thead><tr><th>运算</th><th>时域</th><th>复频域</th><th>条件与细节</th></tr></thead>
        <tbody>
          <tr><td>线性</td><td>$af(t)+bg(t)$</td><td>$aF(s)+bG(s)$</td><td>各项分别变换</td></tr>
          <tr><td><strong>复频移</strong></td><td>$e^{-at}f(t)$</td><td>$F(s+a)$</td><td>每个 $s$（含分子）均换为 $s+a$</td></tr>
          <tr><td><strong>时间延迟</strong></td><td>$f(t-\tau)u(t-\tau)$</td><td>$e^{-\tau s}F(s)$</td><td>$\tau\ge 0$；函数内每个 $t$ 须先写成 $t-\tau$</td></tr>
          <tr><td>一阶导数</td><td>$\dot f(t)$</td><td>$sF(s)-f(0^+)$</td><td>对 $t\gt 0$ 普通导数；计入 $t=0$ 冲激则用 $0^-$</td></tr>
          <tr><td>二阶导数</td><td>$\ddot f(t)$</td><td>$s^2F(s)-sf(0^+)-\dot f(0^+)$</td><td>零初始条件时初值项全消</td></tr>
          <tr><td>积分</td><td>$\int_0^t f(\lambda)\,d\lambda$</td><td>$\dfrac{F(s)}{s}$</td><td>若积分初值为 $z_0$，另加 $\frac{z_0}{s}$</td></tr>
          <tr><td>时域乘 $t$</td><td>$t f(t)$</td><td>$-\dfrac{dF(s)}{ds}$</td><td>对 $s$ 求导，带负号</td></tr>
          <tr><td>时间尺度</td><td>$f(at)$</td><td>$\dfrac{1}{a}F(s/a)$</td><td>$a\gt 0$，勿漏系数 $1/a$</td></tr>
          <tr><td>卷积</td><td>$(f*g)(t)$</td><td>$F(s)G(s)$</td><td>因果信号零初态响应 $C(s)=\Phi(s)R(s)$</td></tr>
        </tbody>
      </table>`,
      symbols: R`$F(s)=\mathcal{L}\{f(t)\}$，$G(s)=\mathcal{L}\{g(t)\}$；$u(t)$ 广义导数为 $\delta(t)$，对应 $0^-$ 约定 $s(1/s)-u(0^-)=1$。`,
      condition: R`求传递函数默认零初始条件；解非零初值微分方程须同时注意方程右端输入导数的初值项 $-x(0^+)$。`,
      trap: R`截断正弦 $u(t-t_0)\sin(\omega t)$ 不能直接乘 $e^{-t_0 s}$，必须先令 $\tau=t-t_0$ 用和角公式展开成 $\sin(\omega\tau+\omega t_0)$ 再套延迟定理。`,
      usage: R`解带初值微分方程、带延迟信号变换与系统响应推导。`
    },
    {
      chapter: "laplace", must: true,
      name: "二次分母配方反变换（共轭复极点母公式）",
      math: R`$$\frac{M(s+a)+N}{(s+a)^2+\omega^2} \;\longleftrightarrow\; e^{-at}\!\left[M\cos(\omega t)+\frac{N}{\omega}\sin(\omega t)\right]\qquad (t\ge 0)$$`,
      symbols: R`先将二次分母配成 $(s+a)^2+\omega^2$，再将一次分子改写成 $M(s+a)+N$，前项直接查衰减余弦，后项系数除以 $\omega$ 查衰减正弦。`,
      condition: R`无须在复数域求共轭复留数，实数配方即可一步出实形式。`,
      trap: R`核对 p.23 经典例题：$\frac{s+1}{s(s^2+s+1)}=\frac{1}{s}-\frac{s}{(s+1/2)^2+(\sqrt{3}/2)^2}=\frac{1}{s}-\frac{(s+1/2)-1/2}{(s+1/2)^2+(\sqrt{3}/2)^2}\leftrightarrow 1-e^{-t/2}\cos\frac{\sqrt{3}t}{2}+\frac{1}{\sqrt{3}}e^{-t/2}\sin\frac{\sqrt{3}t}{2}$，正弦项勿漏除以 $\omega=\frac{\sqrt{3}}{2}$。`,
      usage: R`第二章 p.23 与第三章 p.51 欠阻尼二阶系统拉氏反变换。`
    },
    {
      chapter: "laplace", must: true, isTable: true,
      name: "响应输入与初/终值定理使用条件速查",
      math: R`<table class="nice-table">
        <thead><tr><th>目标</th><th>象函数 / 公式</th><th>严格适用前提</th></tr></thead>
        <tbody>
          <tr><td>单位脉冲 / 阶跃 / 斜坡响应</td><td>$C(s)=\Phi(s)$ / $\dfrac{\Phi(s)}{s}$ / $\dfrac{\Phi(s)}{s^2}$</td><td>零初始状态</td></tr>
          <tr><td>初值 $c(0^+)$</td><td>$\lim_{s\to\infty} sC(s)$</td><td>$C(s)$ 为严格真分式（$t=0$ 无冲激项）</td></tr>
          <tr><td>终值 $c(\infty)$</td><td>$\lim_{s\to 0} sC(s)$</td><td><strong>约分后 $sC(s)$ 全部极点实部严格 $\lt 0$</strong></td></tr>
          <tr><td>正弦稳态响应</td><td>$A|G(j\omega_0)|\sin(\omega_0 t+\phi+\angle G(j\omega_0))$</td><td>系统稳定；<strong>严禁套用终值定理</strong>（含虚轴极点 $\pm j\omega_0$）</td></tr>
        </tbody>
      </table>`,
      symbols: R`$\Phi(s)=C(s)/R(s)$ 为闭环传递函数。`,
      condition: R`每次使用终值定理算稳态误差前，第 0 步必须先用劳斯判据确认闭环稳定。`,
      trap: R`遇到 $Y(s)=\frac{3}{s(s-2)}$ 存在右半平面极点 $s=+2$，套终值定理算出的 $-\frac{3}{2}$ 完全错误（真实发散至 $+\infty$）。`,
      usage: R`第二章初终值验算、第三章稳态误差、第五章正弦稳态。`
    },

    // ===== 第二章 =====
    {
      chapter: "ch2", must: true,
      name: "多级齿轮折算与直流电机四条基本方程",
      math: R`$$J_{\text{eq}} = \sum_i J_i\!\left(\frac{\theta_i}{\theta_1}\right)^2,\quad f_{\text{eq}} = \sum_i f_i\!\left(\frac{\theta_i}{\theta_1}\right)^2,\quad T_{L,\text{eq}} = \frac{\theta_{\text{out}}}{\theta_1}T_L$$`,
      symbols: R`电枢回路 $E_a=(R_a+L_a s)I_a+K_e s\Theta_0$；转矩 $K_T I_a = (J s^2+f s)\Theta_0$（其中 $J=J_m+J_{\text{eq}}$）。`,
      condition: R`理想刚性轴、无齿隙；忽略电感时才令 $L_a=0$。`,
      trap: R`<strong>惯量与阻尼按传动比平方折算，外负载转矩按一次比折算。</strong>绝不可漏加电机自身 $J_m, f_m$ 和反电动势 $K_e\dot\theta_0$。`,
      usage: R`电子节气门与机电耦合建模必考大题。`
    },
    {
      chapter: "ch2", must: true,
      name: "复阻抗快速求解 RLC 与反相运算放大器",
      math: R`$$Z_R = R,\quad Z_L = Ls,\quad Z_C = \frac{1}{Cs};\qquad \text{反相运放：}\frac{U_o(s)}{U_i(s)} = -\frac{Z_f(s)}{Z_1(s)}$$`,
      symbols: R`$Z_1(s)$ 输入到反相端阻抗，$Z_f(s)$ 输出回反相端反馈阻抗（同相端接地）。`,
      condition: R`零初始条件；理想运放满足<strong>虚短（$u_+=u_-$）与虚断（$i_+=i_-=0$）</strong>。`,
      trap: R`单级反相运放<strong>自带负号</strong>。算完无源/有源电路一定令 $s=0$（电容开路、电感短路）做 5 秒直流极限验算。`,
      usage: R`无源多节点电路、有源 PI/PD/积分电路求传递函数。`
    },
    {
      chapter: "ch2", must: true,
      name: "重点 5 类基础信号拉氏变换与微分/时移/频移性质",
      math: R`$$\delta\leftrightarrow 1,\quad 1(t)\leftrightarrow\frac{1}{s},\quad t\leftrightarrow\frac{1}{s^2},\quad \mathbf{\frac{1}{2}t^2}\leftrightarrow\frac{1}{s^3},\quad Ae^{at}\leftrightarrow\frac{A}{s-a}$$`,
      symbols: R`$\mathcal{L}\{\dot f\}=sF-f(0)$；$\mathcal{L}\{\ddot f\}=s^2F-sf(0)-\dot f(0)$；$f(t-T)u(t-T)\leftrightarrow e^{-Ts}F(s)$；$e^{-at}f(t)\leftrightarrow F(s+a)$。`,
      condition: R`试卷提供总表，但这 5 个必须熟练记住；时移要求<strong>函数内部每个 $t$ 都减了 $T$</strong>。`,
      trap: R`看到 $3t^2$ 必写成 $6\times\frac{1}{2}t^2 \leftrightarrow \frac{6}{s^3}$；$u(t-t_0)\sin\omega t$ 必须先和角展开再套延迟定理。`,
      usage: R`解带初值微分方程、算稳态误差混合输入。`
    },
    {
      chapter: "ch2", must: true,
      name: "初值定理与终值定理（高危失效关键要求）",
      math: R`$$f(0^+) = \lim_{s\to\infty} sF(s),\qquad f(\infty) = \lim_{s\to 0} sF(s)$$`,
      symbols: R`$F(s)$ 为单边拉氏变换象函数。`,
      condition: R`<strong>终值定理成立基本原则：约分后 $sF(s)$ 的所有极点必须严格在 $s$ 左半平面（实部 $<0$）。</strong>`,
      trap: R`① 闭环不稳定（右半平面极点）时硬套终值定理结果全假；② <strong>正弦稳态响应存在虚轴极点 $\pm j\omega$，绝不可用终值定理。</strong>`,
      usage: R`求稳态误差（先判稳）、验算微分方程初值。`
    },
    {
      chapter: "ch2", must: true,
      name: "负/正反馈闭环传函与给定/扰动四公式",
      math: R`$$\Phi_- = \frac{G}{1+GH},\quad \Phi_+ = \frac{G}{1-GH};\qquad E_R = \frac{R}{1+L},\quad E_N = -\frac{G_2 H}{1+L}N$$`,
      symbols: R`$L=G_1 G_2 H$ 为开环（环路）传递函数；$N$ 以正号加在 $G_1, G_2$ 之间。`,
      condition: R`线性系统叠加原理；主比较点 $E=R-HC$。`,
      trap: R`令 $R=0$ 算扰动通道时，<strong>主比较点的负号必须留作 $-1$ 不可擦掉</strong>。扰动改加输出端时 $E_N = -\frac{H}{1+L}N$。`,
      usage: R`框图化简、多输入传递函数与扰动稳态误差。`
    },
    {
      chapter: "ch2", must: false,
      name: "非线性元件平衡点泰勒线性化",
      math: R`$$\Delta y \approx f'(x_0)\Delta x,\qquad \Delta y \approx \left.\frac{\partial f}{\partial x_1}\right|_0\Delta x_1 + \left.\frac{\partial f}{\partial x_2}\right|_0\Delta x_2$$`,
      symbols: R`$x_0$ 为平衡工作点，$\Delta x = x - x_0$ 为小偏差增量。`,
      condition: R`工作点附近小范围波动，且函数在该点光滑可导（无死区/间隙断点）。`,
      trap: R`结果方程联系的是<strong>增量</strong> $\Delta x, \Delta y$，而非绝对量。`,
      usage: R`阀门流量、单摆等非线性环节线性化。`
    },
    // ===== 第三章 =====
    {
      chapter: "ch3", must: true,
      name: "一阶系统时间响应与三大指标",
      math: R`$$\Phi(s) = \frac{K}{Ts+1},\quad c(t) = K(1-e^{-t/T});\qquad t_r \approx 2.2T,\quad t_s \approx 3T\,(5\%)\text{ 或 }4T\,(2\%)$$`,
      symbols: R`$T>0$ 为时间常数，$K$ 为静态放大倍数。`,
      condition: R`单位阶跃输入、零初态、无额外零点。`,
      trap: R`$t=T$ 时升至终值的 $63.2\%$；有静态增益 $K\neq 1$ 时终值是 $K$ 而不是 1。`,
      usage: R`一阶系统参数辨识与响应速度判断。`
    },
    {
      chapter: "ch3", must: true,
      name: "标准欠阻尼二阶系统四大动态指标",
      math: R`$$\Phi(s) = K\frac{\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2},\quad \omega_d = \omega_n\sqrt{1-\zeta^2}$$
      $$t_r = \frac{\pi-\arccos\zeta}{\omega_d},\quad t_p = \frac{\pi}{\omega_d},\quad M_p = e^{-\frac{\pi\zeta}{\sqrt{1-\zeta^2}}},\quad t_s \approx \frac{3}{\zeta\omega_n}\,(5\%)\text{ 或 }\frac{4}{\zeta\omega_n}\,(2\%)$$`,
      symbols: R`$\zeta$ 阻尼比（管振荡），$\omega_n$ 无阻尼固有角频率（管快慢）；最佳阻尼比 $\zeta=0.707$。`,
      condition: R`标准二阶、$0<\zeta<1$ 欠阻尼、<strong>无额外闭环零点</strong>；先将分母 $s^2$ 系数化为 1。`,
      trap: R`<strong>算 $\arccos\zeta$ 计算器必用弧度（Rad）模式。</strong>反求参数用 $\omega_d=\pi/t_p$、$\alpha=\zeta\omega_n=(-\ln M_p)/t_p$ 免开根号最快。`,
      usage: R`正算四指标、反求控制器参数（第 11、14 讲大题）。`
    },
    {
      chapter: "ch3", must: true,
      name: "高阶系统主导极点降阶保直流增益法则",
      math: R`$$\frac{K_0}{(s+p)(s^2+2\zeta\omega_n s+\omega_n^2)} = \frac{K_0/p}{(1+s/p)(s^2+2\zeta\omega_n s+\omega_n^2)} \approx \frac{K_0/p}{s^2+2\zeta\omega_n s+\omega_n^2}$$`,
      symbols: R`远极点实部绝对值 $|p| \ge 5\,|\sigma_{\text{主导}}|$，且主导极点附近无闭环零点。`,
      condition: R`必须先化尾一 $(1+s/p)$，保证降阶前后 $\Phi(0)$ 严格不变。`,
      trap: R`<strong>严禁直接划掉 $(s+p)$。</strong>否则稳态终值直接错 $p$ 倍。`,
      usage: R`三阶/高阶系统近似二阶求指标（第 11 讲 p.42）。`
    },
    {
      chapter: "ch3", must: true,
      name: "劳斯（Routh）判据递推、三阶快速求解与相对稳定度",
      math: R`$$b_j = \frac{L_1 U_{j+1} - U_1 L_{j+1}}{L_1};\qquad \text{三阶稳定充要：}a_0,a_1,a_2,a_3>0 \;\text{且}\; a_1 a_2 > a_0 a_3$$`,
      symbols: R`$U$ 为隔一行的上行，$L$ 为紧挨上一行；首列变号次数 $=$ 右半平面根数。`,
      condition: R`闭环特征方程首项系数调正；测 $\operatorname{Re}(s)<-a$ 令 $s=z-a$ 后列新表。`,
      trap: R`① <strong>临界稳定（虚轴根）一律算不稳定</strong>，参数范围写开区间不带等号。② 首列为 0 用 $\varepsilon\to 0^+$；③ 全零行取上一行写 $A(s)$ 求导续表，并解 $A(s)=0$ 查对称/虚轴根。`,
      usage: R`判闭环稳定、求 $K$ 稳定范围、求临界振荡频率。`
    },
    {
      chapter: "ch3", must: true,
      name: "静态误差系数与 0 / I / II 型稳态偏差",
      math: R`$$K_p = \lim_{s\to 0} L(s),\quad K_v = \lim_{s\to 0} sL(s),\quad K_a = \lim_{s\to 0} s^2 L(s)$$
      $$e_{ssR} = \frac{A}{1+K_p} + \frac{B}{K_v} + \frac{C}{K_a}\quad \Big(r(t) = A + Bt + C\cdot\frac{1}{2}t^2\Big)$$`,
      symbols: R`$L(s)=G(s)H(s)$ 为开环传递函数；型别 $\nu$ 为分母独立 $s$ 的重数。`,
      condition: R`<strong>第 0 步必须先用劳斯判据确认闭环稳定。</strong>仅用于参考输入 $R(s)$，不可套外部扰动。`,
      trap: R`① 删掉 PI 零点变纯积分可能失稳，此时公式全废。② $3t^2$ 的 $C=6$ 不是 3。③ 非单位反馈实际输出误差 $E_{\text{out}}=E/H$。`,
      usage: R`混合输入稳态误差计算（第 13、14 讲大题）。`
    },
    {
      chapter: "ch3", must: true,
      name: "外部扰动稳态误差与前馈全补偿条件",
      math: R`$$e_{ssN} = \lim_{s\to 0} s\cdot\frac{-G_2(s)H(s)}{1+G_1(s)G_2(s)H(s)}N(s);\qquad \text{全抗扰：令 }\frac{C(s)}{N(s)}\text{ 分子}\equiv 0$$`,
      symbols: R`$G_1$ 位于扰动点之前，$G_2$ 位于扰动点之后。`,
      condition: R`闭环稳定；前馈补偿不改变闭环特征方程 $1+GH=0$。`,
      trap: R`抗扰必须增大<strong>扰动点之前 $G_1$ 的增益或加积分</strong>；前馈补偿不必死背 $1/G_1$，一律由节点方程列 $C/N$ 令分子为 0。`,
      usage: R`扰动稳态误差与复合控制综合设计（第 14 讲大题）。`
    },
    // ===== 第五章 =====
    {
      chapter: "ch5", must: true,
      name: "正弦输入稳态响应公式与复频响四种读数",
      math: R`$$G(j\omega) = \left.G(s)\right|_{s=j\omega} = A(\omega)e^{j\varphi(\omega)} = U(\omega) + jV(\omega)$$
      $$r(t)=A\sin(\omega_0 t+\phi_0) \implies c_{ss}(t)=A|G(j\omega_0)|\sin\big(\omega_0 t+\phi_0+\angle G(j\omega_0)\big)$$`,
      symbols: R`$A(\omega)=|G(j\omega)|$ 幅值比，$\varphi(\omega)=\angle G(j\omega)$ 相位差（$>0$ 超前、$<0$ 滞后）。`,
      condition: R`<strong>仅限稳定线性定常系统。</strong>只给暂态衰减后的稳态正弦分量。`,
      trap: R`<strong>绝对禁止用终值定理算正弦稳态输出。</strong>也别浪费时间做拉氏反变换。算相角优先“分子各因子角和 − 分母各因子角和”防象限错。`,
      usage: R`第五章 p.7 例 1 正弦稳态计算题。`
    },
    {
      chapter: "ch5", must: true,
      name: "二阶振荡环节频域谐振频率 ωr 与谐振峰值 Mr",
      math: R`$$\omega_r = \omega_n\sqrt{1 - 2\zeta^2},\qquad M_r = \frac{1}{2\zeta\sqrt{1-\zeta^2}}\qquad \Big(0 < \zeta < \frac{\sqrt{2}}{2}\approx 0.707\Big)$$`,
      symbols: R`$\omega_n$ 处相角精确 $-90^\circ$、幅值 $\frac{1}{2\zeta}$；谐振峰出现在 $\omega_r < \omega_n$ 处。`,
      condition: R`<strong>只有 $0<\zeta<0.707$ 才有正频率谐振峰。</strong>（时域振荡条件是 $\zeta<1$，两者不同）`,
      trap: R`Bode 系统辨识反求阻尼比常用：$\zeta = \sqrt{\frac{1-(\omega_r/\omega_n)^2}{2}}$ 或 $\omega_n$ 处实测凸起 $\Delta L = 20\lg\frac{1}{2\zeta}$。`,
      usage: R`二阶 Nyquist 曲线判读与 Bode 实验辨识求 $\zeta$。`
    },
    {
      chapter: "ch5", must: true,
      name: "开环 Nyquist 图首尾相角、I 型渐近线与实轴交点秒求",
      math: R`$$\varphi(0^+) = -90^\circ\nu,\qquad \varphi(+\infty) = -90^\circ(n-m);\qquad \text{I 型实部极限 }U(0^+)=K\Big(\sum\tau_j - \sum T_i\Big)$$`,
      symbols: R`$\nu$ 型别，$n$ 分母总阶次，$m$ 分子总阶次，$K>0$ 为尾一标准型开环增益。`,
      condition: R`最小相位系统（所有非原点零极点均在左半平面，无纯延迟）。`,
      trap: R`求与负实轴交点：当分子为常数 $K$ 时，<strong>直接令分母 $D(j\omega)$ 的虚部 $= 0$ 解 $\omega_g$</strong>，代回分母实部即得交点 $\frac{K}{\operatorname{Re}D(j\omega_g)}$，省去通分。`,
      usage: R`戴老师两度点名「必考」的 Nyquist 手绘与交轴计算。`
    },
    {
      chapter: "ch5", must: true,
      name: "开环 Bode 幅频渐近线锚点、斜率与纯延迟相位",
      math: R`$$L_{\text{low}}(\omega) = 20\lg K - 20\nu\lg\omega \implies \text{必过点 }(1,\; 20\lg K\,\text{dB})$$
      $$\Delta L = k\cdot\lg\!\left(\frac{\omega_2}{\omega_1}\right),\qquad \text{纯延迟 }e^{-\tau s}:\; L=0\,\text{dB},\; \varphi = -\omega\tau\,\mathrm{rad} = -57.3^\circ\omega\tau$$`,
      symbols: R`每过分母一阶拐点 $1/T$ 斜率 $-20\,\text{dB/dec}$，分子一阶 $+20$，分母二阶 $-40$。`,
      condition: R`<strong>必须先化尾一标准型。</strong>最左段延长线对 I 型交 0 dB 于 $\omega=K$，对 II 型交于 $\omega=\sqrt{K}$。`,
      trap: R`① 考试画幅频图画折线即可；② 辨识纯延迟 $\tau = \frac{|\Delta\varphi|\cdot\pi}{180^\circ\cdot\omega}$ <strong>不要漏转弧度。</strong>`,
      usage: R`Bode 图正向作图 & 实验曲线反求传递函数大题。`
    },
    {
      chapter: "ch5", must: true,
      name: "Nyquist / Bode 几何稳定判据（正频半图穿越法）",
      math: R`$$Z = P - 2N_+ = P - 2(N_{\text{正}} - N_{\text{负}});\qquad \text{闭环稳定} \iff Z = 0 \iff N_+ = \frac{P}{2}$$`,
      symbols: R`$P$ ＝ 开环右半平面极点数（<strong>不含原点积分极点。</strong>）；$Z$ ＝ 闭环右半平面极点数。`,
      condition: R`只数 <strong>Nyquist $(- \infty, -1)$ 区间</strong>（对应 <strong>Bode 幅频 $L(\omega) > 0\,\text{dB}$ 区间</strong>）的穿越。`,
      trap: R`① <strong>两图正穿越方向相反</strong>：Nyquist 从上往下是 $+1$；Bode 从下往上穿 $-180^\circ$ 是 $+1$。② 含积分判稳<strong>必须在卷面内画顺时针无穷远虚线大圆弧（转 $\nu\times 90^\circ$），不画不算分。</strong>`,
      usage: R`第五章核心大题：Nyquist / Bode 判稳与求稳定 $K$ 范围。`
    },
    {
      chapter: "ch5", must: true,
      name: "Nyquist 穿轴频率 5 秒速算表 & 反三角互余定理",
      math: R`$$\text{2 括号：}\omega=\frac{1}{\sqrt{T_1T_2}}\text{ 或 }\sqrt{p_1p_2};\qquad \text{3 括号（尾一）：}\omega_1=\frac{1}{\sqrt{\sum T_iT_j}},\;\omega_2=\sqrt{\frac{T_1+T_2+T_3}{T_1T_2T_3}}$$
      $$\text{反三角互余（}a,b,x>0\text{）：}\quad \arctan a + \arctan b = 90^\circ \iff a\cdot b = 1,\qquad 90^\circ - \arctan x = \arctan\!\left(\frac{1}{x}\right)$$`,
      symbols: R`仅当分子为纯常数 $K$ 时，无视最前 $s^\nu$，只看分母惯性括号奇偶次分家正负交替 $=0$（先穿较小 $\omega_1$，后穿较大 $\omega_2$）；互余定理来自直角三角形 $\tan\alpha\cdot\tan\beta=\frac{x}{y}\cdot\frac{y}{x}=1$。`,
      condition: R`穿轴速算表要求分子不含 $s$（若含零点 $1+j\omega\tau$ 须算「分子×分母共轭」或令总相角等于目标半轴角）；互余定理要求 $a,b,x>0$（正锐角）。`,
      trap: R`① 量纲防记反：$T$ 单位为 $\text{s}$（分母多 2 次），$p$ 单位为 $\text{s}^{-1}$（分子多 2 次）；② 例 5-10 算 $\omega_g$：$\arctan\omega_g+\arctan(0.2\omega_g)=90^\circ \implies 0.2\omega_g^2=1 \implies \omega_g=\sqrt{5}$ 5 秒秒杀。`,
      usage: R`Nyquist 手绘求交轴点、5.6 算相位交界频率 $\omega_g$、p.63 化简相位裕度 $\gamma$。`
    },
    {
      chapter: "ch5", must: true,
      name: "双稳定裕度：相位裕度 γ 与幅值裕度 Kg",
      math: R`$$|L(j\omega_c)| = 1 \text{ (0 dB)} \implies \gamma = 180^\circ + \varphi(\omega_c)$$
      $$\varphi(\omega_g) = -180^\circ \implies K_g = \frac{1}{|L(j\omega_g)|},\quad K_{g,\text{dB}} = -20\lg|L(j\omega_g)| = -L(\omega_g)$$`,
      symbols: R`$\omega_c$ 剪切（增益交界）频率；$\omega_g$ 相位交界频率；口诀“交叉查——幅找相、相找幅”。`,
      condition: R`常规开环稳定 $P=0$ 单次交越系统：稳定要求 $\omega_c<\omega_g$、$\gamma > 0^\circ$ 且 $K_{g,\text{dB}} > 0\,\text{dB}$（工程推荐 $30^\circ\sim 60^\circ$、$>6\,\text{dB}$）；$P>0$ 时闭环稳定裕度可为负。`,
      trap: R`① <strong>课件 p.58 双勘误：</strong>右侧漏负号（失稳必为 <strong>$-12.05\,\text{dB}$</strong>），左侧紫线拐点画歪（应严格上下对齐 $\omega=1,5$）；② 老师允许用折线直线方程算 $\omega_c$；③ 增益放大 $k$ 倍时 $\omega_g$ 不变，$K_{g,\text{dB}}$ 直接减 $20\lg k\,\text{dB}$。`,
      usage: R`第五章 p.57–58 例 5-10 及第六章校正指标检验。`
    },
    {
      chapter: "ch5", must: true,
      name: "闭环频响 -3 dB 带宽 ωb 与三兄弟 (ωc / ωg / ωb) 区分",
      math: R`$$M(\omega_b) = |\Phi(j\omega_b)| = \frac{M(0)}{\sqrt{2}} \approx 0.707\,M(0)\;\;(-3\,\text{dB}),\qquad M_r = \frac{M_{\max}}{M(0)}$$`,
      symbols: R`<strong>$\omega_c$</strong>（开环撞圆/穿 0 dB）；<strong>$\omega_g$</strong>（开环撞负实轴/穿 $-180^\circ$）；<strong>$\omega_b$</strong>（闭环 $-3\,\text{dB}$ 截止频率，带宽 $[0,\omega_b]$）。`,
      condition: R`单位负反馈 $\Phi(j\omega)=\dfrac{G(j\omega)}{1+G(j\omega)}$：低频 $|G|\gg 1\Rightarrow \Phi\approx 1$；高频 $|G|\ll 1\Rightarrow \Phi\approx G$。`,
      trap: R`① <strong>判稳看 $\omega_c < \omega_g$（别跟 $\omega_b$ 搞混！）</strong>；$\omega_b$ 与 $\omega_c$ 是同增同减的正比兄弟；② $M_r$ 与超调量 $\sigma\%$ 仅正相关（<strong>不是 $M_r-M_0=$ 超调量</strong>）；③ 带宽越宽响应越快，但开始衰减位置靠右、高频噪声更易漏进输出。`,
      usage: R`第五章 5.3 闭环性能指标、三频段概念判断与简答题。`
    },
    {
      chapter: "ch6", must: true,
      name: "理想开环三频段准则与期望频率特性法（综合法）",
      math: R`$$L_c(\omega) = L_e(\omega) - L_0(\omega);\qquad \text{中频 }-20\,\mathrm{dB/dec}\text{ 宽带}\approx 10\times\text{（1 decade）}$$
      $$\text{典型中频裕度：}\quad \gamma_{\text{左}}=\arctan\!\left(\frac{\omega_c}{\omega_1}\right),\qquad \gamma_{\text{右}}=\arctan\!\left(\frac{\omega_2}{\omega_c}\right)$$`,
      symbols: R`$L_e(\omega)$ 为期望开环对数幅频特性，$L_0(\omega)$ 为原系统特性；$\omega_1 < \omega_c < \omega_2$ 为中频段左右转折频率。`,
      condition: R`最小相位系统频域整形：低频高且陡（型别 $\le\text{II}$ 型，斜率绝对值 $\le 40\,\mathrm{dB/dec}$），中频 $-20\,\mathrm{dB/dec}$ 穿 $0\,\mathrm{dB}$，高频速降抗噪。`,
      trap: R`① III 型系统起步 $-270^\circ$ 极难稳定；② 构造 $L_e(\omega)$ 时高频拐点尽量<strong>借用原系统高频惯性拐点</strong>以防校正装置阶次过高；③ <strong>考试常不直接给 $K$，而是给稳态误差要求，必须先反求 $K$</strong>。`,
      usage: R`第六章综合法（例 6-3/6-4、例 6-5）画期望 Bode 折线一步求 $G_c(s)$。`
    },
    {
      chapter: "ch6", must: true,
      name: "串联相位超前校正网络核心公式（0 < α < 1）",
      math: R`$$G_c(s) = \alpha\frac{\tau s + 1}{\alpha\tau s + 1} = \frac{s + 1/\tau}{s + 1/(\alpha\tau)}\quad (0 < \alpha < 1)$$
      $$\omega_m = \frac{1}{\tau\sqrt{\alpha}},\qquad \sin\varphi_m = \frac{1-\alpha}{1+\alpha} \iff \alpha = \frac{1-\sin\varphi_m}{1+\sin\varphi_m},\qquad L_{c,\text{补}}(\omega_m) = 10\lg\frac{1}{\alpha}$$`,
      symbols: R`$\alpha$ 分度系数（$0 < \alpha < 1$）；$\tau$ 时间常数；$\omega_m$ 最大超前角对应频率（两拐点 $1/\tau$ 与 $1/(\alpha\tau)$ 几何中点）；$\varphi_m$ 最大超前角。`,
      condition: R`提高相位裕度 $\gamma$ 与剪切频率 $\omega_c$（改善动态）；为保稳态精度须串接增益 $1/\alpha$ 放大器。`,
      trap: R`① <strong>课件 p.18 错印勘误：</strong>$\alpha = \frac{1-\sin\varphi_m}{1+\sin\varphi_m}$ <strong>不含 <code>arcsin</code></strong>！② 工程须取 <strong>$\alpha > 0.07$（常用 $0.1$）</strong>，过小既衰减严重又放大高频噪声；③ 必须令 $\omega_m = \omega_c'$（原系统 $L_0(\omega_c') = -10\lg(1/\alpha)$）最划算。`,
      usage: R`第六章超前参数设计与分析法例 6-1、课堂例 6-2。`
    },
    {
      chapter: "ch6", must: true,
      name: "串联相位滞后校正网络与设计铁律（β > 1）",
      math: R`$$G_c(s) = \frac{\tau s + 1}{\beta\tau s + 1}\quad (\beta > 1),\qquad \omega_m = \frac{1}{\tau\sqrt{\beta}},\qquad \varphi_m = \arcsin\!\left(\frac{1-\beta}{1+\beta}\right) < 0$$
      $$\text{高频衰减：}-20\lg\beta\,\mathrm{dB};\qquad \text{设计铁律：}\omega_2 = \frac{1}{\tau} \ll \omega_c'\;\Big(\text{常取 }\frac{\omega_c'}{4}\sim\frac{\omega_c'}{10}\Big)$$`,
      symbols: R`$\beta > 1$ 滞后系数（常用 $\beta=10$）；拐点 $\omega_1 = 1/(\beta\tau) < \omega_2 = 1/\tau$；低频增益 $0\,\mathrm{dB}$、高频低通衰减 $-20\lg\beta\,\mathrm{dB}$。`,
      condition: R`原系统允许降低带宽（$\omega_c$ 左移），在保持高稳态精度（高 $K$）的同时换取足够相位裕量。`,
      trap: R`① 滞后校正靠<strong>高频幅值衰减把 $\omega_c$ 拉左</strong>，不是靠相角；② 若 $\omega_2 = 1/\tau$ 离 $\omega_c'$ 不够远，滞后负相角会直接吞掉新 $\omega_c'$ 处的相位裕量。`,
      usage: R`第六章滞后校正机理辨析与分析法例 6-2（课堂例 6-3）。`
    },
    {
      chapter: "ch6", must: true,
      name: "串联超前 vs 串联滞后分析法关键方程与迭代抓手",
      math: R`$$\text{超前：}\varphi_m = \gamma^* - \gamma_0 + \varepsilon\;(5^\circ\sim 20^\circ),\quad L_0(\omega_c') = -10\lg\frac{1}{\alpha},\quad \omega_1=\omega_c'\sqrt{\alpha},\;\omega_2=\frac{\omega_c'}{\sqrt{\alpha}}$$
      $$\text{滞后：}\varphi_0(\omega_c') = -180^\circ + \gamma^* + \varepsilon\;(5^\circ\sim 15^\circ),\quad 20\lg\beta = L_0(\omega_c'),\quad \omega_2 \approx \frac{\omega_c'}{4}\sim\frac{\omega_c'}{10},\;\omega_1=\frac{\omega_2}{\beta}$$
      $$\text{双惯性反解 }\omega_c'\text{ 速算：}\arctan(T_1\omega)+\arctan(T_2\omega)=\theta \iff \frac{(T_1+T_2)\omega}{1-T_1 T_2\omega^2}=\tan\theta$$`,
      symbols: R`$\gamma^*$ 目标相角裕度，$\gamma_0$ 未校正相角裕度，$\varepsilon$ 修正角，$\omega_c'$ 校正后新剪切频率；速算式利用 $\tan(A+B)=\frac{\tan A+\tan B}{1-\tan A\tan B}$ 化为一元二次方程取正根。`,
      condition: R`第 0 步先将 $G_0(s)$ 化为<strong>尾一标准型</strong>，由稳态指标求准开环增益 $K$（例如 $K_v = K/5 \Rightarrow K=10$）。`,
      trap: R`<strong>检验 $\gamma' < \gamma^*$ 时的迭代方向与机理：</strong>超前校正因 $\omega_m$ 已对准 $\omega_c'$，只能<strong>加大 $\varepsilon$（减小 $\alpha$）</strong>拔高最大正相角峰值；滞后校正因 $\omega_c'$ 与 $\beta$ 已锁定，只需<strong>减小 $\omega_2$</strong>（推离 $\omega_c'$）即可压低残留负相角 $\arctan(\omega_c'/\omega_2)-\arctan(\beta\omega_c'/\omega_2)$ 而无需重算 $\beta$。若原系统不稳定或 $\omega_c$ 附近相频极陡，单级超前失效。`,
      usage: R`第六章 6.3 串联校正分析法必考计算大题。`
    },
    {
      chapter: "ch6", must: true,
      name: "滞后-超前校正网络与 PID 控制器频域分工",
      math: R`$$G_{\text{滞-超}}(s) = \frac{(\tau_1 s+1)(\tau_2 s+1)}{(\beta\tau_1 s+1)(\frac{1}{\beta}\tau_2 s+1)}\;(\beta>1,\;\tau_1>\tau_2);\qquad G_{\text{PID}}(s) = K_p\!\left(1+\frac{1}{T_I s}+T_D s\right)$$`,
      symbols: R`滞后-超前呈<strong>带阻特性</strong>（谷底 $-20\lg\beta\,\mathrm{dB}$）；PID 含 1 个原点极点（提型别稳态精度）+ 2 个负实零点（提动态）。`,
      condition: R`必须满足<strong>低频滞后/积分、中高频超前/微分</strong>（$\tau_1 > \tau_2$，PID 中 $T_i > T_d$）；PI 拐点须远小于 $\omega_c$。`,
      trap: R`① <strong>纯 I、纯 D 均不单独使用</strong>；② 理想 PD 高频 $+20\,\mathrm{dB/dec}$ 收不住易放噪声；③ <strong>课件 p.33 混用并联/串联 PI 式、p.34 分母误印 $T_2 s$（应为 $T_i s$）</strong>。`,
      usage: R`PID 与串联网络对应辨析、期望频率特性法例 6-3（课堂例 6-4）。`
    },
    {
      chapter: "ch6", must: false,
      name: "无源与有源超前/滞后 RC 校正电路（图 6-3/6-4/6-6/6-7）",
      math: R`$$\text{无源超前：}\alpha=\frac{R_2}{R_1+R_2},\;\tau=R_1 C_1;\qquad \text{无源滞后：}\beta=\frac{R_1+R_2}{R_2},\;\tau=R_2 C$$
      $$\text{有源滞后（图 6-7 勘误修正）：}K=\frac{R_2+R_3}{R_1},\;\tau=\frac{R_2 R_3}{R_2+R_3}C,\;\mathbf{\beta=\frac{R_2+R_3}{R_2} > 1}$$`,
      symbols: R`无源 RC 纯电阻电容（输入阻抗低、输出阻抗高、有负载效应且只能衰减）；有源运放实现输入/输出阻抗解耦且增益可调。`,
      condition: R`理想运放虚短虚断；算完用 $s=0$（电容开路）与 $s\to\infty$（电容短路）5 秒验算直流/高频极限。`,
      trap: R`<strong>课件 p.23 图 6-7 错印勘误：</strong>PPT 将有源滞后的 $\beta$ 误印成 $(R_2+R_3)/R_1$，严格推导应为 <strong>$\beta = (R_2+R_3)/R_2 > 1$</strong>（与 $R_1$ 无关）。`,
      usage: R`第六章硬件电路实现与第二章复阻抗/运放建模联动考题。`
    },
    {
      chapter: "ch6", must: true,
      name: "复合控制：按输入顺馈补偿与按扰动前馈补偿（不变性原理）",
      math: R`$$\text{按输入顺馈（图 6-18）：}\Phi_e(s)=\frac{E(s)}{R(s)}=\frac{1 - G_{CL}(s)G_2(s)}{1 + G_1(s)G_2(s)} \implies \text{全补偿 }G_{CL}(s)=\frac{1}{G_2(s)}$$
      $$\text{按扰动前馈（图 p.63）：}\Phi_n(s)=\frac{[G_2 G_c + G_n]G_3}{1+G_1 G_2 G_3 H} \implies \text{全抗扰 }G_c(s)=-\frac{G_n(s)}{G_2(s)}$$`,
      symbols: R`顺馈针对给定 $R(s)$，前馈针对可测扰动 $N(s)$；部分补偿 $G_{CL}=\lambda_2 s^2 + \lambda_1 s$ 可在闭环极点不变下将等效型别升至 II/III 型；纯微分工程近似 $\frac{\tau s}{Ts+1}\ (\tau\gg T)$。`,
      condition: R`前馈前提是<strong>外部扰动可测</strong>；顺馈/前馈属开环通道，要求元件参数高度稳定。`,
      trap: R`① <strong>第 24 讲老师强调必会现场推导！</strong>不要死背下标，一律按节点方程/叠加原理令误差分子 $=0$；② <strong>顺馈与前馈均不改变闭环特征方程</strong>，因此不影响稳定性，从根本上解耦精度与稳定矛盾。`,
      usage: R`第六章 6.5 复合控制推导大题与例 6-5 串联+顺馈综合设计。`
    }
  ];
})();
