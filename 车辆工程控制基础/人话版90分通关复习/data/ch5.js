(function () {
  const R = String.raw;
  window.CTRL_DATA.sections.push(
    {
      id: "sec-5-1",
      chapter: "ch5",
      shortTitle: "5.1 频率特性与正弦稳态",
      title: "第五章（1）· 频率特性基本概念、RC 滤波与正弦稳态（p.1–7）",
      summary: "频域分析地基。掌握“输出/输入幅值比与相位差”、s→jω 的 4 种读数、一阶 RC 低通物理解释，以及求正弦稳态不能套终值定理的大坑",
      pptLabel: "第五章讲义.pdf（p.1–7）",
      replayLabel: "第 14 讲后半（11-09）、第 15 讲开场（11-11）",
      defaultDeck: "ch5",
      defaultPage: 1,
      topics: [
        {
          id: "t-51-concept",
          title: "频率特性定义、G(jω) 四种读数、RC 低通与正弦稳态计算大坑",
          priority: "must",
          pages: "第五章 p.1–7",
          pptDeck: "ch5",
          pptPage: 4,
          plainHtml: R`<p><strong>一句话搞懂频域法在干嘛：</strong>给一个<strong>稳定的线性定常系统</strong>喂一个正弦波 $A\sin(\omega t+\phi_0)$，等暂态抖完以后，出来的稳态波形<strong>频率 $\omega$ 死都不变</strong>，只变两样：振幅被乘上了 $|G(j\omega)|$（$>1$ 放大、$<1$ 衰减），相位被加上了 $\angle G(j\omega)$（$>0$ 波形往左移叫超前、$<0$ 波形往右移叫滞后）。</p>
          <p><strong>为什么一个复数 $G(j\omega)$ 要分两种写法？</strong>因为它们正好生出本章两大核心图形：</p>
          <ul>
            <li>写成<strong>实部＋虚部</strong> $U(\omega)+jV(\omega)$ → 画在复平面上就是 <strong>Nyquist 图（幅相图）</strong>；</li>
            <li>写成<strong>模＋相角</strong> $A(\omega)e^{j\varphi(\omega)}$ → 拆成幅频/相频两张对数图就是 <strong>Bode 图（伯德图）</strong>。</li>
          </ul>`,
          teacher: [
            {
              time: "第14讲 55:40–62:49",
              tag: "教学顺序调整 & 5.4 不单独讲",
              text: R`老师强调第五、六章最抽象也最难，<strong>讲课顺序调为 5.1 → 5.2 → 5.5 几何判稳 → 5.6 稳定裕度 → 最后 5.3 闭环频响</strong>；5.4 节不单独讲；第 15 讲 16:08 确认拉氏/傅里叶底层推导听不懂不影响考试，计算必须会。`
            },
            {
              time: "第15讲 19:58–21:19",
              tag: "往年考场血泪大坑警告",
              text: R`老师吐槽：“之前考试有人求正弦稳态输出，拿拉氏变换乘完再部分分式反变换求极限，半小时就没了。<strong>更有人用终值定理去算——终值定理绝对不适用。</strong>因为正弦输入引入了虚轴极点 $\pm j\omega$，稳态一直振荡没有常数极限。”`
            }
          ],
          methodHtml: R`<p><strong>1. 求正弦稳态输出 3 步快速求解模板（2 分钟白捡分）：</strong></p>
          <ol>
            <li><strong>先验系统稳定</strong>：看 $G(s)$ 分母极点实部是否全 $<0$；</li>
            <li><strong>代 $s = j\omega_0$</strong>（$\omega_0$ 就是输入 $\sin(\omega_0 t+\phi_0)$ 里 $t$ 前的系数），算出模 $|G(j\omega_0)|$ 与相角 $\angle G(j\omega_0)$（推荐按<strong>分子各因子相角之和 − 分母各因子相角之和</strong>算，避免 $\arctan(V/U)$ 象限出错）；</li>
            <li><strong>幅值相乘、相角相加、频率照抄</strong>：$c_{ss}(t) = A_{\text{in}}|G(j\omega_0)|\sin\big(\omega_0 t + \phi_0 + \angle G(j\omega_0)\big)$。</li>
          </ol>
          <p><strong>2. RC 低通滤波器（p.6 经典物理直觉）：</strong>$G(s)=\dfrac{1}{1+Ts}\ (T=RC) \implies |G(j\omega)|=\dfrac{1}{\sqrt{1+(\omega T)^2}},\; \varphi=-\arctan(\omega T)$。低频（$\omega T\ll 1$）幅值近 1 原样通过；高频（$\omega T\gg 1$）幅值 $\to 0$ 被压死、相位滞后 $-90^\circ$；<strong>转角频率 $\omega=1/T$ 处幅值 $1/\sqrt{2}\approx 0.707$（即 $-3\,\mathrm{dB}$）、相角 $-45^\circ$</strong>。</p>`,
          trapsHtml: R`<ul>
            <li><strong>p.3 课件两处笔误</strong>：第 4 行末项应为 $b_n e^{-s_n t}$（非 $b_1$）；第 5 行极点应为 $-s_1,-s_2,\dots,-s_n$ 具有负实部（漏写后面负号）。</li>
            <li><strong>p.4 算相角象限坑</strong>：直接按 $\arctan(V/U)$ 算只在实部 $U>0$（一、四象限）成立；$U<0$（二、三象限）必须修正 $\pm 180^\circ$。</li>
            <li><strong>角度单位别混加</strong>：输入初相角若给度数（如 $45^\circ$），算出的 $\angle G(j\omega_0)$ 也必须换算成度数再相加。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch5_p002.jpg", caption: "第五章 p.2 频率响应与频率特性核心定义" },
            { src: "assets/slides/ch5_p004.jpg", caption: "第五章 p.4 G(jω)=G(s)|s=jω 与幅频/相频/实频/虚频四量" },
            { src: "assets/slides/ch5_p006.jpg", caption: "第五章 p.6 一阶 RC 低通滤波与频率特性三点总结" },
            { src: "assets/slides/ch5_p007.jpg", caption: "第五章 p.7 例 1：正弦输入求稳态输出原题" }
          ],
          quizIds: ["q-ch5-01"]
        }
      ]
    },
    {
      id: "sec-5-2",
      chapter: "ch5",
      shortTitle: "5.2.1 Nyquist 图",
      title: "第五章（2）· 幅相频率特性图（Nyquist 图，p.8–23）",
      summary: "戴老师两度亲口点名「必考」。掌握 7 大典型环节形状、二阶谐振条件 ζ<0.707、开环 Nyquist 手绘傻瓜 4 步法（含实轴交点秒求）以及看图反判 T1/T2 大小",
      pptLabel: "第五章讲义.pdf（p.8–23）",
      replayLabel: "第 15 讲全讲（11-11）、第 16 讲前半（11-16）",
      defaultDeck: "ch5",
      defaultPage: 11,
      topics: [
        {
          id: "t-52-nyq-elements",
          title: "七大典型环节 Nyquist 轨迹与二阶谐振峰值 (Mr, ωr)",
          priority: "high",
          pages: "第五章 p.8–15",
          pptDeck: "ch5",
          pptPage: 13,
          plainHtml: R`<p>Nyquist 图就是把 $\omega$ 从 $0^+$ 扫到 $+\infty$ 时，复向量 $G(j\omega)$ 的箭头尖端在复平面上走出来的轨迹。注意<strong>这张图上没有专门的 $\omega$ 坐标轴</strong>，所以必须顺着频率增大标出<strong>箭头</strong>和关键点（起点、终点、交轴点）。</p>
          <p><strong>二阶振荡环节为什么会“发胖鼓包（谐振）”？</strong>阻尼比 $\zeta$ 越小，系统越爱共振。但注意两个临界值别搞混：时域阶跃出现振荡超调的条件是 <strong>$\zeta < 1$</strong>，而频域幅频曲线出现大于 1 的谐振峰条件更严，必须是 <strong>$0 < \zeta < \frac{\sqrt{2}}{2} \approx 0.707$</strong>。</p>`,
          teacher: [
            {
              time: "第15讲 38:21–40:30 & 54:56–60:00",
              tag: "惯性下半圆与二阶谐振关联时域超调",
              text: R`① 一阶惯性 $\frac{1}{1+Ts}$ 是圆心 $(\frac{1}{2},0)$、半径 $\frac{1}{2}$ 的<strong>下半圆</strong>，在 $-45^\circ$ 点处 $\omega = 1/T$（极重要特征点）；② 二阶谐振峰值 $M_r$ 与时域超调量 $M_p$ 都<strong>唯一由阻尼比 $\zeta$ 决定</strong>，这就是嵌在这里讲的 5.4 时频指标关系。`
            },
            {
              time: "第15讲 65:50–67:31",
              tag: "方向千万不能画反",
              text: R`对比一阶惯性（下半圆）和纯延迟 $e^{-j\omega\tau}$（顺时针转整圈的单位圆）：老师特意警告“<strong>惯性环节是从右 $(1,0)$ 往左 $(0,0)$ 顺着下半圆走的，方向千万不能错。</strong>”`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>典型环节</th><th>Nyquist 正频轨迹（$\omega:0^+\to+\infty$）</th><th>核心特征点</th></tr></thead>
            <tbody>
              <tr><td>比例 $K>0$</td><td>正实轴上的一个定点 $(K,0)$</td><td>幅值恒 $K$，相角恒 $0^\circ$</td></tr>
              <tr><td>积分 $1/s$ / 微分 $s$</td><td>积分：负虚轴由 $-j\infty \to 0$；微分：正虚轴由 $0 \to +j\infty$</td><td>相角恒 $-90^\circ$ / $+90^\circ$</td></tr>
              <tr><td><strong>一阶惯性 $\frac{1}{1+Ts}$</strong></td><td><strong>圆心 $(\frac{1}{2},0)$、半径 $\frac{1}{2}$ 的下半圆</strong>（由 $(1,0)$ 走到 $(0,0)$）</td><td>$\omega=1/T$ 对应 $(\frac{1}{2},-\frac{1}{2})$，相角 $-45^\circ$</td></tr>
              <tr><td>一阶微分 $1+\tau s$</td><td>垂直射线 $U=1$ 从 $(1,0)$ 垂直向上到 $1+j\infty$</td><td>超前，高通</td></tr>
              <tr><td><strong>二阶振荡</strong></td><td>从 $(1,0)$ 经第四、三象限绕回原点（终角 $-180^\circ$）</td><td><strong>$\omega=\omega_n$ 交负虚轴于 $-j/(2\zeta)$</strong>；$\zeta<0.707$ 在第四象限出谐振峰 $M_r$</td></tr>
              <tr><td>纯延迟 $e^{-\tau s}$</td><td>圆心在原点、半径为 1 的<strong>完整单位圆</strong>顺时针不停绕圈</td><td>幅值恒 1，相角 $-\omega\tau\,\text{rad}$（无失真传输）</td></tr>
            </tbody>
          </table>
          <p><strong>二阶谐振重点双公式（$0 < \zeta < 0.707$）：</strong></p>
          $$\omega_r = \omega_n\sqrt{1 - 2\zeta^2} \;\; (<\omega_n),\qquad M_r = \frac{1}{2\zeta\sqrt{1-\zeta^2}}$$`,
          trapsHtml: R`<ul>
            <li><strong>大坑：把 $\omega_n$ 处的幅值 $\frac{1}{2\zeta}$ 当成谐振峰值 $M_r$。</strong>错。$\omega_n$ 是相角正好 $-90^\circ$ 交负虚轴的地方；真正的最大幅值点 $\omega_r$ 永远小于 $\omega_n$，在第四象限（相角大于 $-90^\circ$）。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch5_p011.jpg", caption: "第五章 p.11 一阶惯性环节下半圆与 -45° 转角点" },
            { src: "assets/slides/ch5_p013.jpg", caption: "第五章 p.13 二阶振荡环节 Nyquist 曲线发胖与谐振峰值推导" },
            { src: "assets/slides/ch5_p014.jpg", caption: "第五章 p.14 二阶幅频谐振峰条件 ζ<0.707" },
            { src: "assets/slides/ch5_p015.jpg", caption: "第五章 p.15 纯延迟环节完整单位圆 vs 一阶惯性对比" }
          ],
          quizIds: ["q-ch5-02"]
        },
        {
          id: "t-52-nyq-sketch",
          title: "开环 Nyquist 图手绘傻瓜 4 步法 & 看图反判 T1、T2 大小",
          priority: "must",
          pages: "第五章 p.16–23",
          pptDeck: "ch5",
          pptPage: 18,
          plainHtml: R`<p>画复杂开环系统 $L(s) = \dfrac{K(1+\tau_1 s)\cdots}{s^\nu(1+T_1 s)(1+T_2 s)\cdots}$ 的 Nyquist 图，根本不用描十几个点。记住两句口诀就能定出 80% 骨架：<strong>“低频起点看型别 $\nu$（每多 1 个积分顺时针多转 $90^\circ$），高频终点看阶次差 $n-m$（决定从哪个象限钻进原点）”</strong>，再算一下与负实轴的交点坐标，光滑连线标箭头就满分。</p>`,
          teacher: [
            {
              time: "第15讲 26:30 & 第19讲 24:58",
              tag: "老师两度亲口点名「重点。」（含录音）",
              text: R`“<strong>一定要会画 Nyquist 图，这是必考的。</strong>不需要画得像艺术品，但<strong>型别与初始相角的关系、零极点数与终止相角的关系、关键交轴点、增频箭头</strong>一定记牢画对。”`,
              audio: "../核对资料/1951801_1497-1524.mp3"
            },
            {
              time: "第15讲 89:48–90:26",
              tag: "看图反判参数 T1、T2 大小考法（含录音）",
              text: R`老师对着 p.18 的 II 型带零点图明确预告：“<strong>考试会把这个图和式子给出来，让你判断分子和分母的时间常数 $T_1$ 和 $T_2$ 谁大谁小。</strong>”`,
              audio: "../核对资料/1951786_5384-5407.mp3"
            }
          ],
          methodHtml: R`<p><strong>开环 Nyquist 手绘满分 4 步模板（最小相位 $K>0$）：</strong></p>
          <ol>
            <li><strong>定起点（$\omega\to 0^+$，起始角 $= -90^\circ\nu$）</strong>：
              <ul>
                <li><strong>0 型（$\nu=0$）</strong>：从正实轴有限点 <strong>$(K, 0)$</strong> 出发；</li>
                <li><strong>I 型（$\nu=1$）</strong>：从下方 $-90^\circ$（$V\to -\infty$）出发，<strong>渐近实部 $U(0^+) = K\big(\sum\tau_j - \sum T_i\big)$</strong>（注意不是 0）；</li>
                <li><strong>II 型（$\nu=2$）</strong>：从最左 $-180^\circ$（$U\to -\infty$）出发，在负实轴下方（第三象限）还是上方（第二象限）看相角大于还是小于 $-180^\circ$。</li>
              </ul>
            </li>
            <li><strong>定终点（$\omega\to +\infty$，切入角 $= -90^\circ(n-m)$）</strong>：当 $n>m$ 时缩回原点 $(0,0)$——差 1 从正下($-90^\circ$)、差 2 从正左($-180^\circ$)、差 3 从正上($-270^\circ$)、差 4 从正右($-360^\circ$)切入原点。</li>
            <li><strong>15 秒秒算负实轴交点（免通分方法）</strong>：若分子是常数 $K$，直接把分母 $D(j\omega)$ 展开成 $\text{实部}+j\cdot\text{虚部}$，<strong>令分母虚部 $= 0$</strong> 解出 $\omega_g > 0$，代回即得交点横坐标 $\dfrac{K}{\text{分母实部}(\omega_g)}$。</li>
            <li><strong>连线标箭头</strong>：顺 $\omega$ 增大标箭头；若后面要判稳且 $\nu\ge 1$，别忘补画无穷远顺时针大圆弧。</li>
          </ol>`,
          trapsHtml: R`<ul>
            <li><strong>I 型起点实部不是 0。</strong>比如 $\dfrac{10}{s(1+0.5s)(1+0.2s)}$ 起始渐近线是竖直线 $U = -10(0.5+0.2) = -7$，在第三象限下方起笔，绝不是贴着负虚轴。</li>
            <li><strong>看图判 $T_1, T_2$ 口诀</strong>：对 $\dfrac{K(1+T_1 s)}{s^2(1+T_2 s)}$，相角 $-180^\circ + \arctan(T_1\omega) - \arctan(T_2\omega)$。<strong>$T_1 > T_2$ 分子超前赢了 $\implies$ 相角 $>-180^\circ$ 走负实轴下方（第三象限）；$T_1 < T_2$ 走负实轴上方（第二象限）。</strong></li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch5_p018.jpg", caption: "第五章 p.18 三阶 I 型交轴计算 & II 型反判 T1/T2 大小原题" },
            { src: "assets/slides/ch5_p019.jpg", caption: "第五章 p.19 0 型、I 型、II 型起点幅值与相角规律总表" },
            { src: "assets/slides/ch5_p021.jpg", caption: "第五章 p.21 增加原点极点(型别) vs 非零极点(阶次)对轨迹的影响" },
            { src: "../配图/回放_1951786_板书80-00.jpg", caption: "第15讲课堂板书：用零极点向量一秒判别超前/滞后" }
          ],
          quizIds: ["q-ch5-03", "q-ch5-04"]
        }
      ]
    },
    {
      id: "sec-5-3",
      chapter: "ch5",
      shortTitle: "5.2.2 Bode 图正画与辨识",
      title: "第五章（3）· 对数频率特性图（Bode 正画 ＋ 实验系统辨识，p.24–39）",
      summary: "考试画幅频图只需画折线。掌握「尾一化 → 锚点 (1, 20lgK) → 拐点加减斜率」，更要重点掌握实验 Bode 图反求传函的 4 步给分大题（含阻尼比与纯延迟校验）",
      pptLabel: "第五章讲义.pdf（p.24–39）",
      replayLabel: "第 16 讲后半（11-16）、第 17 讲全讲（11-23）",
      defaultDeck: "ch5",
      defaultPage: 31,
      topics: [
        {
          id: "t-53-bode-draw",
          title: "七大典型环节 Bode 图与开环幅频折线（渐近线）手绘 3 步法",
          priority: "must",
          pages: "第五章 p.24–34",
          pptDeck: "ch5",
          pptPage: 33,
          plainHtml: R`<p><strong>为什么工程师爱死 Bode 图？</strong>Nyquist 图里串联两个环节要做复杂的复数乘法，根本画不出来；Bode 图给纵轴取对数 $L(\omega)=20\lg|G(j\omega)|$（单位 <code>dB</code>）、横轴按十倍频程（<code>dec</code>）拉开，<strong>所有乘法全变成直线斜率加减法。</strong>一阶惯性过拐点斜率掉 20，一阶零点过拐点斜率升 20，拿把尺子 1 分钟就能画完四阶系统。</p>`,
          teacher: [
            {
              time: "第16讲 79:10 & 92:38",
              tag: "考试作图标准确认（含录音）",
              text: R`老师明确确认：<strong>考试画 Bode 幅频图只要求画渐近线（折线）即可。</strong>并要求务必熟记 p.31–32 七个基本环节总图，以及每过一个分子/分母拐点斜率怎么加减。`,
              audio: "../核对资料/1951799_4745-4765.mp3"
            },
            {
              time: "第17讲 32:55–35:20",
              tag: "两种画法都要懂，先尾一化",
              text: R`“拿到传函<strong>第一步无条件化成尾一标准型</strong>。然后用最低频线过 $(1, 20\lg K)$、斜率 $-20\nu$ 起步，从左往右遇拐点直接改斜率，又快又准。”`
            }
          ],
          methodHtml: R`<p><strong>开环 Bode 幅频折线 3 步满分模板：</strong></p>
          <ol>
            <li><strong>尾一标准化 ＋ 拐点排队</strong>：每个 $(1+Ts)$ 常数项化 1，读出<strong>开环增益 $K$</strong> 和<strong>型别 $\nu$</strong>；把所有拐点频率 $\omega_i = \dfrac{1}{T_i}$（二阶为 $\omega_n$）<strong>从小到大排成一排</strong>。</li>
            <li><strong>画最左段低频母线（黄金锚点）</strong>：
              <ul>
                <li>斜率 $= \mathbf{-20\nu\,\text{dB/dec}}$；</li>
                <li>最左段直线（或其延长线）<strong>必过点 $(\omega=1,\; L=20\lg K\,\text{dB})$</strong>。（快捷口诀：<strong>I 型低频延长线交 0 dB 轴于 $\omega = K$</strong>；<strong>II 型交 0 dB 轴于 $\omega = \sqrt{K}$</strong>）。</li>
              </ul>
            </li>
            <li><strong>从左往右遇拐点加减斜率（算高度用 $\Delta L = k\cdot\lg(\omega_2/\omega_1)$）</strong>：
              <ul>
                <li>分母一阶极点 $\frac{1}{1+Ts}$：斜率 <strong>$-20\,\text{dB/dec}$</strong>；分子一阶零点 $(1+\tau s)$：斜率 <strong>$+20\,\text{dB/dec}$</strong>；</li>
                <li>分母二阶极点：斜率 <strong>$-40\,\text{dB/dec}$</strong>（分子二阶零点 $+40$）。</li>
                <li><em>顺手记 3 个常用对数（没带表也能心算）</em>：$20\lg 2 \approx 6\,\text{dB}$，$20\lg 5 \approx 14\,\text{dB}$，$20\lg 10 = 20\,\text{dB}$。</li>
              </ul>
            </li>
          </ol>`,
          trapsHtml: R`<ul>
            <li><strong>没化尾一就读 $K$</strong>：比如 $\dfrac{24(0.25s+0.5)}{(5s+2)(0.05s+2)}$ 必须提完常数化成 $3\,\dfrac{1+0.5s}{(1+2.5s)(1+0.025s)}$，低频增益是 $K=3$（$9.54\,\text{dB}$），拐点是 $0.4, 2, 40\,\text{rad/s}$，不是 24。</li>
            <li><strong>渐近线误差常识</strong>：一阶惯性在拐点 $\omega=1/T$ 处真实幅值比折线低 <strong>$-3\,\text{dB}$</strong>（在 $0.5/T$ 和 $2/T$ 处低约 $1\,\text{dB}$）；低阻尼二阶在 $\omega_n$ 处真实幅值比折线高 $20\lg\frac{1}{2\zeta}$。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch5_p028.jpg", caption: "第五章 p.28 一阶惯性渐近线与真实曲线 -3 dB 误差" },
            { src: "assets/slides/ch5_p031.jpg", caption: "第五章 p.31–32 七个典型环节 Bode 图重点总表" },
            { src: "assets/slides/ch5_p033.jpg", caption: "第五章 p.33 三拐点开环 Bode 图正画母题" },
            { src: "../配图/第17讲_合成Bode图.jpg", caption: "第17讲课堂讲解：逐段加减斜率合成幅频折线" }
          ],
          quizIds: ["q-ch5-05"]
        },
        {
          id: "t-53-ident",
          title: "最小相位 vs 非最小相位 & 由实验 Bode 图反求传递函数（辨识大题）",
          priority: "must",
          pages: "第五章 p.35–39",
          pptDeck: "ch5",
          pptPage: 38,
          plainHtml: R`<p><strong>什么是最小相位系统？</strong>所有开环零点和极点全部乖乖待在 <strong>$s$ 左半平面</strong>、而且<strong>没有纯延迟 $e^{-\tau s}$</strong> 的系统。为什么叫“最小相位”？因为在幅频图长得一模一样的所有系统里，它的相位滞后变化范围最小，而且<strong>幅频和相频唯一锁死</strong>。</p>
          <p><strong>为什么做实验辨识（由 Bode 图反推 $G(s)$）最后一定要核对相频图？</strong>因为右半平面零点 $(1-\tau s)$ 跟左半平面零点 $(1+\tau s)$ 的幅频图<strong>完全一样</strong>，纯延迟 $e^{-\tau_d s}$ 的幅频更是恒等于 <code>0 dB</code>（完全隐身）。不看相频图就会漏掉它们。</p>`,
          teacher: [
            {
              time: "第17讲 86:51–88:05",
              tag: "辨识大题按步给分答题策略（含录音）",
              text: R`老师对着 p.38 原题手把手教考场怎么写得分高：“<strong>考试时先纯粹根据幅频折线的斜率变化，把传递函数的一般结构式写出来，这一步就已经拿到很大一档分了。</strong>接着再去定 $K$、各转角时间常数 $T_i$、阻尼比 $\zeta$，最后一定用相频图校验。”`,
              audio: "../核对资料/1951800_5245-5266.mp3"
            }
          ],
          methodHtml: R`<p><strong>实验 Bode 图反求传递函数 4 步拿满分模板：</strong></p>
          <ol>
            <li><strong>看斜率写通式</strong>：最左段斜率 $-20\nu \implies$ 写出分母 $s^\nu$；往右每拐一次弯，斜率降 20 加分母 $(1+s/\omega_i)$，升 20 加分子 $(1+s/\omega_i)$，骤降 40 且有谐振包加二阶分母 $\left(1+\frac{2\zeta}{\omega_n}s+\frac{s^2}{\omega_n^2}\right)$。</li>
            <li><strong>用最低频直线（或其延长线）定 $K$</strong>：把最左那段直线顺延到 $\omega=1$ 读纵坐标 $=20\lg K$；或延到 <code>0 dB</code> 交点 $\omega_0$（I 型 $K=\omega_0$，II 型 $K=\omega_0^2$）。 <em>如果 $\omega=1$ 左边已经拐过弯，不能拿拐完后的折线去读 $K$。</em></li>
            <li><strong>有二阶峰求阻尼比 $\zeta$</strong>：看题图给了什么——给峰频 $\omega_r$ 就代 $\zeta = \sqrt{\dfrac{1-(\omega_r/\omega_n)^2}{2}}$；给 $\omega_n$ 处比折线高出 $\Delta L\,\text{dB}$ 就代 $20\lg\left(\dfrac{1}{2\zeta}\right)=\Delta L$。</li>
            <li><strong>相频图校验步骤（查纯延迟 / 非最小相位）</strong>：取高频点 $\omega_0$ 算出最小相位理论角 $\varphi_{\min}(\omega_0)$，与实测角 $\varphi_{\text{实}}(\omega_0)$ 相减得额外滞后 $\Delta\varphi$：
              <ul>
                <li>若 $|\Delta\varphi|$ 随 $\omega$ <strong>持续线性线性增大</strong> $\implies$ 乘上纯延迟 $e^{-\tau s}$，<strong>$\tau = \dfrac{|\Delta\varphi|\cdot\pi}{180^\circ\cdot\omega_0}$</strong>（务必先转弧度）；</li>
                <li>若 $|\Delta\varphi|$ 在高频收敛到固定常数（如 $180^\circ$）$\implies$ 把对应左半平面零点换成右半平面零点 $(1-Ts)$。</li>
              </ul>
            </li>
          </ol>`,
          trapsHtml: R`<ul>
            <li><strong>算纯延迟 $\tau$ 忘换弧度</strong>：比如 $\omega=10$ 处多滞后 $115^\circ$，直接拿 $115/10=11.5\,\text{s}$ 会算错。必须乘 $\pi/180$ 得 $\tau = \frac{115\pi/180}{10} \approx 0.20\,\text{s}$。</li>
            <li><strong>漏延最低频线</strong>：如果第一个拐点在 $\omega_1=0.2 < 1$，读 $K$ 必须拿最左段（$\omega<0.2$）的延长线去交 $\omega=1$ 或 <code>0 dB</code>。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch5_p035.jpg", caption: "第五章 p.35 最小相位 vs 非最小相位零极点向量对比" },
            { src: "assets/slides/ch5_p037.jpg", caption: "第五章 p.37 系统辨识 4 步骤与低频延长线定 K 规则" },
            { src: "assets/slides/ch5_p038.jpg", caption: "第五章 p.38 实测幅频图反求传递函数课堂原题" },
            { src: "assets/slides/ch5_p039.jpg", caption: "第五章 p.39 相频曲线校验补入纯延迟 e^(-0.2s)" }
          ],
          quizIds: ["q-ch5-06"]
        }
      ]
    },
    {
      id: "sec-5-4",
      chapter: "ch5",
      shortTitle: "5.5 几何稳定判据",
      title: "第五章（4）· Nyquist 穿越法、积分辅助圆弧与 Bode 判稳（p.40–52）",
      summary: "本章重点大题区域，涵盖 Z = P − 2N+、两张图正穿越方向为什么相反、非最小相位反例，以及老师硬性要求的“卷面内画无穷远辅助大圆弧”",
      pptLabel: "第五章讲义.pdf（p.40–52）",
      replayLabel: "第 18 讲全讲（11-25）、第 19 讲前半（11-30）",
      defaultDeck: "ch5",
      defaultPage: 44,
      topics: [
        {
          id: "t-54-nyq-stab",
          title: "Nyquist 稳定判据 Z = P − 2N+、穿越法与非最小相位系统",
          priority: "must",
          pages: "第五章 p.40–47",
          pptDeck: "ch5",
          pptPage: 44,
          plainHtml: R`<p><strong>为什么全篇都盯着复平面上的 <code>(-1, j0)</code> 这个点？</strong>因为负反馈闭环特征方程是 $1 + L(s) = 0 \iff L(s) = -1$。把复变函数幅角原理翻译成通俗理解，就是用开环曲线有没有绕 <code>(-1, j0)</code> 圈，去数闭环有几个右半平面坏根 $Z$。</p>
          <p><strong>判稳公式只背这一条（正频率半图 $\omega:0^+\to+\infty$）：</strong></p>
          $$Z = P - 2N_+ = P - 2(N_{\text{正}} - N_{\text{负}})$$
          <ul>
            <li><strong>$P$</strong> ＝ <strong>开环</strong>右半平面极点数（只看开环分母正实部根，<strong>原点积分极点不算进 $P$。</strong>）；</li>
            <li><strong>$Z$</strong> ＝ <strong>闭环</strong>右半平面不稳定极点数（<strong>闭环稳定 $\iff Z = 0$，即 $N_+ = P/2$</strong>，且曲线不过 <code>(-1, j0)</code>）。</li>
          </ul>`,
          teacher: [
            {
              time: "第18讲 57:05–62:14",
              tag: "推导听懂最好，公式与 P、Z 定义必须熟记",
              text: R`老师说幅角原理复变推导用来理解，<strong>首先必须分清 $P$ 是开环右半平面极点数、$Z$ 是闭环右半平面极点数</strong>；正频半图与负频半图关于实轴对称，所以只画 $\omega:0\to+\infty$ 时公式乘以 2 变成 $Z=P-2N_+$。`
            },
            {
              time: "第18讲 67:00–69:58",
              tag: "非最小相位反例：$K$ 越大反而稳定",
              text: R`对 $L(s)=\dfrac{K}{Ts-1}\ (P=1)$，$K>1$ 才闭环稳定。老师强调：“<strong>‘开环放大倍数 $K$ 越大稳定性越差’只适用于常规最小相位系统。</strong>”`
            }
          ],
          methodHtml: R`<p><strong>数穿越次数 $N_+$ 基本原则：只盯住 <code>(-1, j0)</code> 左边那段负实轴 $(-\infty, -1)$。</strong>（右边 $(-1, 0)$ 单位圆内不管穿多少次全都不算数）</p>
          <ul>
            <li><strong>正穿越（$+1$）</strong>：顺着 $\omega$ 增大箭头，<strong>从上往下</strong>穿过 $(-\infty, -1)$（相角增大的逆时针方向）；</li>
            <li><strong>负穿越（$-1$）</strong>：顺着箭头，<strong>从下往上</strong>穿过 $(-\infty, -1)$；</li>
            <li><strong>半次穿越（$\pm\frac{1}{2}$）</strong>：起点（或终点）直接落在 $(-\infty, -1)$ 区间上，往下离开记 $+\frac{1}{2}$，往上离开记 $-\frac{1}{2}$；</li>
            <li><strong>相切弹回</strong>：记 0 次；<strong>直接穿过 <code>(-1, j0)</code></strong>：闭环有虚轴根（临界稳定，判不稳定）。</li>
          </ul>
          <p><strong>验算方法：</strong>如果是 1～3 阶简单开环式，用 Nyquist 判完稳后，顺手花 5 秒列一下闭环特征方程 $1+L(s)=0$ 用劳斯判据核对一下结论——两边一致就是 可靠。</p>`,
          trapsHtml: R`<ul>
            <li><strong>把原点极点算进 $P$</strong>：错误。$\frac{K}{s(Ts+1)}$ 的 $P=0$，不是 $P=1$。</li>
            <li><strong>数错区域</strong>：在 $(-1, 0)$ 之间穿负实轴（比如交在 $-0.5$）属于无效穿越，不要算进 $N_+$。</li>
            <li><strong>开环不稳定 ≠ 闭环不稳定</strong>：只要 $P>0$ 时净正穿越恰好凑出 $N_+ = P/2$，就能用负反馈把开环不稳定对象稳住（如 $P=2$ 配一次净正穿越 $N_+=+1 \implies Z=2-2=0$ 闭环稳定）。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch5_p041.jpg", caption: "第五章 p.41–42 三惯性环节求临界稳定增益 0<K<19.8" },
            { src: "assets/slides/ch5_p042.jpg", caption: "第五章 p.42 开环不稳定 P=1 反例 K/(Ts-1)（K>1 稳定）" },
            { src: "assets/slides/ch5_p044.jpg", caption: "第五章 p.44–46 负实轴 (-∞,-1) 正负穿越与半次穿越法则" },
            { src: "../配图/第18讲_教材四图板书.png", caption: "第18讲课堂板书：四张经典开环曲线判稳对照（务必标箭头）" }
          ],
          quizIds: ["q-ch5-07", "q-ch5-08"]
        },
        {
          id: "t-54-arc-bode",
          title: "含积分环节无穷远辅助圆弧（不画扣分）＋ Bode 图判稳",
          priority: "must",
          pages: "第五章 p.47–52",
          pptDeck: "ch5",
          pptPage: 48,
          plainHtml: R`<p><strong>为什么开环有积分（$1/s^\nu$）必须补画一段无穷远大圆弧？</strong>因为 $s=0$ 处是个极点，Nyquist 围线必须从右边绕个极小半圆躲开它；这个小半圆映射到开环平面上，就变成一段<strong>半径无穷大、顺时针转过 $\nu\times 90^\circ$ 的大圆弧</strong>。如果不画这段虚线大圆弧，II 型、III 型系统在无穷远穿过的负实轴就会被漏数，会导致稳定性结论相反。</p>
          <p><strong>把 Nyquist 穿越翻译到 Bode 图上（超级好数）：</strong></p>
          <ul>
            <li>Nyquist 单位圆外（$|L|>1$） $\iff$ Bode <strong>幅频 $L(\omega) > 0\,\text{dB}$</strong>；</li>
            <li>Nyquist 负实轴 $\iff$ Bode <strong>相频 $-180^\circ$ 线</strong>；</li>
            <li><strong>唯一要反过来记的方向</strong>：在 $L(\omega)>0\,\text{dB}$ 的频段里，相频线<strong>从下往上</strong>穿 $-180^\circ$ 是<strong>正穿越（$+1$）</strong>，<strong>从上往下</strong>穿是<strong>负穿越（$-1$）</strong>。（跟 Nyquist 上下相反，因为 Bode 相角纵轴朝上为增大）</li>
          </ul>`,
          teacher: [
            {
              time: "第18讲 90:17–90:37",
              tag: "作图规范要求：辅助圆弧必画。（含录音）",
              text: R`老师严正警告：“考试画含积分的最小相位系统 Nyquist 判稳图时，<strong>必须把无穷远辅助圆弧画在答卷内并标顺时针方向，不要跟我说无穷远画到试卷外面去了，不画是不算分的。</strong>”`,
              audio: "../核对资料/1951787_5413-5441.mp3"
            },
            {
              time: "第19讲 34:04–37:37",
              tag: "Bode 与 Nyquist 正负穿越方向相反提醒",
              text: R`“大家一定要注意，Nyquist 图从上往下是正穿越，而 <strong>Bode 图在 $L(\omega)>0\,\text{dB}$ 区间里，从下往上穿 $-180^\circ$ 才是正穿越</strong>，两张图方向是反的，不要搞混。”`
            }
          ],
          methodHtml: R`<p><strong>1. 最小相位含积分系统（$K>0$）补画大圆弧口诀：</strong>从正实轴 $(+\infty, j0)$ 起笔，沿<strong>顺时针</strong>画半径 $\infty$ 的虚线大圆弧转过 $\nu\times 90^\circ$，正好接到正频曲线的 $\omega=0^+$ 起点。</p>
          <ul>
            <li><strong>I 型（$\nu=1$）</strong>：顺时针转 $90^\circ$（从 $+\infty$ 经第四象限接到 $-j\infty$，不穿负实轴）；</li>
            <li><strong>II 型（$\nu=2$）</strong>：顺时针转 $180^\circ$（从 $+\infty$ 经下半平面接到 $-\infty$，终点踩在负实轴，与曲线连成整体再数穿越）。</li>
          </ul>
          <p><strong>2. Bode 图判稳 3 步：</strong>① 用荧光笔/铅笔圈出所有幅频 <strong>$L(\omega) > 0\,\text{dB}$</strong> 的频段（其余全无视）；② 只在圈出的频段里数相频线穿 $-180^\circ$ 的正（上穿 $+1$）、负（下穿 $-1$）次数得 $N_+$；③ 代入 $Z = P - 2N_+$ 看是否为 0。</p>`,
          trapsHtml: R`<ul>
            <li><strong>第 18 讲收课反例（非最小相位含积分）</strong>：$L(s)=\dfrac{K(s+3)}{s(s-1)}$ 虽然只有 1 个积分，但低频像 $-3K/s$（负号），$\omega=0^+$ 起点在<strong>正虚轴 $+j\infty$</strong> 而不是负虚轴。此时不能盲抄“从正实轴顺时针补线”，而应令 $s=\varepsilon e^{j\theta}\ (\theta:0\to 90^\circ)$ 看 $L(s)\sim \frac{-3K}{\varepsilon}e^{-j\theta}$ 是从<strong>负实轴 $-\infty$</strong> 顺时针转 $90^\circ$ 到正虚轴 $+j\infty$。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch5_p048.jpg", caption: "第五章 p.48 含积分环节 I/II/III 型顺时针无穷远辅助大圆弧" },
            { src: "assets/slides/ch5_p049.jpg", caption: "第五章 p.49 Nyquist 单位圆/负实轴 与 Bode 0 dB/-180° 一一对应" },
            { src: "assets/slides/ch5_p050.jpg", caption: "第五章 p.50 Bode 图在 L(ω)>0 dB 区间正负穿越计数法则" },
            { src: "assets/slides/ch5_p052.jpg", caption: "第五章 p.52 Bode 图判稳综合例题（P=2 与 P=0 对照）" }
          ],
          quizIds: ["q-ch5-09"]
        }
      ]
    },
    {
      id: "sec-5-5",
      chapter: "ch5",
      shortTitle: "5.6 稳定裕度与校正三频段",
      title: "第五章（5）· 稳定裕度（γ, Kg）、闭环频响与理想三频段（p.53–64）",
      summary: "对应第 19–20 讲，涵盖双交界频率、例 5-10（含 p.58 漏负号勘误）、为什么型别不能超 II 型、以及 p.63 教材外补充的“中频段宽度 ≥ 10倍频程”证明",
      pptLabel: "第五章讲义.pdf（p.53–64）",
      replayLabel: "第 19 讲后半（11-30）+ 第 20 讲全讲（12-07）",
      defaultDeck: "ch5",
      defaultPage: 54,
      topics: [
        {
          id: "t-55-margins",
          title: "相位裕度 γ 与幅值裕度 Kg 计算（精确法＋折线法）& 例 5-10 勘误",
          priority: "must",
          pages: "第五章 p.53–58 + 第20讲",
          pptDeck: "ch5",
          pptPage: 56,
          plainHtml: R`<p><strong>稳定裕度的物理意义：</strong>就是查开环曲线离死线 <code>(-1, j0)</code> 还有多少“安全缓冲距离”。<code>(-1, j0)</code> 同时满足<strong>幅值 $=1$（0 dB）</strong>和<strong>相角 $=-180^\circ$</strong>，所以分两头量：</p>
          <ul>
            <li><strong>先看幅值撞线（0 dB）处的频率 $\omega_c$（剪切频率）</strong>：查此刻相角离 $-180^\circ$ 还差多少度 → <strong>相位裕度 $\gamma = 180^\circ + \varphi(\omega_c)$</strong>（还能再多滞后多少度才炸）。</li>
            <li><strong>再看相角撞线（$-180^\circ$）处的频率 $\omega_g$（相位交界频率）</strong>：查此刻幅值离 0 dB 还有多远 → <strong>幅值裕度 $K_g = \dfrac{1}{|L(j\omega_g)|}$</strong> 或分贝值 <strong>$K_{g,\text{dB}} = -L(\omega_g)$</strong>（增益还能再放大多少倍才炸）。</li>
          </ul>`,
          teacher: [
            {
              time: "第19讲 80:55–82:29",
              tag: "考试计算说明：允许用折线几何关系算 ωc",
              text: R`老师明确放宽：“<strong>用 Bode 图渐近线（折线）的几何关系算出 $\omega_c$，再代入相频式算相位裕度 $\gamma$，我们完全能接受。</strong>因为高次精确方程手算很难，折线有少量误差是正常的。”`
            },
            {
              time: "第20讲 22:00–22:26",
              tag: "再次叮嘱：算三角函数必带科学计算器。（含录音）",
              text: R`第 20 讲算例 5-10 时老师二次叮嘱：“算 $\omega_g$、幅值裕度与相位裕度会出现反三角函数，<strong>考试的时候一定要带计算器啊。</strong>”`,
              audio: "../核对资料/1951802_1328-1350.mp3"
            },
            {
              time: "第20讲 29:19–31:34",
              tag: "例 5-10 必须掌握两点：会画 Bode 图 + 懂单调 K 的矛盾",
              text: R`“例 5-10 要求掌握两点：第一，<strong>这个 Bode 图一定要会画</strong>（I 型三阶无零点，斜率 $-20\to -40\to -60\,\text{dB/dec}$）；第二，理解<strong>单纯调大开环增益 $K$，低频升高（精度↑）、$\omega_c$ 右移（响应变快↑），但相频不变导致稳定裕度明显下降（稳定↓）</strong>——所以只调 $K$ 无法兼顾稳、准、快。”`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>裕度名称</th><th>第 1 步找交界频率</th><th>第 2 步计算公式</th><th>常规稳定条件 / 工程推荐</th></tr></thead>
            <tbody>
              <tr><td><strong>相位裕度 $\gamma$</strong></td><td>幅频过 0 dB（$|L(j\omega_c)|=1$）得 $\omega_c$（可用折线几何比例算）</td><td>$\gamma = 180^\circ + \varphi(\omega_c)$</td><td>$\gamma > 0^\circ$ / 工程 $30^\circ\sim 60^\circ$</td></tr>
              <tr><td><strong>幅值裕度 $K_g$</strong></td><td>相频过 $-180^\circ$（或令分母虚部为 0）得 $\omega_g$</td><td>倍数：$K_g = \dfrac{1}{|L(j\omega_g)|}$<br/>分贝：$K_{g,\text{dB}} = -20\lg|L(j\omega_g)| = -L(\omega_g)$</td><td>$K_g > 1$（即 $K_{g,\text{dB}} > 0\,\text{dB}$）<br/>工程 $> 6\,\text{dB}$</td></tr>
            </tbody>
          </table>
          <p><strong>增益放大 $k$ 倍时的平移规律（第 19 & 20 讲）：</strong>把开环增益乘以 $k$ 倍，<strong>相频图保持不变（$\omega_g$ 绝不变）</strong>，只有幅频图整体向上平移 $+20\lg k\,\text{dB}$，所以新幅值裕度直接减掉 $20\lg k\,\text{dB}$。（比如增益扩大 10 倍，幅值裕度直接降 $20\,\text{dB}$）</p>`,
          trapsHtml: R`<ul>
            <li><strong>第五章课件 p.58 课件印刷勘误（例 5-10）。</strong>增益放大 10 倍（$a$ 从 10 变 100）后，幅频上移 20 dB，课件图解幅值裕度由 $+7.95\,\text{dB}$ 变为 <strong>$-12.05\,\text{dB}$</strong>（精确值为 $+9.54\,\text{dB} \to \mathbf{-10.46\,\text{dB}}$），<strong>课件 p.58 漏印了负号写成了 12 dB。</strong>系统此时已失稳，分贝裕度必须带负号。</li>
            <li><strong>别把两个交界频率代入反了</strong>：算相位裕度代的是<strong>幅频过 0 dB 的 $\omega_c$</strong>；算幅值裕度代的是<strong>相频过 $-180^\circ$ 的 $\omega_g$</strong>。（记法：“张冠李戴交叉查——幅找相、相找幅。”）</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch5_p054.jpg", caption: "第五章 p.54–55 增益交界频率 ωc、相位交界频率 ωg 与相位裕度 γ" },
            { src: "assets/slides/ch5_p056.jpg", caption: "第五章 p.56 幅值裕度 Kg 定义与分贝换算" },
            { src: "assets/slides/ch5_p057.jpg", caption: "第五章 p.57 例 5-10（a=10 时读图算双裕度）" },
            { src: "assets/slides/ch5_p058.jpg", caption: "第五章 p.58 例 5-10（a=100 时注意课件漏印了负号，应为 -12.05 dB）" }
          ],
          quizIds: ["q-ch5-10"]
        },
        {
          id: "t-55-closed-threeband",
          title: "闭环频响（带宽）、为什么不超 II 型 & 中频段宽带 ≥ 10× 证明（p.59–64）",
          priority: "must",
          pages: "第五章 p.59–64 + 第20讲",
          pptDeck: "ch5",
          pptPage: 63,
          plainHtml: R`<p><strong>开环 Bode 图怎么一眼看出闭环性能？</strong>对单位负反馈 $\Phi(j\omega) = \dfrac{L(j\omega)}{1+L(j\omega)}$，把全频段切成三截看就全明白了：</p>
          <ul>
            <li><strong>低频段（$|L|\gg 1$）</strong>：$\Phi \approx 1$（忠实跟踪指令），<strong>低频越“高”、斜率越“陡”（$K$ 大、型别 $\nu$ 高）$\implies$ 稳态精度越高。</strong>但<strong>系统型别一般不能超过 II 型</strong>（III 型低频起步相角就到 $-270^\circ$，单靠一阶微分撑死补 $+90^\circ$，永远回不到 $-180^\circ$ 以上，必然失稳）。</li>
            <li><strong>中频段（穿过 0 dB 的 $\omega_c$ 附近）</strong>：决定动态平稳性和速度。<strong>必须以 <code>-20 dB/dec</code> 斜率穿过 0 dB 且保持足够宽的频带（最好 $\ge 10$ 倍频程）</strong> $\implies$ 相位裕度充足、超调小；剪切频率 $\omega_c$ 越大，闭环 $-3\,\text{dB}$ 带宽 $\omega_b$ 越宽，<strong>响应越快。</strong></li>
            <li><strong>高频段（$|L|\ll 1$）</strong>：$\Phi \approx L$，<strong>高频掉得越快（<code>-40</code>、<code>-60 dB/dec</code>）$\implies$ 抗高频测量噪声能力越强。</strong></li>
          </ul>`,
          teacher: [
            {
              time: "第20讲 13:19–17:56",
              tag: "为什么斜率必须 -20、型别不超 II 型？",
              text: R`“在 $\omega_c$ 附近斜率最好是 <strong>$-20\,\text{dB/dec}$</strong>；若是 $-40$，即便稳定品质也很差；若是 $-60$ 则<strong>一定不稳定</strong>。另外为了保证稳定，<strong>系统型别一般不超过 II 型</strong>（III 型起步 $-270^\circ$，相角裕量不可能大于 0）。<strong>这些结论尤其是第 4 条（中频斜率与宽度）希望大家记住。</strong>”`
            },
            {
              time: "第20讲 68:25–86:20",
              tag: "课堂补充推导：中频 -20 dB/dec 宽度 ≥ 10 倍频程。（p.63–64）",
              text: R`老师专门用 p.63 两个例子证明：光在 $\omega_c$ 一点处斜率是 $-20\,\text{dB/dec}$ 还不够，<strong>左右转折频率 $\omega_1, \omega_2$ 离 $\omega_c$ 越远（中频越平坦宽阔，一般要求宽度 $\ge 10$ 倍频程），相位裕度 $\gamma$ 才越大。</strong>p.64 红字原话：“<strong>以上结论是后面系统综合与校正的理论基础，请熟练掌握。</strong>”`
            }
          ],
          methodHtml: R`<p><strong>第 20 讲 p.63 两个经典定量证明（直接背出结构，算 $\gamma$ 快速求解）：</strong></p>
          <ul>
            <li><strong>模型 1（低频 $-40 \to$ 中高频 $-20\,\text{dB/dec}$）</strong>：$L(j\omega) = \dfrac{K(1+jT_1\omega)}{(j\omega)^2}$，拐点 $\omega_1 = 1/T_1 < \omega_c$。相角 $\varphi(\omega) = -180^\circ + \arctan\dfrac{\omega}{\omega_1}$，故相位裕度：
              $$\gamma = \arctan\!\left(\frac{\omega_c}{\omega_1}\right) \qquad (\text{当 }\omega_c = 2\omega_1\text{ 时 }\gamma = \arctan 2 \approx 63.4^\circ\text{；只要 }\omega_1 < \omega_c\text{ 必有 }\gamma > 45^\circ)$$
            </li>
            <li><strong>模型 2（中低频 $-20 \to$ 高频 $-40\,\text{dB/dec}$）</strong>：$L(j\omega) = \dfrac{K}{j\omega(1+jT_2\omega)}$，拐点 $\omega_2 = 1/T_2 > \omega_c$。相角 $\varphi(\omega) = -90^\circ - \arctan\dfrac{\omega}{\omega_2}$，故相位裕度：
              $$\gamma = 90^\circ - \arctan\!\left(\frac{\omega_c}{\omega_2}\right) = \arctan\!\left(\frac{\omega_2}{\omega_c}\right) \qquad (\omega_2 \text{ 离 }\omega_c\text{ 越远，}\gamma\text{ 越大。})$$
            </li>
          </ul>
          <p><strong>与下一章衔接：</strong>已经掌握第五章全 64 页。下一章将直接基于理想三频段进行串联相位超前校正设计。</p>`,
          trapsHtml: R`<ul>
            <li><strong>带宽与抗噪的永恒矛盾</strong>：闭环带宽 $\omega_b$（闭环幅值降到低频值的 $1/\sqrt{2}$ 即 $-3\,\text{dB}$ 时的频率，近似正比于开环 $\omega_c$）越宽，响应越快，但也放进更多高频噪声——所以 $\omega_c$ 不是越大越好，要兼顾快速性与抗噪。</li>
            <li><strong>II 型系统低频斜率 $-40$ 为什么也能稳定？</strong>只要在 $\omega_c$ 左侧 $\omega_1 < \omega_c$ 处串入一个一阶微分 $(1+T_1 s)$ 把中频拉回 $-20\,\text{dB/dec}$ 即可。而 III 型起步 $-270^\circ$，仅靠单零点最多抬 $+90^\circ$ 依然很难稳定，所以工程上型别一般 $\le \text{II}$ 型。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch5_p060.jpg", caption: "第五章 p.60 闭环频响与 -3 dB 带宽 ωb 定义" },
            { src: "assets/slides/ch5_p062.jpg", caption: "第五章 p.62 理想开环三频段特性（低频高精度、中频 -20 dB/dec、高频抗噪）" },
            { src: "assets/slides/ch5_p063.jpg", caption: "第五章 p.63 第20讲教材外重点：中频宽度 ωc/ω1 与 ω2/ωc 决定相位裕度 γ" },
            { src: "assets/slides/ch5_p064.jpg", caption: "第五章 p.64 第五章四条总结（红字：第六章校正理论基础，请熟练掌握）" }
          ],
          quizIds: ["q-ch5-11", "q-ch5-12"]
        }
      ]
    }
  );
})();
