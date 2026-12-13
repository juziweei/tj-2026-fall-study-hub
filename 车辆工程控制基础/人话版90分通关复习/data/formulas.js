(function () {
  const R = String.raw;
  window.CTRL_DATA.formulas = [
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
      name: "双稳定裕度：相位裕度 γ 与幅值裕度 Kg",
      math: R`$$|L(j\omega_c)| = 1 \text{ (0 dB)} \implies \gamma = 180^\circ + \varphi(\omega_c)$$
      $$\varphi(\omega_g) = -180^\circ \implies K_g = \frac{1}{|L(j\omega_g)|},\quad K_{g,\text{dB}} = -20\lg|L(j\omega_g)| = -L(\omega_g)$$`,
      symbols: R`$\omega_c$ 剪切（增益交界）频率；$\omega_g$ 相位交界频率。`,
      condition: R`常规开环稳定 $P=0$ 单次交越系统：稳定要求 $\gamma > 0^\circ$ 且 $K_{g,\text{dB}} > 0\,\text{dB}$（工程推荐 $30^\circ\sim 60^\circ$、$>6\,\text{dB}$）。`,
      trap: R`① <strong>课件 p.58 漏印负号。</strong>失稳时幅值裕度分贝必为负数。② 老师允许用折线几何关系算 $\omega_c$；③ 增益放大 $k$ 倍时 $\omega_g$ 不变，$K_{g,\text{dB}}$ 直接减 $20\lg k\,\text{dB}$。`,
      usage: R`第五章 p.57–58 例 5-10 及第六章校正指标检验。`
    },
    {
      chapter: "ch6", must: true,
      name: "理想开环三频段中频宽度与综合法（第20–21讲）",
      math: R`$$L_c(\omega) = L_d(\omega) - L_0(\omega);\qquad \text{中频 }-20\,\text{dB/dec}\text{ 宽带}\ge 10\times\text{（1 decade）}$$
      $$\text{典型中频裕度：}\quad \gamma_{\text{左}}=\arctan\!\left(\frac{\omega_c}{\omega_1}\right),\qquad \gamma_{\text{右}}=\arctan\!\left(\frac{\omega_2}{\omega_c}\right)$$`,
      symbols: R`$L_d(\omega)$ 为期望开环对数幅频特性，$L_0(\omega)$ 为原系统特性；$\omega_1<\omega_c<\omega_2$ 为中频段左右转折频率。`,
      condition: R`最小相位系统频域整形：低频高且陡（但型别 $\le\text{II}$ 型，斜率绝对值 $\le 40\,\text{dB/dec}$），中频 $-20\,\text{dB/dec}$ 穿 0 dB，高频速降抗噪。`,
      trap: R`① III 型系统起步 $-270^\circ$ 必然难以稳定；② 光在 $\omega_c$ 一点处斜率 $-20$ 不够，必须让左右拐点离 $\omega_c$ 足够远（中频宽 $\ge 10$ 倍频程）才能稳住 $\gamma=30^\circ\sim 60^\circ$。`,
      usage: R`第五章收尾 p.62–64 与第六章综合法画期望 Bode 折线。`
    },
    {
      chapter: "ch6", must: true,
      name: "串联相位超前校正网络核心公式（0 < α < 1）",
      math: R`$$G_c(s) = \alpha\frac{\tau s + 1}{\alpha\tau s + 1} = \frac{s + 1/\tau}{s + 1/(\alpha\tau)}\quad (0 < \alpha < 1)$$
      $$\omega_m = \frac{1}{\tau\sqrt{\alpha}},\qquad \sin\varphi_m = \frac{1-\alpha}{1+\alpha} \iff \alpha = \frac{1-\sin\varphi_m}{1+\sin\varphi_m},\qquad L_{c,\text{补}}(\omega_m) = -10\lg\alpha = 10\lg\frac{1}{\alpha}$$`,
      symbols: R`$\alpha$ 分度/衰减系数（$0<\alpha<1$）；$\tau$ 时间常数；$\omega_m$ 最大超前角对应频率（两拐点 $1/\tau$ 与 $1/(\alpha\tau)$ 几何中点）；$\varphi_m$ 最大超前角。`,
      condition: R`用串联超前网络提高相位裕度 $\gamma$ 与剪切频率 $\omega_c$；为保稳态精度须串接增益为 $1/\alpha$ 的补偿放大器。`,
      trap: R`① <strong>课件投影 p.56 错印勘误：</strong>$\alpha = \frac{1-\sin\varphi_m}{1+\sin\varphi_m}$ <strong>不含 <code>arcsin</code>。</strong>② 实际选用 <strong>$\alpha > 0.07$（一般取 $\alpha = 0.1$）</strong>，过小既严重衰减又放大高频噪声；③ 必须把 $\omega_m$ 对准<strong>校正后的新剪切频率 $\omega_c'$</strong>（满足 $L_0(\omega_c')=10\lg\alpha$）最划算。`,
      usage: R`第六章核心计算大题：给定所需超前角 $\varphi_m$ 与新剪切频率 $\omega_c'$ 设计 $G_c(s)$。`
    },
    {
      chapter: "ch6", must: false,
      name: "无源与有源超前 RC 校正电路传递函数（图 6-3 / 6-4）",
      math: R`$$\text{无源（}R_1\parallel C_1\text{ 与 }R_2\text{ 分压）：}\quad \alpha = \frac{R_2}{R_1+R_2} < 1,\quad \tau = R_1 C_1$$
      $$\text{有源运放（图 6-4）：}\quad G_c(s) = -K\frac{Ts+1}{T_1 s+1},\quad K=\frac{R_2+R_3}{R_1},\; T_1=R_4 C,\; T=\left(\frac{R_2 R_3}{R_2+R_3}+R_4\right)C$$`,
      symbols: R`无源 RC 由纯电阻电容构成，输出只能衰减（$\alpha<1$）；有源 RC 含理想运放，可同时提供可调增益 $K$。`,
      condition: R`无源网络不计后级负载效应（实际工程须加隔离放大器与增益补偿放大器）；有源网络按理想运放虚短虚断。`,
      trap: R`无源网络优点是特性稳定，两大缺点重点：① <strong>输入阻抗低、输出阻抗高（易产生负载效应）</strong>；② <strong>只有衰减无放大</strong>。`,
      usage: R`第六章硬件电路实现与第二章复阻抗建模联动考题。`
    }
  ];
})();
