(function () {
  const R = String.raw;
  window.CTRL_PAGES = window.CTRL_PAGES || [];
  window.CTRL_PAGES.push(
    {
      id: "u-ch3-3",
      chapter: "ch3",
      shortTitle: "3.5 稳定性与劳斯判据（p.43–70）",
      title: "第三章（3）· 稳定性定义、充要条件与劳斯判据",
      deck: "ch3",
      pptLabel: "第三章讲义(1).pdf（p.43–70，28页）",
      replayLabel: "第 11 讲后半、第 12 讲前半",
      slides: [
        {
          id: "ch3-s043",
          pageLabel: "讲义 p.43",
          pdfPage: 43,
          src: "assets/slides/ch3_p043.jpg",
          title: "3-5 稳定性及其代数稳定判据（节标题）",
          level: "brief",
          explainHtml: R`<p>节过渡页。前面四节分析动态性能指标都有一个隐含前提：系统必须先稳定。本节从稳定性的物理与数学定义出发，建立不用手解高次方程就能直接判稳的劳斯代数判据。</p>`
        },
        {
          id: "ch3-s044",
          pageLabel: "讲义 p.44",
          pdfPage: 44,
          src: "assets/slides/ch3_p044.jpg",
          title: "稳定性基本概念提纲",
          level: "brief",
          explainHtml: R`<p>本小节的三步逻辑：先给出稳定性的物理定义，再借助拉氏反变换推出极点位置充要条件，最后提炼出用于快速排雷的系数必要条件。</p>`
        },
        {
          id: "ch3-s045",
          pageLabel: "讲义 p.45",
          pdfPage: 45,
          src: "assets/slides/ch3_p045.jpg",
          title: "物理直觉：单摆、倒立摆与圆锥的三种平衡态",
          level: "normal",
          explainHtml: R`<p>这一页用两个日常力学模型把三种平衡态画得很直观：</p>
          <ul>
            <li><strong>稳定平衡</strong>：自然下垂的单摆（或底面着地的正立圆锥），受到轻推偏离后，撤去外力会靠重力自动回到最低点（或立回原位）。</li>
            <li><strong>不稳定平衡</strong>：倒立摆（或尖端立在桌面上的倒立圆锥），哪怕只给一丝微小的扰动，撤去外力后偏离也会越来越大，直接倾倒。</li>
            <li><strong>随遇/临界平衡</strong>：侧卧在水平面上的圆锥，推一下会滚到新位置停住，既不发散也不回到原来的位置，对应后面要讲的临界稳定。</li>
          </ul>`
        },
        {
          id: "ch3-s046",
          pageLabel: "讲义 p.46",
          pdfPage: 46,
          src: "assets/slides/ch3_p046.jpg",
          title: "线性定常系统的稳定性定义",
          level: "key",
          explainHtml: R`<p><strong>经典控制中（渐近）稳定性的定义</strong>：控制系统在外部扰动作用下偏离原来的平衡状态，当扰动作用消失后，系统仍能<strong>自动恢复到原来的初始平衡状态</strong>。</p>
          <p>注意 PPT 中特意标出的前提条件——<strong>该定义只适用于线性定常系统</strong>。原因在于线性系统的稳定性具有全局一致性，只要系统稳定，无论外界推它多大力，撤掉扰动后都能回到原平衡点；而非线性系统可能存在多个平衡点，甚至“小扰动下稳定、大扰动下失稳”，不能一概而论。</p>`
        },
        {
          id: "ch3-s047",
          pageLabel: "讲义 p.47",
          pdfPage: 47,
          src: "assets/slides/ch3_p047.jpg",
          title: "稳定与不稳定响应对比；稳定性的固有特性",
          level: "normal",
          explainHtml: R`<p>对照图 (b) 与图 (c)：外加瞬时扰动撤去后，图 (b) 的两条曲线无论是否经历振荡，最终都衰减回零（回到原平衡点），属于<strong>稳定</strong>；图 (c) 中曲线 1 保持等幅振荡不收敛、曲线 2 振幅越震越大，都属于<strong>不稳定</strong>。</p>
          <p>页底这句话是判断题高频考点：<strong>稳定性是控制系统自身的固有特性，只取决于系统本身的结构和参数，与外部输入信号的形式、幅值完全无关</strong>。也就是说，同一个系统不会出现“给阶跃输入时稳定、给斜坡输入时不稳定”的情况。</p>`
        },
        {
          id: "ch3-s048",
          pageLabel: "讲义 p.48",
          pdfPage: 48,
          src: "assets/slides/ch3_p048.jpg",
          title: "临界稳定及其在经典控制中的判定准则",
          level: "key",
          explainHtml: R`<p>如果扰动消失后，系统输出既没有无限发散，也没有回到原平衡点，而是<strong>停在某个恒定偏差处</strong>，或者<strong>一直保持等幅持续振荡</strong>，就称为<strong>临界稳定</strong>（对应闭环极点恰好落在虚轴上，如单极点 $s = 0$ 或一对纯虚根 $s = \pm j\omega$）。</p>
          <p><strong>考试与工程铁律：经典控制论中，临界稳定一律视为不稳定。</strong>PPT 给出了三条很实在的工程理由：</p>
          <ol>
            <li><strong>模型简化误差</strong>：列微分方程时忽略了高阶小惯性、摩擦或做了线性化，真实极点未必严丝合缝压在虚轴上；</li>
            <li><strong>参数时变与温漂</strong>：电阻、阻尼、负载在运行中会随温度和老化漂移，极点只要向右偏一丝就会进入右半平面发散；</li>
            <li><strong>稳定裕量要求</strong>：实际工程系统不能贴着失稳边界运行，必须留出足够的稳定裕量。</li>
          </ol>`,
          noteHtml: R`<p><strong>考场丢分提醒</strong>：凡是题目要求“求系统稳定的参数 $K$ 取值范围”，边界点对应的就是临界稳定状态，<strong>一律写严格开区间 <code>a &lt; K &lt; b</code>，不能带等号</strong>（写成 $\le$ 或 $\ge$ 会直接扣分）。</p>`,
          teacher: [
            {
              time: "第11讲 82:35–90:41",
              text: R`戴老师明确强调，本课程所讨论的稳定是渐近稳定，持续等幅振荡或保留恒定偏移的临界情况均按不稳定处理。`
            }
          ]
        },
        {
          id: "ch3-s049",
          pageLabel: "讲义 p.49",
          pdfPage: 49,
          src: "assets/slides/ch3_p049.jpg",
          title: "由单位脉冲响应建立稳定性的数学判据",
          level: "normal",
          explainHtml: R`<p>怎样把上一页的物理定义翻译成能计算的数学式子？考虑一个初始处于零平衡状态的系统，在 $t = 0$ 瞬间施加一个<strong>单位脉冲扰动 $\delta(t)$</strong>——脉冲的特点是在 $t = 0$ 瞬间产生冲击并立刻消失（$t > 0$ 时扰动已经撤去）。</p>
          <p>此时系统的输出增量就是单位脉冲响应 $x_{0\delta}(t)$（也常记为 $g(t)$ 或 $c(t)$）。扰动消失后系统能否恢复原平衡状态，就等价于检验极限：</p>
          $$\lim_{t \to \infty} x_{0\delta}(t) = 0$$
          <p>满足该式，系统渐近稳定；否则不稳定。这就把稳定性分析完全转化成了求解单位脉冲响应的收敛性问题。</p>`
        },
        {
          id: "ch3-s050",
          pageLabel: "讲义 p.50",
          pdfPage: 50,
          src: "assets/slides/ch3_p050.jpg",
          title: "闭环传递函数因式分解与特征多项式",
          level: "normal",
          explainHtml: R`<p>把线性定常闭环系统的传递函数写成有理分式 $\Phi(s) = \dfrac{C(s)}{R(s)} = \dfrac{B(s)}{D(s)}$，其中分母 $D(s) = a_0 s^n + a_1 s^{n-1} + \cdots + a_n$ 称为<strong>闭环特征多项式</strong>。</p>
          <p>任何实系数多项式都可以分解为若干实根 $p_i$ 和若干对共轭复根 $\sigma_j \pm j\omega_j$ 的连乘积：</p>
          $$D(s) = a_0 \prod_{i=1}^{K}(s - p_i)\prod_{j=1}^{k}\big[s - (\sigma_j + j\omega_j)\big]\big[s - (\sigma_j - j\omega_j)\big]$$
          <p>在理想单位脉冲输入下，$R(s) = \mathcal{L}[\delta(t)] = 1$，因此输出像函数 $C(s)$ 就直接等于闭环传递函数本身 $\Phi(s)$。</p>`
        },
        {
          id: "ch3-s051",
          pageLabel: "讲义 p.51",
          pdfPage: 51,
          src: "assets/slides/ch3_p051.jpg",
          title: "脉冲响应展开：极点实部决定各模态的衰减或发散",
          level: "normal",
          explainHtml: R`<p>对 $C(s) = \dfrac{B(s)}{D(s)}$ 做部分分式展开（先看单极点情形），再逐项拉氏反变换，得到单位脉冲响应的时域结构：</p>
          $$c(t) = \sum_{i=1}^{K} c_i e^{p_i t} + \sum_{j=1}^{k} e^{\sigma_j t}(A_j \cos\omega_j t + B_j \sin\omega_j t)$$
          <p>逐项观察时间 $t \to \infty$ 时每一项的去向，就能彻底看懂稳定性判据的来历：</p>
          <ul>
            <li>若某个实根 $p_i < 0$ 或复根实部 $\sigma_j < 0$，对应的指数因子 $e^{p_i t}$、$e^{\sigma_j t}$ 单调衰减趋近于 $0$；</li>
            <li>只要有任意一个根满足 $p_i > 0$ 或 $\sigma_j > 0$，对应的指数项就会随时间发散至无穷大；</li>
            <li>若出现虚轴单极点（$p_i = 0$ 或 $\sigma_j = 0$），对应常值 $c_i$ 或等幅振荡 $A_j\cos\omega_j t + B_j\sin\omega_j t$，不趋于 $0$（临界稳定）；</li>
            <li>补充重极点情形：若有 $r$ 重极点 $p$，反变换会多出 $t^{r-1} e^{pt}$。只要 $\operatorname{Re}(p) < 0$，指数衰减仍压得住多项式增长，照样趋于 $0$；但如果是<strong>虚轴上的重极点</strong>（$\operatorname{Re}(p)=0$），就会出现 $t$ 或 $t\cos\omega t$，直接无界发散。</li>
          </ul>`
        },
        {
          id: "ch3-s052",
          pageLabel: "讲义 p.52",
          pdfPage: 52,
          src: "assets/slides/ch3_p052.jpg",
          title: "自动控制系统稳定的充分必要条件",
          level: "key",
          explainHtml: R`<p>由上一页的完整推导，直接得出整个经典控制理论最核心的判稳总纲：</p>
          <p><strong>线性定常自动控制系统稳定的充分必要条件是：系统闭环特征方程 $D(s) = 0$ 的所有特征根全部具有负实部，即闭环极点全部严格位于 $s$ 平面的左半部（$\operatorname{Re}(s_i) < 0$，不含虚轴）。</strong></p>
          <p><strong>重点辨析“稳定性与零点无关”的两层含义：</strong></p>
          <ul>
            <li>对一个已经写定的闭环传递函数 $\Phi(s) = \dfrac{B(s)}{D(s)}$，分子多项式 $B(s)$ 的根（<strong>闭环零点</strong>）只决定部分分式展开中各模态前面的系数（留数 $c_i, A_j, B_j$），不改变指数项的衰减或发散趋势，因此<strong>闭环零点不影响闭环稳定性</strong>。</li>
            <li>但要注意区分“闭环零点”与“开环零点”：如果给控制器串联一个<strong>开环零点</strong>（比如把纯积分换成 PI 控制器），开环分子变了，闭环特征方程 $1 + G(s)H(s) = 0$ 会随之改变，闭环极点位置就会移动，从而深刻影响稳定性（后面 p.68 马上会见到实例）。</li>
          </ul>`,
          noteHtml: R`<p><strong>常见概念混淆</strong>：判断闭环系统稳不稳定，必须看<strong>闭环特征方程 $1 + G(s)H(s) = 0$</strong> 的根，绝不能直接拿开环传递函数分母的极点当成闭环稳定性结论（开环有右半平面极点，闭环也有可能通过反馈被拉稳；开环极点全在左半平面，增益过大时闭环反而会失稳）。</p>`,
          teacher: [
            {
              time: "第12讲 10:33–11:39",
              text: R`戴老师结合脉冲响应系数专门点明：稳定性只取决于闭环极点的分布，与闭环零点无关；零点只决定响应各项前的系数大小，不改变衰减或发散的本质。`,
              audio: "../核对资料/1951785_633-699.mp3"
            }
          ]
        },
        {
          id: "ch3-s053",
          pageLabel: "讲义 p.53",
          pdfPage: 53,
          src: "assets/slides/ch3_p053.jpg",
          title: "二阶单位反馈系统直接求根判稳示例",
          level: "normal",
          explainHtml: R`<p>用最熟悉的单位负反馈二阶系统 $G(s) = \dfrac{K}{s(Ts + 1)}$（$K > 0,\; T > 0$）来演练一次充要条件。先写出闭环传递函数：</p>
          $$\Phi(s) = \frac{G(s)}{1 + G(s)} = \frac{K}{Ts^2 + s + K}$$
          <p>闭环特征方程为 $D(s) = Ts^2 + s + K = 0$，由求根公式解得两个闭环极点：</p>
          $$p_{1,2} = \frac{-1 \pm \sqrt{1 - 4TK}}{2T}$$
          <p>分两种情况核验实部符号：当 $1 - 4TK < 0$ 时为共轭复根，实部为 $-\dfrac{1}{2T} < 0$；当 $1 - 4TK \ge 0$ 时，因 $4TK > 0$，故 $\sqrt{1 - 4TK} < 1$，分子 $-1 \pm \sqrt{1 - 4TK}$ 恒为负，两实根也全小于 $0$。因此只要 $K > 0, T > 0$，该二阶系统恒稳定。</p>
          <p>顺势引出痛点：二阶方程还能靠求根公式直接解，一旦系统升到三阶、四阶甚至更高阶，手算求根几乎不可能，因此需要下面介绍的<strong>代数稳定判据</strong>——不求根，只看系数就能判稳。</p>`
        },
        {
          id: "ch3-s054",
          pageLabel: "讲义 p.54",
          pdfPage: 54,
          src: "assets/slides/ch3_p054.jpg",
          title: "系统稳定的必要条件：系数全同号且无缺项",
          level: "key",
          explainHtml: R`<p>设闭环特征方程为 $D(s) = a_0 s^n + a_1 s^{n-1} + \cdots + a_{n-1}s + a_n = 0$。如果系统稳定，全部特征根都在左半平面，那么：</p>
          <ul>
            <li>每个负实根 $-a_i$ 对应一次因式 $(s + a_i)$，其中 $a_i > 0$；</li>
            <li>每对负实部共轭复根 $-\alpha_j \pm j\omega_j$ 对应二次因式 $(s + \alpha_j)^2 + \omega_j^2 = s^2 + b_j s + c_j$，其中 $b_j = 2\alpha_j > 0$、$c_j = \alpha_j^2 + \omega_j^2 > 0$。</li>
          </ul>
          <p>把这些内部系数全为正的因式全部乘开并乘上首项系数 $a_0$，各项系数之间只会做正数相加、绝不会相互抵消为零或翻号。这就证明了<strong>系统稳定的必要条件</strong>：<strong>特征方程各项系数必须全部同号，且不能有任何缺项（无零系数）</strong>。</p>
          <p><strong>怎么在考场上用好它？</strong>把它当作“1 秒快速排雷”——把 $a_0$ 调成正数后，只要扫一眼发现有负系数或者漏了某次幂（比如 $s^3 + 5s^2 + 10 = 0$ 缺一次项 $s$），立刻判定<strong>不稳定</strong>，连劳斯表都不用列（缺项通常是由系统结构导致的根本性失稳）。</p>`,
          noteHtml: R`<p><strong>高危误区：必要条件不充分</strong>。系数全正且无缺项，对<strong>一阶和二阶</strong>系统同时也是充分条件（可直接判稳）；但对<strong>三阶及以上</strong>系统，系数全正完全不能保证稳定（例如马上在 p.59 看到的 $s^4 + 2s^3 + 3s^2 + 4s + 5 = 0$ 系数全正却有 2 个右半平面根），必须继续用劳斯判据。</p>`
        },
        {
          id: "ch3-s055",
          pageLabel: "讲义 p.55",
          pdfPage: 55,
          src: "assets/slides/ch3_p055.jpg",
          title: "代数判据提纲（劳斯判据与赫尔维茨判据）",
          level: "brief",
          explainHtml: R`<p>过渡页。介绍两类不需求解特征根、直接由多项式系数判稳的代数方法：劳斯（Routh）判据与赫尔维茨（Hurwitz）判据。课程明确以劳斯判据为主线，赫尔维茨法留作自学。</p>`
        },
        {
          id: "ch3-s056",
          pageLabel: "讲义 p.56",
          pdfPage: 56,
          src: "assets/slides/ch3_p056.jpg",
          title: "劳斯阵列的构造规则与交叉递推公式",
          level: "key",
          explainHtml: R`<p>对特征方程 $D(s) = a_0 s^n + a_1 s^{n-1} + \cdots + a_{n-1}s + a_n = 0$，手把手按四步搭出劳斯阵列（共 $n+1$ 行，从 $s^n$ 一直排到 $s^0$）：</p>
          <ol>
            <li><strong>抄前两行</strong>：第 1 行（$s^n$ 行）从 $a_0$ 开始<strong>隔一项</strong>抄写偶数下标系数 $a_0, a_2, a_4, \dots$；第 2 行（$s^{n-1}$ 行）从 $a_1$ 开始隔一项抄写奇数下标系数 $a_1, a_3, a_5, \dots$；右侧空位补 $0$。</li>
            <li><strong>算第 3 行（$s^{n-2}$ 行）</strong>：以紧挨上一行（第 2 行）的首列元素 $a_1$ 作为固定分母，把第 1 列与右侧对应列组成 $2\times 2$ 框做交叉相减：
              $$b_1 = \frac{a_1 a_2 - a_0 a_3}{a_1}, \qquad b_2 = \frac{a_1 a_4 - a_0 a_5}{a_1}, \qquad b_3 = \frac{a_1 a_6 - a_0 a_7}{a_1}$$
            </li>
            <li><strong>逐行向下滚动</strong>：此后每一行都只用它<strong>紧挨着的前两行</strong>按同一规则计算，比如第 4 行（$s^{n-3}$ 行）：
              $$c_1 = \frac{b_1 a_3 - a_1 b_2}{b_1}, \qquad c_2 = \frac{b_1 a_5 - a_1 b_3}{b_1}$$
              防算反口诀：<strong>（左下 $\times$ 右上 $-$ 左上 $\times$ 右下）$\div$ 左下</strong>。注意永远是“副对角线减主对角线”，等价于 PPT 右侧写法里的负二阶行列式除以左下元素。</li>
            <li><strong>实用化简技巧</strong>：计算过程中，可以把<strong>任意一整行同时乘以或除以同一个正数</strong>（例如把一整行 $[4, 8, 12]$ 化成 $[1, 2, 3]$），这完全不改变第一列后续元素的符号，能大幅减少分数运算出错率。但<strong>严禁乘除负数</strong>。</li>
          </ol>`,
          noteHtml: R`<p><strong>课件印刷小勘误</strong>：本页 PPT 右侧中间一行的第二个公式把下标 $c_2$ 误印成了 $c_1$，正确应为 $c_2 = \dfrac{b_1 a_5 - a_1 b_3}{b_1}$。算每一行时，第一列固定作“左列”，计算第 $k$ 个元素就向右平移取第 $k+1$ 列作“右列”。</p>`
        },
        {
          id: "ch3-s057",
          pageLabel: "讲义 p.57",
          pdfPage: 57,
          src: "assets/slides/ch3_p057.jpg",
          title: "六阶劳斯阵列逐行展开与性质引出",
          level: "normal",
          explainHtml: R`<p>这一页拿一个六阶方程 $a_0 s^6 + a_1 s^5 + \cdots + a_6 = 0$，把前两行“锯齿状”填入系数以及从 $s^4$ 一直算到 $s^0$ 的完整过程展开了一遍。</p>
          <p>观察图里右侧补 $0$ 后的递推结果，顺便记住一个<strong>考场 2 秒自检规律</strong>：由于最右边的常数项 $a_6$ 下面补的是 $0$，所以 $b_3 = \frac{a_1 a_6 - a_0 \cdot 0}{a_1} = a_6$，$d_2 = \frac{c_1 b_3 - b_1 \cdot 0}{c_1} = a_6$，$f_1 = \frac{e_1 d_2 - d_1 \cdot 0}{e_1} = a_6$——也就是说，只要中途没有整行约分，<strong>最后一行 $s^0$ 的首列元素必定原封不动等于原方程的常数项 $a_n$</strong>。算完 $s^0$ 行对一眼，立刻能检查前面有没有算串列。</p>`
        },
        {
          id: "ch3-s058",
          pageLabel: "讲义 p.58",
          pdfPage: 58,
          src: "assets/slides/ch3_p058.jpg",
          title: "劳斯（Routh）稳定判据的表述与判定规则",
          level: "key",
          explainHtml: R`<p>把劳斯表算到 $s^0$ 行后，只盯住<strong>第一列</strong>（从 $s^n$ 到 $s^0$ 共 $n+1$ 个数），按两条核心结论直接下判：</p>
          <ol>
            <li><strong>稳定充要条件（无特殊情况时）</strong>：当首项系数 $a_0 > 0$ 时，系统闭环稳定的充分必要条件是<strong>劳斯表第一列的全部元素严格大于零</strong>（即不改变符号，也不出现 0）。</li>
            <li><strong>不稳定根个数统计</strong>：如果第一列元素出现符号变化，则<strong>第一列相邻元素符号改变的次数，恰好等于特征方程位于 $s$ 平面右半部（实部严格大于零）的根的个数</strong>。</li>
          </ol>`,
          noteHtml: R`<p><strong>概念辨析</strong>：变号次数统计的是<strong>“具有正实部的特征根个数”</strong>，这里面既包含正实根，也包含实部为正的共轭复根（一对正实部共轭复根算 2 个，对应变号 2 次）。绝不要误说成“正实数根的个数”。</p>`,
          teacher: [
            {
              time: "第12讲 29:10–31:37",
              text: R`戴老师反复提醒：第一列符号改变几次，就有几个实部为正的根，复根只要实部大于零同样计入。`
            }
          ]
        },
        {
          id: "ch3-s059",
          pageLabel: "讲义 p.59",
          pdfPage: 59,
          src: "assets/slides/ch3_p059.jpg",
          title: "例题：四阶系数全正却不稳定",
          level: "normal",
          explainHtml: R`<p>对特征方程 $D(s) = s^4 + 2s^3 + 3s^2 + 4s + 5 = 0$，虽然五项系数全部大于零（通过必要条件），但三阶以上必须列劳斯表验算：</p>
          $$\begin{array}{c|ccc}
          s^4 & 1 & 3 & 5 \\
          s^3 & 2 & 4 & 0 \\
          s^2 & \frac{2\times 3 - 1\times 4}{2} = 1 & \frac{2\times 5 - 1\times 0}{2} = 5 & 0 \\
          s^1 & \frac{1\times 4 - 2\times 5}{1} = -6 & 0 & \\
          s^0 & \frac{(-6)\times 5 - 1\times 0}{-6} = 5 & &
          \end{array}$$
          <p>检查第一列：$[1,\; 2,\; 1,\; -6,\; 5]$。从 $+1$ 到 $-6$ 符号改变第 1 次，从 $-6$ 到 $+5$ 符号改变第 2 次，共变号 <strong>2 次</strong>。因此系统不稳定，且在右半平面恰有 2 个具有正实部的特征根（其余 2 个在左半平面）。此题直观印证了“系数全正只是必要条件，不是充分条件”。</p>`
        },
        {
          id: "ch3-s060",
          pageLabel: "讲义 p.60",
          pdfPage: 60,
          src: "assets/slides/ch3_p060.jpg",
          title: "经典大题：含参四阶系统求稳定 K 范围与临界振荡频率",
          level: "key",
          explainHtml: R`<p>这是期末考试最常考的劳斯题型：给定含可调增益 $K$ 的单位负反馈系统 $G(s) = \dfrac{K}{s(s+2)(s^2+s+1)}$，求闭环稳定的 $K$ 范围及临界振荡频率。</p>
          <p><strong>第一步：写出闭环特征方程</strong>。展开 $s(s+2)(s^2+s+1) + K = 0$：先算 $(s^2+2s)(s^2+s+1) = s^4 + 3s^3 + 3s^2 + 2s$，于是：</p>
          $$D(s) = s^4 + 3s^3 + 3s^2 + 2s + K = 0$$
          <p><strong>第二步：带参数 $K$ 列劳斯表</strong>：</p>
          $$\begin{array}{c|ccc}
          s^4 & 1 & 3 & K \\
          s^3 & 3 & 2 & 0 \\
          s^2 & \frac{3\times 3 - 1\times 2}{3} = \frac{7}{3} & \frac{3K - 0}{3} = K & 0 \\
          s^1 & \frac{\frac{7}{3}\times 2 - 3K}{7/3} = 2 - \frac{9}{7}K & 0 & \\
          s^0 & K & &
          \end{array}$$
          <p><strong>第三步：令第一列每一项严格大于零并取交集</strong>：$1 > 0$，$3 > 0$，$\frac{7}{3} > 0$ 已成立，只需同时满足：</p>
          $$\begin{cases} 2 - \dfrac{9}{7}K > 0 \implies K < \dfrac{14}{9} \\ K > 0 \end{cases} \implies 0 < K < \frac{14}{9}$$
          <p><strong>第四步：求临界稳定时的等幅振荡角频率</strong>。当 $K = \dfrac{14}{9}$ 时，$s^1$ 行全为零，取其<strong>上一行（$s^2$ 行）</strong>写出辅助方程：</p>
          $$\frac{7}{3}s^2 + K = 0 \implies \frac{7}{3}s^2 + \frac{14}{9} = 0 \implies s^2 = -\frac{2}{3} \implies s_{1,2} = \pm j\sqrt{\frac{2}{3}}$$
          <p>因此临界稳定时的等幅振荡角频率为 $\omega = \sqrt{\dfrac{2}{3}} \approx 0.816\,\text{rad/s}$。</p>`,
          noteHtml: R`<p><strong>两个常见易错点</strong>：第一，结果必须写成开区间 $0 < K < \frac{14}{9}$，把 $K = \frac{14}{9}$ 写进稳定范围会扣分；第二，如果第一列有多个含 $K$ 的行，必须逐行写严格大于零再取交集，不能漏掉 $s^0$ 行的 $K > 0$。</p>`,
          teacher: [
            {
              time: "第12讲 35:16–37:17",
              text: R`戴老师借此例专门追问：“这个系统的开环放大倍数是多少？”——把分母 $(s+2)$ 化成尾一型 $2(1+0.5s)$ 后，$G(s)=\dfrac{K/2}{s(1+0.5s)(s^2+s+1)}$，所以真正的开环放大倍数是 $K/2$，不要把分子常数 $K$ 一概当成开环增益。`
            }
          ],
          quizIds: ["q-ch3-04"]
        },
        {
          id: "ch3-s061",
          pageLabel: "讲义 p.61",
          pdfPage: 61,
          src: "assets/slides/ch3_p061.jpg",
          title: "相对稳定性检验：坐标平移 s = z − a 与课件勘误",
          level: "key",
          explainHtml: R`<p>普通劳斯判据只告诉你极点在不在虚轴 $s = 0$ 左边；但在工程里，极点就算在左半平面，如果离虚轴太近（比如 $s = -0.05$），衰减太慢、稳定裕量太小也不合格。如果想检验<strong>所有特征根是不是全部严格位于垂线 $\operatorname{Re}(s) = -a\ (a > 0)$ 的左侧</strong>，或者数出有几个根在 $s = -a$ 右侧，只需做一次坐标平移：</p>
          <p>令 <strong>$s = z - a$</strong>（等价于 $z = s + a$）。显然 $\operatorname{Re}(s) < -a \iff \operatorname{Re}(z) < 0$，原平面垂线 $s = -a$ 就被移成了新 $z$ 平面的虚轴。把 $s = z - a$ 代入原特征方程 $D(s) = 0$，整理成关于 $z$ 的多项式 $D(z - a) = 0$，再用普通劳斯表检验 $z$ 的右半平面根数即可。</p>
          <p><strong>按页首题面完整手算一遍</strong>：原特征方程 $D(s) = s^3 + 7s^2 + 14s + 8 = 0$，检验有几个根在 $s = -1$ 右侧。令 $s = z - 1$ 代入并逐项展开：</p>
          $$(z-1)^3 + 7(z-1)^2 + 14(z-1) + 8 = (z^3 - 3z^2 + 3z - 1) + (7z^2 - 14z + 7) + (14z - 14) + 8 = z^3 + 4z^2 + 3z = 0$$
          <p>注意常数项 $-1 + 7 - 14 + 8 = 0$。因式分解得 $z(z+1)(z+3) = 0$，对应原方程三个根为 $s = -1, -2, -4$。因此严格位于 $s = -1$ 右侧的根为 <strong>0 个</strong>，但恰有 1 个根 $s = -1$ 踩在边界线上（不满足全部严格位于 $s = -1$ 左侧）。</p>`,
          noteHtml: R`<p><strong>重要课件勘误（必看）</strong>：本页 PPT 把 $(z-1)^3 + 7(z-1)^2 + 14(z-1) + 8$ 误写成了 $z^3 + 4z^2 + 3z + 14 = 0$（多出的常数项 $+14$ 实际上对应原多项式常数项为 $22$ 的另一道题）。如果你按 $+14$ 列劳斯表，首列 $[1, 4, -1/2, 14]$ 确实会变号 2 次得出 2 个根在 $s=-1$ 右侧，但那并不是页首方程 $s^3+7s^2+14s+8=0$ 的解。考试务必以实际题面为准，自己仔细核对常数项展开。</p>`,
          quizIds: ["q-ch3-06"]
        },
        {
          id: "ch3-s062",
          pageLabel: "讲义 p.62",
          pdfPage: 62,
          src: "assets/slides/ch3_p062.jpg",
          title: "劳斯判据的两类特殊情况（过渡页）",
          level: "brief",
          explainHtml: R`<p>过渡页。递推劳斯表时若某行第一列算出 $0$，下一行除以 $0$ 就会算不下去，分为两类特殊情况处理：仅首列为 $0$（同行后方非零）与整行元素全为 $0$。</p>`
        },
        {
          id: "ch3-s063",
          pageLabel: "讲义 p.63",
          pdfPage: 63,
          src: "assets/slides/ch3_p063.jpg",
          title: "特殊情况一：第一列出现 0（同行后方非零）的 ε 替代法",
          level: "key",
          explainHtml: R`<p>以本页例题 $D(s) = s^4 + s^3 + 3s^2 + 3s + 2 = 0$ 为例，先按正常规则写前三行：$s^4:[1, 3, 2]$，$s^3:[1, 3, 0]$，算 $s^2$ 行首列得 $\dfrac{1\times 3 - 1\times 3}{1} = 0$，但同行第二列为 $\dfrac{1\times 2 - 1\times 0}{1} = 2 \ne 0$——这就是<strong>特殊情况一（仅首列为 0，整行不全为 0）</strong>。</p>
          <p><strong>处理方法（$\varepsilon$ 替代法）</strong>：用一个任意小的正数 $\varepsilon > 0$ 代替首列的 $0$，带着符号 $\varepsilon$ 把剩下的行全部算完，最后令 $\varepsilon \to 0^+$ 确定第一列各项的正负号：</p>
          $$\begin{array}{c|ccc}
          s^4 & 1 & 3 & 2 \\
          s^3 & 1 & 3 & 0 \\
          s^2 & \varepsilon & 2 & 0 \\
          s^1 & \frac{3\varepsilon - 2}{\varepsilon} = 3 - \frac{2}{\varepsilon} & 0 & \\
          s^0 & 2 & &
          \end{array}$$
          <p>当 $\varepsilon \to 0^+$ 时，$\dfrac{2}{\varepsilon} \to +\infty$，所以 $s^1$ 行首项 $3 - \dfrac{2}{\varepsilon} < 0$。此时第一列符号序列为 $[+,\; +,\; +,\; -,\; +]$，变号 <strong>2 次</strong>，结论：系统不稳定，且在右半平面有 2 个正实部特征根。</p>`,
          noteHtml: R`<p><strong>两个考场要点</strong>：第一，如果题目只问“稳不稳定”而不问“右半平面有几个根”，遇到特殊情况一其实已经可以断定不稳定（因为 $\varepsilon$ 上下两项若同号，则 $\varepsilon \to 0^+$ 时 $s^1$ 项必定变负）；但若要求统计右半平面根数，必须老老实实带 $\varepsilon$ 算到底。第二，统一取 $\varepsilon \to 0^+$ 最稳妥，切忌半路就把 $\varepsilon$ 直接扔掉。</p>`
        },
        {
          id: "ch3-s064",
          pageLabel: "讲义 p.64",
          pdfPage: 64,
          src: "assets/slides/ch3_p064.jpg",
          title: "特殊情况二：出现全零行的辅助多项式求导法",
          level: "key",
          explainHtml: R`<p>以本页例题 $D(s) = s^5 + s^4 + 5s^3 + 5s^2 + 6s + 6 = 0$ 为例。前两行 $s^5:[1, 5, 6]$、$s^4:[1, 5, 6]$ 完全成比例，算 $s^3$ 行时得到 $[0, 0, 0]$——这就是<strong>特殊情况二（某一行全为 0）</strong>。注意全零行只能出现在奇数次幂行（如 $s^3, s^1$），因为它的上一行对应一个偶次多项式。</p>
          <p><strong>处理步骤（四步缺一不可）</strong>：</p>
          <ol>
            <li><strong>构造辅助多项式 $A(s)$</strong>：退回全零行的<strong>上一行</strong>（本题 $s^4$ 行 $[1, 5, 6]$），从该行幂次起每次降 2 次幂写出辅助多项式：$A(s) = s^4 + 5s^2 + 6$。</li>
            <li><strong>求导代回全零行</strong>：对 $A(s)$ 关于 $s$ 求导得 $A'(s) = 4s^3 + 10s$，把它的系数 $[4, 10]$ 填回原来的 $s^3$ 全零行。</li>
            <li><strong>继续完成劳斯表</strong>：
              $$\begin{array}{c|ccc}
              s^5 & 1 & 5 & 6 \\
              s^4 & 1 & 5 & 6 \\
              s^3 & 4 & 10 & 0 \\
              s^2 & \frac{4\times 5 - 1\times 10}{4} = \frac{5}{2} & 6 & \\
              s^1 & \frac{\frac{5}{2}\times 10 - 4\times 6}{5/2} = \frac{2}{5} & 0 & \\
              s^0 & 6 & &
              \end{array}$$
              续表后第一列 $[1, 1, 4, \frac{5}{2}, \frac{2}{5}, 6]$ 全部为正，变号 0 次，说明<strong>右半平面没有根</strong>。</li>
            <li><strong>必须求解 $A(s) = 0$ 查明对称根</strong>：$A(s)$ 是原特征多项式 $D(s)$ 的一个真实因式（本题 $D(s) = (s+1)(s^4+5s^2+6)$）。解 $s^4 + 5s^2 + 6 = (s^2+2)(s^2+3) = 0$，得到 4 个纯虚根 $s_{1,2} = \pm j\sqrt{2}$、$s_{3,4} = \pm j\sqrt{3}$（剩下 1 个根为 $s_5 = -1$）。由于存在虚轴根，系统处于<strong>临界稳定（按经典控制判不稳定）</strong>。</li>
          </ol>`,
          noteHtml: R`<p><strong>最容易踩的大坑</strong>：许多同学看到续完表后第一列全是正数，就立刻下笔写“系统稳定”，直接丢掉结论分。记住铁律：<strong>只要劳斯表出现全零行，即使续表后第一列全正（变号 0 次），也意味着 $A(s)=0$ 必有虚轴上的纯虚根，系统至多是临界稳定，绝不是渐近稳定</strong>。完整作答必须同时报告：右半平面根数、虚轴根数和左半平面根数。</p>`,
          quizIds: ["q-ch3-05"]
        },
        {
          id: "ch3-s065",
          pageLabel: "讲义 p.65",
          pdfPage: 65,
          src: "assets/slides/ch3_p065.jpg",
          title: "全零行的几何本质：关于原点对称的根分布",
          level: "key",
          explainHtml: R`<p><strong>为什么出现全零行就一定有对称根？</strong>因为由全零行上一行写出的辅助多项式 $A(s)$ 只含偶次幂，满足 $A(-s) = A(s)$。因此只要 $s_0$ 是 $A(s)=0$ 的根，$-s_0$ 也必定是它的根；又因为多项式是实系数的，复根还必须共轭成对。这决定了辅助方程的根必然是<strong>关于 $s$ 平面原点对称分布</strong>的，只有图中所示的三种基本几何组合：</p>
          <ol>
            <li><strong>大小相等、符号相反的一对实根 $\pm a$</strong>：左半平面 1 个、右半平面 1 个（必定不稳定，续表后第一列会出现变号）；</li>
            <li><strong>一对共轭纯虚根 $\pm ja$</strong>：恰好压在虚轴上（单虚根为临界稳定，重虚根则发散不稳定）；</li>
            <li><strong>象限对称的两对共轭复根 $\pm a \pm jb$</strong>：四个根构成以原点为中心的矩形，左半平面 2 个、右半平面 2 个（必定不稳定）。</li>
          </ol>
          <p>因此，只要题目要求把全部 $n$ 个特征根按“右半平面 / 虚轴 / 左半平面”精准分类计数，遇到全零行时<strong>先直接解辅助方程 $A(s)=0$</strong> 往往一眼就能锁定虚轴根和对称根，再用续表首列变号次数核对右半平面总根数，最后用总数 $n$ 减掉前两项就是左半平面根数。</p>`,
          noteHtml: R`<p><strong>措辞小辨析</strong>：PPT 右下角配图画的是四个象限对称复根 $\pm a \pm jb$，文字写“对称于实轴的两对共轭复根”稍有省略——实际上普通共轭复根都对称于实轴，出现全零行的特殊之处在于它们<strong>同时关于虚轴和原点对称</strong>。</p>`
        },
        {
          id: "ch3-s066",
          pageLabel: "讲义 p.66",
          pdfPage: 66,
          src: "assets/slides/ch3_p066.jpg",
          title: "赫尔维茨行列式的构造（不考，了解即可）",
          level: "brief",
          explainHtml: R`<p>赫尔维茨（Hurwitz）判据是与劳斯判据在数学上完全等价的另一种代数判据：把特征方程系数按奇偶次序排成 $n\times n$ 行列式 $\Delta_n$，取其左上角各阶顺序主子式 $\Delta_1, \Delta_2, \dots, \Delta_n$。本课不要求掌握高阶赫尔维茨行列式展开，判稳统一用劳斯表即可。</p>`,
          teacher: [
            {
              time: "第12讲 61:29–62:21",
              text: R`戴老师明确说明：赫尔维茨行列式法与劳斯法原理完全一样，课堂不讲、留作有兴趣时自学，考试只要熟练掌握劳斯表一种方法即可。`,
              audio: "../核对资料/1951785_3689-3741.mp3"
            }
          ]
        },
        {
          id: "ch3-s067",
          pageLabel: "讲义 p.67",
          pdfPage: 67,
          src: "assets/slides/ch3_p067.jpg",
          title: "赫尔维茨判据表述与一阶、二阶稳定充要条件",
          level: "brief",
          explainHtml: R`<p>赫尔维茨判据表述为：$a_0 > 0$ 时，各阶主子式 $\Delta_1, \Delta_2, \dots, \Delta_n$ 全大于零 $\iff$ 系统稳定。其中最有用的直接结论是<strong>一阶（$a_0 s + a_1 = 0$）和二阶（$a_0 s^2 + a_1 s + a_2 = 0$）系统的稳定充要条件就是各项系数全同号</strong>，做小题可直接一眼判稳。</p>`
        },
        {
          id: "ch3-s068",
          pageLabel: "讲义 p.68",
          pdfPage: 68,
          src: "assets/slides/ch3_p068.jpg",
          title: "三阶系统快捷稳定充要条件与 PI/纯积分稳定性对比",
          level: "key",
          explainHtml: R`<p>不必死记赫尔维茨行列式，直接对三阶特征方程 $D(s) = a_0 s^3 + a_1 s^2 + a_2 s + a_3 = 0\ (a_0 > 0)$ 列 4 行劳斯表，首列依次为 $a_0,\; a_1,\; \dfrac{a_1 a_2 - a_0 a_3}{a_1},\; a_3$。由此得到考场必须脱口而出的<strong>三阶系统稳定充要条件</strong>：</p>
          $$\begin{cases} a_0 > 0,\; a_1 > 0,\; a_2 > 0,\; a_3 > 0 & \text{（各项系数全同号）} \\ a_1 a_2 > a_0 a_3 & \text{（内项积大于外项积）} \end{cases}$$
          <p><strong>课堂必记跨章案例（第 12 讲板书：为什么工程用 PI 而不用纯积分？）</strong>：设单位负反馈被控对象 $G_p(s) = \dfrac{10}{s(s+5)}$，对比两种控制器：</p>
          <ul>
            <li><strong>方案一（配 PI 控制器 $G_{c1} = 0.5 + \dfrac{1}{s} = \dfrac{0.5s + 1}{s}$）</strong>：开环 $L_1 = \dfrac{5s + 10}{s^2(s+5)}$，闭环特征方程 $D_1(s) = s^3 + 5s^2 + 5s + 10 = 0$。各项全正且内项积 $5\times 5 = 25 > 1\times 10$，<strong>闭环稳定</strong>。</li>
            <li><strong>方案二（配纯积分控制器 $G_{c2} = \dfrac{1}{s}$）</strong>：开环 $L_2 = \dfrac{10}{s^2(s+5)}$，闭环特征方程 $D_2(s) = s^3 + 5s^2 + 10 = 0$。缺 $s$ 一次项（$a_2 = 0$），连必要条件都不满足（劳斯首列 $[1, 5, -2, 10]$ 有 2 个右半平面根），<strong>闭环失稳</strong>。</li>
          </ul>
          <p>本质原因：单纯增加积分环节虽然能提高系统型别、消除稳态误差，但会让相角多滞后 $90^\circ$、容易把系统推向失稳；PI 控制器在加积分的同时，在分子上补了一个<strong>开环零点 $s = -2$</strong>，把闭环拉回了稳定区。</p>`,
          noteHtml: R`<p><strong>课件小勘误</strong>：本页 PPT 右侧三阶行列式末尾 $\Delta_3 = a_2 \Delta_2 > 0$ 下标印错，按第三列展开实际应为 $\Delta_3 = a_3 \Delta_2 > 0$（从而推出 $a_3 > 0$）。平时用劳斯表推导三阶条件最直观，无需背行列式。</p>`,
          teacher: [
            {
              time: "第12讲 64:11–74:04",
              text: R`戴老师明确点出这是一道希望全班记住的典型例题：写 PI 控制器 $(0.5s+1)/s$ 时要能一眼读出它既含原点积分极点，又配有一个零点 $-2$，靠这个零点挽救了纯积分造成的闭环失稳。`
            }
          ]
        },
        {
          id: "ch3-s069",
          pageLabel: "讲义 p.69",
          pdfPage: 69,
          src: "assets/slides/ch3_p069.jpg",
          title: "四阶系统快捷稳定充要条件",
          level: "key",
          explainHtml: R`<p>同样可以由四阶劳斯表直接导出<strong>四阶特征方程 $D(s) = a_0 s^4 + a_1 s^3 + a_2 s^2 + a_3 s + a_4 = 0\ (a_0 > 0)$ 的稳定充要条件</strong>：</p>
          $$\begin{cases} a_0, a_1, a_2, a_3, a_4 > 0 & \text{（各项系数全同号）} \\ a_1 a_2 a_3 > a_0 a_3^2 + a_1^2 a_4 \end{cases}$$
          <p><strong>为什么四阶表里的两个条件（$b_1 > 0$ 和 $c_1 > 0$）能合并成这一个不等式？</strong>在所有系数全正的前提下，由 $a_1 a_2 a_3 - a_0 a_3^2 = a_3(a_1 a_2 - a_0 a_3) > a_1^2 a_4 > 0$，自然就保证了 $a_1 a_2 - a_0 a_3 > 0$（即 $b_1 > 0$）自动成立，所以只需验证上面这一条不等式和全正条件即可。</p>`,
          noteHtml: R`<p><strong>考场建议</strong>：三阶快捷公式 $a_1 a_2 > a_0 a_3$ 结构简单、必背必用；四阶公式右边 $a_0 a_3^2 + a_1^2 a_4$ 的平方位置容易记混，大题中建议还是<strong>老老实实列 5 行劳斯表</strong>拿步骤分，再用四阶快捷不等式做 5 秒验算。</p>`
        },
        {
          id: "ch3-s070",
          pageLabel: "讲义 p.70",
          pdfPage: 70,
          src: "assets/slides/ch3_p070.jpg",
          title: "用四阶快捷条件复算 p.60 例题稳定范围",
          level: "normal",
          explainHtml: R`<p>把 p.60 同一道四阶系统 $D(s) = s^4 + 3s^3 + 3s^2 + 2s + K = 0$ 对照系数 $a_0=1,\; a_1=3,\; a_2=3,\; a_3=2,\; a_4=K$ 代入四阶快捷条件验证：</p>
          <ol>
            <li>各项系数全正：$K > 0$；</li>
            <li>代入 $a_1 a_2 a_3 > a_0 a_3^2 + a_1^2 a_4$：
              $$3 \times 3 \times 2 > 1 \times 2^2 + 3^2 \times K \implies 18 > 4 + 9K \implies K < \frac{14}{9}$$
            </li>
          </ol>
          <p>取交集同样得到 $0 < K < \dfrac{14}{9}$，与 p.60 列劳斯表的结果完全吻合。</p>`
        }
      ]
    },
    {
      id: "u-ch3-4",
      chapter: "ch3",
      shortTitle: "3.6 稳态误差与复合控制（p.71–102）",
      title: "第三章（4）· 稳态误差、系统型别、抗扰与复合控制",
      deck: "ch3",
      pptLabel: "第三章讲义(1).pdf（p.71–102，32页）",
      replayLabel: "第 12 讲后半、第 13–14 讲",
      slides: [
        {
          id: "ch3-s071",
          pageLabel: "讲义 p.71",
          pdfPage: 71,
          src: "assets/slides/ch3_p071.jpg",
          title: "3-6 误差分析与计算（节标题与提纲）",
          level: "brief",
          explainHtml: R`<p>节过渡页。确认系统稳定之后，下一步要回答“系统跑稳以后准不准”。本节分三大块：偏差与误差概念、稳态误差计算（终值定理与误差系数/型别）、以及提高稳态精度的五大措施（含课堂重点板书的前馈/顺馈复合控制）。</p>`
        },
        {
          id: "ch3-s072",
          pageLabel: "讲义 p.72",
          pdfPage: 72,
          src: "assets/slides/ch3_p072.jpg",
          title: "恒温箱实例：比较点偏差与物理输出误差",
          level: "normal",
          explainHtml: R`<p>拿恒温箱温度控制框图把日常容易混用的两个词分开：</p>
          <ul>
            <li><strong>偏差 $\Delta u = u_1 - u_2$（单位：伏特 V）</strong>：发生在<strong>输入比较点</strong>，是给定电压减去热电偶送回来的反馈电压。放大器直接拿到手的就是这个偏差信号。</li>
            <li><strong>误差 $\Delta T = T_{\text{期望}} - T_{\text{实际}}$（单位：摄氏度 $^\circ\mathrm{C}$）</strong>：发生在<strong>输出被控量层面</strong>，是用户真正关心的期望温度与实际温度之差。</li>
          </ul>
          <p>两者的物理量纲根本不同，必须通过热电偶（反馈环节 $H(s)$）的标定系数互相换算。</p>`
        },
        {
          id: "ch3-s073",
          pageLabel: "讲义 p.73",
          pdfPage: 73,
          src: "assets/slides/ch3_p073.jpg",
          title: "非单位反馈系统中偏差 E(s) 与输出端误差 E'(s) 的换算",
          level: "key",
          explainHtml: R`<p>把上一页的物理例子抽象成一般负反馈框图（前向 $G(s)$，反馈 $H(s)$），两条定义必须分清：</p>
          <ol>
            <li><strong>从输入端定义的偏差 $E(s)$</strong>：直接就是比较点输出
              $$E(s) = R(s) - B(s) = R(s) - H(s)C(s)$$
            </li>
            <li><strong>从输出端定义的物理误差 $E'(s)$</strong>：用期望输出 $C_r(s)$ 减去实际输出 $C(s)$。按同一传感器标定关系，给定输入 $R(s) = H(s)C_r(s)$，即 $C_r(s) = \dfrac{R(s)}{H(s)}$，于是：
              $$E'(s) = C_r(s) - C(s) = \frac{R(s)}{H(s)} - C(s) = \frac{R(s) - H(s)C(s)}{H(s)} = \frac{E(s)}{H(s)}$$
            </li>
          </ol>
          <p><strong>结论速记</strong>：单位负反馈（$H(s) = 1$）时，$E'(s) = E(s)$，偏差和误差完全一致；<strong>非单位反馈（$H(s) \ne 1$）时，算完比较点偏差 $E(s)$ 后，除以 $H(s)$ 才是输出端真实物理误差 $E'(s)$</strong>。</p>`,
          teacher: [
            {
              time: "第12讲 74:04–84:33",
              text: R`戴老师说明：后续分析为了书写统一，未作特殊说明时默认研究比较点偏差 $E(s)$；一旦题目明确出现非单位反馈 $H(s)\ne 1$ 并问“期望输出与实际输出之差”，务必补上除以 $H(s)$ 这一步。`
            }
          ]
        },
        {
          id: "ch3-s074",
          pageLabel: "讲义 p.74",
          pdfPage: 74,
          src: "assets/slides/ch3_p074.jpg",
          title: "稳态误差定义、双输入叠加与“第 0 步先判稳”铁律",
          level: "key",
          explainHtml: R`<p><strong>稳态误差</strong>是指瞬态过程完全衰减结束后，时间 $t \to \infty$ 时误差 $e(t)$ 残留的稳态分量。在满足拉氏终值定理条件时，不需要做拉氏反变换，可以直接在 $s$ 域求极限：</p>
          $$e_s = \lim_{t \to \infty} e(t) = \lim_{s \to 0} sE(s)$$
          <p>对同时存在参考输入 $R(s)$ 和外部扰动 $N(s)$ 的线性系统，根据叠加原理，总稳态误差等于两路各自单独作用时的稳态误差之和：</p>
          $$e_s = e_{ss} + e_{sN}$$
          <p><strong>核心前提（算稳态误差的第 0 步）</strong>：终值定理 $\lim_{t\to\infty} e(t) = \lim_{s\to 0} sE(s)$ 成立的数学前提是 <strong>$sE(s)$ 的全部极点必须严格位于 $s$ 平面左半部</strong>。落到做题上就是两条红线：</p>
          <ol>
            <li><strong>第一步必须先判闭环稳定</strong>。如果闭环系统本身不稳定，输出早就发散了，根本不存在“稳态”，强行代入 $s \to 0$ 算出的有限数字全错；</li>
            <li>即使闭环稳定，如果输入是正弦信号等周期激励（使 $sE(s)$ 带有虚轴极点 $\pm j\omega$），同样不能用终值定理（见 p.82 反例）。</li>
          </ol>`,
          noteHtml: R`<p><strong>期末最痛扣分陷阱</strong>：第 14 讲课堂上戴老师专门设过“删去开环分子零点导致闭环失稳”的考题——如果跳过判稳直接套公式，算出的数字再漂亮也是零分。养成肌肉记忆：<strong>见稳态误差题，动笔第一行先写闭环特征方程判稳定</strong>。</p>`
        },
        {
          id: "ch3-s075",
          pageLabel: "讲义 p.75",
          pdfPage: 75,
          src: "assets/slides/ch3_p075.jpg",
          title: "控制信号 R(s) 作用下的误差传递函数与稳态误差",
          level: "normal",
          explainHtml: R`<p>令扰动 $N(s) = 0$，只看给定控制信号 $R(s)$ 单独作用。由 $E(s) = R(s) - H(s)C(s)$ 与 $C(s) = G(s)E(s)$ 消去 $C(s)$，得：</p>
          $$\big[1 + G(s)H(s)\big]E(s) = R(s) \implies \Phi_e(s) = \frac{E(s)}{R(s)} = \frac{1}{1 + G(s)H(s)}$$
          <p>再套终值定理，得到控制信号作用下的稳态误差基本公式：</p>
          $$e_{ss} = \lim_{s \to 0} s\cdot\frac{1}{1 + G(s)H(s)}\cdot R(s)$$
          <p>PPT 上用两个绿圈直接点明了决定稳态误差的两大要素：系统自身的开环传递函数 $G(s)H(s)$，以及输入信号 $R(s)$ 的类型与幅值。</p>`
        },
        {
          id: "ch3-s076",
          pageLabel: "讲义 p.76",
          pdfPage: 76,
          src: "assets/slides/ch3_p076.jpg",
          title: "外部扰动 N(s) 作用下的误差传递函数与稳态误差",
          level: "key",
          explainHtml: R`<p>令给定输入 $R(s) = 0$，只看加在控制器 $G_1(s)$ 与被控对象 $G_2(s)$ 之间的外部扰动 $N(s)$（正号接入）。推荐直接用<strong>节点方程法</strong>两行推出，永远不出错：</p>
          $$C(s) = G_2(s)\big[G_1(s)E(s) + N(s)\big], \qquad E(s) = 0 - H(s)C(s) = -H(s)C(s)$$
          <p>把 $C(s)$ 代入第二式：$E(s) = -G_2(s)H(s)G_1(s)E(s) - G_2(s)H(s)N(s)$，移项整理立刻得出扰动误差传递函数及稳态误差：</p>
          $$\frac{E(s)}{N(s)} = \frac{-G_2(s)H(s)}{1 + G_1(s)G_2(s)H(s)}, \qquad e_{sN} = \lim_{s \to 0} s\cdot\frac{-G_2(s)H(s)}{1 + G_1(s)G_2(s)H(s)}N(s)$$
          <p><strong>两条必记要点</strong>：</p>
          <ul>
            <li><strong>负号从何而来？</strong>当 $R = 0$ 时，比较点处相当于“$0$ 减去反馈信号 $H C$”，扰动正号进入会把输出 $C$ 往上推，于是偏差 $E = -HC$ 必然带<strong>负号</strong>。</li>
            <li><strong>绝不能套静态误差系数 $K_p, K_v, K_a$</strong>：因为扰动误差传函的分子不是 $1$ 而是 $-G_2 H$（且随扰动接入点变化而改变），必须老老实实列 $E_N(s)$ 用终值定理算。</li>
          </ul>`,
          noteHtml: R`<p><strong>核对确认（符号留到最后）</strong>：经放大核实原版课件，本页扰动传递函数与终值公式均保留负号。当同时存在 $R$ 和 $N$ 求总稳态误差时，<strong>必须带着正负号做代数相加</strong>（不能先取绝对值再加）；只有题目单独问“扰动稳态误差大小”时，才在最后一步取绝对值。</p>`
        },
        {
          id: "ch3-s077",
          pageLabel: "讲义 p.77",
          pdfPage: 77,
          src: "assets/slides/ch3_p077.jpg",
          title: "阶跃扰动下的核心工程结论：加大扰动点之前的增益 G1(0)",
          level: "key",
          explainHtml: R`<p>把常值阶跃扰动 $N(s) = \dfrac{A}{s}$ 代入上一页公式，约去 $s$ 后令 $s \to 0$：</p>
          $$e_{sN} = \frac{-A\,G_2(0)H(0)}{1 + G_1(0)G_2(0)H(0)}$$
          <p>在实际闭环系统中，开环直流增益通常远大于 $1$（$G_1(0)G_2(0)H(0) \gg 1$），分母里的 $1$ 可以忽略，分子分母的 $G_2(0)H(0)$ 直接约掉，只剩下：</p>
          $$e_{sN} \approx \frac{-A}{G_1(0)}$$
          <p><strong>核心物理直觉与设计准则</strong>：外部扰动引起的稳态误差只跟扰动作用点<strong>之前</strong>的前向通道增益 $G_1(0)$ 成反比。如果去增大扰动点<strong>之后</strong>的 $G_2(0)$，虽然能增大总环路增益，但它同时把扰动也放大了，分子分母一抵消，抗扰能力几乎没有提升。因此要压制扰动，必须把高增益（或积分环节）加在<strong>扰动点前面</strong>。</p>`
        },
        {
          id: "ch3-s078",
          pageLabel: "讲义 p.78",
          pdfPage: 78,
          src: "assets/slides/ch3_p078.jpg",
          title: "给定与扰动共同作用下的总稳态误差",
          level: "normal",
          explainHtml: R`<p>把 p.75 的 $E_R(s)$ 和 p.76 的 $E_N(s)$ 合在一起，得到线性系统在双输入同时作用时的总偏差表达式：</p>
          $$E(s) = E_R(s) + E_N(s) = \frac{1}{1 + G_1 G_2 H}R(s) + \frac{-G_2 H}{1 + G_1 G_2 H}N(s)$$
          <p>做双输入综合题的标准流程是“分而治之、带号相加”：先令 $N=0$ 算出 $e_{ssR}$（可查表），再令 $R=0$ 列节点方程用终值定理算出 $e_{ssN}$，最后代数相加 $e_s = e_{ssR} + e_{ssN}$。</p>`,
          teacher: [
            {
              time: "第13讲 09:45–14:35",
              text: R`戴老师板书演示过一道容易绕晕符号的双输入题：斜坡给定 $r(t)=t$ 与负阶跃扰动 $f(t)=-1(t)$ 在汇合点又以负号相减接入（$C = G_2(G_1 E - F)$）。两重负号叠加后 $E_F = +\frac{G_2 F}{1+G_1 G_2}$，代入 $F = -1/s$ 才得负值。切忌死背 p.76 的减号，每道题都要看清框图汇合点极性和扰动自身正负号。`
            }
          ]
        },
        {
          id: "ch3-s079",
          pageLabel: "讲义 p.79",
          pdfPage: 79,
          src: "assets/slides/ch3_p079.jpg",
          title: "内部参数漂移（内部扰动）的全微分相对误差推导",
          level: "normal",
          explainHtml: R`<p>除了外部负载干扰，系统内部元件老化、温漂也会引起 $G(0)$ 或 $H(0)$ 发生微小变化 $\Delta G(0), \Delta H(0)$。在阶跃输入 $R(s) = r/s$ 下，稳态输出为：</p>
          $$C_{ss} = \lim_{s \to 0} s\cdot\frac{G(s)}{1 + G(s)H(s)}\cdot\frac{r}{s} = \frac{G(0)r}{1 + G(0)H(0)}$$
          <p>把 $C_{ss}$ 看作 $G(0)$ 和 $H(0)$ 的二元函数，按商的求导法则分别求偏导并写全微分：</p>
          $$\frac{\partial C_{ss}}{\partial G(0)} = \frac{r(1 + G(0)H(0)) - G(0)r\cdot H(0)}{\big(1 + G(0)H(0)\big)^2} = \frac{r}{\big(1 + G(0)H(0)\big)^2}$$
          $$\frac{\partial C_{ss}}{\partial H(0)} = \frac{-G(0)^2 r}{\big(1 + G(0)H(0)\big)^2}$$
          <p>写成全微分 $\Delta C_{ss} = \frac{\partial C_{ss}}{\partial G(0)}\Delta G(0) + \frac{\partial C_{ss}}{\partial H(0)}\Delta H(0)$，再将左右两边同时除以原稳态输出 $C_{ss} = \dfrac{G(0)r}{1 + G(0)H(0)}$，就得到 PPT 底部的相对输出误差公式：</p>
          $$\frac{\Delta C_{ss}}{C_{ss}} = \frac{1}{1 + G(0)H(0)}\cdot\frac{\Delta G(0)}{G(0)} - \frac{G(0)H(0)}{1 + G(0)H(0)}\cdot\frac{\Delta H(0)}{H(0)}$$`
        },
        {
          id: "ch3-s080",
          pageLabel: "讲义 p.80",
          pdfPage: 80,
          src: "assets/slides/ch3_p080.jpg",
          title: "负反馈对前向漂移与传感器误差的截然不同影响",
          level: "key",
          explainHtml: R`<p>在一般闭环系统中，开环直流增益很大（$G(0)H(0) \gg 1$），于是上一页的相对误差公式中，前向通道系数 $\dfrac{1}{1+G(0)H(0)} \approx \dfrac{1}{G(0)H(0)} \ll 1$，反馈通道系数 $\dfrac{-G(0)H(0)}{1+G(0)H(0)} \approx -1$，近似为：</p>
          $$\frac{\Delta C_{ss}}{C_{ss}} \approx \frac{1}{G(0)H(0)}\cdot\frac{\Delta G(0)}{G(0)} - \frac{\Delta H(0)}{H(0)}$$
          <p><strong>两条必背工程结论（简答题与实际工程都很核心）</strong>：</p>
          <ol>
            <li><strong>反馈通道（检测传感器）必须高度精准、恒定</strong>：传感器比例系数 $H(0)$ 漂移 $+5\%$，稳态输出就会直接反向偏掉 $-5\%$（完全没有抑制作用）。道理很简单：闭环系统全靠传感器汇报结果，传感器把实际值多报了，控制器就会误以为超标而把输出往回压。</li>
            <li><strong>前向通道（放大器、执行器、对象）的漂移被负反馈强力压缩</strong>：前向增益 $G(0)$ 的相对漂移被缩小了 $G(0)H(0)$ 倍，因此对前向元件的精度和恒定性要求可以适当放宽——这正是闭环负反馈相对于开环最突出的工程优势。</li>
          </ol>`,
          teacher: [
            {
              time: "第13讲 25:50–35:35",
              text: R`戴老师重点解释了为什么汽车电控系统宁可在传感器上花高成本，而执行机构和功率级可以容忍一定温漂：负反馈救得了前向通道的漂移，但救不了测不准的传感器。`
            }
          ]
        },
        {
          id: "ch3-s081",
          pageLabel: "讲义 p.81",
          pdfPage: 81,
          src: "assets/slides/ch3_p081.jpg",
          title: "例 1：阶跃/斜坡稳态误差与非单位反馈 H=2 的换算",
          level: "normal",
          explainHtml: R`<p>已知开环传递函数 $G(s)H(s) = \dfrac{20}{(0.5s + 1)(0.04s + 1)}$。<strong>第 0 步先判稳</strong>：闭环特征方程 $(0.5s+1)(0.04s+1) + 20 = 0.02s^2 + 0.54s + 21 = 0$，二阶系数全正，闭环稳定，允许用终值定理。</p>
          <ul>
            <li><strong>第①问（单位反馈 $H = 1$）</strong>：单位阶跃 $R(s) = 1/s$ 时，
              $$e_{ss} = \lim_{s \to 0} s\cdot\frac{(0.5s+1)(0.04s+1)}{(0.5s+1)(0.04s+1)+20}\cdot\frac{1}{s} = \frac{1}{1 + 20} = \frac{1}{21}$$
              单位斜坡 $R(s) = 1/s^2$ 时，分子分母约掉一个 $s$ 后还剩一个 $\frac{1}{s}$，故 $e_{ss} = \infty$（该系统不含积分环节，跟不住斜坡）。</li>
            <li><strong>第②问（反馈改为 $H = 2$，求输出端误差 $e'_{ss}$）</strong>：按 p.73 换算关系 $E'(s) = E(s)/H(s) = E(s)/2$。本页 PPT 是在<strong>保持开环 $G(s)H(s)$ 不变（仍为 20）</strong>的口径下计算的，所以阶跃时 $e'_{ss} = \dfrac{e_{ss}}{2} = \dfrac{1}{42}$，斜坡时仍为 $\infty$。</li>
          </ul>`,
          noteHtml: R`<p><strong>两处细节核查</strong>：第一，本页 PPT 第一行等号右边漏印了一个乘号因子 $s$（但在下面两行代入 $1/s$ 和 $1/s^2$ 时已经正确约去了 $s$）；第二，第②问若按另一种工程理解——“保持前向 $G(s)$ 不变，只把传感器增益 $H$ 从 1 调成 2”，则新开环增益变为 $40$，比较点偏差变为 $\frac{1}{41}$，输出端误差变为 $\frac{1}{2\times 41} = \frac{1}{82}$。考试如遇类似表述，先在答卷上写明“保持 $GH$ 不变”还是“保持 $G$ 不变”再算，逻辑更严谨。</p>`
        },
        {
          id: "ch3-s082",
          pageLabel: "讲义 p.82",
          pdfPage: 82,
          src: "assets/slides/ch3_p082.jpg",
          title: "例 2（经典反例）：正弦输入绝不能套用终值定理",
          level: "key",
          explainHtml: R`<p>这是一个必须深刻记住的反例。单位负反馈系统 $G(s) = \dfrac{1}{Ts}$，误差传递函数 $\Phi_e(s) = \dfrac{1}{1 + \frac{1}{Ts}} = \dfrac{s}{s + 1/T}$，输入正弦信号 $r(t) = \sin\omega t \leftrightarrow R(s) = \dfrac{\omega}{s^2 + \omega^2}$，因此：</p>
          $$E(s) = \frac{s}{s + 1/T}\cdot\frac{\omega}{s^2 + \omega^2}$$
          <p><strong>错误做法</strong>：如果不管条件直接套终值定理 $\lim_{s \to 0} s E(s) = \lim_{s \to 0} \dfrac{\omega s^2}{(s+1/T)(s^2+\omega^2)} = 0$，会得出“稳态误差为零”的完全错误结论。</p>
          <p><strong>为什么错？</strong>检查 $sE(s)$ 的极点：除了左半平面极点 $s = -1/T$ 之外，分母 $s^2 + \omega^2$ 还带来一对<strong>位于虚轴上的极点 $s = \pm j\omega$</strong>。这违反了拉氏终值定理“$sE(s)$ 所有极点必须严格位于左半平面”的硬性前提，所以终值定理直接失效。</p>
          <p><strong>真实稳态误差是什么？</strong>正弦激励下，系统进入稳态后误差并不是某个常数，而是同频率的周期正弦振荡（用第五章频率特性代入 $\Phi_e(j\omega) = \dfrac{j\omega T}{1 + j\omega T}$ 立得）：</p>
          $$e_{ss}(t) = \frac{T\omega}{\sqrt{1 + (T\omega)^2}}\sin\!\left(\omega t + \arctan\frac{1}{T\omega}\right) = \frac{T^2\omega^2\sin\omega t + T\omega\cos\omega t}{1 + T^2\omega^2}$$
          <p>幅值 $\dfrac{T\omega}{\sqrt{1 + T^2\omega^2}}$ 只要 $\omega \ne 0$ 就恒不为零，和终值定理误算的 $0$ 天差地别。</p>`
        },
        {
          id: "ch3-s083",
          pageLabel: "讲义 p.83",
          pdfPage: 83,
          src: "assets/slides/ch3_p083.jpg",
          title: "稳态误差系数小节提纲",
          level: "brief",
          explainHtml: R`<p>过渡页。下面将针对控制信号 $R(s)$ 作用下的三类典型输入（阶跃、斜坡、抛物线），提炼出快速计算稳态误差的静态误差系数与系统型别规律。</p>`
        },
        {
          id: "ch3-s084",
          pageLabel: "讲义 p.84",
          pdfPage: 84,
          src: "assets/slides/ch3_p084.jpg",
          title: "三大静态误差系数 Kp、Kv、Ka 的定义与公式",
          level: "key",
          explainHtml: R`<p>在<strong>闭环稳定</strong>前提下，把三类单位典型输入分别代入 $e_{ss} = \lim_{s \to 0} s\cdot\dfrac{1}{1 + G(s)H(s)}R(s)$，自然提炼出三个静态误差系数：</p>
          <ol>
            <li><strong>单位阶跃输入</strong> $r(t) = 1(t) \leftrightarrow R(s) = \dfrac{1}{s}$：
              $$K_p = \lim_{s \to 0} G(s)H(s)\quad\text{（稳态位置误差系数）}, \qquad e_{ssp} = \frac{1}{1 + K_p}$$
            </li>
            <li><strong>单位斜坡（速度）输入</strong> $r(t) = t \leftrightarrow R(s) = \dfrac{1}{s^2}$：
              $$K_v = \lim_{s \to 0} s G(s)H(s)\quad\text{（稳态速度误差系数）}, \qquad e_{ssv} = \frac{1}{K_v}$$
              （推导细节：$\lim_{s \to 0} \frac{1}{s + sG(s)H(s)} = \frac{1}{0 + K_v} = \frac{1}{K_v}$。）
            </li>
            <li><strong>单位抛物线（加速度）输入</strong> $r(t) = \mathbf{\dfrac{1}{2}t^2} \leftrightarrow R(s) = \dfrac{1}{s^3}$：
              $$K_a = \lim_{s \to 0} s^2 G(s)H(s)\quad\text{（稳态加速度误差系数）}, \qquad e_{ssa} = \frac{1}{K_a}$$
              （推导细节：$\lim_{s \to 0} \frac{1}{s^2 + s^2 G(s)H(s)} = \frac{1}{0 + K_a} = \frac{1}{K_a}$。）
            </li>
          </ol>`,
          noteHtml: R`<p><strong>两处高频易错点</strong>：</p>
          <ul>
            <li><strong>分母有没有 <code>1+</code></strong>：只有位置（阶跃）稳态误差是 $\dfrac{1}{1 + K_p}$；速度和加速度稳态误差分别是 $\dfrac{1}{K_v}$ 和 $\dfrac{1}{K_a}$，分母里<strong>没有 <code>1+</code></strong>。</li>
            <li><strong>抛物线系数 $\dfrac{1}{2}$ 换算（必考坑）</strong>：拉氏变换 $\mathcal{L}\left[\frac{1}{2}t^2\right] = \frac{1}{s^3}$，所以单位抛物线是 $\frac{1}{2}t^2$ 而不是 $t^2$。考试看到输入含 $3t^2$，必须改写成 $\mathbf{6}\times\left(\frac{1}{2}t^2\right)$（其拉氏变换为 $\frac{6}{s^3}$），对应分子乘的是 <strong>6</strong> 而不是 3。</li>
          </ul>`
        },
        {
          id: "ch3-s085",
          pageLabel: "讲义 p.85",
          pdfPage: 85,
          src: "assets/slides/ch3_p085.jpg",
          title: "系统型别 ν 与尾一标准型开环增益 K",
          level: "key",
          explainHtml: R`<p>要把 $K_p, K_v, K_a$ 一眼看穿，先把开环传递函数 $G(s)H(s)$ 化成<strong>时间常数（尾一）标准形式</strong>（每个括号里的常数项都提成 $1$）：</p>
          $$G(s)H(s) = \frac{K\prod_{i=1}^{m}(\tau_i s + 1)}{s^{\nu}\prod_{j=1}^{n-\nu}(T_j s + 1)}$$
          <p>读出两个最关键的结构参数：</p>
          <ul>
            <li><strong>系统型别 $\nu$</strong>：约分掉分子分母公因子后，开环传递函数分母上独立积分环节 $s$ 的个数（即原点处的净开环极点数）。$\nu = 0$ 称 <strong>0 型系统</strong>，$\nu = 1$ 称 <strong>I 型系统</strong>，$\nu = 2$ 称 <strong>II 型系统</strong>。</li>
            <li><strong>开环放大倍数（开环增益）$K$</strong>：化完尾一标准型后提取在最前面的常数。注意当 $s \to 0$ 时，括号里所有 $(\tau_i s + 1)$ 和 $(T_j s + 1)$ 全都变成 $1$，所以低频近似 $G(s)H(s) \approx \dfrac{K}{s^{\nu}}$，代入稳态误差公式立得 $e_{ss} = \lim_{s\to 0}\dfrac{s^{\nu + 1}}{s^{\nu} + K}R(s)$。这就解释了为什么只需看 $\nu$ 和 $K$ 就能决定全部三个静态误差系数。</li>
          </ul>
          <p><strong>注意区分“阶次 $n$”与“型别 $\nu$”</strong>：例如 $G(s)H(s) = \dfrac{10}{s(s+1)(s+2)}$，分母最高次是 $s^3$（<strong>三阶系统</strong>），而分母上只有 1 个独立 $s$（<strong>I 型系统</strong>），化尾一后开环增益 $K = \dfrac{10}{1\times 2} = 5$。</p>`,
          noteHtml: R`<p><strong>两处防错提醒</strong>：第一，拿到首一型如 $\dfrac{10}{s(s+4)}$ 切勿直接读 $K = 10$，必须把 $(s+4)$ 写成 $4(0.25s+1)$ 读出 $K = 2.5$（或直接用极限定义 $K_v = \lim_{s\to 0} sGH = 10/4 = 2.5$ 更保险）；第二，本页 PPT 分母连乘号上方误印成了 $m-\nu$，正确应为 $n-\nu$（后三页 p.86–88 已写正确）。</p>`
        },
        {
          id: "ch3-s086",
          pageLabel: "讲义 p.86",
          pdfPage: 86,
          src: "assets/slides/ch3_p086.jpg",
          title: "0 型系统的稳态误差（位置有差系统）",
          level: "normal",
          explainHtml: R`<p>当 $\nu = 0$（开环不含积分环节）时，按定义逐一求极限：</p>
          <ul>
            <li>$K_p = \lim_{s\to 0} G(s)H(s) = K \implies e_{ssp} = \dfrac{1}{1 + K}$（存在非零常值稳态误差，故称<strong>有差系统</strong>）；</li>
            <li>$K_v = \lim_{s\to 0} s G(s)H(s) = 0 \implies e_{ssv} = \infty$；</li>
            <li>$K_a = \lim_{s\to 0} s^2 G(s)H(s) = 0 \implies e_{ssa} = \infty$。</li>
          </ul>
          <p>观察左下角阶跃响应曲线：因为没有积分器，系统必须维持一点残余偏差 $e_{ss} = \frac{1}{1+K}$ 乘上有限增益 $K$，才能顶住稳态输出，所以输出永远差目标值一截；面对持续攀升的斜坡输入，差距会被越拉越大直至无穷。</p>`
        },
        {
          id: "ch3-s087",
          pageLabel: "讲义 p.87",
          pdfPage: 87,
          src: "assets/slides/ch3_p087.jpg",
          title: "I 型系统的稳态误差（一阶有差系统）",
          level: "normal",
          explainHtml: R`<p>当 $\nu = 1$（开环含 1 个积分环节 $1/s$）时：</p>
          <ul>
            <li>$K_p = \lim_{s\to 0} \dfrac{K}{s} = \infty \implies e_{ssp} = 0$（阶跃输入实现<strong>无静差跟踪</strong>）；</li>
            <li>$K_v = \lim_{s\to 0} s\cdot\dfrac{K}{s} = K \implies e_{ssv} = \dfrac{1}{K}$（斜坡输入下有恒定稳态滞后，称<strong>一阶有差系统</strong>）；</li>
            <li>$K_a = \lim_{s\to 0} s^2\cdot\dfrac{K}{s} = 0 \implies e_{ssa} = \infty$（跟不住抛物线输入）。</li>
          </ul>
          <p>看左下角斜坡响应曲线：进入稳态后，输出曲线 $c(t)$ 与输入斜线 $r(t)$ <strong>斜率完全平行</strong>（速度一样快），只是在位置上始终落后一个固定差值 $e_{ss} = 1/K$。</p>`
        },
        {
          id: "ch3-s088",
          pageLabel: "讲义 p.88",
          pdfPage: 88,
          src: "assets/slides/ch3_p088.jpg",
          title: "II 型系统的稳态误差（二阶有差系统）",
          level: "normal",
          explainHtml: R`<p>当 $\nu = 2$（开环含 2 个积分环节 $1/s^2$）时：</p>
          <ul>
            <li>$K_p = \infty \implies e_{ssp} = 0$（阶跃无静差）；</li>
            <li>$K_v = \infty \implies e_{ssv} = 0$（斜坡无静差）；</li>
            <li>$K_a = \lim_{s\to 0} s^2\cdot\dfrac{K}{s^2} = K \implies e_{ssa} = \dfrac{1}{K}$（对单位抛物线 $\frac{1}{2}t^2$ 存在恒定位置滞后，称<strong>二阶有差系统</strong>）。</li>
          </ul>
          <p>看左下角抛物线响应曲线：稳态时输出 $c(t)$ 的加速度和速度都追上了输入 $r(t)$，两条抛物线保持一个固定的竖直间距 $e_{ss} = 1/K$。</p>`
        },
        {
          id: "ch3-s089",
          pageLabel: "讲义 p.89",
          pdfPage: 89,
          src: "assets/slides/ch3_p089.jpg",
          title: "0/I/II 型稳态误差总表；精度与稳定性的核心矛盾",
          level: "key",
          explainHtml: R`<p>这一页的总表是第三章最常用的速查工具，按“对角线规律”记起来只需 3 秒：<strong>0 型对阶跃、I 型对斜坡、II 型对抛物线</strong>正好给出有限常值误差（分别是 $\frac{1}{1+K},\; \frac{1}{K},\; \frac{1}{K}$）；对角线<strong>左下角全为 $0$</strong>（高型别打低阶输入轻松归零），<strong>右上角全为 $\infty$</strong>（低型别打高阶输入直接跟丢）。</p>
          <table class="nice-table">
            <thead>
              <tr><th>系统型别 $\nu$</th><th>$K_p$</th><th>$K_v$</th><th>$K_a$</th><th>阶跃 $A\cdot 1(t)$</th><th>斜坡 $Bt$</th><th>抛物线 $C\cdot\frac{1}{2}t^2$</th></tr>
            </thead>
            <tbody>
              <tr><td>0 型</td><td>$K$</td><td>$0$</td><td>$0$</td><td>$A/(1+K)$</td><td>$\infty$</td><td>$\infty$</td></tr>
              <tr><td>I 型</td><td>$\infty$</td><td>$K$</td><td>$0$</td><td>$0$</td><td>$B/K$</td><td>$\infty$</td></tr>
              <tr><td>II 型</td><td>$\infty$</td><td>$\infty$</td><td>$K$</td><td>$0$</td><td>$0$</td><td>$C/K$</td></tr>
            </tbody>
          </table>
          <p><strong>看懂表格下方的两个箭头（贯穿第三、五、六章的矛盾主线）</strong>：从公式看，减小稳态误差似乎很简单——要么提高开环增益 $K$，要么增加积分环节提高型别 $\nu$。但两者都会直接冲击<strong>系统稳定性</strong>：增益 $K$ 太大，高阶系统极点会跑进右半平面；积分环节加到 3 个（III 型及以上），初始相角落后 $270^\circ$，工程上几乎无法稳定。因此实际控制系统型别一般<strong>不超过 II 型</strong>。</p>`,
          noteHtml: R`<p><strong>第 14 讲板书压轴陷阱复盘</strong>：开环 $L_2 = \dfrac{10(s+1)}{s^2(s+4)}$ 输入 $r(t) = 4 + 6t + 3t^2$ 时，闭环 $s^3+4s^2+10s+10=0$ 稳定（$4\times 10 > 10$），拆成 $4\cdot 1 + 6\cdot t + \mathbf{6}\cdot(\frac{1}{2}t^2)$，II 型 $K_a = 10/4 = 2.5$，得 $e_{ss} = 6/2.5 = 2.4$。<strong>但如果删掉分子的 $(s+1)$</strong>，尽管表面还是 II 型且形式上仍有 $K_a = 2.5$，闭环特征方程却变成 $s^3 + 4s^2 + 10 = 0$ 缺项失稳，此时<strong>稳态误差不存在，再写 2.4 直接判错</strong>。</p>`,
          teacher: [
            {
              time: "第13讲 61:35–63:32",
              text: R`戴老师要求牢记一个工程结论：一般情况下系统的型别不会超过 II 型，超过 II 型（含 3 个及以上积分环节）系统基本就不再稳定。`
            },
            {
              time: "第14讲 28:00–32:11",
              text: R`删去 PI 零点 $(s+1)$ 后系统失稳，老师在黑板前明确警告：“系统都不稳定了还谈什么稳态误差？算 2.4 是全错的。”`
            }
          ],
          quizIds: ["q-ch3-07"]
        },
        {
          id: "ch3-s090",
          pageLabel: "讲义 p.90",
          pdfPage: 90,
          src: "assets/slides/ch3_p090.jpg",
          title: "稳态误差的三个注意点：物理含义、倍乘与叠加",
          level: "normal",
          explainHtml: R`<p>本页三条注意点专门澄清最常见的审题误区：</p>
          <ol>
            <li><strong>物理含义澄清</strong>：虽然把斜坡、抛物线输入下的稳态误差叫做“速度误差”“加速度误差”，但这<strong>不是</strong>说输出的速度或加速度和输入不一样；恰恰相反，稳态时输出与输入同速度、同加速度运动，只是<strong>输出位置与输入位置之间存在一个恒定的位置滞后</strong>。</li>
            <li><strong>非单位输入按比例放大</strong>：若输入是 $A\cdot 1(t)$、$B t$ 或 $C\cdot\frac{1}{2}t^2$，只需把单位输入公式分别乘上系数 $A, B, C$ 即可。</li>
            <li><strong>多信号共同作用直接叠加</strong>：遇到混合多项式输入 $r(t) = A + Bt + C\cdot\frac{1}{2}t^2$，分别算三项稳态误差再相加；注意只要其中任意一项发散到 $\infty$，总稳态误差就是 $\infty$。</li>
          </ol>`
        },
        {
          id: "ch3-s091",
          pageLabel: "讲义 p.91",
          pdfPage: 91,
          src: "assets/slides/ch3_p091.jpg",
          title: "例题：I 型系统在最大跟踪速度下的稳态误差",
          level: "normal",
          explainHtml: R`<p>已知 I 型单位负反馈系统的开环增益 $K = 600\,\mathrm{s}^{-1}$，最大跟踪角速度 $\omega_{\max} = 24^\circ/\mathrm{s}$，求最大跟踪速度下的稳态误差。</p>
          <p><strong>分析与解答</strong>：对象按恒定角速度 $\omega_{\max}$ 匀速转动，意味着给定转角位置是斜坡信号 $r(t) = \omega_{\max} t$。对于 I 型系统，$K_v = K = 600\,\mathrm{s}^{-1}$，由非单位斜坡稳态误差公式直接得：</p>
          $$e_{ss} = \frac{\omega_{\max}}{K_v} = \frac{24^\circ/\mathrm{s}}{600\,\mathrm{s}^{-1}} = 0.04^\circ$$
          <p>顺手核对单位：$(^\circ/\mathrm{s}) \div \mathrm{s}^{-1} = ^\circ$，算出来的正是一个固定的<strong>角度位置滞后</strong>，正好印证上一页第一条注意。</p>`
        },
        {
          id: "ch3-s092",
          pageLabel: "讲义 p.92",
          pdfPage: 92,
          src: "assets/slides/ch3_p092.jpg",
          title: "例 2（上）：中间扰动 D1(s) 单独作用时的稳态误差",
          level: "normal",
          explainHtml: R`<p>单位负反馈系统前向通道由 $G(s)$ 与 $F(s)$ 串联构成，扰动 $D_1(s) = 1/s$ 加在 $G(s)$ 与 $F(s)$ 之间，扰动 $D_2(s) = 1/s$ 加在输出端，分别求两者单独作用时的稳态误差。</p>
          <p><strong>求 $D_1(s)$ 引起的误差 $e_{ssd1}$</strong>：令 $R(s)=0,\; D_2(s)=0$。图中 b) 把框图改画成以 $D_1$ 为输入、$E_1$ 为输出的闭环；也可以不改画，直接用节点方程两行搞定：</p>
          $$C = F(G E_1 + D_1), \qquad E_1 = -C \implies E_1 = -F G E_1 - F D_1 \implies E_1(s) = \frac{-F(s)}{1 + G(s)F(s)}D_1(s)$$
          <p>代入单位阶跃 $D_1(s) = 1/s$ 用终值定理（设闭环稳定）：</p>
          $$e_{ssd1} = \lim_{s \to 0} s\cdot\frac{-F(s)}{1 + G(s)F(s)}\cdot\frac{1}{s} = \frac{-F(0)}{1 + G(0)F(0)}$$`
        },
        {
          id: "ch3-s093",
          pageLabel: "讲义 p.93",
          pdfPage: 93,
          src: "assets/slides/ch3_p093.jpg",
          title: "例 2（下）：输出端扰动 D2(s) 对比与扰动作用点规律",
          level: "key",
          explainHtml: R`<p><strong>求 $D_2(s)$ 引起的误差 $e_{ssd2}$</strong>：令 $R(s)=0,\; D_1(s)=0$，直接写节点方程 $C = F G E_2 + D_2$ 与 $E_2 = -C$，立刻解得：</p>
          $$E_2(s) = \frac{-1}{1 + G(s)F(s)}D_2(s) \implies e_{ssd2} = \lim_{s \to 0} s\cdot\frac{-1}{1 + G(s)F(s)}\cdot\frac{1}{s} = \frac{-1}{1 + G(0)F(0)}$$
          <p><strong>把两处扰动放在一起对比（当 $G(0)F(0) \gg 1$ 时）</strong>：</p>
          $$e_{ssd1} \approx \frac{-1}{G(0)}, \qquad e_{ssd2} \approx \frac{-1}{G(0)F(0)}$$
          <p>规律一目了然：<strong>扰动误差主要取决于扰动作用点“之前”的所有前向环节直流增益之积</strong>。$D_2$ 加在最末端，它前面有 $G(0)F(0)$ 两级增益帮着压制；$D_1$ 加在中间，它前面只有 $G(0)$ 一级增益。因此，<strong>扰动注入点越靠前，对稳态精度的破坏越大，越需要在其前方配置高增益或积分环节</strong>。</p>`,
          noteHtml: R`<p><strong>课件小笔误提醒</strong>：本页左侧图 c) 的输入信号误标成了 $D_1(s)$，实际应为 $D_2(s)$（右侧公式 $E_2(s)$ 与 $D_2(s)$ 书写均正确）。</p>`
        },
        {
          id: "ch3-s094",
          pageLabel: "讲义 p.94",
          pdfPage: 94,
          src: "assets/slides/ch3_p094.jpg",
          title: "例 3（上）：开环标定系统与闭环高增益系统的标称稳态误差",
          level: "normal",
          explainHtml: R`<p>本页与下一页用一个极有说服力的数值例子对比开环控制与闭环控制对参数变化的鲁棒性。被控对象均为 $\dfrac{K}{Ts+1}$，输入为单位阶跃 $R(s) = 1/s$：</p>
          <ul>
            <li><strong>图 a（开环系统）</strong>：把前置控制器增益精确标定为对象增益的倒数 $K_c = 1/K$，使总静态增益 $K_c K = 1$。在对象参数完全不变时，稳态误差 $e_{ssk} = \lim_{s\to 0} s\left(1 - \frac{K_c K}{Ts+1}\right)\frac{1}{s} = 1 - K_c K = 0$，表面上看零误差。</li>
            <li><strong>图 b（单位负反馈闭环系统）</strong>：选取高比例增益 $K_p = 100/K$（使环路增益 $K_p K = 100 \gg 1$）。标称状态下存在微小稳态误差 $e_{ssb} = \dfrac{1}{1 + K_p K} = \dfrac{1}{101} \approx 0.0099$。</li>
          </ul>
          <p>下一页检验当被控对象增益 $K$ 漂移 $10\%$ 后，两套系统的真实表现。</p>`
        },
        {
          id: "ch3-s095",
          pageLabel: "讲义 p.95",
          pdfPage: 95,
          src: "assets/slides/ch3_p095.jpg",
          title: "例 3（下）：对象增益漂移 10% 后的误差对比",
          level: "normal",
          explainHtml: R`<p>假定控制器参数固定不变，被控对象静态增益 $K$ 因温漂或负载变化上升了 $10\%$（$\Delta K / K = 0.1$）：</p>
          <ul>
            <li><strong>图 a（开环系统）</strong>：误差对 $K$ 求导得 $\dfrac{de_{ssk}}{dK} = -K_c$，因此 $\Delta e_{ssk} = -K_c \Delta K = -\dfrac{\Delta K}{K} = -0.1$，稳态误差从 $0$ 骤变为 <strong>$-0.1$（整整 $10\%$ 偏差）</strong>。</li>
            <li><strong>图 b（闭环系统）</strong>：对 $e_{ssb} = \dfrac{1}{1 + K_p K}$ 求导得 $\dfrac{de_{ssb}}{dK} = \dfrac{-K_p}{(1 + K_p K)^2}$，因此按一阶微分估算变化量：
              $$\Delta e_{ssb} = \frac{-K_p}{(1 + K_p K)^2}\Delta K \approx \frac{-1}{K_p K}\cdot\frac{\Delta K}{K} = -\frac{1}{100}\times 0.1 = -0.001$$
              误差仅由 $0.0099$ 微调至约 <strong>$0.0089$</strong>，抗参数漂移能力比开环高出两个数量级。</li>
          </ul>`,
          noteHtml: R`<p><strong>近似值与精确值对照</strong>：本页算出的 $0.0089$ 采用的是线性微分近似 $\Delta e \approx \frac{de}{dK}\Delta K$；如果把变化后的 $K_p(K+\Delta K) = 110$ 直接代回精确公式，闭环新稳态误差应为 $\dfrac{1}{1 + 110} = \dfrac{1}{111} \approx 0.0090$（后面 p.101 就是用精确公式算的）。复习时明白两者差别来源即可。</p>`
        },
        {
          id: "ch3-s096",
          pageLabel: "讲义 p.96",
          pdfPage: 96,
          src: "assets/slides/ch3_p096.jpg",
          title: "提高稳态精度的五大措施与前馈/顺馈复合控制全解（含板书）",
          level: "key",
          explainHtml: R`<p>本页总览提高稳态精度的五大工程措施。前三项（提增益、加 PI、用闭环）在 p.97–101 展开；而<strong>后两项（输入量顺馈补偿与干扰量前馈补偿的复合控制）</strong>原 PDF 超链接未展开，是戴老师在<strong>第 13 讲末尾与第 14 讲前半重点板书的核心大题</strong>，下面完整讲透：</p>
          <p><strong>为什么需要复合控制？</strong>单靠负反馈只能等误差发生后再事后纠偏，而且一味提增益或加积分又会破坏稳定性。<strong>复合控制 = 反馈控制 + 前馈/顺馈补偿</strong>：如果参考输入 $R$ 或外部扰动 $N$ 可测，就直接引一条旁路提前抵消，在误差出现前就把它消掉。</p>
          <ol>
            <li><strong>按输入量顺馈补偿（目标：令 $\dfrac{E(s)}{R(s)} \equiv 0$）</strong>：单位负反馈前向通道 $G_1 G_2$，另从给定 $R$ 引顺馈支路 $G_c$ 以正号加在 $G_2$ 之前。列节点方程 $C = G_2\big[G_1(R - C) + G_c R\big]$ 且 $E = R - C$，整理得：
              $$\frac{E(s)}{R(s)} = \frac{1 - G_c(s)G_2(s)}{1 + G_1(s)G_2(s)}$$
              令分子为零得<strong>全补偿条件 $G_c(s) = \dfrac{1}{G_2(s)}$</strong>。理论上可对任意形式的参考输入实现无静差跟踪。</li>
            <li><strong>按干扰量前馈补偿（目标：令 $\dfrac{C(s)}{N(s)} \equiv 0$）</strong>：
              <ul>
                <li><em>构型 A（第 14 讲板书）</em>：扰动 $N$ 正号加在 $G_1$ 后、$G_2$ 前；测出 $N$ 经前馈 $G_c$ 负号加在 $G_1$ 前。令 $R=0$，由 $C = G_2\big[G_1(-C - G_c N) + N\big]$ 得 $\dfrac{C(s)}{N(s)} = \dfrac{G_2(1 - G_1 G_c)}{1 + G_1 G_2}$。令分子为零得 <strong>$G_c(s) = \dfrac{1}{G_1(s)}$</strong>。</li>
                <li><em>构型 B（第 14 讲压轴综合题）</em>：扰动 $N$ 正号直加输出端 $C$，另经 $G_N$ 正号加在 $G_2$ 之前，则 $\dfrac{C}{N}$ 分子为 $1 + G_N G_2 = 0 \implies \mathbf{G_N(s) = -\dfrac{1}{G_2(s)}}$。</li>
              </ul>
            </li>
            <li><strong>复合控制的两大关键性质</strong>：① <strong>前馈支路不改变闭环特征方程 $1 + G_1 G_2 H = 0$</strong>，绝不破坏原系统稳定性，因此“抗扰/精度”和“动态指标”可以完全解耦分开设计；② <strong>物理实现限制</strong>：干扰补偿要求外部扰动必须可测量（如汽车主动悬架测量路面起伏），且理想逆模型 $1/G_i(s)$ 往往含纯微分项（如 $-s^2$），工程上受高频噪声与执行器饱和限制，只能加滤波近似实现。</li>
          </ol>`,
          noteHtml: R`<p><strong>核心解题原则（切忌死背公式）</strong>：切忌死记“干扰补偿等于 $1/G_1$、输入补偿等于 $1/G_2$”。题目只要把汇合点加号改减号，或者把扰动注入点从中间移到输出端，倒数对象和正负号全会变。<strong>永远花 15 秒现场列写节点方程，按输入补偿令 $E/R$ 分子为 0、按干扰补偿令 $C/N$ 分子为 0</strong>，准确且不易出错。</p>`,
          teacher: [
            {
              time: "第13讲 89:28–89:46",
              text: R`戴老师说明讲义 PDF 上未展开两类复合控制推导，因此专门在黑板上补充输入量顺馈与干扰量前馈两个设计例题。`,
              audio: "../核对资料/1951797_5368-5386.mp3"
            },
            {
              time: "第14讲 18:49–19:34",
              text: R`戴老师以汽车主动悬架为例讲透前馈原理：如果前方路面颠簸可测，把路面起伏当作外部可测扰动设计前馈补偿，就能在车身晃起来之前提前抵消扰动。`,
              audio: "../核对资料/1951798_1129-1174.mp3"
            }
          ],
          quizIds: ["q-ch3-08"]
        },
        {
          id: "ch3-s097",
          pageLabel: "讲义 p.97",
          pdfPage: 97,
          src: "assets/slides/ch3_p097.jpg",
          title: "措施一：增大扰动点前增益 G1 的效果与动态代价",
          level: "key",
          explainHtml: R`<p>给定单位负反馈系统，控制器为纯比例 $G_1(s) = K_1$，被控对象含 1 个积分环节 $G_2(s) = \dfrac{K_2}{s(T_2 s + 1)}$，单位阶跃扰动 $N(s) = 1/s$ 加在两者之间。代入扰动稳态误差公式：</p>
          $$e_{ssn} = \lim_{s \to 0} \frac{-s G_2(s) N(s)}{1 + G_1(s)G_2(s)} = \lim_{s \to 0} \frac{-s\cdot\frac{K_2}{s(T_2 s + 1)}\cdot\frac{1}{s}}{1 + \frac{K_1 K_2}{s(T_2 s + 1)}} = \lim_{s \to 0} \frac{-K_2}{s(T_2 s + 1) + K_1 K_2} = -\frac{1}{K_1}$$
          <p><strong>注意一个容易误判的现象</strong>：尽管整个系统已经是 I 型系统（对象 $G_2$ 里有一个积分环节），但因为积分环节位于<strong>扰动作用点之后</strong>，所以它只能消除参考输入阶跃误差，却<strong>消除不了扰动阶跃误差</strong>，仍残余 $-1/K_1$。</p>
          <p>如果单纯靠调大 $K_1$ 去缩小 $|e_{ssn}|$，观察闭环特征方程 $T_2 s^2 + s + K_1 K_2 = 0$：固有频率 $\omega_n = \sqrt{\frac{K_1 K_2}{T_2}}$，阻尼比 $\zeta = \dfrac{1}{2\sqrt{K_1 K_2 T_2}}$。可见 $K_1 \uparrow$ 必然导致<strong>阻尼比 $\zeta \downarrow$、超调与振荡 $\uparrow$</strong>（高阶系统还会直接失稳）。</p>`
        },
        {
          id: "ch3-s098",
          pageLabel: "讲义 p.98",
          pdfPage: 98,
          src: "assets/slides/ch3_p098.jpg",
          title: "措施二：在扰动点前加入 PI 比例积分环节消除扰动静差",
          level: "key",
          explainHtml: R`<p>如何彻底消除上一页的阶跃扰动误差 $-1/K_1$？把积分环节加到<strong>扰动作用点之前</strong>。将控制器 $G_1(s)$ 换成比例积分（PI）控制器 $G_1(s) = K_1\!\left(1 + \dfrac{1}{T_1 s}\right) = \dfrac{K_1(T_1 s + 1)}{T_1 s}$，对象 $G_2(s) = \dfrac{K_2}{s(T_2 s + 1)}$ 不变，重新计算单位阶跃扰动稳态误差：</p>
          $$e_{ssn} = \lim_{s \to 0} \frac{-s\cdot\frac{K_2}{s(T_2 s + 1)}\cdot\frac{1}{s}}{1 + \frac{K_1(T_1 s + 1)}{T_1 s}\cdot\frac{K_2}{s(T_2 s + 1)}} = \lim_{s \to 0} \frac{-K_2 T_1 s}{T_1 s^2(T_2 s + 1) + K_1 K_2(T_1 s + 1)} = \frac{0}{K_1 K_2} = 0$$
          <p><strong>补上必须做的稳定性检验（与 p.68 呼应）</strong>：加了 PI 之后，闭环特征方程由二阶升为了三阶：</p>
          $$T_1 T_2 s^3 + T_1 s^2 + K_1 K_2 T_1 s + K_1 K_2 = 0$$
          <p>立刻套用三阶劳斯快捷条件（内项积大于外项积）：</p>
          $$T_1 \cdot (K_1 K_2 T_1) > (T_1 T_2)\cdot(K_1 K_2) \implies T_1 > T_2$$
          <p>结果简洁明确：只要积分时间常数满足 $T_1 > T_2$，闭环就严格稳定，且同时实现了对阶跃扰动的零稳态误差。如果这里不用 PI 而只用纯积分 $K_1/(T_1 s)$，分子就没有 $(T_1 s + 1)$，闭环特征方程会缺少 $s$ 一次项而直接失稳。</p>`,
          noteHtml: R`<p><strong>精炼口诀</strong>：要消参考输入 $R$ 的静差，看整个开环的积分个数；要消外部扰动 $N$ 的静差，必须把积分（PI）放在<strong>扰动点之前</strong>，并且加完之后一定要用劳斯判据复核闭环稳定性。</p>`
        },
        {
          id: "ch3-s099",
          pageLabel: "讲义 p.99",
          pdfPage: 99,
          src: "assets/slides/ch3_p099.jpg",
          title: "措施三：闭环回路提高稳态精度（开闭环对比设定）",
          level: "normal",
          explainHtml: R`<p>回到 p.94–95 的对比实验，作为“提高稳态精度措施三”的专项呼应：上方开环系统配 $K_c K = 1$，下方单位负反馈闭环系统配 $K_p K \gg 1$，下面两页用具体数值 $K = 10, \Delta K = 1$ 直接算出精确稳态误差对比。</p>`
        },
        {
          id: "ch3-s100",
          pageLabel: "讲义 p.100",
          pdfPage: 100,
          src: "assets/slides/ch3_p100.jpg",
          title: "开环系统受参数变化影响的计算",
          level: "normal",
          explainHtml: R`<p>对上方开环系统，标称时 $K = 10$、调定 $K_c = 1/K = 0.1$，标称总传函 $G_0(s) = \frac{1}{Ts+1}$，单位阶跃稳态误差 $e_{ss} = 1 - G_0(0) = 0$。</p>
          <p>当对象增益漂移 $\Delta K = 1$（变成 $11$）而 $K_c = 0.1$ 未重新标定时，实际直流增益变成 $\dfrac{K + \Delta K}{K} = 1.1$，于是稳态误差直接变为：</p>
          $$e_{ss} = 1 - \frac{K + \Delta K}{K} = 1 - 1.1 = -0.1$$
          <p>这表明开环系统毫无自我纠错能力，一旦对象增益随时间漂移偏离标称值，就必须停机重新标定。</p>`
        },
        {
          id: "ch3-s101",
          pageLabel: "讲义 p.101",
          pdfPage: 101,
          src: "assets/slides/ch3_p101.jpg",
          title: "闭环高增益系统受同样参数变化影响的精确计算",
          level: "normal",
          explainHtml: R`<p>对下方单位负反馈闭环系统，取 $K_p = 100/K = 10$（满足 $K_p K = 100 \gg 1$），标称单位阶跃稳态误差 $e_{ss} = \dfrac{1}{1 + K_p K} = \dfrac{1}{101} \approx 0.0099$。</p>
          <p>当对象增益同样漂移 $\Delta K = 1$（$K$ 从 $10$ 变为 $11$）时，直接代入精确闭环误差公式：</p>
          $$e_{ss} = \frac{1}{1 + \frac{100}{K}(K + \Delta K)} = \frac{1}{1 + 110} = \frac{1}{111} \approx 0.0090$$
          <p>同样 $10\%$ 的参数漂移，开环误差恶化到 $10\%$，闭环误差只变化了 $0.0009$，直观体现了高增益负反馈闭环稳态精度对内部参数变化的强大免疫力。</p>`,
          noteHtml: R`<p><strong>两处页面细节说明</strong>：右上角 $K_p K \square 1$ 中的方框是原课件远大于号 <code>&gt;&gt;</code> 的字体缺失；此处精确值 $0.009$ 与 p.95 用一阶微分估算的 $0.0089$ 对应同一场景，精确代值更准确。</p>`
        },
        {
          id: "ch3-s102",
          pageLabel: "讲义 p.102",
          pdfPage: 102,
          src: "assets/slides/ch3_p102.jpg",
          title: "第三章结束与全章时域综合大题解题闭环",
          level: "normal",
          explainHtml: R`<p>第三章至此全部结束。把第三章前半（一二阶动态指标、主导极点降阶）与后半（稳定性与劳斯判据、稳态误差与复合控制）串成一张考场综合大题的标准解题流程：</p>
          <ol>
            <li><strong>先看结构与抗扰</strong>：遇到带前馈支路的综合设计题，先列节点方程令 $C/N = 0$（或 $E/R = 0$）求出前馈补偿环节，利用“前馈不改闭环特征方程”的特性，把外部扰动彻底剥离出去；</li>
            <li><strong>再保稳定性</strong>：写出闭环特征方程，三阶直接用 $a_1 a_2 > a_0 a_3$，四阶及以上列劳斯表（遇首列零用 $\varepsilon$ 法，遇全零行求导辅助多项式并查虚轴根），参数范围一律写开区间；</li>
            <li><strong>定动态参数</strong>：二阶标准系统由超调量定 $\zeta$、由 $t_p/t_s/t_r$ 定 $\omega_n$（或直接用极点实虚部 $\alpha, \omega_d$ 反求），高阶确认主导极点后保直流增益降阶；</li>
            <li><strong>算稳态误差</strong>：确认闭环稳定后，参考输入化尾一读型别 $\nu$ 与增益 $K$ 查表（注意 $\frac{1}{2}t^2$ 换算），外部扰动则列节点方程套终值定理，两路带号相加。</li>
          </ol>`,
          teacher: [
            {
              time: "第14讲 41:25–42:17",
              text: R`戴老师在第三章压轴板书题收尾时点透这套解耦思路：先用前馈支路把外部扰动完全抵消掉，剩下的闭环回路立刻化简成一个标准二阶系统，直接套动态指标公式就能解出反馈参数 $K_1$ 和 $K_f$。`,
              audio: "../核对资料/1951798_2485-2537.mp3"
            }
          ]
        }
      ]
    }
  );
})();
