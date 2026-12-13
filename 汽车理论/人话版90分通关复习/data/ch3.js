window.VEH_DATA.sections.push(
  {
    id: "sec-3-1",
    chapter: "ch3",
    shortTitle: "3.1 经济性指标与油耗计算",
    title: "第三章 3.1 燃油/电能经济性指标、等速/循环油耗与液力传动油耗计算",
    summary: "分清消耗量与经济性的倒数关系、学会混合工况调和平均，掌握等速/加速/减速/怠速循环油耗公式，以及老师明确考过的液力变矩器油耗 5 步图解法（作业第1–2题）。",
    pptLabel: "3 汽车的经济性及参数匹配.pdf（p.1–19）",
    replayLabel: "10/21 00:20–01:30 · 10/26 00:00–00:55",
    defaultDeck: "ch3",
    defaultPage: 15,
    topics: [
      {
        id: "t-3-index",
        title: "经济性指标、电动车等效换算与循环测试工况",
        priority: "must",
        pages: "第三章 p.1–14",
        pptDeck: "ch3",
        pptPage: 5,
        slidePages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
        pageNotes: {
          "1": "第三章封面：《汽车的经济性及参数匹配》。",
          "2": "本章目录上：01 汽车经济性的评价和计算、02 影响因素、03 *汽车的排放性（标星自学，不考）。",
          "3": "本章目录下：04 动力装置参数的选定（功率、最小/最大传动比、挡数分配与 C 曲线）。",
          "4": "第一节过渡页：《汽车经济性的评价和计算》。",
          "5": "内燃机三大指标：百公里油耗 L/100km（越小越好）、单位运输工作量油耗 L/(100t·km)、经济性因数 km/L 或 US mpg（越大越好，Q100 = 235.2 / mpg）。",
          "6": "电动汽车经济性指标：百公里电耗 kWh/100km；与汽油低热值 34.2 MJ/L = 9.5 kWh/L 折算等效油耗 Qeq = E100 / 9.5。",
          "7": "等速百公里油耗曲线：水平好路最高挡匀速测出各车速油耗（轿车半载、货车满载），连成典型的“U 形 / 鱼钩形”曲线。",
          "8": "循环行驶试验工况（底盘测功机）：克服等速测不出频繁加减速和怠速的缺陷，具有不受气候影响、可重复、便测排放等四大优势。",
          "9": "欧洲 ECE 混合油耗：按 L/100km（消耗量）直接算术加权 1/3 ECE + 1/3 90km/h + 1/3 120km/h。",
          "10": "美国 EPA 综合燃油经济性（重点！）：对 mpg/km/L（经济性）必须用调和平均 1 / (0.55/E城市 + 0.45/E公路)，绝不可算术平均！",
          "11": "EPA 典型车型城市/公路百公里油耗对照表（略读了解量级）。",
          "12": "中国早期车型油耗对比与商用车六工况/城市客车四工况示意（排量大、自重大、城市工况、自动挡通常油耗更高）。",
          "13": "历史参考：2004 年国家乘用车燃料消耗量限值表（按整备质量分档，略读了解）。",
          "14": "历史参考：GB 19233—2003 碳平衡法（通过排气管 HC、CO、CO2 排放反推油耗，了解原理即可）。"
        },
        plainHtml: String.raw`
          <p><strong>第一条必须刻进 DNA 的直觉：“油耗”和“经济性”互为倒数，千万别搞反增减和平均方式！</strong></p>
          <ul>
            <li><strong>中国/欧洲习惯报“燃料消耗量”（$Q_{100}$，单位 $\mathrm{L/100\,km}$）</strong>：每跑 100 公里烧几升油，<strong>越小越好</strong>。</li>
            <li><strong>美国/日本习惯报“燃油经济性”（$\mathrm{mpg}$ 或 $\mathrm{km/L}$）</strong>：每 1 升/1 加仑油能跑多远，<strong>越大越好</strong>。</li>
            <li><strong>高频陷阱题：某车 $\mathrm{mpg}$ 提升了 20%，它的百公里油耗下降了 20% 吗？</strong><br/><strong>错！</strong>$\mathrm{mpg}$ 变成原来的 $1.2$ 倍，倒数关系下油耗变成原来的 $1/1.2 = 83.3\%$，所以油耗实际只下降了 <strong>$16.7\%$</strong>！</li>
            <li><strong>混合工况算平均（p.9 vs p.10）</strong>：假设城市占里程 55%、高速占 45%。如果给的是<strong>百公里油耗 $Q$（$\mathrm{L/100\,km}$）</strong>，每公里耗油量可以直接加权：$Q_{\text{综}} = 0.55 Q_c + 0.45 Q_h$；但如果给的是<strong>经济性 $E$（$\mathrm{mpg}$ 或 $\mathrm{km/L}$）</strong>，必须用<strong>调和平均</strong>：$\dfrac{1}{E_{\text{综}}} = \dfrac{0.55}{E_c} + \dfrac{0.45}{E_h}$！</li>
          </ul>
          <p><strong>电动汽车百公里电耗如何与汽油车换算？（p.6）</strong><br/>1 升汽油完全燃烧释放的热值约 $34.2\,\mathrm{MJ}$，而 $1\,\mathrm{kWh} = 3.6\,\mathrm{MJ}$，因此 $34.2 / 3.6 = 9.5\,\mathrm{kWh/L}$。也就是说，<strong>$1\,\mathrm{L}$ 汽油携带的原始化学能约等于 $9.5\,\mathrm{kWh}$（9.5 度电）</strong>。一台电车跑百公里耗电 $19\,\mathrm{kWh}$，仅按终端能量折算就等效于 $19/9.5 = 2.0\,\mathrm{L/100\,km}$ 的汽油能量——但注意，这只是“终端能量等值”，不含发电厂和炼油厂的上游损失。</p>
        `,
        methodHtml: String.raw`
          <p><strong>必背单位换算与加权公式：</strong></p>
          <p>$$E_{\mathrm{km/L}} = \frac{100}{Q_{100}}, \qquad Q_{100} = \frac{235.2}{E_{\mathrm{mpg,US}}}, \qquad Q_{\mathrm{eq}} = \frac{E_{100\,(\mathrm{kWh/100\,km})}}{9.5}$$</p>
          <p>$$Q_{\text{混}} = w_c Q_c + w_h Q_h \quad (\text{消耗量用算术加权}), \qquad \frac{1}{E_{\text{混}}} = \frac{w_c}{E_c} + \frac{w_h}{E_h} \quad (\text{经济性用调和平均})$$</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>原课件 p.6 等效公式排版易误读</strong>：p.6 印作 <code>L/100km-e = 9.5 kWh/100km</code>，千万别把百公里电耗<strong>乘以</strong> 9.5！物理含义是“$1\,\mathrm{L/100\,km}$ 等价于 $9.5\,\mathrm{kWh/100\,km}$”，所以算等效油耗是<strong>除以 9.5</strong>（$Q_{\mathrm{eq}} = E_{100}/9.5$）！</li>
            <li><strong>$235.2$ 对应美制加仑（1 US gal = 3.785 L）</strong>：英制加仑（4.546 L）不能直接套 $235.2$。</li>
            <li><strong>续驶里程 ≠ 经济性</strong>：电动车续航长可能是因为电池包背得特别大（100 度电），并不自动代表电耗低。</li>
            <li><strong>第三章“汽车排放性（*）”自学不考</strong>，p.11–14 历史标准限值表无需背诵具体年份数字。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch3_p005.jpg", caption: "第三章 p.5 燃油消耗量与经济性指标换算" },
          { src: "assets/slides/ch3_p006.jpg", caption: "第三章 p.6 电动车电耗与等效汽油油耗" },
          { src: "assets/slides/ch3_p010.jpg", caption: "第三章 p.10 EPA 综合经济性调和平均公式" }
        ],
        quizIds: ["q3-1"]
      },
      {
        id: "t-3-calc",
        title: "等速/循环油耗计算与液力变矩器油耗 5 步图解法",
        priority: "must",
        pages: "第三章 p.15–19",
        pptDeck: "ch3",
        pptPage: 19,
        slidePages: [15, 16, 17, 18, 19],
        pageNotes: {
          "15": "核心等速油耗计算流程：先算功率 Pe=(Pf+Pw)/ηT 与转速 ne=ua·ig·i0/(0.377r) → 在万有特性图查比油耗 b → 用 Qt=Pe·b/(367.1ρg) 或 Q100=Pe·b/(1.02ua·ρg)=Pe·b/(10ρf·ua) 算油耗。",
          "16": "等加速工况油耗：加速功率加上 δm·a·u/(3600ηT)，把速度区间按 Δu=1 km/h 切小段，每段 Δt=Δu/(3.6a)，梯形法积分求总耗油 Qa 与加速距离 Sa=(ua2²-ua1²)/(25.92a)。",
          "17": "等减速与怠速油耗（简化模型）：本课简化减速期间发动机按怠速耗油率 qi 供油，Qd=qi·t，怠速 Qid=qi·ti；全循环百公里油耗 Qs = (ΣQ / s) × 100（ΣQ 用 mL，s 用 m）。",
          "18": "液力变矩器油耗图解法准备（老师明确考过！）：需要两套输入图——发动机节流特性（Ttq=f(n,α) 与 Qt=f(n,α)）＋ 液力变矩器特性（K=f(i) 与泵轮抛物线 TP=λPρgD⁵nP²）。",
          "19": "高频大题必背！液力变矩器等速油耗完整 5 步图解流程：作抛物线求交点 → 查 K → 画涡轮特性 (TT, nP vs nT) → 算道路需求 Tc → 找交点定节气门 α 与 nP → 回查 Qt 得 Qs！"
        },
        plainHtml: String.raw`
          <p><strong>算一辆燃油车的等速油耗，其实是一条极其顺滑的四步流水线（p.15）：</strong></p>
          <ol>
            <li><strong>车要多大劲？</strong>按平路匀速阻力算出发动机必须输出的有效功率 $P_e = \dfrac{1}{\eta_T}\left(\dfrac{G f u_a}{3600} + \dfrac{C_D A u_a^3}{76140}\right)$（单位 $\mathrm{kW}$）；</li>
            <li><strong>发动机转多快？</strong>按选定挡位算出发动机转速 $n_e = \dfrac{u_a i_g i_0}{0.377\,r}$（单位 $\mathrm{r/min}$）；</li>
            <li><strong>这台机子在这个点“费不费油”？</strong>拿着 $(n_e, P_e)$（或转矩 $T_{tq} = 9549 P_e/n_e$）去<strong>发动机万有特性图</strong>上找到交点，读出<strong>燃油消耗率 $b$</strong>（单位 $\mathrm{g/(kW\cdot h)}$，意思是“发 1 度电机械功要烧多少克油”）；</li>
            <li><strong>换算成百公里烧几升！</strong>$P_e \cdot b$ 是每小时烧多少克油（$\mathrm{g/h}$），除以 $1000\rho_f$ 变成每小时烧多少升油（$\mathrm{L/h}$），再乘以跑 100 公里需要的小时数 $\dfrac{100}{u_a}$，一眼得出 <strong>$Q_{100} = \dfrac{P_e b}{10\,\rho_f\,u_a}$</strong>！根本不用死背系数！</li>
          </ol>
          <p><strong>为什么装了液力变矩器（AT 自动挡）之后，这套简单流程不能直接用了？（p.18–19，老师 10/26 点名考过！）</strong><br/>因为没锁止之前，泵轮和涡轮之间是靠油液打滑传力的，<strong>车速 $u_a$ 只能算出涡轮转速 $n_T$，你根本不知道发动机（泵轮）现在转多快（$n_P$）以及司机踩了多深油门（$\alpha$）</strong>！所以必须倒着“联立找交点”——把发动机各油门开度的节流特性和变矩器的泵轮抛物线组联立，先画出“不同油门开度下涡轮能输出的转矩 $T_T(n_T)$”，再与“道路阻力折算到涡轮的阻力矩 $T_c$”求交点，交点一把锁定真实的油门开度 $\alpha$ 和发动机转速 $n_P$，最后回查耗油图得到 $Q_t$！</p>
        `,
        methodHtml: String.raw`
          <p><strong>两套完全等价的等速百公里油耗公式（务必看清题目给的是密度还是重度！）：</strong></p>
          <table class="nice-table">
            <thead><tr><th>燃油物性给定方式</th><th>时间耗油率 $Q_t\,(\mathrm{mL/s})$</th><th>百公里油耗 $Q_{100}\,(\mathrm{L/100\,km})$</th></tr></thead>
            <tbody>
              <tr><td>给<strong>密度 $\rho_f$</strong>（$\mathrm{kg/L}$，如汽油 $0.72\sim 0.74$）</td><td>$Q_t = \dfrac{P_e b}{3600\,\rho_f}$</td><td>$Q_{100} = \dfrac{P_e b}{10\,\rho_f\,u_a}$</td></tr>
              <tr><td>给<strong>重度 $\rho g$</strong>（$\mathrm{N/L}$，p.15 汽油 $6.96\sim 7.15$）</td><td>$Q_t = \dfrac{P_e b}{367.1\,\rho g}$</td><td>$Q_{100} = \dfrac{P_e b}{1.02\,u_a\,\rho g}$</td></tr>
            </tbody>
          </table>
          <p><strong>循环油耗分段积分（$\Delta t$ 用 $\mathrm{s}$，$\Delta s$ 用 $\mathrm{m}$，$Q$ 用 $\mathrm{mL}$）：</strong></p>
          <p>$$\Delta t = \frac{|u_2 - u_1|}{3.6\,|a|}, \qquad \Delta s = \frac{|u_2^2 - u_1^2|}{25.92\,|a|}, \qquad Q_{\text{加速段}} \approx \frac{Q_{t1}+Q_{t2}}{2}\Delta t, \qquad Q_{\text{减速/怠速}} = q_i \Delta t, \qquad Q_{100} = 100\,\frac{\sum Q\,(\mathrm{mL})}{\sum s\,(\mathrm{m})}$$</p>
          <p><strong>液力变矩器等速油耗 5 步图解模板（p.19，原样背熟可拿满分）：</strong></p>
          <ol>
            <li>在发动机节流特性 $T_{tq}=f(n,\alpha)$ 图上作出各速比 $i$ 的泵轮转矩抛物线 $T_P=\lambda_P\rho g D^5 n_P^2$，求交点得各 $(\alpha, i)$ 下的 $(n_P, T_P)$；</li>
            <li>由各交点的速比 $i$，从无因次特性图查出对应的变矩比 $K(i)$；</li>
            <li>按 $T_T = K T_P$、$n_T = i n_P$，作出不同节气门开度 $\alpha$ 下 $T_T$ 与 $n_P$ 随 $n_T$ 变化的曲线族；</li>
            <li>按行驶阻力算出等速行驶所需的涡轮阻力矩 $T_c = \dfrac{(F_\psi + F_w)r}{\eta_T i_0 i_g}$ 曲线（对应 $n_T = \dfrac{u_a i_0 i_g}{0.377r}$）；</li>
            <li>求 $T_T$ 与 $T_c$ 交点确定当前车速下的节气门开度 $\alpha$ 与发动机转速 $n_P$，回查发动机节流耗油特性 $Q_t=f(n,\alpha)$ 得 $Q_t$，再按 $Q_{100}=(Q_t/u_a)\times 100$（注意单位一致）求百公里油耗。</li>
          </ol>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>重度 $\rho g\,(\mathrm{N/L})$ 与密度 $\rho_f\,(\mathrm{kg/L})$ 绝不可混代！（p.15 最大计算坑）</strong>：看到 $367.1$ 和 $1.02$ 就知道分母用的是<strong>重度 $\rho g \approx 7.0\,\mathrm{N/L}$</strong>（因为 $3600/9.80665 \approx 367.1$，$10/9.80665 \approx 1.02$）；若题目给密度 $\rho_f \approx 0.74\,\mathrm{kg/L}$，直接用 $Q_{100} = P_e b / (10\rho_f u_a)$，绝不能把 $0.74$ 代进 $1.02$ 公式（会差出 10 倍！）。</li>
            <li><strong>循环油耗分子分母单位奇迹般抵消</strong>：$\sum Q$ 用 $\mathrm{mL}$、$\sum s$ 用 $\mathrm{m}$ 时，$\dfrac{\mathrm{mL}}{\mathrm{m}} \times 100 = \dfrac{10^{-3}\,\mathrm{L}}{10^{-3}\,\mathrm{km}} \times 100 = \mathrm{L/100\,km}$！如果把 $\sum Q$ 换成了 $\mathrm{L}$ 却还乘 100、分母用 $\mathrm{m}$，就会错 1000 倍！</li>
            <li><strong>作业第 2 题审题陷阱</strong>：题目问的是“装液力变矩器汽车的<strong>等速与减速</strong>油耗”（不是加速！），减速按本课简化模型以怠速流量 $q_i\Delta t$ 计算，同时补充说明实际电喷车可能有减速断油/锁止倒拖差异。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-10-26 00:30–00:31；00:51–00:52",
            tag: "往年考过大题",
            text: "明确提到装有液力变矩器汽车的燃油经济性图解计算方法（p.18–19）往年考过，必须清楚需要哪些特性曲线以及从道路负载反求发动机工作点的完整步骤。"
          }
        ],
        figures: [
          { src: "assets/slides/ch3_p015.jpg", caption: "第三章 p.15 等速百公里油耗计算流程" },
          { src: "assets/slides/ch3_p016.jpg", caption: "第三章 p.16 等加速工况分段积分油耗" },
          { src: "assets/slides/ch3_p017.jpg", caption: "第三章 p.17 等减速/怠速与循环总油耗" },
          { src: "assets/slides/ch3_p019.jpg", caption: "第三章 p.19 液力变矩器等速油耗 5 步图解法" }
        ],
        quizIds: ["q3-2"]
      }
    ]
  },
  {
    id: "sec-3-2",
    chapter: "ch3",
    shortTitle: "3.2 影响经济性的因素",
    title: "第三章 3.2 影响燃油经济性的三要素、使用/结构因素与经济换挡规律",
    summary: "用负荷率原理秒懂“为何不是越慢越省油、为何高挡更省油”，掌握最低燃油消耗特性曲线及双参数经济换挡 vs 动力换挡的核心区别（作业第3题）。",
    pptLabel: "3 汽车的经济性及参数匹配.pdf（p.20–30）",
    replayLabel: "10/26 00:55–01:30",
    defaultDeck: "ch3",
    defaultPage: 27,
    topics: [
      {
        id: "t-3-factors",
        title: "负荷率机理、使用与结构因素及经济换挡规律",
        priority: "must",
        pages: "第三章 p.20–30",
        pptDeck: "ch3",
        pptPage: 27,
        slidePages: [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
        pageNotes: {
          "20": "第二节过渡页：《影响汽车经济性的因素》。",
          "21": "影响油耗因素① 燃油消耗率 b：由 Qs = C·b·ΣF/ηT 导出，核心规律是发动机负荷率（使用载荷/最大载荷）越大，泵气与机械损失占比越小，b 越低！",
          "22": "影响油耗因素② 行驶阻力 ΣF（Pe）与 ③ 怠速/附件/制动能量损耗（城市循环能量流中怠速+制动竟吞掉超 23% 燃料能量，这正是混动/电动车城里省油的底层原因！）。",
          "23": "使用方面①②：车速呈 U 形（低速负荷率太低 b 高，高速风阻暴涨 Pe 高，中等车速最省油）；同速下挡位越高 → 转速越低、负荷率越高 → 越省油。",
          "24": "使用方面③④：带挂车虽然总油耗增加，但负荷率升高且分摊到每吨公里上单位运输油耗下降（质量利用系数越大越省）；保养方面涵盖制动器间隙、轮毂轴承预紧度与胎压。",
          "25": "结构方面①②：整车轻量化/小型化同时降 G、A 并提高负荷率；发动机方面靠提高热效率、柴油化、增压直喷与电控。",
          "26": "结构方面③（传动系上）：在发动机负荷特性曲线族 (b vs Pe) 上作下包络线，找到给定功率 Pe' 下油耗最低的最经济转速 n3。",
          "27": "结构方面③（传动系中）：把每个需求功率对应的最经济转速连到外特性图上，得到“最小燃油消耗特性曲线 A1-A2-A3”，理想传动比 i' = 0.377·r·n'/(i0·ua)。",
          "28": "结构方面③（传动系下）：有级变速器挡数越多越贴近最经济曲线；理想 CVT 可在任意车速都锁定在最经济转速 n' 工作。",
          "29": "高频考点！经济性最佳换挡规律（油门开度 α 与车速 ua 双参数）：同一油门开度下，取相邻两挡小时耗油量曲线 Qt(ua) 的交点作为经济换挡点！",
          "30": "结构方面④ 外形与轮胎：降 CD 在高速（120–150 km/h）省油收益极其可观；子午线胎比斜交胎滚阻低、省油显著。"
        },
        plainHtml: String.raw`
          <p>只要记住一条变形后的核心公式，全节 11 页的影响因素你都能当场自己推导出来：</p>
          <p style="text-align:center;">$$Q_{100} \propto \frac{b \cdot \sum F}{\eta_T}$$</p>
          <p>想省油无非三板斧：<strong>压低发动机比油耗 $b$、压低行驶阻力 $\sum F$、提高传动效率 $\eta_T$</strong>（外加少怠速、少踩刹车浪费动能）。其中最反直觉、最爱考的就是 <strong>“负荷率原理”</strong>：</p>
          <ul>
            <li><strong>为什么车开得像蜗牛一样慢（20 km/h），反而比 70 km/h 更费油？</strong><br/>低速时风阻确实极小，但车子只需要发动机出 3 kW 的微弱力气（大马拉小车，<strong>负荷率极低</strong>），汽油机节气门几乎关死、进气泵气损失和自身摩擦白白烧油，导致发每度电的比油耗 $b$ 飙得奇高！反过来开到 $140\,\mathrm{km/h}$，虽然负荷率高、$b$ 很好看，可风阻按 $u_a^2$ 暴涨把总功率 $P_e$ 拽上天，油耗又飙回去了。两害相权，<strong>中等经济车速（约 60–90 km/h）最省油</strong>！</li>
            <li><strong>为什么同一车速下，挂 5 挡比挂 3 挡省油？</strong><br/>车速相同，车需要的功率 $P_e$ 几乎一样；挂高挡把发动机转速降下来，为了让转速更低的发动机发出同样大的功率，必须踩深一点油门输出更大转矩——<strong>负荷率瞬间拉高</strong>，发动机一下子滑进万有特性图中间那个“低油耗甜点圈”，$b$ 大幅下降！</li>
            <li><strong>为什么动力换挡点 ≠ 经济换挡点？（作业第 3 题）</strong><br/>打个比方：<strong>动力换挡</strong>追求“百米冲刺最快”，宁可高转速咆哮也要压榨每一分加速度，看的是<strong>相邻挡加速度 $a(u_a)$ 交点</strong>（晚升挡）；<strong>经济换挡</strong>追求“同样油门开度下最省油”，巴不得早点降转速提负荷率，看的是<strong>同油门开度下相邻挡小时耗油量 $Q_t(u_a)$ 交点</strong>（早升挡）！目标函数根本不同，自然不会重合。</li>
          </ul>
        `,
        methodHtml: String.raw`
          <table class="nice-table">
            <thead><tr><th>对比维度</th><th>最佳动力性换挡规律</th><th>最佳经济性换挡规律</th></tr></thead>
            <tbody>
              <tr><td>优化目标</td><td>加速时间最短（加速度最大）</td><td>燃料消耗量最少（比油耗最低）</td></tr>
              <tr><td>判据曲线</td><td>相邻挡加速度 $a_k(u_a)$（或 $1/a$）曲线交点</td><td>同油门开度 $\alpha$ 下，相邻挡小时耗油量 $Q_t(u_a)$ 交点</td></tr>
              <tr><td>转速特征</td><td>通常较<strong>晚升挡</strong>（拉高转速接近最大功率区）</td><td>通常较<strong>早升挡</strong>（压低转速、拉高负荷率接近最低油耗线）</td></tr>
              <tr><td>硬约束</td><td>不超发动机最高转速 $n_{\max}$</td><td>不拖挡、不低于最低稳定转速、避免频繁循环换挡</td></tr>
            </tbody>
          </table>
          <p><strong>由最小燃油消耗特性曲线确定理想经济传动比（p.27）：</strong>对给定车速 $u_a'$ 算出需求功率 $P_e'$ → 查最小油耗线得最经济转速 $n'$ → $i' = 0.377\dfrac{r n'}{i_0 u_a'}$。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>“发动机转得越慢越省油”是伪命题</strong>：转速太低会抖动拖挡、燃烧恶化，且低速小负荷时负荷率太低反而 $b$ 很高。</li>
            <li><strong>带挂车（货车拖挂）的两面性</strong>：带挂车会让<strong>整车百公里总油耗 $\mathrm{L/100\,km}$ 上升</strong>，但因为负荷率提高、且总载重量成倍增加，<strong>单位货运周转量油耗 $\mathrm{L/(100\,t\cdot km)}$ 反而下降</strong>！</li>
            <li><strong>“挡位越多越省油”有前提</strong>：指理想匹配下的趋势；实车还要权衡多挡变速箱增加的质量、摩擦损失和换挡策略。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch3_p021.jpg", caption: "第三章 p.21 负荷率与比油耗 b 的核心关系" },
          { src: "assets/slides/ch3_p023.jpg", caption: "第三章 p.23 车速与挡位对油耗的影响" },
          { src: "assets/slides/ch3_p027.jpg", caption: "第三章 p.27 最小燃油消耗特性曲线" },
          { src: "assets/slides/ch3_p029.jpg", caption: "第三章 p.29 双参数经济性最佳换挡规律" }
        ],
        quizIds: ["q3-3"]
      }
    ]
  },
  {
    id: "sec-3-3",
    chapter: "ch3",
    shortTitle: "3.3 动力装置参数匹配",
    title: "第三章 3.3 动力源功率、最小/最大传动比、等比挡位与 C 曲线匹配",
    summary: "学会给一台新车选发动机/电机功率、卡出最小与最大传动比边界、按等比级数与“高挡更密”分配各挡速比，并看懂 C 曲线联合折中方案（作业第4–6题）。",
    pptLabel: "3 汽车的经济性及参数匹配.pdf（p.31–46）",
    replayLabel: "11/02 00:00–00:55",
    defaultDeck: "ch3",
    defaultPage: 39,
    topics: [
      {
        id: "t-3-power",
        title: "传统发动机与驱动电机功率的选择",
        priority: "must",
        pages: "第三章 p.31–36",
        pptDeck: "ch3",
        pptPage: 35,
        slidePages: [31, 32, 33, 34, 35, 36],
        pageNotes: {
          "31": "第四节过渡页：《动力装置参数的选定》。",
          "32": "内燃机功率选择：按预期最高车速 uamax 定 Pe = [Gf·uamax/3600 + CD·A·uamax³/76140]/ηT；另引入汽车比功率 1000·Pe/m (kW/t)。",
          "33": "货车比功率规律：货车迎风面积 A 随总重 m 增大变化不大，A/m 反而缩小，因此货车比功率随总质量增大而减小。",
          "34": "轿车比功率规律：轿车车速高、风阻占大头，比功率主要取决于 uamax 以及 CD·A/(m·ηT)。",
          "35": "电动车峰值功率三约束（上）：PMmax1 由最高车速定；PMmax2 由最大爬坡度定（注：爬坡项为 Gsinαmax，原页多印了一个 f）；PMmax3 先由基速 nb 定临界车速 ub = 0.377·r·nb/i。",
          "36": "电动车峰值功率三约束（下）：加速时间分两段积分（0→ub 恒转矩区，ub→ua 恒功率区）求 PMmax3；取 PMmax ≥ max{PMmax1, PMmax2, PMmax3}，再除以过载系数 λM（约 2–3）估算额定功率 PM'。"
        },
        plainHtml: String.raw`
          <p><strong>给一台新开发的车挑心脏（发动机或电机），需要多大功率？</strong></p>
          <ul>
            <li><strong>燃油车（p.32–34）</strong>：通常先拿最吃功率的指标——<strong>预期最高车速 $u_{a\max}$</strong>——算出平直无风阻力折算功率 $P_e$，再看同级别车型的<strong>比功率（$\mathrm{kW/t}$）</strong>校核加速和爬坡后备功率。有趣的是：<strong>大重卡的比功率反而比小货车更小</strong>！因为大卡车虽然吨位翻了几倍，可车头迎风面积 $A$ 没大多少（$A/m$ 变小），平路巡航不需要那么高的单位吨位功率。</li>
            <li><strong>纯电动车（p.35–36，重要新增考点！）</strong>：电机因为有<strong>恒转矩区（$u \le u_b$）</strong>和<strong>恒功率区（$u > u_b$）</strong>，选峰值功率必须同时闯过<strong>三道关</strong>，最后取三者里的<strong>最大值</strong>：
              <ol>
                <li>满足最高车速 $u_{a\max}$ 所需峰值功率 $P_{M\max 1}$；</li>
                <li>满足规定爬坡度 $\alpha_{\max}$ 和爬坡车速 $u_a$ 所需峰值功率 $P_{M\max 2}$；</li>
                <li>满足 $0\to u_a$ 加速时间 $t = t_1 + t_2$（以基速对应车速 $u_b$ 为界拆成<strong>恒转矩段 $t_1$ + 恒功率段 $t_2$</strong>两段积分！）所需峰值功率 $P_{M\max 3}$。</li>
              </ol>
              最后别忘了：电机短时爆发叫<strong>峰值功率 $P_{M\max}$</strong>，持续发力不烧毁叫<strong>额定功率 $P_M' = P_{M\max}/\lambda_M$</strong>（过载系数 $\lambda_M$ 典型取 $2\sim 3$），且额定功率还必须能扛住持续高速巡航与长坡热负荷！
            </li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>内燃机功率与比功率（p.32）：</strong></p>
          <p>$$P_e = \frac{1}{\eta_T}\left(\frac{G f u_{a\max}}{3600} + \frac{C_D A u_{a\max}^3}{76140}\right), \qquad \text{比功率} = \frac{1000\,P_e}{m} = \frac{f g}{3.6\,\eta_T}u_{a\max} + \frac{C_D A}{76.14\,m\eta_T}u_{a\max}^3 \quad (\mathrm{kW/t})$$</p>
          <p><strong>电动车峰值功率与额定功率三约束（p.35–36）：</strong></p>
          <p>$$P_{M\max} \ge \max\{P_{M\max 1},\; P_{M\max 2},\; P_{M\max 3}\}, \qquad P_M' = \frac{P_{M\max}}{\lambda_M} \quad (\lambda_M \approx 2\sim 3)$$</p>
          <p>其中加速驱动力在 $u \le u_b$ 为恒值 $\dfrac{3600 P_{M\max 3}\eta_T}{u_b}$，在 $u > u_b$ 为 $\dfrac{3600 P_{M\max 3}\eta_T}{u}$。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>原课件 p.35 $P_{M\max 2}$ 笔误提醒</strong>：爬坡阻力项 $F_i = G\sin\alpha_{\max}$ 不含滚阻系数 $f$！原页中间项印成 <code>Gf sinαmax</code> 多印了一个 <code>f</code>，计算时务必用正确公式 $P_{M\max 2} = \dfrac{1}{\eta_T}\left(\dfrac{Gf\cos\alpha_{\max}}{3600}u_a + \dfrac{G\sin\alpha_{\max}}{3600}u_a + \dfrac{C_DA}{76140}u_a^3\right)$。</li>
            <li><strong>短时峰值功率 ≠ 持续额定功率</strong>：电动车不能指望靠峰值功率连续跑半小时极速或爬十公里长坡，持续工况须以额定功率和热约束校核。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch3_p032.jpg", caption: "第三章 p.32 内燃机功率与比功率公式" },
          { src: "assets/slides/ch3_p035.jpg", caption: "第三章 p.35 电动车峰值功率前两项约束" },
          { src: "assets/slides/ch3_p036.jpg", caption: "第三章 p.36 电动车两段加速积分与额定功率" }
        ]
      },
      {
        id: "t-3-ratios",
        title: "最小传动比、最大传动比与各挡等比/偏密分配",
        priority: "must",
        pages: "第三章 p.37–44",
        pptDeck: "ch3",
        pptPage: 39,
        slidePages: [37, 38, 39, 40, 41, 42, 43, 44],
        pageNotes: {
          "37": "内燃机最小传动比 itmin = igmin·i0（直接挡即主减速比 i0）：对比 i01 < i02 < i03 三条功率曲线，当 uamax = up（最高车速正好落在最大功率点，对应 i02）时最高车速最大！",
          "38": "后备功率与 uamax/up 折中：i01（uamax/up<1）省油但肉，i03（uamax/up>1）猛但费油且吵；74% 的轿车选在 uamax/up = 0.9–1.10 之间平衡！",
          "39": "高频对比考点（作业第4题）！电动车最小（固定）传动比选择：由最高转速定上限 imin ≤ 0.377·nMmax·rr/uamax，由最高车速阻力转矩定下限 imin ≥ Fumax·rr/(ηT·Tumax)，再向高效区集中！",
          "40": "最大传动比选择三条件：① 最大爬坡度 ig1 ≥ G(fcosαmax+sinαmax)r/(Ttqmax·i0·ηT)；② 最低稳定车速 ig1·i0 ≥ 0.377·nmin·r/uamin；③ 附着条件 FXmax ≤ Fφ。",
          "41": "挡数选择：挡位越多对动力性和经济性都有利，且相邻挡速比之比不宜大于 1.7–1.8（否则换挡困难、转速落差过大）。",
          "42": "等比级数分配：ig1/ig2 = ig2/ig3 = ... = q，五挡且 ig5=1 时 q = (ig1)^(1/4)。",
          "43": "等比分配的两大物理优点：每次在同一高转速 n2 升挡后，发动机转速都回落到完全相同的 n1 = n2/q，使发动机始终反复工作在最理想的高功率转速区间，换挡平顺！",
          "44": "实际工程修正——“高挡更密”（阶梯比递减 ig1/ig2 ≥ ig2/ig3 ≥ ... ≥ ign-1/ign）：因为高挡使用频率远高于低挡，需让高挡速度间隔更细腻（附 9G-Tronic 与 ZF 9HP 实例表）。"
        },
        plainHtml: String.raw`
          <p><strong>一、内燃机车 vs 电动车：选“最小传动比”思路有何本质不同？（p.37–39，老师 11/02 明确强调、作业第 4 题）</strong></p>
          <ul>
            <li><strong>内燃机车（图解功率平衡折中）</strong>：减小最小传动比（比如主减速比变小 $i_{01}$），相当于把发动机功率曲线整体往<strong>右</strong>平移——同样车速下发动机转速变低、负荷率升高，<strong>更省油更安静</strong>，但最高车速还没到峰值功率点就撞上阻力线，后备功率小、动力偏肉；增大传动比（$i_{03}$）曲线往<strong>左</strong>移，后备功率大、超车爽，可巡航转速飙高、又费油又吵。所以 <strong>74% 的轿车</strong>都把 $u_{a\max}/u_p$ 卡在 <strong>$0.9\sim 1.10$</strong> 之间做折中！</li>
            <li><strong>电动车（上下限夹逼＋高效区对准）</strong>：电机能从零转到上万转，一般只有单级固定减速比 $i$，选它只要画一个“安全区间”：
              <ol>
                <li><strong>上限（速度约束，防止超速飞车）</strong>：跑最高车速 $u_{a\max}$ 时电机不能超过最高允许转速 $n_{M\max}$ → $i \le \dfrac{0.377\,r_r\,n_{M\max}}{u_{a\max}}$；</li>
                <li><strong>下限（力/转矩约束，防止跑不到极速或爬不动坡）</strong>：轮端驱动力必须够克服阻力 → $i \ge \dfrac{F_{u\max}\,r_r}{\eta_T\,T_{u\max}}$（注意 $T_{u\max}$ 随转速变化需核对）；</li>
                <li><strong>区间内优选</strong>：在这个可行区间里，挑一个让常用车速工况尽量落在电机 <strong>MAP 图高效率岛</strong>中间的 $i$！</li>
              </ol>
            </li>
          </ul>
          <p><strong>二、为什么变速器各挡先按“等比级数”排，实车却又改成“高挡更密”？（p.42–44，作业第 5 题）</strong></p>
          <p>按等比级数 $i_{gk}/i_{g,k+1} = q$ 排布时，每次你把发动机拉到 $5000\,\mathrm{r/min}$ 升一挡，升挡瞬间车速不变，发动机转速都会精准地跌回同一个数 $5000/q$（比如 $3536\,\mathrm{r/min}$），这样 1→2→3→4→5 挡像接力赛一样，<strong>每一挡都把发动机锁在最给力的同一段黄金转速窗里</strong>！不过实车开起来，1 挡只在起步用两秒，90% 的时间全在 4–9 挡里跑，所以现代变速箱（如奔驰 9G-Tronic、采埃孚 9HP）会把<strong>高挡之间的比值做小、排得更密</strong>：$\dfrac{i_{g1}}{i_{g2}} \ge \dfrac{i_{g2}}{i_{g3}} \ge \cdots \ge \dfrac{i_{g,n-1}}{i_{gn}}$。</p>
        `,
        methodHtml: String.raw`
          <p><strong>最小传动比（电动车上下限，p.39）：</strong></p>
          <p>$$\frac{F_{u\max}\,r_r}{\eta_T\,T_M(n(u_{a\max}, i))} \le i \le \frac{0.377\,r_r\,n_{M\max}}{u_{a\max}}$$</p>
          <p><strong>最大传动比（一挡下限三条件，p.40）：</strong></p>
          <p>$$i_{g1} \ge \frac{G(f\cos\alpha_{\max} + \sin\alpha_{\max})\,r}{T_{tq\max}\,i_0\,\eta_T}, \qquad i_{g1} \ge \frac{0.377\,r\,n_{\min}}{i_0\,u_{a\min}}, \qquad \text{并校核附着 } F_{X\max} \le F_\varphi$$</p>
          <p><strong>等比级数各挡公式（$N$ 挡，相邻比 $q \le 1.7\sim 1.8$）：</strong></p>
          <p>$$q = \left(\frac{i_{g1}}{i_{gN}}\right)^{\frac{1}{N-1}}, \qquad i_{gk} = \frac{i_{g1}}{q^{k-1}}, \qquad n_{\text{升挡后}} = \frac{n_{\text{升挡前}}}{q}$$</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>p.40 最低稳定车速别漏除以 $i_0$</strong>：课件写成总传动比 $i_{g1}i_0 \ge 0.377 n_{\min}r/u_{a\min}$，题目如果单求变速器一挡传动比 $i_{g1}$，务必把主减速比 $i_0$ 除到右边去！</li>
            <li><strong>一挡传动比不是越大越好</strong>：必须最后检验<strong>附着条件</strong> $F_{X\max} \le F_\varphi$——轮端力矩放大超过轮胎抓地极限只会原地打滑空转！</li>
            <li><strong>不同车型确定最大传动比的侧重（p.40 底部）</strong>：轿车偏重最大加速能力并参考同级车；货车按最大爬坡度确定并以附着验算；越野车还要保证极低车速稳定行驶不破坏松软土壤。</li>
            <li><strong>直接挡 vs 超速挡</strong>：只有当最高挡为直接挡（$i_{g\min}=1$）且无副变速器时，最小总传动比才等于主减速比 $i_0$；有超速挡（如 $i_{g6}=0.75$）时 $i_{t\min} = i_{g\min}i_0 < i_0$。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-11-02 00:27–00:31",
            tag: "对比高频考点",
            text: "内燃机汽车与电动汽车最小传动比选择思路的异同是重点，务必把速度上限、转矩/功率约束与高效区匹配讲清楚。"
          }
        ],
        figures: [
          { src: "assets/slides/ch3_p038.jpg", caption: "第三章 p.38 内燃机最小传动比与后备功率折中" },
          { src: "assets/slides/ch3_p039.jpg", caption: "第三章 p.39 电动车最小传动比上下限与高效区" },
          { src: "assets/slides/ch3_p040.jpg", caption: "第三章 p.40 最大传动比三项约束条件" },
          { src: "assets/slides/ch3_p043.jpg", caption: "第三章 p.43 等比级数分配的转速锯齿图" },
          { src: "assets/slides/ch3_p044.jpg", caption: "第三章 p.44 实际“高挡更密”分配实例" }
        ],
        quizIds: ["q3-4", "q3-5"]
      },
      {
        id: "t-3-ccurve",
        title: "C 曲线：利用经济性与加速时间曲线联合选定动力参数",
        priority: "must",
        pages: "第三章 p.45–46",
        pptDeck: "ch3",
        pptPage: 45,
        slidePages: [45, 46],
        pageNotes: {
          "45": "C 曲线定义与主减速比/变速器对比（含文字印错勘误！）：以燃油经济性为横轴、加速时间为纵轴画一族参数方案，比较动力性与经济性的帕累托权衡；本页第二行误重复印为“i0 较大时”，实为“i0 较小时”。",
          "46": "发动机排量、变速器速比范围（含 AT 锁止）与主减速比三者联合匹配的 C 曲线族与综合设计图谱。"
        },
        plainHtml: String.raw`
          <p>前面我们一会调主减速比 $i_0$、一会改变速箱挡位、一会换大排量发动机，发现<strong>动力性和经济性常常像跷跷板——按下去这头、翘起来那头</strong>！工程师怎么在一堆候选方案里一眼挑出“性价比最高”的黄金组合？答案就是 <strong>C 曲线（p.45–46，作业第 6 题）</strong>！</p>
          <p>画法超级直观：拿一张二维坐标纸，<strong>一个轴画动力性指标（如 0–100 km/h 加速时间 $t$），另一个轴画经济性指标（如 EPA $\mathrm{mpg}$ 或百公里油耗 $Q_{100}$）</strong>。固定发动机和变速箱，把主减速比 $i_0$ 从小到大挨个算出一串 $(E, t)$ 点连成一条弯弯像字母 “C” 一样的曲线；换一台变速箱或换一台发动机，又得到一条新 C 曲线！谁的整条曲线往“<strong>加速时间更短、同时经济性更好</strong>”的理想角落鼓出去（且满足爬坡/最高车速红线），谁就是更优方案！</p>
        `,
        methodHtml: String.raw`
          <p><strong>C 曲线读图与联合选型 4 步模板（作业第 6 题）：</strong></p>
          <ol>
            <li><strong>先看清两轴单位与理想方向！</strong>
              <ul>
                <li>若横轴是 $\mathrm{mpg}$ / $\mathrm{km/L}$（越大越省油），纵轴是加速时间 $t$（向上增大则<strong>越往下越快</strong>，注意 p.46 左图纵轴是<strong>从上到下增大</strong>！）→ 先辨清哪边更好！</li>
                <li>若横轴是 $\mathrm{L/100\,km}$（越小越省油）、纵轴是加速时间 $t$（向上增大）→ <strong>越往左下角越理想</strong>。</li>
              </ul>
            </li>
            <li><strong>先画硬约束红线</strong>：剔除不满足目标最高车速、最大爬坡度、最低稳定车速或附着限制的不可行方案；</li>
            <li><strong>再剔除劣势方案</strong>：若方案 C 比方案 B 同时更省油且加速更快，直接淘汰 B；</li>
            <li><strong>最后在帕累托前沿折中</strong>：依据车型定位（运动型偏短加速时间、家用型偏低油耗）敲定最佳“发动机＋变速器＋主减速比”组合。</li>
          </ol>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>原课件 p.45 明显文字笔误勘误！</strong>：p.45 上半页两行趋势文字都印成了 <code>i0 较大时</code>！结合右侧曲线看：
              <ul>
                <li><strong>$i_0$ 较大时</strong>：$t\downarrow$、$\mathrm{mile/gal}\downarrow$（动力性好，燃油经济性差）；</li>
                <li><strong>$i_0$ 较小时</strong>（原文误印为较大）：$t\uparrow$、$\mathrm{mile/gal}\uparrow$（动力性差，燃油经济性好）——但 $i_0$ 小到极端后加速和油耗会双双恶化，曲线往回弯成 C 形！</li>
              </ul>
            </li>
            <li><strong>读图第一眼必须查坐标轴方向和单位！</strong>：同样是 C 曲线，p.45 纵轴从下往上增大、横轴是 $\mathrm{mpg}$；p.46 左图纵轴却是从上往下增大！切忌背死“左下最好”或“右下最好”而忽略坐标刻度！</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch3_p045.jpg", caption: "第三章 p.45 C 曲线与主减速比/变速器匹配（含勘误）" },
          { src: "assets/slides/ch3_p046.jpg", caption: "第三章 p.46 发动机/变速器/主减速比联合匹配 C 曲线" }
        ],
        quizIds: ["q3-6"]
      }
    ]
  }
);
