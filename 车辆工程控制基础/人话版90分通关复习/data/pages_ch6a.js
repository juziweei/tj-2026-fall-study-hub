(function () {
  const R = String.raw;
  window.CTRL_PAGES = window.CTRL_PAGES || [];
  window.CTRL_PAGES.push(
    {
      id: "u-ch6-1",
      chapter: "ch6",
      shortTitle: "6.1 校正概述与三频段整形（p.1–14）",
      title: "第六章（1）· 校正实质、四种校正形式、三频段准则与设计方法",
      deck: "ch6",
      pptLabel: "第六章讲义.pdf（p.1–14，共 14 页）",
      replayLabel: "第 21 讲前半（2026-12-09 00:00–69:50）",
      slides: [
        {
          id: "ch6-s001",
          pageLabel: "p.1",
          pdfPage: 1,
          src: "assets/slides_hd/ch6_p001.jpg",
          title: "第六章封面：控制系统的综合与校正",
          level: "brief",
          explainHtml: R`<p>本章为《车辆工程控制基础》全课程最后一章。前五章解决的是<strong>建模与分析</strong>（已知系统结构和参数，判断其稳定性、快速性与稳态精度）；本章转入<strong>综合与设计</strong>（当固有系统性能不达标时，如何设计并接入校正装置使系统同时满足给定的稳态与动态指标）。</p>`
        },
        {
          id: "ch6-s002",
          pageLabel: "p.2",
          pdfPage: 2,
          src: "assets/slides_hd/ch6_p002.jpg",
          title: "第六章内容目录（6.1–6.5）",
          level: "brief",
          explainHtml: R`<p>全章共五节：6.1 概述、6.2 串联校正装置的形式及其特性、6.3 用频率特性法确定串联校正装置、6.4 反馈校正、6.5 复合校正。</p>`,
          teacher: [
            {
              time: "第21讲 01:19–02:15",
              tag: "全章重点范围",
              text: R`戴老师明确本章核心重点是<strong>串联校正（6.2–6.3）</strong>与<strong>复合校正（6.5）</strong>；<strong>6.4 反馈校正</strong>因为整门课本质就在讲反馈控制，本章仅作概念性介绍、不再单独展开详细设计。`
            }
          ]
        },
        {
          id: "ch6-s003",
          pageLabel: "p.3",
          pdfPage: 3,
          src: "assets/slides_hd/ch6_p003.jpg",
          title: "不可变部分与可变部分；校正的两个等价实质",
          level: "key",
          explainHtml: R`<p>拿到一台真实车辆或机电系统时，<strong>执行机构</strong>（如电机、液压缸）、<strong>被控对象</strong>（如节气门、车身悬架）和<strong>检测装置</strong>（传感器）在硬件选型定型后通常不便更换，构成系统的<strong>不可变部分</strong>。控制工程师能够修改的<strong>可变部分</strong>，是前向通道中的<strong>放大器与校正装置</strong>（在现代汽车电子中，往往对应运行在控制器 ECU 里的控制算法）。</p>
          <p>PPT 底部红字点出了校正的两个完全等价的理论视角：</p>
          <ul>
            <li><strong>校正实质 1（复频域 / 零极点配置视角）</strong>：闭环系统的动态响应完全由闭环零极点决定（极点越靠左衰减越快，阻尼比越大振荡越轻）。接入校正装置即向系统引入新的零点与极点，将不理想的闭环极点拉至期望区域（或在振荡极点附近配置零点以削弱该振荡模态的留数权重）。</li>
            <li><strong>校正实质 2（频域 / 频率特性整形视角，本章主线）</strong>：依据第五章建立的开环 Bode 图三频段映射关系，叠加校正装置的频率特性，将原系统开环幅频与相频曲线“整形”为满足期望性能指标的形状。</li>
          </ul>`,
          teacher: [
            {
              time: "第21讲 02:30–13:10",
              text: R`老师结合控制系统基本框图强调：建模与分析走完后发现性能不达标，工程上改的就是可变部分（控制环节），本质上是改变开环传递函数从而重塑零极点分布或开环频响形状。`
            }
          ]
        },
        {
          id: "ch6-s004",
          pageLabel: "p.4",
          pdfPage: 4,
          src: "assets/slides_hd/ch6_p004.jpg",
          title: "为什么仅靠调整开环增益 K 无法满足全部指标",
          level: "key",
          explainHtml: R`<p>最简单的控制器是一个纯比例放大器——仅调整开环增益 $K$。观察右侧开环 Bode 图（实线为原系统 $G(s)$，虚线为降低增益后的 $G(s)/K$，下方相频曲线 $\varphi(\omega)$ 共用，因为正实常数不改变相角）：</p>
          <ul>
            <li>若原系统相位裕量 $\gamma = 0^\circ$（临界失稳），把开环增益调小后，幅频折线整体下移，剪切频率从 $\omega_c$ 左移至 $\omega_{c1}$，相角滞后减小，<strong>相位裕量 $\gamma_1$ 显著增大（相对稳定性变好）</strong>；</li>
            <li>但同时付出双重代价：① 低频段幅值同步下移，静态误差系数减小，<strong>稳态误差 $e_{ss}$ 增大（精度变差）</strong>；② $\omega_c$ 左移使闭环带宽变窄，<strong>动态响应变慢</strong>。</li>
          </ul>
          <p>反之，若为减小稳态误差而盲目调大增益 $K$，幅频整体上移，$\omega_c$ 右移，相位裕量急剧恶化甚至失稳。这就是经典的<strong>稳态精度与相对稳定性（相角裕量）矛盾</strong>——单靠常数增益无法解耦，必须引入随频率变化的动态校正装置，在不同频段差异化作用。</p>`,
          teacher: [
            {
              time: "第21讲 13:10–18:20",
              text: R`承接第 20 讲例 5-10（增益放大 10 倍使幅值裕量直接掉 20 dB 由稳变不稳），说明单调增益会导致各维度性能此消彼长，引出动态校正装置的必要性。`
            }
          ]
        },
        {
          id: "ch6-s005",
          pageLabel: "p.5",
          pdfPage: 5,
          src: "assets/slides_hd/ch6_p005.jpg",
          title: "控制系统的设计任务与校正（补偿）定义",
          level: "brief",
          explainHtml: R`<p>概念定义页：<strong>校正（又称补偿）</strong>是指通过改变系统结构或在固有系统中附加装置/元件，对已有系统进行再设计以使其满足给定性能指标。控制系统的设计本质就是寻找并确定合适的校正装置。</p>`
        },
        {
          id: "ch6-s006",
          pageLabel: "p.6",
          pdfPage: 6,
          src: "assets/slides_hd/ch6_p006.jpg",
          title: "性能指标体系：时域指标与开/闭环频域指标的转换",
          level: "normal",
          explainHtml: R`<p>本页汇总了第三章和第五章的全部评价指标：</p>
          <ul>
            <li><strong>稳态精度</strong>：稳态误差 $e_{ss}$（对应静态误差系数 $K_p, K_v, K_a$，由开环低频段唯一确定）。</li>
            <li><strong>动态过渡过程</strong>：时域用上升时间 $t_r$、超调量 $M_p$、调节时间 $t_s$；闭环频域用谐振峰值 $M_r$、谐振频率 $\omega_r$、带宽 $\omega_b$；开环频域用<strong>幅值裕量 $K_g$、剪切频率 $\omega_c$、相位裕量 $\gamma$</strong>。</li>
          </ul>
          <p><strong>为什么要将时域指标翻译成开环频域指标？</strong>时域指标物理意义最直观，但从微分方程反推高阶控制器参数极难解析求解；而开环频域指标（尤其是 $\gamma$ 对应阻尼与超调、$\omega_c$ 对应带宽与速度）在串联校正时支持 Bode 图直接线性叠加，使综合设计大为简化。</p>`,
          teacher: [
            {
              time: "第21讲 19:45–25:45",
              text: R`老师强调要分清闭环频域指标（$M_r, \omega_r, \omega_b$）与开环频域指标（$K_g, \omega_c, \gamma$），本章采用频率特性法设计，核心紧盯<strong>开环频域指标</strong>与稳态误差系数。`
            }
          ]
        },
        {
          id: "ch6-s007",
          pageLabel: "p.7",
          pdfPage: 7,
          src: "assets/slides_hd/ch6_p007.jpg",
          title: "图 6-1 四种典型校正形式的结构框图",
          level: "key",
          explainHtml: R`<p>对照图 6-1 的四幅结构框图，识图时沿信号箭头判断输入取自哪里、输出加到哪个比较点：</p>
          <ol>
            <li><strong>(a) 串联校正（本章重点）</strong>：校正装置 $G_c(s)$ 串联在前向通道、固有部分 $G_0(s)$ 之前。物理上必须安放在<strong>比较点之后、功率放大/执行机构之前的低能量纯信号端</strong>，避免大功率损耗，开环传函直接相乘 $G(s)=G_c(s)G_0(s)$，对数幅频和相频直接相加。</li>
            <li><strong>(b) 反馈校正（作了解）</strong>：将 $G_c(s)$ 接在系统内部局部环节 $G_0(s)$ 的负反馈支路上构成局部内环，等效传函为 $\dfrac{G_0}{1+G_0 G_c}$；当 $|G_0 G_c| \gg 1$ 时近似等于 $\dfrac{1}{G_c}$，相当于用校正装置特性取代被包围环节的特性，从而抑制原环节参数变化与非线性。</li>
            <li><strong>(c) 按给定量顺馈补偿的复合校正</strong>：在常规负反馈回路基础上，从给定输入 $R(s)$ 引出一条不经误差点的顺馈通路 $G_{c2}(s)$ 叠加到前向通道，理论上可无静差跟踪给定信号。</li>
            <li><strong>(d) 按扰动量前馈补偿的复合校正</strong>：直接测量外部扰动信号经前馈通路 $G_{c2}(s)$ 提前抵消扰动影响，实现<strong>前馈专管稳态抗扰精度、前向串联 $G_{c1}(s)$ 专管动态性能</strong>的解耦设计。</li>
          </ol>`,
          noteHtml: R`<p><strong>四大高频工程限制（考试辨析常考）：</strong>① 串联校正放在低能量信号端且需注意<strong>负载效应</strong>；② 反馈校正虽形式简洁，但实际密闭对象往往<strong>找不到内部局部反馈引出点</strong>，且取倒数 $1/G_c$ 易出现分子阶次高于分母的<strong>纯微分（物理不可实现、信号突变即饱和）</strong>；③ 按扰动前馈补偿的硬前提是<strong>外部扰动必须可测量</strong>。</p>`,
          teacher: [
            {
              time: "第21讲 25:45–38:00",
              tag: "重点辨析",
              text: R`老师逐一拆解图 6-1 四种结构的信号流向，特别指出反馈校正“看着哪里不行就用局部反馈干掉哪里”很美，但在密闭系统中常常找不到内部反馈引出点，且物理实现受纯微分制约。`
            }
          ],
          quizIds: ["q-ch6-01"]
        },
        {
          id: "ch6-s008",
          pageLabel: "p.8",
          pdfPage: 8,
          src: "assets/slides_hd/ch6_p008.jpg",
          title: "四种校正方式的选用原则与优缺点总结",
          level: "normal",
          explainHtml: R`<p>本页文字归纳了图 6-1 四种方式的选用依据（信号性质、技术方便度、可选元件、抗扰与经济性等）：串联校正设计简便、易于实现比例/积分/微分等信号变换但须防负载效应；反馈校正可削弱被包围部分参数波动且元件少；复合校正要求扰动可测，能兼顾稳态与动态；高指标系统可同时并用多种校正。</p>`,
          teacher: [
            {
              time: "第21讲 38:00–38:32",
              tag: "考试口径（含原音）",
              text: R`老师明确提示：工程上系统校正满足指标且经济可行即可，理论上没有唯一解；但<strong>「这不是说我们考试没有标准答案，考试题目还是有标准答案的」</strong>。`,
              audio: "../核对资料/1951788_2280-2312.mp3"
            }
          ]
        },
        {
          id: "ch6-s009",
          pageLabel: "p.9",
          pdfPage: 9,
          src: "assets/slides_hd/ch6_p009.jpg",
          title: "为什么本章采用频率响应设计法",
          level: "normal",
          explainHtml: R`<p>相较时域微分方程法，频率响应法（Bode 图设计法）有四项核心工程优势：</p>
          <ol>
            <li><strong>改进方向一目了然</strong>：开环 Bode 图按低/中/高频直接指明该补哪个频段（精度不够整低频，裕度/速度不够整中频，噪声大整高频）；</li>
            <li><strong>图形运算极简</strong>：串联校正时，乘积变加法，$L(\omega) = L_0(\omega) + L_c(\omega)$、$\varphi(\omega) = \varphi_0(\omega) + \varphi_c(\omega)$；</li>
            <li><strong>兼容实验辨识模型</strong>：对液压、气动等难以解析列写微分方程的元件，可直接扫频测出实验 Bode 图进行校正设计；</li>
            <li><strong>高频噪声评估直观</strong>：高频段衰减斜率直接反映系统对高频测量噪声的抑制能力。</li>
          </ol>`,
          teacher: [
            {
              time: "第21讲 41:50–53:55",
              text: R`老师结合第五章频率辨识回顾第三条：当复杂液压/气动元件推不出解析传函时，靠实验扫频拿到 Bode 图即可直接完成频域校正设计。`
            }
          ]
        },
        {
          id: "ch6-s010",
          pageLabel: "p.10",
          pdfPage: 10,
          src: "assets/slides_hd/ch6_p010.jpg",
          title: "开环 Bode 图的三频段划分",
          level: "key",
          explainHtml: R`<p>牢记这张三频段分工图，它是整章频域校正的导航地图：</p>
          <ul>
            <li><strong>低频段（第一个转折频率 $\omega_1$ 之前）</strong> $\longrightarrow$ 决定系统的<strong>稳态性能</strong>（系统型别 $\nu$ 与静态误差系数 $K_p, K_v, K_a$）。</li>
            <li><strong>中频段（$\omega_1 \sim 10\omega_c$，覆盖剪切频率 $\omega_c$ 附近）</strong> $\longrightarrow$ 决定系统的<strong>动态性能</strong>（相对稳定性 $\gamma$、超调量及响应快速性）。</li>
            <li><strong>高频段（$10\omega_c$ 以后）</strong> $\longrightarrow$ 决定系统的<strong>抗高频干扰与噪声抑制能力</strong>。</li>
          </ul>`,
          teacher: [
            {
              time: "第21讲 53:55–57:20",
              text: R`明确三频段界线：低频看 $\omega_1$ 之前，中频看 $\omega_c$ 附近（约 $\omega_1 \sim 10\omega_c$），高频看 $10\omega_c$ 之后。`
            }
          ]
        },
        {
          id: "ch6-s011",
          pageLabel: "p.11",
          pdfPage: 11,
          src: "assets/slides_hd/ch6_p011.jpg",
          title: "低频段方程与 0 / I / II 型稳态误差系数的定量读取",
          level: "normal",
          explainHtml: R`<p>在最低频段（$\omega \ll \omega_1$），所有惯性与微分因子都趋近于 $1$，开环频率特性近似为：</p>
          $$G(j\omega) \approx \frac{K}{(j\omega)^\nu} \implies L(\omega) \approx 20\lg K - 20\nu\lg\omega$$
          <p>令 $L(\omega)=0\,\mathrm{dB}$ 得低频渐近线（或其延长线）与 $0\,\mathrm{dB}$ 轴交点满足 $\omega^\nu = K$，从而直接对应三类系统的稳态误差系数：</p>
          <ul>
            <li><strong>0 型（$\nu=0$）</strong>：低频为水平线，高度 $20\lg K_p$，$K_p = K$，$K_v = K_a = 0$；</li>
            <li><strong>I 型（$\nu=1$）</strong>：低频斜率 $-20\,\mathrm{dB/dec}$，其延长线交 $0\,\mathrm{dB}$ 轴于 $\omega_1 = K_v$（同时在 $\omega=1$ 处高度为 $20\lg K$）；</li>
            <li><strong>II 型（$\nu=2$）</strong>：低频斜率 $-40\,\mathrm{dB/dec}$，其延长线交 $0\,\mathrm{dB}$ 轴于 $\omega_2 = \sqrt{K_a}$，即 $K_a = \omega_2^2$。</li>
          </ul>
          <p>因此，低频段折线越靠上（$K$ 越大）、斜率绝对值越大（型别 $\nu$ 越高），稳态精度越高。</p>`
        },
        {
          id: "ch6-s012",
          pageLabel: "p.12",
          pdfPage: 12,
          src: "assets/slides_hd/ch6_p012.jpg",
          title: "一个设计合理的系统的理想三频段四项准则",
          level: "key",
          explainHtml: R`<p>本页四条是第六章构造期望频率特性（综合法）以及校验校正结果是否合理的直接标尺：</p>
          <ol>
            <li><strong>中频段以 $-20\,\mathrm{dB/dec}$ 斜率穿过 $0\,\mathrm{dB}$ 轴为宜</strong>：若以 $-40\,\mathrm{dB/dec}$ 穿过则相角裕量过小，$-60\,\mathrm{dB/dec}$ 通常已失稳。</li>
            <li><strong>低频段和高频段可有更大的斜率（指绝对值更大）</strong>：低频陡（如 $-40\,\mathrm{dB/dec}$）代表高型别、高稳态精度，但<strong>系统型别不能超过 II 型</strong>（III 型低频起步相角已达 $-270^\circ$，极难稳定）；高频陡（如 $-40, -60\,\mathrm{dB/dec}$）能迅速衰减高频噪声。</li>
            <li><strong>中频段必须有足够宽的频带</strong>（工程常取约 <strong>10 倍频程</strong>，如 $\omega_2/\omega_1 \approx 8\sim 10$）：只有左右转折点远离 $\omega_c$，才能保证 $30^\circ\sim 60^\circ$ 的相位裕量，并抵抗对象参数波动。</li>
            <li><strong>$\omega_c$ 大小取决于快速性与抗噪的权衡</strong>：$\omega_c$ 越大响应越快、带宽越宽，但引入的高频干扰也越多。</li>
          </ol>`,
          noteHtml: R`<p><strong>用词防误解：</strong>戴老师在第 21 讲 57:35 特意提醒，「低频段和高频段有更大的斜率」是指<strong>斜率绝对值更大</strong>（如 $-40\,\mathrm{dB/dec}$、$-60\,\mathrm{dB/dec}$），而非正斜率。</p>`,
          teacher: [
            {
              time: "第21讲 57:20–61:50",
              tag: "核心检验标准",
              text: R`老师强调系统型别不能超过 II 型，并再次重复：低频管稳态精度，中频管动态性能（$\omega_c$ 管快慢、$-20\,\mathrm{dB/dec}$ 宽度管相对稳定性），高频管抗干扰。`
            }
          ]
        },
        {
          id: "ch6-s013",
          pageLabel: "p.13",
          pdfPage: 13,
          src: "assets/slides_hd/ch6_p013.jpg",
          title: "校正设计方法一：综合法（期望频率特性法）",
          level: "normal",
          explainHtml: R`<p><strong>综合法（期望频率特性法）</strong>的逻辑是“先画目标，再做减法”：先根据题目给定的稳态误差、相位裕量 $\gamma^*$ 和剪切频率 $\omega_c$ 要求，按理想三频段准则画出期望开环对数幅频折线 $L_e(\omega)$，然后直接减去固有系统特性 $L_0(\omega)$：</p>
          $$L_c(\omega) = L_e(\omega) - L_0(\omega)$$
          <p>差值折线 $L_c(\omega)$ 对应的传递函数就是所需的串联校正装置 $G_c(s)$。例如在 $\omega_c$ 附近原系统为 $-40\,\mathrm{dB/dec}$、期望为 $-20\,\mathrm{dB/dec}$，两者相减得 $+20\,\mathrm{dB/dec}$，立刻反推出需要在此频段引入超前环节。</p>
          <p><strong>特点</strong>：思路清晰，通常<strong>一次设计即可成功</strong>（无需反复试凑迭代），特别适合设计结构较复杂的滞后-超前校正；但构造 $L_e(\omega)$ 时需兼顾物理可实现性（例如高频段尽量借用原系统高频极点，避免校正装置阶次过高）。</p>`
        },
        {
          id: "ch6-s014",
          pageLabel: "p.14",
          pdfPage: 14,
          src: "assets/slides_hd/ch6_p014.jpg",
          title: "校正设计方法二：分析法（试探法）",
          level: "normal",
          explainHtml: R`<p><strong>分析法（试探法）</strong>的逻辑与综合法相反，是“先选定型网络，再叠加校验、不达标则迭代”：先根据原系统不足选定物理上易于实现的典型校正装置（超前或滞后），算出参数后叠加上去检验校正后的 $\gamma'$ 与 $\omega_c'$；若不满足要求则调整修正参数重新试算。</p>
          <p><strong>特点</strong>：选出的校正装置<strong>物理上必然易于实现</strong>；缺点是存在试凑迭代过程。注意底部红字：综合法与分析法既可用频率响应法实现，也可用根轨迹法实现。</p>`,
          teacher: [
            {
              time: "第21讲 67:25–69:50",
              text: R`老师补充说明：本课程未讲第四章根轨迹，期末考试统一只用<strong>频率响应法（Bode 图）</strong>，但考研同学需要自行补学根轨迹法。`
            }
          ]
        }
      ]
    },
    {
      id: "u-ch6-2",
      chapter: "ch6",
      shortTitle: "6.2 超前/滞后/滞后-超前网络（p.15–26）",
      title: "第六章（2）· 相位超前、相位滞后与滞后-超前网络及 RC/运放实现",
      deck: "ch6",
      pptLabel: "第六章讲义.pdf（p.15–26，共 12 页）",
      replayLabel: "第 21 讲后半（12-09 69:50–94:06）+ 第 22 讲前半（12-14 00:00–58:40）",
      slides: [
        {
          id: "ch6-s015",
          pageLabel: "p.15",
          pdfPage: 15,
          src: "assets/slides_hd/ch6_p015.jpg",
          title: "第二节封面：串联校正装置的形式及其特性",
          level: "brief",
          explainHtml: R`<p>节过渡页。本节先系统推导三种无源/有源串联校正网络（相位超前、相位滞后、相位滞后-超前）的传递函数、Bode 图、极值频率与电路实现，再衔接工程最常用的 PID 控制器。</p>`
        },
        {
          id: "ch6-s016",
          pageLabel: "p.16",
          pdfPage: 16,
          src: "assets/slides_hd/ch6_p016.jpg",
          title: "三种串联校正装置的相频曲线总览与分工",
          level: "key",
          explainHtml: R`<p>看右侧三条相频曲线，一眼定型三类串联校正装置的核心分工：</p>
          <ul>
            <li><strong>相位超前（上方曲线，全频段 $\varphi(\omega) > 0$）</strong>：本质是一阶微分强于一阶惯性。作用在<strong>中频段</strong>，既提供正相角抬高相位裕量 $\gamma$，又使剪切频率 $\omega_c$ 右移加快响应，主要用于<strong>改善动态性能</strong>。</li>
            <li><strong>相位滞后（中间曲线，全频段 $\varphi(\omega) < 0$）</strong>：先遇到惯性极点再遇到微分零点。作用在<strong>低中频段</strong>，利用其高频幅值衰减把 $\omega_c$ 拉回（左移），从而在<strong>允许提高低频增益改善稳态精度</strong>的同时尽量不恶化稳定裕量。</li>
            <li><strong>相位滞后—超前（下方曲线，先负后正）</strong>：顺序<strong>严格是「先滞后、后超前」</strong>——低频用滞后保稳态精度，中频用超前拉高相位裕量与响应速度，兼顾稳、准、快。</li>
          </ul>`,
          teacher: [
            {
              time: "第21讲 73:20–75:30",
              tag: "顺序易考",
              text: R`老师反复叮嘱：滞后-超前校正<strong>一定是先滞后、再超前</strong>——滞后放在低频管稳态精度，超前放在中频管动态性能，绝不可写反。`
            }
          ]
        },
        {
          id: "ch6-s017",
          pageLabel: "p.17",
          pdfPage: 17,
          src: "assets/slides_hd/ch6_p017.jpg",
          title: "相位超前校正装置：传函、Bode 图与最大超前角推导",
          level: "key",
          explainHtml: R`<p>本页为第六章第一个核心推导页，务必把每一步推导吃透：</p>
          <ol>
            <li><strong>传递函数（戴老师课件统一约定分度系数 $0 < \alpha < 1$）</strong>：
              $$G_c(s) = \alpha\frac{\tau s + 1}{\alpha\tau s + 1} = \frac{s + 1/\tau}{s + 1/(\alpha\tau)} = \frac{s - z_c}{s - p_c}$$
              因 $0 < \alpha < 1$，故转折频率 $\dfrac{1}{\tau} < \dfrac{1}{\alpha\tau}$，即<strong>零点 $-1/\tau$ 位于极点 $-1/(\alpha\tau)$ 的右侧</strong>（离虚轴更近，微分先起作用）。</li>
            <li><strong>Bode 幅频折线（图 6-2）</strong>：低频（$\omega < 1/\tau$）高度为 $20\lg\alpha < 0\,\mathrm{dB}$（衰减）；在 $\omega_1 = 1/\tau$ 处遇零点，斜率变为 $+20\,\mathrm{dB/dec}$ 上升；在 $\omega_2 = 1/(\alpha\tau)$ 处遇极点，斜率回落为 $0\,\mathrm{dB/dec}$，高频停在 $0\,\mathrm{dB}$。</li>
            <li><strong>最大超前频率 $\omega_m$ 推导</strong>：相频 $\varphi(\omega) = \arctan(\tau\omega) - \arctan(\alpha\tau\omega) > 0$。对 $\omega$ 求导令 $\dfrac{d\varphi}{d\omega}=0$：
              $$\frac{\tau}{1+(\tau\omega)^2} - \frac{\alpha\tau}{1+(\alpha\tau\omega)^2} = 0 \implies 1 + \alpha^2\tau^2\omega^2 = \alpha + \alpha\tau^2\omega^2 \implies \alpha(1-\alpha)\tau^2\omega^2 = 1-\alpha \implies \omega_m = \frac{1}{\tau\sqrt{\alpha}}$$
              取对数有 $\lg\omega_m = \dfrac{1}{2}\!\left(\lg\dfrac{1}{\tau} + \lg\dfrac{1}{\alpha\tau}\right)$，说明<strong>$\omega_m$ 恰好位于两个转折频率的对数几何正中点</strong>。</li>
            <li><strong>最大超前角 $\varphi_m$ 与 $\omega_m$ 处幅值</strong>：将 $\tau\omega_m = 1/\sqrt{\alpha}$、$\alpha\tau\omega_m = \sqrt{\alpha}$ 代入和差角公式：
              $$\tan\varphi_m = \frac{\frac{1}{\sqrt{\alpha}} - \sqrt{\alpha}}{1 + \frac{1}{\sqrt{\alpha}}\cdot\sqrt{\alpha}} = \frac{1-\alpha}{2\sqrt{\alpha}}$$
              由直角三角形斜边 $\sqrt{(1-\alpha)^2 + 4\alpha} = 1+\alpha$，立即得到：
              $$\sin\varphi_m = \frac{1-\alpha}{1+\alpha} \implies \varphi_m = \arcsin\!\left(\frac{1-\alpha}{1+\alpha}\right)$$
              在 $\omega_m$ 处无源网络幅值 $|G_c(j\omega_m)| = \sqrt{\alpha}$（即 $10\lg\alpha\,\mathrm{dB}$）；若串接 $1/\alpha$ 倍放大器补偿低频衰减，则补偿后在 $\omega_m$ 处幅值抬升 <strong>$+10\lg(1/\alpha) = -10\lg\alpha\,\mathrm{dB}$</strong>。</li>
          </ol>`,
          quizIds: ["q-ch6-02"]
        },
        {
          id: "ch6-s018",
          pageLabel: "p.18",
          pdfPage: 18,
          src: "assets/slides_hd/ch6_p018.jpg",
          title: "α 与 φm 的反求关系、α > 0.07 限制与超前双作用",
          level: "key",
          explainHtml: R`<p>实际设计中，通常先算出需要补充的最大超前角 $\varphi_m$，再反求参数 $\alpha$。由 $\sin\varphi_m = \dfrac{1-\alpha}{1+\alpha}$ 直接移项解得：</p>
          $$\alpha = \frac{1 - \sin\varphi_m}{1 + \sin\varphi_m}$$
          <p><strong>为什么 $\alpha$ 不能无限制地取小？</strong>虽然 $\alpha\downarrow \Rightarrow \varphi_m\uparrow$（微分作用频段拉宽，相角超前量增大），但有两个硬制约：</p>
          <ul>
            <li>无源网络低频增益就是 $\alpha$，$\alpha$ 过小意味着信号衰减严重，必须配很大倍数的额外放大器（$1/\alpha$ 倍）才能恢复原稳态精度；</li>
            <li>超前网络是<strong>高通滤波器</strong>，高频增益比低频高出 $20\lg(1/\alpha)\,\mathrm{dB}$，$\alpha$ 过小会剧烈放大高频测量噪声。</li>
          </ul>
          <p>因此工程中一般要求 <strong>$\alpha > 0.07$，常用 $\alpha = 0.1$</strong>（此时 $\varphi_m \approx 54.9^\circ$）。</p>
          <p><strong>超前校正的两大核心作用（第 22 讲开场重点补讲）</strong>：用放大器补偿掉 $\alpha$ 后，超前网络在中高频幅值为正，因此串入系统会同时产生两个效果：① <strong>补偿相角滞后，提高相位裕量 $\gamma$（相对稳定性提高）</strong>；② <strong>使剪切频率 $\omega_c$ 右移，展宽带宽，加快动态响应速度</strong>。</p>`,
          noteHtml: R`<p><strong>【课件公式勘误 · p.18 左上角】</strong>PPT 左上角把反求公式误印成了 <code>α = arcsin[(1-sinφm)/(1+sinφm)]</code>，多复制了一个 <code>arcsin</code>！<strong>正确公式不含 <code>arcsin</code>：$\alpha = \dfrac{1-\sin\varphi_m}{1+\sin\varphi_m}$</strong>（例如 $\varphi_m=30^\circ$ 时 $\alpha = \frac{1-0.5}{1+0.5}=\frac{1}{3}$）。</p>`,
          teacher: [
            {
              time: "第21讲 87:20–88:45",
              tag: "最划算放置原则（含原音）",
              text: R`老师课堂提问并总结：把最大超前角 $\varphi_m$ 精准作用在<strong>校正后新系统的剪切频率 $\omega_c'$</strong> 处最划算，因为此时所需 $\varphi_m$ 最小、$\alpha$ 可取到最大，增益衰减和高频噪声放大都最轻。`,
              audio: "../核对资料/1951788_5240-5325.mp3"
            },
            {
              time: "第22讲 07:39–11:45",
              tag: "课前回顾补充",
              text: R`戴老师开场特意补清：补偿掉前端系数 $\alpha$ 后，超前网络幅频在中高频大于 0 dB，因此除了补相角裕量，<strong>必然会使 $\omega_c$ 右移</strong>从而加快响应速度。`
            }
          ]
        },
        {
          id: "ch6-s019",
          pageLabel: "p.19",
          pdfPage: 19,
          src: "assets/slides_hd/ch6_p019.jpg",
          title: "无源校正网络与有源校正网络的优缺点与负载效应",
          level: "normal",
          explainHtml: R`<p>校正网络落到硬件电路分无源（纯阻容）和有源（阻容 + 集成运放）两类：</p>
          <ul>
            <li><strong>无源校正网络</strong>：优点是纯阻容元件特性稳定、不需外部电源；缺点有二——① <strong>输入阻抗低、输出阻抗高</strong>（且输入输出阻抗相互耦合），直接接入前后级会拉偏分压关系产生<strong>负载效应</strong>，必须另加隔离放大器；② 能量守恒决定了它<strong>只能衰减、没有放大能力</strong>（需另加 $1/\alpha$ 增益补偿放大器）。</li>
            <li><strong>有源校正网络</strong>：借助运放深度负反馈的<strong>虚短与虚断</strong>，输入阻抗高、输出阻抗近乎为零（输出电流由外电源提供），实现了<strong>输入/输出阻抗完全解耦、消除负载效应</strong>，且自带可调放大增益；缺点是需要供电，受电源波动与温漂影响，特性易漂移。</li>
          </ul>`,
          teacher: [
            {
              time: "第22讲 11:45–17:10 & 25:36",
              text: R`老师用电路分压从机理上解释了负载效应：输入阻抗非无穷大会把前级输出 $U_i$ 拉垮，输出阻抗非零会使后级接入后改变 $U_o$；而有源运放电路实现了输入/输出阻抗的彻底解耦。`
            }
          ]
        },
        {
          id: "ch6-s020",
          pageLabel: "p.20",
          pdfPage: 20,
          src: "assets/slides_hd/ch6_p020.jpg",
          title: "图 6-3 无源超前 RC 电路与图 6-4 有源运放超前电路推导",
          level: "key",
          explainHtml: R`<p>利用第二章的复阻抗分压与理想运放虚短虚断，两个电路均可直接推得，无需死背：</p>
          <ul>
            <li><strong>图 6-3 无源超前 RC 网络</strong>：上支路 $R_1 \parallel C_1$ 的复阻抗 $Z_1(s) = \dfrac{R_1 \cdot \frac{1}{C_1 s}}{R_1 + \frac{1}{C_1 s}} = \dfrac{R_1}{R_1 C_1 s + 1}$。与接地电阻 $R_2$ 分压：
              $$G_c(s) = \frac{U_o(s)}{U_i(s)} = \frac{R_2}{Z_1(s) + R_2} = \frac{R_2(R_1 C_1 s + 1)}{R_1 + R_2(R_1 C_1 s + 1)} = \frac{R_2}{R_1+R_2}\cdot\frac{R_1 C_1 s + 1}{\dfrac{R_2}{R_1+R_2}R_1 C_1 s + 1} = \alpha\frac{\tau s + 1}{\alpha\tau s + 1}$$
              对照系数即得 $\alpha = \dfrac{R_2}{R_1+R_2} < 1$、$\tau = R_1 C_1$。</li>
            <li><strong>图 6-4 有源运放超前网络</strong>：反相端虚地（$u_- = u_+ = 0$）、虚断（$i_- = 0$），输入电流 $I_i = U_i/R_1$ 经上方 T 型网络（$R_2, R_3$ 节点与对地支路 $R_4$、$C$ 串联）流向 $U_o$。列出中间节点 $U_A$ 的 KCL 方程消去 $U_A$ 即得：
              $$G_c(s) = -K\frac{Ts + 1}{T_1 s + 1},\qquad K = \frac{R_2+R_3}{R_1},\quad T_1 = R_4 C,\quad T = \left(\frac{R_2 R_3}{R_2+R_3} + R_4\right)C$$
              因 $T > T_1$，零点 $-1/T$ 仍在极点 $-1/T_1$ 右侧，保持相位超前特性，同时可自由设定放大倍数 $K$（负号为单级反相运放固有，可在后续级调换极性消除）。</li>
          </ul>`,
          teacher: [
            {
              time: "第22讲 17:10–26:20",
              text: R`老师在黑板完整推导了图 6-4 有源电路，强调其输入阻抗就等于 $R_1$（可独立选大）、输出阻抗近似为 0，且增益 $K$ 不必像无源电路那样受限于 $<1$。`
            }
          ],
          quizIds: ["q-ch6-03"]
        },
        {
          id: "ch6-s021",
          pageLabel: "p.21",
          pdfPage: 21,
          src: "assets/slides_hd/ch6_p021.jpg",
          title: "相位滞后校正装置：传函、Bode 图与最大滞后角推导",
          level: "key",
          explainHtml: R`<p>将超前网络的参数换到 $\beta > 1$ 且取消前端衰减因子，即得<strong>相位滞后校正装置</strong>：</p>
          <ol>
            <li><strong>传递函数（注意分度系数 $\beta > 1$）</strong>：
              $$G_c(s) = \frac{\tau s + 1}{\beta\tau s + 1} = \frac{1}{\beta}\cdot\frac{s + 1/\tau}{s + 1/(\beta\tau)} = \frac{1}{\beta}\cdot\frac{s - z_c}{s - p_c}\qquad (\beta > 1)$$
              因为 $\beta > 1$，所以转折频率 <strong>$\dfrac{1}{\beta\tau} < \dfrac{1}{\tau}$</strong>——<strong>极点 $-1/(\beta\tau)$ 在零点 $-1/\tau$ 的右侧</strong>（低频先遇惯性极点，故全频段相角恒为负）。</li>
            <li><strong>Bode 图特征</strong>：低频（$\omega < \frac{1}{\beta\tau}$）幅值为 $0\,\mathrm{dB}$（<strong>不衰减直流与低频信号</strong>）；在 $\omega_1 = \frac{1}{\beta\tau}$ 处下折，斜率 $-20\,\mathrm{dB/dec}$；在 $\omega_2 = \frac{1}{\tau}$ 处回平为 $0\,\mathrm{dB/dec}$，高频稳定在 <strong>$-20\lg\beta\,\mathrm{dB}$</strong>（呈现<strong>低通衰减特性</strong>）。</li>
            <li><strong>最大滞后频率与最大滞后角</strong>：相频 $\varphi(\omega) = \arctan(\tau\omega) - \arctan(\beta\tau\omega) < 0$，求导令 $\dfrac{d\varphi}{d\omega}=0$ 得：
              $$\omega_m = \frac{1}{\tau\sqrt{\beta}},\qquad \varphi_m = \arcsin\!\left(\frac{1-\beta}{1+\beta}\right) < 0$$
              同样，$\omega_m$ 恰好是两个转折频率 $\dfrac{1}{\beta\tau}$ 与 $\dfrac{1}{\tau}$ 的对数几何中点。</li>
          </ol>`,
          teacher: [
            {
              time: "第22讲 26:20–30:40",
              text: R`老师提醒：虽然推导公式形式与超前网络高度对称（把 $\alpha<1$ 换成 $\beta>1$），但切记 Bode 图横轴是对数坐标，$\omega_m = 1/(\tau\sqrt{\beta})$ 在两拐点的几何正中，且这里低频增益为 1（0 dB）、高频衰减 $-20\lg\beta$。`
            }
          ]
        },
        {
          id: "ch6-s022",
          pageLabel: "p.22",
          pdfPage: 22,
          src: "assets/slides_hd/ch6_p022.jpg",
          title: "滞后校正的真实机理与设计铁律 1/τ ≪ ωc′",
          level: "key",
          explainHtml: R`<p>滞后校正本身全频段都是负相角，为什么反而能提高系统的相位裕量？<strong>这是全章最容易误解、但吃透后最清晰的机理</strong>：</p>
          <ul>
            <li><strong>不靠相角，靠高频幅值衰减！</strong>滞后网络像一只低通滤波器（通常选 $\beta = 10$，$\beta$ 越大高频噪声抑制越强）。它并不是把低频凭空抬高，而是<strong>先按稳态误差要求调大原系统开环增益 $K$（保稳态精度），再串联滞后网络在低中频段向下“折”掉 $20\lg\beta\,\mathrm{dB}$，把右移出去的剪切频率强行拉回左侧（$\omega_c$ 左移）</strong>到原系统相角本身就比较平缓的低频点，从而换取足够的相位裕量。</li>
            <li><strong>核心设计铁律（防滞后负相角误伤 $\omega_c'$）</strong>：既然滞后网络在两拐点附近会引入明显负相角，就必须把它的两个拐点（尤其是较大的第二转折频率 $\omega_2 = 1/\tau$）远远推到新剪切频率 $\omega_c'$ 的左侧：
              $$\omega_2 = \frac{1}{\tau} \ll \omega_c' \quad \text{（工程常取 }\frac{1}{\tau} \approx \frac{\omega_c'}{10}\text{，题目中也可取 }\frac{\omega_c'}{4}\sim\frac{\omega_c'}{10}\text{）}$$
              这样到了 $\omega_c'$ 处，滞后网络已完全进入高频平直段（幅值恒为 $-20\lg\beta$），其残留负相角被压到很小（约 $-5^\circ\sim -15^\circ$），不会破坏原系统在 $\omega_c'$ 处的相位裕量。</li>
          </ul>
          <p><strong>代价</strong>：$\omega_c$ 左移意味着闭环带宽变窄、<strong>瞬态响应速度变慢</strong>。</p>`,
          noteHtml: R`<p><strong>概念纠偏（第 22 讲 31:10 老师原话）：</strong>讲义写“(1) 提高系统低频响应增益”，指的是<strong>相对于中高频（被衰减了 $20\lg\beta$），低频相对增益提高了 $\beta$ 倍</strong>——实质是允许我们在不破坏稳定裕量的前提下放心提高开环增益 $K$，而不是无源滞后网络自己凭空放大低频信号。</p>`,
          teacher: [
            {
              time: "第22讲 30:40–44:50",
              tag: "反复强调 · 必记原则",
              text: R`老师在 38:30–41:45 以及第 24 讲 10:25、72:26 多次强调：<strong>$\omega_2 = 1/\tau \ll \omega_c'$（常取 $\omega_c'/10$）是滞后校正必须牢记的铁律</strong>，否则滞后网络自身带来的负相角会直接把新 $\omega_c'$ 处的相位裕量吃掉。`
            }
          ],
          quizIds: ["q-ch6-04"]
        },
        {
          id: "ch6-s023",
          pageLabel: "p.23",
          pdfPage: 23,
          src: "assets/slides_hd/ch6_p023.jpg",
          title: "图 6-6 无源滞后 RC 电路与图 6-7 有源运放滞后电路推导",
          level: "key",
          explainHtml: R`<p>同样用复阻抗分压与理想运放反相比例公式直接推导：</p>
          <ul>
            <li><strong>图 6-6 无源滞后 RC 网络</strong>：接地支路为 $R_2$ 与 $C$ 串联，复阻抗 $Z_2(s) = R_2 + \dfrac{1}{Cs}$，与串联电阻 $R_1$ 分压：
              $$G_c(s) = \frac{U_o(s)}{U_i(s)} = \frac{R_2 + \frac{1}{Cs}}{R_1 + R_2 + \frac{1}{Cs}} = \frac{R_2 Cs + 1}{(R_1 + R_2)Cs + 1} = \frac{\tau s + 1}{\beta\tau s + 1}$$
              读出 $\tau = R_2 C$，$\beta = \dfrac{R_1 + R_2}{R_2} > 1$。令 $s=0$（电容开路）得直流增益 $G_c(0)=1$，高频 $s\to\infty$（电容短路）得 $G_c(\infty) = \dfrac{R_2}{R_1+R_2} = \dfrac{1}{\beta}$，5 秒验算无误！</li>
            <li><strong>图 6-7 有源运放滞后网络</strong>：输入阻抗 $Z_1(s) = R_1$；反馈支路为 $R_2$ 与 $(R_3 \parallel C)$ 串联：
              $$Z_f(s) = R_2 + \frac{R_3}{R_3 Cs + 1} = \frac{(R_2+R_3)\!\left(\frac{R_2 R_3}{R_2+R_3}Cs + 1\right)}{R_3 Cs + 1}$$
              由反相运放传函 $G_c(s) = -\dfrac{Z_f(s)}{Z_1(s)} = -K\dfrac{\tau s + 1}{\beta\tau s + 1}$，立得：
              $$K = \frac{R_2+R_3}{R_1},\qquad \tau = \frac{R_2 R_3}{R_2+R_3}C,\qquad \beta\tau = R_3 C \implies \beta = \frac{R_2+R_3}{R_2} > 1$$</li>
          </ul>`,
          noteHtml: R`<p><strong>【课件公式勘误 · p.23 右下角图 6-7】</strong>本页 PPT 底部把有源滞后网络的 $\beta$ 误印成了 <code>β = (R2+R3)/R1 > 1</code>（与前面的增益 $K=(R_2+R_3)/R_1$ 写重了）！按上面严格复阻抗推导，$\beta\tau = R_3 C$ 而 $\tau = \frac{R_2 R_3}{R_2+R_3}C$，两式相除得<strong>正确表达式为 $\beta = \dfrac{R_2 + R_3}{R_2} > 1$</strong>（只与反馈支路电阻比有关，与输入电阻 $R_1$ 无关；若按原误印式，当 $R_1 > R_2+R_3$ 时甚至不满足 $\beta > 1$）。</p>`
        },
        {
          id: "ch6-s024",
          pageLabel: "p.24",
          pdfPage: 24,
          src: "assets/slides_hd/ch6_p024.jpg",
          title: "相位滞后-超前校正装置：传函、带阻 Bode 图与相频特性",
          level: "key",
          explainHtml: R`<p>当原系统既要求高稳态精度（低频增益大）、又要求快响应与大相位裕量（高 $\omega_c$、大 $\gamma$）时，单一超前或单一滞后都力不从心，需将两者串联组合成<strong>相位滞后-超前校正装置</strong>：</p>
          $$G_c(s) = \underbrace{\frac{\tau_1 s + 1}{\beta\tau_1 s + 1}}_{\text{低频滞后段}}\cdot\underbrace{\frac{\tau_2 s + 1}{\frac{1}{\beta}\tau_2 s + 1}}_{\text{中高频超前段}}\qquad (\beta > 1,\; \tau_1 > \tau_2)$$
          <p><strong>看懂图 6-8 的四个转折频率（从小到大排布）与“带阻滤波器”形状</strong>：</p>
          <ol>
            <li>$\omega_1 = \dfrac{1}{\beta\tau_1}$（滞后极点）：从 $0\,\mathrm{dB}$ 下折，斜率 $-20\,\mathrm{dB/dec}$，相角转负；</li>
            <li>$\omega_2 = \dfrac{1}{\tau_1}$（滞后零点）：回平为 $0\,\mathrm{dB/dec}$，高度停在 $-20\lg\beta\,\mathrm{dB}$ 的“谷底”；</li>
            <li>$\omega_3 = \dfrac{1}{\tau_2}$（超前零点）：斜率上抬为 $+20\,\mathrm{dB/dec}$，相角翻正进入超前区；</li>
            <li>$\omega_4 = \dfrac{\beta}{\tau_2}$（超前极点）：斜率回到 $0\,\mathrm{dB/dec}$，高频恢复到 $0\,\mathrm{dB}$。</li>
          </ol>
          <p>中间频段被压低 $-20\lg\beta\,\mathrm{dB}$、低频和高频均为 $0\,\mathrm{dB}$，因此幅频上呈典型的<strong>带阻（陷波）滤波特性</strong>；高频斜率归零，不恶化高频噪声抑制能力。</p>`,
          teacher: [
            {
              time: "第22讲 44:50–53:50",
              text: R`老师强调：滞后-超前校正本质上与工程中的 PID 校正一脉相承，一定要保证<strong>低频滞后（提稳态精度）、中高频超前（提动态性能）</strong>，即 $\tau_1 > \tau_2$。`
            }
          ]
        },
        {
          id: "ch6-s025",
          pageLabel: "p.25",
          pdfPage: 25,
          src: "assets/slides_hd/ch6_p025.jpg",
          title: "滞后-超前校正的作用与图 6-9 无源滞后-超前网络",
          level: "normal",
          explainHtml: R`<p><strong>作用一句话总结</strong>：利用超前部分改善系统瞬态（动态）性能，利用滞后部分提高系统稳态精度。</p>
          <p><strong>图 6-9 无源滞后-超前网络</strong>相当于把无源超前（$R_1 \parallel C_1$）与无源滞后（$R_2$ 串 $C_2$）合在同一级分压电路里。记 $\tau_1 = R_1 C_1$、$\tau_2 = R_2 C_2$、耦合时间常数 $\tau_{12} = R_1 C_2$，用复阻抗分压立即得：</p>
          $$G_c(s) = \frac{(\tau_1 s + 1)(\tau_2 s + 1)}{\tau_1 \tau_2 s^2 + (\tau_1 + \tau_2 + \tau_{12})s + 1} = \frac{(\tau_1 s + 1)(\tau_2 s + 1)}{(T_1 s + 1)(T_2 s + 1)}$$
          <p>对照分母二次项系数得 $T_1 T_2 = \tau_1 \tau_2 \implies \dfrac{T_1}{\tau_1} = \dfrac{\tau_2}{T_2} = \beta > 1$（正是两个时间常数比互为倒数、共用同一个 $\beta$ 的原因！），且满足时间常数大小顺序 $T_1 > \tau_1 > \tau_2 > T_2$。</p>`
        },
        {
          id: "ch6-s026",
          pageLabel: "p.26",
          pdfPage: 26,
          src: "assets/slides_hd/ch6_p026.jpg",
          title: "图 6-10 有源滞后-超前网络与 PID 调节器的等价转化",
          level: "key",
          explainHtml: R`<p>观察图 6-10 有源运放电路：输入支路为 $R_1 \parallel C_1$（$Z_1 = \dfrac{R_1}{R_1 C_1 s + 1}$），反馈支路为 $R_2$ 与 $C_2$ 串联（$Z_f = \dfrac{R_2 C_2 s + 1}{C_2 s}$）。由反相运放公式直接相除：</p>
          $$G_c(s) = -\frac{Z_f(s)}{Z_1(s)} = -\frac{(R_1 C_1 s + 1)(R_2 C_2 s + 1)}{R_1 C_2 s} = -\frac{(\tau_1 s + 1)(\tau_2 s + 1)}{T s}$$
          <p>其中 $\tau_1 = R_1 C_1,\; \tau_2 = R_2 C_2,\; T = R_1 C_2$。把分子展开并逐项除以 $T s$：</p>
          $$G_c(s) = -\left(\frac{\tau_1 + \tau_2}{T} + \frac{1}{Ts} + \frac{\tau_1 \tau_2}{T}s\right) = -K_p\!\left(1 + \frac{1}{T_I s} + T_D s\right)$$
          <p>其中 $K_p = \dfrac{\tau_1+\tau_2}{T},\; T_I = \tau_1+\tau_2,\; T_D = \dfrac{\tau_1\tau_2}{\tau_1+\tau_2}$。这就从电路层面直接打通了<strong>有源滞后-超前网络（含原点极点） $\Longleftrightarrow$ 经典 PID 调节器</strong>的内在等价性！</p>`,
          teacher: [
            {
              time: "第22讲 55:00–58:40",
              text: R`老师强调：图 6-10 分母出现纯积分 $s$（即滞后极点推到原点），相频上仍是“先滞后、后超前”，展开后自然写成标准 PID 控制器形式，由此引出后续 PID 控制的频域分析。`
            }
          ]
        }
      ]
    },
    {
      id: "u-ch6-3",
      chapter: "ch6",
      shortTitle: "6.2 PID 控制器的频域分析（p.27–36）",
      title: "第六章（3）· P / PD / PI / PID 控制器的时频特性与串联网络对应",
      deck: "ch6",
      pptLabel: "第六章讲义.pdf（p.27–36，共 10 页）",
      replayLabel: "第 22 讲后半（2026-12-14 58:40–96:09）+ 第 23 讲课前回顾（12-21 00:00–07:15）",
      slides: [
        {
          id: "ch6-s027",
          pageLabel: "p.27",
          pdfPage: 27,
          src: "assets/slides_hd/ch6_p027.jpg",
          title: "PID 控制的定义与 P / PD / PI / PID 四种基本组合",
          level: "normal",
          explainHtml: R`<p><strong>PID 控制</strong>即对偏差信号 $e(t)$ 进行比例（P）、积分（I）和微分（D）线性组合运算后生成控制量 $u(t)$，工程中以串联校正为主，共有四种实用形式：</p>
          <ul>
            <li>P 控制：$G_c(s) = K_p$</li>
            <li>PD 控制：$G_c(s) = K_p + T_d s$</li>
            <li>PI 控制：$G_c(s) = K_p + \dfrac{1}{T_i s}$</li>
            <li>PID 控制：$G_c(s) = K_p + \dfrac{1}{T_i s} + T_d s$</li>
          </ul>
          <p>注意看清 PPT 中符号口径：此处采用<strong>并联独立参数式</strong>（$K_p$ 为比例系数、$T_i$ 为积分时间常数、$T_d$ 为微分时间常数），部分教材写成串联提取 $K_p$ 式 $K_p(1 + \frac{1}{T_I s} + T_D s)$，做题时务必看清题目给定的传函写法。</p>`,
          teacher: [
            {
              time: "第22讲 62:20–62:40",
              tag: "工程铁律",
              text: R`为什么四种组合里<strong>没有单独的 I 控制，也没有单独的 D 控制</strong>？老师明确指出：纯积分单独出现极易导致系统失稳（劳斯表缺项或相角猛降 $-90^\circ$），必须配零点组成 PI；纯微分对常值偏差无输出，也绝不单独使用。`
            }
          ]
        },
        {
          id: "ch6-s028",
          pageLabel: "p.28",
          pdfPage: 28,
          src: "assets/slides_hd/ch6_p028.jpg",
          title: "PID 控制的工程优势与数字 PID 离散化实现",
          level: "brief",
          explainHtml: R`<p>PID 之所以成为工业界应用最广泛的控制策略，在于其不强依赖被控对象的精确数学模型、参数整定灵活且极易用单片机/ECU 软件实现：在离散时间下，<strong>积分运算用累加求和近似，微分运算用前后两拍偏差的差分近似</strong>，即构成数字 PID 控制。</p>`,
          teacher: [
            {
              time: "第22讲 58:40–64:40",
              text: R`老师简要板书了数字 PID 的离散实现思想（求和代积分、差分代微分），帮助理解车载 ECU 里的控制代码本质。`
            }
          ]
        },
        {
          id: "ch6-s029",
          pageLabel: "p.29",
          pdfPage: 29,
          src: "assets/slides_hd/ch6_p029.jpg",
          title: "P 控制（纯比例）对系统性能的影响：频域与阻尼比双视角",
          level: "key",
          explainHtml: R`<p>纯比例控制器 $G_c(s) = K_p$ 本质是一个增益可调放大器，不改变相频曲线 $\varphi(\omega)$，只把开环幅频折线沿纵轴上下平移 $20\lg K_p\,\mathrm{dB}$：</p>
          <ul>
            <li><strong>当 $K_p > 1$（幅频整体上移）</strong>：低频增益增大 $\Rightarrow$ <strong>稳态误差减小</strong>；剪切频率右移（$\omega_c \to \omega_c'$） $\Rightarrow$ <strong>过渡过程时间缩短（变快）</strong>；但在更右侧频率处原系统相角更负 $\Rightarrow$ <strong>相位裕量减小（$\gamma' < \gamma$），系统稳定程度变差</strong>（从二阶闭环特征式看，增大 $K_p$ 使 $\omega_n\uparrow$ 而阻尼比 $\zeta\downarrow$，振荡加剧）。因此<strong>仅适用于原系统稳定裕量充分大</strong>的场合。</li>
            <li><strong>当 $K_p < 1$（幅频整体下移）</strong>：影响正好相反——相位裕量增大，但稳态误差变大、响应变慢。</li>
          </ul>`,
          teacher: [
            {
              time: "第22讲 64:40–70:20",
              text: R`老师从 Bode 图（幅频平移）与第三章二阶闭环特征方程（$\omega_n$ 增大、$\zeta$ 减小）两个视角相互印证了 $K_p > 1$ 对稳、快、准三指标的影响。`
            }
          ]
        },
        {
          id: "ch6-s030",
          pageLabel: "p.30",
          pdfPage: 30,
          src: "assets/slides_hd/ch6_p030.jpg",
          title: "PD 控制的预测特性与微分超前时间 Td",
          level: "normal",
          explainHtml: R`<p>PD 控制律 $u(t) = K_p e(t) + T_d \dot{e}(t)$（此处对应 $G_c(s) = K_p + T_d s$；若写成 $K_p(1+T_d s)$ 则超前时间为 $T_d$）。因为微分项 $\dot{e}(t)$ 反映偏差信号的<strong>变化率（变化趋势）</strong>，当偏差刚出现斜坡上升时，控制输出立刻产生一个阶跃提前量，相当于把纯比例控制的输出在时间轴上向左提前了超前时间 $T_d$。</p>
          <p><strong>注意底部红字辨析</strong>：所谓“预测特性”只是利用当前时刻的变化速率外推趋势，<strong>微分控制不可能预测尚未发生的突变作用</strong>。</p>`
        },
        {
          id: "ch6-s031",
          pageLabel: "p.31",
          pdfPage: 31,
          src: "assets/slides_hd/ch6_p031.jpg",
          title: "PD 控制的 Bode 图改造效果及高频噪声致命缺陷",
          level: "key",
          explainHtml: R`<p>从框图和 Bode 图看 $G_c(s) = K_p(1 + T_d s)$（$K_p=1$ 时就是纯一阶微分环节）：在转折频率 $1/T_d$ 之后，幅频以 $+20\,\mathrm{dB/dec}$ 持续上升，相角提供最高 $+90^\circ$ 的正相角超前：</p>
          <ul>
            <li><strong>优点</strong>：在中频段相当于引入一个开环零点（可抵消原系统大时间常数惯性极点），使<strong>相位裕量 $\gamma$ 增大、$\omega_c$ 右移加快响应</strong>；当 $K_p = 1$ 时不改变低频高度，稳态性能不变。</li>
            <li><strong>致命缺点（与超前校正网络的核心区别！）</strong>：理想 PD 在高频段斜率一直维持 $+20\,\mathrm{dB/dec}$ <strong>“收不住”</strong>，高频增益无限增大，极易将高频测量噪声剧烈放大导致执行机构饱和、系统抗干扰能力恶化！而前面学过的<strong>相位超前网络</strong>在第二个拐点 $1/(\alpha\tau)$ 处有惯性极点把高频斜率拉回 $0\,\mathrm{dB/dec}$，能“收住”高频增益。</li>
            <li>此外，微分只在瞬态变化期间起作用，稳态时 $\dot{e}=0$ 失去调节能力，故<strong>一般不单独使用</strong>。</li>
          </ul>`,
          teacher: [
            {
              time: "第22讲 75:54–76:50",
              tag: "重点对比",
              text: R`戴老师重点将 PD 与相位超前网络对照：两者都用来改善动态性能，但超前网络在高频能“收住”，而理想 PD 在高频收不住、易放大噪声并引起执行器饱和。`
            }
          ]
        },
        {
          id: "ch6-s032",
          pageLabel: "p.32",
          pdfPage: 32,
          src: "assets/slides_hd/ch6_p032.jpg",
          title: "PI 控制器的记忆功能",
          level: "brief",
          explainHtml: R`<p>PI 控制器 $G_c(s) = K_p + \dfrac{1}{T_i s} = \dfrac{K_p T_i s + 1}{T_i s}$ 包含积分项 $\frac{1}{T_i}\int_0^t e(\tau)\,d\tau$。如图示，当脉冲偏差在 $t_0$ 时刻消失归零后，纯比例输出立刻归零，而 PI 控制因对历史偏差的累积保留了非零常值输出，体现出<strong>记忆功能</strong>——这正是积分能彻底消除常值稳态误差的物理原因。</p>`
        },
        {
          id: "ch6-s033",
          pageLabel: "p.33",
          pdfPage: 33,
          src: "assets/slides_hd/ch6_p033.jpg",
          title: "PI 控制的频域特性与限制积分频段原则",
          level: "key",
          explainHtml: R`<p>观察右侧 PI 控制的 Bode 图，它由<strong>1 个原点积分极点</strong>与<strong>1 个负实开环零点</strong>组成：</p>
          <ul>
            <li><strong>一个积分环节 $\longrightarrow$ 系统型别加 1，提高稳态精度</strong>（例如将 0 型升为 I 型以消除阶跃稳态误差）；</li>
            <li><strong>一个开环零点 $\longrightarrow$ 弥补纯积分对稳定性的破坏</strong>：纯积分在全频段带来 $-90^\circ$ 相角滞后与 $-20\,\mathrm{dB/dec}$ 斜率下降，极易导致系统失稳；加入零点后，在转折频率 $\omega_1$ 之后幅频变平（$0\,\mathrm{dB/dec}$），相角由 $-90^\circ$ 逐步恢复到 $0^\circ$。</li>
          </ul>
          <p><strong>设计铁律（与滞后校正完全一致）</strong>：必须把 PI 的转折频率 $\omega_1 = \dfrac{1}{K_p T_i}$（串联式为 $\dfrac{1}{T_i}$）设在<strong>远小于截止频率 $\omega_c$ 的低频段</strong>（$\omega_1 \ll \omega_c$），通过增大 $K_p$ 或 $T_i$ 将积分引起的 $-90^\circ$ 滞后牢牢锁在低频区，避免恶化中频段 $\omega_c$ 处的相位裕量。</p>`,
          noteHtml: R`<p><strong>【课件公式混用与印刷勘误 · p.33 左侧】</strong>本页前两行按<strong>并联式</strong>写为 $G_c(s) = K_p + \dfrac{1}{T_i s} = \dfrac{K_p T_i s + 1}{T_i s}$（对应右图所标转折频率 $\omega_1 = \dfrac{1}{K_p T_i}$）；但第三行突然切换成了<strong>串联标准式</strong> $G_c(j\omega) = K_p\dfrac{1+jT_i\omega}{jT_i\omega}$（其转折频率为 $1/T_i$），且第四行漏印了字母 <code>l</code>（印成 <code>-20 g Tiω</code>，应为 <code>-20 lg(Tiω)</code>）。复习时认准两套一致写法即可：<br/>
          · 并联式 $K_p + \frac{1}{T_i s} = \frac{1+K_p T_i s}{T_i s}$ $\Rightarrow$ 拐点 $\omega_1 = \frac{1}{K_p T_i}$，$\varphi_c(\omega) = \arctan(K_p T_i\omega) - 90^\circ$；<br/>
          · 串联式 $K_p(1 + \frac{1}{T_i s}) = K_p\frac{1+T_i s}{T_i s}$ $\Rightarrow$ 拐点 $\omega_1 = \frac{1}{T_i}$，$\varphi_c(\omega) = \arctan(T_i\omega) - 90^\circ$。</p>`,
          teacher: [
            {
              time: "第22讲 85:04–91:24",
              tag: "重点提问 · 必理解",
              text: R`戴老师重点提醒：纯积分绝对不能单独使用（劳斯表易缺项失稳）；采用 PI 时要通过调节 $K_p$（或 $T_i$）使转折频率尽量低、远离 $\omega_c$，把积分的负面相位影响严格限制在低频段。`
            }
          ],
          quizIds: ["q-ch6-05"]
        },
        {
          id: "ch6-s034",
          pageLabel: "p.34",
          pdfPage: 34,
          src: "assets/slides_hd/ch6_p034.jpg",
          title: "PID 控制器的零极点结构：1 个原点极点 + 2 个负实零点",
          level: "key",
          explainHtml: R`<p>将 PID 控制器通分并因式分解（要求判别式 $K_p^2 \ge \dfrac{4T_d}{T_i}$ 以保证两零点为负实数）：</p>
          $$G_c(s) = K_p + \frac{1}{T_i s} + T_d s = \frac{T_d T_i s^2 + K_p T_i s + 1}{T_i s} = \frac{\left(\dfrac{1}{T_1}s + 1\right)\left(\dfrac{1}{T_2}s + 1\right)}{T_i s}$$
          <p>其中两个转折频率（零点位置绝对值）为 $T_{1,2} = \dfrac{1}{2T_d}\!\left[K_p \pm \sqrt{K_p^2 - \dfrac{4T_d}{T_i}}\right]$。结构作用一目了然：</p>
          <ul>
            <li><strong>一个原点极点（$1/s$）</strong>：系统型别加 1 $\longrightarrow$ <strong>提高稳态精度</strong>；</li>
            <li><strong>两个负实部零点</strong>：在低中频抵消积分滞后、在中高频提供超前相角与增宽带宽 $\longrightarrow$ <strong>提高动态性能</strong>。</li>
          </ul>
          <p>看右下角速度输入响应图：相比只有 P 和 PD，PID 在初始阶段因 D 提前响应、随后因 I 持续累加抬升输出，兼具快速与无静差优势。</p>`,
          noteHtml: R`<p><strong>【课件公式勘误 · p.34 首行分母】</strong>本页首行最右侧因式分解式的分母把 <code>Ti s</code> 误印成了 <code>T2 s</code>（与分子里的 $T_2$ 冲突）；通分后正确分母应为 <strong>$T_i s$</strong>。同时注意此式中的 $T_1, T_2$ 单位为角频率（$\mathrm{rad/s}$），故括号内写成 $(\frac{1}{T_1}s+1)(\frac{1}{T_2}s+1)$。</p>`
        },
        {
          id: "ch6-s035",
          pageLabel: "p.35",
          pdfPage: 35,
          src: "assets/slides_hd/ch6_p035.jpg",
          title: "PID 频域改造效果与频段分工（低频 I、中高频 D，Ti > Td）",
          level: "key",
          explainHtml: R`<p>观察左侧 PID 改造原 I 型系统的 Bode 图，彻底打通频域视角：</p>
          <ul>
            <li><strong>低频段（$\omega < \omega_i = 1/T_i$）</strong>：PID 斜率 $-20\,\mathrm{dB/dec}$ 叠加在原 I 型 $-20\,\mathrm{dB/dec}$ 上，使低频变为 <strong>$-40\,\mathrm{dB/dec}$</strong>（升为 II 型），稳态精度大幅提升；</li>
            <li><strong>中频过渡段（$\omega_i < \omega < \omega_d$）</strong>：过第一个零点后 PID 变平（$0\,\mathrm{dB/dec}$），积分相角逐步恢复；</li>
            <li><strong>中高频段（$\omega > \omega_d = 1/T_d$）</strong>：过第二个零点后 PID 斜率变为 $+20\,\mathrm{dB/dec}$、相角变正，把原系统在 $\omega_c$ 附近过陡的 $-40\,\mathrm{dB/dec}$ 抬成理想的 $-20\,\mathrm{dB/dec}$ 穿过 $0\,\mathrm{dB}$，同时拉高 $\gamma'$ 与右移 $\omega_c'$！</li>
          </ul>
          <p><strong>必须遵守的参数顺序</strong>：<strong>$\omega_i < \omega_d$，即 $T_i > T_d$</strong>——务必保证<strong>I 在低频、D 在中高频</strong>。</p>`,
          teacher: [
            {
              time: "第22讲 94:10–95:00 & 第23讲 00:00–07:15",
              tag: "必记顺序",
              text: R`老师两度强调：PID 控制一定是 <strong>I 在前（低频段）、D 在后（中高频段）</strong>，即 $T_i > T_d$，与滞后-超前网络“先滞后、后超前”完全对应。`
            }
          ]
        },
        {
          id: "ch6-s036",
          pageLabel: "p.36",
          pdfPage: 36,
          src: "assets/slides_hd/ch6_p036.jpg",
          title: "6.2 节收尾总结：PID 与三种串联校正网络的精确对应关系",
          level: "key",
          explainHtml: R`<p>一张图锁定 6.2 节全部串联校正装置的等价对应与核心目标：</p>
          <table class="nice-table">
            <thead><tr><th>PID 家族</th><th>对应串联校正网络</th><th>主要提升目标</th><th>高频特性差异</th></tr></thead>
            <tbody>
              <tr><td><strong>PD 控制</strong></td><td><strong>相位超前校正网络</strong></td><td>响应快速性（带宽 $\omega_c\uparrow$）+ 相位裕量 $\gamma\uparrow$</td><td>超前网络高频收平；理想 PD 高频收不住易放噪声</td></tr>
              <tr><td><strong>PI 控制</strong></td><td><strong>相位滞后校正网络</strong></td><td>稳态精度（系统增益/型别 $\uparrow$）</td><td>PI 升型别（$s=0$ 极点）；滞后网络提高相对低频增益并抑高频噪声</td></tr>
              <tr><td><strong>PID 控制</strong></td><td><strong>相位滞后-超前网络</strong></td><td>同时提升<strong>稳态精度</strong>与<strong>响应快速性</strong></td><td>均遵循「低频滞后/积分、中高频超前/微分」</td></tr>
            </tbody>
          </table>`
        }
      ]
    }
  );
})();
