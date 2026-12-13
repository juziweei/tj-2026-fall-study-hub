window.VEH_DATA.sections.push(
  {
    id: "sec-4-1",
    chapter: "ch4",
    shortTitle: "4.1 制动效能与距离计算",
    title: "第四章 4.1 制动性评价指标、制动距离分段积分与热衰退",
    summary: "掌握制动性三大指标、制动器制动力与地面制动力的关系、制动距离公式推导（区分反应距离），以及热衰退与鼓刹/盘刹效能因数差异（作业第1题）。",
    pptLabel: "4 汽车的制动性.pdf（p.1–16）",
    replayLabel: "11/02 01:05–01:30 · 11/04 00:00–00:55",
    defaultDeck: "ch4",
    defaultPage: 12,
    topics: [
      {
        id: "t-4-index",
        title: "制动性三大评价指标、制动器制动力与地面制动力",
        priority: "must",
        pages: "第四章 p.1–8",
        pptDeck: "ch4",
        pptPage: 8,
        slidePages: [1, 2, 3, 4, 5, 6, 7, 8],
        pageNotes: {
          "1": "第四章封面：《汽车的制动性》。",
          "2": "本章目录上：01 评价指标、02 制动效能及其恒定性、03 制动时的方向稳定性。",
          "3": "本章目录下：04 制动力分配及其调节（I 曲线、β 线、f/r 线制动过程、利用附着系数与制动效率——全章最大重头戏！）。",
          "4": "第一节过渡页：《制动性的评价指标》。",
          "5": "三大功能（减速停车、长下坡稳速、可靠驻车）与三大评价指标：制动效能、效能恒定性（抗热/水衰退）、方向稳定性。",
          "6": "各国法规测试指标与典型轿车 100→0 km/h 制动距离参考（37–49 m，仅作量级概念，不作现行法规硬背）。",
          "7": "核心受力区分：制动器制动力 Fμ = Tμ/r（制动器夹片能力），地面制动力 Fxb（轮胎与地面的真实外力，忽略滚阻与车轮惯性时未抱死前 Fxb = Fμ）。",
          "8": "地面制动力的双限制：Fxb 首先取决于 Fμ（随踏板力线性增），但绝不能超过地面附着力 Fφ = φ·Fz；一达 Fφ 车轮即抱死，继续猛踩踏板 Fxb 不再增加！"
        },
        plainHtml: String.raw`
          <p><strong>开篇先破除一个日常错觉：“刹车卡钳换得越大、踏板踩得越狠，刹停距离就一定越短吗？”</strong></p>
          <p><strong>不一定！</strong>看 p.8 右下角那张折线图你就彻底懂了：踩刹车的过程由<strong>两个独立力量</strong>共同卡脖子：</p>
          <ul>
            <li><strong>制动器制动力 $F_\mu = T_\mu / r$</strong>：来自刹车卡钳把刹车盘夹得多紧，完全由制动系统结构、液压和踏板力决定——只要你脚力够大，它能线性一路往上飙。</li>
            <li><strong>地面制动力 $F_{xb}$</strong>：真正把整辆车往后拽停的<strong>外力</strong>！车轮没抱死前，你踩多大 $F_\mu$，地面就配合给你多大 $F_{xb} = F_\mu$；可一旦撞上轮胎与地面的<strong>附着力天花板 $F_\varphi = \varphi F_z$</strong>，车轮瞬间抱死拖滑，哪怕你把刹车踏板踩穿地板，地面制动力也死死钉在 $F_\varphi$ 纹丝不动！所以<strong>高附着路面比拼制动器能力，低附着湿滑/冰雪路面比拼的是轮胎附着与 ABS 调节</strong>。</li>
          </ul>
          <p>好刹车必须同时满足<strong>三大评价指标</strong>：① <strong>制动效能</strong>（刹得短、减速度大）；② <strong>效能恒定性</strong>（连续下山猛刹不热衰退、涉水不打滑）；③ <strong>方向稳定性</strong>（急刹不跑偏、不甩尾、还能打方向避让）。</p>
        `,
        methodHtml: String.raw`
          <p><strong>地面制动力双约束关系（忽略车轮转动惯量与滚阻）：</strong></p>
          <p>$$F_\mu = \frac{T_\mu}{r}, \qquad F_{xb} = \min(F_\mu,\; F_\varphi) \le \varphi F_z$$</p>
          <p><strong>制动三指标答题骨架</strong>：① 制动效能（制动距离 $S$、制动减速度 $a_b$ / MFDD）；② 制动效能恒定性（抗热衰退与抗水衰退能力）；③ 制动时方向稳定性（不跑偏、不发生后轴侧滑、不丧失前轮转向能力）。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>分清 $F_\mu$ 与 $F_{xb}$</strong>：$F_\mu$ 是车轮内部的制动器能力，<strong>只有外力 $F_{xb}$ 才能让整车减速</strong>；车轮抱死后 $F_\mu > F_{xb} = F_\varphi$，二者不再相等！</li>
            <li><strong>ABS 不能突破物理附着极限</strong>：ABS 只是尽量利用峰值附着系数 $\varphi_m$ 并保留侧向力，不可能在冰面上刹出柏油路的距离。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-11-02 01:11–01:13",
            tag: "全章重点总览",
            text: "第四章先扎实掌握三大评价指标与基础受力，重头戏在后面的制动方向稳定性受力图以及不同附着路面上的制动过程分析。"
          }
        ],
        figures: [
          { src: "assets/slides/ch4_p005.jpg", caption: "第四章 p.5 制动性三大评价指标" },
          { src: "assets/slides/ch4_p007.jpg", caption: "第四章 p.7 制动器制动力与地面制动力" },
          { src: "assets/slides/ch4_p008.jpg", caption: "第四章 p.8 地面制动力受附着力限制的折线特性" }
        ],
        quizIds: ["q4-1"]
      },
      {
        id: "t-4-dist",
        title: "制动距离四阶段积分、MFDD 与热衰退/效能因数",
        priority: "must",
        pages: "第四章 p.9–16",
        pptDeck: "ch4",
        pptPage: 12,
        slidePages: [9, 10, 11, 12, 13, 14, 15, 16],
        pageNotes: {
          "9": "第二节过渡页：《汽车制动效能及其恒定性》。",
          "10": "制动过程四时段（必记起点！）：τ1 驾驶员反应时间（不计入课件定义的制动距离！）、τ2 = τ2'(制动系迟滞)+τ2''(制动力线性增长)、τ3 持续制动、τ4 放松制动器。",
          "11": "τ2 阶段积分推导：τ2' 内匀速 S2'=ua0·τ2'；τ2'' 内减速度线性增至 abmax，积分得 S2'' = ua0·τ2'' - (1/6)·abmax·τ2''²。",
          "12": "必背核心公式页：加上 τ3 匀减速段 S3 后合并得精确式 S = ua0(τ2'+τ2''/2) + ua0²/(2abmax) - abmax·τ2''²/24，实用近似式 S ≈ (ua0/3.6)(τ2'+τ2''/2) + ua0²/(25.92·abmax)。",
          "13": "影响制动距离三要素：起始车速 ua0（平方关系最致命！108 km/h 即 30 m/s，迟滞减 0.2s 可省 6 m）、起作用时间 τ2、最大减速度 abmax。",
          "14": "平均充分发出的减速度 MFDD = (ub²-ue²)/[25.92(se-sb)]（取 0.8ua0 到 0.1ua0 段）与制动强度 z = Fb/G = ab/g、附着系数利用率 ε = z/φp ≤ 1。",
          "15": "热衰退现象：连续下坡或反复急刹制动器飙升至 300–700℃，摩擦片摩擦系数下降、制动力矩显著衰减（对比冷车/热车刹停距离）。",
          "16": "摩擦副材料与制动效能因数 Kef = F/Fpu（重要曲线！）：增力式鼓刹 Kef 最高但曲线极陡、μ 一降制动力狂跌（热衰退最敏感）；盘式 Kef 较低但最平缓稳定且散热排水好！"
        },
        plainHtml: String.raw`
          <p><strong>算制动距离，最先要盯死“秒表从哪一毫秒按下”！（p.10–12）</strong></p>
          <p>从司机眼睛看到前车急刹，到车彻底停死，中间其实经历了四段路：</p>
          <ol>
            <li><strong>$\tau_1$ 驾驶员反应时间（$0.4\sim 1.5\,\mathrm{s}$）</strong>：大脑看清危险＋脚从油门抬到刹车踏板——<strong>注意！本课定义的“制动距离”从脚碰上踏板开始算，不含 $\tau_1$！</strong>（如果算包含反应时间的“总停车距离”，必须额外加上 $S_1 = \dfrac{u_{a0}}{3.6}\tau_1$）。</li>
            <li><strong>$\tau_2'$ 制动系纯反应时间</strong>：踩下踏板到刹车片消除间隙刚刚贴上刹车盘，车速丝毫未降，白白跑了 $v_0 \tau_2'$。</li>
            <li><strong>$\tau_2''$ 制动力增长时间</strong>：刹车油压爬升，减速度从 $0$ 线性涨到最大 $a_{b\max}$。这期间车已经开始减速了，相当于以半程满速加匀减速走过。</li>
            <li><strong>$\tau_3$ 持续制动时间</strong>：稳稳按最大减速度 $a_{b\max}$ 一直刹到 $0$。</li>
          </ol>
          <p>把 $\tau_2', \tau_2'', \tau_3$ 三段微积分合在一起，奇特的化简出现了：<strong>整个增长时间 $\tau_2''$ 刚好只等效于多跑了半段匀速 $\frac{1}{2}\tau_2''$</strong>（外加一个微乎其微的高阶小项 $-\frac{1}{24}a_{b\max}\tau_2''^2$）！所以记忆极度丝滑：<strong>$S \approx \dfrac{u_{a0}}{3.6}\left(\tau_2' + \dfrac{\tau_2''}{2}\right) + \dfrac{u_{a0}^2}{25.92\,a_{b\max}}$</strong>！</p>
          <p><strong>为什么现在乘用车全换盘式刹车、淘汰了老式自增力鼓刹？（p.16）</strong><br/>看 p.16 右下角的 <strong>制动效能因数 $K_{ef} = F/F_{pu}$ 随摩擦系数 $\mu$ 变化曲线</strong>：自增力鼓刹靠蹄块“自楔入”把推力放大了好多倍，冷车轻轻一踩就很猛；<strong>可这是一把双刃剑</strong>——它的 $K_{ef}\text{–}\mu$ 曲线陡得像悬崖！一旦长下坡过热导致摩擦系数 $\mu$ 稍微跌一点，自增力鼓刹的 $K_{ef}$ 瞬间断崖暴跌，刹车突然变空！而<strong>盘式制动器</strong>没有自增力，曲线平缓得像一条直线，$\mu$ 波动时制动力掉得很温柔，加上敞开散热快、甩水快，抗热衰退和抗水衰退能力碾压鼓刹！</p>
        `,
        methodHtml: String.raw`
          <p><strong>制动距离精确式与实用式（$u_{a0}$ 用 $\mathrm{km/h}$，$v_0 = u_{a0}/3.6$ 用 $\mathrm{m/s}$）：</strong></p>
          <p>$$S = v_0\left(\tau_2' + \frac{\tau_2''}{2}\right) + \frac{v_0^2}{2 a_{b\max}} - \frac{a_{b\max}\tau_2''^2}{24} \approx \frac{u_{a0}}{3.6}\left(\tau_2' + \frac{\tau_2''}{2}\right) + \frac{u_{a0}^2}{25.92\,a_{b\max}}$$</p>
          <p><strong>MFDD 与制动强度 $z$（p.14）：</strong></p>
          <p>$$\mathrm{MFDD} = \frac{u_b^2 - u_e^2}{25.92\,(s_e - s_b)} \quad (u_b = 0.8 u_{a0},\; u_e = 0.1 u_{a0}), \qquad z = \frac{F_b}{G} = \frac{a_b}{g}$$</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>制动距离 vs 总停车距离</strong>：看清题目是否要求计入驾驶员反应时间 $\tau_1$！标准定义“制动距离”只含 $\tau_2 + \tau_3$，不含 $\tau_1$。</li>
            <li><strong>单位换算勘误防范</strong>：$108\,\mathrm{km/h} = 108/3.6 = 30\,\mathrm{m/s}$（不是 $36\,\mathrm{m/s}$！）；$25.92 = 2 \times 3.6^2$，只有在 $u_{a0}$ 用 $\mathrm{km/h}$ 时才能除 $25.92$！</li>
            <li><strong>自增力 ≠ 抗热衰退更好（11/4 易误解点）</strong>：鼓刹自增力提高的是“单位推力的放大倍数 $K_{ef}$”，恰恰因为放大倍数的斜率太陡，它对 $\mu$ 下降的<strong>敏感度最高、抗热衰退最差</strong>！</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch4_p010.jpg", caption: "第四章 p.10 制动过程四时段划分" },
          { src: "assets/slides/ch4_p012.jpg", caption: "第四章 p.12 制动距离完整公式推导" },
          { src: "assets/slides/ch4_p014.jpg", caption: "第四章 p.14 MFDD 与制动强度 z 定义" },
          { src: "assets/slides/ch4_p016.jpg", caption: "第四章 p.16 鼓式与盘式制动效能因数 Kef 曲线" }
        ]
      }
    ]
  },
  {
    id: "sec-4-2",
    chapter: "ch4",
    shortTitle: "4.2 制动方向稳定性",
    title: "第四章 4.2 制动跑偏、前轮先抱死 vs 后轮先抱死受力分析",
    summary: "老师 11/04 明确要求必须会画 p.21 受力图！彻底吃透为何“前轮先抱死稳定但失转向，后轮先抱死极其危险会甩尾调头”。",
    pptLabel: "4 汽车的制动性.pdf（p.17–24）",
    replayLabel: "11/04 00:55–01:28",
    defaultDeck: "ch4",
    defaultPage: 21,
    topics: [
      {
        id: "t-4-stab",
        title: "制动跑偏成因与前/后轮先抱死的受力图及稳定性机制",
        priority: "must",
        pages: "第四章 p.17–24",
        pptDeck: "ch4",
        pptPage: 21,
        slidePages: [17, 18, 19, 20, 21, 22, 23, 24],
        pageNotes: {
          "17": "第三节过渡页：《汽车制动时的方向稳定性》。",
          "18": "方向不稳定三大表现：制动跑偏（自动偏驶）、后轴侧滑（甩尾）、前轮失去转向能力（弯道切线冲出）。",
          "19": "跑偏原因①：左右车轮制动力不等（尤其是前转向轮），不相等度 ΔFμr = (Fμb-Fμl)/Fμb×100%（前轴 ≤20%、后轴 ≤24%）；用航向角和横向位移评价。",
          "20": "跑偏原因②：制动点头时，悬架导向杆系与转向拉杆圆弧轨迹不重合发生运动干涉，迫使前轮自动偏转。",
          "21": "全章必考画图神页（老师 11/4 重点强调！）：画清①前轮先抱死（FY1≈0，离心力 Fj 反向抑制前轴侧滑→稳定但失转向）vs ②后轮先抱死（FY2≈0，离心力 Fj 同向加剧后轴侧滑→极危险甩尾！）。",
          "22": "实车试验数据验证：曲线 A（后轮抱死）车速越高横摆甩尾角急剧飙升到 180° 调头；曲线 B（前轮抱死）纵轴转角几乎为 0°。",
          "23": "第四节过渡页：《制动力分配及其调节》。",
          "24": "制动过程三种抱死顺序对比汇总：I 前先抱（稳定但失转向、附着未用足）；II 后先抱（极危险甩尾、附着率低）；III 同时抱（避开甩尾、附着利用较好）。"
        },
        plainHtml: String.raw`
          <p><strong>为什么同样是轮胎抱死，前轮先抱死还能勉强走直线，后轮先抱死却会像陀螺一样瞬间 180° 甩尾调头？（p.21 受力图，老师 11/4 明确要求会画会讲！）</strong></p>
          <p>牢记第一章学过的铁律：<strong>轮胎一旦抱死（$S_b = 100\%$），它的侧向附着能力立刻暴跌到几乎为零（$F_Y \approx 0$）</strong>，变成两块毫无侧向抓地力的肥皂！现在假设汽车正高速直线急刹，突然吹来一阵微弱的侧风（向左推了一下车身）：</p>
          <ul>
            <li><strong>情景 ①：前轮抱死、后轮还在滚（$F_{Y1} \approx 0$，后轮仍有抓地力 $F_{Y2}$）</strong><br/>前轮没了侧向力，车头稍微向左歪了一点，但后轮牢牢抓地。此时车辆绕后轴延长线上的瞬心 $O$ 向左微微偏转，于是质心产生一个<strong>向右的惯性离心力 $F_j$</strong>！看方向：前轴想往左溜，可 $F_j$ 拼命把车往<strong>右</strong>拽回来——<strong>$F_j$ 与前轴侧滑方向相反（负反馈）</strong>！所以扰动会自动平息，车身稳稳沿着原来方向（或弯道切线）滑出去——代价是<strong>方向盘怎么打都没用（失去转向能力）</strong>。</li>
            <li><strong>情景 ②：后轮抱死、前轮还在滚（$F_{Y2} \approx 0$，前轮仍有抓地力 $F_{Y1}$）</strong><br/>后轮变成了肥皂，小侧风一推，车屁股往右微微一滑，而前轮还死死抓着地当支点！车身立刻绕前轴延长线上的瞬心 $O$ 顺时针偏转，质心产生的惯性离心力 $F_j$ 也正好指向<strong>右方</strong>！看方向：车屁股往右甩，$F_j$ 还在火上浇油把车屁股更狠地往<strong>右</strong>推——<strong>$F_j$ 与后轴侧滑方向相同（正反馈自激！）</strong>！只要车速够快，半秒钟就能甩成 180° 大调头！</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>考场画 p.21 受力图 4 步拿满分模板：</strong></p>
          <ol>
            <li>画两辆俯视简图汽车（左：前轮抱死；右：后轮抱死），标出四轮地面制动力 $F_{xb1}, F_{xb2}$；</li>
            <li>抱死轴标 <strong>$F_{Y1}\approx 0$</strong>（左图）或 <strong>$F_{Y2}\approx 0$</strong>（右图），未抱死轴画侧向约束力 $F_{Y2}$（或 $F_{Y1}$）；</li>
            <li>画瞬时转动中心 $O$ 与弯曲的轨迹虚线，在质心处沿曲率半径向外画出<strong>惯性离心力 $F_j$</strong>；</li>
            <li>点题收尾：左图 $F_j$ 与前轴偏滑方向<strong>相反</strong> → 抑制侧滑（<strong>稳定工况，但丧失转向能力</strong>）；右图 $F_j$ 与后轴偏滑方向<strong>相同</strong> → 加剧甩尾（<strong>极不稳定危险工况</strong>）！</li>
          </ol>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>“前轮先抱死稳定”绝不等于“安全理想”</strong>：它只是相对于“后轮先抱死甩尾”的横摆稳定性而言；在弯道上失去转向能力直接冲出悬崖同样致命，所以现代车必须靠 ABS 让前后轮都尽量不抱死。</li>
            <li><strong>左右不等（跑偏）≠ 前后失配（甩尾）</strong>：跑偏的根源是左右轮制动力不对称（及悬架转向干涉），甩尾的根源是前后轴制动力分配不当导致后轮先抱死，答题千万别混为一谈！</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-11-04 79:18–79:51；81:48–81:55",
            tag: "必考画图分析",
            text: "p.21 前轮抱死与后轮抱死的受力分析图必须自己会画，说清瞬心、侧向力为零的轴以及离心力 $F_j$ 是阻止还是加剧侧滑，绝不能只背一句结论。"
          }
        ],
        figures: [
          { src: "assets/slides/ch4_p019.jpg", caption: "第四章 p.19 制动跑偏与左右不相等度" },
          { src: "assets/slides/ch4_p021.jpg", caption: "第四章 p.21 前轮先抱死 vs 后轮先抱死受力神图" },
          { src: "assets/slides/ch4_p024.jpg", caption: "第四章 p.24 三种抱死顺序对比" }
        ],
        quizIds: ["q4-4"]
      }
    ]
  },
  {
    id: "sec-4-3",
    chapter: "ch4",
    shortTitle: "4.3 I/β/f/r 线与制动过程",
    title: "第四章 4.3 理想制动力分配 I 曲线、同步附着系数与 f/r 线制动过程分析",
    summary: "第四章绝对王牌大题（老师 11/09 反复强调考！）：完整打通制动载荷转移、I 曲线画法与偏移、同步附着系数 φ0、f/r 线组推导及不同 φ 路面的全过程追踪（作业第2题）。",
    pptLabel: "4 汽车的制动性.pdf（p.25–39）",
    replayLabel: "11/09 全讲 00:00–90:00",
    defaultDeck: "ch4",
    defaultPage: 37,
    topics: [
      {
        id: "t-4-icurve",
        title: "制动载荷转移、理想分配 I 曲线、β 线与同步附着系数 φ0",
        priority: "must",
        pages: "第四章 p.25–31",
        pptDeck: "ch4",
        pptPage: 28,
        slidePages: [25, 26, 27, 28, 29, 30, 31],
        pageNotes: {
          "25": "制动载荷转移核心式（刹车点头：前轴增载、后轴减载！）：FZ1 = G(b + z·hg)/L，FZ2 = G(a - z·hg)/L；前后全抱死时 z = φ。",
          "26": "理想制动力分配 I 曲线定义：在任意附着系数 φ 的路面上都使前后轮同时抱死的 (Fμ1, Fμ2) 关系，满足 Fμ1+Fμ2=φG 且 Fμ1/Fμ2 = (b+φhg)/(a-φhg)。",
          "27": "解析法消去 φ 得到 I 曲线显式方程 Fμ2 = (1/2)[(G/hg)√(b² + 4hgL·Fμ1/G) - Gb/hg - 2Fμ1]；算图更推荐直接用参数式代入 φ 描点！",
          "28": "图解法画 I 曲线（作业第2题必用！）：先画等减速度 45° 斜线组 Fμ1+Fμ2 = φG，再画载荷比射线组 Fμ1/Fμ2 = (b+φhg)/(a-φhg)，对应同一 φ 的交点连线即 I 曲线！",
          "29": "质心与轴距变化对 I 曲线的影响（高频思考题！）：重心变高→I 曲线下弯（前需更大比例）；重心后移→I 曲线上抬；轴距变长（a/b 不变）→载荷转移减弱、I 曲线上抬。",
          "30": "固定分配系数 β = Fμ1/(Fμ1+Fμ2)：大多数两轴车前后制动力比例恒定，在 (Fμ1, Fμ2) 图上是过原点的直线 Fμ2 = [(1-β)/β]·Fμ1（斜率 tanθ = (1-β)/β）。",
          "31": "同步附着系数 φ0 = (Lβ - b)/hg：β 线与 I 曲线交点对应的附着系数，仅由汽车自身结构参数决定（空满载不同！）；在此路面上前后轮恰好同时抱死。"
        },
        plainHtml: String.raw`
          <p><strong>踩刹车时汽车会往前“点头”</strong>：前轴被狠狠往下压（增载 $+G z h_g/L$），后轴被往上掀轻（减载 $-G z h_g/L$），减速度 $z$ 越大，前轴越重、后轴越轻！这就带来了一个头疼的工程矛盾：</p>
          <ul>
            <li>要想在<strong>任何路面 $\varphi$</strong> 上都让前后轮<strong>同时达到附着极限（既不甩尾又把附着力用满）</strong>，前后刹车分配比例就不能死板不变，必须随着减速度加大，把越来越多的制动力挪给前轮！把每个 $\varphi$ 对应的理想 $(F_{\mu 1}, F_{\mu 2})$ 连起来，就是向上凸起的弧线——<strong>理想制动力分配曲线（I 曲线）</strong>！</li>
            <li>可是普通汽车的液压制动系统，前后轮缸尺寸一旦出厂就固定死了，前制动力占总制动力的比例 <strong>$\beta = F_{\mu 1}/(F_{\mu 1}+F_{\mu 2})$ 是个常数</strong>！画在图上是一条过原点的死板斜直线（<strong>$\beta$ 线</strong>）。</li>
            <li>一条直线（$\beta$ 线）和一条弧线（I 曲线）在第一象限除了原点，<strong>最多只能交在一个独一无二的点</strong>！那个交点对应的附着系数就叫<strong>同步附着系数 $\varphi_0 = \dfrac{L\beta - b}{h_g}$</strong>——它就像这辆车的“天选路面”，只有恰好开在 $\varphi = \varphi_0$ 的路面上，这辆固定分配的车才能完美实现前后轮同时抱死！</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>必背四连核心公式（p.25–31）：</strong></p>
          <p>$$F_{z1} = \frac{G}{L}(b + z h_g), \qquad F_{z2} = \frac{G}{L}(a - z h_g)$$</p>
          <p>$$I\text{ 曲线参数式：}\quad F_{\mu 1}(\varphi) = \frac{\varphi G}{L}(b + \varphi h_g), \qquad F_{\mu 2}(\varphi) = \frac{\varphi G}{L}(a - \varphi h_g)$$</p>
          <p>$$\beta\text{ 线：}\quad \beta = \frac{F_{\mu 1}}{F_{\mu 1}+F_{\mu 2}}, \quad F_{\mu 2} = \frac{1-\beta}{\beta}F_{\mu 1}; \qquad \text{同步附着系数：}\quad \varphi_0 = \frac{L\beta - b}{h_g}$$</p>
          <p><strong>质心/轴距改变对 I 曲线形状的影响（p.29 速记）：</strong>看理想比值 $\dfrac{F_{\mu 1}}{F_{\mu 2}} = \dfrac{b + \varphi h_g}{a - \varphi h_g}$——凡是让载荷转移加剧或质心前移的（<strong>$h_g\uparrow$、质心前移、轴距 $L\downarrow$</strong>），前轴所需占比更大，<strong>I 曲线向右下压低</strong>；反之（<strong>质心后移、满载通常质心后移且变高需具体算、轴距 $L\uparrow$</strong>）I 曲线向上抬升。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>$\varphi_0$ 是车的属性，不是路的属性！</strong>：只要车的结构参数 $L, b, h_g, \beta$ 确定，$\varphi_0$ 就确定了；但<strong>同一辆车空载和满载的 $b, h_g$ 不同，所以空载 $\varphi_0$ 与满载 $\varphi_0$ 不同</strong>（看 p.31 图：通常空载 $\varphi_0$ 更小、满载 $\varphi_0$ 更大！）。</li>
            <li><strong>画 I 曲线别死磕根号显式方程！</strong>：考试或作业画 I 曲线，直接取 $\varphi = 0.2, 0.4, 0.6, 0.8$ 代入<strong>参数式</strong> $F_{\mu 1}(\varphi), F_{\mu 2}(\varphi)$ 算出 4 个坐标点光滑一连，10 秒搞定又绝不出错！</li>
            <li><strong>刹车点头方向与加速相反</strong>：制动是 $b + z h_g$（前增）、$a - z h_g$（后减），千万别和第二章加速时的 $b - q h_g$ 写反符号！</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch4_p025.jpg", caption: "第四章 p.25 制动时前后轴动态法向载荷" },
          { src: "assets/slides/ch4_p027.jpg", caption: "第四章 p.27 解析法推导 I 曲线" },
          { src: "assets/slides/ch4_p028.jpg", caption: "第四章 p.28 图解法作 I 曲线" },
          { src: "assets/slides/ch4_p029.jpg", caption: "第四章 p.29 重心与轴距变化对 I 曲线的影响" },
          { src: "assets/slides/ch4_p031.jpg", caption: "第四章 p.31 β 线与同步附着系数 φ0（空满载对比）" }
        ]
      },
      {
        id: "t-4-process",
        title: "f 线组、r 线组与固定 β 汽车在任意 φ 路面的全过程分析",
        priority: "must",
        pages: "第四章 p.32–39",
        pptDeck: "ch4",
        pptPage: 37,
        slidePages: [32, 33, 34, 35, 36, 37, 38, 39],
        pageNotes: {
          "32": "f 线组推导（只前轮抱死、后轮未抱死）：Fxb2 = [(L-φhg)/(φhg)]·Fxb1 - Gb/hg；对所有 φ 都过负纵轴定点 (0, -Gb/hg)，斜率为正！",
          "33": "r 线组推导（只后轮抱死、前轮未抱死）：Fxb2 = [-φhg/(L+φhg)]·Fxb1 + φGa/(L+φhg)；对所有 φ 都过正横轴定点 (Ga/hg, 0)，斜率为负！",
          "34": "f 线物理意义深解：横轴截距 φGb/(L-φhg) 是后轮管路失效仅前轮抱死的制动力；斜率为正因为后轮加力 → 整车减速度增 → 载荷更前移 → 已抱死的前轮附着力也跟着水涨船高！",
          "35": "r 线物理意义深解：纵轴截距 φGa/(L+φhg) 是前轮管路失效仅后轮抱死的制动力；斜率为负因为前轮加力 → 减速度增 → 后轴更轻 → 已抱死的后轮附着力反而越降越低！",
          "36": "四线合一总图（I 曲线 + β 线 + f 线组 + r 线组）：一切制动过程判断全看路面 φ 和同步附着系数 φ0 的大小关系！",
          "37": "必考模板①（φ < φ0，前轮先抱死！）：沿 β 线 → 交 f 线于 A（前先抱）→ 沿 f 线右上方爬到与 r 线/I 曲线交点 A''（两轮全抱），制动器力在 β 线 A' 点！",
          "38": "必考模板②（φ > φ0，后轮先抱死！）：沿 β 线 → 交 r 线于 B（后先抱，危险！）→ 沿 r 线向右下走到与 f 线/I 曲线交点 B''（两轮全抱），制动器力在 β 线 B' 点！",
          "39": "黄金铁律总表：φ < φ0（β 线在 I 曲线下方）→ 前先抱；φ > φ0（β 线在 I 曲线上方）→ 后先抱；φ = φ0 → 同时抱；只要 φ ≠ φ0，不抱死最大制动强度必小于 φ！"
        },
        plainHtml: String.raw`
          <p><strong>这是第四章分值最重、也是最容易让你考场惊呼“太爽了”的模块（老师 11/9 反复点名必考！）。用故事讲一遍，包你永久不忘：</strong></p>
          <p>先彻底秒懂 <strong>$f$ 线（只前轮抱死）为什么往右上翘、$r$ 线（只后轮抱死）为什么往右下掉</strong>：</p>
          <ul>
            <li><strong>$f$ 线（front locked，只前轮抱死）</strong>：前轮已经锁死了，可司机脚还没松，继续猛踩刹车 → 还没抱死的<strong>后轮</strong>制动力 $F_{xb2}$ 继续涨 → 整车减速度飙高、车头点得更低 → 压在前轮上的重量 $F_{z1}$ 变得更重 → 锁死的前轮所能抓出来的地面制动力 $F_{xb1} = \varphi F_{z1}$ 竟然也跟着<strong>水涨船高</strong>！所以 $f$ 线是<strong>斜率为正、向右上爬坡</strong>的直线，全部发源于定点 $(0, -Gb/h_g)$！</li>
            <li><strong>$r$ 线（rear locked，只后轮抱死）</strong>：后轮已经锁死了，司机继续猛踩刹车 → 还没抱死的<strong>前轮</strong>制动力 $F_{xb1}$ 继续涨 → 整车减速度飙高、车屁股翘得更高 → 压在后轮上的重量 $F_{z2}$ 越来越轻 → 锁死的后轮能抓出来的地面制动力 $F_{xb2} = \varphi F_{z2}$ 反而<strong>越踩越小</strong>！所以 $r$ 线是<strong>斜率为负、向右下俯冲</strong>的直线，全部指向定点 $(Ga/h_g, 0)$！</li>
          </ul>
          <p><strong>现在给一条固定 $\beta$ 线和一块路面 $\varphi$，只需 3 秒走完整个刹车电影（记住“低附前先抱、高附后先抱”）：</strong></p>
          <ol>
            <li><strong>当 $\varphi < \varphi_0$（路面比同步附着滑，此时 $\beta$ 线在 I 曲线下面，前轮分担相对偏多）</strong>：
              踏板刚踩下，前后都没抱死，地面制动力乖乖沿着 <strong>$\beta$ 线</strong>从原点往右上走 → 率先一头撞上该 $\varphi$ 的 <strong>$f$ 线于 $A$ 点（前轮先抱死！）</strong> → 继续踩，前轮已经跟不上制动器加压了，地面真实制动力拐弯<strong>沿着 $f$ 线向右上爬升</strong>（而此时制动器制动力仍在 $\beta$ 线上往右上走） → 爬到 $f$ 线与 I 曲线交点 <strong>$A''$ 点时，后轮也终于抱死</strong>（此时对应的制动器制动力在 $\beta$ 线上与 $A''$ 同纵坐标的 <strong>$A'$ 点</strong>），此后继续死踩，地面制动力停死在 $A''$ 不再增加！</li>
            <li><strong>当 $\varphi > \varphi_0$（路面比同步附着干，此时 $\beta$ 线在 I 曲线上面，后轮分担相对偏多）</strong>：
              沿着 <strong>$\beta$ 线</strong>往右上走 → 率先撞上该 $\varphi$ 的 <strong>$r$ 线于 $B$ 点（后轮先抱死，极易甩尾！）</strong> → 继续踩，后轮抱死减载，地面真实制动力急转弯<strong>沿着 $r$ 线向右下走</strong> → 走到 $r$ 线与 I 曲线交点 <strong>$B''$ 点时，前轮也抱死</strong>（对应制动器制动力在 $\beta$ 线上与 $B''$ 同横坐标的 <strong>$B'$ 点</strong>），此后停死在 $B''$！</li>
          </ol>
        `,
        methodHtml: String.raw`
          <p><strong>$f$ 线与 $r$ 线标准方程与关键特征点（p.32–33）：</strong></p>
          <table class="nice-table">
            <thead><tr><th>曲线</th><th>物理状态</th><th>方程</th><th>公共定点</th><th>坐标轴截距物理意义</th></tr></thead>
            <tbody>
              <tr><td><strong>$f$ 线</strong></td><td>仅前轮抱死</td><td>$F_{xb2} = \dfrac{L - \varphi h_g}{\varphi h_g}F_{xb1} - \dfrac{G b}{h_g}$</td><td>$(0,\; -Gb/h_g)$</td><td>横轴截距 $\dfrac{\varphi G b}{L - \varphi h_g}$：后轮管路失效仅前轮抱死</td></tr>
              <tr><td><strong>$r$ 线</strong></td><td>仅后轮抱死</td><td>$F_{xb2} = -\dfrac{\varphi h_g}{L + \varphi h_g}F_{xb1} + \dfrac{\varphi G a}{L + \varphi h_g}$</td><td>$(Ga/h_g,\; 0)$</td><td>纵轴截距 $\dfrac{\varphi G a}{L + \varphi h_g}$：前轮管路失效仅后轮抱死</td></tr>
            </tbody>
          </table>
          <p><strong>快速作图神技</strong>：给定一个 $\varphi$，根本不用背复杂斜率！先算出该 $\varphi$ 在 I 曲线上的交点 $P(\varphi) = (F_{\mu 1}(\varphi), F_{\mu 2}(\varphi))$——把 $P(\varphi)$ 和定点 $(0, -Gb/h_g)$ 连起来就是 <strong>$f$ 线</strong>；把 $P(\varphi)$ 和定点 $(Ga/h_g, 0)$ 连起来就是 <strong>$r$ 线</strong>！两条直线各用两点一画，30 秒精准无误！</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>千万别把 $\varphi < \varphi_0$ 和 $\varphi > \varphi_0$ 的抱死顺序记反！（老师 11/9 严厉提醒）</strong>：
              <ul>
                <li><strong>$\varphi < \varphi_0$ → 前轮先抱死</strong>（记忆法：冰面 $\varphi$ 很小，刹车点头很轻，前轮没增载多少，偏大的前制动器率先把前轮锁死！）；</li>
                <li><strong>$\varphi > \varphi_0$ → 后轮先抱死</strong>（记忆法：干沥青 $\varphi$ 很大，狠刹点头剧烈，后轮几乎翘空失重，率先被锁死！）。</li>
              </ul>
            </li>
            <li><strong>只画物理有效段</strong>：$f$ 线只在第一象限且 I 曲线下方有物理意义（$F_{xb2} < 0$ 是驱动力无意义）；$r$ 线只在 I 曲线上方有物理意义。</li>
            <li><strong>区分 $A''/B''$（地面制动力终点）与 $A'/B'$（制动器制动力对应点）</strong>：$A'$ 与 $A''$ <strong>纵坐标 $F_{\mu 2}=F_{xb2}$ 相等</strong>（因为后轮刚抱死前始终有 $F_{xb2}=F_{\mu 2}$）；$B'$ 与 $B''$ <strong>横坐标 $F_{\mu 1}=F_{xb1}$ 相等</strong>（因为前轮刚抱死前始终有 $F_{xb1}=F_{\mu 1}$）！</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-11-09 75:59–76:30；81:44–81:58；86:08–86:50",
            tag: "反复考查核心大题",
            text: "固定制动力分配系数汽车在不同附着路面上的制动过程分析（I 曲线、β 线、f 线、r 线及各拐点物理含义）是历年反复考查的大题，必须能准确画出全过程并讲清抱死顺序，绝不可写反。"
          }
        ],
        figures: [
          { src: "assets/slides/ch4_p032.jpg", caption: "第四章 p.32 f 线组方程与公共定点" },
          { src: "assets/slides/ch4_p033.jpg", caption: "第四章 p.33 r 线组方程与公共定点" },
          { src: "assets/slides/ch4_p037.jpg", caption: "第四章 p.37 φ < φ0 前轮先抱死制动过程" },
          { src: "assets/slides/ch4_p038.jpg", caption: "第四章 p.38 φ > φ0 后轮先抱死制动过程" },
          { src: "../配图/第4章作业_第二题制动过程.png", caption: "第4章作业第2题实画示范：φ=0.25 与 φ=0.75 制动全过程" }
        ],
        quizIds: ["q4-2"]
      }
    ]
  },
  {
    id: "sec-4-4",
    chapter: "ch4",
    shortTitle: "4.4 利用附着系数与制动效率",
    title: "第四章 4.4 利用附着系数、不抱死最大制动强度与制动效率",
    summary: "掌握任意制动强度 z 下前后轴利用附着系数 φf、φr 的推导，熟算不抱死最大制动强度 zmax、制动效率 E 及前后管路失效工况（作业第3题）。",
    pptLabel: "4 汽车的制动性.pdf（p.40–44）",
    replayLabel: "11/09 86:50–93:00 · 11/16 00:00–00:35",
    defaultDeck: "ch4",
    defaultPage: 43,
    topics: [
      {
        id: "t-4-eff",
        title: "利用附着系数 φf/φr、最大不抱死制动强度 zmax 与管路失效",
        priority: "must",
        pages: "第四章 p.40–44",
        pptDeck: "ch4",
        pptPage: 43,
        slidePages: [40, 41, 42, 43, 44],
        pageNotes: {
          "40": "工程安全设计出发点：以“即将出现车轮抱死、但尚无任何车轮抱死”时的最大制动强度作为极限安全指标；除 φ=φ0 外必有 z < φ。",
          "41": "利用附着系数定义 φi = Fxbi / Fzi（达到制动强度 z 且不抱死所需最小路面附着系数）及典型曲线（含 ECE 法规限制区：要求前轴 φf 位于后轴 φr 上方以保证前先抱！）。",
          "42": "前后轴利用附着系数显式公式：φf = βz / [(b+zhg)/L]，φr = (1-β)z / [(a-zhg)/L]；两条曲线交点正位于 φf = φr = z = φ0！",
          "43": "高频必背计算页（作业第3题直接用！）：不抱死最大制动强度 zmax（φ<φ0 用 zf，φ>φ0 用 zr）及前管路失效（β=0）与后管路失效（β=1）的精确公式。",
          "44": "制动效率 E = zmax / φ（≤100%）：前轮先抱死 Ef = (b/L)/(β - φ·hg/L)，后轮先抱死 Er = (a/L)/[(1-β) + φ·hg/L]；曲线在 φ = φ0 处达到唯一尖峰 100%！"
        },
        plainHtml: String.raw`
          <p>上一节是拿“两轴制动力平面”看全过程；这一节（p.40–44）换了一个更贴近法规和计算大题的视角——<strong>假如我不允许任何一个车轮抱死，在这块路面 $\varphi$ 上最多能刹出多大的减速度 $z_{\max}$？我把路面附着潜力浪费了多少？</strong></p>
          <ul>
            <li><strong>利用附着系数 $\varphi_f(z), \varphi_r(z)$</strong>：就是第一章“附着率”在刹车上的双胞胎！代表为了产生制动强度 $z$ 且该轴不抱死，前轴/后轴各自向路面索要的“最低附着系数账单”。两轴都不抱死，就要求路面存款必须同时够付两张账单：<strong>$\varphi \ge \max(\varphi_f, \varphi_r)$</strong>！</li>
            <li><strong>谁的曲线在上面，谁就先抱死！</strong>看 p.41 的 $\varphi\text{–}z$ 图：在 $z < \varphi_0$ 区间，$\varphi_f$ 曲线在 $\varphi_r$ 上面 → 前轴先喊“不够用” → 前轮先抱死；过了交点 $\varphi_0$ 进入 $z > \varphi_0$ 区间，$\varphi_r$ 曲线反超跑到上面 → 后轮先抱死！所以 ECE 欧洲法规硬性要求：在常用制动强度区，<strong>前轴利用附着系数曲线必须压在后轴曲线上方</strong>，绝不允许后轮先抱死甩尾！</li>
            <li><strong>制动效率 $E = z_{\max}/\varphi$</strong>：衡量你在“坚决不抱死”的前提下，到底榨出了路面附着能力的百分之几！只有在天选路面 $\varphi = \varphi_0$ 时两轮同步触顶，$E = 100\%$；偏离 $\varphi_0$ 越远，一轴刚抱死时另一轴还闲着，$E$ 就越低（看 p.44 的尖顶折线图）！</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>利用附着系数（已知 $z$ 求所需最小 $\varphi$）：</strong></p>
          <p>$$\varphi_f(z) = \frac{\beta z L}{b + z h_g}, \qquad \varphi_r(z) = \frac{(1 - \beta) z L}{a - z h_g}$$</p>
          <p><strong>车轮不抱死的最大制动强度 $z_{\max}$ 与制动效率 $E$（作业第 3 题核心公式！）：</strong></p>
          <table class="nice-table">
            <thead><tr><th>工况判别</th><th>不抱死最大制动强度 $z_{\max}$</th><th>制动效率 $E = z_{\max}/\varphi$</th></tr></thead>
            <tbody>
              <tr><td>$\varphi < \varphi_0$（前轮先抱死）</td><td>$z_{\max} = \dfrac{b\varphi}{L\beta - \varphi h_g}$</td><td>$E_f = \dfrac{b/L}{\beta - \varphi h_g/L}$</td></tr>
              <tr><td>$\varphi > \varphi_0$（后轮先抱死）</td><td>$z_{\max} = \dfrac{a\varphi}{L(1-\beta) + \varphi h_g}$</td><td>$E_r = \dfrac{a/L}{(1-\beta) + \varphi h_g/L}$</td></tr>
              <tr><td><strong>前轮管路失效（$\beta = 0$，仅后轮制动）</strong></td><td>$z_{\max} = \dfrac{a\varphi}{L + \varphi h_g}$</td><td>$E = \dfrac{a}{L + \varphi h_g}$</td></tr>
              <tr><td><strong>后轮管路失效（$\beta = 1$，仅前轮制动）</strong></td><td>$z_{\max} = \dfrac{b\varphi}{L - \varphi h_g}$</td><td>$E = \dfrac{b}{L - \varphi h_g}$</td></tr>
            </tbody>
          </table>
          <p><strong>万能解题 3 步法</strong>：① 先算 $\varphi_0 = (L\beta - b)/h_g$（空载、满载分开算！）；② 比较给定路面 $\varphi$ 与 $\varphi_0$ 定先抱死轴；③ 代入对应公式求 $z_{\max}$、最大减速度 $a_{b\max} = z_{\max}g$ 与 $E = z_{\max}/\varphi$。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>制动效率 $E$ ≠ 制动器机械效率！</strong>：$E = z_{\max}/\varphi$ 衡量的是不抱死前提下对<strong>路面附着条件的利用程度</strong>，最高 100% 出现在 $\varphi = \varphi_0$。</li>
            <li><strong>双回路管路失效秒记</strong>：前回路失效就把 $\beta=0$ 代入后轮公式，后回路失效就把 $\beta=1$ 代入前轮公式——千万别死背成两套毫不相干的新公式！顺带注意：<strong>因为刹车时前轴增载、后轴减载，后回路失效（仅剩前刹）时剩余制动强度远高于前回路失效（仅剩后刹）！</strong></li>
            <li><strong>空载/满载要重算全套参数</strong>：满载变空载不只是 $G$ 变了，$a, b, h_g$ 全变了，$\varphi_0$ 也会大变！作业第 3 题正是对比空载和满载。</li>
            <li><strong>检查分母正负</strong>：若极端参数下 $L\beta - \varphi h_g \le 0$，说明前轴不会先抱死，不可拿负的 $z_f$ 去比较。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-11-16 开场",
            tag: "综合大题串讲",
            text: "完整分析不同附着路面上的制动过程时，要把同步附着系数 $\varphi_0$、抱死顺序、利用附着系数 $\varphi_f/\varphi_r$ 与制动效率 $E$ 串在一起形成闭环。"
          }
        ],
        figures: [
          { src: "assets/slides/ch4_p041.jpg", caption: "第四章 p.41 利用附着系数曲线与 ECE 法规区" },
          { src: "assets/slides/ch4_p042.jpg", caption: "第四章 p.42 前后轴利用附着系数公式" },
          { src: "assets/slides/ch4_p043.jpg", caption: "第四章 p.43 最大制动强度 zmax 与管路失效公式" },
          { src: "assets/slides/ch4_p044.jpg", caption: "第四章 p.44 制动效率 Ef、Er 尖峰曲线" }
        ],
        quizIds: ["q4-3"]
      }
    ]
  }
);
