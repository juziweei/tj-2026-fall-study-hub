(function () {
  const R = String.raw;
  window.CTRL_PAGES = window.CTRL_PAGES || [];
  window.CTRL_PAGES.push(
    {
      id: "u-ch5-1",
      chapter: "ch5",
      shortTitle: "5.1 频率特性基本概念（p.1–7）",
      title: "第五章（1）· 频率特性的概念、物理意义与求取方法",
      deck: "ch5",
      pptLabel: "第五章讲义.pdf（p.1–7上，13页）",
      replayLabel: "第 14 讲后半（11-09）",
      slides: [
        {
          id: "ch5-s001",
          pageLabel: "p.1（上）",
          pdfPage: 1,
          src: "assets/slides_hd/ch5_p001_1.jpg",
          title: "第五章封面：控制系统的频域分析",
          level: "brief",
          explainHtml: R`<p>本章进入本课程最核心的分析方法——频域分析法。第三章在时间轴上靠解微分方程分析阶跃响应，遇到三阶以上系统就很难手算；第五章改从频率视角出发，直接用开环曲线判断闭环稳定性、分析动态品质，并为第六章控制系统校正提供设计工具。</p>`
        },
        {
          id: "ch5-s002",
          pageLabel: "p.1（下）",
          pdfPage: 1,
          src: "assets/slides_hd/ch5_p001_2.jpg",
          title: "第五章内容总览与教学主线（5.1–5.6）",
          level: "brief",
          explainHtml: R`<p>目录页展示了全章六节的完整结构：先建立频率特性概念（5.1），再学两张核心图形 Nyquist 图与 Bode 图（5.2），接着用开环曲线判断闭环稳定性（5.5）并量化稳定裕度（5.6），最后联通闭环频响与三频段性能准则（5.3、5.4）。</p>`,
          teacher: [
            {
              time: "第14讲 55:40–62:49",
              text: R`戴老师说明第五、六章是整门课最抽象也最难的部分，课堂授课顺序调整为 <strong>5.1 → 5.2 → 5.5 几何稳定判据 → 5.6 相对稳定性 → 最后 5.3 闭环频率特性</strong>；5.4 节不单独成节展开，其核心结论穿插在二阶谐振与闭环频响部分讲解。`
            }
          ]
        },
        {
          id: "ch5-s003",
          pageLabel: "p.2（上）",
          pdfPage: 2,
          src: "assets/slides_hd/ch5_p002_1.jpg",
          title: "5.1 节过渡页：频率特性的基本概念",
          level: "brief",
          explainHtml: R`<p>本节分两小块：先弄清什么是频率特性、它和传递函数之间是什么关系（5.1.1），再掌握工程与考试中求取频率特性的基本途径（5.1.2）。</p>`
        },
        {
          id: "ch5-s004",
          pageLabel: "p.2（下）",
          pdfPage: 2,
          src: "assets/slides_hd/ch5_p002_2.jpg",
          title: "频率特性的定义：同频正弦的振幅比与相位差",
          level: "key",
          explainHtml: R`<p>频域法建立在一个极为好用的实验事实上：给一个<strong>稳定的线性定常系统</strong> $G(s)$ 输入正弦信号 $x_r(t) = x_{rm}\sin(\omega t)$，等开头的暂态过程衰减消失后，稳态输出 $x_c(t) = x_{cm}\sin\big(\omega t + \varphi(\omega)\big)$ 有三个铁打不变的规律：</p>
          <ol>
            <li><strong>频率完全不变</strong>：输入是角频率 $\omega$ 的正弦波，稳态输出也一定是同一个角频率 $\omega$ 的正弦波，不会生出新的频率成分（这是线性定常系统的独有特性，非线性系统会产生谐波失真）。</li>
            <li><strong>振幅按比例缩放</strong>：输出振幅与输入振幅之比 $A(\omega) = \dfrac{x_{cm}}{x_{rm}}$ 只跟频率 $\omega$ 有关，称为<strong>幅频特性</strong>。同一个系统，换不同频率的正弦波去“推”它，有的频率被放大（$A>1$），有的频率被压扁（$A<1$）。</li>
            <li><strong>相位发生平移</strong>：输出与输入的相位之差 $\varphi(\omega)$ 同样随频率 $\omega$ 变化，称为<strong>相频特性</strong>。</li>
          </ol>
          <p>把输入频率 $\omega$ 从 $0$ 连续扫到 $+\infty$，稳态输出与输入的<strong>振幅比 $A(\omega)$</strong> 和<strong>相位差 $\varphi(\omega)$</strong> 随 $\omega$ 变化的完整规律，合起来就叫作系统的<strong>频率特性</strong>。</p>`
        },
        {
          id: "ch5-s005",
          pageLabel: "p.3（上）",
          pdfPage: 3,
          src: "assets/slides_hd/ch5_p003_1.jpg",
          title: "数学证明（上）：正弦输入的拉氏展开与暂态消失",
          level: "normal",
          explainHtml: R`<p>这一页用第二章的拉氏变换严格证明上面那个结论：设输入 $x_r(t)=A\sin(\omega t)$，其拉氏变换为 $\dfrac{A\omega}{s^2+\omega^2} = \dfrac{A\omega}{(s+j\omega)(s-j\omega)}$。与传递函数 $G(s)=\dfrac{p(s)}{(s+s_1)\cdots(s+s_n)}$ 相乘后做部分分式展开，输出 $X_c(s)$ 自动裂成两类项：</p>
          <ul>
            <li><strong>来自系统自身极点的暂态项</strong>：$\dfrac{b_1}{s+s_1}+\cdots+\dfrac{b_n}{s+s_n}$，反变换后是一串指数项 $\sum b_i e^{-s_i t}$。只要系统本身稳定（全部极点 $-s_i$ 实部严格为负），随着 $t\to\infty$，这些项全部衰减到 $0$。</li>
            <li><strong>来自正弦输入虚轴极点 $\pm j\omega$ 的稳态项</strong>：$\dfrac{a}{s+j\omega}+\dfrac{\bar{a}}{s-j\omega}$，反变换为 $a e^{-j\omega t} + \bar{a} e^{j\omega t}$，永远不会衰减。用留数盖住法分别令 $s=-j\omega$ 和 $s=j\omega$，立刻算出 $a = -\dfrac{A G(-j\omega)}{2j}$、$\bar{a} = \dfrac{A G(j\omega)}{2j}$。</li>
          </ul>`,
          noteHtml: R`<p><strong>课件两处印刷笔误（p.3 上）：</strong>第一，第 4 行反变换末项印成了 $b_1 e^{-s_n t}$，下标应为 $b_n e^{-s_n t}$；第二，第 5 行“$-s_1, s_2, \cdots, s_n$ 其有负实部”漏印了后面各项的负号且错印了“其”字，应为“$-s_1, -s_2, \cdots, -s_n$ 具有负实部”。</p>`,
          teacher: [
            {
              time: "第15讲 16:08",
              text: R`老师说明这一页和下一页的拉氏变换底层推导重在帮助你理解来历，如果一时没完全跟上不影响后续解题，但推导出的最终结论与计算方法必须彻底掌握。`
            }
          ]
        },
        {
          id: "ch5-s006",
          pageLabel: "p.3（下）",
          pdfPage: 3,
          src: "assets/slides_hd/ch5_p003_2.jpg",
          title: "数学证明（下）：欧拉公式合并导出 G(jω)",
          level: "normal",
          explainHtml: R`<p>接着把上一页算出的两个共轭系数 $a$ 和 $\bar{a}$ 合回实数正弦波。因为物理系统的微分方程系数都是实数，把 $s=j\omega$ 和 $s=-j\omega$ 分别代入 $G(s)$ 得到的一定是一对共轭复数，它们模相等、相角互为相反数：</p>
          $$G(j\omega) = |G(j\omega)|e^{j\angle G(j\omega)}, \qquad G(-j\omega) = |G(j\omega)|e^{-j\angle G(j\omega)}$$
          <p>代回稳态项 $x_c(t) = \bar{a}e^{j\omega t} + a e^{-j\omega t}$，提出公因子 $A|G(j\omega)|$ 后，括号里恰好凑出欧拉公式 $\dfrac{e^{j\theta}-e^{-j\theta}}{2j} = \sin\theta$，直接化简成最底下带红线的黄金结果：</p>
          $$x_c(t) = A|G(j\omega)|\sin\big(\omega t + \angle G(j\omega)\big)$$
          <p>这就是为什么只要把传递函数里的 $s$ 换成 $j\omega$，就能直接读出正弦稳态输出的全部信息，完全不需要每次重新解微分方程。</p>`
        },
        {
          id: "ch5-s007",
          pageLabel: "p.4（上）",
          pdfPage: 4,
          src: "assets/slides_hd/ch5_p004_1.jpg",
          title: "核心桥梁：频率特性与传递函数的关系 G(jω) = G(s)|s=jω",
          level: "key",
          explainHtml: R`<p>把前面两页的推导浓缩成一条核心公式：<strong>频率特性 $G(j\omega)$ 就是把传递函数 $G(s)$ 中的复变量 $s$ 直接替换为纯虚数 $j\omega$</strong>：</p>
          $$G(j\omega) = G(s)\Big|_{s=j\omega} = \frac{b_0(j\omega)^m + b_1(j\omega)^{m-1} + \cdots + b_{m-1}(j\omega) + b_m}{a_0(j\omega)^n + a_1(j\omega)^{n-1} + \cdots + a_{n-1}(j\omega) + a_n}$$
          <p>动手展开高次幂时，牢记虚数单位 $j$ 的 4 步循环：$j^1 = j$，$j^2 = -1$，$j^3 = -j$，$j^4 = 1$。因此所有<strong>偶数次幂</strong> $(j\omega)^{2k}$ 都是实数（正负交替），所有<strong>奇数次幂</strong> $(j\omega)^{2k+1}$ 都是纯虚数（正负交替）。把分子、分母分别按“实部 $+ j\cdot$ 虚部”归拢，后面算幅值、算相角、求实轴交点都会非常顺手。</p>
          <p>同时记牢一般初相角情形的正弦稳态输出写法：若输入为 $x_r(t)=A\sin(\omega_0 t + \phi_0)$，则稳定系统的稳态输出一定是 $x_{c,\text{ss}}(t) = A|G(j\omega_0)|\sin\big(\omega_0 t + \phi_0 + \angle G(j\omega_0)\big)$。</p>`
        },
        {
          id: "ch5-s008",
          pageLabel: "p.4（下）",
          pdfPage: 4,
          src: "assets/slides_hd/ch5_p004_2.jpg",
          title: "G(jω) 的四种特征量：幅频、相频、实频与虚频",
          level: "key",
          explainHtml: R`<p>对于每一个给定的频率 $\omega$，$G(j\omega)$ 就是一个普通的复数，对应复平面上从原点出发的一根矢量（如左图红色箭头）。复数有两种等价写法，恰好对应本章后面要画的两套核心曲线：</p>
          <ul>
            <li><strong>代数（直角坐标）形式</strong>：$G(j\omega) = U(\omega) + jV(\omega)$，其中 $U(\omega)$ 叫<strong>实频特性</strong>（横坐标），$V(\omega)$ 叫<strong>虚频特性</strong>（纵坐标）。在复平面上把各频率的 $(U, V)$ 矢端连成线，就是 <strong>Nyquist 图</strong>。</li>
            <li><strong>指数（极坐标）形式</strong>：$G(j\omega) = A(\omega)e^{j\varphi(\omega)}$，其中矢量长度 $A(\omega) = |G(j\omega)| = \sqrt{U^2(\omega)+V^2(\omega)}$ 是<strong>幅频特性</strong>，矢量与正实轴夹角 $\varphi(\omega) = \angle G(j\omega)$ 是<strong>相频特性</strong>。把两者分别按对数频率画成两张图，就是 <strong>Bode 图</strong>。</li>
          </ul>
          <p>两组量的三角换算非常直观：$U(\omega) = A(\omega)\cos\varphi(\omega)$，$V(\omega) = A(\omega)\sin\varphi(\omega)$。下方的四条比值式则说明：在稳态复相量（或傅里叶变换）意义下，$G(j\omega) = \dfrac{X_c(j\omega)}{X_r(j\omega)}$，模等于输出与输入模之比，相角等于输出相角减去输入相角。</p>`,
          noteHtml: R`<p><strong>计算相角的高频大坑：</strong>课件写着 $\varphi(\omega) = \tan^{-1}\!\left(\dfrac{V(\omega)}{U(\omega)}\right)$，但计算器的 $\arctan$ 值域只有 $(-90^\circ, +90^\circ)$，<strong>只在实部 $U(\omega)>0$（第一、四象限）时直接成立</strong>；如果矢量落在第二、三象限（$U(\omega)<0$），直接按 $\arctan(V/U)$ 会差 $180^\circ$。最稳妥的算相角方法是把 $G(j\omega)$ 拆成典型因子相乘，用<strong>“分子各因子相角之和 − 分母各因子相角之和”</strong>逐项累加，既快又绝不出错象限。</p>`
        },
        {
          id: "ch5-s009",
          pageLabel: "p.5（上）",
          pdfPage: 5,
          src: "assets/slides_hd/ch5_p005_1.jpg",
          title: "频率特性的物理意义：放大/衰减与相角超前/滞后",
          level: "key",
          explainHtml: R`<p>看懂本页的三色正弦波形对比图，就能建立对“相角正负”的正确物理直觉。设蓝色波形 $x(t) = A\sin(\omega t)$ 为输入参考波（$t=0$ 处向上过零点）：</p>
          <ul>
            <li><strong>绿色波形 $y_1(t)$（$\varphi_1(\omega) > 0$，相角超前）</strong>：正弦式写成 $\sin(\omega t + \varphi_1)$，根据中学“左加右减”的图像平移规律，整个波形向<strong>左侧平移</strong>。从时间轴从左往右流逝的角度看，绿波的波峰比蓝波<strong>更早到达</strong>，故称为“超前”；同时图中绿波峰高大于蓝波，说明该频率下幅频 $A(\omega) > 1$（信号被放大）。</li>
            <li><strong>红色波形 $y_2(t)$（$\varphi_2(\omega) < 0$，相角滞后）</strong>：正弦式写成 $\sin(\omega t - |\varphi_2|)$，整个波形向<strong>右侧平移</strong>，红波的波峰比蓝波<strong>更晚才跟上来</strong>，故称为“滞后”；图中红波峰高低于蓝波，说明该频率下幅频 $A(\omega) < 1$（信号被衰减）。</li>
          </ul>
          <p>在车辆控制里，绝大多数惯性物理部件（如发动机节气门、底盘悬架、转向执行器）都表现为相角滞后和高频衰减：方向盘来回猛打得越快（$\omega$ 越高），车身响应就越跟不上节拍（滞后越大、摆幅越小）。</p>`
        },
        {
          id: "ch5-s010",
          pageLabel: "p.5（下）",
          pdfPage: 5,
          src: "assets/slides_hd/ch5_p005_2.jpg",
          title: "5.1.2 频率特性的三种求取途径",
          level: "brief",
          explainHtml: R`<p>求取频率特性有三条路：方法 1 是硬解微分方程求正弦特解，计算繁琐极少使用；真正实用的是蓝框标出的后两种——<strong>方法 2（已知模型时直接由传递函数令 $s=j\omega$）</strong>用于理论分析和考试计算，<strong>方法 3（模型未知时输入不同频率正弦波做扫频实验测出幅值比与相位差）</strong>用于工程黑箱辨识（对应 5.3.4 节）。</p>`
        },
        {
          id: "ch5-s011",
          pageLabel: "p.6（上）",
          pdfPage: 6,
          src: "assets/slides_hd/ch5_p006_1.jpg",
          title: "一阶 RC 电路的频率特性与低通滤波物理直觉",
          level: "key",
          explainHtml: R`<p>用最经典的一阶 RC 电路把抽象公式落到物理现象上。由第二章复阻抗分压，电阻 $R$ 与电容 $1/(Cs)$ 串联分压得传递函数：</p>
          $$G(s) = \frac{U_o(s)}{U_r(s)} = \frac{\frac{1}{Cs}}{R + \frac{1}{Cs}} = \frac{1}{1 + Ts}, \qquad T = RC$$
          <p>直接令 $s = j\omega$ 得 $G(j\omega) = \dfrac{1}{1 + j\omega T}$，立刻读出幅频与相频：</p>
          $$A(\omega) = \frac{1}{\sqrt{1 + (\omega T)^2}}, \qquad \varphi(\omega) = -\arctan(\omega T)$$
          <p>分三段看清电路随频率升高的行为（容抗 $X_C = \dfrac{1}{\omega C}$ 是核心物理原因）：</p>
          <ul>
            <li><strong>低频段（$\omega T \ll 1$）</strong>：电容容抗极大近似断路，电流极小，$R$ 上几乎不分压，所以 $A(\omega)\approx 1$、$\varphi(\omega)\approx 0^\circ$，低频信号几乎原封不动地通过。</li>
            <li><strong>转折频率处（$\omega = 1/T$，即 $\omega T = 1$）</strong>：此时 $A = \dfrac{1}{\sqrt{2}} \approx 0.707$（对应后文 Bode 图的 $-3\,\text{dB}$），相角正好滞后 $\varphi = -45^\circ$，这是划分通带与阻带的关键界线。</li>
            <li><strong>高频段（$\omega T \gg 1$）</strong>：电容容抗趋近于 $0$ 相当于把输出端短路接地，所以 $A(\omega)\approx \dfrac{1}{\omega T}\to 0$，相角趋近 $-90^\circ$，高频噪声被大幅滤除。</li>
          </ul>
          <p>因此一阶惯性环节天然就是一个<strong>低通滤波器</strong>。注意底部红字结论：频率特性只由内部元件 $R, C$ 决定，与外面接什么幅值的信号源无关，它刻画的是系统本身的固有属性。</p>`
        },
        {
          id: "ch5-s012",
          pageLabel: "p.6（下）",
          pdfPage: 6,
          src: "assets/slides_hd/ch5_p006_2.jpg",
          title: "频率特性的三点本质与傅里叶分析思路",
          level: "normal",
          explainHtml: R`<p>这一页回答初学者最常见的困惑：“频率特性明明是用稳态正弦响应定义的，凭什么拿它就能分析系统阶跃超调、调节时间这些暂态动态性能？”课件给出三层完整解释：</p>
          <ol>
            <li><strong>模型等价性</strong>：$G(j\omega)$ 只是 $G(s)$ 在虚轴上的取值，分子分母包含的系数 $a_i, b_j$ 与微分方程、传递函数完全相同，没有丢失任何结构参数。</li>
            <li><strong>动静同源</strong>：既然全部动态结构参数都完好保存在 $G(j\omega)$ 里，暂态动态过程的快慢和振荡规律也就全部寓于频率特性曲线的形状之中。</li>
            <li><strong>信号分解思路</strong>：借助傅里叶级数（周期信号）或傅里叶积分（非周期信号，包括阶跃、脉冲、随机路面激励），任何复杂输入都可以拆成无穷多个不同频率正弦波的叠加。摸清了系统对每一个频率正弦波的响应，也就掌握了系统对任意输入的响应。</li>
          </ol>`
        },
        {
          id: "ch5-s013",
          pageLabel: "p.7（上）",
          pdfPage: 7,
          src: "assets/slides_hd/ch5_p007_1.jpg",
          title: "例 1：已知传递函数求正弦输入下的稳态输出",
          level: "key",
          explainHtml: R`<p>这是 5.1 节最典型的送分计算题。题目给定 $G(s)=\dfrac{7}{3s+2}$，输入 $r(t)=\dfrac{1}{7}\sin\!\left(\dfrac{2}{3}t + 45^\circ\right)$，求稳态输出 $c_{\text{ss}}(t)$。严格按 3 步模板求解：</p>
          <ol>
            <li><strong>先验稳定性</strong>：令分母 $3s+2=0$，极点 $s = -\dfrac{2}{3} < 0$ 在左半平面，系统稳定，可以使用频率特性法（若系统不稳定，稳态输出发散，根本不存在正弦稳态）。</li>
            <li><strong>令 $s = j\omega$ 并代入输入角频率 $\omega_0 = \dfrac{2}{3}$</strong>：
              $$G(j\omega) = \frac{7}{2 + j3\omega} \implies G\!\left(j\frac{2}{3}\right) = \frac{7}{2 + j2}$$
              分别算出模与相角（分子为正实数相角 $0^\circ$，分母 $2+j2$ 在第一象限相角 $+45^\circ$）：
              $$A\!\left(\frac{2}{3}\right) = \frac{7}{\sqrt{2^2+2^2}} = \frac{7}{2\sqrt{2}}, \qquad \varphi\!\left(\frac{2}{3}\right) = 0^\circ - \arctan\!\left(\frac{2}{2}\right) = -45^\circ$$
            </li>
            <li><strong>振幅相乘、相角相加、频率照抄</strong>：
              $$c_{\text{ss}}(t) = \frac{1}{7}\cdot\frac{7}{2\sqrt{2}}\sin\!\left(\frac{2}{3}t + 45^\circ - 45^\circ\right) = \frac{\sqrt{2}}{4}\sin\!\left(\frac{2}{3}t\right)$$
            </li>
          </ol>`,
          noteHtml: R`<p><strong>两处必看提醒：</strong>第一，<strong>严禁对正弦输入套用拉氏终值定理</strong>，因为正弦信号在虚轴上有极点 $\pm j\omega_0$，输出永远在振荡而不存在常数极限。第二，课件第 3 行左式把 $\dfrac{1}{7}A\!\left(\dfrac{2}{3}\right)$ 的分子误印成了 <code>7</code>（漏消了乘以 $\frac{1}{7}$ 后的结果 <code>1</code>），但其后面的最终结果 $\dfrac{\sqrt{2}}{4}$ 是正确的；另外相角相加时务必统一使用度数或统一使用弧度。</p>`,
          teacher: [
            {
              time: "第15讲 19:58–21:19",
              text: R`老师点名往年考场失分案例：“之前考试有人求正弦稳态输出，拿拉氏变换乘完再部分分式反变换求极限，半小时就没了；更有人直接套终值定理去算——<strong>终值定理绝对不适用</strong>。”`
            }
          ],
          quizIds: ["q-ch5-01"]
        }
      ]
    },
    {
      id: "u-ch5-2",
      chapter: "ch5",
      shortTitle: "5.2 幅相曲线 Nyquist 图（p.7–23）",
      title: "第五章（2）· 极坐标图、典型环节与开环幅相曲线规律",
      deck: "ch5",
      pptLabel: "第五章讲义.pdf（p.7下–23下，33页）",
      replayLabel: "第 15 讲、第 16 讲前半（11-11、11-16）",
      slides: [
        {
          id: "ch5-s014",
          pageLabel: "p.7（下）",
          pdfPage: 7,
          src: "assets/slides_hd/ch5_p007_2.jpg",
          title: "5.2 节过渡页：频率特性的两种核心图形表示法",
          level: "brief",
          explainHtml: R`<p>把复函数 $G(j\omega)$ 画成图形有两种主流工具：5.2.1 节的<strong>幅相频率特性图（Nyquist 图）</strong>适合几何判稳，5.2.2 节的<strong>对数频率特性图（Bode 图）</strong>适合快速手绘、辨识和后续校正设计。本单元专攻 Nyquist 图。</p>`
        },
        {
          id: "ch5-s015",
          pageLabel: "p.8（上）",
          pdfPage: 8,
          src: "assets/slides_hd/ch5_p008_1.jpg",
          title: "5.2.1 幅相频率特性图（Nyquist 图）的极坐标读法",
          level: "key",
          explainHtml: R`<p>Nyquist 图又叫极坐标图，画法非常纯粹：以实部 $U(\omega)$ 为横轴、虚部 $V(\omega)$ 为纵轴建立复平面，把 $\omega$ 从 $0^+$ 一直增大到 $+\infty$，每一个频率都对应一根从原点指向点 $\big(U(\omega), V(\omega)\big)$ 的矢量，把所有矢量的尖端连成一条光滑曲线，就是系统的幅相曲线。</p>
          <p>看图时要同时读出四个信息（对照左、右两张示意图）：</p>
          <ul>
            <li>点到原点的直线距离 ＝ 该频率下的<strong>幅值 $A(\omega)$</strong>；</li>
            <li>矢量与正实轴的夹角 ＝ 该频率下的<strong>相角 $\varphi(\omega)$</strong>（规定<strong>逆时针为正、顺时针为负</strong>，所以第四象限是 $0^\circ$ 到 $-90^\circ$，第三象限是 $-90^\circ$ 到 $-180^\circ$）；</li>
            <li>点的横、纵坐标直接就是<strong>实频 $U(\omega)$</strong> 和<strong>虚频 $V(\omega)$</strong>；</li>
            <li><strong>最关键的读图习惯</strong>：复平面上<strong>没有单独的 $\omega$ 坐标轴</strong>，频率 $\omega$ 是藏在曲线上的隐含参数。因此手绘 Nyquist 图时，必须顺着 $\omega$ 增大的方向标出<strong>箭头</strong>，并标清起点（$\omega=0^+$）、终点（$\omega\to\infty$）以及与坐标轴的交点。</li>
          </ul>`
        },
        {
          id: "ch5-s016",
          pageLabel: "p.8（下）",
          pdfPage: 8,
          src: "assets/slides_hd/ch5_p008_2.jpg",
          title: "描点实例：I 型二阶系统 G(s) = 112 / [s(1+0.02s)]",
          level: "key",
          explainHtml: R`<p>这一页用笨办法（逐点列表描点）演示一张真实 Nyquist 图是怎么长出来的，同时也暗藏了一个极其重要的低频结论。先代入 $s=j\omega$ 并做分子分母同乘共轭，把实部和虚部分开：</p>
          $$G(j\omega) = \frac{112}{j\omega(1+0.02j\omega)} = \frac{112}{-0.02\omega^2 + j\omega} = \frac{112(-0.02\omega^2 - j\omega)}{0.0004\omega^4 + \omega^2}$$
          <p>上下约去一个 $\omega$ 后整理出实部和虚部：</p>
          $$U(\omega) = \frac{-2.24}{1 + 0.0004\omega^2}, \qquad V(\omega) = \frac{-112}{\omega(1 + 0.0004\omega^2)}$$
          <p><strong>盯住表格第一行 $\omega \to 0^+$ 的两个数字（蓝色加粗）：</strong>虚部 $V(0^+) = -\infty$，而实部<strong>不是 $0$</strong>，它趋近于一个精确的有限负数 $U(0^+) = -2.24$（注意正好等于 $-KT = -112 \times 0.02$）。这说明曲线并不是紧贴着负虚轴出发，而是以竖直直线 $U = -2.24$ 为铅垂渐近线，从第三象限正下方一路往上爬，随 $\omega$ 增大单调收缩，最终在 $\omega\to\infty$ 时沿负实轴方向（$-180^\circ$）切入原点。</p>`,
          noteHtml: R`<p>这个例题为后面画 I 型系统埋下了关键伏笔：只要积分环节后面串了惯性环节，它在 $\omega\to 0^+$ 时都会向左偏出一个有限实部 $-K\sum T_i$。另外左图虚轴上方的刻度 <code>-1</code> 是教材原图扫描把正号 <code>+1</code> 漏印成了短横线，实际正半虚轴为正值。</p>`
        },
        {
          id: "ch5-s017",
          pageLabel: "p.9（上）",
          pdfPage: 9,
          src: "assets/slides_hd/ch5_p009_1.jpg",
          title: "八类典型环节总目录",
          level: "brief",
          explainHtml: R`<p>实际系统靠列表描点太慢，所以采用“化整为零”的思路：先把这八类基本环节的 Nyquist 曲线烂熟于心，再用串联叠加规律拼出任意复杂系统的图形。</p>`
        },
        {
          id: "ch5-s018",
          pageLabel: "p.9（下）",
          pdfPage: 9,
          src: "assets/slides_hd/ch5_p009_2.jpg",
          title: "典型环节 1：比例环节 G(jω) = K",
          level: "normal",
          explainHtml: R`<p>比例环节 $G(j\omega) = K\ (K>0)$ 不含频率 $\omega$，实部恒为 $K$、虚部恒为 $0$，因此幅频恒为 $K$、相频恒为 $0^\circ$。无论频率 $\omega$ 怎么从 $0$ 变到 $\infty$，它在复平面上都缩死在正实轴上的<strong>同一个定点 $(K, 0)$</strong>（图中红点）。</p>
          <p>在复合系统中，把整个开环乘以比例系数 $K$，效果相当于把原 Nyquist 曲线以原点为中心<strong>等比例放大或缩小 $K$ 倍</strong>，曲线形状与各频率对应的相角完全不变。</p>`
        },
        {
          id: "ch5-s019",
          pageLabel: "p.10（上）",
          pdfPage: 10,
          src: "assets/slides_hd/ch5_p010_1.jpg",
          title: "典型环节 2：积分环节 G(jω) = 1/(jω)",
          level: "key",
          explainHtml: R`<p>把 $G(s)=\dfrac{1}{s}$ 代入 $s=j\omega$，利用 $\dfrac{1}{j} = -j$ 化简为：</p>
          $$G(j\omega) = \frac{1}{j\omega} = -j\frac{1}{\omega}$$
          <p>一眼就能读出它的几何轨迹：实部 $U(\omega)\equiv 0$，虚部 $V(\omega)=-\dfrac{1}{\omega} < 0$，所以整条轨迹死死落在<strong>负虚轴</strong>上，<strong>相角恒为 $-90^\circ$</strong>（积分环节给任何频率的正弦波都带来整整 $90^\circ$ 的滞后，比如 $\int\sin\omega t\,\mathrm{d}t = -\frac{1}{\omega}\cos\omega t = \frac{1}{\omega}\sin(\omega t - 90^\circ)$）。</p>
          <p>对照左下表格看走向：$\omega \to 0^+$ 时幅值 $\dfrac{1}{\omega} \to \infty$，从负虚轴最底端 $(0, -j\infty)$ 起步；经过 $\omega=1$ 时的 $(0, -j1)$；随着 $\omega$ 增大一路竖直向上收缩，在 $\omega\to\infty$ 时抵达原点 $(0, 0)$。</p>`
        },
        {
          id: "ch5-s020",
          pageLabel: "p.10（下）",
          pdfPage: 10,
          src: "assets/slides_hd/ch5_p010_2.jpg",
          title: "典型环节 3：理想微分环节 G(jω) = jω",
          level: "normal",
          explainHtml: R`<p>理想微分环节 $G(j\omega) = j\omega$ 与积分环节互为倒数：实部恒为 $0$，虚部 $V(\omega) = +\omega > 0$，幅频 $|G(j\omega)|=\omega$，<strong>相角恒为 $+90^\circ$</strong>（超前 $90^\circ$，对应 $\frac{\mathrm{d}}{\mathrm{d}t}\sin\omega t = \omega\cos\omega t = \omega\sin(\omega t + 90^\circ)$）。</p>
          <p>其 Nyquist 轨迹占据整个<strong>正虚轴</strong>：从 $\omega=0$ 的原点出发，随 $\omega$ 增大竖直向上延伸，经 $(0, +j1)$ 直冲 $(0, +j\infty)$。因为高频增益随 $\omega$ 无限放大，纯微分环节会把传感器高频毛刺急剧放大，工程中无法单独物理实现。</p>`
        },
        {
          id: "ch5-s021",
          pageLabel: "p.11（上）",
          pdfPage: 11,
          src: "assets/slides_hd/ch5_p011_1.jpg",
          title: "典型环节 4：惯性环节的频率特性与半圆方程证明",
          level: "key",
          explainHtml: R`<p>一阶惯性环节 $G(s)=\dfrac{1}{Ts+1}$ 是控制系统里出现频率最高的模块。代入 $s=j\omega$ 并上下同乘共轭 $(1-jT\omega)$，拆出实频与虚频：</p>
          $$G(j\omega) = \frac{1}{1+jT\omega} = \frac{1 - jT\omega}{1 + T^2\omega^2} \implies U(\omega) = \frac{1}{1+T^2\omega^2}, \quad V(\omega) = -\frac{T\omega}{1+T^2\omega^2}$$
          <p><strong>为什么它的轨迹恰好是一个标准的半圆？</strong>用消参法两步即可证明（看课件底部三步箭头）：</p>
          <ol>
            <li>用虚部除以实部，立刻解出参数 $T\omega$：$\dfrac{V}{U} = -T\omega$。</li>
            <li>把 $T\omega = -\dfrac{V}{U}$ 代回实部式 $U = \dfrac{1}{1+(T\omega)^2} = \dfrac{1}{1+(V/U)^2} = \dfrac{U^2}{U^2+V^2}$，约去一个 $U$ 移项得 $U^2 - U + V^2 = 0$，配方即得绿框圆方程：
              $$\left(U - \frac{1}{2}\right)^2 + V^2 = \left(\frac{1}{2}\right)^2$$
            </li>
          </ol>
          <p>因为 $\omega \ge 0$ 且 $T > 0$，虚部 $V(\omega) = -\dfrac{T\omega}{1+T^2\omega^2} \le 0$ 恒不大于零，所以只取该圆位于实轴下方的<strong>下半圆</strong>。</p>`
        },
        {
          id: "ch5-s022",
          pageLabel: "p.11（下）",
          pdfPage: 11,
          src: "assets/slides_hd/ch5_p011_2.jpg",
          title: "惯性环节的 Nyquist 下半圆与核心特征点 ω = 1/T",
          level: "key",
          explainHtml: R`<p>结合表格与右图，把惯性环节下半圆上的三个坐标锚点刻在脑子里：</p>
          <ul>
            <li><strong>起点（$\omega = 0$）</strong>：$U=1, V=0$，即正实轴上的 <strong>$(1, 0)$</strong>，幅值 $1$、相角 $0^\circ$。</li>
            <li><strong>最低点 / 转折频率点（$\omega = 1/T$）</strong>：代入 $T\omega = 1$ 得 $U=\dfrac{1}{2},\; V=-\dfrac{1}{2}$，正好落在半圆最底部（红色矢量处）。此处幅值 $A = \dfrac{1}{\sqrt{2}} \approx 0.707$，<strong>相角恰好为 $-45^\circ$</strong>。</li>
            <li><strong>终点（$\omega \to \infty$）</strong>：$U\to 0,\; V\to 0$，幅值趋近 $0$，相角趋近 $-90^\circ$，轨迹沿负虚轴相切进入原点 $(0,0)$。</li>
          </ul>
          <p><strong>画图手势特别注意：</strong>整个半圆完全位于第四象限，圆心在 $\left(\frac{1}{2}, 0\right)$、半径 $\frac{1}{2}$，随频率 $\omega$ 增大是从右侧 $(1,0)$ <strong>顺时针（向左下方再向左上）</strong>走回原点 $(0,0)$，且时间常数 $T$ 并不改变半圆的大小和形状，只改变各频率点在圆弧上的分布位置（$T$ 越大，达到 $-45^\circ$ 的频率 $1/T$ 越低）。</p>`,
          teacher: [
            {
              time: "第15讲 38:21–40:30",
              text: R`老师强调一阶惯性环节 $\dfrac{1}{1+Ts}$ 的 Nyquist 图是圆心 $\left(\frac{1}{2}, 0\right)$、半径 $\frac{1}{2}$ 的<strong>下半圆</strong>，其中 $\omega = 1/T$ 对应的 $-45^\circ$ 点 $\left(\frac{1}{2}, -\frac{1}{2}\right)$ 是极为重要的特征点，后续分析与绘图反复用到。`
            }
          ]
        },
        {
          id: "ch5-s023",
          pageLabel: "p.12（上）",
          pdfPage: 12,
          src: "assets/slides_hd/ch5_p012_1.jpg",
          title: "典型环节 5：一阶微分环节 G(jω) = 1 + jτω",
          level: "normal",
          explainHtml: R`<p>一阶微分环节 $G(s) = \tau s + 1$ 代入 $s = j\omega$ 后无需通分，实部与虚部直接裸露出来：$U(\omega) \equiv 1$，$V(\omega) = \tau\omega \ge 0$。</p>
          <p>因此它的 Nyquist 轨迹非常简单：是复平面第一象限内一条过点 $(1, 0)$ <strong>垂直向上延伸的竖直射线</strong>（右图红线）。$\omega=0$ 时起于 $(1, 0)$；$\omega=1/\tau$ 时走到 $(1, 1)$，幅值 $\sqrt{2}$、相角 $+45^\circ$；$\omega\to\infty$ 时向上趋于 $1+j\infty$，相角趋近 $+90^\circ$。它能提供正相角（超前作用），常在串联校正中用来提升相位裕度。</p>`
        },
        {
          id: "ch5-s024",
          pageLabel: "p.12（下）",
          pdfPage: 12,
          src: "assets/slides_hd/ch5_p012_2.jpg",
          title: "典型环节 6：振荡环节的实频与虚频推导",
          level: "normal",
          explainHtml: R`<p>二阶振荡环节（$0 < \zeta < 1$）标准形式为 $G(s) = \dfrac{1}{T^2 s^2 + 2\zeta T s + 1}$（记固有频率 $\omega_n = 1/T$）。代入 $s = j\omega$ 并利用 $(j\omega)^2 = -\omega^2$，把分母归拢成实部 $(1-T^2\omega^2)$ 与虚部 $2T\zeta\omega$：</p>
          $$G(j\omega) = \frac{1}{(1 - T^2\omega^2) + j(2T\zeta\omega)}$$
          <p>分子分母同乘共轭复数 $(1-T^2\omega^2) - j(2T\zeta\omega)$ 后，立刻分离出绿框中的 $U(\omega)$ 与 $V(\omega)$。盯住分子符号就能预判轨迹走向：</p>
          <ul>
            <li><strong>虚部 $V(\omega)$ 分子为 $-2T\zeta\omega$</strong>：只要 $\omega > 0$ 就恒为负，说明整条曲线始终待在实轴下方（第四、第三象限），绝不会跑到上半平面。</li>
            <li><strong>实部 $U(\omega)$ 分子为 $1 - T^2\omega^2$</strong>：当 $\omega < 1/T$ 时为正（曲线在第四象限）；当 $\omega = 1/T = \omega_n$ 时实部恰好为 $0$（曲线<strong>垂直穿过负虚轴</strong>）；当 $\omega > 1/T$ 时实部变负（曲线进入第三象限）。</li>
          </ul>`
        },
        {
          id: "ch5-s025",
          pageLabel: "p.13（上）",
          pdfPage: 13,
          src: "assets/slides_hd/ch5_p013_1.jpg",
          title: "振荡环节的幅频、相频与不同 ζ 的 Nyquist 曲线族",
          level: "key",
          explainHtml: R`<p>由上一页立刻写出振荡环节的幅频与相频表达式（两块绿框），然后抓紧三个绝对锚点画出图形：</p>
          <ul>
            <li><strong>起点（$\omega = 0$）</strong>：$G(j0) = 1\angle 0^\circ$，从正实轴点 <strong>$(1, 0)$</strong> 出发（所有 $\zeta$ 曲线同起于此）。</li>
            <li><strong>交负虚轴点（$\omega = \omega_n = 1/T$）</strong>：此时分母实部 $1-T^2\omega^2 = 0$，只剩虚部 $j2\zeta$，故：
              $$G(j\omega_n) = \frac{1}{j2\zeta} = -j\frac{1}{2\zeta} = \frac{1}{2\zeta}\angle -90^\circ$$
              交点在负虚轴上的纵坐标就是 $-\dfrac{1}{2\zeta}$。对照右图校验：$\zeta=0.5$ 交在 $-1$，$\zeta=0.2$ 交在 $-2.5$，$\zeta=0.1$ 交在 $-5$，完全一一吻合。</li>
            <li><strong>终点（$\omega \to \infty$）</strong>：分母最高次项 $-T^2\omega^2$ 主导，幅值 $\to 0$，相角趋近 <strong>$-180^\circ$</strong>，曲线在第三象限沿负实轴方向切入原点 $(0,0)$。</li>
          </ul>
          <p>把 $\zeta=1, 0.7, 0.5, 0.3, 0.2, 0.1$ 六条曲线放在一起看，物理画面一目了然：<strong>阻尼比 $\zeta$ 越小，曲线越往外大幅膨胀鼓包</strong>，说明系统在固有频率 $\omega_n$ 附近把正弦输入强烈放大了——这就是工程中剧烈的机械或电气<strong>谐振（共振）</strong>现象。</p>`,
          noteHtml: R`<p><strong>算振荡环节相角的象限提醒：</strong>当 $\omega < \omega_n$ 时，$1-T^2\omega^2 > 0$，分母在第一象限，$\varphi(\omega) = -\arctan\dfrac{2\zeta T\omega}{1-T^2\omega^2} \in (-90^\circ, 0^\circ)$；当 $\omega > \omega_n$ 时，$1-T^2\omega^2 < 0$，分母跑进了第二象限，此时相角必须写成 $\varphi(\omega) = -180^\circ + \arctan\dfrac{2\zeta T\omega}{T^2\omega^2 - 1} \in (-180^\circ, -90^\circ)$，切忌盲按计算器把负角度算成正角。</p>`
        },
        {
          id: "ch5-s026",
          pageLabel: "p.13（下）",
          pdfPage: 13,
          src: "assets/slides_hd/ch5_p013_2.jpg",
          title: "二阶谐振条件 ζ < 0.707 与谐振频率 ωr、峰值 Mr 推导",
          level: "key",
          explainHtml: R`<p>什么时候振荡环节的幅频 $A(\omega)$ 会鼓出一个大于 $1$ 的最高峰？高峰又长在哪里？这一页的微积分推导并不复杂，亲手顺一遍就能终身记住公式。令无量纲频率 $u = T\omega = \omega/\omega_n$，则 $A(u) = \dfrac{1}{\sqrt{(1-u^2)^2 + 4\zeta^2 u^2}}$。要使分式取最大值，等价于让根号内分母 $f(u) = (1-u^2)^2 + 4\zeta^2 u^2$ 取最小值。对 $u$ 求导令其等于 $0$：</p>
          $$f'(u) = 2(1-u^2)(-2u) + 8\zeta^2 u = 4u\big(u^2 - 1 + 2\zeta^2\big) = 0$$
          <p>除了端点 $u=0$ 之外，存在非零极值点的充要条件是括号内有正实根 $u^2 = 1 - 2\zeta^2 > 0$，也就是：</p>
          $$1 - 2\zeta^2 > 0 \iff 0 < \zeta < \frac{\sqrt{2}}{2} \approx 0.707$$
          <p>（当 $\zeta = 0.707$ 时极值点刚好退到 $\omega_r = 0$，此时峰值 $M_r=1$ 不再高出起点；严格出现大于 $1$ 的谐振峰要求 $0 < \zeta < 0.707$。）由此立刻解出全部三个核心谐振量：</p>
          <ol>
            <li><strong>谐振频率 $\omega_r$</strong>：$\omega_r = \omega_n\sqrt{1 - 2\zeta^2}$。注意 $\sqrt{1-2\zeta^2} < 1$，所以<strong>谐振频率永远小于固有频率 $\omega_n$</strong>（并且也小于有阻尼振荡频率 $\omega_d = \omega_n\sqrt{1-\zeta^2}$）。</li>
            <li><strong>谐振峰值 $M_r$</strong>：把 $u_r^2 = 1 - 2\zeta^2$ 代回 $A(u)$，根号内化简为 $(2\zeta^2)^2 + 4\zeta^2(1-2\zeta^2) = 4\zeta^2(1-\zeta^2)$，开方即得：
              $$M_r = A(\omega_r) = \frac{1}{2\zeta\sqrt{1 - \zeta^2}}$$
              显然 $M_r$ <strong>只与阻尼比 $\zeta$ 有关</strong>；当 $\zeta \to 0$ 时，$\omega_r \to \omega_n$，$M_r \to \infty$（无阻尼共振发散）。</li>
            <li><strong>谐振点相角</strong>：因为 $\omega_r < \omega_n$，此时实部 $1-u_r^2 = 2\zeta^2 > 0$，谐振点必然落在<strong>第四象限</strong>，相角 $\angle G(j\omega_r) = -\arctan\dfrac{\sqrt{1-2\zeta^2}}{\zeta} = -90^\circ + \arctan\dfrac{\zeta}{\sqrt{1-2\zeta^2}}$，比 $-90^\circ$ 略大一些。</li>
          </ol>`,
          noteHtml: R`<p><strong>两处经典概念辨析（考试极爱出选择题）：</strong>第一，<strong>不要把 $\omega=\omega_n$ 处的幅值 $\dfrac{1}{2\zeta}$ 误当成谐振峰值 $M_r$</strong>——$\omega_n$ 是交负虚轴点（$-90^\circ$），真正的最高峰在它前面一点的第四象限（$\omega_r < \omega_n$），且 $M_r = \dfrac{1}{2\zeta\sqrt{1-\zeta^2}} > \dfrac{1}{2\zeta}$。第二，区分两个阻尼比门槛：<strong>时域阶跃出现超调的条件是 $\zeta < 1$</strong>，而<strong>频域出现谐振峰的条件更严格，是 $\zeta < 0.707$</strong>（因此在 $0.707 \le \zeta < 1$ 区间里，时域有轻微超调，但频域没有谐振峰）。</p>`,
          teacher: [
            {
              time: "第15讲 54:56–60:00",
              text: R`老师在此处提前打通 5.4 节“时域指标与频域指标的关系”：二阶系统的频域谐振峰值 $M_r = \dfrac{1}{2\zeta\sqrt{1-\zeta^2}}$ 和时域阶跃超调量 $M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$ 都<strong>唯一由阻尼比 $\zeta$ 决定</strong>，两者一一对应，工程中常通过限制闭环 $M_r$（如 $1.1 \sim 1.4$）来把超调量控制在合适范围。`
            }
          ],
          quizIds: ["q-ch5-02"]
        },
        {
          id: "ch5-s027",
          pageLabel: "p.14（上）",
          pdfPage: 14,
          src: "assets/slides_hd/ch5_p014_1.jpg",
          title: "振荡环节幅频特性曲线 A(ω) 随 ζ 的演变图",
          level: "normal",
          explainHtml: R`<p>把上一页的公式画成“幅值 $A(\omega)$ 对无量纲频率 $\omega/\omega_n$”的直角坐标图，九条不同 $\zeta$ 的曲线把所有规律印证得清清楚楚：</p>
          <ul>
            <li>最下面两条 $\zeta = 1.00$ 和 $\zeta = 0.707$ 从起点 $1$ 开始一路单调下降，没有任何鼓包；</li>
            <li>一旦 $\zeta < 0.707$（如 $0.50, 0.40, 0.30, 0.20, 0.15, 0.05$），曲线就开始在 $\omega/\omega_n = 1$ 的<strong>左侧</strong>拱起尖峰；</li>
            <li>$\zeta$ 越小，尖峰窜得越高越尖锐，同时峰顶横坐标 $\omega_r/\omega_n = \sqrt{1-2\zeta^2}$ 越贴近 $1$。比如车辆悬架如果减振器漏油（阻尼比 $\zeta$ 骤降），路面激励频率一旦靠近车身固有频率，车身就会剧烈上下颠簸，正是图里 $\zeta=0.05$ 那条冲出画面顶部的尖峰。</li>
          </ul>`
        },
        {
          id: "ch5-s028",
          pageLabel: "p.14（下）",
          pdfPage: 14,
          src: "assets/slides_hd/ch5_p014_2.jpg",
          title: "典型环节 7：二阶微分环节的 Nyquist 轨迹",
          level: "normal",
          explainHtml: R`<p>二阶微分环节 $G(s) = \tau^2 s^2 + 2\tau\zeta s + 1$ 正好是二阶振荡环节的倒数。代入 $s=j\omega$ 得 $G(j\omega) = (1-\tau^2\omega^2) + j(2\tau\zeta\omega)$，对照三个关键点轻松画出轨迹：</p>
          <ul>
            <li>$\omega = 0$ 时起于正实轴 $(1, 0)$，相角 $0^\circ$；</li>
            <li>$\omega = 1/\tau$ 时实部归零，在第一象限走到正虚轴点 $(0, +j2\zeta)$，幅值 $2\zeta$、相角 $+90^\circ$；</li>
            <li>$\omega > 1/\tau$ 后实部变负，曲线跨入第二象限并越走越远，最终在 $\omega\to\infty$ 时幅值发散至 $\infty$、相角趋近 $+180^\circ$。</li>
          </ul>`,
          noteHtml: R`<p><strong>课件公式笔误（p.14 下）：</strong>右上角幅频公式根号内印成了 $\sqrt{\big(1 - \tau^2(j\omega)^2\big)^2 + 4\tau^2\zeta^2\omega^2}$，多写了一个 <code>j</code>（把 $(j\omega)^2=-\omega^2$ 的负号重复算了两遍）；正确实部平方项应为 $(1-\tau^2\omega^2)^2$，即 $|G(j\omega)| = \sqrt{(1-\tau^2\omega^2)^2 + (2\tau\zeta\omega)^2}$。</p>`
        },
        {
          id: "ch5-s029",
          pageLabel: "p.15（上）",
          pdfPage: 15,
          src: "assets/slides_hd/ch5_p015_1.jpg",
          title: "典型环节 8：延滞（纯延迟）环节 G(jω) = e^(-jωT)",
          level: "key",
          explainHtml: R`<p>化工管道传输、发动机进气喷油到燃烧做功的行程迟滞、CAN 总线通信延迟等，数学模型都是纯延滞环节 $G(s)=e^{-Ts}$（输出 $x_c(t)=x_r(t-T)$ 只是把输入波形原封不动往后推迟了 $T$ 秒）。令 $s = j\omega$ 并用欧拉公式展开：</p>
          $$G(j\omega) = e^{-j\omega T} = \cos(\omega T) - j\sin(\omega T)$$
          <p>它的频率特性极其鲜明：</p>
          <ul>
            <li><strong>幅频恒等于 $1$</strong>：$|G(j\omega)| = \sqrt{\cos^2(\omega T)+\sin^2(\omega T)} \equiv 1$，任何频率的信号通过纯延迟环节都不会被放大或衰减（无幅值失真）。</li>
            <li><strong>相频线性无限滞后</strong>：$\varphi(\omega) = -\omega T\;\text{(rad)}$，随频率 $\omega$ 线性无限制增大。</li>
          </ul>
          <p>因此它的 Nyquist 轨迹是<strong>以原点为圆心、半径为 $1$ 的完整单位圆</strong>：从 $\omega=0$ 的 $(1,0)$ 出发，随 $\omega$ 增大沿<strong>顺时针</strong>方向一圈接一圈永不停止地绕下去（每增加 $\Delta\omega = 2\pi/T$ 就转满一整圈）。</p>`
        },
        {
          id: "ch5-s030",
          pageLabel: "p.15（下）",
          pdfPage: 15,
          src: "assets/slides_hd/ch5_p015_2.jpg",
          title: "纯延滞环节与一阶惯性环节的低高频对比",
          level: "key",
          explainHtml: R`<p>把纯延滞 $e^{-j\omega T}$（大单位圆）和一阶惯性 $\dfrac{1}{1+j\omega T}$（第四象限下半圆）叠在同一张图上，对比两者的相似处与致命区别：</p>
          <ul>
            <li><strong>低频范围（$\omega \ll 1/T$，即 $\omega T \ll 1$）——两者近似重合</strong>：对两者做一阶泰勒展开，$e^{-j\omega T} \approx 1 - j\omega T$，而 $\dfrac{1}{1+j\omega T} \approx 1 - j\omega T$。图中 $(1,0)$ 附近那一小段弧几乎贴在一起，因此工程上对很小的纯延迟，在低频段常近似等效为一个时间常数为 $T$ 的一阶惯性环节来方便列代数方程。</li>
            <li><strong>高频范围（$\omega \gg 1/T$）——两者本质截然不同</strong>：一阶惯性随着频率升高幅值迅速衰减回原点，且相角滞后最多停在 $-90^\circ$；而纯延滞幅值死守 $1$ 不衰减，相角滞后突破 $-90^\circ$、$-180^\circ$ 继续顺时针狂转。正因如此，串入纯延迟会让原本稳定的一阶、二阶系统轻易绕过 $(-1, j0)$ 点而失稳（5.5 节会用专例印证）。</li>
          </ul>`,
          noteHtml: R`<p><strong>图中标注笔误：</strong>右下叠合图里，指向坐标原点 $(0,0)$ 的那个标注误印成了 <code>ω = 0</code>，实际上原点是惯性环节的终点 <strong>$\omega = \infty$</strong>，只有最右侧点 $(1,0)$ 才是两者的共同起点 $\omega = 0$。</p>`,
          teacher: [
            {
              time: "第15讲 65:50–67:31",
              text: R`老师对着这张叠合图特别叮嘱画图方向：“惯性环节和延迟环节都是从右端 $(1,0)$ 起笔往第四象限走的，<strong>惯性环节是从右 $(1,0)$ 往左 $(0,0)$ 顺着下半圆走的，增频箭头方向千万不能画反</strong>。”`
            }
          ]
        },
        {
          id: "ch5-s031",
          pageLabel: "p.16（上）",
          pdfPage: 16,
          src: "assets/slides_hd/ch5_p016_1.jpg",
          title: "系统开环 Nyquist 图学习脉络",
          level: "brief",
          explainHtml: R`<p>八类典型环节学完后，接下来进入本节的核心实战——绘制整个开环系统的 Nyquist 图，并系统掌握 0 型、I 型、II 型以及增减零值极点/非零值极点对曲线形状的演变规律。</p>`
        },
        {
          id: "ch5-s032",
          pageLabel: "p.16（下）",
          pdfPage: 16,
          src: "assets/slides_hd/ch5_p016_2.jpg",
          title: "开环传递函数的尾一标准串联分解式",
          level: "normal",
          explainHtml: R`<p>这一页的连乘公式看着吓人，其实只表达了一件非常简单的事：拿到任何一个有理开环传递函数 $G(s)$，先把分子分母因式分解，并且<strong>把每一个一阶、二阶因子的常数项都提出系数化成 <code>+1</code>（俗称“尾一化”）</strong>，合并所有常数得到开环放大倍数 $K$，就可以拆成五类典型环节的串联：</p>
          $$G(s) = \frac{K \prod(\tau_n s + 1)\prod(\tau_k^2 s^2 + 2\zeta_k\tau_k s + 1)}{s^\nu \prod(T_i s + 1)\prod(T_j^2 s^2 + 2\zeta_j T_j s + 1)}$$
          <p>化成尾一标准型后，再把 $s$ 全部换成 $j\omega$ 得到下面的 $G(j\omega)$。这样做最大的好处是：每个因子的低频极限（$\omega\to 0$）都是 $1\angle 0^\circ$，所以低频幅值和相角立刻只由比例系数 $K$ 和积分环节个数 $\nu$（系统型别）决定，一眼就能读出起点。</p>`
        },
        {
          id: "ch5-s033",
          pageLabel: "p.17（上）",
          pdfPage: 17,
          src: "assets/slides_hd/ch5_p017_1.jpg",
          title: "开环 Nyquist 图的合成法则与通用 4 步手绘法",
          level: "key",
          explainHtml: R`<p>把开环写成若干典型环节串联 $G(s)=G_1(s)G_2(s)\cdots G_n(s)$ 后，用极坐标形式 $G_i(j\omega)=A_i(\omega)e^{j\varphi_i(\omega)}$ 相乘，立刻得到频域分析最基础的运算律：</p>
          $$A(\omega) = A_1(\omega)A_2(\omega)\cdots A_n(\omega), \qquad \varphi(\omega) = \varphi_1(\omega) + \varphi_2(\omega) + \cdots + \varphi_n(\omega)$$
          <p>即：<strong>总幅频等于各环节幅频之乘积，总相频等于各环节相频之代数和</strong>。靠这条规律，手绘任意最小相位开环 Nyquist 概略图都不需要列表描点，只需要按标准 4 步搭骨架：</p>
          <ol>
            <li><strong>定低频起点（$\omega \to 0^+$）</strong>：算 $A(0^+)$ 与 $\varphi(0^+) = -90^\circ\nu$；若是 I 型（$\nu=1$），务必顺手算出铅垂渐近实部 $U(0^+)=K\big(\sum\tau_j - \sum T_i\big)$。</li>
            <li><strong>定高频终点（$\omega \to \infty$）</strong>：当分母阶次 $n$ 大于分子阶次 $m$ 时，必缩回原点 $A(\infty)=0$，切入相角为 $\varphi(\infty) = -(n-m)\times 90^\circ$。</li>
            <li><strong>算特征交点</strong>：重点求曲线与负实轴（以及必要时与虚轴）的交点频率和交点坐标。</li>
            <li><strong>光滑连线标箭头</strong>：按照 $\varphi(\omega)$ 随 $\omega$ 增大的变化趋势穿过对应象限连成光滑曲线，并清晰标出增频箭头和关键坐标值。</li>
          </ol>`,
          teacher: [
            {
              time: "第15讲 26:30 & 第19讲 24:58",
              text: R`戴老师两度亲口点名必考：“<strong>一定要会画 Nyquist 图，这是必考的</strong>。不需要画得像艺术品，但<strong>型别与初始相角的关系、零极点数与终止相角的关系、关键交轴点、增频箭头</strong>一定记牢画对。”`,
              audio: "../核对资料/1951801_1497-1524.mp3"
            }
          ]
        },
        {
          id: "ch5-s034",
          pageLabel: "p.17（下）",
          pdfPage: 17,
          src: "assets/slides_hd/ch5_p017_2.jpg",
          title: "例题一：0 型三阶纯惯性系统的开环 Nyquist 图",
          level: "key",
          explainHtml: R`<p>拿第一道经典例题 $G(s)H(s)=\dfrac{K}{(T_1 s+1)(T_2 s+1)(T_3 s+1)}$ 演练上面 4 步手绘法：</p>
          <ol>
            <li><strong>拆解与列式</strong>：含 1 个比例环节 $K$ 和 3 个一阶惯性环节，属于 0 型（$\nu=0$）、$n=3, m=0$。总幅频为 $A(\omega)=\dfrac{K}{\sqrt{1+\omega^2T_1^2}\sqrt{1+\omega^2T_2^2}\sqrt{1+\omega^2T_3^2}}$（随 $\omega$ 严格单调递减），总相频为 $\varphi(\omega) = -\arctan(T_1\omega)-\arctan(T_2\omega)-\arctan(T_3\omega)$（随 $\omega$ 严格单调递减）。</li>
            <li><strong>定起点（$\omega=0$）</strong>：$A(0)=K$，$\varphi(0)=0^\circ$，从正实轴上的点 <strong>$(K, 0)$</strong> 出发。</li>
            <li><strong>定终点（$\omega\to\infty$）</strong>：$A(\infty)=0$，$\varphi(\infty)=-90^\circ\times 3 = -270^\circ$，从正虚轴方向（第二象限上方）垂直切入原点 $(0,0)$。</li>
            <li><strong>判断象限并连线</strong>：相角从 $0^\circ$ 单调减到 $-270^\circ$，幅值单调缩小，因此曲线必然依次穿过<strong>第四象限 → 负虚轴（$-90^\circ$）→ 第三象限 → 负实轴（$-180^\circ$）→ 第二象限</strong>，最后从正上方卷入原点。注意它<strong>一定会与负实轴相交一次</strong>，所以增益 $K$ 调得太大时就会把交点拉到 $(-1, j0)$ 左侧导致闭环失稳（这正是 5.5 节 p.41 的经典判稳母题）。</li>
          </ol>`,
          noteHtml: R`<p><strong>课件笔误（p.17 下）：</strong>右侧相频式最后一项误把 $\arctan(T_3\omega)$ 印成了 $\arctan(T_2\omega)$，另外 $A(\infty)=0$ 处数字 0 有些重影，实际应为 $-\arctan(T_1\omega)-\arctan(T_2\omega)-\arctan(T_3\omega)$ 与 $A(\infty)=0$。</p>`
        },
        {
          id: "ch5-s035",
          pageLabel: "p.18（上）",
          pdfPage: 18,
          src: "assets/slides_hd/ch5_p018_1.jpg",
          title: "例题二：I 型三阶系统与 15 秒秒求负实轴交点法",
          level: "key",
          explainHtml: R`<p>这道题 $G(s)H(s) = \dfrac{10}{s(0.5s+1)(0.2s+1)}$ 是最常考的 I 型三阶母题，务必把<strong>低频渐近实部</strong>和<strong>负实轴交点秒求法</strong>两招全练熟：</p>
          <ol>
            <li><strong>起止点定位</strong>：系统为 I 型（$\nu=1$），$n=3, m=0$。起点 $\omega\to 0^+$ 时 $A(0^+)=\infty$、$\varphi(0^+)=-90^\circ$；终点 $\omega\to\infty$ 时 $A(\infty)=0$、$\varphi(\infty)=-90^\circ\times 3 = -270^\circ$（从正上方进原点）。</li>
            <li><strong>确定 I 型铅垂渐近线（为什么是 $-7$ 而不是 $0$？）</strong>：把分母 $D(j\omega) = j\omega(1+0.5j\omega)(1+0.2j\omega)$ 展开归拢实虚部：
              $$D(j\omega) = j\omega\big[(1-0.1\omega^2) + j0.7\omega\big] = -0.7\omega^2 + j\omega(1-0.1\omega^2)$$
              分子分母同乘共轭，提取实部 $U(\omega) = \dfrac{10(-0.7\omega^2)}{0.49\omega^4 + \omega^2(1-0.1\omega^2)^2} = \dfrac{-7}{0.49\omega^2 + (1-0.1\omega^2)^2}$。令 $\omega\to 0$，分母趋于 $1$，立得 <strong>$U(0^+) = -7$</strong>（记住通用速算公式：对于 $\dfrac{K}{s(1+T_1s)(1+T_2s)}$，渐近实部就是 $-K(T_1+T_2) = -10(0.5+0.2)=-7$）。因此曲线从第三象限沿虚线 $U=-7$ 往上爬。</li>
            <li><strong>15 秒免通分“分母虚部为零法”求负实轴交点</strong>：曲线交实轴等价于整个复数 $G(j\omega)H(j\omega)$ 为实数；因为分子 $10$ 已经是实数，<strong>只需令分母 $D(j\omega)$ 的虚部等于 $0$</strong>，根本不用把有理化后的大长分式写出来：
              $$\text{Im}\big[D(j\omega)\big] = \omega(1 - 0.1\omega^2) = 0 \quad (\omega > 0) \implies \omega_j = \sqrt{10} \approx 3.16\,\text{rad/s}$$
              把 $\omega_j^2 = 10$ 直接代回分母实部 $-0.7\omega_j^2 = -7$，立即得出交点横坐标：
              $$U(\omega_j) = \frac{10}{-7} = -\frac{10}{7} \approx -1.43$$
            </li>
          </ol>
          <p>把渐近线 $-7$、负实轴交点 $-1.43$ 和从第二象限以 $-270^\circ$ 切入原点三处连起来，整张标准图就一气呵成。</p>`,
          noteHtml: R`<p><strong>高频易错点 &amp; 5 秒穿轴速算技：</strong>① 画 I 型带惯性系统时，千万别把起点贴着负虚轴（$U=0$）画，必须标出铅垂渐近线 $U(0^+) = K(\sum\tau - \sum T_i)$；② <strong>分子为纯常数时穿轴频率 5 秒速算</strong>：无视最前 $s^\nu$，只看分母惯性括号——2 括号尾一 $\omega = \dfrac{1}{\sqrt{T_1T_2}}$（非尾一 $\sqrt{p_1p_2}$），3 括号尾一先穿 $\omega_1=\dfrac{1}{\sqrt{\sum T_iT_j}}$、后穿 $\omega_2=\sqrt{\dfrac{T_1+T_2+T_3}{T_1T_2T_3}}$（通用法：奇偶次分家正负交替 $=0$）；③ 若分子含零点 $(1+j\omega\tau)$，不能只令分母虚部为 0，应算「分子×分母共轭」或令总相角等于目标半轴角。</p>`,
          quizIds: ["q-ch5-03"]
        },
        {
          id: "ch5-s036",
          pageLabel: "p.18（下）",
          pdfPage: 18,
          src: "assets/slides_hd/ch5_p018_2.jpg",
          title: "例题三：II 型带零点系统与看图反判 T1、T2 大小（必考题型）",
          level: "key",
          explainHtml: R`<p>这一页是戴老师在课堂明确预告会直接搬上试卷的经典母题：$G(s)H(s)=\dfrac{K(T_1 s+1)}{s^2(T_2 s+1)}\ (K, T_1, T_2 > 0)$。系统为 II 型（$\nu=2$），分母阶次 $n=3$、分子阶次 $m=1$，阶次差 $n-m=2$。先看两端极限：</p>
          <ul>
            <li><strong>起点（$\omega \to 0^+$）</strong>：$A(0^+)=\infty$，$\varphi(0^+) = -90^\circ\times 2 = -180^\circ$（负实轴最左端无穷远）；</li>
            <li><strong>终点（$\omega \to \infty$）</strong>：$A(\infty)=0$，$\varphi(\infty) = -90^\circ\times(3-1) = -180^\circ$（从负实轴方向切入原点）。</li>
          </ul>
          <p><strong>起点和终点都在 $-180^\circ$，曲线在中间究竟走负实轴下方（第三象限）还是上方（第二象限）？</strong>把相频表达式写出来，胜负一秒揭晓：</p>
          $$\varphi(\omega) = -180^\circ + \underbrace{\arctan(T_1\omega)}_{\text{分子零点超前}} - \underbrace{\arctan(T_2\omega)}_{\text{分母极点滞后}}$$
          <p>因为 $\arctan(x)$ 是严格单调递增函数，对于一切 $0 < \omega < \infty$，后面两项的差值正负完全由 $T_1$ 与 $T_2$ 谁大决定：</p>
          <ul>
            <li><strong>当 $T_1 > T_2$ 时（蓝线，第三象限）</strong>：$\arctan(T_1\omega) > \arctan(T_2\omega)$，分子超前赢了，总相角始终 <strong>$\varphi(\omega) > -180^\circ$</strong>（介于 $-180^\circ$ 与 $-90^\circ$ 之间），整条曲线弯向负实轴<strong>下方（第三象限）</strong>回原点。</li>
            <li><strong>当 $T_1 < T_2$ 时（红线，第二象限）</strong>：$\arctan(T_1\omega) < \arctan(T_2\omega)$，分母滞后赢了，总相角始终 <strong>$\varphi(\omega) < -180^\circ$</strong>（介于 $-270^\circ$ 与 $-180^\circ$ 之间），整条曲线弯向负实轴<strong>上方（第二象限）</strong>回原点。</li>
          </ul>
          <p>提前剧透 5.5 节的稳定性意义：蓝线（$T_1>T_2$）在负实轴下方，补完无穷远顺时针 $180^\circ$ 大圆弧后把 $(-1, j0)$ 留在外面，<strong>闭环稳定</strong>；红线（$T_1 < T_2$）走在上方，补弧后会把 $(-1, j0)$ 包进去，<strong>闭环不稳定</strong>。所以给 II 型系统加一个足够靠右的零点（$T_1 > T_2$，相当于相位超前）就能把原本不稳定的系统救活。</p>`,
          noteHtml: R`<p><strong>课件表述勘误（p.18 下右下角）+ 5 秒劳斯验算：</strong>最后两行印成了“$T_1 < T_2$ 时：$\varphi(\infty) < -180^\circ$”和“$T_1>T_2$ 时：$\varphi(\infty) > -180^\circ$”，实为笔误，应指<strong>在整个正频率区间 $0<\omega<\infty$ 内 $\varphi(\omega) < -180^\circ$ 或 $\varphi(\omega) > -180^\circ$</strong>。考场可用<strong>三阶劳斯「中积 &gt; 边积」</strong> 5 秒验算稳定条件：闭环特征方程 $T_2 s^3 + s^2 + KT_1 s + K = 0 \implies 1\cdot(KT_1) > T_2\cdot K \iff T_1 > T_2$，严丝合缝。</p>`,
          teacher: [
            {
              time: "第15讲 89:48–90:26",
              text: R`老师指着本页双曲线直接预告考法：“<strong>考试会把这个图和式子给出来，让你判断分子和分母的时间常数 $T_1$ 和 $T_2$ 谁大谁小</strong>。”记住“蓝下超前 $T_1>T_2$、红上滞后 $T_1 < T_2$”即可秒答。`,
              audio: "../核对资料/1951786_5384-5407.mp3"
            }
          ],
          quizIds: ["q-ch5-04"]
        },
        {
          id: "ch5-s037",
          pageLabel: "p.19（上）",
          pdfPage: 19,
          src: "assets/slides_hd/ch5_p019_1.jpg",
          title: "一般形状总结（1）：0 型纯惯性系统曲线族（n = 1, 2, 3, 4）",
          level: "key",
          explainHtml: R`<p>从这一页到 p.23 下，课件系统归纳了最小相位系统开环 Nyquist 图的通用形状。先看 0 型（$\nu=0$、无零点 $m=0$、纯惯性串联）的 $n=1,2,3,4$ 四条同源曲线：</p>
          <ul>
            <li><strong>共同起点</strong>：全部从正实轴有限点 <strong>$(K, 0)$</strong> 起笔（$A(0)=K,\; \varphi(0)=0^\circ$）；</li>
            <li><strong>顺时针多卷规则</strong>：每多串一个惯性环节（阶次 $n$ 加 $1$），终点切入角 $\varphi(\infty) = -90^\circ n$ 就顺时针多转一格——$n=1$（蓝）待在第四象限进原点（$-90^\circ$）；$n=2$（绿）跨入第三象限（$-180^\circ$）；$n=3$（紫）穿过负实轴进第二象限（$-270^\circ$）；$n=4$（红）连正虚轴都穿过去进入第一象限（$-360^\circ$）。</li>
          </ul>
          <p>直观地看，阶次越高，曲线顺时针卷得越深、离 $(-1, j0)$ 越近甚至将其包围，说明高阶惯性滞后对系统稳定性越不利。</p>`
        },
        {
          id: "ch5-s038",
          pageLabel: "p.19（下）",
          pdfPage: 19,
          src: "assets/slides_hd/ch5_p019_2.jpg",
          title: "一般形状总结（2）：I 型纯惯性系统曲线族（ν = 1, n = 1–4）",
          level: "key",
          explainHtml: R`<p>再看 I 型系统（$\nu=1$，含有 1 个积分环节 $1/s$，外加 $n-1$ 个惯性环节）：</p>
          <ul>
            <li><strong>起点规律</strong>：全部从下方无穷远以 <strong>$\varphi(0^+)=-90^\circ$</strong> 起笔。其中 $n=1$（纯积分，蓝线）实部恒为 $0$，正好贴着负虚轴上升；只要 $n \ge 2$（串了惯性），低频渐近实部就向左偏移到 $U(0^+)=-K\sum T_i < 0$，因此 $n=2$（绿）、$n=3$（紫）、$n=4$（红）均从第三象限铅垂渐近线往上走。</li>
            <li><strong>终点规律</strong>：切入原点的角度依然服从 $\varphi(\infty) = -90^\circ(n-m)$——$n=2$ 从第三象限沿 $-180^\circ$ 进原点（全程不交负实轴，所以无延迟二阶 I 型系统无论 $K$ 多大都闭环稳定）；$n=3$ 穿过负实轴进第二象限（$-270^\circ$）；$n=4$ 穿正虚轴进第一象限（$-360^\circ$）。</li>
          </ul>`
        },
        {
          id: "ch5-s039",
          pageLabel: "p.20（上）",
          pdfPage: 20,
          src: "assets/slides_hd/ch5_p020_1.jpg",
          title: "一般形状总结（3）：II 型纯惯性系统曲线族（ν = 2, n = 2–4）",
          level: "key",
          explainHtml: R`<p>看 II 型系统（$\nu=2$，含双积分 $1/s^2$，外加 $n-2$ 个惯性环节、无零点 $m=0$）：</p>
          <ul>
            <li><strong>$n=2$（纯双积分 $K/s^2$，绿线）</strong>：$G(j\omega) = -\dfrac{K}{\omega^2}$，纯负实数，整条曲线重合在负实轴上，从 $-\infty$ 水平向右直奔原点（相角恒为 $-180^\circ$）。</li>
            <li><strong>$n=3$（紫线）与 $n=4$（红线）</strong>：因为分子没有零点，分母串的惯性环节只提供负相角，总相角 $\varphi(\omega) = -180^\circ - \sum\arctan(T_i\omega)$ 永远小于 $-180^\circ$，所以曲线从最左无穷远出发后<strong>全部飘在负实轴上方的第二象限</strong>（$n=3$ 以 $-270^\circ$ 进原点，$n=4$ 越过正虚轴进第一象限以 $-360^\circ$ 进原点）。</li>
          </ul>
          <p>这也解释了为什么第三章里 $L_3=\dfrac{10}{s^2(s+4)}$（II 型无零点）无论 $K$ 怎么调都必然闭环不稳定——想稳住 II 型系统，必须在分子加一个一阶微分零点把相角拉回到 $-180^\circ$ 以上（即 p.18 下蓝线的情况）。</p>`
        },
        {
          id: "ch5-s040",
          pageLabel: "p.20（下）",
          pdfPage: 20,
          src: "assets/slides_hd/ch5_p020_2.jpg",
          title: "起点规律总表：积分个数 ν 唯一决定起始相角 −90°ν",
          level: "key",
          explainHtml: R`<p>把前三页的起点信息压成一张必背速查口诀：对于常规最小相位开环系统（$K>0$），在 $\omega \to 0^+$ 时所有 $(1+j\omega\tau)$ 和 $(1+j\omega T)$ 全部趋近于 $1\angle 0^\circ$，只有 $\dfrac{K}{(j\omega)^\nu}$ 起决定作用，因此：</p>
          <ul>
            <li><strong>0 型（$\nu = 0$）</strong>：$A(0) = K$（有限值），$\varphi(0) = 0^\circ$（起于正实轴 $(K,0)$）；</li>
            <li><strong>I 型（$\nu = 1$）</strong>：$A(0) = \infty$，$\varphi(0) = -90^\circ$（起于正下方无穷远）；</li>
            <li><strong>II 型（$\nu = 2$）</strong>：$A(0) = \infty$，$\varphi(0) = -180^\circ$（起于正左方无穷远）；</li>
            <li><strong>一般 $r$ 型（$\nu = r$）</strong>：$A(0) = \infty$，$\varphi(0) = -90^\circ r$。</li>
          </ul>
          <p>一句话定死：<strong>开环含 $\nu$ 个积分环节，起点相角就是 $-\nu\times 90^\circ$</strong>。</p>`
        },
        {
          id: "ch5-s041",
          pageLabel: "p.21（上）",
          pdfPage: 21,
          src: "assets/slides_hd/ch5_p021_1.jpg",
          title: "结构演变（1）：增加零值极点（积分环节）的旋转效应",
          level: "key",
          explainHtml: R`<p>这一页与下一页对比“往原系统里串联一个积分环节 $\dfrac{1}{j\omega}$（即增加一个位于原点的零值极点）”会发生什么。观察图中从左上 $\dfrac{1}{1+j\omega T_1}$ 到右下 $\dfrac{1}{j\omega(1+j\omega T_1)}$ 的变化：</p>
          <ul>
            <li>因为 $\dfrac{1}{j\omega}$ 在<strong>从 $0$ 到 $\infty$ 的全频段都恒定贡献 $-90^\circ$ 相角</strong>，所以新曲线的<strong>起点相角 $\varphi(0)$ 和终点相角 $\varphi(\infty)$ 同时减小 $90^\circ$</strong>（对应红字 <code>φ(0) -= 90°</code>、<code>φ(∞) -= 90°</code>）：起点从 $0^\circ$ 转到 $-90^\circ$，终点从 $-90^\circ$ 转到 $-180^\circ$；</li>
            <li>同时在低频 $\omega\to 0$ 处幅值被 $\dfrac{1}{\omega}$ 拽向无穷大，原来的有限起点 $(1,0)$ 舒展成了沿竖直渐近线 $U=-T_1$ 从下方无穷远升起的开放曲线。</li>
          </ul>
          <p>形象记忆：<strong>增加一个零值极点（积分）＝ 把整条曲线的头和尾一起顺时针旋转 $90^\circ$，并把低频头拽到无穷远</strong>。它能把系统型别升一档（提高稳态精度），但整体顺时针转近 $(-1, j0)$ 会显著削弱稳定性。</p>`
        },
        {
          id: "ch5-s042",
          pageLabel: "p.21（下）",
          pdfPage: 21,
          src: "assets/slides_hd/ch5_p021_2.jpg",
          title: "结构演变（2）：两惯性系统增加零值极点的交轴迁移",
          level: "normal",
          explainHtml: R`<p>再看一个更有说服力的例子：把两个惯性环节串联 $\dfrac{1}{(1+j\omega T_1)(1+j\omega T_2)}$（左图）再串进一个积分环节变成 $\dfrac{1}{j\omega(1+j\omega T_1)(1+j\omega T_2)}$（右图）：</p>
          <ul>
            <li>左图原是 0 型二阶：起于 $(1,0)$（$0^\circ$），在 $\omega=\dfrac{1}{\sqrt{T_1 T_2}}$ 处交负虚轴（$-90^\circ$，纵坐标 $-\dfrac{\sqrt{T_1 T_2}}{T_1+T_2}$），以 $-180^\circ$ 切入原点，全程不碰负实轴；</li>
            <li>乘上 $\dfrac{1}{j\omega}$ 后，头尾同步顺时针转 $90^\circ$：起点转成沿铅垂线 $U = -(T_1+T_2)$ 从 $-90^\circ$ 无穷远起步，<strong>原来在 $\omega=\dfrac{1}{\sqrt{T_1 T_2}}$ 处的负虚轴交点也顺时针转了 $90^\circ$，正好变成右图穿过负实轴的交点</strong>（横坐标 $-\dfrac{T_1 T_2}{T_1+T_2}$），终点转成 $-270^\circ$ 从第二象限上方进原点。</li>
          </ul>
          <p>一增积分，原本绝对稳定的二阶系统立刻跨过了负实轴，变成条件稳定系统，这就是“稳态精度与稳定性矛盾”在复平面上的直观投影。</p>`
        },
        {
          id: "ch5-s043",
          pageLabel: "p.22（上）",
          pdfPage: 22,
          src: "assets/slides_hd/ch5_p022_1.jpg",
          title: "结构演变（3）：给 0 型系统增加非零值极点（惯性环节）",
          level: "key",
          explainHtml: R`<p>与“增加原点积分”形成鲜明对比的是“增加非零值极点”，也就是多串一个一阶惯性环节 $\dfrac{1}{1+j\omega T}$。因为惯性环节在 $\omega=0$ 处等于 $1\angle 0^\circ$（不改幅值也不改相角），只在 $\omega\to\infty$ 处贡献 $-90^\circ$，所以它产生的唯一角度变化是红字标出的：<strong>起点完全不动，只有终点相角 $\varphi(\infty)$ 减 $90^\circ$</strong>。</p>
          <p>顺着箭头看三张图的演变：</p>
          <ol>
            <li>单惯性 $\dfrac{1}{1+j\omega T_1}$：起于 $(1,0)$，终角 $-90^\circ$；</li>
            <li>双惯性 $\dfrac{1}{(1+j\omega T_1)(1+j\omega T_2)}$：起点仍在 $(1,0)$，终点顺时针多卷 $90^\circ$ 到 $-180^\circ$，在 $\omega=\dfrac{1}{\sqrt{T_1 T_2}}$ 穿负虚轴；</li>
            <li>三惯性 $\dfrac{1}{(1+j\omega T_1)(1+j\omega T_2)(1+j\omega T_3)}$：起点仍在 $(1,0)$，终点再顺时针多卷 $90^\circ$ 到 $-270^\circ$，先后在 $\omega=\dfrac{1}{\sqrt{T_1T_2+T_2T_3+T_3T_1}}$ 穿负虚轴、在 $\omega=\sqrt{\dfrac{T_1+T_2+T_3}{T_1T_2T_3}}$ 穿负实轴。</li>
          </ol>
          <p>反过来举一反三：如果在分子<strong>增加一个左半平面非零零点 $(1+j\omega\tau)$</strong>，则起点仍不动，终点相角<strong>逆时针增加 $+90^\circ$</strong>，把曲线往远离 $(-1, j0)$ 的安全侧拉回，有利于提高稳定性。</p>`
        },
        {
          id: "ch5-s044",
          pageLabel: "p.22（下）",
          pdfPage: 22,
          src: "assets/slides_hd/ch5_p022_2.jpg",
          title: "结构演变（4）：给 II 型系统增加非零值极点",
          level: "normal",
          explainHtml: R`<p>把“增加非零值极点只让 $\varphi(\infty)$ 减 $90^\circ$”的规律放到 II 型系统上验证：左上图 $\dfrac{1}{(j\omega)^2(1+j\omega T_1)(1+j\omega T_2)}$ 从 $-180^\circ$ 无穷远出发，穿正虚轴（$\omega=\dfrac{1}{\sqrt{T_1T_2}}$）进第一象限后以 $-360^\circ$（正实轴方向）进原点；再串一个 $(1+j\omega T_3)$ 变成右下图后，起点依然停在 $-180^\circ$，但尾巴又顺时针多拐 $90^\circ$，依次穿过正虚轴、第一象限、正实轴（$\omega=\sqrt{\dfrac{T_1+T_2+T_3}{T_1T_2T_3}}$）钻进第四象限，最终以 $-450^\circ$（负虚轴方向）切入原点。</p>`,
          noteHtml: R`<p><strong>图中公式小瑕疵（p.22 下右图）：</strong>右下图中指向正虚轴交点的频率公式印成了 $\omega=\dfrac{1}{T_1T_2+T_2T_3+T_3T_1}$，漏印了分母上的根号，正确应为 $\omega=\dfrac{1}{\sqrt{T_1T_2+T_2T_3+T_3T_1}}$（可对比上一页三惯性图的同类公式验证，量纲为 $\text{s}^{-1}$ 必须带根号）。</p>`
        },
        {
          id: "ch5-s045",
          pageLabel: "p.23（上）",
          pdfPage: 23,
          src: "assets/slides_hd/ch5_p023_1.jpg",
          title: "结构演变（5）：给 I 型系统增加非零值极点",
          level: "normal",
          explainHtml: R`<p>最后验证 I 型系统增加非零极点：从 $\dfrac{1}{j\omega(1+j\omega T_1)}$（左上）到 $\dfrac{1}{j\omega(1+j\omega T_1)(1+j\omega T_2)}$（右下），起始相角依然保持 $-90^\circ$ 不变（只是铅垂渐近线从 $-T_1$ 进一步左移到 $-(T_1+T_2)$），而高频终点相角由 $-180^\circ$ 顺时针减 $90^\circ$ 变成 $-270^\circ$，导致曲线在 $\omega=\dfrac{1}{\sqrt{T_1 T_2}}$ 处拱出第三象限、穿过负实轴钻进第二象限再回到原点。</p>
          <p>把 p.21–23 五页规律合成两句极简口诀：<strong>加原点积分（零值极点），头尾同减 $90^\circ$；加惯性（非零极点），头不动、尾减 $90^\circ$；加微分（非零零点），头不动、尾加 $90^\circ$</strong>。</p>`
        },
        {
          id: "ch5-s046",
          pageLabel: "p.23（下）",
          pdfPage: 23,
          src: "assets/slides_hd/ch5_p023_2.jpg",
          title: "终点规律总图：阶次差 (n − m) 唯一决定切入原点方向",
          level: "key",
          explainHtml: R`<p>当物理可实现系统满足分母阶次 $n$ 严格大于分子阶次 $m$ 时，在 $\omega \to \infty$ 的高频极限下，分子最高次项为 $(j\omega)^m$、分母最高次项为 $(j\omega)^n$，约分后整体表现如 $\dfrac{C}{(j\omega)^{n-m}}$。因此所有 $n > m$ 的最小相位系统，高频终点必定收归坐标原点 $A(\infty)=0$，且切入原点的方向唯一由<strong>极零点阶次差 $n - m$</strong> 锁定：</p>
          $$\varphi(\infty) = -(n - m)\times 90^\circ$$
          <p>对照图中的十字星方位图记住四个切入方向：</p>
          <ul>
            <li><strong>$n - m = 1$（蓝）</strong>：$-90^\circ$，从<strong>正下方</strong>沿负虚轴切入原点；</li>
            <li><strong>$n - m = 2$（绿）</strong>：$-180^\circ$，从<strong>正左方</strong>沿负实轴切入原点；</li>
            <li><strong>$n - m = 3$（紫）</strong>：$-270^\circ$，从<strong>正上方</strong>沿正虚轴切入原点；</li>
            <li><strong>$n - m = 4$（红）</strong>：$-360^\circ$，从<strong>正右方</strong>沿正实轴切入原点。</li>
          </ul>
          <p>（图中每个方向画左右两条对称箭弧，意思是视高阶系数符号不同，曲线可以从该半轴的左侧或右侧贴近切入。）配合 p.20 下的起点规律 $\varphi(0)=-90^\circ\nu$，开环 Nyquist 图的完整骨架至此彻底打通。</p>`
        }
      ]
    },
    {
      id: "u-ch5-3",
      chapter: "ch5",
      shortTitle: "5.3 典型环节 Bode 图（p.24–32）",
      title: "第五章（3）· 对数频率特性坐标与八类典型环节 Bode 图",
      deck: "ch5",
      pptLabel: "第五章讲义.pdf（p.24上–32下，18页）",
      replayLabel: "第 16 讲后半（11-16）",
      slides: [
        {
          id: "ch5-s047",
          pageLabel: "p.24（上）",
          pdfPage: 24,
          src: "assets/slides_hd/ch5_p024_1.jpg",
          title: "5.2.2 对数频率特性图（Bode 图）的定义与半对数坐标",
          level: "key",
          explainHtml: R`<p>画完 Nyquist 图你就会发现它的两大短板：第一，串联多个环节时幅值是<strong>相乘</strong>的，手算描点非常麻烦；第二，线性坐标下如果低频段（如 $0.1\sim 1\,\text{rad/s}$）画清楚了，高频段（如 $100\,\text{rad/s}$）就全挤在原点附近根本看不见。<strong>波德图（Bode 图）</strong>用一个“取对数”的操作同时解决了这两个痛点：</p>
          <ol>
            <li><strong>纵坐标拆成上下两张图</strong>：上面是<strong>对数幅频特性图</strong>，纵轴采用线性均匀刻度，定义为：
              $$L(\omega) = 20\lg A(\omega) = 20\lg|G(j\omega)| \quad (\text{单位：分贝 dB})$$
              （例如 $A=1 \leftrightarrow 0\,\text{dB}$，$A=10 \leftrightarrow +20\,\text{dB}$，$A=0.1 \leftrightarrow -20\,\text{dB}$，$A=2 \leftrightarrow +6\,\text{dB}$）。对数直接把幅值相乘变成了加减法。下面是<strong>对数相频特性图</strong>，纵轴直接用度数（如 $-180^\circ \sim +180^\circ$）线性均匀分度。</li>
            <li><strong>横坐标采用对数分度（半对数坐标系）</strong>：横轴按 $\lg\omega$ 的大小均匀铺开，所以频率每翻 <strong>10 倍</strong>（如 $0.1\to 1$、$1\to 10$、$2\to 20$、$10\to 100$），在图纸上占据的物理宽度<strong>完全相等</strong>，这段等宽距离称为<strong>一个十倍频程（decade，简写 <code>dec</code>）</strong>；频率每翻 <strong>2 倍</strong>（如 $2\to 4$、$4\to 8$）的等宽距离称为<strong>一个倍频程（octave）</strong>。这样一张几厘米宽的纸就能同时把低、中、高频跨越三四个数量级的细节清晰摊开。</li>
          </ol>`,
          noteHtml: R`<p><strong>课件标题笔误（p.24 上）：</strong>本页左上角红字标题仍误留着上一节的 <code>5.2.1 幅相频率特性图</code>，按 p.7 下目录与本页实际内容，应为 <strong>5.2.2 对数频率特性图（Bode 图）</strong>。</p>`
        },
        {
          id: "ch5-s048",
          pageLabel: "p.24（下）",
          pdfPage: 24,
          src: "assets/slides_hd/ch5_p024_2.jpg",
          title: "Bode 图横坐标的三条读图约定",
          level: "normal",
          explainHtml: R`<p>刚开始在半对数网格上画图容易犯迷糊，记住本页三条规则就不会画偏：</p>
          <ul>
            <li><strong>横轴上画不出 $\omega = 0$</strong>：因为 $\lg 0 = -\infty$，零频率在图纸左侧无穷远处，所以永远不要把纵坐标轴当成 $\omega = 0$。</li>
            <li><strong>左端起始频率按需选取</strong>：通常看系统最小转折频率在哪，往左多留半个到一个十倍频程作为起点（例如选 $0.01$、$0.1$ 或 $1\,\text{rad/s}$）。</li>
            <li><strong>横轴刻度直接标 $\omega$ 的真值</strong>：虽然格子的物理间距按 $\lg\omega$ 排列（每十倍频程内部从 1 到 9 先宽后密），但刻度数字写的是 $0.1, 1, 10, 100$ 而非 $-1, 0, 1, 2$。记号上统一用 $L(\omega)$ 简记对数幅频特性，用 $\varphi(\omega)$ 简记相频特性。</li>
          </ul>`
        },
        {
          id: "ch5-s049",
          pageLabel: "p.25（上）",
          pdfPage: 25,
          src: "assets/slides_hd/ch5_p025_1.jpg",
          title: "Bode 典型环节 1：比例环节 G(jω) = K",
          level: "normal",
          explainHtml: R`<p>比例环节 $G(j\omega) = K\ (K>0)$ 的对数幅频为常数 $L(\omega) = 20\lg K$，相频恒为 $\varphi(\omega) = 0^\circ$。在 Bode 图上，它就是幅频图里一条高度为 $20\lg K$ 的<strong>水平直线</strong>，以及相频图里紧贴 $0^\circ$ 的水平直线。</p>
          <ul>
            <li>当 $K > 1$ 时，$20\lg K > 0$（位于 $0\,\text{dB}$ 线上方）；$K = 1$ 时重合在 $0\,\text{dB}$ 线上；$0 < K < 1$ 时，$20\lg K < 0$（位于 $0\,\text{dB}$ 线下方）。</li>
            <li><strong>极重要的工程推论</strong>：在复杂系统中调节开环放大倍数 $K$，等价于叠加一个常数 $20\lg K$，效果是<strong>整个系统的幅频曲线整体上下平移，而相频曲线纹丝不动</strong>。记住这条，后面 5.6 节算增益放大 10 倍后的稳定裕度能直接口算。</li>
          </ul>`
        },
        {
          id: "ch5-s050",
          pageLabel: "p.25（下）",
          pdfPage: 25,
          src: "assets/slides_hd/ch5_p025_2.jpg",
          title: "Bode 典型环节 2：积分环节 G(jω) = 1/(jω)",
          level: "key",
          explainHtml: R`<p>对积分环节 $G(j\omega) = \dfrac{1}{j\omega} = \dfrac{1}{\omega}e^{-j\frac{\pi}{2}}$ 取对数，立刻看出半对数坐标的威力：</p>
          $$L(\omega) = 20\lg\left(\frac{1}{\omega}\right) = -20\lg\omega, \qquad \varphi(\omega) = -90^\circ$$
          <p>在原本的线性坐标系里 $1/\omega$ 是一条双曲线，但把横坐标换成 $x = \lg\omega$ 以后，$L = -20x$ 变成了一条<strong>精确的直线</strong>（没有任何近似误差），记住它的两个定位要素：</p>
          <ul>
            <li><strong>斜率恒为 $-20\,\text{dB/dec}$</strong>：频率 $\omega$ 每向右增大 10 倍（跨过一个十倍频程），纵坐标高度严格下降 $20\,\text{dB}$（图中从 $\omega=0.1$ 时的 $+20\,\text{dB}$，降到 $\omega=1$ 的 $0\,\text{dB}$，再降到 $\omega=10$ 的 $-20\,\text{dB}$、$\omega=100$ 的 $-40\,\text{dB}$）。</li>
            <li><strong>必过黄金锚点 $(\omega = 1,\; L = 0\,\text{dB})$</strong>（图中红线标出）；相频图则是恒定在 $-90^\circ$ 处的水平直线。</li>
          </ul>`
        },
        {
          id: "ch5-s051",
          pageLabel: "p.26（上）",
          pdfPage: 26,
          src: "assets/slides_hd/ch5_p026_1.jpg",
          title: "Bode 典型环节 3：理想微分环节 G(jω) = jω",
          level: "normal",
          explainHtml: R`<p>理想微分环节 $G(j\omega) = j\omega = \omega e^{j\frac{\pi}{2}}$ 与积分环节互为倒数。在对数坐标下，“取倒数”等价于直接加负号：</p>
          $$L(\omega) = +20\lg\omega, \qquad \varphi(\omega) = +90^\circ$$
          <p>因此它的幅频是一条过点 $(\omega=1,\; 0\,\text{dB})$、<strong>斜率为 $+20\,\text{dB/dec}$</strong> 的上升直线，相频是恒定在 $+90^\circ$ 的水平线，与上一页的积分环节分别关于 $0\,\text{dB}$ 线和 $0^\circ$ 线完全上下镜像对称。</p>`
        },
        {
          id: "ch5-s052",
          pageLabel: "p.26（下）",
          pdfPage: 26,
          src: "assets/slides_hd/ch5_p026_2.jpg",
          title: "n 个积分/微分环节串联与“型别一般不超过 II 型”",
          level: "key",
          explainHtml: R`<p>把 $n$ 个微分或积分环节串联起来，对数幅频的幂次直接提出来当系数，相角直接乘以 $n$：</p>
          <ul>
            <li><strong>$n$ 重微分 $(j\omega)^n$</strong>：$L(\omega) = +20n\lg\omega$（斜率 $+20n\,\text{dB/dec}$，过 $(1, 0\,\text{dB})$），$\varphi(\omega) = +n\cdot 90^\circ$；</li>
            <li><strong>$n$ 重积分 $\dfrac{1}{(j\omega)^n}$</strong>：$L(\omega) = -20n\lg\omega$（斜率 $-20n\,\text{dB/dec}$，过 $(1, 0\,\text{dB})$），$\varphi(\omega) = -n\cdot 90^\circ$。</li>
          </ul>
          <p><strong>认真看页面最底部这句高频简答题结论：“系统型别一般不能超过 II，否则相角滞后太厉害，易导致系统不稳定。”</strong>为什么 III 型（$\nu = 3$）极难稳住？因为 3 个积分环节在低频起步就已经带来了 $-3\times 90^\circ = -270^\circ$ 的相角滞后，距离稳定死线 $-180^\circ$ 已经超出了整整 $90^\circ$；即使在分子上串联一个一阶微分校正环节，最多也只能往上补 $+90^\circ$，总相角依然拉不到 $-180^\circ$ 以上，相位裕度无法大于 $0^\circ$，所以常规工程中系统型别一般不超过 II 型。</p>`
        },
        {
          id: "ch5-s053",
          pageLabel: "p.27（上）",
          pdfPage: 27,
          src: "assets/slides_hd/ch5_p027_1.jpg",
          title: "Bode 典型环节 4：惯性环节的幅频折线（渐近线）推导",
          level: "key",
          explainHtml: R`<p>一阶惯性环节 $G(j\omega) = \dfrac{1}{1+jT\omega}$ 的精确对数幅频为 $L(\omega) = -20\lg\sqrt{1+T^2\omega^2}$。徒手描这条带根号的对数曲线太费劲，Bode 图最精妙的思想是用<strong>两段直线渐近线（折线）</strong>来逼近它：</p>
          <ol>
            <li><strong>低频段（$\omega \ll \dfrac{1}{T}$，即 $T\omega \ll 1$）</strong>：根号里的 $T^2\omega^2$ 比 $1$ 小得多，直接忽略得 $L(\omega) \approx -20\lg 1 = \mathbf{0\,\text{dB}}$。这是一条紧贴 $0\,\text{dB}$ 轴的水平线，称为<strong>低频渐近线</strong>。</li>
            <li><strong>高频段（$\omega \gg \dfrac{1}{T}$，即 $T\omega \gg 1$）</strong>：根号里的 $1$ 比 $T^2\omega^2$ 小得多，忽略 $1$ 得：
              $$L(\omega) \approx -20\lg(T\omega) = -20\lg\omega - 20\lg T$$
              对 $\lg\omega$ 而言，这是一条<strong>斜率为 $-20\,\text{dB/dec}$</strong> 的向下斜直线，称为<strong>高频渐近线</strong>。</li>
            <li><strong>求两段直线的交点</strong>：令高频渐近线等于低频的 $0\,\text{dB}$，即 $-20\lg(T\omega) = 0 \implies T\omega = 1 \implies \mathbf{\omega = \dfrac{1}{T}}$。</li>
          </ol>
          <p>这个交点频率 $\omega_T = \dfrac{1}{T}$ 称为<strong>转角频率（或转折频率）</strong>。从此画惯性环节只需拿把尺子：在 $\omega < 1/T$ 沿 $0\,\text{dB}$ 画水平线，过了 $\omega = 1/T$ 立刻向下折出一条斜率为 $-20\,\text{dB/dec}$ 的直线。</p>`
        },
        {
          id: "ch5-s054",
          pageLabel: "p.27（下）",
          pdfPage: 27,
          src: "assets/slides_hd/ch5_p027_2.jpg",
          title: "惯性环节的相频曲线与低通滤波特性",
          level: "key",
          explainHtml: R`<p>把上一页的红线折线（渐近线）、蓝线实际幅频曲线，以及下方的相频曲线 $\varphi(\omega) = -\arctan(T\omega)$ 放在一起对照看：</p>
          <ul>
            <li><strong>幅频的转角特征</strong>：在转折频率 $\omega = 1/T$ 处，折线还在 $0\,\text{dB}$，而真实曲线已经往下掉了 $-20\lg\sqrt{1+1} = -10\lg 2 \approx \mathbf{-3.01\,\text{dB}}$（工程上统一记作 $-3\,\text{dB}$，即幅值降到 $0.707$、功率降到一半）。小于 $1/T$ 的低频信号顺利通过，大于 $1/T$ 的高频信号以每十倍频衰减 10 倍的速度被压死，呈现标准的<strong>低通滤波特性</strong>。</li>
            <li><strong>相频的 S 形中心对称规律</strong>：$\omega \to 0$ 时 $\varphi = 0^\circ$；<strong>$\omega = 1/T$ 时恰好走完一半到达 $-45^\circ$</strong>；$\omega \to \infty$ 时趋近 $-90^\circ$。在半对数横坐标上，可以证明 $\varphi(k/T) + \varphi\big(1/(kT)\big) = -90^\circ$，所以相频曲线关于中心点 $(1/T,\; -45^\circ)$ <strong>严格反对称</strong>：在 $0.1/T$ 处仅滞后 $-5.7^\circ$，在 $10/T$ 处已滞后 $-84.3^\circ$，绝大部分相角变化都集中在转角频率左右各一个十倍频程 $[0.1/T,\; 10/T]$ 内。</li>
          </ul>`
        },
        {
          id: "ch5-s055",
          pageLabel: "p.28（上）",
          pdfPage: 28,
          src: "assets/slides_hd/ch5_p028_1.jpg",
          title: "惯性环节渐近线误差修正（−3 dB 与 −1 dB 速记）",
          level: "key",
          explainHtml: R`<p>用两段折线代替真实圆滑曲线，到底差了多少分贝？定义误差 $\Delta L(\omega) = L_{\text{实际}}(\omega) - L_{\text{渐近线}}(\omega)$：</p>
          <ul>
            <li>当 $\omega \le 1/T$ 时，渐近线为 $0$，故 $\Delta L(\omega) = -20\lg\sqrt{1+T^2\omega^2}$；</li>
            <li>当 $\omega \ge 1/T$ 时，渐近线为 $-20\lg(T\omega)$，故 $\Delta L(\omega) = -20\lg\sqrt{1+T^2\omega^2} + 20\lg(T\omega) = -20\lg\sqrt{1+\frac{1}{T^2\omega^2}}$。</li>
          </ul>
          <p>对比两式会发现，把 $\omega T$ 换成它的倒数 $1/(\omega T)$ 时误差值完全相等，所以误差曲线在半对数坐标上关于 $\omega T = 1$ <strong>左右完全对称</strong>（且恒为负值，实际曲线总在折线下方）。对照曲线和底部表格，牢记三组核心修正数字就能徒手把折线修得极准：</p>
          <ol>
            <li><strong>转角频率处（$\omega T = 1$）</strong>：实际比折线低 <strong>$-3.01\,\text{dB}$（记作 $-3\,\text{dB}$）</strong>，这是最大误差点；</li>
            <li><strong>低于或高于转角频率一倍频程处（$\omega T = 0.5$ 和 $2$）</strong>：实际比折线各低 <strong>$-0.97\,\text{dB}$（记作 $-1\,\text{dB}$）</strong>；</li>
            <li><strong>远离一个十倍频程处（$\omega T = 0.1$ 和 $10$）</strong>：误差仅 $-0.04\,\text{dB}$，肉眼几乎重合。</li>
          </ol>`,
          noteHtml: R`<p><strong>课件重要公式勘误（p.28 上左上角）：</strong>本页左上角两行误差表达式<strong>上下印反了</strong>。$\omega < \dfrac{1}{T}$ 时渐近线是 $0\,\text{dB}$，不该加 $+20\lg(T\omega)$，应为 $\Delta L(\omega) = -20\lg\sqrt{1+T^2\omega^2}$；而 $\omega > \dfrac{1}{T}$ 时渐近线是 $-20\lg(T\omega)$，减去它才出现 $+20\lg(T\omega)$，应为 $\Delta L(\omega) = -20\lg\sqrt{1+T^2\omega^2} + 20\lg(T\omega)$。可以拿 $\omega T = 0.1$ 代进去验算：正确公式给出 $-0.04\,\text{dB}$，若代错的上面那行会算出 $-20\,\text{dB}$。</p>`
        },
        {
          id: "ch5-s056",
          pageLabel: "p.28（下）",
          pdfPage: 28,
          src: "assets/slides_hd/ch5_p028_2.jpg",
          title: "Bode 典型环节 5：一阶微分环节 G(jω) = 1 + jτω",
          level: "normal",
          explainHtml: R`<p>一阶微分环节 $G(j\omega) = 1 + j\tau\omega$ 与惯性环节互为倒数，因此在 Bode 图上只需把惯性环节的幅频折线、真实曲线、修正误差以及相频曲线<strong>全部沿水平轴上下翻个个儿</strong>即可：</p>
          <ul>
            <li><strong>幅频折线</strong>：$\omega < 1/\tau$ 时为 $0\,\text{dB}$ 水平线；过了转折频率 $\omega = 1/\tau$ 后以 <strong>$+20\,\text{dB/dec}$</strong> 的斜率向上爬升。真实曲线在转折点比折线<strong>高出 $+3\,\text{dB}$</strong>，在 $0.5/\tau$ 与 $2/\tau$ 处高出 $+1\,\text{dB}$。</li>
            <li><strong>相频曲线</strong>：$\varphi(\omega) = +\arctan(\tau\omega)$，从 $0^\circ$ 经转折点 $+45^\circ$ 中心反对称地上升到 $+90^\circ$。</li>
          </ul>
          <p>注意右上方红字提醒：一阶微分虽然能提供宝贵的相位超前（用来改善稳定性），但高频段以 $+20\,\text{dB/dec}$ 持续放大信号，会<strong>显著放大高频测量噪声、导致系统抑制噪声的能力下降</strong>。这也是第六章串联超前校正必须串联一个高频惯性极点“压住尾巴”的根本原因。</p>`
        },
        {
          id: "ch5-s057",
          pageLabel: "p.29（上）",
          pdfPage: 29,
          src: "assets/slides_hd/ch5_p029_1.jpg",
          title: "Bode 典型环节 6：振荡环节的幅频折线推导",
          level: "key",
          explainHtml: R`<p>二阶振荡环节 $G(j\omega) = \dfrac{1}{T^2(j\omega)^2 + 2\zeta T(j\omega) + 1}$ 的精确对数幅频为 $L(\omega) = -20\lg\sqrt{(1-T^2\omega^2)^2 + (2\zeta T\omega)^2}$。画它的渐近折线时，先暂时把阻尼比 $\zeta$ 的局部影响放一边，只看低频和高频两个极端：</p>
          <ol>
            <li><strong>低频段（$\omega \ll \dfrac{1}{T} = \omega_n$）</strong>：$T^2\omega^2$ 与 $2\zeta T\omega$ 都很小，只剩常数 $1$，得 $L(\omega) \approx -20\lg 1 = \mathbf{0\,\text{dB}}$ 水平线。</li>
            <li><strong>高频段（$\omega \gg \dfrac{1}{T} = \omega_n$）</strong>：最高次项 $(T\omega)^4$ 绝对统治，忽略其余项得：
              $$L(\omega) \approx -20\lg(\omega T)^2 = -40\lg(\omega T)$$
              这是一条<strong>斜率为 $-40\,\text{dB/dec}$</strong> 的陡降直线（每十倍频程下降 $40\,\text{dB}$，幅值衰减为原来的 $1/100$）。</li>
            <li><strong>转折频率交点</strong>：令 $-40\lg(\omega T) = 0 \implies \mathbf{\omega = \dfrac{1}{T} = \omega_n}$。</li>
          </ol>
          <p>因此，不管阻尼比 $\zeta$ 取多少，振荡环节的渐近折线都是同一对折线：在无阻尼固有频率 $\omega_n = 1/T$ 左侧沿 $0\,\text{dB}$ 水平走，过了 $\omega_n$ 立刻以 $-40\,\text{dB/dec}$ 折向下跌。</p>`
        },
        {
          id: "ch5-s058",
          pageLabel: "p.29（下）",
          pdfPage: 29,
          src: "assets/slides_hd/ch5_p029_2.jpg",
          title: "振荡环节不同阻尼比 ζ 的精确幅频与相频曲线族",
          level: "key",
          explainHtml: R`<p>渐近折线虽然画出了骨架，但阻尼比 $\zeta$ 在转折频率 $\omega/\omega_n = 1$ 附近对真实曲线的影响非常剧烈。对照上下两张彩色曲线族把规律看透：</p>
          <ul>
            <li><strong>上方幅频曲线族</strong>：所有曲线在远离 $\omega_n$ 的低频和高频两端都紧贴 $0\,\text{dB}$ 与 $-40\,\text{dB/dec}$ 折线；但在 $\omega/\omega_n = 1$ 附近分化极大——当 $\zeta = 1.0$ 时相当于两个相同一阶惯性串联，真实曲线在拐点下方低了 $-6\,\text{dB}$；当 $\zeta$ 减到 $0.5$ 时在 $\omega_n$ 处正好擦过 $0\,\text{dB}$；当 $\zeta$ 进一步减小到 $0.3, 0.2, 0.1$ 时，曲线在 $\omega_n$ 左侧剧烈向上冲出折线形成高耸的<strong>谐振峰</strong>（$\zeta=0.1$ 时高出折线约 $+14\,\text{dB}$）。</li>
            <li><strong>下方相频曲线族</strong>：所有曲线无论 $\zeta$ 多少，起点都是 $0^\circ$，终点都是 $-180^\circ$，并且<strong>全部精准穿过定点 $(\omega/\omega_n = 1,\; \varphi = -90^\circ)$</strong>，同样关于该中心点反对称。关键规律是：<strong>阻尼比 $\zeta$ 越小，相角在 $\omega_n$ 附近的跌落就越陡峭</strong>——看蓝线 $\zeta=0.1$，在 $\omega_n$ 附近几乎垂直一头栽下去，从接近 $0^\circ$ 瞬间跳变到 $-180^\circ$。</li>
          </ul>`
        },
        {
          id: "ch5-s059",
          pageLabel: "p.30（上）",
          pdfPage: 30,
          src: "assets/slides_hd/ch5_p030_1.jpg",
          title: "振荡环节渐近线误差与转折点处修正公式",
          level: "key",
          explainHtml: R`<p>与一阶惯性环节不同，振荡环节的渐近线误差 $\Delta L(\omega) = L_{\text{实际}}(\omega) - L_{\text{渐近线}}(\omega)$ 不仅随频率比 $\omega/\omega_n$ 变化，还强烈依赖阻尼比 $\zeta$（公式见页面上方，注意这里 $\omega<\omega_n$ 与 $\omega>\omega_n$ 两行写得是完全正确的，且误差图关于 $\omega/\omega_n = 1$ 左右对称）。</p>
          <p><strong>考试和实验辨识中最常用、必须手算得出的修正值就是转折点 $\omega = \omega_n$ 处：</strong>把 $\omega/\omega_n = 1$ 代入误差式，括号里 $1 - 1^2 = 0$，只剩阻尼项 $2\zeta$，于是得到极其简洁的公式：</p>
          $$\Delta L(\omega_n) = -20\lg(2\zeta) = 20\lg\!\left(\frac{1}{2\zeta}\right)$$
          <p>拿几个典型 $\zeta$ 代进去立刻印证图中纵坐标：</p>
          <ul>
            <li>$\zeta = 0.1 \implies 20\lg 5 \approx \mathbf{+14.0\,\text{dB}}$（绿色尖峰）；</li>
            <li>$\zeta = 0.5 \implies 20\lg 1 = \mathbf{0\,\text{dB}}$（刚好踩在折线拐点上）；</li>
            <li>$\zeta = 0.707 \implies -20\lg\sqrt{2} \approx \mathbf{-3.0\,\text{dB}}$；</li>
            <li>$\zeta = 1.0 \implies -20\lg 2 \approx \mathbf{-6.0\,\text{dB}}$（正好是两个一阶惯性 $-3\,\text{dB}$ 叠加）。</li>
          </ul>
          <p>5.3.4 节做实验 Bode 图反求传递函数时，只要测出实测曲线在转折频率 $\omega_n$ 处比折线高出多少分贝 $\Delta L$，就能靠 $\Delta L = 20\lg\!\left(\dfrac{1}{2\zeta}\right)$ 一秒反解出阻尼比 $\zeta$。</p>`
        },
        {
          id: "ch5-s060",
          pageLabel: "p.30（下）",
          pdfPage: 30,
          src: "assets/slides_hd/ch5_p030_2.jpg",
          title: "振荡环节幅值比修正量查表",
          level: "brief",
          explainHtml: R`<p>这一页是上一页误差曲线对应的工程数值查表，按不同的 $\zeta$（行）与无量纲频率 $\omega T = \omega/\omega_n$（列）给出精确的 dB 修正值（注意表中关于 $\omega T = 1$ 左右完全对称，如 $0.8$ 与 $1.25$ 数值相等）。考试不需要背表，记住上一页 $\omega = \omega_n$ 处的解析式 $\Delta L = -20\lg(2\zeta)$ 即可随时算出（注：表中末行 $\zeta=1, \omega T=1$ 印为 $-6.20$，精确值应为 $-20\lg 2 \approx -6.02\,\text{dB}$）。</p>`
        },
        {
          id: "ch5-s061",
          pageLabel: "p.31（上）",
          pdfPage: 31,
          src: "assets/slides_hd/ch5_p031_1.jpg",
          title: "Bode 典型环节 7：二阶微分环节",
          level: "normal",
          explainHtml: R`<p>二阶微分环节 $G(j\omega) = \tau^2(j\omega)^2 + 2\tau\zeta(j\omega) + 1$ 与二阶振荡环节互为倒数，因此在 Bode 图上同样完全镜像对称：</p>
          <ul>
            <li><strong>对数幅频特性</strong>：与振荡环节关于 <strong>$0\,\text{dB}$ 线对称</strong>——$\omega < 1/\tau$ 时低频渐近线为 $0\,\text{dB}$ 水平线，过了转折频率 $\omega = 1/\tau$ 后高频渐近线以 <strong>$+40\,\text{dB/dec}$</strong> 上升；当阻尼比 $\zeta < 0.707$ 时，真实曲线在转折点附近不是向上鼓包，而是向下凹陷出一个“反谐振深谷”。</li>
            <li><strong>相频特性</strong>：与振荡环节关于 <strong>$0^\circ$ 线对称</strong>——从 $0^\circ$ 出发，在 $\omega = 1/\tau$ 处穿过 $+90^\circ$，高频趋近 $+180^\circ$。</li>
          </ul>`
        },
        {
          id: "ch5-s062",
          pageLabel: "p.31（下）",
          pdfPage: 31,
          src: "assets/slides_hd/ch5_p031_2.jpg",
          title: "Bode 典型环节 8：延滞环节 G(jω) = e^(-jωT)",
          level: "key",
          explainHtml: R`<p>纯延滞环节 $G(j\omega) = e^{-j\omega T}$ 在 Bode 图上具有极强的迷惑性，一定要同时盯住上下两张图：</p>
          <ul>
            <li><strong>幅频图恒为 $0\,\text{dB}$ 水平线</strong>：因为 $|e^{-j\omega T}| \equiv 1$，所以 $L(\omega) = 20\lg 1 \equiv \mathbf{0\,\text{dB}}$。这意味着<strong>无论延迟时间 $T$ 有多大，纯延滞环节在对数幅频图上完全“隐身”，留不下任何痕迹</strong>。</li>
            <li><strong>相频图随频率急剧俯冲</strong>：$\varphi(\omega) = -\omega T\;\text{(rad)} = -57.3^\circ\,\omega T$（因为 $1\,\text{rad} = \frac{180^\circ}{\pi} \approx 57.3^\circ$）。虽然它对线性频率 $\omega$ 是直线，但 Bode 图横轴是对数 $\lg\omega$，所以画出来是一条在低频平缓、进入高频后<strong>指数般骤然向下俯冲</strong>的曲线（右图画的是 $T=1\,\text{s}$ 情形：$\omega=1$ 时 $-57.3^\circ$，$\omega=10$ 时已跌到 $-573^\circ$）。</li>
          </ul>
          <p>正是因为它在幅频图上隐身却在相频图上带来无限滞后，后面做实验系统辨识（5.3.4 节）时，光看幅频图绝不能定案，最后必须用相频图核查是否藏有纯延滞环节。</p>`,
          noteHtml: R`<p><strong>两处必避之坑：</strong>第一，<strong>课件印刷笔误（p.31 下左上角）</strong>：第一行多印了一个负号写成了 $G(j\omega) = -e^{-j\omega T}$，正确应为 <strong>$G(j\omega) = e^{-j\omega T}$</strong>（若带负号则相角会再减 $180^\circ$，与下方 $\varphi(\omega) = -57.3^\circ\omega T$ 及右图 $\omega\to 0$ 趋于 $0^\circ$ 不符）。第二，后续辨识求延迟时间 $T$ 时，若从图中读出额外滞后角 $\Delta\varphi$ 的单位是度数，千万记得先除以 $57.3^\circ$（即乘 $\pi/180^\circ$）换算成弧度后再除以 $\omega$。</p>`
        },
        {
          id: "ch5-s063",
          pageLabel: "p.32（上）",
          pdfPage: 32,
          src: "assets/slides_hd/ch5_p032_1.jpg",
          title: "七大基本环节 Bode 图全景速记总图（必背）",
          level: "key",
          explainHtml: R`<p>这一张彩图把除延滞外的七个基本环节叠在一起，是整个第五章后半段和第六章所有 Bode 作图题的“元素周期表”。抓住<strong>实线（分母极点，向下）与虚线（分子零点，向上）的完全对称性</strong>，30 秒就能全部记住：</p>
          <ul>
            <li><strong>1（红实线，比例 $K=1$）</strong>：幅频 $0\,\text{dB}$ 水平线（一般 $K$ 平移至 $20\lg K$），相频 $0^\circ$。</li>
            <li><strong>2（绿实线，积分 $1/s$）与 3（绿虚线，微分 $s$）</strong>：全频段直斜线，必过 $(\omega=1,\; 0\,\text{dB})$，斜率分别为 <strong>$-20$ / $+20\,\text{dB/dec}$</strong>，相频恒为 <strong>$-90^\circ$ / $+90^\circ$</strong>。</li>
            <li><strong>4（蓝实线，惯性）与 5（蓝虚线，一阶微分）</strong>：转折频率 $\omega_T$ 前均为 $0\,\text{dB}$，过 $\omega_T$ 后斜率分别折向 <strong>$-20$ / $+20\,\text{dB/dec}$</strong>；相频由 $0^\circ$ 经 $\omega_T$ 处的 <strong>$-45^\circ$ / $+45^\circ$</strong> 渐近至 <strong>$-90^\circ$ / $+90^\circ$</strong>。</li>
            <li><strong>6（紫实线，振荡）与 7（紫虚线，二阶微分）</strong>：转折频率 $\omega_T=\omega_n$ 前均为 $0\,\text{dB}$，过 $\omega_T$ 后斜率分别折向 <strong>$-40$ / $+40\,\text{dB/dec}$</strong>；相频由 $0^\circ$ 经 $\omega_T$ 处的 <strong>$-90^\circ$ / $+90^\circ$</strong> 渐近至 <strong>$-180^\circ$ / $+180^\circ$</strong>。</li>
          </ul>
          <p>浓缩成一条实战斜率口诀：<strong>每往右跨过一个转折频率——分母一阶极点减 20、分母二阶极点减 40、分子一阶零点加 20、分子二阶零点加 40</strong>。</p>`,
          teacher: [
            {
              time: "第16讲 79:10 & 92:38",
              text: R`戴老师明确确认考试作图标准：<strong>考试画 Bode 幅频特性图只要求画渐近线（折线）即可</strong>，同时要求务必把这一页的七个基本环节总图以及过拐点时的斜率增减规律彻底记牢。`,
              audio: "../核对资料/1951799_4745-4765.mp3"
            }
          ]
        },
        {
          id: "ch5-s064",
          pageLabel: "p.32（下）",
          pdfPage: 32,
          src: "assets/slides_hd/ch5_p032_2.jpg",
          title: "系统开环 Bode 图的线性叠加原理",
          level: "key",
          explainHtml: R`<p>把这一页和前面 p.17 上（开环 Nyquist 合成法则）对比一下，就能瞬间体会 Bode 图为什么是工程手绘之王。对任意串联分解后的开环系统 $G(s)=G_1(s)G_2(s)\cdots G_n(s)$，两边取 $20\lg$ 对数：</p>
          $$L(\omega) = 20\lg A(\omega) = 20\lg\big(A_1(\omega)A_2(\omega)\cdots A_n(\omega)\big) = L_1(\omega) + L_2(\omega) + \cdots + L_n(\omega)$$
          $$\varphi(\omega) = \varphi_1(\omega) + \varphi_2(\omega) + \cdots + \varphi_n(\omega)$$
          <p><strong>对数幅频特性＝各典型环节对数幅频特性之代数和，相频特性＝各典型环节相频特性之代数和。</strong>因为每一段的渐近线都是直线，若干条直线相加之后依然是一条折线，而且<strong>某频段的合成斜率直接等于该频段内所有参与折线的斜率代数和</strong>。这就引出了下一单元（p.33 起）“先尾一化 → 画低频母线过 $(1, 20\lg K)$ → 从左往右每遇一个转折频率直接加减斜率”的极速手绘大法。</p>`
        }
      ]
    }
  );
})();
