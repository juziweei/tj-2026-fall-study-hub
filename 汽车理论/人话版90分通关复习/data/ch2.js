window.VEH_DATA.sections.push(
  {
    id: "sec-2-1",
    chapter: "ch2",
    shortTitle: "2.1 动力性指标与驱动力",
    title: "第二章 2.1 动力性评价指标、动力源特性与驱动力图",
    summary: "掌握最高车速、加速时间、最大爬坡度三大指标的测定条件，以及如何把发动机/电机特性经传动系映射到整车驱动力图（作业第1、4题）。",
    pptLabel: "2 汽车的动力性.pdf（p.1–18）",
    replayLabel: "9/28 01:15–01:30 · 10/12 00:00–00:35",
    defaultDeck: "ch2",
    defaultPage: 17,
    topics: [
      {
        id: "t-2-index",
        title: "汽车动力性的定义与三大评价指标",
        priority: "must",
        pages: "第二章 p.1–9",
        pptDeck: "ch2",
        pptPage: 9,
        slidePages: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        pageNotes: {
          "1": "第二章封面：《汽车的动力性》。",
          "2": "本章目录上：01 动力性及其评价指标、02 驱动力与行驶阻力（行驶方程、三类平衡图）。",
          "3": "本章目录下：03 汽车行驶的附着特性、04 装有液力变矩器汽车的动力性。",
          "4": "第一节过渡页：《汽车动力性及其评价指标》。",
          "5": "动力性定义：汽车在良好路面上直线行驶时，由纵向外力决定的所能达到的平均行驶速度。",
          "6": "指标① 最高车速 uamax：满载（我国、德国轿车常为半载）在水平良好路面上、最高挡全油门所能持续达到的最高速度。",
          "7": "指标② 加速时间 t（上）：平直路上最大加速能力的实用表征，分为原地起步加速时间（I或II挡起步逐次最佳换挡）和超车加速时间。",
          "8": "指标② 加速时间 t（下）：0–100 km/h、0–400 m 起步加速与高/次高挡 60–100 / 80–120 km/h 超车加速实例对比。",
          "9": "指标③ 最大爬坡度 imax：满载在良好坡道上等速行驶能爬上的最大坡度 i = h/s = tanα（货车约 30%≈16.5°，越野车常 ≥60%）。"
        },
        plainHtml: String.raw`
          <p>所谓“动力性”，用大白话说就是<strong>“这辆车在平直好路上跑得有多快、提速有多猛、爬坡有多稳”</strong>。注意，它只管<strong>纵向直线行驶</strong>，不管转弯和刹车。工程上不能只凭一句“推背感强”去比车，而是统一用<strong>三个硬指标</strong>说话：</p>
          <ol>
            <li><strong>最高车速 $u_{a\max}$</strong>：水平好路、全油门稳态能跑到的极限车速（受驱动力＝阻力平衡点与转速/电子限速共同约束）。</li>
            <li><strong>加速时间 $t$</strong>：因为加速度随车速一直在变，不方便用一个数报出来，所以改报“从 $0\to 100\,\mathrm{km/h}$”或“$0\to 400\,\mathrm{m}$”的<strong>原地起步加速时间</strong>（逐次在最佳时机换挡），以及高挡/次高挡“$60\to 100\,\mathrm{km/h}$”的<strong>超车加速时间</strong>（反映日常高速超车底气）。</li>
            <li><strong>最大爬坡度 $i_{\max}$</strong>：满载用最低挡（I 挡）等速能爬上的最陡坡度。<strong>坡度 $i = h/s = \tan\alpha$</strong>（高度除以水平投影距离），常见货车 $30\%$ 对应的坡道角其实是 $\arctan(0.30) \approx 16.7^\circ$（绝不是 $30^\circ$！），硬派越野车“100% 坡度”对应的其实是 $45^\circ$！</li>
          </ol>
        `,
        methodHtml: String.raw`
          <table class="nice-table">
            <thead><tr><th>评价指标</th><th>核心公式/条件</th><th>关键前提（答题必写）</th></tr></thead>
            <tbody>
              <tr><td>最高车速 $u_{a\max}$</td><td>水平匀速 $F_t = F_f + F_w$</td><td>水平良好路面、全负荷（油门全开）、最高挡或次高挡（有超速挡时需检验）、受转速上限约束</td></tr>
              <tr><td>加速时间 $t$</td><td>$t = \dfrac{1}{3.6}\displaystyle\int_{u_1}^{u_2}\frac{\mathrm{d}u_a}{a}$</td><td>水平路面；区分<strong>原地起步</strong>（逐挡最佳换挡）与<strong>超车加速</strong>（固定高/次高挡）</td></tr>
              <tr><td>最大爬坡度 $i_{\max}$</td><td>$i = \dfrac{h}{s} = \tan\alpha$</td><td>满载、良好坡道、低挡<strong>等速</strong>（$a_x=0$）；同时受附着与前轮不离地约束</td></tr>
            </tbody>
          </table>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>30% 坡度 ≠ 30° 坡角！</strong>：$i = \tan\alpha$，不是角度本身；大坡度时更不能用 $\sin\alpha \approx \tan\alpha$ 偷懒近似。</li>
            <li><strong>只背三个名词不写测定条件会扣分</strong>：老师专门强调，考评价指标时必须同步写清载荷、路面、挡位和换挡/稳态条件。</li>
            <li><strong>最高车速不一定在数字最大的挡位</strong>：如果 5 挡/6 挡是“省油超速挡”，驱动力太小可能反而跑不过直接挡的最高车速！</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-09-28 01:17–01:20",
            tag: "各章通用考法",
            text: "全书每一章的评价指标及其试验/计算条件都要成套掌握，不仅会列出指标名字，更要能说清是怎么测、怎么算出来的。"
          }
        ],
        figures: [
          { src: "assets/slides/ch2_p006.jpg", caption: "第二章 p.6 最高车速定义与实例" },
          { src: "assets/slides/ch2_p009.jpg", caption: "第二章 p.9 最大爬坡度 i = tanα 定义" }
        ],
        quizIds: ["q2-1"]
      },
      {
        id: "t-2-drive",
        title: "动力源特性、传动效率与驱动力图绘制",
        priority: "must",
        pages: "第二章 p.10–18",
        pptDeck: "ch2",
        pptPage: 17,
        slidePages: [10, 11, 12, 13, 14, 15, 16, 17, 18],
        pageNotes: {
          "10": "第二节过渡页：《汽车的驱动力与行驶阻力》。",
          "11": "动力传递路线与驱动力基本式：发动机→离合器→变速器→传动轴→主减速器→差速器→半轴→车轮；Ft = Tt/r = Ttq·ig·i0·ηT / r。",
          "12": "功率—转矩换算式：Ttq = 9549·Pe/n（Pe 用 kW、n 用 r/min），代入得 Ft = 9549·Pe·ig·i0·ηT / (n·r)。",
          "13": "发动机速度特性：外特性（节气门全开，仅一条）与部分负荷特性（部分开度，无数条）；汽油机转矩峰值在中高转速，柴油机更平坦。",
          "14": "外特性 vs 使用外特性（带风扇/水泵/发电机等附件，汽油机最大功率约降 15%，柴油机约降 5%–10%）及经验多项式估算式。",
          "15": "驱动电机特性对比：基速以下恒转矩区（电流决定最大转矩），基速以上恒功率区（弱磁调速扩展高速范围），高效区远宽于内燃机。",
          "16": "传动系机械效率 ηT = (Pe-PT)/Pe：机械损失（齿轮对数越少效率越高，直接挡最高）＋液力搅油损失；给出各总成典型效率与 MT/AMT/AT/CVT 对比。",
          "17": "驱动力图生成流程总框图：把发动机外特性 (n, Ttq) 逐点映射为车速 ua = 0.377·r·n/(ig·i0) 与驱动力 Ft = Ttq·ig·i0·ηT / r。",
          "18": "多挡驱动力图合成：逐挡改变 ig 把外特性“拉宽压扁”——低挡传动比大、驱动力大但速度窄；高挡速度宽但驱动力小。"
        },
        plainHtml: String.raw`
          <p>发动机藏在机舱里高速嗡嗡转（几千转/分钟、力气其实没多大），车轮踩在地上慢慢滚（几百转/分钟、却需要上万牛顿的推力）。<strong>变速器（$i_g$）和主减速器（$i_0$）就像一套“杠杆齿轮箱”：把发动机的高转速按比例“减速降速”，同时把转矩按几乎同样的比例“增矩放大”</strong>（中间因为齿轮摩擦和搅油损失了一点功率，乘个机械效率 $\eta_T$）。</p>
          <p><strong>一图看懂“外特性”怎么变成“汽车驱动力图”（p.17–18）：</strong></p>
          <ul>
            <li><strong>1 挡（$i_{g1}$ 最大）</strong>：把发动机转矩放大最多，所以曲线<strong>蹿得最高</strong>（爬陡坡、起步猛），但车速被缩小得最厉害，曲线<strong>挤在最左边窄窄一段</strong>；</li>
            <li><strong>5 挡（$i_{g5}$ 最小）</strong>：几乎不放大转矩（甚至超速挡还缩小），曲线<strong>压得最矮</strong>，但车速区间拉得<strong>最宽最远</strong>（跑高速）。</li>
            <li><strong>关键区别——内燃机 vs 驱动电机（p.15）</strong>：内燃机“低速会熄火、转矩软绵绵、必须靠多挡变速器凑合”；驱动电机从 $0$ 转速就能一把输出最大恒转矩（起步狂暴），过了基速还能进入宽广的<strong>恒功率区</strong>（转矩随转速反比下降，正好天然贴合汽车行驶需要！），所以纯电动车通常只需要<strong>单级固定减速器</strong>！</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>动力传动四大必背换算式（记死单位！）：</strong></p>
          <p>$$T_{tq} = \frac{9549\,P_e}{n}, \qquad F_t = \frac{T_{tq}\,i_g i_0 \eta_T}{r} = \frac{9549\,P_e\,i_g i_0 \eta_T}{n r}, \qquad u_a = 0.377\,\frac{r n}{i_g i_0}$$</p>
          <ul>
            <li>单位铁律：$P_e\,(\mathrm{kW})$，$T_{tq}\,(\mathrm{N\cdot m})$，$n\,(\mathrm{r/min})$，$r\,(\mathrm{m})$，$u_a\,(\mathrm{km/h})$，$F_t\,(\mathrm{N})$。</li>
            <li>常数校验：$0.377 = \dfrac{2\pi \times 3.6}{60}$；$9549 = \dfrac{1000 \times 60}{2\pi}$。若题目给轮胎滚动周长 $c\,(\mathrm{m})$，直接用 $u_a = \dfrac{n c}{i_g i_0}\cdot\dfrac{60}{1000}$ 更精准。</li>
            <li><strong>串联总效率</strong>：$\eta_T = \eta_g \cdot \eta_0$（齿轮级数越少效率越高，所以<strong>直接挡 $i_g=1$ 效率最高</strong>）。</li>
          </ul>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>效率 $\eta_T$ 只乘在力/转矩公式里，绝不乘在车速公式 $u_a$ 里！</strong>：刚性齿轮啮合只要不打滑，转速比是纯粹的几何齿数比，摩擦损失吃掉的是转矩，不是转速。</li>
            <li><strong>不要把“最大驱动力对应车速”误答成“该挡最高车速”</strong>：作业第 4 题就是算最大转矩点 $n = 4400\,\mathrm{r/min}$ 对应的车速，那是最大驱动力点，距离发动机最高转速还有一段路！</li>
            <li><strong>外特性 vs 使用外特性</strong>：题目若已直接给出“使用外特性”，千万别再去手痒扣 15% 附件功率！</li>
            <li><strong>不要“越早升挡加速越快”</strong>：p.14 思考题提醒——低转速过早升入高挡反而丢失了低挡大传动比带来的大驱动力，加速会明显变肉。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch2_p011.jpg", caption: "第二章 p.11 动力传递路线与驱动力公式" },
          { src: "assets/slides/ch2_p015.jpg", caption: "第二章 p.15 驱动电机恒转矩/恒功率特性" },
          { src: "assets/slides/ch2_p017.jpg", caption: "第二章 p.17 发动机特性映射到驱动力图" },
          { src: "assets/slides/ch2_p018.jpg", caption: "第二章 p.18 多挡汽车驱动力图合成" }
        ],
        quizIds: ["q2-4"]
      }
    ]
  },
  {
    id: "sec-2-2",
    chapter: "ch2",
    shortTitle: "2.2 行驶方程与三类平衡图",
    title: "第二章 2.2 行驶阻力、旋转质量换算系数 δ 与三大性能图解法",
    summary: "吃透四大阻力与旋转质量换算系数 δ 的物理来源，掌握驱动力—阻力平衡图、动力特性图、功率平衡图求最高车速、加速时间与最大爬坡度。",
    pptLabel: "2 汽车的动力性.pdf（p.19–33）",
    replayLabel: "10/12 00:35–01:15",
    defaultDeck: "ch2",
    defaultPage: 28,
    topics: [
      {
        id: "t-2-resist",
        title: "四大行驶阻力、旋转质量换算系数 δ 与行驶方程",
        priority: "must",
        pages: "第二章 p.19–24",
        pptDeck: "ch2",
        pptPage: 20,
        slidePages: [19, 20, 21, 22, 23, 24],
        pageNotes: {
          "19": "坡道阻力 Fi = G·sinα、坡道滚阻 Ff = G·f·cosα，合并为道路阻力 Fψ = G·ψ（ψ = f·cosα + sinα，小坡度 <15° 可近似 ψ ≈ f + i；大坡度不可近似！）。",
          "20": "加速阻力 Fj = δ·m·(du/dt) 与 δ 的完整力矩折算推导：车加速不仅要推着整车平动，还要拧动四个车轮（ΣIw）和高速旋转的发动机飞轮（If）！",
          "21": "δ = 1 + ΣIw/(mr²) + If·ig²·i0²·ηT/(mr²) = 1 + δ1 + δ2·ig²；估算时轿车 δ1≈0.05–0.07、货车 0.04–0.05，δ2≈0.03–0.05；低挡 ig 大导致 δ 极大！",
          "22": "汽车行驶基本方程式：Ft = Ff + Fw + Fi + Fj 展开式（含精确三角函数形式与小坡度近似形式）。",
          "23": "用能量/功率方程推导行驶方程（上）：总动能对时间求导 dE/dt 时，若传动比随时间变化（CVT/换挡），会多出一项含 dig/dt 的附加项！",
          "24": "用能量/功率方程推导行驶方程（下）：固定挡位 dig/dt = 0，与力矩法得出完全一致的行驶方程与 δ 表达式。"
        },
        plainHtml: String.raw`
          <p><strong>为什么汽车加速时，惯性力不是牛顿第二定律的 $m a$，而是多乘了一个永远大于 1 的系数 $\delta$（写成 $F_j = \delta m \dfrac{\mathrm{d}v}{\mathrm{d}t}$）？</strong></p>
          <p>打个极其形象的比方：你在平地上推一辆 1.5 吨的车往前冲，你不仅要把 1.5 吨的车身整体向前推快（平动惯性 $m a$），还得同时把四个沉重的车轮搓得转得更快（车轮角加速度 $\varepsilon_w = a/r$），更狠的是——通过齿轮箱，你还得把发动机那块沉甸甸的飞轮按<strong>总传动比 $i_g i_0$ 倍</strong>的角加速度狂飙起来（$\varepsilon_f = i_g i_0 a/r$）！</p>
          <p>从能量角度看就更震撼了：车速提高到 $v$ 时，飞轮转速是 $i_g i_0 (v/r)$，它的转动动能含<strong>传动比的平方 $(i_g i_0)^2$</strong>！假设 1 挡总传动比是 $12$，平方一下就是 <strong>$144$ 倍</strong>！所以挂 1 挡猛踩油门时，小小一块发动机飞轮折算出来的等效惯性质量竟能高达几百公斤（1 挡 $\delta$ 常达 $1.4\sim 1.8$）！这就是为什么有些车 1 挡虽然驱动力比 2 挡大，但因为 1 挡的 $\delta$ 实在太大，<strong>在部分低速段 2 挡的加速度反而超过 1 挡</strong>！</p>
        `,
        methodHtml: String.raw`
          <p><strong>汽车直线行驶方程式（全书核心骨架）：</strong></p>
          <p>$$F_t = F_f + F_w + F_i + F_j = G f \cos\alpha + \frac{C_D A u_a^2}{21.15} + G \sin\alpha + \delta m \frac{\mathrm{d}v}{\mathrm{d}t}$$</p>
          <p><strong>旋转质量换算系数 $\delta$（固定挡位）：</strong></p>
          <p>$$\delta = 1 + \frac{\sum I_w}{m r^2} + \frac{I_f i_g^2 i_0^2 \eta_T}{m r^2} = 1 + \delta_1 + \delta_2 i_g^2$$</p>
          <ul>
            <li><strong>道路阻力系数</strong>：$\psi = f\cos\alpha + \sin\alpha$（仅当 $\alpha < 15^\circ$ 小坡度时可近似为 $\psi \approx f + i$）。</li>
            <li><strong>有效惯量折算到轮端（作业第 4 题）</strong>：纯动能等效 $I_{eq,w} = (I_e + I_g)(i_g i_0)^2 + I_0 i_0^2 + \sum I_w$；若按行驶方程乘入传动效率，则为 $I_{eff,w} = (I_e + I_g)(i_g i_0)^2\eta_g\eta_0 + I_0 i_0^2\eta_0 + \sum I_w$。</li>
          </ul>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>速度单位千万别混</strong>：式里风阻 $u_a$ 用 $\mathrm{km/h}$，但加速度 $a = \mathrm{d}v/\mathrm{d}t$ 里的 $v = u_a/3.6$ 必须用 $\mathrm{m/s}$，单位为 $\mathrm{m/s^2}$！</li>
            <li><strong>$\delta$ 随挡位剧变！</strong>：一挡 $i_{g1}$ 最大，$\delta$ 最大；五挡 $i_{g5}$ 最小，$\delta$ 最小接近 $1.06$。算各挡加速度时绝不能全车共用同一个 $\delta$！</li>
            <li><strong>$\eta_T$ 在 $\delta$ 中的物理含义（p.23–24）</strong>：实际飞轮动能是 $\frac{1}{2}I_f\omega_e^2$，并不乘 $\eta_T$；$\delta$ 中出现 $\eta_T$ 是把发动机轴惯性转矩折算到驱动轮端时通过传动系损耗留下的因子，且推导隐含<strong>固定挡位 $\mathrm{d}i_g/\mathrm{d}t=0$</strong>。</li>
            <li><strong>“阻力”可以为负</strong>：下坡时 $F_i < 0$ 变助力，减速时 $F_j < 0$ 变惯性推力。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch2_p019.jpg", caption: "第二章 p.19 坡道阻力与道路阻力系数 ψ" },
          { src: "assets/slides/ch2_p020.jpg", caption: "第二章 p.20 旋转质量换算系数 δ 推导" },
          { src: "assets/slides/ch2_p022.jpg", caption: "第二章 p.22 汽车行驶基本方程式" },
          { src: "assets/slides/ch2_p024.jpg", caption: "第二章 p.24 功率方程推导与 dig/dt 条件" }
        ]
      },
      {
        id: "t-2-balance",
        title: "驱动力—阻力平衡图、动力特性图与功率平衡图",
        priority: "must",
        pages: "第二章 p.25–33",
        pptDeck: "ch2",
        pptPage: 28,
        slidePages: [25, 26, 27, 28, 29, 30, 31, 32, 33],
        pageNotes: {
          "25": "驱动力—行驶阻力平衡图：在驱动力图上叠加水平路面阻力曲线 Ff + Fw，两线之间的竖直高度差就是用来加速或爬坡的“力余量”。",
          "26": "图解求最高车速 uamax：取最高挡（或次高挡）驱动力与 Ff+Fw 的交点；若曲线到最高转速还没相交，则由发动机最高转速限制决定 uamax！",
          "27": "图解求各挡加速度 a = (Ft - Ff - Fw)/(δm)：因 I 挡 δ 过大，部分低速区可能出现 II 挡加速度大于 I 挡。",
          "28": "高频考点！加速时间图解积分 t = ∫(1/a)dv = (1/3.6)∫(1/a)dua，以及相邻挡 1/a（或 a）曲线交点即最佳“动力性换挡点”！",
          "29": "图解求最大爬坡度 imax：等速爬坡 Fi = Ft - (Ff + Fw) = G·sinα，注意大坡度时 Ff = G·f·cosα，精确解法见 p.31。",
          "30": "动力特性图：定义无量纲动力因数 D = (Ft - Fw)/G = ψ + (δ/g)(dv/dt)，把不同车重的动力能力按车重归一化。",
          "31": "用动力特性图求三大指标（含原页根号勘误！）：水平匀速 D=f 定 uamax；小坡度 i≈D-f，大坡度用 D = f·cosα + sinα 精确求解；平路加速 a = g(D-f)/δ。",
          "32": "汽车功率平衡图：把发动机外特性功率 Pe 与阻力折算功率 (Pf+Pw)/ηT 画在同一车速横轴下，交点亦对应最高车速。",
          "33": "后备功率 Pe - (Pf+Pw)/ηT：同一车速下发动机还能多使出来的富余功率，后备功率越大，超车加速与爬坡能力越强。"
        },
        plainHtml: String.raw`
          <p>把行驶方程 $F_t = F_f + F_w + F_i + F_j$ 画成图，就有<strong>“三兄弟”</strong>——本质上是<strong>同一个方程换了三种马甲</strong>，每种都有最拿手的用途：</p>
          <ol>
            <li><strong>老大哥：驱动力—行驶阻力平衡图（$F_t$ vs $u_a$，p.25–29）</strong><br/>最直观！驱动力曲线在上面，平路阻力 $(F_f + F_w)$ 在下面。两线<strong>相交</strong>的地方没余力了 → 那就是<strong>最高车速 $u_{a\max}$</strong>；相交之前两线夹出来的<strong>竖直缝隙越大</strong>，说明能拿来加速或爬坡的余力越足！</li>
            <li><strong>二哥：动力特性图（$D = \dfrac{F_t - F_w}{G}$ vs $u_a$，p.30–31）</strong><br/>把风阻先扣掉再除以车重 $G$，得到无量纲的<strong>动力因数 $D$</strong>。神奇之处在于：$D = \psi + \dfrac{\delta}{g}a$——直接把一条滚阻线 $f$ 画上去，<strong>$D$ 和 $f$ 的竖直距离（小坡度时）直接就是能爬的坡度 $i$</strong>，再乘个 $g/\delta$ 直接就是加速度！</li>
            <li><strong>三弟：功率平衡图（$P_e$ vs $u_a$，p.32–33）</strong><br/>把力两边同乘车速并除以 $3600\eta_T$，画到发动机功率坐标下，发动机功率和阻力需求功率之间的差值就是<strong>后备功率</strong>——它既能看动力性，也是<strong>第 3 章算油耗、选发动机功率和最小传动比的直接桥梁</strong>！</li>
          </ol>
          <p><strong>怎么找“最佳动力换挡点”（老师 10/12 明确强调！）：</strong><br/>假设你在 1 挡地板油加速，什么时候该升 2 挡？绝不是“看发动机最大转矩点”！而是看<strong>同一车速下，1 挡加速度 $a_1(u_a)$ 和 2 挡加速度 $a_2(u_a)$ 谁更大</strong>！在两曲线的<strong>交点车速</strong>前 1 挡更快，交点后 2 挡更快（对应 $1/a$ 倒数曲线的下包络线面积最小，积分时间最短！）。如果一直拉到发动机断油红线转速 1 挡加速度还压着 2 挡，那就干脆踩到最高转速再换！</p>
        `,
        methodHtml: String.raw`
          <p><strong>加速时间积分（必注意横轴单位！）：</strong></p>
          <p>$$t = \int_{v_1}^{v_2} \frac{1}{a(v)}\,\mathrm{d}v = \frac{1}{3.6}\int_{u_{a1}}^{u_{a2}} \frac{1}{a(u_a)}\,\mathrm{d}u_a \quad (u_a\text{ 用 }\mathrm{km/h},\; a\text{ 用 }\mathrm{m/s^2})$$</p>
          <p><strong>精确求最大爬坡度（从 $D = f\cos\alpha + \sin\alpha$ 严格推出，避免抄错 p.31 印错式！）：</strong></p>
          <p>$$\alpha_{\max} = \arcsin\!\left(\frac{D_{\max}}{\sqrt{1 + f^2}}\right) - \arctan f, \qquad i_{\max} = \tan\alpha_{\max}$$</p>
          <p>小坡度（$\alpha < 15^\circ$）简化：$i_{\max} \approx D_{\max} - f$。</p>
          <p><strong>功率平衡与后备功率（kW）：</strong></p>
          <p>$$P_e = \frac{(F_f + F_w + F_i + F_j)\,u_a}{3600\,\eta_T}, \qquad P_{\text{后备}} = P_e - \frac{(F_f + F_w)\,u_a}{3600\,\eta_T}$$</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>原课件 p.31 重大公式笔误勘误！</strong>：原页大坡度展开式 $\alpha_{\max} = \arcsin\frac{D_{I\max} - f\sqrt{1+D_{I\max}^2+f^2}}{1+f^2}$ 根号内误把 <strong>$-D_{I\max}^2$</strong> 印成了 <strong>$+D_{I\max}^2$</strong>！考试最稳妥零失误的写法是用辅助角公式：$\alpha_{\max} = \arcsin\left(\frac{D_{\max}}{\sqrt{1+f^2}}\right) - \arctan f$，再算 $i_{\max}=\tan\alpha_{\max}$。</li>
            <li><strong>求 $1/a$ 积分面积忘除以 $3.6$</strong>：如果图上横轴是 $\mathrm{km/h}$、纵轴是 $\mathrm{s^2/m}$，直接数格子算出的面积必须除以 $3.6$ 才是秒数 $t$！</li>
            <li><strong>对比驱动力交点 ≠ 对比加速度交点</strong>：因为相邻挡 $\delta_1 \neq \delta_2$，所以 $F_{t1}=F_{t2}$ 的交点<strong>不是</strong>最佳动力换挡点，必须算完 $a_k = (F_{tk}-F_f-F_w)/(\delta_k m)$ 再找交点！</li>
            <li><strong>曲线不相交怎么定最高车速（p.26 思考题）</strong>：如果最高挡驱动力曲线在最高转速 $n_{\max}$ 处依然高于 $F_f + F_w$（没有交点），说明动力有富余但转不动了，此时最高车速由<strong>发动机最高转速</strong> $u_{a\max} = 0.377 r n_{\max}/(i_{g\min}i_0)$ 决定。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-10-12 00:55–00:58",
            tag: "高频核心考点",
            text: "最佳动力换挡点必须比较同一车速下相邻挡位的加速度（或 $1/a$ 曲线下包络线），不可忽略不同挡位旋转质量换算系数 $\delta$ 的差异，也不可直接按最大转矩点换挡。"
          }
        ],
        figures: [
          { src: "assets/slides/ch2_p026.jpg", caption: "第二章 p.26 驱动力—阻力平衡图求最高车速" },
          { src: "assets/slides/ch2_p028.jpg", caption: "第二章 p.28 加速度倒数图解积分与动力换挡点" },
          { src: "assets/slides/ch2_p031.jpg", caption: "第二章 p.31 动力特性图求三大指标（注意根号勘误）" },
          { src: "assets/slides/ch2_p033.jpg", caption: "第二章 p.33 功率平衡图与后备功率" }
        ]
      }
    ]
  },
  {
    id: "sec-2-3",
    chapter: "ch2",
    shortTitle: "2.3 动态轴荷与附着利用",
    title: "第二章 2.3 驱动—附着条件、动态轴荷、附着利用率与附着率",
    summary: "啃下第二章最硬核计算题模块：学会推导加速/上坡动态轴荷，分清附着利用率与附着率，比较 FF/FR/4WD 优劣并算清三种极限工况（作业第5题）。",
    pptLabel: "2 汽车的动力性.pdf（p.34–46）",
    replayLabel: "10/12 01:15–01:30 · 10/19 00:00–00:55",
    defaultDeck: "ch2",
    defaultPage: 41,
    topics: [
      {
        id: "t-2-load",
        title: "驱动—附着充要条件与动态法向轴荷分解",
        priority: "must",
        pages: "第二章 p.34–39",
        pptDeck: "ch2",
        pptPage: 38,
        slidePages: [34, 35, 36, 37, 38, 39],
        pageNotes: {
          "34": "第三节过渡页：《汽车行驶的附着特性》。",
          "35": "行驶充要条件：驱动条件 Ft ≥ Ff+Fw+Fi（必要非充分）＋ 附着条件 Fxi = Ft - Ffi ≤ Fzi·φ（Cφi ≤ φ），合为 Ff+Fw+Fi ≤ Ft ≤ Fzi·φ。",
          "36": "附着力决定因素：路面/轮胎/车速决定附着系数 φ，车辆布局/车身气动/加速坡道决定驱动轴动态法向载荷 Fz。",
          "37": "整车纵平面受力全图与对前后接地点 M2、M1 取矩：导出前后轮法向反作用力 Fz1、Fz2 的完整四项表达式。",
          "38": "法向载荷四大组成①②③：静态坡道分量 Fzs、平动＋旋转惯性动态分量 Fzd（加速前轴减载、后轴增载！）、前后轴气动升力 Fzw。",
          "39": "组成④ 滚阻力偶项 G(rf/L)cosα（较小常忽略），给出实用简化轴荷式，并设问：四驱需满足什么条件才能用足全部附着力？"
        },
        plainHtml: String.raw`
          <p>发动机给得出力气（满足驱动条件），不代表车子一定能往前跑——冰面上狂踩油门轮子原地干嚎、车纹丝不动，就是撞上了<strong>附着条件天花板</strong>！所以车能正常往前走必须两头夹逼：<strong>阻力 $\le$ 驱动力 $\le$ 驱动轴附着力</strong>。</p>
          <p><strong>动态轴荷一句话口诀：“起步抬头、刹车点头”！</strong></p>
          <ul>
            <li>你猛踩油门往前加速（$a_x > 0$）或者爬上坡（$\alpha > 0$）时，车头会微微抬起来、车尾往下蹲——这在力学上意味着一部分重量从前轴<strong>搬家转移到了后轴</strong>！</li>
            <li>转移了多少呢？就是 $m a_x \dfrac{h_g}{L}$（加速转移）和 $G \dfrac{h_g}{L}\sin\alpha$（上坡转移）！质心 $h_g$ 越高、轴距 $L$ 越短，这种“前轻后重”的载荷转移就越猛烈。</li>
            <li>同时别忘了高速时的<strong>空气升力 $F_{zw1}, F_{zw2}$</strong>，它会把对应车轴往上托、减小法向载荷。</li>
          </ul>
          <p><strong>随时检验正负号的神技</strong>：把你写出来的 $F_{z1}$ 和 $F_{z2}$ 加起来，所有加减速项、坡道力矩项、滚阻力偶项必须<strong>全部两两抵消</strong>，严格等于 $G\cos\alpha - F_{zw1} - F_{zw2}$！如果抵消不掉，百分百是符号写错了！</p>
        `,
        methodHtml: String.raw`
          <p><strong>实用动态轴荷公式（忽略旋转惯性力偶与滚阻力偶，p.39）：</strong></p>
          <p>$$F_{z1} = G\left(\frac{b}{L}\cos\alpha - \frac{h_g}{L}\sin\alpha\right) - m a_x \frac{h_g}{L} - F_{zw1}$$</p>
          <p>$$F_{z2} = G\left(\frac{a}{L}\cos\alpha + \frac{h_g}{L}\sin\alpha\right) + m a_x \frac{h_g}{L} - F_{zw2}$$</p>
          <p>其中 $a$ 为<strong>质心到前轴距离</strong>，$b$ 为<strong>质心到后轴距离</strong>，$L = a + b$ 为轴距，$h_g$ 为质心高度。静止水平时：前轴占比 $= b/L$，后轴占比 $= a/L$（<strong>离质心越近的轴，扛的重担越重！</strong>）。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>千万别把 $a/L$ 和 $b/L$ 写反！</strong>：前轴静载占比是 <strong>$b/L$</strong>（质心到<strong>后轴</strong>的距离比轴距），后轴静载占比是 <strong>$a/L$</strong>！想象质心贴到前轴上（$a\to 0, b\to L$），全部重量肯定全压在前轴上，一眼验证！</li>
            <li><strong>距离 $a$ 和加速度 $a_x$ 写清楚下标</strong>：考试解题建议加速度写成 $a_x$ 或 $\mathrm{d}v/\mathrm{d}t$，免得自己算到一半把质心距 $a$ 当加速度代进去了。</li>
            <li><strong>滚阻不能重复扣（老师 10/12 重点强调！）</strong>：写驱动轮地面附着极限时，驱动轮自己的滚动阻力 $f F_{z,\text{drive}}$ 已经在车轮转矩到地面纵向力 $F_x = F_t - F_{f,\text{drive}}$ 时扣掉了！因此整车地面纵向平衡式是 $F_{x,\text{drive}} = f F_{z,\text{非驱动}} + F_w + G\sin\alpha + m a_x$，<strong>只能另扣从动轴滚阻，绝不能再扣整车滚阻 $fG$</strong>！</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-10-12 01:26–01:30",
            tag: "计算核心陷阱",
            text: "在分析附着极限与整车纵向平衡时，必须清楚驱动轮滚阻与从动轮滚阻各自怎么入账，切忌把驱动轮滚阻在整车地面力平衡中重复扣除一遍。"
          }
        ],
        figures: [
          { src: "assets/slides/ch2_p035.jpg", caption: "第二章 p.35 驱动—附着充要条件" },
          { src: "assets/slides/ch2_p037.jpg", caption: "第二章 p.37 整车纵平面受力与取矩" },
          { src: "assets/slides/ch2_p038.jpg", caption: "第二章 p.38 轴荷的静态、动态与升力分量" },
          { src: "assets/slides/ch2_p039.jpg", caption: "第二章 p.39 简化动态轴荷公式" }
        ],
        quizIds: ["q2-1"]
      },
      {
        id: "t-2-util",
        title: "附着利用率、附着率、等效坡度 q 与 FF/FR/4WD 对比",
        priority: "must",
        pages: "第二章 p.40–46",
        pptDeck: "ch2",
        pptPage: 41,
        slidePages: [40, 41, 42, 43, 44, 45, 46],
        pageNotes: {
          "40": "附着利用率推导（保留滚阻力偶项）：由 φFz = Gsinα + m·a + f(G-Fz) 联立轴荷，前驱得 Fz1 = G[b+(hg-r)f]/[L+(φ+f)hg]，后驱得 Fz2 = G[a-(hg-r)f]/[L-(φ+f)hg]。",
          "41": "附着利用率核心汇总表：忽略滚阻力偶时（常用）λFWD=(b+fhg)/[L+(φ+f)hg]、λRWD=(a-fhg)/[L-(φ+f)hg]；再忽略滚阻得 λFWD=b/(L+φhg)、λRWD=a/(L-φhg)。",
          "42": "低挡加速/上坡附着率：忽略风阻与滚阻、取 δ=1，定义等效坡度 q = i + ax/(g·cosα)，推出后驱附着率 Cφ2 = q / [a/L + (hg/L)q]。",
          "43": "前驱附着率 Cφ1 = q / [b/L - (hg/L)q]，反解最大等效坡度 qmax（FF 分母为 1/φ + hg/L，FR 为 1/φ - hg/L）；引入四驱后轴转矩分配系数 Φ。",
          "44": "固定转矩分配四驱（前后轴比 1-Φ 与 Φ）：两轴附着率一般不等，谁的 Cφ 大谁先打滑，整车最大等效坡度被附着率更大的那一轴卡脖子！",
          "45": "理想可变分配四驱（前后轴同时达极限）：qmax = φ（附着利用率 100%）；右图对比 50:50 四驱、锁止四驱、后驱、前驱曲线。",
          "46": "高速直线行驶附着率：即便坡度和加速度为 0，车速越高风阻按 u² 暴涨、空气升力把后轮托轻，后驱附着率 Cφ2 = (Ff+Fw)/(Ga/L - Fzw2) 急剧攀升，高速也能打滑！"
        },
        plainHtml: String.raw`
          <p><strong>这一节 7 页，全靠一张“逻辑对照表”彻底打通，再也不会把“附着利用率”和“附着率”搞混！</strong></p>
          <ul>
            <li><strong>附着利用率 $\lambda_\varphi = \dfrac{F_{\varphi,\text{单轴}}}{F_{\varphi,\text{四驱}}}$（越大越好，满分为 100%）</strong>：衡量两驱车到底把整车总重量的“几成”压在了驱动轮上用来抓地！加速/爬坡时重心往后压，所以<strong>路面附着系数 $\varphi$ 越高、猛加速越狠，前驱（FF）的利用率越往下掉，后驱（FR）的利用率越往上涨</strong>。</li>
            <li><strong>但是！绝不能背死结论“后驱附着利用率永远比前驱高”！</strong>（作业第 5 题狠狠打脸！）前置前驱车发动机全压在车头，静态前轴荷高达 61.5%；前置后驱车后轴静载才 44.3%。在低附着冰雪路（$\varphi=0.2$）甚至 $\varphi=0.7$ 时，因为静态家底太厚，FF 的附着利用率反而还高于 FR！</li>
            <li><strong>四驱车为什么也会打滑、未必达到 100% 利用率？（p.44–45）</strong>：如果是一台死板的 50:50 固定分配四驱，加速时重量转移到后轴（后轴重、前轴轻），可前后轴还在平分力气，结果<strong>变轻的前轴率先打滑</strong>，整车就被前轴卡死了，后轴空有一身附着余量使不出来！只有能按动态轴荷实时调节分配比例的<strong>理想智能四驱</strong>，才能让四轮同时触顶，实现 $q_{\max} = \varphi$。</li>
          </ul>
        `,
        methodHtml: String.raw`
          <table class="nice-table">
            <thead><tr><th>模型近似层级</th><th>前驱（FF）</th><th>后驱（FR）</th></tr></thead>
            <tbody>
              <tr><td>附着利用率（计入从动轴滚阻，忽略滚阻力偶，作业5常用）</td><td>$\lambda_{\varphi 1} = \dfrac{b + f h_g}{L + (\varphi + f)h_g}$</td><td>$\lambda_{\varphi 2} = \dfrac{a - f h_g}{L - (\varphi + f)h_g}$</td></tr>
              <tr><td>附着利用率（忽略滚阻）</td><td>$\lambda_{\varphi 1} = \dfrac{b}{L + \varphi h_g}$</td><td>$\lambda_{\varphi 2} = \dfrac{a}{L - \varphi h_g}$</td></tr>
              <tr><td>低挡附着率（等效坡度 $q = i + \frac{a_x}{g\cos\alpha}$）</td><td>$C_{\varphi 1} = \dfrac{q}{b/L - (h_g/L)q}$</td><td>$C_{\varphi 2} = \dfrac{q}{a/L + (h_g/L)q}$</td></tr>
              <tr><td>最大等效坡度 $q_{\max}$</td><td>$q_{\max,1} = \dfrac{b/L}{1/\varphi + h_g/L}$</td><td>$q_{\max,2} = \dfrac{a/L}{1/\varphi - h_g/L}$</td></tr>
            </tbody>
          </table>
          <p><strong>作业第 5 题三工况“绝对通用铁律”</strong>：求附着限制下的 ① 水平匀速最高车速、② 最大爬坡度、③ 水平最大加速度时，<strong>三种工况的动态轴荷完全不同，必须分别重新列写 $F_{z1}, F_{z2}$ 与纵向平衡方程</strong>，绝不能拿某一个工况算出的固定附着力通吃三问！</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>p.41 后驱分母的减号不是印错！</strong>：$L - (\varphi + f)h_g$ 确实是<strong>减号</strong>——因为后驱加速时载荷往后转移，越加速后轴越重、附着力越大（正反馈），所以分母减小使 $\lambda_{\varphi 2}$ 变大！</li>
            <li><strong>p.40 与 p.41 分子细节差异</strong>：p.40 保留了滚阻力偶项 $G\frac{rf}{L}$，故分子出现 $b+(h_g-r)f$；p.41 忽略该微小项后变成 $b+fh_g$。做题时务必<strong>分子分母使用同一近似层级</strong>，不可混拼！</li>
            <li><strong>四驱车 $C_{\varphi 1}, C_{\varphi 2}$ 取大者受限</strong>：若 $C_{\varphi 1} > C_{\varphi 2}$，前轴先滑，$q_{\max} = \dfrac{b/L}{(1-\Phi)/\varphi + h_g/L}$；反之受后轴限制。</li>
            <li><strong>高速直线匀速也有附着风险（p.46）</strong>：大马力后驱超跑高速巡航时，风阻大增＋气动升力减载，后轮附着率 $C_{\varphi 2}$ 会急剧飙升。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch2_p041.jpg", caption: "第二章 p.41 前驱/后驱附着利用率公式表" },
          { src: "assets/slides/ch2_p043.jpg", caption: "第二章 p.43 等效坡度 qmax 与附着率" },
          { src: "assets/slides/ch2_p044.jpg", caption: "第二章 p.44 固定分配四驱的附着限制" },
          { src: "assets/slides/ch2_p046.jpg", caption: "第二章 p.46 高速行驶附着率急增现象" }
        ],
        quizIds: ["q2-5"]
      }
    ]
  },
  {
    id: "sec-2-4",
    chapter: "ch2",
    shortTitle: "2.4 无级传动与液力变矩器",
    title: "第二章 2.4 无级变速器（CVT）与装有液力变矩器汽车的动力性",
    summary: "理解理想 CVT 为何能逼近等功率发动机，彻底掌握液力变矩器的三个无因次量、透过性定义、与发动机共同工作点求法及锁止偶合区别（作业第2、3题）。",
    pptLabel: "2 汽车的动力性.pdf（p.47–56）",
    replayLabel: "10/19 00:55–01:30 · 10/21 00:00–00:20",
    defaultDeck: "ch2",
    defaultPage: 51,
    topics: [
      {
        id: "t-2-cvt",
        title: "内燃机为何需要变速器与理想 CVT 的动力性意义",
        priority: "normal",
        pages: "第二章 p.47–49",
        pptDeck: "ch2",
        pptPage: 49,
        slidePages: [47, 48, 49],
        pageNotes: {
          "47": "第四节过渡页：《装有液力变矩器汽车的动力性》。",
          "48": "三种发动机对比（活塞式内燃机 vs 理想等功率发动机 vs 活塞式蒸汽机）：内燃机自身后备功率小、低速无转矩，不配变速器动力性极差。",
          "49": "理想无级变速器（CVT）：在效率相同、速比足够宽的理想假设下，传动比连续按 ig = 0.377·r·np / (ua·i0) 调节，可让内燃机始终锁定在最大功率转速 np 工作！"
        },
        plainHtml: String.raw`
          <p><strong>为什么老式蒸汽机几乎不用多挡变速箱，而燃油内燃机非得背一个 6 挡、8 挡甚至 10 挡变速箱？</strong></p>
          <p>看 p.48 三张图一眼秒懂：最理想的动力源叫<strong>“等功率发动机”</strong>——无论车速快慢，它总能输出满格的最大功率 $P_{\max}$，这就意味着车速越低、推力 $F_t = P_{\max}/v$ 越大（呈一条漂亮的双曲线，起步力大无穷、高速后劲十足）。蒸汽机和电机低速段都很接近这个理想梦，可<strong>内燃机很挑食</strong>：转速太低直接熄火，只有在高转速某个窄峰点 $n_p$ 才能憋出最大功率！</p>
          <p>有级变速器（比如 3 挡、5 挡）只能在几个离散车速点“蹭一下”那条等功率双曲线；如果把挡位加到<strong>无穷多挡（即无级变速器 CVT）</strong>，速比可以随时按 $i_g = 0.377\dfrac{r n_p}{u_a i_0}$ 丝滑变化，就能把发动机死死按在最大功率点 $n_p$ 上干活（或者按经济目标死死按在最省油的工作线上）！</p>
        `,
        methodHtml: String.raw`
          <p><strong>理想 CVT 保持最大功率转速 $n_p$ 时的传动比规律（p.49）：</strong></p>
          <p>$$i_g(u_a) = 0.377\,\frac{r n_p}{u_a i_0}, \qquad F_t(u_a) = \frac{3600\,P_{e\max}\eta_T}{u_a}$$</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>切勿把“理论理想”说成“实车必胜”</strong>：真实钢带/链条 CVT 受<strong>速比范围有限、传动效率通常低于 MT、可承受最大转矩受限</strong>及控制策略约束，在很多实车上加速反而比手动挡略慢（见 p.49 底部提示：“条件不具备时，可能降低动力性”）。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch2_p048.jpg", caption: "第二章 p.48 内燃机与等功率发动机对比" },
          { src: "assets/slides/ch2_p049.jpg", caption: "第二章 p.49 理想 CVT 的等功率包络线" }
        ],
        quizIds: ["q2-2"]
      },
      {
        id: "t-2-tc",
        title: "液力变矩器无因次特性、透过性、共同工作点与偶合/锁止",
        priority: "must",
        pages: "第二章 p.50–56",
        pptDeck: "ch2",
        pptPage: 51,
        slidePages: [50, 51, 52, 53, 54, 55, 56],
        pageNotes: {
          "50": "液力变矩器结构与定位：泵轮（主动，连发动机）、涡轮（输出，连变速箱）、导轮（关键增矩元件！）；核心目的不是提动力，而是起步平顺、操作简便。",
          "51": "必背无因次特性页：变矩比 K = TT/TP、速比 i = nT/nP（输出/输入！）、效率 η = Ki、泵轮转矩系数 λP（TP = λP·ρ·g·D⁵·nP²）；随 i 增大 K 下降、η 先升后降。",
          "52": "透过性对比图：非透过性变矩器 λP 恒定，泵轮曲线只有一条抛物线（外界负载变不影响发动机转速）；透过性变矩器 λP 随 i 变，是一族抛物线，负载变化会“透”回发动机侧！",
          "53": "透过性定量指标——透过度 p = TP0/TPc = λP0/λPc（失速点比偶合点）：p=1~1.2 非透过性；p>1.2 透过性；一般轿车 p≥2，其他车辆 1.3~1.8。",
          "54": "必考三步求输出特性（共同工作点）：① 发动机外特性与各速比 i 泵轮抛物线求交点得 (nP, TP)；② 查无因次特性得 K；③ 算 TT=K·TP、nT=i·nP。",
          "55": "液力偶合器工况（K=1，导轮自由空转，η=i<1）与锁止离合器（机械硬连消除滑差，效率骤升，图上呈垂直台阶跳变）对比。",
          "56": "装液力变矩器整车驱动力换算：ua = 0.377·r·nT/i'，Ft = TT·i'·ηT/r（i' 为变矩器后级传动比），图上虚线即为锁止离合器起作用区。"
        },
        plainHtml: String.raw`
          <p><strong>把液力变矩器想象成“面对面吹风的两台电风扇（泡在油里）＋ 中间一块导流板”：</strong></p>
          <ul>
            <li><strong>泵轮（Pump）</strong>：接在发动机上狂转，把油甩出去；</li>
            <li><strong>涡轮（Turbine）</strong>：被高速油流吹着转，带动变速箱和车轮；</li>
            <li><strong>导轮（Stator）</strong>：<strong>最精髓的增矩魔术师！</strong>如果没有导轮，按牛顿第三定律，泵轮给油多大扭矩，油就只能给涡轮多大扭矩（$T_T = T_P$，那叫液力偶合器）。加了固定在壳体上的<strong>导轮</strong>后，它把从涡轮流回来的回油拐个弯狠狠顺着泵轮旋转方向推回去，外壳借给了导轮一个反力矩，使得 <strong>涡轮输出转矩 $T_T = T_P + T_{\text{导轮}} > T_P$</strong>——这就是起步大增矩（$K > 1$）的物理奥秘！</li>
          </ul>
          <p><strong>什么是“透过性”（很多同学看字面发懵，一秒讲透）？</strong><br/>问一个问题：车子突然上大坡、涡轮被憋慢了（速比 $i$ 减小），如果司机油门踩着不动，<strong>发动机能不能“透过”油液感受到外面负载变重了、转速也跟着往下掉？</strong></p>
          <ul>
            <li><strong>非透过性（$p = 1\sim 1.2$）</strong>：泵轮吸收转矩系数 $\lambda_P$ 几乎不随 $i$ 变，画在 $(n_P, T_P)$ 图上只有<strong>孤零零一条抛物线</strong>！和发动机外特性永远只交在一个死点上——外面天塌下来，发动机转速纹丝不动。</li>
            <li><strong>透过性（$p > 1.2$，轿车通常 $p \ge 2$）</strong>：$\lambda_P$ 随速比 $i$ 变化，画出来是<strong>一扇子抛物线族</strong>！负载一变、速比 $i$ 一变，交点就沿着发动机曲线滑动，<strong>扩展了发动机的有效工作转速与转矩范围</strong>，乘用车配合低速高扭矩特性更好用。</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>液力变矩器四大核心公式（p.51、53）：</strong></p>
          <p>$$i = \frac{n_T}{n_P}, \qquad K = \frac{T_T}{T_P}, \qquad \eta = \frac{T_T n_T}{T_P n_P} = K i, \qquad p = \frac{T_{P0}}{T_{Pc}} = \frac{\lambda_{P0}}{\lambda_{Pc}}$$</p>
          <p><strong>求变矩器与发动机共同工作点及输出特性 4 步法（p.54，作业第 3 题 & 第三章油耗衔接必背！）：</strong></p>
          <ol>
            <li>取定一个速比 $i$，从无因次特性图查出对应的 $\lambda_P(i)$ 与 $K(i)$；</li>
            <li>根据 $T_P = \lambda_P \rho g D^5 n_P^2$（按对应单位制）画出该速比 $i$ 的泵轮吸收转矩抛物线；</li>
            <li>与发动机外特性曲线 $T_{tq}(n)$ 求<strong>交点</strong>，读出共同工作点 $(n_P, T_P)$（即发动机此时的转速和转矩）；</li>
            <li>计算涡轮输出 $n_T = i\,n_P$、$T_T = K\,T_P$，再经后级传动比 $i'$ 与效率 $\eta_T'$ 换算成车速 $u_a = 0.377 r n_T/i'$ 与驱动力 $F_t = T_T i' \eta_T'/r$；更换 $i$ 逐点描线！</li>
          </ol>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>速比 $i$ 方向和齿轮传动比完全相反！</strong>：齿轮传动比 $i_g = n_{\text{输入}}/n_{\text{输出}}$（通常 $\ge 1$），而变矩器速比是 <strong>$i = n_T / n_P = \text{输出}/\text{输入}$</strong>（在 $0\sim 1$ 之间）！千万别除反！</li>
            <li><strong>失速点（$i=0$）增矩最大，但效率为 0%！</strong>：起步瞬间涡轮还没转（$n_T=0\Rightarrow i=0$），此时变矩比 $K_0$ 最大，但输出功率 $=0$，效率 $\eta = K\cdot 0 = 0$，发动机输入的功全变成油液发热，所以不能长时间憋在失速工况！</li>
            <li><strong>分清“液力偶合工况”与“机械锁止工况”（p.55）</strong>：高速时导轮单向离合器脱开自由空转，变矩器退化为<strong>液力偶合器</strong>（$K=1, \eta=i < 1$，仍有油液滑差损失）；只有当<strong>锁止离合器接合</strong>把泵轮和涡轮硬卡在一起，才彻底消除液力滑差（效率台阶式跳高，如图 p.55 下方直角折线）！</li>
            <li><strong>透过性 ≠ 效率高</strong>：“透过”只说明外负载变化能传回发动机改变其工作点，不是效率高低的同义词。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-10-21 00:04–00:11；2026-11-09 94:30–98:40",
            tag: "画图与联立必考",
            text: "必须能徒手画出变矩器无因次特性图（$K, \eta, \lambda_P$ 随 $i$ 变化），讲清透过性与非透过性的本质区别，并熟练掌握求共同工作点与输出特性的完整步骤。"
          }
        ],
        figures: [
          { src: "assets/slides/ch2_p051.jpg", caption: "第二章 p.51 液力变矩器无因次特性图" },
          { src: "assets/slides/ch2_p052.jpg", caption: "第二章 p.52 透过性与非透过性抛物线对比" },
          { src: "assets/slides/ch2_p053.jpg", caption: "第二章 p.53 透过度 p 定义与分级" },
          { src: "assets/slides/ch2_p054.jpg", caption: "第二章 p.54 共同工作点与输出特性求解" },
          { src: "assets/slides/ch2_p055.jpg", caption: "第二章 p.55 液力偶合工况与锁止离合器" },
          { src: "../配图/作业2_变矩器特性.svg", caption: "作业第3题补充图：透过性与非透过性概念对比" }
        ],
        quizIds: ["q2-3"]
      }
    ]
  }
);
