window.VEH_DATA.quizzes = [
  /* ===================== 第一章 9 道完整作业母题 ===================== */
  {
    id: "q1-1",
    chapter: "ch1",
    type: "画图与简答",
    highFreq: true,
    source: "第1章作业 第1题",
    pptDeck: "ch1",
    pptPage: 9,
    stem: String.raw`分别写出（并说明坐标系原点与轴向）作用在轮胎上的六分力以及作用在整车上的气动六分力。`,
    answer: String.raw`两组六分力均包含沿三轴的 3 个力与绕三轴的 3 个力矩；务必注意两套坐标系的 $x$ 轴正方向相反！`,
    explanation: String.raw`
      <table class="nice-table">
        <thead><tr><th>对象</th><th>坐标原点与正方向</th><th>三个力</th><th>三个力矩</th></tr></thead>
        <tbody>
          <tr><td><strong>轮胎六分力</strong>（p.8–10）</td><td>轮胎接地印迹中心；$x$ 沿车轮前进方向，$z$ 向上，$y$ 按右手系确定</td><td>纵向力 $F_x$、侧向力 $F_y$、法向力 $F_z$</td><td>翻转力矩 $T_x$、滚动阻力矩 $T_y$、回正力矩 $T_z$</td></tr>
          <tr><td><strong>气动六分力</strong>（p.55–56）</td><td>轮距与轴距中线交点在地面上的投影；<strong>$x$ 指向车后</strong>，$z$ 向上，$y$ 按右手系确定</td><td>空气阻力 $F_{xw}$、气动侧向力 $F_{yw}$、气动升力 $F_{zw}$</td><td>气动侧倾力矩 $M_{xw}$、俯仰力矩 $M_{yw}$、横摆力矩 $M_{zw}$</td></tr>
        </tbody>
      </table>
      <p><strong>得分关键</strong>：移动坐标原点会改变力矩数值，所以作答必须同时交代原点位置、坐标轴方向（特别是两图 $x$ 轴相反）以及全部 3 个力和 3 个力矩。</p>
    `
  },
  {
    id: "q1-2",
    chapter: "ch1",
    type: "作图与机理简答",
    highFreq: true,
    source: "第1章作业 第2题",
    pptDeck: "ch1",
    pptPage: 16,
    stem: String.raw`作图说明充气轮胎在硬路面上滚动时滚动阻力的形成机理，并写出滚动阻力矩、滚动阻力与滚动阻力系数的关系式。`,
    answer: String.raw`$T_f = F_z a \simeq W a$，$F_f = T_f/r = W f$，$f = a/r$；本质成因是橡胶黏弹性<strong>迟滞损失</strong>导致接地法向压力分布前大后小、合力前移距离 $a$。`,
    explanation: String.raw`
      <ol>
        <li><strong>静止对比</strong>：车轮静止时，接地法向压力关于轮心垂线 $n\text{–}n'$ 对称，合力 $F_z$ 与轮心载荷 $W$ 共线抵消，无阻力偶。</li>
        <li><strong>滚动迟滞</strong>：轮胎滚动时，前半接地印迹橡胶受压变形（加载曲线），后半接地印迹卸载恢复（卸载曲线）。由于橡胶存在内摩擦与弹性迟滞，加载曲线高于卸载曲线，回线包围面积 $\Delta E$ 为耗散能量。</li>
        <li><strong>力偶形成</strong>：前半印迹压力高于后半印迹，使法向合力 $F_z$ 相对轮心向前偏移距离 $a$，与向下轴荷 $W$ 构成阻碍车轮滚动的<strong>滚动阻力偶</strong>：$T_f = F_z a \simeq W a$。</li>
        <li><strong>等效表示</strong>：将力偶折算到轮缘半径 $r$ 处得到等效滚动阻力 $F_f = T_f/r = W f$，滚动阻力系数 $f = a/r$。注意在受力图中“合力前移 $a$”与“纯力偶 $T_f$”只能选一种画法，不可重复计入。</li>
      </ol>
    `
  },
  {
    id: "q1-3",
    chapter: "ch1",
    type: "受力图补画",
    highFreq: true,
    source: "第1章作业 第3题",
    pptDeck: "ch1",
    pptPage: 17,
    stem: String.raw`已知某题给出左侧从动轮（标注顺时针 $T_f$）与右侧驱动轮（标注逆时针 $T_f$）及向下轴荷 $W$，请判断两轮各自的前进方向并补画完整纵向受力图（见 1.2 节补充受力图）。`,
    answer: String.raw`左侧从动轮<strong>向左</strong>滚动前进，地面纵向力 $F_{X1}=F_f$ 向右（逆行驶方向）；右侧驱动轮<strong>向右</strong>滚动前进，正常牵引时地面纵向力 $F_{X2}=F_t-F_f$ 向右（顺行驶方向）。`,
    explanation: String.raw`
      <p><strong>破题铁律</strong>：滚动阻力矩 $T_f$ 永远与车轮实际滚动方向<strong>相反</strong>！原题两只轮子给的 $T_f$ 方向正好相反，绝不能画成同向行驶：</p>
      <ul>
        <li><strong>左侧从动轮</strong>：$T_f$ 顺时针 $\Rightarrow$ 车轮<strong>逆时针滚动、速度 $v$ 向左</strong>。无驱动转矩，匀速时车轴在轮心向左拉（$F_{p1}$ 向左），地面在接地点给<strong>向右</strong>的纵向反力 $F_{X1}=T_f/r=F_f$ 以搓动车轮克服 $T_f$。</li>
        <li><strong>右侧驱动轮</strong>：$T_f$ 逆时针 $\Rightarrow$ 车轮<strong>顺时针滚动、速度 $v$ 向右</strong>，驱动转矩 $T_t$ 顺时针。正常牵引匀速时，地面给轮胎<strong>向右</strong>的推力 $F_{X2}=(T_t-T_f)/r=F_t-F_f$，轮心处车轴对车轮的反作用力 $F_{p2}$ 向左。</li>
      </ul>
      <p>同时补画向上的地面法向反力 $F_z$；因图中已画纯力偶 $T_f$，$F_z$ 应正对轮心垂线不再重复前移。</p>
    `
  },
  {
    id: "q1-4",
    chapter: "ch1",
    type: "概念辨析与比较",
    highFreq: true,
    source: "第1章作业 第4题",
    pptDeck: "ch1",
    pptPage: 26,
    stem: String.raw`辨析附着力、附着系数与附着率的区别与联系，并比较前驱（FF）、后驱（FR）与四驱（4WD）在附着利用方面的特点。`,
    answer: String.raw`$F_\varphi=\varphi F_z$ 为能力上限，$\varphi$ 为胎—路属性，$C_\varphi=|F_x|/F_z$ 为工况需求，不滑转条件 $C_\varphi\le\varphi$；前驱/后驱优劣取决于静态轴荷与附着系数共同作用，固定分配四驱未必能 100% 利用附着。`,
    explanation: String.raw`
      <ul>
        <li><strong>三概念辨析</strong>：附着力 $F_\varphi=\varphi F_z$ 是地面能提供的最大切向反力；附着系数 $\varphi$ 反映轮胎与路面的附着能力；附着率 $C_\varphi=|F_x|/F_z$ 表示当前行驶工况对附着系数的最低需求。可行条件为 $C_\varphi\le\varphi$（注意与第 2 章“附着利用率 $\lambda_\varphi$”区分）。</li>
        <li><strong>驱动形式对比</strong>：加速/上坡时载荷向后转移，前驱（FF）前轴减载、后驱（FR）后轴增载。但前置前驱通常静态前轴荷较大（如 60%+），在低附着路面（冰雪路）其附着利用率往往反而高于前置后驱；仅在高附着急加速或大坡度下，后驱增载优势更突出。</li>
        <li><strong>四驱特点</strong>：理想可变分配四驱可使前后轴同时达极限（利用率 100%）；但固定转矩分配四驱（如 50:50）因与动态轴荷不匹配，常出现附着率较大的一轴先滑转而限制整车能力。</li>
      </ul>
    `
  },
  {
    id: "q1-5",
    chapter: "ch1",
    type: "画图与原理解释",
    highFreq: true,
    source: "第1章作业 第5题",
    pptDeck: "ch1",
    pptPage: 29,
    stem: String.raw`写出驱动滑转率与制动滑移率的定义式，画出纵、横向附着系数随制动滑移率变化的典型曲线，并据此说明装设 ABS 的必要性。`,
    answer: String.raw`$S_a=\frac{\omega r_s-v_x}{\omega r_s}\times 100\%$，$S_b=\frac{v_x-\omega r_s}{v_x}\times 100\%$；ABS 将滑移率控制在峰值附着区（典型约 15%–30%），兼顾高纵向制动力与足够侧向稳定/转向能力。`,
    explanation: String.raw`
      <ol>
        <li><strong>定义式</strong>：取静力半径 $r_s$，驱动滑转率 $S_a=\dfrac{\omega r_s - v_x}{\omega r_s}\times 100\%$，制动滑移率 $S_b=\dfrac{v_x - \omega r_s}{v_x}\times 100\%$（纯滚为 0%，空转/抱死为 100%）。</li>
        <li><strong>曲线特征（见 p.29）</strong>：随 $S_b$ 从 0 增至 100%，纵向附着系数 $\varphi_x$ 先近似线性上升，在约 15%–30% 达到峰值附着系数 $\varphi_m$，随后下降至抱死时的滑动附着系数 $\varphi_s$；横向附着系数 $\varphi_y$ 则随 $S_b$ 增大单调剧降，抱死时趋近于零。</li>
        <li><strong>ABS 的必要性</strong>：若车轮抱死（$S_b=100\%$），不仅纵向附着降到较低的 $\varphi_s$ 导致制动距离拉长，而且 $\varphi_y\approx 0$ 使前轮丧失转向能力、后轮易发生危险甩尾。ABS 高频调节制动压力，将滑移率维持在峰值附着区附近，既缩短制动距离又保留方向控制与稳定性（注：具体峰值区间随轮胎和路面变化）。</li>
      </ol>
    `
  },
  {
    id: "q1-6",
    chapter: "ch1",
    type: "机理判断与作图",
    highFreq: true,
    source: "第1章作业 第6题",
    pptDeck: "ch1",
    pptPage: 36,
    stem: String.raw`汽车的非转向轮（如普通后轮）在转弯行驶时有没有回正力矩？请作图说明回正力矩的产生机理及其随侧偏角的变化规律。`,
    answer: String.raw`<strong>有！</strong>非转向轮转弯时同样承受侧向力并产生侧偏角，接地区侧向压力前小后大、合力后移形成轮胎拖距 $e$，从而必然产生绕 $z$ 轴的回正力矩 $T_Z \approx F_Y\cdot e$。`,
    explanation: String.raw`
      <ul>
        <li><strong>破除误区</strong>：“非转向轮”仅指不接受方向盘主动转角输入，只要车辆转弯它就必须提供侧向力、产生侧向弹性变形与侧偏角 $\alpha$，因此同样存在回正力矩（作用于轮胎与悬架系统）。</li>
        <li><strong>形成机理（见 p.35–36）</strong>：接地印迹前端胎面刚接地变形小、向后端滚动时侧向变形逐渐累积增大，使侧向反力分布重心落在接地中心 $O$ 之后距离 $e$（轮胎拖距）处，形成力图减小侧偏的回正力矩 $|T_Z|\approx |F_Y|e$。</li>
        <li><strong>随 $\alpha$ 变化规律</strong>：小侧偏角时 $T_Z$ 随 $\alpha$ 增大，约 $\alpha=4^\circ\sim 6^\circ$ 达峰值；大侧偏角时印迹后部滑移区扩大导致拖距 $e$ 迅速缩小，$T_Z$ 反而下降，至 $9^\circ\sim 16^\circ$ 归零甚至变负。</li>
      </ul>
    `
  },
  {
    id: "q1-7",
    chapter: "ch1",
    type: "受力分析大题",
    highFreq: true,
    source: "第1章作业 第7题",
    pptDeck: "ch1",
    pptPage: 42,
    stem: String.raw`汽车在同速转弯过程中，分别在①踩油门加速、②踩刹车制动、③突然松油门三种情况下，轮胎回正力矩如何变化？请结合接地印迹受力图分析说明。`,
    answer: String.raw`按 $T_Z = T_\alpha + T_{FX} = F_Y\cdot e + F_X\cdot y$：转弯加速使回正力矩<strong>增大</strong>；转弯制动使回正力矩<strong>减小</strong>；转弯突然松油门使附加回正力矩骤减甚至转负，造成回正力矩<strong>突降</strong>、方向盘突然发轻！`,
    explanation: String.raw`
      <p><strong>作图与推导（见 p.42）</strong>：轮胎侧偏时，胎面接地印迹相对车轮中心平面向侧向力方向发生横向偏移距 $y$，纵向力 $F_X$ 作用在此偏移位置上，便产生附加回正力矩 $T_{FX} = F_X \cdot y$，总回正力矩为 $T_Z = F_Y \cdot e + F_X \cdot y$：</p>
      <ul>
        <li><strong>转弯加速（驱动力向前）</strong>：驱动纵向力 $F_X$ 产生的附加力矩与原侧偏回正力矩 $T_\alpha$ <strong>同向叠加</strong>，$T_Z$ 增大；</li>
        <li><strong>转弯制动（制动力向后）</strong>：制动纵向力产生的附加力矩与 $T_\alpha$ <strong>反向抵消</strong>，$T_Z$ 减小；</li>
        <li><strong>转弯突然松油门</strong>：驱动力迅速归零，若带挡出现发动机制动还转为负向制动力，原本帮手维持平衡的附加回正力矩瞬间消失或反号，驾驶员手上的转向力瞬间失衡易致操作过量。</li>
      </ul>
      <p><em>严谨补充</em>：以上为单轮限定模型下的局部受力结论，实车还伴随前后轴载荷转移与复合滑移影响。</p>
    `
  },
  {
    id: "q1-8",
    chapter: "ch1",
    type: "推导与匹配分析",
    highFreq: true,
    source: "第1章作业 第8题",
    pptDeck: "ch1",
    pptPage: 48,
    stem: String.raw`试由轮胎侧偏与外倾的线性叠加关系，说明车轮外倾角与前束角是如何匹配的。`,
    answer: String.raw`由 $F_Y = k_\alpha\alpha + k_\gamma\gamma = 0$ 解得抵消外倾侧向力所需的等效侧偏角 $\alpha_0 = -(k_\gamma/k_\alpha)\gamma$，通过设置适当正前束使直线行驶时实现零侧向力纯滚动、减轻偏磨与滚阻。`,
    explanation: String.raw`
      <ol>
        <li><strong>外倾引起的问题</strong>：正外倾使车轮有向外滚开的趋势，迫使地面产生指向车外侧的外倾侧向力 $F_{Y\gamma} = k_\gamma\gamma$；左右两轮对称外倾产生的侧向力方向相反，导致轮胎拖磨和额外滚动阻力。</li>
        <li><strong>线性叠加抵消（见 p.48）</strong>：小角度线性区内总侧向力 $F_Y = k_\alpha\alpha + k_\gamma\gamma$。令直线行驶时总侧向力为零，得所需补偿侧偏角：
          $$\alpha_0 = -\frac{k_\gamma}{k_\alpha}\gamma$$
        </li>
        <li><strong>工程匹配</strong>：因 $|k_\gamma| \approx (0.05\sim 0.10)|k_\alpha|$，给正外倾车轮配合较小角度的正前束（车轮前端微向内收），即可使侧偏力与外倾侧向力精确抵消。实车定位还须统筹考虑悬架变形、磨损与行驶阻力，且左右轮需分别映射到整车坐标系。</li>
      </ol>
    `
  },
  {
    id: "q1-9",
    chapter: "ch1",
    type: "工程综合简答",
    highFreq: false,
    source: "第1章作业 第9题",
    pptDeck: "ch1",
    pptPage: 60,
    stem: String.raw`由空气阻力公式出发，系统说明降低汽车空气阻力的主要工程设计措施。`,
    answer: String.raw`由 $F_w = \frac{1}{2}C_D A \rho v_r^2$，车身设计核心在于减小风阻系数 $C_D$（重点攻克占压差阻力大头的形状/干扰/内循环/诱导阻力）与适当缩小迎风面积 $A$，同时兼顾升力、散热与横风稳定性。`,
    explanation: String.raw`
      <ul>
        <li><strong>降低形状阻力（压力阻力最大头，典型约 58%）</strong>：光顺车身表面轮廓，合理优化前风窗、发动机盖与后背/车尾倾角（如快背或鸭尾收口），延迟附面层分离、缩小尾部低压涡流区（尾部与车头同等重要！）。</li>
        <li><strong>降低干扰阻力（约 14%）与摩擦阻力（约 9%）</strong>：消除外露凸起（凹式/隐藏式门把手、内藏式雨刷、齐平侧窗玻璃、流线外后视镜、平整底盘护板及轮罩导流）。</li>
        <li><strong>降低内循环阻力（约 12%）</strong>：在满足动力总成散热前提下优化冷却进气口面积与流道（如主动闭合进气格栅）。</li>
        <li><strong>降低诱导阻力（约 7%）及控制升力</strong>：合理加装前阻流板、后扰流板与空气导流槽。</li>
        <li><strong>缩小迎风面积 $A$</strong>：在满足乘坐空间前提下适度压低车身高度与横向断面。</li>
      </ul>
    `
  },

  /* ===================== 第二章 5 道完整作业母题 ===================== */
  {
    id: "q2-1",
    chapter: "ch2",
    type: "概念与条件简答",
    highFreq: true,
    source: "第2章作业 第1题",
    pptDeck: "ch2",
    pptPage: 35,
    stem: String.raw`写出汽车动力性的三个评价指标及其测定条件，并写出汽车正常行驶必须同时满足的驱动—附着充要条件。`,
    answer: String.raw`三指标：最高车速 $u_{a\max}$、加速时间 $t$（原地起步/超车）、最大爬坡度 $i_{\max}=\tan\alpha_{\max}$；充要条件：阻力 $\le F_t$ 且驱动轮地面纵向力 $|F_{x,\text{drive}}| \le \varphi F_{z,\text{drive}}$（简化写成 $F_f+F_w+F_i \le F_t \le \varphi F_{z,\text{drive}}$）。`,
    explanation: String.raw`
      <ul>
        <li><strong>三大评价指标与条件</strong>：① <strong>最高车速 $u_{a\max}$</strong>：满载（轿车常半载）在水平良好路面、最高挡（或次高挡）全油门稳态最高车速，同时受发动机最高转速约束；② <strong>加速时间 $t$</strong>：水平好路，分原地起步加速（如 0–100 km/h 或 0–400 m，低挡起步逐次最佳换挡）和超车加速（高/次高挡全负荷加速）；③ <strong>最大爬坡度 $i_{\max}=\tan\alpha_{\max}$</strong>：满载在良好坡道上低挡等速能爬上的最陡坡度。</li>
        <li><strong>驱动—附着条件</strong>：由行驶方程 $F_t = F_f + F_w + F_i + \delta m a_x$ 得驱动条件 $F_t \ge F_f + F_w + F_i$（必要非充分）；由轮胎抓地极限得附着条件 $F_{xi} = F_t - F_{fi} \le \varphi F_{zi}$（即 $C_{\varphi i} \le \varphi$）。二者同时满足汽车才能正常加速或稳态行驶，且仍须校核转速上限与前轮接地。</li>
      </ul>
    `
  },
  {
    id: "q2-2",
    chapter: "ch2",
    type: "原理分析",
    highFreq: true,
    source: "第2章作业 第2题",
    pptDeck: "ch2",
    pptPage: 49,
    stem: String.raw`为什么内燃机汽车必须配备变速器？从理论上看，为什么说无级变速器（CVT）是理想的传动方案？实际应用有哪些限制？`,
    answer: String.raw`内燃机低速不能稳定工作、转速与转矩范围窄，需变速器低挡增矩起步爬坡、高挡扩速巡航；理想 CVT 可按 $i_g=0.377rn_p/(u_a i_0)$ 使发动机始终工作在最大功率点（动力最优）或最低油耗线（经济最优）。`,
    explanation: String.raw`
      <ol>
        <li><strong>内燃机为何需要变速器</strong>：活塞式内燃机无法从零转速启动带载，稳定转速区间有限且高功率只集中在较窄高转速带；而汽车行驶同时需要极大的低速起步/爬坡牵引力和宽广的高速巡航车速，因此必须通过多挡变速器在不同车速下匹配传动比 $i_g$。</li>
        <li><strong>理想 CVT 的意义（见 p.48–49）</strong>：在速比范围足够且效率与有级变速器一致的理想假设下，若追求最高动力性，CVT 连续调节 $i_g(u_a) = 0.377 r n_p/(i_0 u_a)$，使发动机在全车速段锁定最大功率转速 $n_p$，逼近“等功率发动机”双曲线包络 $F_t(u_a) = 3600 P_{e\max}\eta_T/u_a$；若追求经济性，则跟踪最低燃油消耗特性曲线。</li>
        <li><strong>实际局限</strong>：真实钢带/链条 CVT 存在传动效率偏低、速比范围有限、承受最大转矩受限及控制响应滞后，条件不具备时反而可能降低实车动力性。</li>
      </ol>
    `
  },
  {
    id: "q2-3",
    chapter: "ch2",
    type: "画图与综合分析",
    highFreq: true,
    source: "第2章作业 第3题",
    pptDeck: "ch2",
    pptPage: 51,
    stem: String.raw`写出液力变矩器无因次特性的三个核心参数，画出透过性与非透过性变矩器泵轮吸收特性的区别，说明为何乘用车常选透过性变矩器，并写出确定发动机—变矩器共同工作点与输出特性的步骤。`,
    answer: String.raw`$i=n_T/n_P$、$K=T_T/T_P$、$\eta=Ki$；透过度 $p=\lambda_{P0}/\lambda_{Pc}>1.2$ 为透过性（轿车常 $p\ge 2$），其泵轮吸收曲线为一族抛物线，能随负载调节发动机工作点、扩展转矩转速范围。`,
    explanation: String.raw`
      <ul>
        <li><strong>三个无因次量</strong>：速比 $i=n_T/n_P$（输出/输入）、变矩比 $K=T_T/T_P$、效率 $\eta = Ki$，另配泵轮转矩系数 $\lambda_P$（$T_P=\lambda_P\rho g D^5 n_P^2$）。注意失速 $i=0$ 时 $K$ 最大但 $\eta=0$；进入液力偶合工况 $K=1$ 后 $\eta=i<1$，与锁止离合器机械硬连不同。</li>
        <li><strong>透过性 vs 非透过性（见 p.52–53 及作业2补充图）</strong>：非透过性（$p=1\sim 1.2$）的 $\lambda_P$ 几乎不随 $i$ 变，泵轮曲线仅一条抛物线，负载变化不改变发动机工作点；透过性（$p>1.2$）的 $\lambda_P$ 随 $i$ 变化，泵轮曲线为一族抛物线，外界负载变化能“透”到发动机侧，扩展发动机可用转速与转矩范围，乘用车匹配更灵活（常取 $p\ge 2$）。</li>
        <li><strong>确定输出特性 4 步法（p.54）</strong>：① 选定速比 $i$ 查 $\lambda_P(i)$ 与 $K(i)$；② 在发动机外特性图上作该速比的泵轮吸收抛物线求交点得 $(n_P, T_P)$；③ 算涡轮输出 $n_T=in_P, T_T=KT_P$；④ 经后级传动比 $i'$ 与效率 $\eta_T'$ 换算整车 $u_a$ 与 $F_t$。</li>
      </ul>
    `
  },
  {
    id: "q2-4",
    chapter: "ch2",
    type: "综合计算大题",
    highFreq: true,
    source: "第2章作业 第4题",
    pptDeck: "ch2",
    pptPage: 20,
    stem: String.raw`某车发动机最大转矩 $201\,\mathrm{lbf\cdot ft}$（在 $4400\,\mathrm{r/min}$），一挡 $i_{g1}=4.28$（$\eta_{g1}=0.966$），五挡 $i_{g5}=1.00$（$\eta_{g5}=0.970$），主减速比 $i_0=2.92$（$\eta_0=0.99$），轮胎半径 $r=12.59\,\mathrm{in}$、滚动周长 $c=6.59\,\mathrm{ft}$；各部件惯量（$\mathrm{in\cdot lbf\cdot s^2}$）：发动机 $0.8$、一挡变速器 $1.3$、主减速器 $1.2$、单轮 $11.0$。求一挡折算到车轮轴的有效惯量，以及忽略旋转惯性时一挡与五挡的最大驱动力及对应车速。`,
    answer: String.raw`一挡轮端动能等效惯量 $I_{eq,w}=382.23\,\mathrm{in\cdot lbf\cdot s^2}=43.19\,\mathrm{kg\cdot m^2}$（含效率折算为 $367.81\,\mathrm{in\cdot lbf\cdot s^2}$）；一挡 $F_{t1\max}=10185.4\,\mathrm{N}$（$42.43\,\mathrm{km/h}$），五挡 $F_{t5\max}=2389.6\,\mathrm{N}$（$181.60\,\mathrm{km/h}$）。`,
    explanation: String.raw`
      <p><strong>（1）一挡有效惯量（明确约定：发动机在曲轴、变速器与主减在各自输入轴、$11.0$ 为单轮则四轮和 $44.0$）：</strong></p>
      <p>一挡总传动比 $i_t = 4.28\times 2.92 = 12.4976$。按真实转动动能等效到车轮轴：</p>
      <p>$$I_{eq,w} = (I_e + I_{g1})(i_{g1}i_0)^2 + I_0 i_0^2 + \sum I_w = 2.1\times 12.4976^2 + 1.2\times 2.92^2 + 44 = 382.231\,\mathrm{in\cdot lbf\cdot s^2} \approx 43.186\,\mathrm{kg\cdot m^2}$$</p>
      <p>若按行驶方程乘入传动效率折算，则 $I_{eff,w} = 2.1\times 12.4976^2\times 0.966\times 0.99 + 1.2\times 2.92^2\times 0.99 + 44 = 367.808\,\mathrm{in\cdot lbf\cdot s^2}$（若 $11.0$ 理解为四轮合计则两数各减 $33.0$）。</p>
      <p><strong>（2）一挡与五挡最大驱动力及对应车速（$n=4400\,\mathrm{r/min}$）：</strong></p>
      <p>$T_{\max} = 201\times 1.35582 = 272.519\,\mathrm{N\cdot m}$，$r = 12.59\times 0.0254 = 0.319786\,\mathrm{m}$，周长 $c = 6.59\times 0.3048 = 2.008632\,\mathrm{m}$。</p>
      <ul>
        <li><strong>一挡</strong>：$\eta_{T1}=0.966\times 0.99=0.95634$，$F_{t1\max}=\dfrac{272.519\times 12.4976\times 0.95634}{0.319786} = \mathbf{10185.37\,\mathrm{N}}$；$u_1 = \dfrac{4400\times 2.008632}{12.4976}\times\dfrac{60}{1000} = \mathbf{42.430\,\mathrm{km/h}}$。</li>
        <li><strong>五挡</strong>：$\eta_{T5}=0.970\times 0.99=0.96030$，$F_{t5\max}=\dfrac{272.519\times 2.92\times 0.96030}{0.319786} = \mathbf{2389.61\,\mathrm{N}}$；$u_5 = \dfrac{4400\times 2.008632}{2.92}\times\dfrac{60}{1000} = \mathbf{181.602\,\mathrm{km/h}}$。</li>
      </ul>
      <p><em>提醒</em>：这两个车速是“最大驱动力点对应车速”，不是各挡的最高车速！</p>
    `
  },
  {
    id: "q2-5",
    chapter: "ch2",
    type: "核心计算大题",
    highFreq: true,
    source: "第2章作业 第5题",
    pptDeck: "ch2",
    pptPage: 41,
    stem: String.raw`某车 $m=1600\,\mathrm{kg}$，$L=2.6\,\mathrm{m}$，$h_g=0.57\,\mathrm{m}$，$f=0.02$，$C_D=0.45$，$A=2.00\,\mathrm{m^2}$，$\delta=1$，$g=9.81\,\mathrm{m/s^2}$。FF 静态前轴荷占 61.5%，FR 占 55.7%。① 比较 $\varphi=0.2$ 与 $0.7$ 时 FF 与 FR 的附着利用率；② 求 FF 在该两路面上仅受附着限制的水平最高车速、最大爬坡度与水平最大加速度。`,
    answer: String.raw`① 两路面均 FF 利用率更高（$\varphi=0.2$：59.09% vs 46.08%；$\varphi=0.7$：53.50% vs 52.08%）；② FF 极速 206.2 / 394.9 km/h，最大坡度 11.00% / 36.52%，最大加速度 1.079 / 3.582 m/s²。`,
    explanation: String.raw`
      <p><strong>几何准备</strong>：$G = 1600\times 9.81 = 15696\,\mathrm{N}$；前轴静占比 $= b/L$，故 FF：$b_F=1.599\,\mathrm{m}, a_F=1.001\,\mathrm{m}$；FR：$b_R=1.4482\,\mathrm{m}, a_R=1.1518\,\mathrm{m}$。</p>
      <p><strong>（1）附着利用率比较（保留从动轴滚阻、忽略滚阻力偶）：</strong></p>
      <p>$$\lambda_F = \frac{b_F + f h_g}{L + (\varphi+f)h_g}, \qquad \lambda_R = \frac{a_R - f h_g}{L - (\varphi+f)h_g}$$</p>
      <ul>
        <li>$\varphi=0.2$：$\lambda_F = \mathbf{59.09\%}$，$\lambda_R = \mathbf{46.08\%}$（FF 明显高）；</li>
        <li>$\varphi=0.7$：$\lambda_F = \mathbf{53.50\%}$，$\lambda_R = \mathbf{52.08\%}$（虽 FR 上升、FF 下降，但因静态前轴荷大，FF 仍略高！）。</li>
      </ul>
      <p><strong>（2）FF 三工况分别重算动态轴荷（切忌共用一个附着力，且只扣后从动轴滚阻！）：</strong></p>
      <ul>
        <li><strong>水平匀速最高车速（$a_x=0$，用静态轴荷）</strong>：$\frac{C_DAu^2}{21.15} = \varphi F_{z1} - f F_{z2} = \frac{G}{L}(\varphi b_F - f a_F) \Rightarrow u_{\max} = \sqrt{\frac{21.15G(\varphi b_F - f a_F)}{LC_DA}}$，得 $\mathbf{206.23\,\mathrm{km/h}}$（$\varphi=0.2$）与 $\mathbf{394.91\,\mathrm{km/h}}$（$\varphi=0.7$）。</li>
        <li><strong>等速最大爬坡度（忽略风阻）</strong>：由 $\varphi F_{z1} = G\sin\alpha + f F_{z2}$ 同除以 $\cos\alpha$ 得 $i_{\max}=\tan\alpha_{\max}=\dfrac{\varphi b_F - f a_F}{L + (\varphi+f)h_g}$，得 <strong>11.00%</strong>（$6.28^\circ$）与 <strong>36.52%</strong>（$20.06^\circ$）。</li>
        <li><strong>水平最大加速度（忽略风阻）</strong>：令 $q=a_x/g$，由 $ma_x = \varphi F_{z1} - f F_{z2}$ 得 $q_{\max}=\dfrac{\varphi b_F - f a_F}{L + (\varphi+f)h_g}$，故 $a_{x\max}=gq_{\max}$ 为 $\mathbf{1.079\,\mathrm{m/s^2}}$ 与 $\mathbf{3.582\,\mathrm{m/s^2}}$。</li>
      </ul>
    `
  },

  /* ===================== 第三章 6 道完整作业母题 ===================== */
  {
    id: "q3-1",
    chapter: "ch3",
    type: "指标与换算简答",
    highFreq: true,
    source: "第3章作业 第1题",
    pptDeck: "ch3",
    pptPage: 5,
    stem: String.raw`传统内燃机汽车与电动汽车各自使用什么经济性评价指标？说明 mpg 与 L/100km 的换算、混合工况加权方式以及电动车等效油耗的换算与边界。`,
    answer: String.raw`燃油车用 L/100km、L/(100t·km) 及 km/L、mpg（$Q_{100}=235.2/\mathrm{mpg}$）；电动车用 kWh/100km（仅终端能量等值 $Q_{\mathrm{eq}}=E_{100}/9.5$）；消耗量算术加权、经济性调和平均。`,
    explanation: String.raw`
      <ul>
        <li><strong>燃油车指标</strong>：等速或循环百公里油耗（$\mathrm{L/100\,km}$，越小越好）、单位运输工作量油耗（$\mathrm{L/(100\,t\cdot km)}$）、经济性因数（$\mathrm{km/L}$ 或美制 $\mathrm{mpg}$，越大越好，$Q_{100}=235.2/\mathrm{mpg}$）。因倒数关系，mpg 提高 20% 时油耗降为 $1/1.2=83.3\%$（仅降 16.7%）；混合工况中 L/100km 按里程算术加权，mpg 必须按调和平均 $1/E_{\text{混}} = w_c/E_c + w_h/E_h$。</li>
        <li><strong>电动车指标</strong>：主要用百公里电耗 $\mathrm{kWh/100\,km}$（续驶里程受电池容量影响，不能单独反映能效）。按汽油低热值 $34.2\,\mathrm{MJ/L}=9.5\,\mathrm{kWh/L}$，终端能量等效油耗 $Q_{\mathrm{eq}} = E_{100}/9.5$（不含上游发电与炼油损失，不代表某实车真实油耗）。</li>
      </ul>
    `
  },
  {
    id: "q3-2",
    chapter: "ch3",
    type: "图解法与计算大题",
    highFreq: true,
    source: "第3章作业 第2题（老师点名考过！）",
    pptDeck: "ch3",
    pptPage: 19,
    stem: String.raw`装有液力变矩器的汽车，如何计算其等速行驶油耗与减速行驶油耗？写出完整求解步骤与公式。`,
    answer: String.raw`等速须联立发动机节流特性、变矩器无因次特性与道路涡轮负载，5 步图解定工作点 $(n_P,\alpha)$ 后查 $Q_t$；减速按本课简化模型以怠速耗油率 $q_i\Delta t$ 计算。`,
    explanation: String.raw`
      <p><strong>一、等速油耗 5 步图解法（p.18–19，未锁止前不可直接由车速求发动机转速）：</strong></p>
      <ol>
        <li>在发动机节流特性 $T_{tq}=f(n,\alpha)$ 上作出各速比 $i$ 的泵轮吸收抛物线 $T_P=\lambda_P\rho g D^5 n_P^2$，求交点得各 $(\alpha,i)$ 对应的 $(n_P,T_P)$；</li>
        <li>由各交点速比 $i$ 在无因次特性图查出变矩比 $K(i)$；</li>
        <li>按 $T_T=KT_P$、$n_T=in_P$ 绘制不同节气门开度 $\alpha$ 下涡轮输出转矩 $T_T$ 与泵轮转速 $n_P$ 随 $n_T$ 的曲线族；</li>
        <li>由车速 $u_a$ 与道路阻力算所需涡轮转速 $n_T = u_a i_0 i_g/(0.377r)$ 与涡轮负载转矩 $T_c = (F_\psi+F_w)r/(\eta_T i_0 i_g)$；</li>
        <li>求 $T_T$ 与 $T_c$ 交点确定当前节气门开度 $\alpha$ 与发动机转速 $n_P$，回查节流耗油图 $Q_t=f(n,\alpha)$ 得 $Q_t$，再换算百公里油耗 $Q_{100} = P_e b/(10\rho_f u_a)$（锁止后按机械传动算转速但仍查对应负荷点）。</li>
      </ol>
      <p><strong>二、减速油耗（按原题回答减速，不改成加速！）：</strong></p>
      <p>本课循环油耗简化为减速段发动机处于怠速状态：若以减速度幅值 $j>0$ 从 $u_1$ 减至 $u_2$（$\mathrm{km/h}$），</p>
      <p>$$\Delta t = \frac{u_1 - u_2}{3.6 j}\,(\mathrm{s}), \qquad \Delta s = \frac{u_1^2 - u_2^2}{25.92 j}\,(\mathrm{m}), \qquad Q_{\text{dec}} = q_i \Delta t\,(\mathrm{mL})$$</p>
      <p>最后连同循环各段耗油与总里程算 $Q_{100} = 100\sum Q_{\mathrm{mL}}/\sum s_{\mathrm{m}}$（补充：实车电喷减速断油或锁止倒拖需另行建模）。</p>
    `
  },
  {
    id: "q3-3",
    chapter: "ch3",
    type: "对比分析",
    highFreq: true,
    source: "第3章作业 第3题",
    pptDeck: "ch3",
    pptPage: 29,
    stem: String.raw`动力性最佳与经济性最佳的换挡时机是否相同？请分别说明二者的确定依据与物理原因。`,
    answer: String.raw`<strong>不一定相同！</strong>动力换挡比同一车速下相邻挡加速度 $a_k(u_a)$（晚升挡），经济换挡比同油门开度下相邻挡小时耗油量 $Q_t(u_a)$（早升挡提负荷率），优化目标完全不同。`,
    explanation: String.raw`
      <ul>
        <li><strong>动力性最佳换挡</strong>：目标是加速时间最短。在考虑不同挡旋转质量换算系数 $\delta_k$ 的前提下，比较相邻两挡同一车速的加速度 $a_k(u_a) = (F_{tk}-F_f-F_w)/(\delta_k m)$，在两曲线<strong>交点车速</strong>换挡（若到达最高转速 $n_{\max}$ 仍未相交则在 $n_{\max}$ 换挡），通常转速较高、升挡较晚。</li>
        <li><strong>经济性最佳换挡</strong>：目标是相同驾驶需求下最省油。采用车速 $u_a$ 与油门开度 $\alpha$ 双参数，取同一油门开度下相邻两挡小时耗油量曲线 $Q_t(u_a)$ 的<strong>交点</strong>作为换挡点；升入高挡能降低转速、提高负荷率从而显著降低比油耗 $b$，因此通常升挡更早（前提是不拖挡、不频繁循环换挡）。</li>
      </ul>
    `
  },
  {
    id: "q3-4",
    chapter: "ch3",
    type: "对比分析",
    highFreq: true,
    source: "第3章作业 第4题（老师点名重点）",
    pptDeck: "ch3",
    pptPage: 39,
    stem: String.raw`比较传统内燃机汽车与纯电动汽车在选择最小传动比时的思路与约束有何异同。`,
    answer: String.raw`共同点：都要兼顾最高车速、动力性与能效折中；不同点：内燃机主要在功率平衡图上权衡 $u_{a\max}/u_p$ 与后备功率（轿车多取 0.9–1.10），电动车则先由电机最高转速定上限、由极速阻力转矩定下限，再向电机高效岛集中。`,
    explanation: String.raw`
      <ul>
        <li><strong>传统内燃机汽车（p.37–38）</strong>：直接挡时最小总传动比即主减速比 $i_0$（有超速挡时为 $i_{g\min}i_0$）。减小传动比功率曲线右移，经济性好但后备功率小、动力弱；增大传动比左移，动力好但高速转速高、油耗和噪声恶化；当 $u_{a\max}=u_p$ 时最高车速最大，约 74% 轿车选 $u_{a\max}/u_p\in[0.9, 1.10]$。</li>
        <li><strong>纯电动汽车（p.39）</strong>：电机可零速起步且恒功率区宽，多用单级固定减速比 $i$。① 由最高允许转速定<strong>上限</strong>：$i \le 0.377 r_r n_{M\max}/u_{a\max}$；② 由最高车速阻力与对应转速下电机输出转矩定<strong>下限</strong>：$i \ge F_{u\max}r_r/(\eta_T T_M(n))$（注意 $T_M$ 随转速变化须回查电机曲线）；③ 在上下限区间内，再校核爬坡/加速并尽量让常用工况落入电机高效率区。</li>
      </ul>
    `
  },
  {
    id: "q3-5",
    chapter: "ch3",
    type: "设计推导与算例",
    highFreq: true,
    source: "第3章作业 第5题",
    pptDeck: "ch3",
    pptPage: 43,
    stem: String.raw`如何确定有级变速器的最大传动比、挡数以及各中间挡传动比？说明等比级数分配的优点及实际“高挡更密”的工程原因。`,
    answer: String.raw`先定最高挡与一挡比（爬坡、最低稳定车速、附着三约束），再选挡数（相邻比 $\le 1.7\sim 1.8$），先按等比级数 $q=(i_{g1}/i_{gN})^{1/(N-1)}$ 初分，再按高挡使用频率高调整为“高挡更密”。`,
    explanation: String.raw`
      <ol>
        <li><strong>最大传动比 $i_{g1}$ 三约束（p.40）</strong>：① 最大爬坡度 $i_{g1} \ge \dfrac{G(f\cos\alpha_{\max}+\sin\alpha_{\max})r}{T_{tq\max}i_0\eta_T}$；② 最低稳定车速 $i_{g1} \ge \dfrac{0.377 r n_{\min}}{i_0 u_{a\min}}$；③ 必须验算驱动轮附着条件 $F_{X\max}\le F_\varphi$。</li>
        <li><strong>等比级数分配及优点（p.42–43）</strong>：设公比 $q=(i_{g1}/i_{gN})^{1/(N-1)}$，$i_{gk}=i_{g1}/q^{k-1}$（例：5 挡 $i_{g1}=4, i_{g5}=1 \Rightarrow q=\sqrt{2}\approx 1.414$，各挡 4.000/2.828/2.000/1.414/1.000）。优点是每次在相同高转速 $n_2$ 升挡后转速均回落至 $n_1=n_2/q$，发动机始终反复工作在最佳大功率区间且换挡平顺。</li>
        <li><strong>实际工程修正（p.44）</strong>：由于高挡在日常行驶中使用时间远多于低挡，实车常采用<strong>阶梯比递减</strong>（$i_{g1}/i_{g2}\ge i_{g2}/i_{g3}\ge\cdots\ge i_{g,n-1}/i_{gn}$），使高挡更密、加速连续且巡航更经济。</li>
      </ol>
    `
  },
  {
    id: "q3-6",
    chapter: "ch3",
    type: "图解综合分析",
    highFreq: false,
    source: "第3章作业 第6题",
    pptDeck: "ch3",
    pptPage: 45,
    stem: String.raw`什么是 C 曲线？如何利用 C 曲线联合选择发动机、变速器与主减速比等动力传动参数？读图时有哪些易错点？`,
    answer: String.raw`C 曲线是将不同参数组合方案的动力性指标（加速时间）与经济性指标（mpg 或 L/100km）绘于同一平面的权衡曲线；须先核对两轴单位与方向、剔除不满足硬约束的方案，再在可行前沿折中选型。`,
    explanation: String.raw`
      <ul>
        <li><strong>定义与流程（p.45–46）</strong>：选定候选发动机、变速器挡数/速比与一系列主减速比 $i_0$，在统一道路和循环工况下计算各方案的 0–100 km/h 加速时间与循环经济性，绘在同一坐标中形成弯如字母 “C” 的曲线族。先画最高车速、爬坡、附着等硬约束线排除不可行方案，再淘汰被“既更快又更省油”方案全面压制的劣势点，最终按车型定位折中定型。</li>
        <li><strong>两大易错点</strong>：① <strong>先看坐标轴单位与递增方向</strong>（如横轴是 mpg 向右更好，是 L/100km 向左更好；p.46 纵轴加速时间甚至从上往下增大！）；② <strong>原课件 p.45 笔误勘误</strong>：第二条趋势文字应为“$i_0$ 较小时，加速时间长、经济性较好”，且 $i_0$ 过小/过大时趋势会拐弯反转，不能机械套单调口诀。</li>
      </ul>
    `
  },

  /* ===================== 第四章 3 道作业原题 + 制动距离计算 ===================== */
  {
    id: "q4-1",
    chapter: "ch4",
    type: "典型计算例题",
    highFreq: true,
    source: "第4章 核心计算（p.12）",
    pptDeck: "ch4",
    pptPage: 12,
    stem: String.raw`某轿车以初速 $u_{a0}=108\,\mathrm{km/h}$ 紧急制动，驾驶员反应时间 $\tau_1=0.8\,\mathrm{s}$，制动系纯反应时间 $\tau_2'=0.15\,\mathrm{s}$，制动力增长时间 $\tau_2''=0.25\,\mathrm{s}$，持续最大减速度 $a_{b\max}=7.5\,\mathrm{m/s^2}$。求：① 按本课定义的制动距离 $S$；② 包含驾驶员反应在内的总停车距离 $S_{\text{总}}$。`,
    answer: String.raw`① 制动距离 $S \approx \mathbf{68.25\,\mathrm{m}}$（精确式 $68.23\,\mathrm{m}$）；② 总停车距离 $S_{\text{总}} = \mathbf{92.25\,\mathrm{m}}$。`,
    explanation: String.raw`
      <ol>
        <li>先换算初速：$v_0 = 108 / 3.6 = \mathbf{30\,\mathrm{m/s}}$（切勿误算为 36 m/s！）。</li>
        <li><strong>制动距离（从踩下踏板开始，不含 $\tau_1$）</strong>：
          $$S \approx \frac{u_{a0}}{3.6}\left(\tau_2' + \frac{\tau_2''}{2}\right) + \frac{u_{a0}^2}{25.92\,a_{b\max}} = 30\times(0.15 + 0.125) + \frac{108^2}{25.92\times 7.5} = 8.25 + 60.00 = \mathbf{68.25\,\mathrm{m}}$$
          （若保留高阶项 $-\frac{1}{24}a_{b\max}\tau_2''^2 = -0.02\,\mathrm{m}$，精确值为 $68.23\,\mathrm{m}$）。
        </li>
        <li><strong>总停车距离（加驾驶员反应距离 $S_1 = v_0\tau_1$）</strong>：$S_1 = 30\times 0.8 = 24.0\,\mathrm{m}$，故 $S_{\text{总}} = 24.0 + 68.25 = \mathbf{92.25\,\mathrm{m}}$。</li>
      </ol>
    `
  },
  {
    id: "q4-4",
    chapter: "ch4",
    type: "必考受力画图大题",
    highFreq: true,
    source: "第4章作业 第1题（老师 11/4 强调必画！）",
    pptDeck: "ch4",
    pptPage: 21,
    stem: String.raw`作图分析论述“制动时后轮抱死侧滑比前轮抱死更危险”的物理道理。`,
    answer: String.raw`车轮抱死后侧向力骤降至近零：前轮先抱死时，离心惯性力 $F_j$ 与前轴侧滑方向<strong>相反</strong>（负反馈，车身稳定但失转向）；后轮先抱死时，$F_j$ 与后轴侧滑方向<strong>相同</strong>（正反馈，剧烈甩尾甚至 180° 调头）！`,
    explanation: String.raw`
      <ol>
        <li><strong>物理前提</strong>：由第一章滑动率—附着曲线知，车轮抱死（$S_b=100\%$）时侧向附着能力几乎归零（$F_Y\approx 0$），未抱死轴仍保留侧向约束力。</li>
        <li><strong>前轮先抱死（见 p.21 左图）</strong>：$F_{Y1}\approx 0$，后轮仍有 $F_{Y2}$。受轻微侧向扰动前轴开始偏滑时，车辆绕后轴延长线瞬心 $O$ 微微偏转，质心处离心惯性力 $F_j$ 的横向分量与前轴侧滑方向<strong>相反</strong>，自动抑制前轴侧滑——故处于<strong>横摆稳定状态</strong>，大致沿原直线或弯道切线滑出，但<strong>丧失转向能力</strong>。</li>
        <li><strong>后轮先抱死（见 p.21 右图）</strong>：$F_{Y2}\approx 0$，前轮仍有 $F_{Y1}$。受微扰后轴稍一侧滑，车辆绕前轴延长线瞬心 $O$ 偏转，质心处离心惯性力 $F_j$ 的横向分量与后轴侧滑方向<strong>相同</strong>，不断火上浇油加剧甩尾偏转，极易失控调头——属于<strong>极不稳定的危险工况</strong>！</li>
      </ol>
    `
  },
  {
    id: "q4-2",
    chapter: "ch4",
    type: "全章王牌画图大题",
    highFreq: true,
    source: "第4章作业 第2题（老师 11/9 反复强调必考！）",
    pptDeck: "ch4",
    pptPage: 37,
    stem: String.raw`设某固定制动力分配系数汽车的同步附着系数 $\varphi_0 = 0.5$，作图分析该车在附着系数为 $\varphi=0.3$ 和 $\varphi=0.7$ 两种路面上制动时的完整制动过程。`,
    answer: String.raw`$\varphi=0.3<\varphi_0$：前轮先抱死（$O\to A$ 沿 $\beta$ 线 $\to A''$ 沿 $f_{0.3}$ 线右上方爬升至两轮全抱）；$\varphi=0.7>\varphi_0$：后轮先抱死（$O\to B$ 沿 $\beta$ 线 $\to B''$ 沿 $r_{0.7}$ 线向右下至两轮全抱）。`,
    explanation: String.raw`
      <p>在以横轴为前轴地面制动力 $F_{xb1}$、纵轴为后轴地面制动力 $F_{xb2}$ 的平面上，绘出理想分配 <strong>I 曲线</strong>、过原点的固定分配 <strong>$\beta$ 线</strong>（与 I 曲线交于同步点 $S$，对应 $\varphi_0=0.5$），以及 $\varphi=0.3$ 的 $f$ 线和 $\varphi=0.7$ 的 $r$ 线（示范图见 4.3 节“第4章作业第2题”配图）：</p>
      <ul>
        <li><strong>在 $\varphi=0.3 < \varphi_0=0.5$ 路面上（$\beta$ 线位于 I 曲线下方，前轮先抱死）</strong>：
          ① 初始加压阶段，前后轮均未抱死，地面制动力沿 <strong>$\beta$ 线从 $O$ 增至 $A$ 点</strong>；② 到达 $A$ 点（$\beta$ 线与 $f_{0.3}$ 线交点），<strong>前轮首先抱死</strong>；③ 继续踩踏板，未抱死的后轮制动力继续增大，整车减速度提高导致载荷进一步向前转移，抱死的前轮附着力也随之增大，实际地面制动力拐弯沿斜率为正的 <strong>$f_{0.3}$ 线向右上爬升至 $A''$ 点</strong>（$f_{0.3}$ 与 I 曲线交点），此时<strong>后轮也抱死</strong>（制动强度 $z=0.3$，对应制动器制动力在 $\beta$ 线同纵坐标的 $A'$ 点）；此后继续加压，地面制动力停在 $A''$ 不变。
        </li>
        <li><strong>在 $\varphi=0.7 > \varphi_0=0.5$ 路面上（$\beta$ 线位于 I 曲线上方，后轮先抱死，危险！）</strong>：
          ① 初始沿 <strong>$\beta$ 线从 $O$ 增至 $B$ 点</strong>；② 到达 $B$ 点（$\beta$ 线与 $r_{0.7}$ 线交点），<strong>后轮首先抱死</strong>（易甩尾！）；③ 继续加压，前轮制动力增大导致整车减速度提高、后轴进一步减载，抱死的后轮地面制动力反而减小，实际地面制动力沿斜率为负的 <strong>$r_{0.7}$ 线向右下行至 $B''$ 点</strong>（$r_{0.7}$ 与 I 曲线交点），此时<strong>前轮也抱死</strong>（$z=0.7$，对应制动器制动力在 $\beta$ 线同横坐标的 $B'$ 点）；此后地面制动力停在 $B''$ 不变。
        </li>
      </ul>
    `
  },
  {
    id: "q4-3",
    chapter: "ch4",
    type: "综合计算大题",
    highFreq: true,
    source: "第4章作业 第3题（含双回路失效）",
    pptDeck: "ch4",
    pptPage: 43,
    stem: String.raw`前置前驱轿车 $m=1600\,\mathrm{kg}$，$a=1.45\,\mathrm{m}$，$b=1.25\,\mathrm{m}$，$h_g=1.45\,\mathrm{m}$，$\beta=0.65$，$g=9.81\,\mathrm{m/s^2}$。求：① 同步附着系数 $\varphi_0$；② $\varphi=0.7$ 路面制动效率 $E$；③ 无车轮抱死最大减速度 $a_{b\max}$；④ 改为（a）前后轴分路、（b）对角分路、（c）同侧分路双回路系统后，在 $\varphi=0.7$ 路面单回路失效时的 $E$ 与 $a_{b\max}$ 并比较优缺点。`,
    answer: String.raw`① $\varphi_0=0.3483$；② $E=73.98\%$；③ $a_{b\max}=5.08\,\mathrm{m/s^2}$；④ 前后分路剩前轮 $74.18\%/5.09\,\mathrm{m/s^2}$、剩后轮 $39.03\%/2.68\,\mathrm{m/s^2}$；对角与同侧分路均 $49.91\%/3.43\,\mathrm{m/s^2}$。`,
    explanation: String.raw`
      <p>轴距 $L = a+b = 2.700\,\mathrm{m}$。</p>
      <ol>
        <li><strong>同步附着系数</strong>：$\varphi_0 = \dfrac{L\beta - b}{h_g} = \dfrac{2.700\times 0.65 - 1.250}{1.450} = \mathbf{0.3483}$。</li>
        <li><strong>$\varphi=0.7 > \varphi_0$（后轴先抱死）制动效率与最大不抱死减速度</strong>：
          $$z_{\max} = \frac{a\varphi}{L(1-\beta) + \varphi h_g} = \frac{1.45\times 0.7}{2.70\times 0.35 + 0.7\times 1.45} = 0.51786$$
          $$E = \frac{0.51786}{0.7} = \mathbf{73.98\%}, \qquad a_{b\max} = 9.81\times 0.51786 = \mathbf{5.08\,\mathrm{m/s^2}}$$
        </li>
        <li><strong>三种双回路系统在 $\varphi=0.7$ 单回路失效计算</strong>：
          <ul>
            <li><strong>(a) 前后轴分路</strong>：仅剩前轴（$\beta=1$）$z_f = \dfrac{b\varphi}{L-\varphi h_g} = 0.51929 \Rightarrow E=\mathbf{74.18\%}, a=\mathbf{5.09\,\mathrm{m/s^2}}$（甚至略高于完好态因消除了后轮先抱约束！）；仅剩后轴（$\beta=0$）$z_r = \dfrac{a\varphi}{L+\varphi h_g} = 0.27322 \Rightarrow E=\mathbf{39.03\%}, a=\mathbf{2.68\,\mathrm{m/s^2}}$。</li>
            <li><strong>(b) 对角分路 & (c) 同侧分路</strong>：均剩 1 前轮 + 1 后轮工作，各自仅承所在轴<strong>一半</strong>法向载荷，须满足 $\beta z G \le \varphi F_{z1}/2$ 且 $(1-\beta)z G \le \varphi F_{z2}/2$：
              $$z_f = \frac{\varphi b}{2\beta L - \varphi h_g} = 0.35070, \qquad z_r = \frac{\varphi a}{2(1-\beta)L + \varphi h_g} = \mathbf{0.34940}\;(\text{取小者！})$$
              故两种分路均为 $E = 0.34940/0.7 = \mathbf{49.91\%}$，$a_{b\max} = \mathbf{3.43\,\mathrm{m/s^2}}$。
            </li>
          </ul>
        </li>
        <li><strong>优缺点对比</strong>：(a) 前后分路管路简单、左右对称不易跑偏，但前回路失效仅剩后刹时效能暴跌且易后轴侧滑；(b) 对角分路任一回路失效都保留约 50% 效能且左右横摆力矩部分抵消（现代前驱轿车最主流，配负主销偏距稳方向）；(c) 同侧分路纵向效能同 (b)，但两工作轮全在同一侧，横摆力矩叠加导致严重跑偏，极少采用。</li>
      </ol>
    `
  },

  /* ===================== 第五章 4 道老师点名核心考题 ===================== */
  {
    id: "q5-1",
    chapter: "ch5",
    type: "高频画图与计算",
    highFreq: true,
    source: "第5章 核心必考（11/18 58:25 老师原音点名！）",
    pptDeck: "ch5",
    pptPage: 25,
    stem: String.raw`某轿车 $m=1500\,\mathrm{kg}$，$L=2.6\,\mathrm{m}$，$a=1.1\,\mathrm{m}$，$b=1.5\,\mathrm{m}$，前后整轴侧偏刚度 $k_1=k_2=-80000\,\mathrm{N/rad}$。① 计算稳定性因数 $K$ 与静态储备系数 $SM$，判定转向特性；② 计算特征/临界车速；③ 画出三类稳态转向的横摆角速度增益曲线并标清关键特征点。`,
    answer: String.raw`① $K=0.00111\,\mathrm{s^2/m^2}>0$、$SM=+0.0769>0$，为<strong>不足转向</strong>；② 特征车速 $u_{ch}=30.02\,\mathrm{m/s}=108.1\,\mathrm{km/h}$；③ 增益曲线见 p.25。`,
    explanation: String.raw`
      <ol>
        <li><strong>稳定性因数 $K$（注意 $k_1, k_2$ 为负，或改用正刚度 $C_f=C_r=80000\,\mathrm{N/rad}$）</strong>：
          $$K = \frac{m}{L^2}\left(\frac{a}{k_2} - \frac{b}{k_1}\right) = \frac{1500}{2.6^2}\left(\frac{1.5}{80000} - \frac{1.1}{80000}\right) = \mathbf{0.0011095\,\mathrm{s^2/m^2}} > 0 \implies \text{不足转向}$$
        </li>
        <li><strong>中性转向点与静态储备系数</strong>：$a' = \dfrac{k_2}{k_1+k_2}L = 0.5\times 2.6 = 1.3\,\mathrm{m}$，$SM = \dfrac{a'-a}{L} = \dfrac{1.3 - 1.1}{2.6} = \mathbf{+0.0769} > 0$（质心在中性转向点前，再次确认不足转向！）。</li>
        <li><strong>特征车速</strong>：$u_{ch} = \dfrac{1}{\sqrt{K}} = \dfrac{1}{\sqrt{0.0011095}} = \mathbf{30.02\,\mathrm{m/s}} \approx \mathbf{108.08\,\mathrm{km/h}}$。此时最大稳态增益 $= \dfrac{u_{ch}}{2L} = 5.77\,\mathrm{s^{-1}}$（正好等于同车速中性转向增益的一半！）。</li>
        <li><strong>画三类增益曲线（p.25）</strong>：横轴 $u$，纵轴 $(\omega_r/\delta)_s = \dfrac{u/L}{1+Ku^2}$；画斜率 $1/L$ 的 $K=0$ 直线；下方画先升后降的 $K>0$ 曲线并在峰值处标 $u_{ch}=1/\sqrt{K}$；上方画趋近竖直渐近线 $u_{cr}=\sqrt{-1/K}$ 的 $K<0$ 曲线。</li>
      </ol>
    `
  },
  {
    id: "q5-2",
    chapter: "ch5",
    type: "老师点名送分题",
    highFreq: true,
    source: "第5章 核心必考（11/30 65:12 老师原音点名送分题！）",
    pptDeck: "ch5",
    pptPage: 55,
    stem: String.raw`写出汽车作稳态圆周行驶时，作用于车身的总侧倾力矩由哪三部分组成？分别写出它们的表达式及各自力臂含义，并给出稳态车身侧倾角 $\phi_r$ 的完整求解表达式。`,
    answer: String.raw`① 悬挂质量离心力矩 $M_{\phi r\text{I}}=F_{sy}h$；② 侧倾后悬挂质量重力矩 $M_{\phi r\text{II}}=G_s e\approx G_s h\phi_r$；③ 独立悬架非悬挂质量离心力矩 $M_{\phi r\text{III}}=-F_{uy}(h_0-r)$；稳态侧倾角 $\phi_r = \dfrac{F_{sy}h - F_{uy}(h_0-r)}{\sum K_{\phi r} - G_s h}$。`,
    explanation: String.raw`
      <ul>
        <li><strong>① 悬挂质量离心力引起的侧倾力矩 $M_{\phi r\text{I}}$</strong>：$M_{\phi r\text{I}} = F_{sy} h$，其中 $F_{sy}=m_s u^2/R$ 为簧上质量离心力，力臂 $h \approx h_s - \dfrac{h_1 b_s + h_2 a_s}{L}$ 为簧上质心到侧倾轴线的垂直距离。</li>
        <li><strong>② 侧倾后悬挂质量重力引起的附加侧倾力矩 $M_{\phi r\text{II}}$</strong>：$M_{\phi r\text{II}} = G_s e \approx G_s h \phi_r$，其中 $G_s$ 为簧上重力，力臂 $e\approx h\phi_r$ 为车身侧倾 $\phi_r$ 后簧上质心偏离原中心平面的水平距离。</li>
        <li><strong>③ 独立悬架非悬挂质量离心力引起的侧倾力矩 $M_{\phi r\text{III}}$</strong>：$M_{\phi r\text{III}} = -F_{uy}(h_0 - r)$，其中 $F_{uy}=m_u u^2/R$ 为簧下离心力，$h_0$ 为独立悬架侧倾中心离地高，$r$ 为车轮半径（簧下质心高）；当 $h_0>r$ 时取负号呈扶正作用。</li>
        <li><strong>稳态侧倾角</strong>：由平衡 $\phi_r \sum K_{\phi r} = M_{\phi r\text{I}} + M_{\phi r\text{II}} + M_{\phi r\text{III}}$（分母 $\sum K_{\phi r}$ 为前悬＋后悬＋横向稳定杆侧倾角刚度之和），将含 $\phi_r$ 的重力矩移项解得 $\phi_r = \dfrac{F_{sy}h - F_{uy}(h_0-r)}{\sum K_{\phi r} - G_s h}$。</li>
      </ul>
    `
  },
  {
    id: "q5-3",
    chapter: "ch5",
    type: "往年真题判轴分析",
    highFreq: true,
    source: "第5章 往年考过原题（12/02 52:32–57:55 强调！）",
    pptDeck: "ch5",
    pptPage: 64,
    stem: String.raw`给定两条独立悬架“车轮跳动行程（纵轴上为压缩、下为复原）—前束角变化（横轴右为前束增大）”曲线：曲线 A 向左倾斜（压缩前束减小、复原前束增大），曲线 B 向右倾斜（压缩前束增大、复原近似不变）。请按四步法判断 A、B 分别适合装在前轴还是后轴，并说明理由。`,
    answer: String.raw`曲线 A（双横臂式）产生与原转向<strong>反向</strong>的附加转角，适合装在<strong>前轴</strong>以增加不足转向；曲线 B（斜置单臂式）产生与原转向<strong>同向</strong>的附加转角，适合装在<strong>后轴</strong>以抑制过多转向。`,
    explanation: String.raw`
      <p><strong>满分四步法（假设汽车正在向右转弯，见 p.64）：</strong></p>
      <ol>
        <li><strong>定内外轮行程</strong>：向右转弯时车身向左外侧倾 $\Rightarrow$ <strong>左侧（外侧）车轮压缩（向上读图）</strong>，<strong>右侧（内侧）车轮复原（向下读图）</strong>。</li>
        <li><strong>分析左倾曲线 A（双横臂）</strong>：
          <ul>
            <li>外侧左轮压缩 $\to$ 曲线左偏 $\to$ 前束减小 $\to$ 左轮前端向<strong>左</strong>（车外）撇；</li>
            <li>内侧右轮复原 $\to$ 曲线右偏 $\to$ 前束增大 $\to$ 右轮前端也向<strong>左</strong>（车内）扣；</li>
            <li>两轮齐齐向左偏转（与原右转弯<strong>反向</strong>！）。装在<strong>前轴</strong>减小实际前轮转角，增加<strong>不足转向</strong>；若误装在后轴则后轮反向转反而引发过多转向。</li>
          </ul>
        </li>
        <li><strong>分析右倾曲线 B（斜置单臂）</strong>：
          <ul>
            <li>外侧左轮压缩 $\to$ 曲线右偏 $\to$ 前束增大 $\to$ 左轮前端向<strong>右</strong>（车内）扣；</li>
            <li>内侧右轮复原 $\to$ 前束几乎不变；</li>
            <li>整轴合成附加转角向右（与原右转弯<strong>同向</strong>！）。装在<strong>后轴</strong>相当于后轮顺着前轮同向微转，减小等效转角差 $\delta_{\text{前}}-\delta_{\text{后}}$，有效抑制过多转向、增加<strong>不足转向</strong>！</li>
          </ul>
        </li>
        <li><strong>延伸</strong>：近竖直曲线（多杆式独立后悬）跳动时前束基本不变，保证良好直线行驶稳定性。</li>
      </ol>
    `
  },
  {
    id: "q5-4",
    chapter: "ch5",
    type: "计算与安全判别",
    highFreq: true,
    source: "第5章 核心自测（p.70–72）",
    pptDeck: "ch5",
    pptPage: 70,
    stem: String.raw`某车轮距 $B=1.60\,\mathrm{m}$、质心高 $h_g=0.80\,\mathrm{m}$。① 求平路刚体准静态侧翻阈值；② 若路面侧向附着系数 $\varphi=0.7$，急转弯时先侧滑还是先曲线侧翻？③ 若计入悬架侧倾率 $R_\phi = 0.12\,\mathrm{rad/g}$ 且侧倾中心高 $h_r=0.20\,\mathrm{m}$，侧翻阈值如何变化？`,
    answer: String.raw`① 刚体侧翻阈值 $a_y/g = \mathbf{1.0}$；② 因 $1.0 > \varphi=0.7$，<strong>先侧滑</strong>（不会直接曲线侧翻，但撞路缘可能绊倒侧翻）；③ 带悬架降至 $\mathbf{0.917}$。`,
    explanation: String.raw`
      <ol>
        <li><strong>平路刚体侧翻阈值（p.70）</strong>：$\dfrac{a_y}{g} = \dfrac{B}{2 h_g} = \dfrac{1.60}{2\times 0.80} = \mathbf{1.0}$。</li>
        <li><strong>与附着极限对比</strong>：在 $\varphi=0.7$ 路面上，轮胎在侧向加速度约 $0.7g$ 时即先达到侧向附着极限而发生<strong>侧滑</strong>，无法积累到 $1.0g$ 触发曲线侧翻（但侧滑若撞击路缘石仍可能触发<strong>绊倒侧翻</strong>）。</li>
        <li><strong>带悬架侧翻阈值（p.72）</strong>：车身外侧倾引起质心外移，阈值降低为：
          $$\frac{a_y}{g} = \frac{B}{2 h_g}\cdot\frac{1}{1 + R_\phi\left(1 - \dfrac{h_r}{h_g}\right)} = 1.0 \times \frac{1}{1 + 0.12\times\left(1 - \dfrac{0.20}{0.80}\right)} = \frac{1}{1.09} \approx \mathbf{0.917}$$
          可见悬架侧倾会显著拉低侧翻阈值！
        </li>
      </ol>
    `
  },

  /* ===================== 第六章 4 道核心考题 ===================== */
  {
    id: "q6-1",
    chapter: "ch6",
    type: "声学基础计算",
    highFreq: true,
    source: "第6章 12/07 课堂重点（p.14–16）",
    pptDeck: "ch6",
    pptPage: 14,
    stem: String.raw`测得某噪声源在测点处的有效声压 $P = 0.20\,\mathrm{Pa}$。① 求该单声源的声压级 $L_P$；② 若有两个完全相同、相互独立（不相干）的该声源同时发声，总声压级是多少？③ 为什么声压级系数是 20 而声功率级、声强级系数是 10？`,
    answer: String.raw`① $L_P = \mathbf{80\,\mathrm{dB}}$；② 两同级不相干声源叠加 $L_{P\text{总}} \approx \mathbf{83.0\,\mathrm{dB}}$；③ 声强与声压平方成正比 $I=P_e^2/(\rho c)$。`,
    explanation: String.raw`
      <ol>
        <li><strong>单声源声压级</strong>：基准听阈声压 $P_0 = 2\times 10^{-5}\,\mathrm{Pa}$，$\dfrac{P}{P_0} = \dfrac{0.20}{2\times 10^{-5}} = 10^4$，故 $L_P = 20\lg(10^4) = \mathbf{80\,\mathrm{dB}}$。</li>
        <li><strong>两同级不相干声源叠加</strong>：不相干声源叠加是能量（均方声压 $P^2$）相加，绝不能把 80 dB 直接相加！总均方声压翻倍：
          $$L_{P\text{总}} = 10\lg\left(10^{80/10} + 10^{80/10}\right) = 80 + 10\lg 2 \approx \mathbf{83.01\,\mathrm{dB}}$$
        </li>
        <li><strong>20 与 10 的由来</strong>：分贝以能量比定义（$10\lg(I/I_0)$），而自由平面波中声强与声压平方成正比（$I = P_e^2/(\rho c)$），平方项提到对数前即变为 $20\lg(P/P_0)$。</li>
      </ol>
    `
  },
  {
    id: "q6-2",
    chapter: "ch6",
    type: "噪声主观评价简答",
    highFreq: true,
    source: "第6章 12/07 89:08 老师强调重点（p.18–19）",
    pptDeck: "ch6",
    pptPage: 18,
    stem: String.raw`为什么工程上常用 A 计权声压级 $\mathrm{dB(A)}$ 评价汽车噪声？车外通过噪声（GB 1495-2002）试验为什么必须严格规定传声器离行驶中心线 $7.5\,\mathrm{m}$、离地高 $1.2\,\mathrm{m}$？`,
    answer: String.raw`人耳对不同频率响度感受不均匀（低频不敏感、中高频敏感），A 计权以 1000 Hz 为基准衰减低频使仪器读数贴合人耳听觉；车外通过噪声测的是随距离衰减的声压级，故必须严格固定测点几何距离！`,
    explanation: String.raw`
      <ul>
        <li><strong>A 计权 $\mathrm{dB(A)}$ 原理（p.18）</strong>：人耳对低频声音迟钝、对 $1000\sim 4000\,\mathrm{Hz}$ 最敏感。计权网络模拟人耳等响曲线对各频段信号进行滤波修正（$1000\,\mathrm{Hz}$ 修正量为 $0\,\mathrm{dB}$，A 计权在 $100\,\mathrm{Hz}$ 处大幅衰减约 $20\,\mathrm{dB}$），大量试验证明 A 计权声级最能反映人耳对噪声响度的主观感受。</li>
        <li><strong>车外通过噪声定距原因（p.19）</strong>：GB 1495 规定测试场地半径 $50\,\mathrm{m}$ 无大反射物、测试段长 $20\,\mathrm{m}$、传声器位于两侧 $7.5\pm 0.05\,\mathrm{m}$、高 $1.2\pm 0.02\,\mathrm{m}$ 测最大 $\mathrm{dB(A)}$。这是因为声功率级虽与距离无关，但现场麦克风实际测得的是<strong>声压级</strong>，它随测点距离迅速衰减，只有严格统一距离和高度才能使各国法规认证具有可比性。</li>
      </ul>
    `
  },
  {
    id: "q6-3",
    chapter: "ch6",
    type: "重难点推导与计算",
    highFreq: true,
    source: "第6章 12/02 92:10 预警两极分化考点（p.31–33）",
    pptDeck: "ch6",
    pptPage: 33,
    stem: String.raw`已知路面空间频率功率谱密度拟合式 $G_q(n) = G_q(n_0)(n/n_0)^{-W}$（$n_0=0.1\,\mathrm{m^{-1}}, W=2$）。① 推导汽车以等速 $v\,(\mathrm{m/s})$ 行驶时的时间频率位移谱 $G_q(f)$、速度谱 $G_{\dot q}(f)$ 与加速度谱 $G_{\ddot q}(f)$，说明为什么路面速度输入是白噪声；② 某车以 $72\,\mathrm{km/h}$ 驶过 B 级路面（$G_q(n_0)=64\times 10^{-6}\,\mathrm{m^3}$），求时间速度谱 $G_{\dot q}(f)$ 数值。`,
    answer: String.raw`① $G_q(f)=Ef^{-2}$、$G_{\dot q}(f)=4\pi^2 E$（与 $f$ 无关，水平白噪声且正比于 $v$）、$G_{\ddot q}(f)=16\pi^4 Ef^2$（$E=G_q(n_0)n_0^2 v$）；② $G_{\dot q}(f) \approx \mathbf{5.05\times 10^{-4}\,\mathrm{m^2/s}}$。`,
    explanation: String.raw`
      <ol>
        <li><strong>时空谱推导（p.32–33）</strong>：车速 $v$ 时时间频率 $f = v n \Rightarrow n = f/v$，由能量守恒 $G_q(f)\mathrm{d}f = G_q(n)\mathrm{d}n$ 得 $G_q(f) = \dfrac{1}{v}G_q(n)$。代入 $W=2$：
          $$G_q(f) = \frac{1}{v}G_q(n_0)\left(\frac{f/v}{n_0}\right)^{-2} = G_q(n_0)n_0^2\frac{v}{f^2} = E f^{-2}$$
          求一次导乘 $(2\pi f)^2$ 得时间速度谱：
          $$G_{\dot q}(f) = (2\pi f)^2 G_q(f) = 4\pi^2 n_0^2 G_q(n_0) v = 4\pi^2 E$$
          <strong>$f^2$ 完全消去</strong>，即在全频段上功率谱密度为恒定常数（双对数斜率 $0:1$），故呈<strong>白噪声</strong>特征且与车速 $v$ 成正比！再乘 $(2\pi f)^2$ 得加速度谱 $G_{\ddot q}(f) = 16\pi^4 E f^2$。
        </li>
        <li><strong>数值计算</strong>：先换算车速 $v = 72/3.6 = 20\,\mathrm{m/s}$；$E = 64\times 10^{-6} \times 0.1^2 \times 20 = 1.28\times 10^{-5}\,\mathrm{m^2\cdot s^{-1}}$；
          $$G_{\dot q}(f) = 4\pi^2 \times 1.28\times 10^{-5} \approx \mathbf{5.053\times 10^{-4}\,\mathrm{m^2/s}}$$
        </li>
      </ol>
    `
  },
  {
    id: "q6-4",
    chapter: "ch6",
    type: "原理分析与正态算题",
    highFreq: true,
    source: "第6章 预习核心（p.41、43、48–49）",
    pptDeck: "ch6",
    pptPage: 41,
    stem: String.raw`① 分析车身单质量模型中增大阻尼比 $\zeta$ 在低频、共振与高频段（$\lambda>\sqrt{2}$）对隔振的不同作用，以及降低偏频 $f_0$ 为何受悬架动挠度限制；② 若要求车身加速度超过 $1g$ 的概率 $P = 1\%$（对应 $\lambda=2.58$），求允许的最大加速度标准差 $\sigma_{\ddot z}$。`,
    answer: String.raw`① 增 $\zeta$ 显著压共振峰（$\lambda\approx 1$）但恶化高频隔振（$\lambda>\sqrt{2}$），综合取 $\zeta=0.2\sim 0.4$；降 $f_0$ 改善平顺性但使动挠度增大易撞限位块；② $\sigma_{\ddot z} = 1g/2.58 \approx \mathbf{0.39g}$。`,
    explanation: String.raw`
      <ol>
        <li><strong>阻尼比 $\zeta$ 三频段规律（p.41、46）</strong>：低频（$\lambda<0.75$）$\zeta$ 影响小；共振段（$0.75\le\lambda<\sqrt{2}$）增大 $\zeta$ 可大幅降低共振峰 $|z/q|_{\lambda=1}=\sqrt{1+1/(4\zeta^2)}$；高频隔振段（$\lambda>\sqrt{2}$）过公共点 $(\sqrt{2},1)$ 后，增大 $\zeta$ 反而抬高高频传递率、不利高频减振。因此传统被动悬架折中取 $\zeta=0.2\sim 0.4$。</li>
        <li><strong>偏频 $f_0$ 与动挠度权衡（p.48–49）</strong>：降低悬架刚度 $k$（降低偏频 $f_0$）虽能显著压低车身加速度 $\ddot z$ 改善平顺性，但悬架对动挠度 $f_d$ 呈高通特性（$|f_d/\dot q|_{\lambda=1}=1/(2\zeta\omega_0)$），过软会使动挠度大增、频繁撞击限位缓冲块且受车身空间限制，故轿车一般选 $f_0=1.1\sim 1.2\,\mathrm{Hz}$、限位行程 $7\sim 9\,\mathrm{cm}$。</li>
        <li><strong>正态概率计算（p.43 课件原例）</strong>：零均值正态响应超限概率 $P=1\%$ 查表得 $\lambda = 2.58$，由 $x_0 = \lambda \sigma_{\ddot z}$ 得 $\sigma_{\ddot z} = 1g / 2.58 \approx \mathbf{0.39g}$。</li>
      </ol>
    `
  }
];
