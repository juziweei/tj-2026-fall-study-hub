(function () {
  const R = String.raw;
  window.CHEM_DATA.formulas = [
    // ===== 第二章 =====
    {
      chapter: "ch2",
      must: true,
      name: "类氢单电子轨道能级公式",
      math: R`$$E_n = -2.18\times 10^{-18}\frac{Z^2}{n^2}\,\mathrm{J} = -13.6\frac{Z^2}{n^2}\,\mathrm{eV}$$`,
      symbols: R`$Z$ 为核电荷数，$n=1,2,3\dots$ 为主量子数。`,
      condition: R`<strong>仅限单电子体系（$\mathrm{H、He^+、Li^{2+}}$ 等）！</strong>多电子原子严禁直接套用！`,
      trap: R`2023–24 判断 3 巨坑：基态氢原子中同层简并，$E_{4s} > E_{3d} = E_{3p}$，绝不是多电子的 $E_{3d}>E_{4s}>E_{3p}$！`,
      usage: R`判断氢原子/类氢离子轨道能级大小、跃迁吸收/发射光子能量。`
    },
    {
      chapter: "ch2",
      must: true,
      name: "四量子数取值铁律与轨道/电子容量",
      math: R`$$n\ge 1,\quad 0\le l\le n-1,\quad -l\le m_l\le +l,\quad m_s=\pm\tfrac{1}{2}$$`,
      symbols: R`定 $n$ 轨道数 $n^2$、电子数 $2n^2$；定 $(n,l)$ 轨道数 $2l+1$；定 $(n,l,m_l)$ 为 1 个原子轨道；定 4 个为 1 个电子状态。`,
      condition: R`适用于一切原子轨道的量子数合法性检查。`,
      trap: R`口诀“一正、二小、三夹、四半”：$m_s$ 绝不能为 $0, \pm 1$；$l$ 绝不能等于 $n$！`,
      usage: R`几乎必考的选择题/判断题：判断哪组量子数合理、最多容纳几个电子。`
    },
    {
      chapter: "ch2",
      must: true,
      name: "Slater 屏蔽常数与有效核电荷（本课简化版）",
      math: R`$$Z^* = Z - \sigma,\qquad \sigma = 0.35\,N_{\text{同层其他}} + 0.85\,N_{n-1} + 1.00\,N_{\le n-2}$$`,
      symbols: R`$Z$ 核电荷数，$\sigma$ 屏蔽常数（1s 同组另一电子取 $0.30$）。`,
      condition: R`本课简化系数适用于 <strong>$ns、np$ 电子</strong>（$nd、nf$ 钻穿弱，不可机械照搬）。`,
      trap: R`<strong>先扣掉被考察电子自己 1 个！</strong>并且别漏数同层的 $ns$ 电子！`,
      usage: R`计算并比较 C/N/O/Cl 等元素的有效核电荷（2023–24 选择 10）。`
    },
    {
      chapter: "ch2",
      must: true,
      name: "配合物自旋磁矩公式",
      math: R`$$\mu \approx \sqrt{u(u+2)}\,\mu_B\quad (\text{单位 }\mu_B\text{ 或 B.M.})$$`,
      symbols: R`$u$ 为配合物中心离子成键后的<strong>未成对电子数</strong>。`,
      condition: R`背死 6 组黄金数：$u=0\to 0$；$1\to 1.73$；$2\to 2.83$；$3\to 3.87$；$4\to 4.90$；$5\to 5.92$。`,
      trap: R`<strong>绝不能按 2.2 p.111 机械向下取整！</strong>如实测 $5.78\,\mathrm{B.M.}$ 对应 $d^5$ 必取 $u=5$（不能取 4）；零磁矩也不一定是内轨（$d^{10}$ 外轨也抗磁）！`,
      usage: R`配合物填表大题核心起点（磁矩 $\to u \to$ 内外轨 $\to$ 杂化 $\to$ 构型）。`
    },
    {
      chapter: "ch2",
      must: false,
      name: "晶格能（Born–Landé）与配位数之比",
      math: R`$$U \propto \frac{M |z_+ z_-|}{r_+ + r_-}\left(1 - \frac{1}{n}\right),\qquad \frac{z_+}{z_-} = \frac{q_+}{|q_-|}$$`,
      symbols: R`$U$ 为晶格能（本课正值），$M$ 马德隆常数（晶型），$z_+, z_-$ 配位数，$q_+, q_-$ 离子电荷。`,
      condition: R`主要用于 8 电子型强离子晶体比较；遇 18 / 18+2 或高价小阳离子须切入<strong>离子极化</strong>！`,
      trap: R`“晶格能仅与电荷和半径有关”判错！还取决于晶体构型 $M$、排斥指数 $n$ 与极化。`,
      usage: R`判断 NaF–NaI、MgO–BaO、KF–CaF2 熔点与晶格能大小。`
    },
    // ===== 第三章 =====
    {
      chapter: "ch3",
      must: true,
      name: "必背气体常数 R 与理想气体/道尔顿分压",
      math: R`$$pV = nRT,\quad p_i V_{\text{总}} = n_i RT,\quad p_i = x_i p_{\text{总}},\quad R = 8.314\,\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$`,
      symbols: R`$R = 8.314\,\mathrm{kPa\cdot L\cdot mol^{-1}\cdot K^{-1}} = 0.008314\,\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}$。`,
      condition: R`理想气体模型（高温低压近似）。<strong>考试绝不提供 $R$ 的数值和单位！</strong>`,
      trap: R`<strong>$p_i V_i = n_i RT$ 是错的！</strong>分压配总体积，分体积配总压；$1\,\mathrm{Pa\cdot m^3} = 1\,\mathrm{kPa\cdot L} = 1\,\mathrm{J}$。`,
      usage: R`全章所有热力学、平衡、动力学计算地基。`
    },
    {
      chapter: "ch3",
      must: true,
      name: "热力学第一定律与体积功",
      math: R`$$\Delta U = Q + W,\qquad W_{\text{恒外压}} = -p_{\text{外}}(V_2 - V_1),\qquad W_{\text{等温可逆}} = -nRT\ln\frac{V_2}{V_1}$$`,
      symbols: R`站在<strong>体系立场</strong>：吸热 $Q>0$，放热 $Q<0$；被压缩 $W>0$，对外膨胀 $W<0$。`,
      condition: R`第一定律适用于一切封闭体系；$W_{\text{等温可逆}}$ 需同时满足定量理想气体、等温、可逆；恒外压公式不要求等温。`,
      trap: R`恒外压必须代<strong>外压 $p_{\text{外}}$</strong> 不是初压；切忌拿 $\mathrm{Pa}\times\mathrm{L}$！放热不等于 $\Delta U < 0$；非理想气体或相变等温时 $\Delta U \ne 0$！`,
      usage: R`求 $W, Q, \Delta U$ 及体积功比较。`
    },
    {
      chapter: "ch3",
      must: true,
      name: "恒压热 Qp、恒容热 QV 与 ΔH/ΔU 换算",
      math: R`$$Q_p = \Delta H,\qquad Q_V = \Delta U,\qquad \Delta H = \Delta U + \Delta n_g RT,\qquad Q_p - Q_V = \Delta n_g RT$$`,
      symbols: R`$\Delta n_g = \sum n_{\text{产,气}} - \sum n_{\text{反,气}}$（<strong>只数气体！</strong>）。`,
      condition: R`$Q_p=\Delta H$ 要求封闭、恒压、<strong>无非体积功</strong>；$Q_V=\Delta U$ 要求封闭、恒容、无非体积功；换算式要求始末同温、理想气体。`,
      trap: R`<strong>$\Delta n_g$ 绝不数固体、液体和溶液！</strong>且 $RT$ 是 $\mathrm{J}$，加到 $\mathrm{kJ}$ 上前必须除以 1000！放热多少比绝对值！`,
      usage: R`CaCO3 分解、液水汽化、PbS 氧化等四量齐求经典题。`
    },
    {
      chapter: "ch3",
      must: true,
      name: "由标准摩尔生成焓/熵求反应焓与反应熵",
      math: R`$$\Delta_r H_m^\ominus = \sum_B \nu_B \Delta_f H_{m,B}^\ominus,\qquad \Delta_r S_m^\ominus = \sum_B \nu_B S_{m,B}^\ominus$$`,
      symbols: R`$\nu_B$ 反应物取负、生成物取正（或统一用“产物总和 − 反应物总和”，切勿混用！）。`,
      condition: R`参考态单质 $\Delta_f H_m^\ominus = 0, \Delta_f G_m^\ominus = 0$（正交硫、白磷、$\mathrm{I_2(s)、Br_2(l)}$、石墨），但 <strong>$S_m^\ominus(298\,\mathrm{K}) > 0$ 绝不为 0！</strong>`,
      trap: R`$\Delta_r H_m^\ominus$ 单位多为 $\mathrm{kJ/mol}$，$\Delta_r S_m^\ominus$ 单位多为 $\mathrm{J/(mol\cdot K)}$，联立前差 1000 倍！`,
      usage: R`所有热力学大题第 1 步。`
    },
    {
      chapter: "ch3",
      must: true,
      name: "吉布斯自由能变温近似与转向温度 T*",
      math: R`$$\Delta_r G_m^\ominus(T) \approx \Delta_r H_m^\ominus - T\Delta_r S_m^\ominus,\qquad T_* = \frac{\Delta_r H_m^\ominus}{\Delta_r S_m^\ominus}$$`,
      symbols: R`$T_*$ 为标准态反应方向翻转温度（单位 $\mathrm{K}$）。`,
      condition: R`判据要求<strong>封闭、恒温、恒压、无非体积功</strong>（孤立体系不可用！）；同温区内 $\Delta H, \Delta S$ 近似不变。`,
      trap: R`<strong>① 变温题绝不能拿 298 K 的 $\Delta_f G_m^\ominus$ 直接求和！② $\Delta S$ 必须除以 1000 变 $\mathrm{kJ}$！③ 算完 $T_*$ 必须写清 $T > T_*$ 还是 $T < T_*$，写反扣分！</strong>`,
      usage: R`老师明说“特别容易出题”的第三章高频计算大题！`
    },
    {
      chapter: "ch3",
      must: true,
      name: "范特霍夫等温式（非标态方向判据）",
      math: R`$$\Delta_r G_m(T) = \Delta_r G_m^\ominus(T) + RT\ln J = RT\ln\frac{J}{K^\ominus}$$`,
      symbols: R`反应商 $J = \prod(p_i/p^\ominus)^{\nu_i}\prod(c_j/c^\ominus)^{\nu_j}$，其中 $p^\ominus = 100\,\mathrm{kPa} = 10^5\,\mathrm{Pa}$，$c^\ominus = 1\,\mathrm{mol\cdot L^{-1}}$。`,
      condition: R`封闭、恒温恒压无非体积功；纯固/纯液/大量溶剂活度为 1 不写入 $J$。`,
      trap: R`<strong>老师点名每年必犯错：</strong>30 Pa 对 100 kPa 是 $30/10^5 = 3\times 10^{-4}$；$0.03\% = 0.0003$；给摩尔分数必先乘总压算 $p_i = x_i p_{\text{总}}$！$R$ 用 $0.008314\,\mathrm{kJ/(mol\cdot K)}$！`,
      usage: R`变温 + 非标准组成判断方向（MgCO3 / CaCO3 / 混合气真题大题）。`
    },
    {
      chapter: "ch3",
      must: true,
      name: "标准平衡常数 K° 与 ΔrGm° 互算及多重平衡",
      math: R`$$\Delta_r G_m^\ominus(T) = -RT\ln K^\ominus(T),\qquad \text{方程 }n(1)-m(2)\implies K_3^\ominus = \frac{(K_1^\ominus)^n}{(K_2^\ominus)^m}$$`,
      symbols: R`$K^\ominus$ 无量纲，只认温度与方程式写法。`,
      condition: R`平衡态时实际 $\Delta_r G_m = 0$，但 $\Delta_r G_m^\ominus$ 一般不为 0！`,
      trap: R`算完 $\ln K^\ominus$ <strong>必须取指数 $e^x$！</strong>同温下加料、加压、充惰气、加催化剂均<strong>不改变 $K^\ominus$</strong>！`,
      usage: R`老师盖章“每年必不可少、期中不考期末也考”的核心计算。`
    },
    {
      chapter: "ch3",
      must: true,
      name: "范特霍夫等压式（两温度换算 K°）",
      math: R`$$\ln\frac{K_2^\ominus}{K_1^\ominus} = \frac{\Delta_r H_m^\ominus}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$`,
      symbols: R`$\Delta_r H_m^\ominus$ 必须换为 $\mathrm{J\cdot mol^{-1}}$ 配 $R=8.314$；温度用 $\mathrm{K}$。`,
      condition: R`温区内 $\Delta_r H_m^\ominus$ 近似为常数。`,
      trap: R`① 吸热升温 $K^\ominus$ 增，放热升温 $K^\ominus$ 减；② 给 $\Delta_r G_m^\ominus = a + bT$ 看的是截距 $a = \Delta H^\ominus$ 的正负；③ 别忘最后取 $e^x$ 乘回 $K_1^\ominus$！`,
      usage: R`两温度平衡分压反推 $\Delta H^\ominus, \Delta S^\ominus, \Delta G^\ominus, K^\ominus$ 全链条大题。`
    },
    {
      chapter: "ch3",
      must: true,
      name: "速率方程、级数与速率常数 k 单位互推",
      math: R`$$v = k c_A^m c_B^n,\qquad N = m + n,\qquad [k] = [c]^{1-N}[t]^{-1}$$`,
      symbols: R`$m, n$ 为分级数（可为分数、0、负），$N$ 为总级数。`,
      condition: R`<strong>只有基元反应</strong>才可直接按计量系数写指数！复杂反应必须由实验或机理推导。`,
      trap: R`① 往年高频失分：算出 $m, n$ 后<strong>漏加总级数 $N$</strong>！② 指数碰巧等于总系数<strong>绝不能证明是基元反应</strong>！③ 看清时间单位是 $\mathrm{s}$ 还是 $\mathrm{min}$！`,
      usage: R`控制变量实验表大题、给 $k$ 单位反推总级数。`
    },
    {
      chapter: "ch3",
      must: true,
      name: "阿伦尼乌斯方程与正逆活化能关系",
      math: R`$$k = A e^{-E_a/(RT)},\qquad \ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right),\qquad \Delta_r H_m \approx E_{a,\text{正}} - E_{a,\text{逆}}$$`,
      symbols: R`$E_a$ 活化能（代入公式必须换 $\mathrm{J\cdot mol^{-1}}$），$T$ 用 $\mathrm{K}$。`,
      condition: R`常规单能垒正活化能反应（反例：NO 氧化、酶高温失活随升温减慢！）。`,
      trap: R`① $\ln k$–$1/T$ 图横轴越靠右温度越低；② 同初温升温，$E_a$ 越大相对倍率越大；③ 算 $k_3$ 取 $e^x$ 后别忘乘回 $k_1$！`,
      usage: R`老师亲点“往年考过原题”的两温度求 $E_a$ 再求第三温度 $k$ 计算大题。`
    },
    {
      chapter: "ch3",
      must: false,
      name: "防偷袭补丁：一级/二级半衰期公式",
      math: R`$$\text{一级：}t_{1/2} = \frac{\ln 2}{k_c} \approx \frac{0.693}{k_c}\quad (\text{与 }c_0\text{ 无关})\qquad\text{二级：}t_{1/2} = \frac{1}{k_c c_0}$$`,
      symbols: R`$k_c$ 为以反应物消耗速率 $-dc/dt = k_c c^N$ 计的速率常数。`,
      condition: R`现行 PPT 未展开，但 21–26 多套往年真题出现。`,
      trap: R`见到“半衰期与初浓度无关”秒判一级！二级反应速率降为一半时 $t = (\sqrt{2}-1)t_{1/2}$！`,
      usage: R`半衰期与阿伦尼乌斯结合的旧卷计算题。`
    },
    // ===== 第四章 =====
    {
      chapter: "ch4",
      must: true,
      name: "原电池电动势与自发性判据",
      math: R`$$E_{\text{电池}} = E_+ - E_-,\qquad E^\ominus_{\text{电池}} = E^\ominus_+ - E^\ominus_-$$`,
      symbols: R`$E_+$ 为正极（还原）电势，$E_-$ 为负极（氧化）电势。`,
      condition: R`原电池电动势恒为正值；按给定反应式写法算得 $E_{\text{电池}}>0$ 正向自发，$=0$ 平衡，$<0$ 逆向自发。`,
      trap: R`① 正极电势不一定 $>0$、负极不一定 $<0$，只比代数值大小！② $E^\ominus$ 是<strong>强度性质</strong>，方程乘 2 或倒写，$E^\ominus$ 绝不变！`,
      usage: R`判正负极、判反应方向、求电动势。`
    },
    {
      chapter: "ch4",
      must: true,
      name: "单电极能斯特方程（298.15 K）",
      math: R`$$E = E^\ominus + \frac{RT}{nF}\ln\frac{[\text{氧化态}]^x}{[\text{还原态}]^y} \xRightarrow{298.15\,\mathrm{K}} E^\ominus \mathbf{+} \frac{0.059\,\mathrm{V}}{n}\lg\frac{[\text{氧化态}]^x}{[\text{还原态}]^y}$$`,
      symbols: R`$F = 96485\,\mathrm{C\cdot mol^{-1}}$（必背！），$n$ 为该<strong>半反应</strong>转移电子数。`,
      condition: R`针对<strong>单个电极（半反应）</strong>；$0.059\,\mathrm{V}$ 仅限 $298.15\,\mathrm{K}$。`,
      trap: R`① 中间是<strong>加号 <code>+</code></strong>，分子氧化态、分母还原态；② <strong>必须包含参与半反应的 $\mathrm{H^+/OH^-}$</strong>（如 $[\mathrm{H^+}]^8$）；③ 气体写 $p/p^\ominus$，纯固/纯液写 1 占位！`,
      usage: R`所有非标准态电势、pH 影响、两极反转及金属分离计算。`
    },
    {
      chapter: "ch4",
      must: true,
      name: "整电池能斯特方程（298.15 K）",
      math: R`$$E_{\text{电池}} = E^\ominus_{\text{电池}} \mathbf{-} \frac{0.059\,\mathrm{V}}{n}\lg J$$`,
      symbols: R`$n$ 为<strong>总电池反应</strong>配平后的转移电子数，$J$ 为生成物/反应物反应商。`,
      condition: R`与分别算两单电极再 $E_+-E_-$ 数学等价；$0.059\,\mathrm{V}$ 仅限 $298.15\,\mathrm{K}$。`,
      trap: R`中间是<strong>减号 <code>-</code></strong>，别和单电极的加号混了！推荐先算两个单电极再相减，顺便防两极反转！`,
      usage: R`直接求非标电动势、分析浓度改变对电动势的影响。`
    },
    {
      chapter: "ch4",
      must: true,
      name: "热力学—电化学黄金三角（ΔG、E、K°）",
      math: R`$$\Delta_r G_m = -nFE_{\text{电池}},\qquad \Delta_r G_m^\ominus = -nFE_{\text{电池}}^\ominus = -RT\ln K^\ominus,\qquad \lg K^\ominus = \frac{nE_{\text{电池}}^\ominus}{0.059\,\mathrm{V}}$$`,
      symbols: R`$n$ 为<strong>总反应</strong>转移电子数；$F = 96485\,\mathrm{C\cdot mol^{-1}}$；$1\,\mathrm{J} = 1\,\mathrm{C\cdot V}$。`,
      condition: R`求 $K^\ominus$ <strong>必须用标准态电动势 $E^\ominus_{\text{电池}}$</strong>；$0.059$ 仅限 $298.15\,\mathrm{K}$。`,
      trap: R`① $-nFE$ 算出的是 <strong>$\mathrm{J/mol}$</strong>，化 $\mathrm{kJ/mol}$ 必除以 1000！② 区分 <strong>$\ln K^\ominus$</strong>（配 $-RT$）与 <strong>$\lg K^\ominus$</strong>（配 $0.059$）！③ 别把非标 $E$ 代进 $K^\ominus$ 公式！`,
      usage: R`期末电化学综合计算大题核心连环套路！`
    },
    {
      chapter: "ch4",
      must: true,
      name: "理论分解电压、实际分解电压与电极极化",
      math: R`$$E_{\text{分解},t} = (E_{\text{析出},t})_{\text{阳}} - (E_{\text{析出},t})_{\text{阴}},\qquad E_{\text{分解},r} = E_{\text{分解},t} + (\eta_{\text{阳}} + \eta_{\text{阴}})$$`,
      symbols: R`$(E_{\text{析出},r})_{\text{阳}} = (E_{\text{析出},t})_{\text{阳}} + \eta_{\text{阳}}$；$(E_{\text{析出},r})_{\text{阴}} = (E_{\text{析出},t})_{\text{阴}} - \eta_{\text{阴}}$。`,
      condition: R`电解池有限电流通过发生极化时。`,
      trap: R`<strong>极化方向铁律：“阳抬高（更正）、阴压低（更负）”</strong>，故实际分解电压必然大于理论分解电压！电解中性盐水溶液时，氢的理论电势是 $-0.414\,\mathrm{V}$ 不是 $0\,\mathrm{V}$！`,
      usage: R`电解水电压计算、判断极化方向、食盐水析氯与镀锌原理。`
    },
    {
      chapter: "ch4",
      must: true,
      name: "金属离子电解分离默认判据（考试不给！）",
      math: R`$$c(\text{前一种残留离子}) < 10^{-5}\,\mathrm{mol\cdot L^{-1}}\implies\text{分离比较完全}$$`,
      symbols: R`把后一种金属开始析出时的电极电势代入前一种金属的单电极能斯特方程，反解前一种金属的残留浓度。`,
      condition: R`4.4 新课件 p.36 红标 IMPORTANT + 12-09 01:40:00 伏老师原话：<strong>考试时不会给这个判据（同 $R=8.314$），必须自己背！</strong>`,
      trap: R`① 别漏掉 0.059 和分母电子数 $n$，算完 $\lg c$ 别忘求 $10^{\lg c}$；② <strong>12-09 01:40:22 踩分提醒：算完必须写出“$< 10^{-5}$，分离完全”这句话才能拿到最后 1 分！</strong>`,
      usage: R`电解分离多种金属离子（如 $\mathrm{Ag^+、Cu^{2+}、Cd^{2+}}$）计算题。`
    }
  ];
})();
