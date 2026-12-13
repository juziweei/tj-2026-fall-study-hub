(function () {
  const R = String.raw;
  window.CTRL_PAGES = window.CTRL_PAGES || [];
  window.CTRL_PAGES.push(
    {
      id: "u-ch2b-1",
      chapter: "ch2",
      shortTitle: "2.5 传递函数与典型环节（p.1–12）",
      title: "第二章（3）· 传递函数、零极点与典型环节（含运放电路）",
      deck: "ch2b",
      pptLabel: "2-2传递函数(1).pdf（p.1–12上，23页）",
      replayLabel: "第 07–08 讲（09-30、10-12）",
      slides: [
        {
          id: "ch2b-s001",
          pageLabel: "p.1(上)",
          pdfPage: 1,
          src: "assets/slides_hd/ch2b_p001_1.jpg",
          title: "§2-3 传递函数的出发点：线性定常微分方程一般形式",
          level: "normal",
          explainHtml: R`<p>前面两节已经会给物理系统列微分方程、也会做拉普拉斯变换；这一节把两件事合在一起，引出古典控制理论最核心的数学模型——<strong>传递函数</strong>。</p>
          <p>对任意一个单输入 $x(t)$、单输出 $y(t)$ 的线性定常系统，其动态关系总可以写成如下常系数线性微分方程：</p>
          $$b_n\frac{d^n y}{dt^n} + b_{n-1}\frac{d^{n-1} y}{dt^{n-1}} + \dots + b_1\frac{dy}{dt} + b_0 y = a_m\frac{d^m x}{dt^m} + a_{m-1}\frac{d^{m-1} x}{dt^{m-1}} + \dots + a_1\frac{dx}{dt} + a_0 x$$
          <p>其中输出最高阶次 $n$ 为系统阶数，实际物理系统通常满足 $m \le n$（如果 $m > n$，意味着高频信号或突变输入会被无限放大，需要无限大的瞬时功率，真实硬件无法实现）。</p>`,
          noteHtml: R`<p>留意课件字母约定：本页与第 2 页把系数 $b_i$ 写在输出 $y$ 侧、$a_j$ 写在输入 $x$ 侧；到第 3 页引用另一套教材写法时，分子改用 $b_0 s^m+\dots+b_m$、分母改用 $a_0 s^n+\dots+a_n$。字母叫什么不重要，始终记住“分子对应输入侧、分母对应输出侧”。</p>`
        },
        {
          id: "ch2b-s002",
          pageLabel: "p.1(下)",
          pdfPage: 1,
          src: "assets/slides_hd/ch2b_p001_2.jpg",
          title: "传递函数的定义、零初始条件前提与代数推导",
          level: "key",
          explainHtml: R`<p><strong>定义：</strong>线性定常系统在<strong>初始条件为零</strong>时，输出 $y(t)$ 的拉氏变换 $Y(s)$ 与输入 $x(t)$ 的拉氏变换 $X(s)$ 之比，称为系统的传递函数 $G(s)$。</p>
          <p><strong>推导过程（为什么零初值必不可少）：</strong>回想微分定理 $\mathcal{L}[\dot y]=sY(s)-y(0)$、$\mathcal{L}[\ddot y]=s^2Y(s)-sy(0)-\dot y(0)$。只有当 $y(0)=\dot y(0)=\dots=y^{(n-1)}(0)=0$ 且 $x(0)=\dots=x^{(m-1)}(0)=0$ 时，所有附加初始条件项才全部消失，每一阶导数 $\frac{d^k}{dt^k}$ 才能干净地直接替换成 $s^k$：</p>
          $$(b_n s^n + b_{n-1} s^{n-1} + \dots + b_1 s + b_0)Y(s) = (a_m s^m + a_{m-1} s^{m-1} + \dots + a_1 s + a_0)X(s)$$
          <p>直接相除即得传递函数：</p>
          $$G(s) = \frac{Y(s)}{X(s)} = \frac{a_m s^m + a_{m-1} s^{m-1} + \dots + a_1 s + a_0}{b_n s^n + b_{n-1} s^{n-1} + \dots + b_1 s + b_0}$$
          <p><strong>如果初始条件不为零怎么办？</strong>此时微分定理会多出只与初始状态有关的项，输出变成 $Y(s) = G(s)X(s) + Y_{zi}(s)$，即<strong>总响应 = 零状态响应 + 零输入响应</strong>。传递函数 $G(s)$ 描述的严格来说是系统的零状态输入输出关系。</p>`,
          noteHtml: R`<p><strong>两条必背前提：</strong>① 传递函数只适用于<strong>线性定常系统</strong>（非线性或时变系统没有传递函数）；② 必须在<strong>零初始条件</strong>下定义。此外，$G(s)$ 只由系统自身结构、参数及输入输出变量的选定决定，<strong>与具体施加什么输入信号无关</strong>。</p>`
        },
        {
          id: "ch2b-s003",
          pageLabel: "p.2(上)",
          pdfPage: 2,
          src: "assets/slides_hd/ch2b_p002_1.jpg",
          title: "传递函数的三条基本特性：外部描述、物理相似性与阶次",
          level: "normal",
          explainHtml: R`<p>这三条性质说明了传递函数能做什么、不能做什么：</p>
          <ul>
            <li><strong>外部黑箱描述</strong>：传递函数只刻画指定的输入口到输出口的外部关系。同一个物理装置，换一个输出变量（比如直流电机把输出从转速换成转角），传递函数就会不同。</li>
            <li><strong>不唯一对应物理结构（相似系统基础）</strong>：机械质量—弹簧—阻尼系统的 $X_o(s)/F_i(s) = \dfrac{1}{ms^2+fs+k}$ 与串联 RLC 电路的 $U_o(s)/U_i(s) = \dfrac{1}{LCs^2+RCs+1}$ 具有完全同构的二阶传递函数。因此反过来只看 $G(s)$，无法唯一反推出它底层是机械系统还是电路。</li>
            <li><strong>分母阶次即系统阶数，且通常 $m \le n$</strong>：在分子分母没有公因式约消的前提下，分母多项式的最高次幂 $n$ 等于系统阶数；物理可实现性要求 $m \le n$（比例环节 $m=n=0$，严格真分式 $m < n$）。</li>
          </ul>`
        },
        {
          id: "ch2b-s004",
          pageLabel: "p.2(下)",
          pdfPage: 2,
          src: "assets/slides_hd/ch2b_p002_2.jpg",
          title: "传递函数的零点、极点及其对时间响应的分工",
          level: "key",
          explainHtml: R`<p>把传递函数分子、分母各自因式分解（先约去公因式）：</p>
          $$G(s) = \frac{a_m(s-z_1)(s-z_2)\cdots(s-z_m)}{b_n(s-p_1)(s-p_2)\cdots(s-p_n)}$$
          <p>令分子为零求出的根 $z_1,\dots,z_m$ 称为<strong>系统的零点</strong>（复平面上画圆圈 $\circ$）；令分母为零求出的根 $p_1,\dots,p_n$ 称为<strong>系统的极点</strong>（复平面上画叉号 $\times$），分母多项式为零即<strong>特征方程</strong>，极点也就是特征根。</p>
          <p><strong>为什么说零极点几乎包含了系统的全部信息？</strong>给系统施加单位冲激输入 $x(t)=\delta(t)$，其拉氏变换 $X(s)=1$，于是输出 $Y(s)=G(s)$。当极点互异时，部分分式反变换给出冲激响应：</p>
          $$h(t) = \sum_{j=1}^{n} k_j e^{p_j t},\qquad k_j = \left[(s-p_j)G(s)\right]_{s=p_j}$$
          <p>对极点 $p_j = \sigma_j + j\omega_j$，指数项 $e^{p_j t} = e^{\sigma_j t}e^{j\omega_j t}$ 直接揭示了零点与极点的明确分工：</p>
          <ul>
            <li><strong>极点决定响应的“模态（命运）”</strong>：实部 $\sigma_j < 0$ 对应衰减，最终稳住；$\sigma_j > 0$ 对应指数发散失稳；虚部 $\omega_j \ne 0$ 对应振荡（实系数系统共轭成对出现）；原点单极点 $p=0$ 对应常值分量。</li>
            <li><strong>零点决定各个模态的“权重（留数 $k_j$）”</strong>：零点不产生新的指数模态，但会影响 $k_j$ 的大小（从而影响超调量、上升速度）。当某个零点靠近某个极点时，该极点对应的权重 $k_j$ 会变小，响应中该模态被削弱。</li>
          </ul>`,
          noteHtml: R`<p><strong>两个常见易错点：</strong>① 先分清看的是系统 $G(s)$ 还是输出 $Y(s)=G(s)X(s)$，输入信号（例如阶跃 $1/s$）带来的极点不属于系统自身极点；② 不能因为系统极点全是负实数就断定阶跃响应一定单调无超调——若存在合适的分子零点，同样可能产生超调。</p>`,
          teacher: [
            {
              time: "第07讲 63:33–64:13",
              text: R`戴老师给出的全课总规律：<strong>分子上出现 $s$ 项（零点/微分作用）主要改善系统的动态性能；分母上出现独立的 $s$ 项（原点极点/积分作用）主要改善系统的稳态性能。</strong>`
            }
          ]
        },
        {
          id: "ch2b-s005",
          pageLabel: "p.3(上)",
          pdfPage: 3,
          src: "assets/slides_hd/ch2b_p003_1.jpg",
          title: "从零极点形式化为“尾一”时间常数标准形式",
          level: "key",
          explainHtml: R`<p>在控制工程中，把零极点式进一步变形为每个因式<strong>常数项都等于 1</strong> 的“尾一型”（时间常数形式）非常重要，因为第三章求稳态误差系数、第五章画 Bode 图全部要求先化尾一。</p>
          <p>具体做法很简单——对每个一阶或二阶因式提出其常数项：</p>
          <ul>
            <li><strong>实零点</strong>（设 $z_i = -\alpha_i$）：$s - z_i = s + \alpha_i = \alpha_i\left(\dfrac{1}{\alpha_i}s + 1\right) = \dfrac{1}{\tau_i}(\tau_i s + 1)$，其中 $\tau_i = \dfrac{1}{\alpha_i}$ 为时间常数。</li>
            <li><strong>实极点</strong>（设 $p_j = -\beta_j$）：$s - p_j = s + \beta_j = \dfrac{1}{T_j}(T_j s + 1)$，其中 $T_j = \dfrac{1}{\beta_j}$。</li>
            <li><strong>共轭复零点对</strong>：乘开成实系数二次式后提出常数项，记为 $\dfrac{1}{\tau_l^2}(\tau_l^2 s^2 + 2\zeta_l\tau_l s + 1)$。</li>
            <li><strong>共轭复极点对</strong>：同理记为 $\dfrac{1}{T_k^2}(T_k^2 s^2 + 2\zeta_k T_k s + 1)$，其中 $T_k = 1/\omega_{nk}$、$0 < \zeta_k < 1$。</li>
          </ul>
          <p>把提出来的全部常数因子与原首项系数比 $b_0/a_0$ 乘在一起，合并为一个总系数 $K$，就得到了下一页的基本环节乘积通式。</p>`,
          noteHtml: R`<p>务必区分两个不同的“增益”：首一零极点式前面的 $K^* = b_0/a_0$ 是根轨迹增益；而化为尾一型之后提在最前面的 $K$ 才是<strong>开环放大系数（静态增益）</strong>。遇到如 $\dfrac{10}{(2s+4)(s+5)}$ 时，必须分别提 4 和 5 得到 $\dfrac{0.5}{(0.5s+1)(0.2s+1)}$，尾一增益是 $0.5$，不是 $10$。</p>`
        },
        {
          id: "ch2b-s006",
          pageLabel: "p.3(下)",
          pdfPage: 3,
          src: "assets/slides_hd/ch2b_p003_2.jpg",
          title: "典型环节总览：任意传函的八类基本组成单元",
          level: "key",
          explainHtml: R`<p>把上一页的尾一化结果拼起来，任意实系数有理传递函数（再加上可能出现的纯微分与纯延迟）都可以分解为以下典型环节的串联：</p>
          $$G(s) = \frac{K\prod_{i=1}^{b}(\tau_i s+1)\prod_{l=1}^{c}(\tau_l^2 s^2+2\zeta_l\tau_l s+1)}{s^\nu\prod_{j=1}^{d}(T_j s+1)\prod_{k=1}^{e}(T_k^2 s^2+2\zeta_k T_k s+1)}$$
          <table class="nice-table">
            <thead><tr><th>环节名称</th><th>传递函数形式</th><th>所在位置与核心特征</th></tr></thead>
            <tbody>
              <tr><td>比例环节</td><td>$K$</td><td>纯常数缩放，无储能、无相位滞后</td></tr>
              <tr><td>积分环节</td><td>$\dfrac{1}{s}$ 或 $\dfrac{1}{Ts}$</td><td>分母原点极点，有记忆能力，改善稳态精度</td></tr>
              <tr><td>惯性环节</td><td>$\dfrac{1}{Ts+1}$</td><td>分母实极点，含 1 个储能元件，输出渐近跟随</td></tr>
              <tr><td>振荡环节</td><td>$\dfrac{1}{T^2s^2+2\zeta Ts+1}$</td><td>分母共轭复极点（$0<\zeta<1$），2 个储能元件互换能量</td></tr>
              <tr><td>纯微分环节</td><td>$\tau s$（图中 $s$）</td><td>分子原点零点，预告变化趋势，物理上难以理想实现</td></tr>
              <tr><td>一阶微分环节</td><td>$\tau s + 1$</td><td>分子实零点，比例与微分叠加，改善动态性能</td></tr>
              <tr><td>二阶微分环节</td><td>$\tau^2 s^2+2\zeta\tau s+1$</td><td>分子共轭复零点（$0<\zeta<1$），见于 PID 与校正网络</td></tr>
              <tr><td>延迟环节</td><td>$e^{-\tau s}$</td><td>超越函数，波形原样延后 $\tau$ 秒</td></tr>
            </tbody>
          </table>
          <p><strong>对照记忆：</strong>同样的多项式因子放在<strong>分母</strong>上起滞后、滤波、储能或累积作用；放在<strong>分子</strong>上则变成微分、超前作用，用来预测趋势、改善动态品质。</p>`
        },
        {
          id: "ch2b-s007",
          pageLabel: "p.4(上)",
          pdfPage: 4,
          src: "assets/slides_hd/ch2b_p004_1.jpg",
          title: "典型环节 1：比例环节（放大环节）与齿轮传速例",
          level: "normal",
          explainHtml: R`<p>输出量与输入量时刻成严格正比、没有任何时间延迟的环节称为比例环节：$y(t)=kx(t) \implies G(s)=k$。它在物理上不包含储能元件，波形不会失真，只改变幅值（或按固定比值转换量纲）。</p>
          <p>课件下方以一对啮合齿轮为例：两齿轮分度圆线速度相等，齿数与转速成反比，即 $Z_2 n_2 = Z_1 n_1$。取主动轮转速 $N_1(s)$ 为输入、从动轮转速 $N_2(s)$ 为输出，其传递函数就是常数比例环节 $G(s)=\dfrac{N_2(s)}{N_1(s)}=\dfrac{Z_1}{Z_2}$。电阻分压器、杠杆、电子放大器、电位器传感器也都是常见比例环节。</p>`
        },
        {
          id: "ch2b-s008",
          pageLabel: "p.4(下)",
          pdfPage: 4,
          src: "assets/slides_hd/ch2b_p004_2.jpg",
          title: "典型环节 2：惯性环节（非周期环节）定义与物理含义",
          level: "key",
          explainHtml: R`<p>惯性环节的标准一阶微分方程与传递函数为：</p>
          $$T\dot y(t) + y(t) = kx(t) \implies G(s) = \frac{Y(s)}{X(s)} = \frac{k}{Ts+1}$$
          <p><strong>物理直觉：</strong>凡是内部含有<strong>一个独立储能元件</strong>和一个耗能元件的系统，都表现为惯性环节。由于能量不能在零时间内突变，当输入发生阶跃跳变时，输出无法立刻跳到位，而是按指数规律平滑追赶：对单位阶跃输入，零初值响应为 $y(t)=k(1-e^{-t/T})$。</p>
          <ul>
            <li><strong>增益 $k$</strong>：决定输入稳定后，输出最终停在多高（稳态终值）；</li>
            <li><strong>时间常数 $T$（单位：秒）</strong>：衡量惯性大小。$T$ 越大，输出爬升越慢，对高频抖动和噪声的平滑滤除效果越强，但同时响应滞后也越大。</li>
          </ul>`,
          noteHtml: R`<p>读出增益 $k$ 和时间常数 $T$ 前，必须先把分母常数项化为 <code>1</code>。例如 $G(s)=\dfrac{6}{2s+3}$ 要改写成 $\dfrac{2}{\frac{2}{3}s+1}$，从而增益 $k=2$、时间常数 $T=\frac{2}{3}\,\text{s}$。</p>`
        },
        {
          id: "ch2b-s009",
          pageLabel: "p.5(上)",
          pdfPage: 5,
          src: "assets/slides_hd/ch2b_p005_1.jpg",
          title: "惯性环节实例 (a)：RC 电路与复阻抗快捷求法",
          level: "normal",
          explainHtml: R`<p>一阶 RC 低通网络以输入电压 $u_i(t)$ 为输入、电容两端电压 $u_o(t)$ 为输出。电容是唯一的储能元件，电阻消耗能量。</p>
          <ul>
            <li><strong>时域微分方程法（课件写法）</strong>：电容电流 $i = C\dfrac{du_o}{dt}$，按回路电压平衡（KVL）有 $u_i(t) = Ri + u_o(t) = CR\dfrac{du_o}{dt} + u_o(t)$。零初始条件下做拉氏变换得 $U_i(s)=(CRs+1)U_o(s)$，于是 $\dfrac{U_o(s)}{U_i(s)}=\dfrac{1}{CRs+1}=\dfrac{1}{Ts+1}$，时间常数 $T=RC$，增益 $k=1$。</li>
            <li><strong>复阻抗一步法（推荐考场使用）</strong>：零初值下电阻阻抗为 $R$，电容复阻抗为 $\dfrac{1}{Cs}$，按串联分压直接写出 $\dfrac{U_o(s)}{U_i(s)} = \dfrac{1/(Cs)}{R + 1/(Cs)} = \dfrac{1}{RCs+1}$。</li>
          </ul>`,
          noteHtml: R`<p>课件中写了一句 <code>u0(0)=0, u0'(0)=0</code>；严谨来说一阶微分方程只需要 $u_o(0)=0$ 即可。此外课件下标 <code>0</code> 与字母 <code>o</code> 混用，均表示输出电压 $u_o(t)$。</p>`
        },
        {
          id: "ch2b-s010",
          pageLabel: "p.5(下)",
          pdfPage: 5,
          src: "assets/slides_hd/ch2b_p005_2.jpg",
          title: "惯性环节实例 (b)：液压缸—弹簧—阻尼机械系统",
          level: "normal",
          explainHtml: R`<p>这个机械例子忽略了活塞自身质量（$m\approx 0$），因此只剩<strong>弹簧 $k$ 一个独立储能元件</strong>，加上粘性阻尼器 $f$ 耗能，同样构成一阶惯性环节。</p>
          <p><strong>列式与标准化：</strong>液压油压力 $p(t)$ 作用在截面积为 $A$ 的活塞上，产生推力 $Ap(t)$，向右推动活塞克服阻尼力 $f\dot y$ 和弹簧力 $ky$：</p>
          $$Ap(t) = f\dot y(t) + ky(t) \xrightarrow{\text{零初值拉氏变换}} AP(s) = (fs+k)Y(s)$$
          <p>分子分母同除以 $k$ 化为标准尾一型：</p>
          $$\frac{Y(s)}{P(s)} = \frac{A}{fs+k} = \frac{A/k}{\dfrac{f}{k}s + 1} = \frac{k'}{Ts+1}$$
          <p>读出增益 $k'=A/k$、时间常数 $T=f/k$。这个例子也验证了第 2 页的结论：液压机械系统和 RC 电路物理结构截然不同，数学模型却同为一阶惯性环节。</p>`
        },
        {
          id: "ch2b-s011",
          pageLabel: "p.6(上)",
          pdfPage: 6,
          src: "assets/slides_hd/ch2b_p006_1.jpg",
          title: "典型环节 3：理想微分环节与“变化趋势预告”机制",
          level: "key",
          explainHtml: R`<p>理想纯微分环节满足输出正比于输入对时间的导数：</p>
          $$y(t) = \tau\dot x(t) \implies G(s) = \frac{Y(s)}{X(s)} = \tau s$$
          <p>课件用液压油缸举例：活塞截面积为 $A$，在 $dt$ 时间内移动位移 $dx(t)$，排出的油液体积为 $q(t)\,dt = A\,dx(t)$，即流量 $q(t)=A\dot x(t)$。以位移为输入、流量为输出时，传递函数为 $Q(s)/X(s) = As$。</p>
          <p><strong>为什么微分环节能改善动态性能？</strong>因为导数代表信号的<strong>变化速度（趋势）</strong>。只要偏差刚露头开始快速上升，即使此刻偏差绝对值还很小，微分输出就已经很大，相当于提前给控制器发出了“预告信号”，能及时刹车、抑制超调与振荡。</p>`,
          noteHtml: R`<p><strong>两处提醒：</strong>① 课件底部蓝字把“导数”误打成了“倒数”，应理解为<strong>输入信号的导数（变化率）</strong>；② 环节类型必须结合选定的输入输出变量来判断——同一个液压油缸，以位移为输入、流量为输出是微分环节 $As$，反过来以流量为输入、位移为输出 $X(s)/Q(s)=\frac{1}{As}$ 则是积分环节。</p>`
        },
        {
          id: "ch2b-s012",
          pageLabel: "p.6(下)",
          pdfPage: 6,
          src: "assets/slides_hd/ch2b_p006_2.jpg",
          title: "测速发电机实例与实际微分环节的物理必要性",
          level: "key",
          explainHtml: R`<p>测速发电机的输出电压与电机转速成正比：$u(t) \approx K\dfrac{d\theta(t)}{dt}$。当把轴转角 $\theta(t)$ 看作输入时，它体现微分关系 $Ks$；若把转速 $\omega(t)$ 看作输入，则它又只是比例环节 $K$。</p>
          <p><strong>为什么实际工程中无法做出全频段的理想纯微分 $G(s)=\tau s$？</strong>有两个硬约束：</p>
          <ol>
            <li>当输入出现阶跃突变时，理想微分输出是无限高、零宽度的冲激函数 $\delta(t)$，任何实际执行器都无法输出无限大的电压或力；</li>
            <li>实际传感器信号总混有高频噪声 $A\sin\omega t$，求导后变成 $A\omega\cos\omega t$，频率 $\omega$ 越高幅值放得越大，既需要极大功率又会把有效信号淹没在噪声里。</li>
          </ol>
          <p><strong>工程解决方案——实际微分环节（微分加一阶低通滤波）：</strong></p>
          $$G(s) = \frac{X_c(s)}{X_r(s)} = \frac{KTs}{Ts+1} \quad (\text{或记作 } \frac{K_d s}{T_f s+1})$$
          <p>其中取 $T$ 很小、同时保持 $KT = K_d$ 有限。在低中频段 $|Ts|\ll 1$ 时，$G(s)\approx KTs$ 近似实现微分功能；到了高频段 $\omega\to\infty$，幅值被封顶在有限常数 $K$，既满足 $m\le n$ 物理可实现，又能限制高频噪声放大。</p>`
        },
        {
          id: "ch2b-s013",
          pageLabel: "p.7(上)",
          pdfPage: 7,
          src: "assets/slides_hd/ch2b_p007_1.jpg",
          title: "典型环节 4：积分环节定义、记忆特性与稳态误差消除",
          level: "key",
          explainHtml: R`<p>输出量正比于输入量对时间的积分，称为积分环节：</p>
          $$y(t) = \frac{1}{T}\int_0^t x(\tau)\,d\tau \implies G(s) = \frac{Y(s)}{X(s)} = \frac{1}{Ts}$$
          <p><strong>时间常数 $T$ 的几何意义：</strong>当输入为常值 $A$ 时，输出是一条斜率为 $A/T$ 的斜坡 $x_o(t)=\frac{A}{T}t$。恰好经过 $t=T$ 秒后，输出值追平输入值 $A$。可见 $T$ 越小，积分累积越快、积分作用越强。</p>
          <p><strong>积分环节最关键的物理特性——“记忆（保持）能力”：</strong>只要输入存在哪怕很小的非零偏差，输出就会持续累积；一旦输入在某时刻突然撤去变为零，<strong>积分停止，但输出并不会掉回零，而是把之前累积的数值原封不动地维持住</strong>。</p>
          <p><strong>为什么积分环节能改善系统稳态性能？</strong>正因为这种记忆保持能力，系统哪怕在稳态偏差已经降到 $e_{ss}=0$ 之后，积分控制器仍然能输出一个恒定的控制力去顶住外部负载或摩擦，从而实现无静差控制（第三章型别与稳态误差的核心机理）。</p>`,
          noteHtml: R`<p>注意不同写法间的系数换算：记成 $\dfrac{1}{Ts}$ 时积分增益为 $K_i = \dfrac{1}{T}$。另外，积分环节虽然能消除稳态误差，但它会在全频段引入 $-90^\circ$ 的相位滞后，过多串联积分会降低系统相对稳定性甚至导致失稳。</p>`
        },
        {
          id: "ch2b-s014",
          pageLabel: "p.7(下)",
          pdfPage: 7,
          src: "assets/slides_hd/ch2b_p007_2.jpg",
          title: "积分环节实例 (a)：电容充电过程",
          level: "normal",
          explainHtml: R`<p>对一个理想电容 $C$，以流入电流 $i(t)$ 为输入、电容端电压 $e_c(t)$ 为输出：</p>
          $$e_c(t) = \frac{1}{C}\int i(t)\,dt \xrightarrow{\text{零初值拉氏变换}} E_c(s) = \frac{1}{Cs}I(s) \implies G(s) = \frac{E_c(s)}{I(s)} = \frac{1/C}{s}$$
          <p>这很直观地体现了积分器的“记忆特性”：电流不断往电容里充入电荷，电压就持续升高；一旦断开电流（$i=0$），理想电容上的电荷不会漏走，端电压保持不变。同时该式也直接确立了电容在复频域中的复阻抗 $Z_C(s)=\dfrac{E_c(s)}{I(s)}=\dfrac{1}{Cs}$。</p>`
        },
        {
          id: "ch2b-s015",
          pageLabel: "p.8(上)",
          pdfPage: 8,
          src: "assets/slides_hd/ch2b_p008_1.jpg",
          title: "积分环节实例 (b)：有源运放积分电路与“虚短虚断”复阻抗法",
          level: "key",
          explainHtml: R`<p>含集成运算放大器的有源电路建模是戴老师明确要求掌握的考点。理想运放工作在线性负反馈区时，只需掌握两条规则：</p>
          <ul>
            <li><strong>虚短（$u_- = u_+$）</strong>：两个输入端电位几乎相等。本图同相端 <code>+</code> 直接接地（$u_+=0$），因此反相端 <code>-</code> 电位也为 0，称为<strong>虚地</strong>。</li>
            <li><strong>虚断（$i_+ = i_- = 0$）</strong>：流入运放两个输入引脚的电流为零。因此从电阻 $R$ 流来的电流 $i_R$ 全部折入上方反馈支路的电容 $C$ 中，即 $i_R(t)=i_C(t)$。</li>
          </ul>
          <p><strong>解法一（时域列式，同课件）：</strong>电阻电流 $i_R = \dfrac{u_i - 0}{R} = \dfrac{u_i}{R}$；反馈电容电压（左正右负）$u_c = 0 - u_o = -u_o$，故 $i_C = C\dfrac{du_c}{dt} = -C\dfrac{du_o}{dt}$。令 $i_R=i_C$ 并作零初值拉氏变换：</p>
          $$\frac{U_i(s)}{R} = -CsU_o(s) \implies \frac{U_o(s)}{U_i(s)} = -\frac{1}{CRs} = -\frac{1}{Ts}$$
          <p><strong>解法二（复阻抗一步通式，考场最快且不易错）：</strong>记住元件复阻抗 $Z_R=R$、$Z_L=Ls$、$Z_C=\dfrac{1}{Cs}$。对任意同相端接地的反相运放电路，设输入端总复阻抗为 $Z_1(s)$、反馈支路总复阻抗为 $Z_f(s)$，由虚地与 KCL 有 $\dfrac{U_i}{Z_1} = \dfrac{-U_o}{Z_f}$，直接套用：</p>
          $$\frac{U_o(s)}{U_i(s)} = -\frac{Z_f(s)}{Z_1(s)}$$
          <p>代入本图 $Z_1 = R$、$Z_f = \dfrac{1}{Cs}$，立刻得 $\dfrac{U_o}{U_i} = -\dfrac{1}{RCs}$。如果反馈支路是电阻 $R_2$ 与电容 $C$ 串联（$Z_f = R_2 + \frac{1}{Cs}$），同样一行就能写出反相 PI 控制器传函 $-\left(\frac{R_2}{R_1}+\frac{1}{R_1Cs}\right)$。</p>`,
          noteHtml: R`<p><strong>三个常见扣分点：</strong>① 反相运放结果<strong>必须带负号</strong>；② “虚断”指的是进运放输入引脚的电流为零，<strong>绝不是反馈支路没有电流</strong>；③ 任何无源或有源电路算完传函后，顺手令 $s=0$（电容视为断路、电感视为短路）做 5 秒物理直觉验算，可排除绝大部分代数笔误。</p>`,
          teacher: [
            {
              time: "第07讲 75:18–75:36",
              text: R`戴老师明确要求：<strong>带有运算放大器的有源电路，也要求能够利用“虚短、虚断”写出微分方程或传递函数</strong>；同时建议直接用复阻抗 $Ls$、$\frac{1}{Cs}$ 计算电路传函，大幅降低出错率。`,
              audio: "../核对资料/1951783_4518-4536.mp3"
            }
          ],
          quizIds: ["q-ch2-03"]
        },
        {
          id: "ch2b-s016",
          pageLabel: "p.8(下)",
          pdfPage: 8,
          src: "assets/slides_hd/ch2b_p008_2.jpg",
          title: "典型环节 5：振荡环节物理机理与质量—弹簧—阻尼建模",
          level: "key",
          explainHtml: R`<p>前面的一阶 RC、液压缸只有一个储能元件，能量只能单向充放，所以响应不会来回摆动。而<strong>振荡环节含有两个独立的储能元件</strong>，当外力激励系统后，能量在两个储能元件之间反复交换（动能 $\leftrightarrow$ 弹性势能），同时被耗能元件（阻尼器）逐步消耗，于是输出表现出<strong>衰减振荡</strong>。</p>
          <p>以图中质量—弹簧—阻尼平移系统为例（外力 $f(t)$ 为输入，质量位移 $y(t)$ 为输出）：隔离质量块 $m$，向下的主动力为 $f(t)$，阻碍运动的弹簧力为 $ky(t)$、阻尼力为 $B\dot y(t)$，由牛顿第二定律列出方程：</p>
          $$m\ddot y(t) + B\dot y(t) + ky(t) = f(t)$$
          <p>在零初始条件下作拉氏变换得 $(ms^2 + Bs + k)Y(s) = F(s)$，于是传递函数为：</p>
          $$\frac{Y(s)}{F(s)} = \frac{1}{ms^2 + Bs + k}$$`
        },
        {
          id: "ch2b-s017",
          pageLabel: "p.9(上)",
          pdfPage: 9,
          src: "assets/slides_hd/ch2b_p009_1.jpg",
          title: "振荡环节电相似系统（RLC）与标准二阶形式",
          level: "key",
          explainHtml: R`<p>串联 RLC 电路（输出取电容端电压 $u_o$）同样包含两个独立储能元件——电感 $L$（磁场能）与电容 $C$（电场能），电阻 $R$ 耗能，是机械质量—弹簧—阻尼系统的电相似模型。</p>
          <p><strong>复阻抗一步推导：</strong></p>
          $$\frac{U_o(s)}{U_i(s)} = \frac{\dfrac{1}{Cs}}{R + Ls + \dfrac{1}{Cs}} = \frac{1}{LCs^2 + RCs + 1}$$
          <p><strong>必须同时掌握振荡环节的两种标准写法：</strong></p>
          <ul>
            <li><strong>固有频率标准型（首一分母，第三章时域指标主用）</strong>：
              $$\frac{Y(s)}{X(s)} = \frac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}$$
              其中 $\omega_n$ 为无阻尼固有角频率（单位 $\text{rad/s}$），$\zeta$（课件本页写作 $\xi$）为无量纲阻尼比。</li>
            <li><strong>时间常数标准型（尾一分母，第五章 Bode 图主用）</strong>：
              $$\frac{Y(s)}{X(s)} = \frac{1}{T^2 s^2 + 2\zeta T s + 1},\qquad T = \frac{1}{\omega_n}$$</li>
          </ul>
          <p>对照 RLC 传函一眼读出：增益 $K=1$，$\omega_n = \dfrac{1}{\sqrt{LC}}$，由 $2\zeta/\omega_n = RC$ 得 $\zeta = \dfrac{R}{2}\sqrt{\dfrac{C}{L}}$。</p>`
        },
        {
          id: "ch2b-s018",
          pageLabel: "p.9(下)",
          pdfPage: 9,
          src: "assets/slides_hd/ch2b_p009_2.jpg",
          title: "机械二阶传函标准化与阻尼比 ζ 的临界分界",
          level: "key",
          explainHtml: R`<p>把机械平移系统 $\dfrac{1}{ms^2+Bs+k}$ 化成固有频率标准型时，分子分母先同除以 $m$，再凑出分子的 $\dfrac{k}{m}=\omega_n^2$：</p>
          $$\frac{Y(s)}{F(s)} = \frac{1}{ms^2+Bs+k} = \frac{1/m}{s^2 + \dfrac{B}{m}s + \dfrac{k}{m}} = \frac{1}{k}\cdot\frac{\dfrac{k}{m}}{s^2 + \dfrac{B}{m}s + \dfrac{k}{m}} = \frac{1}{k}\cdot\frac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}$$
          <p>逐项对比系数得到三个核心参数：</p>
          $$K = \frac{1}{k},\qquad \omega_n = \sqrt{\frac{k}{m}}\,(\text{rad/s}),\qquad \zeta = \frac{B}{2\sqrt{mk}}$$
          <p><strong>为什么 $\zeta = 1$ 是是否产生振荡的分界线？</strong>求解分母特征方程 $s^2 + 2\zeta\omega_n s + \omega_n^2 = 0$ 的判别式 $\Delta = 4\omega_n^2(\zeta^2 - 1)$：</p>
          <ul>
            <li><strong>$0 < \zeta < 1$（欠阻尼）</strong>：$\Delta < 0$，极点为一对共轭复根 $s_{1,2} = -\zeta\omega_n \pm j\omega_n\sqrt{1-\zeta^2}$，存在虚部，因此<strong>产生衰减振荡</strong>，这才是真正意义上的振荡环节。</li>
            <li><strong>$\zeta \ge 1$（临界/过阻尼）</strong>：$\Delta \ge 0$，极点为两个负实根，二阶分母可以彻底拆成<strong>两个串联的一阶惯性环节</strong>，响应不会振荡。</li>
          </ul>`,
          noteHtml: R`<p><strong>高频失分点：</strong>把 $\dfrac{1}{ms^2+Bs+k}$ 标准化时，千万不要漏掉前面那个<strong>静态增益 $K = \dfrac{1}{k}$</strong>（代入 $s=0$ 验算，静力 $F$ 拉弹簧的稳态位移正是 $y=F/k$）。另外，如果机械系统进一步增加弹簧和无质量连接点，阶数会升至三阶，见下方第 08 讲课堂母题演练。</p>`,
          quizIds: ["q-ch2-02"]
        },
        {
          id: "ch2b-s019",
          pageLabel: "p.10(上)",
          pdfPage: 10,
          src: "assets/slides_hd/ch2b_p010_1.jpg",
          title: "典型环节 6：一阶微分环节（比例—微分）与运放电路分析",
          level: "key",
          explainHtml: R`<p>一阶微分环节（又称比例—微分环节）的微分方程与传递函数为：</p>
          $$y(t) = \tau\dot x(t) + x(t) \implies G(s) = \frac{Y(s)}{X(s)} = \tau s + 1$$
          <p>它在数学上是惯性环节 $\dfrac{1}{Ts+1}$ 的分子对应项，在负实轴 $s=-1/\tau$ 处提供一个实零点，等效于比例通道与微分通道并联叠加。</p>
          <p><strong>看下方运放电路如何实现它：</strong>同相端接地，故反相端为虚地（$u_-=0$）。输入侧由电容 $C_0$ 与电阻 $R_0$ 并联构成，因此流入反相端节点的输入总电流分两路：</p>
          $$i_{C0} = C_0\frac{du_i}{dt},\qquad i_{R0} = \frac{u_i}{R_0},\qquad i_i = i_{C0} + i_{R0}$$
          <p>反馈支路为单个电阻 $R_1$，电流 $i_o = \dfrac{0 - u_o}{R_1} = -\dfrac{u_o}{R_1}$。也可以直接用复阻抗一步算：$Z_1(s) = R_0 \parallel \dfrac{1}{C_0 s} = \dfrac{R_0}{C_0 R_0 s + 1}$，$Z_f(s) = R_1$，从而 $\dfrac{U_o}{U_i} = -\dfrac{Z_f}{Z_1} = -\dfrac{R_1}{R_0}(C_0 R_0 s + 1)$。</p>`
        },
        {
          id: "ch2b-s020",
          pageLabel: "p.10(下)",
          pdfPage: 10,
          src: "assets/slides_hd/ch2b_p010_2.jpg",
          title: "运放一阶微分电路推导完结与参数选取",
          level: "normal",
          explainHtml: R`<p>承接上一页电路：由理想运放“虚断”（流入反相引脚电流为零），节点电流守恒给出 $i_o = i_i = i_{C0} + i_{R0}$，即：</p>
          $$C_0\frac{du_i(t)}{dt} + \frac{u_i(t)}{R_0} = -\frac{u_o(t)}{R_1}$$
          <p>零初始条件下作拉氏变换，整理得：</p>
          $$-\frac{U_o(s)}{U_i(s)} = \frac{R_1}{R_0}(C_0 R_0 s + 1)$$
          <p>当选取 $R_1 = R_0$ 并记微分时间常数 $\tau = C_0 R_0$ 时，即得到标准一阶微分环节（带反相负号）：$-\dfrac{U_o(s)}{U_i(s)} = \tau s + 1$。</p>`,
          noteHtml: R`<p>课件首行写“根据克希荷夫第二定律”属于笔误，$i_o = i_{C0}+i_{R0}=i_i$ 是节点电流守恒，应为<strong>基尔霍夫第一定律（KCL）</strong>。另外，$1+\tau s$ 分子阶次高于分母，实际硬件中往往在 $C_0$ 支路再串一个小电阻来限幅高频增益，从而演变成第六章的相位超前校正网络。</p>`
        },
        {
          id: "ch2b-s021",
          pageLabel: "p.11(上)",
          pdfPage: 11,
          src: "assets/slides_hd/ch2b_p011_1.jpg",
          title: "典型环节 7：二阶微分环节",
          level: "normal",
          explainHtml: R`<p>二阶微分环节是振荡环节放在分子上的对应形式，运动方程与传递函数为：</p>
          $$x_c(t) = K\left[\tau^2\frac{d^2 x_r}{dt^2} + 2\zeta\tau\frac{dx_r}{dt} + x_r(t)\right] \implies G(s) = K(\tau^2 s^2 + 2\zeta\tau s + 1)$$
          <p>与二阶振荡环节完全对偶：当 $0<\zeta<1$ 时，分子是一对共轭复零点；当 $\zeta \ge 1$ 时，可分解为两个串联的一阶微分环节。</p>
          <p>由于分子次数高于分母，二阶微分环节不能单独作为物理系统存在，但在 PID 控制器（$K_p + \frac{K_i}{s} + K_d s = \frac{K_d s^2+K_p s+K_i}{s}$）以及复杂串联校正网络中经常作为分子因子出现，用来大幅改善系统的动态品质。</p>`,
          noteHtml: R`<p>课件左下角图例误将时间常数标成了 $T$，实际与上方公式中的 $\tau$ 为同一时间常数。</p>`
        },
        {
          id: "ch2b-s022",
          pageLabel: "p.11(下)",
          pdfPage: 11,
          src: "assets/slides_hd/ch2b_p011_2.jpg",
          title: "典型环节 8：延时环节（纯延迟）及其泰勒线性化近似",
          level: "key",
          explainHtml: R`<p>输入信号经过固定时间 $\tau$ 后<strong>不失真地原样复现</strong>，称为纯延迟（延时/滞后）环节，其时域与复频域关系为：</p>
          $$x_c(t) = x_r(t-\tau) \xrightarrow{\text{拉氏延迟定理}} Y(s) = e^{-\tau s}X(s) \implies G(s) = e^{-\tau s}$$
          <p><strong>为什么要对 $e^{-\tau s}$ 做有理近似？</strong>虽然纯延迟环节本身仍是线性定常环节，但 $e^{-\tau s}$ 是超越函数（展开后有无穷多项），无法直接套用劳斯判据等针对有限阶多项式的代数工具。因此在延迟时间较小、分析低频段（$|\tau s| \ll 1$）时，常在 $s=0$ 处作泰勒展开并截断保留前两项：</p>
          <ul>
            <li><strong>直接展开</strong>：$e^{-\tau s} = 1 - \tau s + \dfrac{\tau^2 s^2}{2!} - \dots \approx 1 - \tau s$（引入一个右半平面零点）；</li>
            <li><strong>写成分母再展开（工程更常用）</strong>：$e^{-\tau s} = \dfrac{1}{e^{\tau s}} = \dfrac{1}{1 + \tau s + \frac{\tau^2 s^2}{2!}+\dots} \approx \dfrac{1}{1+\tau s}$（把小纯延迟近似成一个时间常数为 $\tau$ 的惯性环节，保持 $m\le n$）。</li>
          </ul>`,
          noteHtml: R`<p>这两种泰勒近似都只在 <strong>$|\tau s| \ll 1$</strong>（延迟很小、低频范围）时才有效。到了第五章频域分析中，代入 $s=j\omega$ 得 $e^{-j\omega\tau}$，它的幅值恒为 $1$（$0\,\text{dB}$）、相角精确为 $-\omega\tau$（弧度），此时可以直接精确分析，不需要再做泰勒近似。</p>`
        },
        {
          id: "ch2b-s023",
          pageLabel: "p.12(上)",
          pdfPage: 12,
          src: "assets/slides_hd/ch2b_p012_1.jpg",
          title: "核心概念辨析：延迟环节与惯性环节的本质区别",
          level: "key",
          explainHtml: R`<p>惯性和延迟听起来都有“慢半拍”的意思，但在物理机理和阶跃响应波形上截然不同，对照本页右侧两张阶跃响应图与下方水管例（管长 $l$、流速 $v$，水流到达出口耗时 $\tau = l/v$，故 $Q_c(t)=Q_r(t-\tau)$）一次分清：</p>
          <table class="nice-table">
            <thead><tr><th>比较维度</th><th>惯性环节 $\dfrac{1}{Ts+1}$</th><th>纯延迟环节 $e^{-\tau s}$</th></tr></thead>
            <tbody>
              <tr><td>$t=0^+$ 起始瞬间</td><td><strong>立刻开始有输出</strong>（初始斜率 $1/T > 0$）</td><td>$0 \le t < \tau$ 期间<strong>输出完全为零</strong>（死区等待）</td></tr>
              <tr><td>输出波形形状</td><td>受储能约束呈指数曲线 $1-e^{-t/T}$，波形被平滑改变</td><td>$t=\tau$ 时刻瞬间跳变，<strong>波形与输入完全一致</strong>，只整体右移 $\tau$</td></tr>
              <tr><td>物理成因</td><td>储能元件（电容、弹簧、热容）能量不能突变</td><td>物质或信号在空间传输需要耗时（水管、油管、传送带、通信总线）</td></tr>
            </tbody>
          </table>
          <p>用一句话总结：<strong>惯性是“立刻起动、慢慢追赶（波形变形）”，纯延迟是“先静止死等、到点原样复现（波形不变）”。</strong></p>`
        }
      ]
    },
    {
      id: "u-ch2b-2",
      chapter: "ch2",
      shortTitle: "2.6 函数框图与化简（p.12–24）",
      title: "第二章（4）· 函数框图、等效变换与多输入叠加",
      deck: "ch2b",
      pptLabel: "2-2传递函数(1).pdf（p.12下–24上，24页）",
      replayLabel: "第 08–09 讲（10-12、10-14）",
      slides: [
        {
          id: "ch2b-s024",
          pageLabel: "p.12(下)",
          pdfPage: 12,
          src: "assets/slides_hd/ch2b_p012_2.jpg",
          title: "§2-4 系统框图概述：结构框图与函数框图的区别",
          level: "normal",
          explainHtml: R`<p>复杂控制系统由许多环节交织组成，只看一堆联立微分方程很难直观把握信号怎么流动、反馈接在哪里。框图用图形把每个环节的功能和信号流向清晰画出来，分为两类：</p>
          <ul>
            <li><strong>结构框图</strong>：方框里写的是元件的名称或物理功能（如“控制器”“测量元件”），主要用于定性说明系统的组成和工作原理（第一章的恒温箱、节气门框图都属于这类）。</li>
            <li><strong>函数框图</strong>：方框里直接填入每个环节的<strong>传递函数 $G(s)$</strong>，连线箭头标出拉氏变换后的变量 $X_r(s), X_c(s)$。它既是结构图又是数学方程组，可以直接通过图上变换算出整个系统的总传递函数。</li>
          </ul>`
        },
        {
          id: "ch2b-s025",
          pageLabel: "p.13(上)",
          pdfPage: 13,
          src: "assets/slides_hd/ch2b_p013_1.jpg",
          title: "函数框图基本要素（一）：框图单元与比较点",
          level: "normal",
          explainHtml: R`<p>函数框图只用四种最简单的图形符号就能画出任何线性系统，本页先看前两种：</p>
          <ul>
            <li><strong>框图单元（方框）</strong>：代表单向的乘法运算 $Y(s)=G(s)X(s)$。箭头的方向由环节的物理因果决定，只能顺着箭头乘，不能逆向倒推。</li>
            <li><strong>比较点（求和点，圆圈打叉）</strong>：对两路或多路输入信号做代数加减，如 $E(s)=X_i(s)-X_F(s)$。画比较点须遵守三条规矩：① <strong>相加减的所有信号必须具有相同量纲</strong>；② 允许有多个输入，但<strong>输出唯一</strong>；③ 每路输入箭头旁必须清楚标出 <code>+</code> 或 <code>-</code> 号（切勿漏标负反馈的 <code>-</code> 号）。</li>
          </ul>`
        },
        {
          id: "ch2b-s026",
          pageLabel: "p.13(下)",
          pdfPage: 13,
          src: "assets/slides_hd/ch2b_p013_2.jpg",
          title: "函数框图基本要素（二）：引出点与 RC 电路闭环框图示例",
          level: "normal",
          explainHtml: R`<p><strong>引出点（分支点）</strong>表示把同一根信号线上的信号无损复制引出到别处（类似理想电压表测量，不抽走电流，也不改变原信号大小），因此<strong>同一引出点引出的各支路信号大小与物理性质完全一致</strong>。一个闭环系统至少包含一个引出点和一个比较点。</p>
          <p><strong>看懂底部 RC 电路的函数框图：</strong>前面 p.5 我们直接算了 RC 传函 $\dfrac{1}{RCs+1}$，这里展示如何按物理因果把它画成框图——先算电阻两端电压 $U(s)=U_i(s)-U_o(s)$（比较点），经电阻得到电流 $I(s)=\dfrac{1}{R}U(s)$（方框 $\frac{1}{R}$），电流对电容充电得到输出电压 $U_o(s)=\dfrac{1}{Cs}I(s)$（方框 $\frac{1}{Cs}$），再把 $U_o(s)$ 从引出点引回比较点作负反馈。按闭环公式一验算：$\dfrac{\frac{1}{RCs}}{1+\frac{1}{RCs}}=\dfrac{1}{RCs+1}$，严丝合缝。</p>`
        },
        {
          id: "ch2b-s027",
          pageLabel: "p.14(上)",
          pdfPage: 14,
          src: "assets/slides_hd/ch2b_p014_1.jpg",
          title: "基本连接方式 1：串联连接与“无负载效应”前提",
          level: "normal",
          explainHtml: R`<p>前一个环节的输出直接作为后一个环节的输入（$X_2=Y_1=G_1X_1$，$Y_2=G_2X_2=G_1G_2X_1$），称为串联连接。推广到 $n$ 个环节串联，总传递函数等于各环节传递函数的乘积：</p>
          $$G(s) = \prod_{i=1}^{n} G_i(s)$$
          <p>特别注意红字前提：<strong>必须在各环节之间无负载效应的前提下</strong>，串联才等于各自孤立传函的直接相乘。</p>`,
          teacher: [
            {
              time: "第08讲 43:45–51:46",
              text: R`戴老师说明：本课程后续给出的标准函数框图题目，一般都已默认前后级隔离、<strong>不考虑负载效应</strong>，可直接按串联相乘化简；但在自己对真实物理电路建数学模型时，必须先检查是否存在负载效应。`
            }
          ]
        },
        {
          id: "ch2b-s028",
          pageLabel: "p.14(下)",
          pdfPage: 14,
          src: "assets/slides_hd/ch2b_p014_2.jpg",
          title: "负载效应反例引入：独立分压电路与独立 RC 电路",
          level: "brief",
          explainHtml: R`<p>概念铺垫页（了解负载效应物理含义即可，考试框图化简不考此类电路耦合推导）。本页先分别列出两个空载独立电路的传函：电阻分压器 $G_1(s)=k=\dfrac{R_2}{R_1+R_2}$ 与一阶 RC 电路 $G_2(s)=\dfrac{1}{RCs+1}$，下一页展示两者直接相连时的变化。</p>`
        },
        {
          id: "ch2b-s029",
          pageLabel: "p.15(上)",
          pdfPage: 15,
          src: "assets/slides_hd/ch2b_p015_1.jpg",
          title: "负载效应机理：为何两级电路直接串联不等于 G1·G2",
          level: "brief",
          explainHtml: R`<p>概念理解页（记住结论与消除办法即可）。把 RC 挂到分压电阻 $R_2$ 两端后，后级会从分压点吸走电流，破坏了前级的空载分压状态——用戴维南等效一眼看清：前级等效开路电压仍为 $kU_{i1}$，但带有等效内阻 $R_1\parallel R_2$，因此电容看到的总电阻变为 $R_1\parallel R_2 + R$，时间常数拉长为 $T=(R_1\parallel R_2+R)C$，导致 $G(s)=\dfrac{k}{Ts+1} \ne G_1(s)G_2(s)$。工程上可通过降低前级输出阻抗、提高后级输入阻抗，或在中间插入运放电压跟随器隔离来消除负载效应。</p>`
        },
        {
          id: "ch2b-s030",
          pageLabel: "p.15(下)",
          pdfPage: 15,
          src: "assets/slides_hd/ch2b_p015_2.jpg",
          title: "基本连接方式 2：并联连接",
          level: "normal",
          explainHtml: R`<p>几个环节从同一个引出点获得完全相同的输入信号 $X(s)$，各自输出再在比较点相加或相减，称为并联连接。因为 $Y(s)=Y_1(s)\pm Y_2(s)=G_1(s)X(s)\pm G_2(s)X(s)$，推广到 $n$ 条支路并联，总传递函数为各支路传递函数的代数和：</p>
          $$G(s) = \sum_{i=1}^{n} \pm G_i(s)$$
          <p>合并并联支路时，正负号严格跟随各支路进入比较点处的 <code>+</code>、<code>-</code> 标识。</p>`,
          noteHtml: R`<p>本页插图有一处小印刷笔误：下方 $G_2(s)$ 的输出箭头误标成了 $Y_1(s)$，应为 $Y_2(s)$（下方代数推导过程已正确按 $Y_2(s)$ 书写）。</p>`
        },
        {
          id: "ch2b-s031",
          pageLabel: "p.16(上)",
          pdfPage: 16,
          src: "assets/slides_hd/ch2b_p016_1.jpg",
          title: "基本连接方式 3：反馈连接与正、负反馈辨别",
          level: "key",
          explainHtml: R`<p>把系统或某一部分的输出 $Y(s)$ 引出，经过反馈通道 $H(s)$ 产生反馈量 $X_1(s)$ 送回输入端比较点，就构成了反馈连接（闭环回路）。</p>
          <p><strong>正反馈与负反馈只看比较点处的符号：</strong></p>
          <ul>
            <li>反馈量进入比较点标 <code>+</code>（与参考输入相加），称为<strong>正反馈</strong>；</li>
            <li>反馈量进入比较点标 <code>-</code>（从参考输入中减去），称为<strong>负反馈</strong>。</li>
          </ul>
          <p>自动控制系统主体均采用负反馈，以偏差 $E(s)=X(s)-X_1(s)$ 驱动前向通道纠偏；但复杂多环系统的局部内环中完全可能出现正反馈（例如本节后面 p.20 下的交叉框图例题），画图和化简时必须逐个盯紧符号。</p>`
        },
        {
          id: "ch2b-s032",
          pageLabel: "p.16(下)",
          pdfPage: 16,
          src: "assets/slides_hd/ch2b_p016_2.jpg",
          title: "闭环传函推导与必分清的三个传递函数（前向、开环、闭环）",
          level: "key",
          explainHtml: R`<p>对标准负反馈闭环系统，按信号流向列出三条基本代数关系：</p>
          $$E(s) = X(s) - X_1(s),\qquad X_1(s) = Y(s)H(s),\qquad Y(s) = G(s)E(s)$$
          <p>把 $E(s)=Y(s)/G(s)$ 与 $X_1(s)=Y(s)H(s)$ 代入第一式整理，立刻得到全课使用频率最高的闭环公式：</p>
          $$\frac{Y(s)}{X(s)} = \frac{G(s)}{1 + G(s)H(s)}\quad\text{（负反馈分母为加）}$$
          <p>如果是<strong>正反馈</strong>（$E=X+X_1$），则闭环传递函数分母变为减号：$\dfrac{Y(s)}{X(s)} = \dfrac{G(s)}{1 - G(s)H(s)}$。同时顺手记住<strong>偏差传递函数</strong>（第三章算稳态误差必用）：$\dfrac{E(s)}{X(s)} = \dfrac{1}{1 + G(s)H(s)}$。</p>
          <p><strong>以下三个名词贯穿整门课程，必须一眼分清：</strong></p>
          <table class="nice-table">
            <thead><tr><th>名称</th><th>公式</th><th>准确含义</th></tr></thead>
            <tbody>
              <tr><td>前向通道传递函数</td><td>$\dfrac{Y(s)}{E(s)} = G(s)$</td><td>从比较点后到输出端的前向乘积</td></tr>
              <tr><td><strong>系统开环传递函数</strong></td><td>$\dfrac{X_1(s)}{E(s)} = G(s)H(s)$</td><td>将闭环在主比较点前断开后，<strong>绕回路一整圈</strong>的乘积（又称环路传函）</td></tr>
              <tr><td>系统闭环传递函数</td><td>$\dfrac{Y(s)}{X(s)} = \dfrac{G(s)}{1\pm G(s)H(s)}$</td><td>给定输入到最终输出的整体闭环关系</td></tr>
            </tbody>
          </table>`,
          teacher: [
            {
              time: "第08讲 54:33–57:08",
              text: R`戴老师反复提醒：“<strong>系统的开环传递函数 $G(s)H(s)$ 是指闭环控制系统把主反馈在比较点前断开后，整个回路上所有环节的传递函数乘积</strong>；千万不要望文生义理解成‘开环系统的传递函数’。”`
            }
          ]
        },
        {
          id: "ch2b-s033",
          pageLabel: "p.17(上)",
          pdfPage: 17,
          src: "assets/slides_hd/ch2b_p017_1.jpg",
          title: "单位反馈系统、闭环特征方程与画函数框图三步法",
          level: "key",
          explainHtml: R`<p><strong>单位反馈系统：</strong>当反馈通道 $H(s)=1$（反馈线直接连回比较点，无其他环节）时，前向传递函数与开环传递函数相等，均为 $G(s)$，闭环传递函数简化为 $\dfrac{Y(s)}{X(s)} = \dfrac{G(s)}{1+G(s)}$。</p>
          <p><strong>闭环特征方程：</strong>令闭环传递函数的分母为零，即：</p>
          $$1 + G(s)H(s) = 0 \quad (\text{单位反馈为 } 1 + G(s) = 0)$$
          <p>通分去分母后得到关于 $s$ 的多项式方程，它的根就是系统的<strong>闭环极点</strong>，直接决定整个闭环系统是否稳定以及过渡过程长什么样（第三章劳斯判据、第五章奈奎斯特判据全部围绕这个方程展开）。</p>
          <p><strong>从物理系统画函数框图的通用三步法（建模大题标准动作）：</strong></p>
          <ol>
            <li><strong>逐元件列方程</strong>：认清每个部件的物理因果（谁是输入、谁是输出），分别写出时域特性方程；</li>
            <li><strong>转 $s$ 域画单元</strong>：零初始条件下对每个方程做拉氏变换，写成“输出 = 传函 $\times$ 输入”的方框单元（遇到两个量相减先画比较点）；</li>
            <li><strong>按同名变量连线</strong>：把前一个方框的输出变量接到下一个方框对应的同名输入端，同一变量需要送往多处时用引出点分线，即拼出完整函数框图。</li>
          </ol>`
        },
        {
          id: "ch2b-s034",
          pageLabel: "p.17(下)",
          pdfPage: 17,
          src: "assets/slides_hd/ch2b_p017_2.jpg",
          title: "综合示范引入：电子节气门角位移随动系统",
          level: "brief",
          explainHtml: R`<p>案例引入页，复现第一章与 2-1 的电子节气门物理原理图（输入/输出电位器、放大器 $K_1$、电枢控制直流电机、两级齿轮减速机构、节气门活瓣）。接下来 5 页按刚讲的三步法，一步一步把它画成完整的函数框图。</p>`
        },
        {
          id: "ch2b-s035",
          pageLabel: "p.18(上)",
          pdfPage: 18,
          src: "assets/slides_hd/ch2b_p018_1.jpg",
          title: "节气门框图分步（1–3a）：比较点、放大器与电枢回路",
          level: "normal",
          explainHtml: R`<p>从左往右逐个环节写出拉氏方程并画出对应框图单元：</p>
          <ol>
            <li><strong>偏差测量装置（比较环节）</strong>：$e = e_r - e_c \implies E(s) = E_r(s) - E_c(s)$，对应一个 <code>+</code>/<code>-</code> 比较点。</li>
            <li><strong>放大器</strong>：$e_a = k_1 e \implies E_a(s) = k_1 E(s)$，对应比例环节方框 $K_1$。</li>
            <li><strong>电动机 a（电枢电路平衡）</strong>：外加电枢电压 $e_a$ 克服电枢电阻压降 $R_a i_a$、电感压降 $L_a \frac{di_a}{dt}$ 和转子旋转感应出的反电动势 $e_f$（图中亦标为 $e_m$），零初值拉氏变换得：
              $$(L_a s + R_a)I_a(s) = E_a(s) - E_f(s)$$</li>
          </ol>`
        },
        {
          id: "ch2b-s036",
          pageLabel: "p.18(下)",
          pdfPage: 18,
          src: "assets/slides_hd/ch2b_p018_2.jpg",
          title: "节气门框图分步（3a–3b）：电枢惯性块与电磁转矩机械平衡",
          level: "normal",
          explainHtml: R`<p>把上一页电枢方程整理成因果清晰的尾一惯性环节：</p>
          $$\frac{I_a(s)}{E_a(s) - E_f(s)} = \frac{1/R_a}{\dfrac{L_a}{R_a}s + 1} = \frac{1/R_a}{T_l s + 1}$$
          <p>其中 $T_l = L_a/R_a$ 为电枢电气时间常数。注意输入是电压差 $E_a - E_f$，所以该方框前面要配一个内部比较点，用 $E_a$ 减去反电动势 $E_f$。</p>
          <p>接着写<strong>3b 电磁转矩与机械轴平衡</strong>：前面已把多级齿轮与活瓣的惯量和阻尼全部折算到电机轴上得到 $J_{eq}, f_{eq}$（简记为 $J, f$，忽略外负载转矩 $T_L=0$），由电磁转矩 $T = k_T i_a$ 得：</p>
          $$J_{eq}\frac{d^2\theta}{dt^2} + f_{eq}\frac{d\theta}{dt} = k_T i_a \xrightarrow{\text{零初值拉氏变换}} (Js^2 + fs)\Theta(s) = k_T I_a(s)$$`
        },
        {
          id: "ch2b-s037",
          pageLabel: "p.19(上)",
          pdfPage: 19,
          src: "assets/slides_hd/ch2b_p019_1.jpg",
          title: "节气门框图分步（3b–3c）：直流电机内部的反电动势负反馈环",
          level: "key",
          explainHtml: R`<p>从上一页机械平衡方程解出电枢电流到电机转角 $\Theta(s)$ 的传递函数，并化为尾一标准形式：</p>
          $$\frac{\Theta(s)}{I_a(s)} = \frac{k_T}{s(Js+f)} = \frac{k_T/f}{s\left(\dfrac{J}{f}s+1\right)} = \frac{k_T/f}{s(T_m s + 1)}$$
          <p>其中 $T_m = J/f$ 为机电时间常数。可以看到，由电流到转角本质上是一个<strong>积分环节 $\frac{1}{s}$ 串联一阶惯性环节 $\frac{1}{T_m s+1}$</strong>（多出来的 $1/s$ 来自转速积分成转角）。</p>
          <p>再看<strong>3c 电枢反电动势</strong>：线圈切割磁感线产生与转速成正比的反电势 $e_f = k_f\dfrac{d\theta}{dt} \implies \dfrac{E_f(s)}{\Theta(s)} = k_f s$。把 $E_f(s)$ 接回电枢输入比较点的负端，就拼出了页底的直流电机内部函数框图。</p>
          <p><strong>物理洞察：</strong>直流电机内部天然存在一条<strong>反电动势速度负反馈内环</strong>——电机越转越快 $\to$ 反电动势 $E_f$ 越大 $\to$ 净电压 $E_a - E_f$ 减小 $\to$ 电流和转矩自动回落，最终稳定在平衡转速上而不会无限加速。这比纯写微分方程直观得多。</p>`,
          noteHtml: R`<p>课件文字有两处小错别字：“传递环数”应为“传递函数”，“反电势时间”应为“反电势之间”；系数 $k_T$ 与 $k_t$ 指同一电磁转矩系数。</p>`
        },
        {
          id: "ch2b-s038",
          pageLabel: "p.19(下)",
          pdfPage: 19,
          src: "assets/slides_hd/ch2b_p019_2.jpg",
          title: "节气门框图分步（4–5）：减速器与反馈检测（含课件标反勘误）",
          level: "normal",
          explainHtml: R`<p>最后补上电机轴之后的机械传动与位置检测两个纯比例环节：</p>
          <ul>
            <li><strong>4）减速器</strong>：$\theta_c = k_N \theta \implies \Theta_c(s) = k_N\Theta(s)$，方框内填总传动比 $k_N$（齿轮的惯量与阻尼已提前折算进 $J, f$，所以此处只剩角位移比例关系）。</li>
            <li><strong>5）负载角位移检测反馈（输出电位器）</strong>：$e_c = k_c \theta_c \implies E_c(s) = k_c \Theta_c(s)$，把活瓣转角 $\theta_c$ 转换为与给定电压同量纲的反馈电压 $e_c$。</li>
          </ul>`,
          noteHtml: R`<p><strong>课件图面勘误（本页最下方反馈小图）：</strong>该小图箭头从右指向左，按上方公式 $E_c(s)=k_c\Theta_c(s)$，输入应是 $\Theta_c(s)$、输出应是 $E_c(s)$，但图中左右两个变量标签正好<strong>标反了</strong>。正确标法应为：右侧输入箭头标 $\Theta_c(s)$，经过 $k_c$ 后左侧输出箭头标 $E_c(s)$。</p>`
        },
        {
          id: "ch2b-s039",
          pageLabel: "p.20(上)",
          pdfPage: 20,
          src: "assets/slides_hd/ch2b_p020_1.jpg",
          title: "电子节气门完整函数框图拼装与双闭环校验",
          level: "key",
          explainHtml: R`<p>将前面 5 个部件按同名变量首尾相连，便得到整套电子节气门系统的完整函数框图：最外层是电位器 $k_c$ 构成的<strong>位置负反馈大闭环</strong>，内部嵌套着直流电机自身的<strong>反电动势负反馈内环</strong>。</p>
          <p><strong>感受框图化简的威力（两行直接验算 2-1 的三阶模型）：</strong></p>
          <ol>
            <li>先消去直流电机内部负反馈环（前向 $G_m = \dfrac{k_T/R_a f}{s(T_l s+1)(T_m s+1)} = \dfrac{k_T}{s(L_a s+R_a)(Js+f)}$，反馈 $H_m = k_f s$）：
              $$G_{\text{电机}}(s) = \frac{\Theta(s)}{E_a(s)} = \frac{G_m}{1 + G_m H_m} = \frac{k_T}{s\big[(L_a s+R_a)(Js+f) + k_T k_f\big]}$$</li>
            <li>再串联放大器 $K_1$、减速器 $k_N$，最后与外层反馈 $k_c$ 套闭环公式 $\dfrac{G}{1+G k_c}$，立刻得到与 2-1 时域消元完全一致的三阶闭环传递函数，省去了大量繁琐的微分方程代换。</li>
          </ol>`,
          noteHtml: R`<p>本页最下方 <code>k_c</code> 方框上方承袭了 p.19 下的复制粘贴错误（左右把 $\Theta_c(s)$ 与 $E_c(s)$ 标反了），但左端送入主比较点处正确标为 $E_c(s)$。考试自己作图时务必保证右进标 $\Theta_c(s)$、左出标 $E_c(s)$。</p>`,
          teacher: [
            {
              time: "第08讲 83:40–85:54",
              text: R`讲完本页后，戴老师布置了两道补充大题（复杂电路系统、两质量块机械系统），明确要求完整练习<strong>“列物理方程 $\to$ 画函数框图 $\to$ 化简求传递函数”</strong>这一考试核心套路。`,
              audio: "../核对资料/1951794_5020-5154.mp3"
            }
          ]
        },
        {
          id: "ch2b-s040",
          pageLabel: "p.20(下)",
          pdfPage: 20,
          src: "assets/slides_hd/ch2b_p020_2.jpg",
          title: "系统框图简化的引入：交叉嵌套回路为何不能直接套闭环公式",
          level: "normal",
          explainHtml: R`<p>前面的电子节气门虽然有两个环，但小环完全包在大环里面（互不交叉），由内向外直接套两次 $\dfrac{G}{1+GH}$ 就结束了。</p>
          <p>现在观察本页这张三回路框图：前向通道为 $G_1\to G_2\to G_3$，外环为单位负反馈（<code>-</code>），下方反馈 $H_1$ 从 $G_2$ 后引出以<strong>正反馈（<code>+</code>）</strong>接回 $G_1$ 前，上方反馈 $H_2$ 从 $G_3$ 后引出以负反馈（<code>-</code>）接回 $G_1$ 与 $G_2$ 之间。因为 $H_2$ 的比较点插在了 $H_1$ 环内部，而 $H_1$ 的引出点又插在了 $H_2$ 环内部，两个环<strong>互相交叉缠绕</strong>，无法直接套用单环闭环公式，因此必须学习接下来的框图等效移动法则（或使用代数设变量消元法）。</p>`
        },
        {
          id: "ch2b-s041",
          pageLabel: "p.21(上)",
          pdfPage: 21,
          src: "assets/slides_hd/ch2b_p021_1.jpg",
          title: "等效变换法则 1：引出点的前移与后移（信号守恒推导）",
          level: "key",
          explainHtml: R`<p>框图等效变换不需要死背口诀，只要紧扣<strong>唯一底线：移动前后，主路和支路上的每一个信号表达式完全不变</strong>，3 秒就能自己推出来：</p>
          <ul>
            <li><strong>引出点后移（从 $G$ 前顺箭头移到 $G$ 后）</strong>：移动前，支路引出的信号是 $R(s)$。移到 $G(s)$ 后面后，主路已经变成 $C(s)=G(s)R(s)$（多乘了一次 $G$）。为了抵消掉多出来的 $G$、让支路依然得到 $R(s)$，必须在支路上串联补偿<strong>$\dfrac{1}{G(s)}$</strong>（验证：$G(s)R(s)\cdot\dfrac{1}{G(s)} = R(s)$）。</li>
            <li><strong>引出点前移（从 $G$ 后逆箭头移到 $G$ 前）</strong>：移动前，支路引出的是 $C(s)=G(s)R(s)$。移到 $G(s)$ 前面后，主路只有 $R(s)$（少乘了一次 $G$）。为了让支路依然拿到 $C(s)$，必须在支路上串联补偿<strong>$G(s)$</strong>。</li>
          </ul>
          <p>快速自检规律：引出点跨过 $G$ 时<strong>“顺箭头除 $G$，逆箭头乘 $G$”</strong>。</p>`
        },
        {
          id: "ch2b-s042",
          pageLabel: "p.21(下)",
          pdfPage: 21,
          src: "assets/slides_hd/ch2b_p021_2.jpg",
          title: "等效变换法则 2：比较点的前移与后移（乘法分配律推导）",
          level: "key",
          explainHtml: R`<p>比较点移动的补偿规律与引出点正好相反，本质就是初中的乘法分配律：</p>
          <ul>
            <li><strong>比较点后移（从 $G$ 前顺箭头移到 $G$ 后）</strong>：移动前输出为 $C=(R_1-R_2)G = R_1G - R_2G$。把比较点搬到 $G$ 后面后，$R_1$ 已经乘了 $G$，但侧路进来的 $R_2$ 还没经过 $G$，所以必须在侧路 $R_2$ 上补乘<strong>$G(s)$</strong>。</li>
            <li><strong>比较点前移（从 $G$ 后逆箭头移到 $G$ 前）</strong>：移动前输出为 $C = R_1G - R_2 = \left(R_1 - \dfrac{R_2}{G}\right)G$。把比较点搬到 $G$ 前面后，侧路 $R_2$ 会被迫多经过一次 $G$，所以必须提前在侧路 $R_2$ 上补乘<strong>$\dfrac{1}{G(s)}$</strong>。</li>
          </ul>
          <table class="nice-table">
            <thead><tr><th>移动对象与方向</th><th>旁支路串联补偿</th><th>代数校验式</th></tr></thead>
            <tbody>
              <tr><td>引出点后移（$G$ 前 $\to G$ 后）</td><td>$\dfrac{1}{G(s)}$</td><td>$G(s)R(s)\cdot\dfrac{1}{G(s)} = R(s)$</td></tr>
              <tr><td>引出点前移（$G$ 后 $\to G$ 前）</td><td>$G(s)$</td><td>$R(s)\cdot G(s) = C(s)$</td></tr>
              <tr><td>比较点后移（$G$ 前 $\to G$ 后）</td><td>$G(s)$</td><td>$(R_1-R_2)G = R_1G - R_2G$</td></tr>
              <tr><td>比较点前移（$G$ 后 $\to G$ 前）</td><td>$\dfrac{1}{G(s)}$</td><td>$R_1G - R_2 = \left(R_1 - \dfrac{R_2}{G}\right)G$</td></tr>
            </tbody>
          </table>`,
          noteHtml: R`<p>切勿把“引出点越过比较点”或“比较点越过引出点”当成直接互换——二者不能无补偿直接跨过；遇到相邻的引出点与比较点阻碍化简时，通常优先跨过方框 $G$ 移动。</p>`
        },
        {
          id: "ch2b-s043",
          pageLabel: "p.22(上)",
          pdfPage: 22,
          src: "assets/slides_hd/ch2b_p022_1.jpg",
          title: "等效变换法则 3：比较点交换、两大总原则与交叉框图起手",
          level: "key",
          explainHtml: R`<p><strong>相邻比较点交换：</strong>因为 $(A-B)-C = (A-C)-B$，只要两个相邻比较点之间<strong>既没有方框、也没有引出点</strong>，就可以随意交换先后顺序，或合并为一个多输入比较点（注意每路输入自带的 <code>+</code>/<code>-</code> 符号必须跟着支路一起走，绝不能改动）。</p>
          <p><strong>检验任何框图变换是否正确的两条总原则（课件红字）：</strong></p>
          <ol>
            <li>变换前后，<strong>前向通道传递函数的乘积保持不变</strong>；</li>
            <li>变换前后，<strong>每一个反馈回路的传递函数乘积保持不变</strong>。</li>
          </ol>
          <p><strong>回到交叉框图例题（第 1 步解套思路）：</strong>下方框图中比较点 $F_3$ 夹在 $G_1$ 与 $G_2$ 中间，造成 $H_1$、$H_2$ 交叉。为了拆开交叉，把比较点 $F_3$ <strong>向左前移越过 $G_1$</strong> 到 $F_2$ 右侧——按照“比较点前移补 $\frac{1}{G}$”，在 $H_2(s)$ 支路上串入 $\dfrac{1}{G_1(s)}$ 即可（立刻验证回路乘积：原 $H_2$ 环为 $G_2 G_3 H_2$，前移后环内多了 $G_1$ 同时反馈多了 $1/G_1$，乘积仍是 $G_2 G_3 H_2$，守恒）。</p>`,
          teacher: [
            {
              time: "第09讲 04:43–06:11",
              text: R`戴老师说明不需要死背教材 P33 整张变换表，只要掌握基本移点推导并随时用“<strong>前向乘积不变、各回路乘积不变</strong>”检验，就不会变形出错。`
            }
          ]
        },
        {
          id: "ch2b-s044",
          pageLabel: "p.22(下)",
          pdfPage: 22,
          src: "assets/slides_hd/ch2b_p022_2.jpg",
          title: "交叉框图化简（步骤 2–3）：相加点前移与交换（含重要符号勘误）",
          level: "key",
          explainHtml: R`<p>对照本页上下两张图看清解套全过程：</p>
          <ol>
            <li><strong>上图（完成 $F_3$ 前移越过 $G_1$）</strong>：$H_2$ 支路多出补偿块 $\dfrac{1}{G_1(s)}$ 后接入 $F_3'$（负号 <code>-</code>）；左侧 $F_2$ 仍接 $H_1(s)$（正号 <code>+</code>）。此时 $F_2$ 与 $F_3'$ 紧挨着，中间无方框无引出点，正好可以交换。</li>
            <li><strong>下图（交换 $F_2$ 与 $F_3'$）</strong>：将 $F_2$（接 $H_1$）移到靠右内侧、将 $F_3'$（接 $\frac{H_2}{G_1}$）移到靠左外侧。交换完毕后，原先互相交叉的两个环就彻底解套成了三层“大套中、中套小”的规范嵌套闭环：最内层是 $G_1 G_2$ 与 $H_1$，中间层包住 $G_3$ 与 $\frac{H_2}{G_1}$，最外层是单位负反馈。</li>
          </ol>`,
          noteHtml: R`<p><strong>重要课件符号勘误（请仔细核对本页下图）：</strong>在原图（p.20下、p.22上）及本页上图中，反馈支路 $H_1(s)$ 接入比较点 $F_2$ 的符号一直是<strong>正号 <code>+</code>（正反馈）</strong>。但本页下图做“相加点交换”时，课件把 $H_1(s)$ 接入比较点的符号<strong>误印成了负号 <code>-</code></strong>（并且这个笔误延续到了下一页 p.23上 的两个中间方框分母里），直到 p.23下 才恢复回正确的正反馈项 <code>- G_1 G_2 H_1</code>。交换相加点时只换位置，绝对不能改支路正负号。</p>`
        },
        {
          id: "ch2b-s045",
          pageLabel: "p.23(上)",
          pdfPage: 23,
          src: "assets/slides_hd/ch2b_p023_1.jpg",
          title: "交叉框图化简（步骤 4–5）：由内向外消环＋节点设变量保底法",
          level: "key",
          explainHtml: R`<p>修正上一页 $H_1$ 的符号（保持原图 $H_1$ 为<strong>正反馈 <code>+</code></strong>，$H_2/G_1$ 为负反馈 <code>-</code>），由内向外逐层消去反馈回路：</p>
          <ol>
            <li><strong>消最内层正反馈环（前向 $G_1 G_2$，正反馈 $H_1$）</strong>：
              $$G_{\text{内1}} = \frac{G_1 G_2}{1 - G_1 G_2 H_1}$$</li>
            <li><strong>串上 $G_3$ 再消中间层负反馈环（反馈 $\dfrac{H_2}{G_1}$）</strong>：分子为 $G_{\text{内1}}G_3$，分母 $1 + G_{\text{内1}}G_3\cdot\dfrac{H_2}{G_1}$ 中 $G_1$ 恰好约消，上下同乘 $(1-G_1G_2H_1)$ 得：
              $$G_{\text{内2}} = \frac{G_1 G_2 G_3}{1 - G_1 G_2 H_1 + G_2 G_3 H_2}$$</li>
            <li><strong>最后消最外层单位负反馈</strong>：套 $\dfrac{G_{\text{内2}}}{1 + G_{\text{内2}}}$，分母加上分子 $G_1G_2G_3$，即得下一页 p.23下 顶部结果。</li>
          </ol>
          <p><strong>考场保底通用解法——“节点设中间变量代数消元法”（免画 5 遍草图）：</strong>遇到复杂交叉框图如果拿不准怎么移点，直接回原图（p.20下）设 $G_2$ 输出为中间变量 $X_2$（于是 $C = G_3 X_2$），顺箭头写两行线性方程：</p>
          $$U_1 = R - C + H_1 X_2,\qquad X_2 = G_2(G_1 U_1 - H_2 C)$$
          <p>将 $U_1$ 代入第二式，两边同乘 $G_3$（并用 $G_3 X_2 = C$ 消去 $X_2$）：</p>
          $$C = G_1 G_2 G_3(R - C) + G_1 G_2 H_1 C - G_2 G_3 H_2 C \implies \frac{C(s)}{R(s)} = \frac{G_1 G_2 G_3}{1 - G_1 G_2 H_1 + G_2 G_3 H_2 + G_1 G_2 G_3}$$
          <p>全程只需两行方程、无需记任何移点表，且对多输入扰动框图同样适用，考场极其稳妥。</p>`,
          noteHtml: R`<p><strong>承接 p.22下 勘误：</strong>本页两个中间方框的分母均印作 <code>1 + G_1(s)G_2(s)H_1(s)</code>，这是沿用了上一页把 $H_1$ 误改成负反馈的笔误；按原题 $H_1$ 正反馈，这两处均应为 <code>1 - G_1(s)G_2(s)H_1(s)</code>，这样才与下一页 p.23下 最终分母中的 <code>- G_1 G_2 H_1</code> 前后一致。</p>`
        },
        {
          id: "ch2b-s046",
          pageLabel: "p.23(下)",
          pdfPage: 23,
          src: "assets/slides_hd/ch2b_p023_2.jpg",
          title: "交叉例题最终结果与单前向通道快捷公式（注意适用边界）",
          level: "key",
          explainHtml: R`<p>顶部给出了交叉框图化简的最终正确闭环传函：</p>
          $$\frac{C(s)}{R(s)} = \frac{G_1(s)G_2(s)G_3(s)}{1 - G_1(s)G_2(s)H_1(s) + G_2(s)G_3(s)H_2(s) + G_1(s)G_2(s)G_3(s)}$$
          <p>观察分子与分母的结构，便引出了本页红字总结的<strong>多回路快捷公式</strong>（实质是梅森增益公式在最常见单通道结构下的特例）：</p>
          $$\frac{C(s)}{R(s)} = \frac{\text{前向通道传递函数的乘积}}{1 - \sum(\text{每一回路传递函数的乘积})}$$
          <p><strong>符号记法：</strong>求和式里，<strong>负反馈回路取负号</strong>（经前面 <code>1 -</code> 变成 <code>+</code> 项），<strong>正反馈回路取正号</strong>（经前面 <code>1 -</code> 变成 <code>-</code> 项）。套用核对本例：唯一前向通道 $G_1G_2G_3$；三条回路都经过公共方框 $G_2$——$H_1$ 正反馈（分母写 $-G_1G_2H_1$）、$H_2$ 负反馈（分母写 $+G_2G_3H_2$）、外环单位负反馈（分母写 $+G_1G_2G_3$），一眼吻合。</p>`,
          noteHtml: R`<p><strong>务必严守两条使用前提：</strong>① 必须只有<strong>一条前向通道</strong>；② 所有反馈回路必须<strong>两两存在公共方框（不存在互不接触的两个独立回路）</strong>。一旦图中存在两个完全不相交的局部回路 $L_1, L_2$，分母就会多出交叉乘积项 $+L_1L_2$，此时直接套用本页公式会漏项出错，必须老老实实逐层化简或用节点方程法。此外，<strong>本课程不考信号流图和一般梅森公式</strong>（第 01 讲已明确划除）。</p>`
        },
        {
          id: "ch2b-s047",
          pageLabel: "p.24(上)",
          pdfPage: 24,
          src: "assets/slides_hd/ch2b_p024_1.jpg",
          title: "例 2-15 多回路求解 ＋ 课堂核心拓展：多输入（给定＋扰动）叠加原理",
          level: "key",
          explainHtml: R`<p><strong>一、本页例 2-15 精讲（两种方法互验）：</strong></p>
          <ul>
            <li><strong>快捷公式法</strong>：先检查前提——全图仅有一条前向通道 $P = G_1G_2G_3G_4$；三条反馈回路全部为负反馈，分别是回路 1（$G_2G_3G_5$）、回路 2（$G_3G_4G_6$）、回路 3（$G_1G_2G_3G_4G_7$）。三条回路<strong>全部共有方框 $G_3$</strong>（两两接触），满足前提，直接写出：
              $$\frac{C(s)}{R(s)} = \frac{G_1G_2G_3G_4}{1 + G_2G_3G_5 + G_3G_4G_6 + G_1G_2G_3G_4G_7}$$</li>
            <li><strong>节点方程法验算</strong>：设 $G_3$ 输出为 $X_3$（故 $C=G_4X_3$），依次回推：$G_3$ 输入为 $X_3/G_3$；$G_2$ 输出为 $X_3/G_3 + G_6C$；$G_2$ 输入为 $(X_3/G_3 + G_6C)/G_2$；$G_1$ 输出为 $G_1(R-G_7C) = (X_3/G_3 + G_6C)/G_2 + G_5X_3$。把 $X_3 = C/G_4$ 代入并同乘 $G_2G_3G_4$，立刻得到与上式完全相同的结果。</li>
          </ul>
          <p><strong>二、第 09 讲课堂重点拓展：参考输入 $R(s)$ 与外部扰动 $N(s)$ 共存时的叠加原理</strong></p>
          <p>实际车辆系统既有驾驶给定 $R(s)$，又有坡度/风阻等外部扰动 $N(s)$。根据线性系统叠加原理，总输出等于两路输入单独作用之和：</p>
          $$C(s) = \Phi_R(s)R(s) + \Phi_N(s)N(s)$$
          <p>求解步骤极简：求 $\Phi_R = C/R$ 时令 $N=0$；求 $\Phi_N = C/N$ 时令 $R=0$。以最经典的单回路（扰动 $N$ 以正号加在 $G_1, G_2$ 之间，外环反馈 $H$，记环路 $L=G_1G_2H$）为例，由 $E=R-HC$ 与 $C=G_2(G_1E+N)$ 联立得四个必会公式：</p>
          $$\frac{C}{R} = \frac{G_1G_2}{1+L},\qquad \frac{E}{R} = \frac{1}{1+L},\qquad \frac{C}{N} = \frac{G_2}{1+L},\qquad \frac{E}{N} = -\frac{G_2H}{1+L}$$
          <p>当低频环路增益 $|G_1G_2H|\gg 1$ 时，$E_N \approx -N/G_1$，这说明<strong>增大扰动注入点之前的增益 $G_1$</strong> 能有效削弱该路扰动的影响；若扰动可测并引入第二条前馈通道，甚至能令分子相消实现完全抗扰补偿（见下方第 09 讲母题）。</p>`,
          noteHtml: R`<p><strong>多输入叠加最容易扣分的坑：</strong>求 $\Phi_N = C/N$ 而令给定输入 $R(s)=0$ 时，<strong>主比较点处反馈通道前面的负号 <code>-</code> 必须保留下来（等效于乘以 <code>-1</code>），绝不能跟着 $R$ 一起擦掉</strong>；擦掉负号会把负反馈算成正反馈，直接丢分。另外，若扰动 $N$ 直接加在输出端（而非 $G_1, G_2$ 之间），应由 $C=G_1G_2E+N$ 现推得 $C/N = 1/(1+L)$、$E/N = -H/(1+L)$，不要死套中间注入公式。</p>`,
          teacher: [
            {
              time: "第09讲 37:21–70:47",
              text: R`戴老师重点强调：<strong>既有参考输入又有扰动时，必须掌握用叠加原理分别求传递函数</strong>；同时现场板书了双路径扰动注入与完全补偿条件，为第三章稳态误差和第六章按扰动前馈复合校正直接打基础。`
            }
          ],
          quizIds: ["q-ch2-06"]
        }
      ]
    }
  );
})();
