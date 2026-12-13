(function () {
  const R = String.raw;
  window.CTRL_PAGES = window.CTRL_PAGES || [];
  window.CTRL_PAGES.push(
    {
      id: "u-ch6-1",
      chapter: "ch6",
      shortTitle: "6.1 校正形式与三频段整形（p.1–44）",
      title: "第六章（1）· 系统综合本质、四种校正形式与频响整形方法",
      deck: "ch6",
      pptLabel: "第六章课堂投影.pdf（去重后 14 页）",
      replayLabel: "第 21 讲前半（2026-12-09 00:00–69:50）",
      slides: [
        {
          id: "ch6-s001",
          pageLabel: "投影 p.1",
          pdfPage: 1,
          src: "assets/slides_hd/ch6_p001_1.jpg",
          title: "第六章封面：控制系统的综合与校正",
          level: "brief",
          explainHtml: R`<p>本章为本课程最后一章。前五章解决的是“建模 + 分析”（看已有系统稳不稳、快不快、准不准），本章转入“设计”（指标不达标时，如何加装校正装置把性能改好）。</p>`
        },
        {
          id: "ch6-s002",
          pageLabel: "投影 p.2",
          pdfPage: 2,
          src: "assets/slides_hd/ch6_p002_1.jpg",
          title: "第六章内容目录（6.1–6.5）",
          level: "brief",
          explainHtml: R`<p>目录页，建立全章框架。本章共五节：概述、串联校正装置特性、频率法设计串联校正、反馈校正、复合校正。</p>`,
          teacher: [
            {
              time: "第21讲 00:33–06:40",
              text: R`戴老师明确本章重点在<strong>串联校正</strong>与<strong>复合校正</strong>；6.4 反馈校正只作简要介绍，不再详细展开。`
            }
          ]
        },
        {
          id: "ch6-s003",
          pageLabel: "投影 p.5",
          pdfPage: 5,
          src: "assets/slides_hd/ch6_p005_1.jpg",
          title: "不可变部分与可变部分；校正的两个本质视角",
          level: "key",
          explainHtml: R`<p>拿到一台真实车辆或工业装置时，<strong>执行机构（如电机/液压缸）、被控对象（如节气门/车身）和检测传感器</strong>在机械和硬件选型定下来之后，通常不便再去改动，称为<strong>不可变部分</strong>。真正留给控制工程师发挥的<strong>可变部分</strong>，是前向通道里的放大器和校正装置（在现代汽车电子里，它通常就是运行在控制器 ECU 里的一段控制算法代码）。</p>
          <p><strong>为什么改校正装置就能改变整个系统的性能？</strong>PPT 底部红字给出了两种完全等价的理解视角，建议把两者打通：</p>
          <ul>
            <li><strong>视角一（复频域 / 零极点视角）</strong>：闭环输出响应由闭环极点决定（极点越靠左衰减越快，离虚轴与实轴夹角越小振荡越轻）。串入校正装置就是给系统引入新的零点和极点，把原来位置不好的闭环极点拉到更理想的区域（例如在振荡极点附近配一个零点，就能大幅削弱对应响应分量的权重）。</li>
            <li><strong>视角二（频域 / 频率特性整形视角，本章主线）</strong>：第五章已经证明，开环 Bode 图的低频段管稳态精度、中频段管动态平稳性与速度、高频段管抗噪。所谓校正，就是叠加一个校正网络的 Bode 图，把原系统的开环幅频与相频曲线“整形”成理想的三频段形状。</li>
          </ul>`
        },
        {
          id: "ch6-s004",
          pageLabel: "投影 p.8",
          pdfPage: 8,
          src: "assets/slides_hd/ch6_p008_1.jpg",
          title: "为什么不能只靠调增益 K 解决问题",
          level: "key",
          explainHtml: R`<p>最容易想到的控制器就是一个纯比例放大器——只改开环增益 $K$。看图里两条开环幅频折线（实线 $K$ 大、虚线 $K$ 小）和下方共用的一条相频曲线（因为常数 $K$ 不改变相角）：</p>
          <ul>
            <li>如果系统稳定性差、相位裕量 $\gamma$ 不够，把增益 $K$ 调小，幅频折线整体下移，剪切频率 $\omega_c$ 左移到相角更平缓的区域，$\gamma$ 确实变大了；</li>
            <li>但代价立刻出现：第一，低频段也跟着一起掉下来了，而低频高度直接决定稳态误差系数，所以<strong>稳态误差变大、精度变差</strong>；第二，$\omega_c$ 左移意味着闭环带宽变窄，<strong>系统响应变慢</strong>。</li>
          </ul>
          <p>因此，纯调增益 $K$ 只能让“稳态精度 / 快速性”和“相对稳定性”此消彼长。想要同时稳、准、快，就必须引入随频率变化的动态校正装置，在不同频段分别发力。</p>`
        },
        {
          id: "ch6-s005",
          pageLabel: "投影 p.11",
          pdfPage: 11,
          src: "assets/slides_hd/ch6_p011_1.jpg",
          title: "控制系统的设计任务与校正定义",
          level: "brief",
          explainHtml: R`<p>概念定义页：根据被控对象与性能指标要求，通过改变结构或加入附加元件对固有系统进行再设计，这些附加元件称为校正装置（补偿装置）。</p>`
        },
        {
          id: "ch6-s006",
          pageLabel: "投影 p.13",
          pdfPage: 13,
          src: "assets/slides_hd/ch6_p013_1.jpg",
          title: "性能指标回顾：时域指标与频域指标的对应关系",
          level: "normal",
          explainHtml: R`<p>这一页把第三章和第五章的所有指标汇总在一张图里：稳态看 $e_{ss}$，动态在时域看 $t_r, M_p, t_s$，在闭环频域看 $M_r, \omega_r, \omega_b$，在开环频域看 $K_g, \omega_c, \gamma$。</p>
          <p><strong>为什么要把时域指标翻译成开环频域指标？</strong>因为时域指标虽然最直观，但直接拿微分方程反推控制器参数非常困难；而开环频域指标（特别是 $\gamma$ 和 $\omega_c$）与闭环超调、响应速度有明确的对应关系，并且串联校正时开环 Bode 图可以直接相加，极大简化设计过程。</p>`
        },
        {
          id: "ch6-s007",
          pageLabel: "投影 p.19",
          pdfPage: 19,
          src: "assets/slides_hd/ch6_p019_1.jpg",
          title: "图 6-1 四种典型校正形式的结构框图",
          level: "key",
          explainHtml: R`<p>对照图 6-1 的四张框图，把每种接法的位置和机理一次认清：</p>
          <ol>
            <li><strong>(a) 串联校正</strong>：校正装置 $G_c(s)$ 串接在前向通道中、被控对象前面。注意图中它画在比较点之后、放大与执行机构之前的<strong>低能量纯信号端</strong>，这样不会消耗大功率，只需处理电压信号或算法数据。</li>
            <li><strong>(b) 反馈校正</strong>：把校正装置 $G_c(s)$ 接在系统内部某一部分 $G_2(s)$ 的局部负反馈支路上，构成一个内环。内环闭环传函为 $\dfrac{G_2}{1+G_2 G_c}$；当 $|G_2 G_c| \gg 1$ 时，内环近似等于 $\dfrac{1}{G_c}$，相当于用校正装置取代了原环节的特性。</li>
            <li><strong>(c) 按给定量顺馈补偿的复合校正</strong>：在常规负反馈闭合回路基础上，从给定输入端另拉一条顺馈支路叠加进来，理论上可对任意输入信号实现无静差跟踪。</li>
            <li><strong>(d) 按扰动量前馈补偿的复合校正</strong>：在负反馈回路基础上，直接测出外部扰动信号并经前馈通道提前抵消。这样就能做到<strong>前馈通道专管稳态精度、前向串联通道专管动态性能</strong>，两者分开独立设计。</li>
          </ol>`,
          noteHtml: R`<p><strong>两个容易忽略的工程限制：</strong>第一，反馈校正看着公式 $\approx 1/G_c$ 很理想，但实际对象往往是密闭整体，<strong>内部局部反馈点引不出来</strong>，且取倒数 $1/G_c$ 常导致分子阶次高于分母（出现纯微分，输入突变时输出饱和、物理不可实现）。第二，按扰动前馈复合校正的硬前提是<strong>外部扰动必须可测量</strong>。</p>`,
          quizIds: ["q-ch6-01"]
        },
        {
          id: "ch6-s008",
          pageLabel: "投影 p.21",
          pdfPage: 21,
          src: "assets/slides_hd/ch6_p021_1.jpg",
          title: "四种校正方式的优缺点与选用原则",
          level: "normal",
          explainHtml: R`<p>本页文字总结了上一页图 6-1 中各类校正的特点：串联校正设计简单、便于对信号做放大/积分/微分变换，但串联接入要注意前后级的<strong>负载效应</strong>；反馈校正能削弱被包围环节的参数波动影响，但受限于内部引出点和物理可实现性；复合校正同时提升稳态精度与动态性能，用于综合指标要求较高的场合。</p>`,
          teacher: [
            {
              time: "第21讲 38:00–38:32",
              text: R`工程上系统校正没有唯一答案，满足指标且兼顾技术与成本即可；但老师明确说明，<strong>期末考试题目仍然有标准答案</strong>。`,
              audio: "../核对资料/1951788_2280-2312.mp3"
            }
          ]
        },
        {
          id: "ch6-s009",
          pageLabel: "投影 p.29",
          pdfPage: 29,
          src: "assets/slides_hd/ch6_p029_1.jpg",
          title: "为什么本章采用频率响应设计法",
          level: "normal",
          explainHtml: R`<p>归纳频域法相比时域法的四个实际优势：第一，开环 Bode 图按低/中/高频清楚指出了改进方向（精度不够整低频，裕度不够整中频，噪声大整高频）；第二，串联校正时 $L_{\text{新}}(\omega)=L_0(\omega)+L_c(\omega)$ 直接图形相加，计算量极小；第三，液压、气动等难列微分方程的元件可直接靠扫频实验测出 Bode 图来设计；第四，面对高频测量噪声时，频域衰减斜率一目了然。</p>`
        },
        {
          id: "ch6-s010",
          pageLabel: "投影 p.31",
          pdfPage: 31,
          src: "assets/slides_hd/ch6_p031_1.jpg",
          title: "开环 Bode 图的三频段划分",
          level: "key",
          explainHtml: R`<p>结合图中折线记住三个频段的分界与分工，这是后续所有频域校正的“地图”：</p>
          <ul>
            <li><strong>低频段（第一个转折频率 $\omega_1$ 之前）</strong>：决定<strong>稳态性能</strong>（稳态误差大小）。</li>
            <li><strong>中频段（大约 $\omega_1 \sim 10\omega_c$，覆盖剪切频率 $\omega_c$ 附近）</strong>：决定<strong>动态性能</strong>（相位裕量、超调量、响应速度）。</li>
            <li><strong>高频段（$10\omega_c$ 以后）</strong>：决定<strong>抗高频干扰与噪声抑制能力</strong>。</li>
          </ul>`
        },
        {
          id: "ch6-s011",
          pageLabel: "投影 p.33",
          pdfPage: 33,
          src: "assets/slides_hd/ch6_p033_1.jpg",
          title: "低频段与稳态误差系数（0/I/II 型）的精确对应",
          level: "normal",
          explainHtml: R`<p>复习并衔接第五章结论：在最低频段，高阶惯性和微分项都可以忽略，开环近似为 $G(j\omega)\approx \dfrac{K}{(j\omega)^\nu}$，其对数幅频是一条斜率为 $-20\nu\,\text{dB/dec}$ 的直线，表达为 $L(\omega)=20\lg K - 20\nu\lg\omega$。</p>
          <p>因此直接看低频段就能读出稳态误差系数：0 型看低频水平线高度 $20\lg K_p$；I 型看低频 $-20\,\text{dB/dec}$ 延长线与 $0\,\text{dB}$ 轴交点即为 $\omega = K_v$；II 型看低频 $-40\,\text{dB/dec}$ 延长线与 $0\,\text{dB}$ 轴交点满足 $\omega^2 = K_a$。低频折线越靠上、越陡，稳态误差就越小。</p>`
        },
        {
          id: "ch6-s012",
          pageLabel: "投影 p.36",
          pdfPage: 36,
          src: "assets/slides_hd/ch6_p036_1.jpg",
          title: "一个设计合理的系统应满足的理想三频段准则",
          level: "key",
          explainHtml: R`<p>本页四条是第六章检验校正结果是否合理的直接标准：</p>
          <ol>
            <li><strong>中频段斜率以 $-20\,\text{dB/dec}$ 穿过 $0\,\text{dB}$ 轴为宜</strong>（若以 $-40$ 穿过则裕量太小，$-60$ 必然失稳）。</li>
            <li><strong>低频段和高频段可以有更大的斜率绝对值</strong>：低频陡（型别高）提高稳态精度，但<strong>系统型别不能超过 II 型</strong>（斜率绝对值不超过 $40\,\text{dB/dec}$，因为 III 型低频起步相角就是 $-270^\circ$，无法稳定）；高频陡（如 $-40, -60\,\text{dB/dec}$）有利于滤除高频噪声。</li>
            <li><strong>中频段必须有足够宽的频带</strong>（老师课堂强调最好在 <strong>10 倍频程</strong>以上），只有左右转折点离 $\omega_c$ 足够远，才能保住 $30^\circ\sim 60^\circ$ 的相位裕量，并抵抗一定程度的参数变化。</li>
            <li><strong>$\omega_c$ 的选择取决于快速性与抗噪的折中</strong>：$\omega_c$ 越大响应越快，但带进来的高频干扰也越多。</li>
          </ol>`,
          noteHtml: R`<p>老师在第 21 讲 57:40 特意强调：“低频段和高频段有更大的斜率”指的是<strong>斜率的绝对值更大</strong>（如 $-40$、$-60\,\text{dB/dec}$），不要误解成正斜率。</p>`
        },
        {
          id: "ch6-s013",
          pageLabel: "投影 p.43",
          pdfPage: 43,
          src: "assets/slides_hd/ch6_p043_1.jpg",
          title: "校正设计方法一：综合法（期望特性法）",
          level: "normal",
          explainHtml: R`<p>综合法（也叫期望频率特性法）的思路非常直接：先根据题目给的稳态精度、相位裕量、带宽等指标，按照理想三频段规则画出一张“期望的”开环 Bode 折线 $L_d(\omega)$；然后拿期望特性直接<strong>减去</strong>原系统固有特性 $L_0(\omega)$：</p>
          $$L_c(\omega) = L_d(\omega) - L_0(\omega)$$
          <p>差值折线 $L_c(\omega)$ 对应的就是所需要的串联校正装置 $G_c(s)$。例如原系统在 $\omega_c$ 处是 $-40\,\text{dB/dec}$，期望是 $-20\,\text{dB/dec}$，两者相减得 $+20\,\text{dB/dec}$，立刻就知道要在该频段串入一个斜率为 $+20\,\text{dB/dec}$ 的相位超前环节。</p>`
        },
        {
          id: "ch6-s014",
          pageLabel: "投影 p.44",
          pdfPage: 44,
          src: "assets/slides_hd/ch6_p044_1.jpg",
          title: "校正设计方法二：分析法（试探法）",
          level: "normal",
          explainHtml: R`<p>分析法（试探法）与综合法正好反着来：先根据经验选定一种结构简单、物理上容易搭出来的典型校正装置（比如相位超前或滞后网络），把它叠加到原系统固有特性上算出校正后的性能指标；如果满足要求就结束，不满足就调整参数重新试算。</p>
          <p>它的最大好处是<strong>选出来的校正装置物理上必然容易实现</strong>（而综合法直接相减有时会得到结构过于复杂、难实现的传函）。</p>`
        }
      ]
    },
    {
      id: "u-ch6-2",
      chapter: "ch6",
      shortTitle: "6.2 串联相位超前校正（p.49–74）",
      title: "第六章（2）· 串联校正三类型、相位超前网络公式与 RC 电路实现",
      deck: "ch6",
      pptLabel: "第六章课堂投影.pdf（去重后 6 页）",
      replayLabel: "第 21 讲后半（2026-12-09 69:50–94:06）",
      slides: [
        {
          id: "ch6-s015",
          pageLabel: "投影 p.49",
          pdfPage: 49,
          src: "assets/slides_hd/ch6_p049_1.jpg",
          title: "第二节封面：串联校正装置的形式及其特性",
          level: "brief",
          explainHtml: R`<p>节过渡页，以下正式进入第六章计算核心——串联校正装置的数学模型、频率特性与电路实现。</p>`
        },
        {
          id: "ch6-s016",
          pageLabel: "投影 p.50",
          pdfPage: 50,
          src: "assets/slides_hd/ch6_p050_1.jpg",
          title: "三种串联校正装置的相频曲线对比",
          level: "key",
          explainHtml: R`<p>看右侧三条相频曲线，就能一眼记住三种串联校正装置的分工：</p>
          <ul>
            <li><strong>相位超前（上方曲线，全频段 $\varphi > 0$）</strong>：本质是微分作用强于惯性作用。串进系统后能在中频段提供正相角、抬高相位裕量 $\gamma$，同时使剪切频率 $\omega_c$ 右移加快响应，主要用于<strong>改善动态性能</strong>。</li>
            <li><strong>相位滞后（中间曲线，全频段 $\varphi < 0$）</strong>：本质是先遇到惯性环节再遇到微分环节。它主要用来在<strong>提高稳态精度</strong>的同时尽量少损害系统的相位裕量（原理相对曲折，下节课专门展开）。</li>
            <li><strong>相位滞后—超前（下方先负后正曲线）</strong>：注意顺序<strong>一定是“先滞后、后超前”</strong>——把滞后段放在低频区保稳态精度，把超前段放在中频区拉高相位裕量和响应速度，兼顾稳、准、快。</li>
          </ul>`
        },
        {
          id: "ch6-s017",
          pageLabel: "投影 p.53",
          pdfPage: 53,
          src: "assets/slides_hd/ch6_p053_1.jpg",
          title: "相位超前校正装置：传函、Bode 图与最大超前角推导",
          level: "key",
          explainHtml: R`<p>这一页是第 21 讲最核心的推导页，按顺序列清每一行公式的来龙去脉：</p>
          <ol>
            <li><strong>传递函数（注意戴老师课件约定 $0 < \alpha < 1$）</strong>：
              $$G_c(s) = \alpha\frac{\tau s + 1}{\alpha\tau s + 1} = \frac{s + 1/\tau}{s + 1/(\alpha\tau)}$$
              因为 $\alpha < 1$，所以转折频率 $\dfrac{1}{\tau} < \dfrac{1}{\alpha\tau}$——零点 $-1/\tau$ 位于极点 $-1/(\alpha\tau)$ 的右侧。</li>
            <li><strong>看图 6-2 的 Bode 折线怎么画出来</strong>：低频时 $\tau\omega \ll 1$，幅值为常数 $\alpha$，对应对数高度 $20\lg\alpha < 0\,\text{dB}$；频率升到第一个拐点 $\omega_1 = 1/\tau$（分子微分）时，斜率变为 $+20\,\text{dB/dec}$ 往上爬；升到第二个拐点 $\omega_2 = 1/(\alpha\tau)$（分母惯性）时，斜率再减 $20$ 回到 $0\,\text{dB/dec}$，高频稳定在 $0\,\text{dB}$。</li>
            <li><strong>为什么相角存在极大值？最大超前频率 $\omega_m$ 怎么求？</strong>相频为 $\varphi(\omega) = \arctan(\tau\omega) - \arctan(\alpha\tau\omega)$。在低频（$\omega\to 0$）和高频（$\omega\to\infty$）时两项都趋于相抵，相角回到 $0^\circ$；中间必然有一个拱起的最大值。对 $\omega$ 求导令 $\dfrac{d\varphi}{d\omega}=0$：
              $$\frac{\tau}{1+(\tau\omega)^2} = \frac{\alpha\tau}{1+(\alpha\tau\omega)^2} \implies 1 + \alpha^2\tau^2\omega^2 = \alpha + \alpha\tau^2\omega^2 \implies \alpha(1-\alpha)\tau^2\omega^2 = 1-\alpha \implies \omega_m = \frac{1}{\tau\sqrt{\alpha}}$$
              在对数频率轴上，$\lg\omega_m = \dfrac{1}{2}\left(\lg\dfrac{1}{\tau} + \lg\dfrac{1}{\alpha\tau}\right)$，所以 <strong>$\omega_m$ 恰好位于两个拐点的几何正中点</strong>。</li>
            <li><strong>最大超前角 $\varphi_m$ 与 $\omega_m$ 处的幅值</strong>：把 $\tau\omega_m = \dfrac{1}{\sqrt{\alpha}}$、$\alpha\tau\omega_m = \sqrt{\alpha}$ 代入 $\tan\varphi_m = \dfrac{\frac{1}{\sqrt{\alpha}} - \sqrt{\alpha}}{1 + 1} = \dfrac{1-\alpha}{2\sqrt{\alpha}}$，画直角三角形得斜边 $\sqrt{(1-\alpha)^2 + 4\alpha} = 1+\alpha$，于是直接得到：
              $$\sin\varphi_m = \frac{1-\alpha}{1+\alpha} \implies \varphi_m = \arcsin\!\left(\frac{1-\alpha}{1+\alpha}\right)$$
              同时把 $\omega_m$ 代入幅频式得 $|G_c(j\omega_m)| = \alpha\dfrac{\sqrt{1/\alpha+1}}{\sqrt{\alpha+1}} = \sqrt{\alpha}$，即 $L_c(\omega_m) = 10\lg\alpha\,\text{dB}$（若额外串接增益 $1/\alpha$ 放大器保稳态精度，则补偿后在 $\omega_m$ 处幅值抬升 $+10\lg(1/\alpha) = -10\lg\alpha\,\text{dB}$）。</li>
          </ol>`,
          quizIds: ["q-ch6-02"]
        },
        {
          id: "ch6-s018",
          pageLabel: "投影 p.56",
          pdfPage: 56,
          src: "assets/slides_hd/ch6_p056_1.jpg",
          title: "α 与 φm 的反求关系、α > 0.07 约束与最优放置原则",
          level: "key",
          explainHtml: R`<p>设计超前校正时，往往是先算出系统还差多少度相位裕量（已知所需 $\varphi_m$），再反求参数 $\alpha$。由上一页 $\sin\varphi_m = \dfrac{1-\alpha}{1+\alpha}$ 解出 $\alpha$：</p>
          $$(1+\alpha)\sin\varphi_m = 1 - \alpha \implies \alpha(1+\sin\varphi_m) = 1 - \sin\varphi_m \implies \alpha = \frac{1-\sin\varphi_m}{1+\sin\varphi_m}$$
          <p><strong>为什么 $\alpha$ 不能选得太小？</strong>虽然 $\alpha$ 越小，微分作用频段拉得越宽、$\varphi_m$ 越大，但同时有两个严重副作用：</p>
          <ul>
            <li>无源网络低频增益就是 $\alpha$，$\alpha$ 过小会导致信号严重衰减，必须串联很大的额外放大器（$1/\alpha$ 倍）才能恢复原来的稳态精度；</li>
            <li>超前网络的高频幅值比低频高出 $20\lg(1/\alpha)\,\text{dB}$，本质上是个<strong>高通滤波器</strong>，$\alpha$ 太小会把高频测量噪声大幅放大。</li>
          </ul>
          <p>因此工程中一般要求 <strong>$\alpha > 0.07$，常用 $\alpha = 0.1$</strong>（此时 $\varphi_m \approx 54.9^\circ$）。</p>
          <p><strong>把最大超前角 $\varphi_m$ 放在哪个频率最划算？</strong>应该让 <strong>$\omega_m$ 正好等于校正后新系统的剪切频率 $\omega_c'$</strong>（满足原系统 $L_0(\omega_c') = 10\lg\alpha\,\text{dB}$，补偿后叠加 $-10\lg\alpha$ 正好过 $0\,\text{dB}$）。这样每一度超前角都用在刀刃上，达到同样裕量所需的 $\varphi_m$ 最小，从而 $\alpha$ 能取到最大，增益衰减和高频噪声放大都最轻微。</p>`,
          noteHtml: R`<p><strong>课件公式勘误（投影 p.56 左上角）：</strong>本页 PPT 左上角把反求公式误印成了 <code>α = arcsin[(1-sinφm)/(1+sinφm)]</code>，这是把右边 $\varphi_m$ 公式里的 <code>arcsin</code> 误复制过来了。<strong>正确公式不含 <code>arcsin</code>：$\alpha = \dfrac{1-\sin\varphi_m}{1+\sin\varphi_m}$</strong>，考试按计算器时务必注意。</p>`,
          teacher: [
            {
              time: "第21讲 87:20–88:45",
              text: R`老师在课堂专门提问并总结：把 $\varphi_m$ 作用在校正后新系统的剪切频率 $\omega_c'$ 处最划算，因为此时 $\alpha$ 可以取到最大。`,
              audio: "../核对资料/1951788_5240-5325.mp3"
            }
          ]
        },
        {
          id: "ch6-s019",
          pageLabel: "投影 p.72",
          pdfPage: 72,
          src: "assets/slides_hd/ch6_p072_1.jpg",
          title: "无源校正网络与有源校正网络的优缺点对比",
          level: "normal",
          explainHtml: R`<p>前面算出的 $G_c(s)$ 要落到真实电路里，分无源（纯电阻电容）和有源（阻容 + 集成运放）两类：</p>
          <ul>
            <li><strong>无源网络</strong>：优点是纯阻容元件特性稳定、不用额外供电；但有两个实用硬伤——第一，<strong>输入阻抗低、输出阻抗高</strong>，直接串入前向通道极易产生负载效应，必须另加隔离放大器；第二，能量守恒决定它<strong>只能衰减信号（$\alpha<1$）不能放大</strong>，必须再补一台增益 $1/\alpha$ 的放大器。</li>
            <li><strong>有源网络</strong>：集成运放天然具备极高输入阻抗和极低输出阻抗，基本消除负载效应，并且自带可调增益；缺点是需要供电，受电源波动和温漂影响，特性容易漂移。</li>
          </ul>`
        },
        {
          id: "ch6-s020",
          pageLabel: "投影 p.74",
          pdfPage: 74,
          src: "assets/slides_hd/ch6_p074_1.jpg",
          title: "图 6-3 无源超前 RC 电路与图 6-4 有源运放超前电路推导",
          level: "key",
          explainHtml: R`<p>结合第二章学过的复阻抗与理想运放虚短虚断，本页两个电路都可以直接推出来，不需要死记：</p>
          <ul>
            <li><strong>图 6-3 无源超前 RC 网络</strong>：上支路 $R_1$ 与 $C_1$ 并联，复阻抗 $Z_1(s) = \dfrac{R_1 \cdot \frac{1}{C_1 s}}{R_1 + \frac{1}{C_1 s}} = \dfrac{R_1}{R_1 C_1 s + 1}$。与接地电阻 $R_2$ 分压：
              $$G_c(s) = \frac{U_o(s)}{U_i(s)} = \frac{R_2}{Z_1(s)+R_2} = \frac{R_2(R_1 C_1 s + 1)}{R_1 + R_2(R_1 C_1 s + 1)} = \frac{R_2}{R_1+R_2}\cdot\frac{R_1 C_1 s + 1}{\dfrac{R_2}{R_1+R_2}R_1 C_1 s + 1} = \alpha\frac{\tau s+1}{\alpha\tau s+1}$$
              对照系数一眼读出 $\alpha = \dfrac{R_2}{R_1+R_2} < 1$、$\tau = R_1 C_1$。</li>
            <li><strong>图 6-4 有源运放超前网络</strong>：利用反相端虚地（$U_- = 0$）和虚断，输入电流 $I_i = U_i/R_1$ 全部流入上方 T 型反馈网络，整理即得：
              $$G_c(s) = -K\frac{Ts+1}{T_1 s+1},\qquad K=\frac{R_2+R_3}{R_1},\quad T_1 = R_4 C,\quad T=\left(\frac{R_2 R_3}{R_2+R_3}+R_4\right)C$$
              因为 $T > T_1$，零点 $-1/T$ 仍在极点 $-1/T_1$ 右侧，依然是相位超前网络，同时自带放大倍数 $K$（反相负号只需在前后级调换极性即可消除）。</li>
          </ul>`,
          quizIds: ["q-ch6-03"]
        }
      ]
    }
  );
})();
