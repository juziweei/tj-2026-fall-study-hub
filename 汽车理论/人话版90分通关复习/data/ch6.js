window.VEH_DATA.sections.push(
  {
    id: "sec-6-1",
    chapter: "ch6",
    shortTitle: "6.1 NVH 概述与传递路径",
    title: "第六章 6.1 汽车 NVH 概述、激励源与三大结构传递路径",
    summary: "截至 12/07 第 18 讲已讲内容：建立“激励源→传递路径→响应评价”总框架，锁定本课重点激励源（路面不平度 <100Hz）与核心路径 II（路面→悬架→车身→乘员）。",
    pptLabel: "6 汽车的噪声与振动性能.pdf（p.1–11）",
    replayLabel: "12/02 90:15–94:08 · 12/07 00:00–45:00",
    defaultDeck: "ch6",
    defaultPage: 10,
    topics: [
      {
        id: "t-6-nvh",
        title: "NVH 核心概念、激励源频速分布与三条结构传递路径",
        priority: "must",
        pages: "第六章 p.1–11",
        pptDeck: "ch6",
        pptPage: 10,
        slidePages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
        pageNotes: {
          "1": "第六章封面：《汽车的噪声与振动性能》（NVH Performance of Automobile）。",
          "2": "本章目录上：01 概述、02 噪声与振动评价（全都要会！）、03 动力源噪声与振动（* 标星自学，非考试重点）。",
          "3": "本章目录下：04 路面激励统计特征（必考重难点！）与轮胎噪声（* 自学）、05 风激励噪声（* 自学）、06 汽车振动的传递（核心平顺性！）。",
          "4": "第一节过渡页：《噪声与振动性能的概述》。",
          "5": "NVH 定义：Noise（噪声，听觉感知）、Vibration（振动，触觉感知）、Harshness（声振粗糙度）；由结构传递与空气传播引起。",
          "6": "NVH 研究三大环节：激励源 → 传递路径 → 响应及评价（也是 Teamwork 最后一块任务的主线！）。",
          "7": "主要激励源对比表：内部激励（传统车发动机/进排气、EV 电机啸叫、FCV 离心空压机/风机最大）＋ 外界激励（路面不平度振动 <100Hz 为本课重点、风激励）。",
          "8": "激励源车速与频率规律：低速发动机主导、中速轮胎–路面主导、高速风噪主导；低频发动机与路面振动，中频变速箱与风激励，高频看语音清晰度与声品质。",
          "9": "传递路径总览：经密封隔吸音后空气传递较小，车内 NVH 以结构传递为主。",
          "10": "必背三大结构传递路径框图：路径 I（动力源→悬置→车身→乘员）、路径 II（本课重点建模：路面→悬架→车身→乘员）、路径 III（风激励→车身板件辐射→乘员）。",
          "11": "三类评价对象及决定者：车内 NVH 取决于顾客；系统与零部件指标取决于汽车制造公司；车外噪声取决于政府法规。"
        },
        plainHtml: String.raw`
          <p><strong>先用老师在 12/02 和 12/07 两节课里画好的“战略地图”把第六章彻底拎清：</strong></p>
          <p>第六章名字叫《噪声与振动性能（NVH）》，听起来范围巨大，但老师直接给出了极清晰的考试边界：</p>
          <ol>
            <li><strong>本章考试主体是【平顺性（垂向振动）】</strong>，但<strong>【噪声与振动的评价方法和指标】都要会</strong>！</li>
            <li>目录里带星号 <code>(*)</code> 的三块（动力源噪声振动、轮胎噪声机理、风激励噪声）属于自学拓展，<strong>不是考试重点</strong>！</li>
            <li>全章所有内容严格串在一条 <strong>三段式骨架</strong> 上：<strong>① 激励源（特别是路面不平度 $<100\,\mathrm{Hz}$）$\to$ ② 传递路径（重点建路径 II：路面 $\to$ 悬架 $\to$ 车身 $\to$ 乘员）$\to$ ③ 响应及评价</strong>（这三步也是你们 Teamwork 最后一块任务的核心框架！）。</li>
          </ol>
          <p><strong>新能源汽车（EV/FCV）NVH 的特点（p.7）</strong>：纯电动车没有了发动机的轰鸣“盖住”其他声音（掩蔽效应消失），电机高频电磁啸叫、路面胎噪和高速风噪立刻变得刺耳凸显；燃料电池车（FCV）里最吵的往往是高速旋转的<strong>离心空压机/风机</strong>！</p>
        `,
        methodHtml: String.raw`
          <table class="nice-table">
            <thead><tr><th>结构传递路径</th><th>完整传递链条</th><th>工程隔振/降噪关键部件</th></tr></thead>
            <tbody>
              <tr><td>路径 I</td><td>动力源激励 $\to$ <strong>动力总成悬置</strong> $\to$ 车架/车身板件 $\to$ 乘员</td><td>橡胶/液压悬置</td></tr>
              <tr><td><strong>路径 II（本课重点）</strong></td><td><strong>路面激励 $\to$ 悬架系统 $\to$ 车架/车身板件 $\to$ 乘员</strong></td><td>轮胎、悬架弹簧与减振器、衬套</td></tr>
              <tr><td>路径 III</td><td>风激励 $\to$ 车身板件结构振动辐射 $\to$ 乘员</td><td>气动造型、密封条、板件阻尼</td></tr>
            </tbody>
          </table>
          <p><strong>车速主导源速记（p.8）</strong>：低速看<strong>发动机</strong> $\to$ 中速看<strong>轮胎–路面</strong> $\to$ 高速看<strong>风噪</strong>；<strong>车内主传靠结构传递</strong>（不是空气直传！）。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>车内 NVH 主要通过什么传播？（p.9）</strong>：由于现代驾驶室做了严密的密封与隔吸音处理，空气直传占比已很小，<strong>车内噪声与振动以结构传递为主</strong>！</li>
            <li><strong>三类评价决定者别配错（p.11）</strong>：车内＝<strong>顾客</strong>，系统/零部件＝<strong>车企（制造公司）</strong>，车外噪声＝<strong>政府法规</strong>。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-12-02 90:50–91:43；2026-12-07 11:40、22:51、40:50",
            tag: "全章考试边界与主线",
            text: "第六章考试以平顺性为主，振动与噪声评价方法和指标都要会，标星（*）节为自学非重点；激励源重点抓路面不平度（<100Hz），传递路径重点抓路径 II（路面→悬架→车身→乘员）；“激励表征＋模型传递＋响应评价”也是团队作业末块任务核心。"
          }
        ],
        figures: [
          { src: "assets/slides/ch6_p002.jpg", caption: "第六章 p.2 目录上（注意 * 标星自学范围）" },
          { src: "assets/slides/ch6_p008.jpg", caption: "第六章 p.8 噪声源随车速与频率分布" },
          { src: "assets/slides/ch6_p010.jpg", caption: "第六章 p.10 三条主要结构传递路径" }
        ]
      }
    ]
  },
  {
    id: "sec-6-2",
    chapter: "ch6",
    shortTitle: "6.2 声压级与噪声评价",
    title: "第六章 6.2 汽车噪声的客观与主观评价指标（声压级、A 计权与通过噪声）",
    summary: "12/07 第 18 讲刚讲完 p.12–19（p.20 车内噪声为紧随预习）：吃透声压级 20lg 与声功率/声强级 10lg、不相干声源 +3dB 叠加规律，牢记 A 计权 dB(A) 与 GB 1495 车外通过噪声场地尺寸。",
    pptLabel: "6 汽车的噪声与振动性能.pdf（p.12–20）",
    replayLabel: "12/07 49:26–94:08（p.20 待下讲核对）",
    defaultDeck: "ch6",
    defaultPage: 18,
    topics: [
      {
        id: "t-6-noise",
        title: "声学基础、三大客观分贝级、A 计权主观评价与车外/车内噪声试验",
        priority: "must",
        pages: "第六章 p.12–20",
        pptDeck: "ch6",
        pptPage: 18,
        slidePages: [12, 13, 14, 15, 16, 17, 18, 19, 20],
        pageNotes: {
          "12": "第二节过渡页：《汽车噪声与振动性能的评价》。",
          "13": "声学基础：气体/液体只能传纵波，固体可传纵/横/复杂波；c = λf，常温空气 c≈340 m/s，人耳听域 20–20000 Hz（波长 17 m ~ 1.7 cm）；噪声分 ABN/FBN/SBN。",
          "14": "客观指标① 声压级 LP = 20·lg(P/P0)：听阈基准声压 P0 = 2×10⁻⁵ Pa（0 dB），痛阈 20 Pa（120 dB，相差 10⁶ 倍所以取对数！）。",
          "15": "客观指标② 声功率级 LW̄ = 10·lg(W̄/W̄0)：基准 W̄0 = 10⁻¹² W（0 dB），1 W 为 120 dB；W̄ = S·Pe²/(ρc)，空气声阻抗 ρc≈412.3 kg/(m²·s)（原页单位印错已勘误）；声功率是声源固有属性与距离无关。",
          "16": "客观指标③ 声强级 LI = 10·lg(I/I0)：I = W̄/S = Pe²/(ρc)，基准 I0 = 10⁻¹² W/m²（0 dB），1 W/m² 为 120 dB（原页末行误沿用“声压级”，实指声强级！）。",
          "17": "主观指标① 响度 N (sone) 与响度级 LN (phon)：以 1000 Hz 纯音为基准，40 phon = 1 sone，每增 10 phon 响度翻倍，N = 2^[0.1(LN-40)]。",
          "18": "老师重点强调！主观指标② 计权声压级——重点记住 A 计权 dB(A)（1000Hz 不衰减，低频大幅衰减如 100Hz 减约 20dB，最符合人耳听感）＋ ③ 语音清晰度（1/3倍频程百分数）。",
          "19": "车外通过噪声评价（GB 1495-2002）：半径 50 m 无大反射物，测试段长 20 m，传声器在中心线两侧 7.5±0.05 m、高 1.2±0.02 m，测最大 dB(A)（必须严格定距因为声压级随距离衰减！）。",
          "20": "【预习】车内噪声评价三项：怠速总声压级、车内噪声线性度（A 计权随转速越近直线主观越平顺）、阶次噪声（把频谱关联到旋转件转速阶次）。"
        },
        plainHtml: String.raw`
          <p><strong>一、为什么声压级前面乘 $20$，而声功率级、声强级前面乘 $10$？（p.14–16，听懂了绝对忘不掉！）</strong></p>
          <p>人耳极其夸张：刚能听见的蚊子嗡嗡声（听阈 $P_0 = 2\times 10^{-5}\,\mathrm{Pa}$）和把耳膜震痛的喷气飞机声（痛阈 $20\,\mathrm{Pa}$）相差整整<strong>一百万倍（$10^6$）</strong>！直接写帕斯卡小数点能把人看瞎，于是科学家引入对数单位<strong>分贝（dB）</strong>，能量比每翻 10 倍加 $10\,\mathrm{dB}$：</p>
          <ul>
            <li>声功率 $\bar W$ 和声强 $I$ 本身都是<strong>能量（功率）量</strong>，所以直接 $10\lg(\bar W/\bar W_0)$、$10\lg(I/I_0)$；</li>
            <li>而声强和声压是<strong>平方关系</strong>：$I = \dfrac{P_e^2}{\rho c}$！所以 $10\lg\dfrac{I}{I_0} = 10\lg\left(\dfrac{P}{P_0}\right)^2 = \mathbf{20\lg\dfrac{P}{P_0}}$！那个 $20$ 就是平方跳到对数前面变出来的！</li>
          </ul>
          <p><strong>二、必考小算题：两台一样的 80 dB 发动机同时开，总声压级是 160 dB 吗？</strong><br/><strong>当然不是！</strong>分贝绝对不能直接相加！两个相互独立（不相干）的同级声源叠加，是<strong>能量（声强 / 声压平方）翻倍</strong>：$L_{P\text{总}} = 80 + 10\lg 2 \approx \mathbf{83.0\,\mathrm{dB}}$！如果是同一声源声压幅值直接翻倍（$P' = 2P$），那才是 $+20\lg 2 \approx +6\,\mathrm{dB}$！</p>
          <p><strong>三、为什么工程上几乎全用“A 计权声级 $\mathrm{dB(A)}$”？（老师 12/07 89:08 重点强调！）</strong><br/>人耳是个“偏心的传感器”：同样物理声压 $60\,\mathrm{dB}$ 的声音，放在中高频 $1000\sim 4000\,\mathrm{Hz}$ 会觉得刺耳响亮，放在低频 $50\sim 100\,\mathrm{Hz}$ 人耳几乎听不太清！如果直接拿麦克风测原始声压级，低频轰隆声会把总分贝顶得很高，但人耳其实没觉得那么吵。于是<strong>A 计权网络（滤波器）</strong>以 $1000\,\mathrm{Hz}$ 为 0 修正基准，故意把低频段狠狠削掉（例如 $100\,\mathrm{Hz}$ 减约 $20\,\mathrm{dB}$），让仪器读出的 $\mathrm{dB(A)}$ 和人耳真实响度感受高度一致！</p>
        `,
        methodHtml: String.raw`
          <table class="nice-table">
            <thead><tr><th>指标</th><th>公式</th><th>听阈基准（0 dB）</th><th>痛阈（120 dB）</th><th>随距离变化？</th></tr></thead>
            <tbody>
              <tr><td>声压级 $L_P$</td><td>$20\lg(P/P_0)$</td><td>$P_0 = 2\times 10^{-5}\,\mathrm{Pa}$</td><td>$20\,\mathrm{Pa}$</td><td>随距离增大而衰减</td></tr>
              <tr><td>声功率级 $L_{\bar W}$</td><td>$10\lg(\bar W/\bar W_0)$</td><td>$\bar W_0 = 10^{-12}\,\mathrm{W}$</td><td>$1\,\mathrm{W}$</td><td><strong>声源固有属性，与距离无关</strong></td></tr>
              <tr><td>声强级 $L_I$</td><td>$10\lg(I/I_0)$</td><td>$I_0 = 10^{-12}\,\mathrm{W/m^2}$</td><td>$1\,\mathrm{W/m^2}$</td><td>随距离增大而衰减</td></tr>
            </tbody>
          </table>
          <p><strong>通用分贝合成公式（$n$ 个不相干声源）：</strong></p>
          <p>$$L_{P\text{总}} = 10\lg\left(\sum_{k=1}^n 10^{L_{Pk}/10}\right) \;\xrightarrow{\text{两同级声源}}\; L_P + 3.01\,\mathrm{dB}; \qquad N = 2^{0.1(L_N - 40)}\;(\mathrm{sone})$$</p>
          <p><strong>车外通过噪声 GB 1495 关键尺寸速记</strong>：无反射场半径 $R=50\,\mathrm{m}$，测试段 $20\,\mathrm{m}$，传声器距中心线 <strong>$7.5\pm 0.05\,\mathrm{m}$</strong>、离地高 <strong>$1.2\pm 0.02\,\mathrm{m}$</strong>，取最大 $\mathrm{dB(A)}$。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>两处原课件 p.15、p.16 勘误！</strong>：
              <ul>
                <li>p.15 空气声阻抗单位误印成 <code>412.3 kg/sm²</code>，规范单位应为 <strong>$\mathrm{kg/(m^2\cdot s)} = \mathrm{Pa\cdot s/m}$</strong>；</li>
                <li>p.16 末行沿用了 p.14 模板误印成“听阈对应的<strong>声压级</strong>为 0 dB”，结合本页主题与基准 $I_0=10^{-12}\,\mathrm{W/m^2}$，实际指的是<strong>声强级 $L_I$</strong>！</li>
              </ul>
            </li>
            <li><strong>p.17 响度文字小瑕疵</strong>：“每增加 10 phon 响度翻倍（$\times 2$）”，只在 40→50 phon 时恰好是 $+1\,\mathrm{sone}$（1→2），50→60 phon 是 2→4（$+2\,\mathrm{sone}$），计算务必以公式 $N=2^{0.1(L_N-40)}$ 为准！</li>
            <li><strong>切忌把两个声压级直接算数相加</strong>：80 dB ＋ 80 dB = 83 dB（绝不是 160 dB！）。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-12-07 89:08–89:27",
            tag: "噪声主观评价必背",
            text: "老师明确强调：噪声主观评价指标中，重点记住计权声压级（特别是 A 计权 $\mathrm{dB(A)}$），理解以 $1000\,\mathrm{Hz}$ 为基准、按人耳听觉特性对低频衰减修正的物理意义。"
          }
        ],
        figures: [
          { src: "assets/slides/ch6_p014.jpg", caption: "第六章 p.14 声压级 LP = 20lg(P/P0)" },
          { src: "assets/slides/ch6_p016.jpg", caption: "第六章 p.16 声强级 LI（注意末行印错）" },
          { src: "assets/slides/ch6_p018.jpg", caption: "第六章 p.18 A/B/C 计权网络衰减曲线" },
          { src: "assets/slides/ch6_p019.jpg", caption: "第六章 p.19 车外通过噪声试验场布置" }
        ],
        quizIds: ["q6-1", "q6-2"]
      }
    ]
  },
  {
    id: "sec-6-3",
    chapter: "ch6",
    shortTitle: "6.3 汽车振动与平顺性评价",
    title: "第六章 6.3 人体对振动的敏感特性、ISO 2631 与加权加速度均方根值",
    summary: "【原课件预习精讲】掌握人体垂向/水平最敏感频段、ISO 2631 三界限与 12 分量体系、单轴加权均方根 aw 三种算法及国标 GB/T 4970 三轴合成公式（水平系数 1.4）。",
    pptLabel: "6 汽车的噪声与振动性能.pdf（p.21–28）",
    replayLabel: "截至 12/07 尚未讲到 · 原课件完整预习",
    defaultDeck: "ch6",
    defaultPage: 26,
    topics: [
      {
        id: "t-6-vib-eval",
        title: "ISO 2631 演进、人体敏感频段与总加权加速度均方根 aw0",
        priority: "preview",
        pages: "第六章 p.21–28",
        pptDeck: "ch6",
        pptPage: 26,
        slidePages: [21, 22, 23, 24, 25, 26, 27, 28],
        pageNotes: {
          "21": "ISO 2631 (1974) 三界限（1–80Hz 加速度 rms）：暴露界限（安全上限）、疲劳—工效降低界限（工作效率）、舒适降低界限（主观舒适）。",
          "22": "1974 版双对数曲线与比例关系：暴露界限 = 2 倍疲劳界限（+6 dB）；舒适界限 = 1/3.15 疲劳界限（-10 dB）；列出了四大局限性。",
          "23": "ISO 2631 演进：1985 版改为强调健康/活动/不适/晕动病（0.05–0.5 Hz 低频晕车！）；1997 版升级为坐姿 12 分量、0.5–80 Hz、频率加权＋轴加权；我国对应 GB/T 4970-1996。",
          "24": "必记人体共振与最敏感频段！腹系统 3–6 Hz、头颈肩 20–30 Hz、眼球 60–90 Hz；最敏感频段：垂直 4–12.5 Hz，水平 0.5–2 Hz（3 Hz 以下人对水平晃动比垂直更难受！）。",
          "25": "坐姿 12 个振动分量与轴加权系数表：脚 3 线 + 座椅 3 线 + 座椅 3 角 + 靠背 3 线。",
          "26": "频率加权函数 W(f) 曲线与分段式：垂向用 wk(f)（在 4–12.5Hz 为 1），水平用 wd(f)（在 0.5–2Hz 为 1），靠背 x 用 wc(f)，角振动用 we(f)。",
          "27": "单轴加权加速度均方根值 aw 的三种等价算法：① 时域滤波法（采样 T=120s）；② 1/3 倍频带合成法（23 个中心频带）；③ 功率谱密度积分法 aw = [∫ W²(f)·Ga(f) df]^(1/2)。",
          "28": "总加权加速度均方根 aw0 = [(1.4awx)² + (1.4awy)² + awz²]^(1/2)（GB/T 4970 水平轴加权 1.4！）与加权振级 Law = 20·lg(aw/a0)（a0 = 10⁻⁶ m/s²）及舒适度分级表（<0.315 舒适）。"
        },
        plainHtml: String.raw`
          <p><strong>把“振动评价”和刚刚学过的“A 计权噪声评价”类比一下，瞬间融会贯通！</strong></p>
          <p>人耳对不同频率的声音敏感度不一样，所以噪声要做 A 计权；<strong>人体内脏和骨架对不同频率的颠簸敏感度也完全不一样</strong>，所以平顺性评价也要做<strong>频率加权 $W(f)$</strong>＋<strong>方向轴加权</strong>！</p>
          <ul>
            <li><strong>为什么 4–12.5 Hz 的上下颠簸让人最想吐、最难受？（p.24）</strong>因为人的腹腔内脏系统固有频率正好在 <strong>$3\sim 6\,\mathrm{Hz}$</strong>（胃肠跟着车厢共振！），所以人体对<strong>垂直方向 $4\sim 12.5\,\mathrm{Hz}$</strong> 最敏感（对应悬架垂向频率加权 $w_k(f)$ 在这片平台区取满权重 $1.0$）；</li>
            <li><strong>为什么大巴车左右慢悠悠一晃一晃更容易让人晕车？</strong>因为人体对<strong>水平方向 $0.5\sim 2\,\mathrm{Hz}$</strong> 最敏感（低于 $3\,\mathrm{Hz}$ 时，人对左右/前后晃动的厌恶程度远高于上下颠！而且 $0.05\sim 0.5\,\mathrm{Hz}$ 超低频正是引发晕动病恶心的元凶），所以在国标 <strong>GB/T 4970</strong> 合成座椅三轴总振动时，水平两轴 $x, y$ 要额外乘以放大系数 <strong>$1.4$</strong>！</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>单轴加权均方根 $a_w$（功率谱法最常与后文理论模型对接，p.27）：</strong></p>
          <p>$$a_w = \left[\int_{0.45}^{90} W^2(f)\,G_a(f)\,\mathrm{d}f\right]^{1/2} \quad (\text{亦可用时域滤波法或 1/3 倍频带 23 段合成})$$</p>
          <p><strong>国标 GB/T 4970 座椅三轴总加权加速度均方根 $a_{w0}$ 与加权振级 $L_{aw}$（p.28）：</strong></p>
          <p>$$a_{w0} = \left[(1.4\,a_{wx})^2 + (1.4\,a_{wy})^2 + a_{wz}^2\right]^{1/2}, \qquad L_{aw} = 20\lg\frac{a_w}{a_0} \quad (a_0 = 10^{-6}\,\mathrm{m/s^2})$$</p>
          <table class="nice-table">
            <thead><tr><th>人体方向 / 部位</th><th>最敏感频段 / 固有频率</th><th>对应频率加权函数（满权 1.0 平台区）</th></tr></thead>
            <tbody>
              <tr><td>垂直方向（座椅 $z_s$）</td><td><strong>$4\sim 12.5\,\mathrm{Hz}$</strong>（腹系统 $3\sim 6\,\mathrm{Hz}$）</td><td>$w_k(f)$（$4\sim 12.5\,\mathrm{Hz}$ 取 $1$）</td></tr>
              <tr><td>水平方向（座椅 $x_s, y_s$）</td><td><strong>$0.5\sim 2\,\mathrm{Hz}$</strong>（$<3\,\mathrm{Hz}$ 水平比垂直更敏感）</td><td>$w_d(f)$（$0.5\sim 2\,\mathrm{Hz}$ 取 $1$）</td></tr>
              <tr><td>舒适度门槛</td><td colspan="2">$a_{w0} < 0.315\,\mathrm{m/s^2}$ 为<strong>舒适</strong>；$> 2.0\,\mathrm{m/s^2}$ 为非常不舒适</td></tr>
            </tbody>
          </table>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>ISO 2631 (1974) 三界限比例别记混</strong>：暴露界限是疲劳界限的 <strong>2 倍（$+6\,\mathrm{dB}$）</strong>，舒适界限是疲劳界限的 <strong>$1/3.15$（$-10\,\mathrm{dB}$）</strong>！</li>
            <li><strong>水平轴加权系数 1.4 别漏平方</strong>：在 $a_{w0} = \sqrt{(1.4a_{wx})^2 + (1.4a_{wy})^2 + a_{wz}^2}$ 中，$1.4$ 在括号平方里面（$1.4^2 \approx 2$），垂向 $a_{wz}$ 系数为 $1$。</li>
            <li><strong>振级基准值 $a_0 = 10^{-6}\,\mathrm{m/s^2}$</strong>，与声压级基准 $P_0 = 2\times 10^{-5}\,\mathrm{Pa}$ 区分开！</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch6_p024.jpg", caption: "第六章 p.24 人体固有频率与垂向/水平敏感频段" },
          { src: "assets/slides/ch6_p026.jpg", caption: "第六章 p.26 四种频率加权函数 W(f)" },
          { src: "assets/slides/ch6_p027.jpg", caption: "第六章 p.27 单轴加权加速度均方根 aw 三种算法" },
          { src: "assets/slides/ch6_p028.jpg", caption: "第六章 p.28 总加权均方根 aw0 与舒适度分级" }
        ]
      }
    ]
  },
  {
    id: "sec-6-4",
    chapter: "ch6",
    shortTitle: "6.4 路面激励统计特征（重难点）",
    title: "第六章 6.4 路面不平度空间/时间功率谱密度与速度白噪声特征",
    summary: "【老师 12/02 提前预警极易两极分化！当前按原课件完整精讲】彻底打通空间谱 Gq(n) 到时间谱 Gq(f) 的变换，一眼看懂为何 W=2 时路面速度输入是水平白噪声且正比于车速 v！",
    pptLabel: "6 汽车的噪声与振动性能.pdf（p.29–33）",
    replayLabel: "12/02 92:10 提前预警 · 原课件深度精讲",
    defaultDeck: "ch6",
    defaultPage: 33,
    topics: [
      {
        id: "t-6-road",
        title: "路面空间功率谱密度 Gq(n) 到时间谱 Gq(f) / Gq̇(f) 推导与白噪声本质",
        priority: "must",
        pages: "第六章 p.29–33",
        pptDeck: "ch6",
        pptPage: 33,
        slidePages: [29, 30, 31, 32, 33],
        pageNotes: {
          "29": "第四节过渡页：《路面激励下的轮胎噪声与振动》（其中“轮胎噪声分类及机理”标星自学，核心全在这 4 页路面统计特征！）。",
          "30": "随机过程基础：路面纵断面 q(l) 视为平稳各态历经随机过程；自相关函数 Rq(τ) 与功率谱密度 Sq(f) 互为傅里叶变换对，功率谱曲线下面积＝过程均方值（总能量）！",
          "31": "ISO/GB 7031 空间频率功率谱拟合式 Gq(n) = Gq(n0)·(n/n0)^(-W)（n0=0.1 m⁻¹，W 通常取 2）及 A–H 八级路面表（A 级 16×10⁻⁶ m³，每升一级乘 4！）。",
          "32": "空间速度谱 Gq̇(n) = (2πn)²Gq(n)（W=2 时为常数即白噪声！）＋ 核心时空换算推导：车速 v 时 f = v·n、ξ = v·τ → Gq(n) = v·Gq(f)！",
          "33": "全章最硬核必背推导页！Gq(f) = Gq(n)/v；当 W=2、令 E = Gq(n0)n0²v 时，位移谱 Gq(f) = Ef⁻²（斜率 -2:1）、速度谱 Gq̇(f) = 4π²E（水平白噪声，斜率 0:1！）、加速度谱 Gq̈(f) = 16π⁴Ef²（斜率 +2:1）！"
        },
        plainHtml: String.raw`
          <p><strong>老师在 12 月 2 日专门提前点名提醒：这一小节只有短短 4 页（p.30–33），却是期末最容易两极分化的一块——听懂原理的闭着眼推导拿满分，没听懂的考场一个字都写不出来！下面用最直白的大白话帮你 3 分钟彻底打通任督二脉：</strong></p>
          <ol>
            <li><strong>为什么用“空间频率 $n$”描述路面本身？（p.31）</strong><br/>一条柏油路修好躺在那儿，高低起伏 $q(l)$ 是客观固定的，跟有没有车开过去无关。我们把这段坑洼路拆成各种长短波浪：每 1 米里包含几个波峰，就叫<strong>空间频率 $n = 1/\lambda$（单位 $\mathrm{m^{-1}}$）</strong>。大量实测发现，大波浪（$n$ 小）起伏幅度大，小石子细纹（$n$ 大）起伏幅度小，画在双对数坐标纸上几乎是<strong>斜率为 $-W$（通常 $W=2$）的一条笔直斜线</strong>：<strong>$G_q(n) = G_q(n_0)\left(\dfrac{n}{n_0}\right)^{-W}$</strong>！其中 $n_0 = 0.1\,\mathrm{m^{-1}}$（即波长 $10\,\mathrm{m}$）是全球统一参考点，$G_q(n_0)$ 决定路面有多烂（A 级高速 $16\times 10^{-6}\,\mathrm{m^3}$，每变差一级直接乘 4！）。</li>
            <li><strong>车子以速度 $v\,(\mathrm{m/s})$ 开上去，怎么把“空间频率 $n$”变成车轮感受到的“时间频率 $f$”？（p.32–33）</strong><br/>每秒开过 $v$ 米，每米有 $n$ 个坑，所以每秒颠几下？直接乘起来：<strong>$f = v \cdot n$</strong>！<br/>那总颠簸能量（功率谱曲线下面的面积）必须守恒！也就是 $G_q(f)\,\mathrm{d}f = G_q(n)\,\mathrm{d}n$！因为 $\mathrm{d}f = v\,\mathrm{d}n$，两边一除瞬间推出核心换算式：<strong>$G_q(f) = \dfrac{1}{v}G_q(n)$</strong>！（根本不用死背傅里叶积分换元，面积守恒 1 秒秒杀！）</li>
            <li><strong>把 $n = f/v$ 和 $W = 2$ 代进去，奇迹诞生了！（p.33）</strong>
              <ul>
                <li><strong>位移时间谱</strong>：$G_q(f) = \dfrac{1}{v}G_q(n_0)\left(\dfrac{f/v}{n_0}\right)^{-2} = G_q(n_0) n_0^2 \dfrac{v}{f^2}$！看分子上的 $v$——<strong>车开越快，同频率颠簸能量越大（正比于 $v$）</strong>；双对数斜率 <strong>$-2:1$</strong>！</li>
                <li><strong>速度时间谱（求一次导乘 $(2\pi f)^2$）</strong>：$G_{\dot q}(f) = (2\pi f)^2 G_q(f) = 4\pi^2 n_0^2 G_q(n_0) v$！<strong>神奇的事情发生了：$f^2$ 竟然上下完全约掉了！</strong>也就是说，在 $W=2$ 的标准路面上，<strong>路面垂直速度输入 $\dot q(t)$ 的功率谱是一条与频率 $f$ 无关的水平直线——标准【白噪声】（斜率 $0:1$）</strong>！这就是为什么后面第 6.5、6.6 节整整十几页，所有传递函数全都故意写成“对路面速度 $\dot q$ 的幅频特性”——因为乘一个水平常数以后，响应谱的形状跟幅频特性长得一模一样！</li>
                <li><strong>加速度时间谱（求两次导乘 $(2\pi f)^4$）</strong>：$G_{\ddot q}(f) = (2\pi f)^4 G_q(f) = 16\pi^4 n_0^2 G_q(n_0) v f^2$，双对数斜率 <strong>$+2:1$</strong>！</li>
              </ul>
            </li>
          </ol>
        `,
        methodHtml: String.raw`
          <p><strong>4 行闭卷必会核心推导（把这 4 行写顺了，考试碰到必拿满分！）：</strong></p>
          <p>$$G_q(n) = G_q(n_0)\left(\frac{n}{n_0}\right)^{-W}, \qquad f = v n, \qquad G_q(f) = \frac{1}{v}G_q(n)$$</p>
          <p>当 $W = 2$，令常数 $E = G_q(n_0) n_0^2 v$（$v$ 单位 $\mathrm{m/s}$，$n_0 = 0.1\,\mathrm{m^{-1}}$）：</p>
          <table class="nice-table">
            <thead><tr><th>时间频率功率谱密度</th><th>解析公式</th><th>双对数斜率</th><th>物理特征</th></tr></thead>
            <tbody>
              <tr><td>位移谱 $G_q(f)$</td><td>$G_q(n_0)n_0^2\dfrac{v}{f^2} = E f^{-2}$</td><td>$-2:1$</td><td>低频位移大、高频极小</td></tr>
              <tr><td><strong>速度谱 $G_{\dot q}(f)$</strong></td><td><strong>$4\pi^2 n_0^2 G_q(n_0) v = 4\pi^2 E$</strong></td><td><strong>$0:1$（水平线）</strong></td><td><strong>白噪声！与频率 $f$ 无关，正比于 $G_q(n_0)$ 与车速 $v$</strong></td></tr>
              <tr><td>加速度谱 $G_{\ddot q}(f)$</td><td>$16\pi^4 n_0^2 G_q(n_0) v f^2 = 16\pi^4 E f^2$</td><td>$+2:1$</td><td>高频剧增</td></tr>
            </tbody>
          </table>
          <p>若改用圆频率 $\omega = 2\pi f$，注意 $G_q(\omega) = G_q(f)/(2\pi)$，则 $\sqrt{G_{\dot q}(\omega)} = \sqrt{2\pi G_q(n_0) n_0^2 v}$（见 p.44–45）。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>车速 $v$ 是在分子上，不是在分母上！</strong>：虽然 $G_q(f) = G_q(n)/v$ 里 $v$ 在分母，但把 $n = f/v$ 代进 $(n/n_0)^{-2}$ 以后会翻出个 $v^2$，乘以 $1/v$ 后最终<strong>车速 $v$ 留在分子上</strong>！物理直觉一秒校验：车越开快越颠，$G_q(f)$ 和 $G_{\dot q}(f)$ 必然随车速 $v$ <strong>线性增大</strong>！</li>
            <li><strong>速度单位必须用 $\mathrm{m/s}$！</strong>：若题给车速 $u = 72\,\mathrm{km/h}$，务必先除以 $3.6$ 化成 $v = 20\,\mathrm{m/s}$ 再代入！</li>
            <li><strong>A–H 路面等级公比是 4</strong>：A 级 $G_q(n_0) = 16\times 10^{-6}\,\mathrm{m^3}$，B 级 $64$，C 级 $256$，D 级 $1024\times 10^{-6}\,\mathrm{m^3}$……每高一级，功率谱翻 4 倍，对应均方根值 $\sigma_q$ 翻 2 倍！</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-12-02 92:10–92:34",
            tag: "提前点名极易两极分化！",
            text: "老师原话明确警告：路面激励的统计特征这一块考下来特别容易两极分化——听懂了的都会做，没听懂的一个字都写不出来！一定要把空间谱到时间谱的推导和白噪声概念彻底吃透。"
          }
        ],
        figures: [
          { src: "assets/slides/ch6_p030.jpg", caption: "第六章 p.30 平稳随机过程、自相关与功率谱密度" },
          { src: "assets/slides/ch6_p031.jpg", caption: "第六章 p.31 空间频率谱 Gq(n) 与 A–H 分级表" },
          { src: "assets/slides/ch6_p032.jpg", caption: "第六章 p.32 空间白噪声与时空频率换算" },
          { src: "assets/slides/ch6_p033.jpg", caption: "第六章 p.33 时间位移/速度/加速度功率谱核心推导" }
        ],
        quizIds: ["q6-3"]
      }
    ]
  },
  {
    id: "sec-6-5",
    chapter: "ch6",
    shortTitle: "6.5 单质量模型与平顺性权衡",
    title: "第六章 6.5 汽车振动系统简化、单质量模型幅频特性与三大响应参数权衡",
    summary: "【原课件预习精讲】理解悬挂质量分配系数 ε≈1 为何能前后解耦，吃透单质量系统三频段幅频规律、正态超限概率、三项平顺性评价量及 f0、ζ 的工程折中。",
    pptLabel: "6 汽车的噪声与振动性能.pdf（p.34–49）",
    replayLabel: "截至 12/07 尚未讲到 · 原课件完整预习",
    defaultDeck: "ch6",
    defaultPage: 41,
    topics: [
      {
        id: "t-6-1dof-model",
        title: "整车模型简化、悬挂质量分配系数 ε 与单质量系统幅频特性",
        priority: "preview",
        pages: "第六章 p.34–41",
        pptDeck: "ch6",
        pptPage: 41,
        slidePages: [34, 35, 36, 37, 38, 39, 40, 41],
        pageNotes: {
          "34": "第六节过渡页：《汽车振动的传递》。",
          "35": "模型简化第1步：整车 7 自由度（车身垂向 z/俯仰 φ/侧倾 θ ＋ 4 车轮）→ 忽略左右路谱差异变为 4 自由度平面模型（z、φ ＋ 前后 2 车轮）。",
          "36": "必懂核心概念——悬挂质量分配系数 ε = ρy²/(ab)：保持总质量、质心与转动惯量 Iy=m2ρy² 不变把车身拆为三质量，大部分车 ε=0.8–1.2 接近 1 → m2c≈0 → 前后轴上方车身垂向运动相互独立解耦！",
          "37": "简化为单质量模型（1-DOF）的条件：ε=1（前后解耦）且激振频率 < 5 Hz（远离车轮 10–15 Hz 共振区，轮胎动变形极小可忽略车轮质量与轮胎刚度）。",
          "38": "单质量自由衰减振动：ω0=√(k/m2)，阻尼比 ζ=c/(2√(m2k))，有阻尼频率 ωr=ω0√(1-ζ²)（ζ=0.25 仅降 3%），减幅系数 d=A1/A2=exp(2πζ/√(1-ζ²)) 可由试验反测 ζ！",
          "39": "单质量强迫振动频率响应函数：H(jω)z~q = (1+2jζλ) / (1-λ²+2jζλ)（λ=ω/ωn），幅频 |z/q| = √[(1+(2ζλ)²) / ((1-λ²)²+(2ζλ)²)]。",
          "40": "双对数幅频渐近线：低频 λ≪1 斜率 0:1（|z/q|→1）；高频 λ≫1 时无阻尼 ζ=0 斜率 -2:1，有阻尼 ζ>0 斜率 -1:1（阻尼让高频衰减变慢！）。",
          "41": "绝对高频必背三频段总结！低频 (0≤λ<0.75) ζ 影响不大；共振段 (0.75≤λ<√2) λ=1 处 |z/q|=√(1+1/(4ζ²))，增 ζ 大幅压共振峰；高频段 (λ≥√2) 在 λ=√2 恒等于 1（与 ζ 无关），λ>√2 时减 ζ 反而更利隔振！"
        },
        plainHtml: String.raw`
          <p><strong>第一关：凭什么可以把一辆 4 个轮子、既点头又侧倾的复杂汽车，砍成“一根弹簧＋一根减震器顶着一块铁块（单质量模型）”？（p.35–37）</strong></p>
          <p>只需三刀，每一刀都有硬核物理理由：</p>
          <ol>
            <li>左右轮路谱相近 → 忽略侧倾，7 自由度砍成 <strong>4 自由度</strong>；</li>
            <li>把车身质量等效拆到前轴、后轴和质心三点，质心处残留耦合质量 $m_{2c} = m_2(1 - \varepsilon)$，其中 <strong>$\varepsilon = \dfrac{\rho_y^2}{ab}$ 叫悬挂质量分配系数</strong>！实车大部分都在 $0.8\sim 1.2$ 之间极接近 $1$ → $m_{2c} \approx 0$ → <strong>前轮过坑几乎不会牵连后座上下晃（前后轴运动独立解耦！）</strong>，4 自由度直接拆成两个互不干扰的 <strong>2 自由度（1/4 车模型）</strong>；</li>
            <li>在低频段（<strong>$< 5\,\mathrm{Hz}$</strong>，远离车轮自己 $10\sim 15\,\mathrm{Hz}$ 的高频弹跳区），轮胎又硬又轻几乎不变形 → 扔掉车轮质量和轮胎刚度 → 得到最清爽的<strong>车身单质量系统（1-DOF）</strong>！</li>
          </ol>
          <p><strong>第二关：死死盯住 p.41 那张“蝴蝶交点图”——减震器阻尼比 $\zeta$ 的双面刃效应！</strong></p>
          <p>看频率比 $\lambda = \omega/\omega_n$（激励频率比悬架固有频率）切出的<strong>三个频段</strong>，记住那个神奇的<strong>公共定点 $\lambda = \sqrt{2}$</strong>（无论 $\zeta$ 取多少，所有曲线都精确穿过点 $(\sqrt{2}, 1)$！）：</p>
          <ul>
            <li><strong>低频段（$\lambda < 0.75$）</strong>：路很慢地起伏（比如大缓坡），车身老老实实跟着路面等高起伏（$|z/q| \approx 1$），阻尼基本没啥影响；</li>
            <li><strong>共振段（$0.75 \le \lambda < \sqrt{2}$）</strong>：路面颠簸节奏正好踩在车身固有频率上（$\lambda = 1$），振幅疯狂放大到 $\sqrt{1 + \dfrac{1}{4\zeta^2}}$！此时<strong>加大减震器阻尼 $\zeta$，能狠狠把共振峰按下去</strong>；</li>
            <li><strong>高频隔振段（$\lambda > \sqrt{2}$）</strong>：路面是细碎高频小坑，悬架开始真正发挥“低通滤波器”隔振作用（$|z/q| < 1$）。<strong>反转来了！</strong>在这个区域，减震器如果太硬（$\zeta$ 太大），反而像一根硬铁棍把高频碎震直接捅进车身里！所以<strong>在 $\lambda > \sqrt{2}$ 高频段，减小 $\zeta$ 反而更利于隔振</strong>（无阻尼斜率 $-2:1$ 比有阻尼 $-1:1$ 衰减得更快）！</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>单质量系统核心三公式（p.36、38–41）：</strong></p>
          <p>$$\varepsilon = \frac{\rho_y^2}{ab} \approx 1\;(\text{前后解耦条件}), \qquad \omega_0 = \sqrt{\frac{k}{m_2}}, \qquad \zeta = \frac{c}{2\sqrt{m_2 k}} = \frac{1}{\sqrt{1 + 4\pi^2/\ln^2 d}}$$</p>
          <p>$$\left|\frac{z}{q}\right| = \sqrt{\frac{1 + (2\zeta\lambda)^2}{(1 - \lambda^2)^2 + (2\zeta\lambda)^2}}, \qquad \left|\frac{z}{q}\right|_{\lambda=1} = \sqrt{1 + \frac{1}{4\zeta^2}}, \qquad \left|\frac{z}{q}\right|_{\lambda=\sqrt{2}} \equiv 1$$</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>减震器阻尼 $\zeta$ 绝不是越大越舒服！</strong>：$\zeta$ 大只能压低 $\lambda \approx 1$ 的共振峰，到了 $\lambda > \sqrt{2}$ 的高频碎震区，大阻尼反而会把更多震动传进驾驶室（这就是为何半主动/CDC 电磁悬架这么值钱——低频共振切大阻尼、高频碎路切小阻尼！）。</li>
            <li><strong>单质量系统的适用上限是 $5\,\mathrm{Hz}$ 以下</strong>：如果要分析 $10\sim 15\,\mathrm{Hz}$ 的车轮弹跳与轮胎接地性，必须回到下一节的二自由度系统！</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch6_p036.jpg", caption: "第六章 p.36 悬挂质量分配系数 ε 与前后解耦" },
          { src: "assets/slides/ch6_p038.jpg", caption: "第六章 p.38 自由衰减振动与减幅系数测 ζ" },
          { src: "assets/slides/ch6_p041.jpg", caption: "第六章 p.41 单质量幅频特性三频段神图" }
        ]
      },
      {
        id: "t-6-1dof-resp",
        title: "随机输入响应、三大平顺性评价量与悬架参数（f0, ζ）选择权衡",
        priority: "preview",
        pages: "第六章 p.42–49",
        pptDeck: "ch6",
        pptPage: 48,
        slidePages: [42, 43, 44, 45, 46, 47, 48, 49],
        pageNotes: {
          "42": "随机振动核心关系：输出功率谱密度 Gx(f) = |H(f)|²x~q · Gq(f)，零均值响应方差 σx² = ∫Gx(f)df；平顺性三大响应量：车身加速度 z̈、悬架动挠度 fd、车轮动载 Fd。",
          "43": "正态分布概率查表与课堂例题：路面正态→线性系统响应必正态；P=1% 对应 λ=2.58（例：要求 z̈>1g 概率 1% → σz̈ = 1g/2.58 = 0.39g！）。",
          "44": "把输入换成位移 q、速度 q̇、加速度 q̈ 时的三套等价乘法：因为 √Gq̇(ω) = 2π√(Gq(n0)n0²u) 是水平常数白噪声，所以最常用对速度输入 q̇ 的幅频特性 |z̈/q̇| = ω|z/q|！",
          "45": "超清晰图解乘法关系：左列输入谱 √G × 中列幅频 |H| = 右列输出谱 √Gz̈(ω)——三行乘出来结果完全一样，中间行（速度白噪声 × |z̈/q̇|）最直观！",
          "46": "固有频率 ω0 与阻尼比 ζ 对 |z̈/q̇| 的影响：ω0 提高使共振区和高频区幅值全升高（偏硬变颠！）；ζ 增大降共振峰但抬高频，综合取 ζ = 0.2–0.4！",
          "47": "另两大响应量：相对动载 Fd/G（>1 车轮离地失附着！单质量下 Fd/G = z̈/g）；悬架弹簧动挠度 fd = z - q，频响 H(jω)fd~q = λ² / (1-λ²+2jζλ)。",
          "48": "重要滤波对比结论（框内必记！）：悬架系统对动挠度 fd 是【高通滤波器】（低频衰减、高频 |fd/q|→1，共振峰 1/(2ζ)），对车身位移 z 是【低通滤波器】！",
          "49": "悬架参数终极权衡表（含轿车勘误！）：降低偏频 f0（变软）虽降 z̈ 改善平顺性，但动挠度 fd 暴涨会撞限位块！故轿车取 f0 = 1.1–1.2 Hz（原页印倒作 1.2~1.1）、限位行程 7–9 cm、ζ = 0.2–0.4。"
        },
        plainHtml: String.raw`
          <p><strong>把第 6.4 节的“路面速度白噪声”和第 6.5 节的“悬架传递函数”拼在一起，就能直接回答汽车工程师最头疼的经典难题：悬架弹簧到底该调多软（固有频率 $f_0$）、减震器到底该调多硬（阻尼比 $\zeta$）？（p.42–49）</strong></p>
          <p>评价一台车平顺性好不好，要同时盯住<strong>三大响应量</strong>：</p>
          <ol>
            <li><strong>车身加速度 $\ddot z$（直接管人坐着舒不舒服）</strong>：看 p.46 的 $|\ddot z/\dot q|$ 曲线，<strong>降低固有频率 $f_0$（换更软的弹簧）</strong>会让整个共振区和高频区的加速度全面往下压，坐起来像船一样软绵舒服！</li>
            <li><strong>悬架弹簧动挠度 $f_d = z - q$（直接管减震器会不会“哐当”撞底！）</strong>：悬架对动挠度是个<strong>高通滤波器</strong>（$|f_d/\dot q|_{\lambda=1} = \dfrac{1}{2\zeta\omega_0}$）——你把弹簧调太软（$\omega_0\downarrow$），过一个减速带悬架上下狂甩十几厘米，直接狠狠砸穿限位缓冲块（而且车身造型高度也塞不下那么长行程）！</li>
            <li><strong>车轮相对动载 $F_d/G$（直接管安全抓地力！）</strong>：如果 $F_d/G > 1$，说明轮胎剧烈弹跳已经<strong>离地腾空</strong>，刹车和转向瞬间失效！</li>
          </ol>
          <p><strong>最终工程妥协答案（p.49）</strong>：综合平顺性、撞块行程与轮胎接地性，轿车悬架固有频率（偏频）通常定在 <strong>$1.1\sim 1.2\,\mathrm{Hz}$</strong>（大约和人散步的步频差不多！）、限位行程 $7\sim 9\,\mathrm{cm}$、减震器阻尼比 <strong>$\zeta = 0.2\sim 0.4$</strong>！</p>
        `,
        methodHtml: String.raw`
          <p><strong>随机输入—响应核心公式与正态超限概率（p.42–48）：</strong></p>
          <p>$$G_x(f) = |H(f)|^2_{x\sim q}\,G_q(f), \qquad \sigma_x^2 = \int_0^\infty G_x(f)\,\mathrm{d}f$$</p>
          <p>$$\left|\frac{\ddot z}{\dot q}\right|_{\lambda=1} = \omega_0\sqrt{1 + \frac{1}{4\zeta^2}}, \qquad \left|\frac{f_d}{q}\right| = \frac{\lambda^2}{\sqrt{(1-\lambda^2)^2+(2\zeta\lambda)^2}}, \qquad \left|\frac{f_d}{\dot q}\right|_{\lambda=1} = \frac{1}{2\zeta\omega_0}$$</p>
          <table class="nice-table">
            <thead><tr><th>正态分布超限概率 $P(|x| > \lambda\sigma_x)$</th><th>$31.7\%$</th><th>$4.6\%$</th><th><strong>$1\%$</strong></th><th>$0.3\%$</th><th>$0.1\%$</th></tr></thead>
            <tbody>
              <tr><td>标准差倍数 $\lambda = x_0/\sigma_x$</td><td>$1$</td><td>$2$</td><td><strong>$2.58$</strong></td><td>$3$</td><td>$3.29$</td></tr>
            </tbody>
          </table>
          <p><strong>核心滤波特性一句话对比（p.48）</strong>：悬架对<strong>车身位移 $z$</strong> 是<strong>低通滤波器</strong>（过低频、滤高频），对<strong>悬架动挠度 $f_d$</strong> 是<strong>高通滤波器</strong>（滤低频、高频 $|f_d/q|\to 1$）！</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>原课件 p.49 表格顺序勘误</strong>：轿车固有频率一行印作 <code>1.2~1.1</code>（数字写倒了），规范写作 <strong>$1.1\sim 1.2\,\mathrm{Hz}$</strong>；大客车 $1.8\sim 1.2$ 实为 $1.2\sim 1.8$（货车 $1.5\sim 2.0$，空满载质量变化大故偏频更高）。</li>
            <li><strong>$F_d/G = \ddot z/g$ 仅在单质量模型下成立</strong>：因为单质量模型忽略了车轮质量 $m_1$ 的惯性力；进入二自由度模型后，$F_d = k_t(z_1 - q)$ 会出现显著的 $10\sim 15\,\mathrm{Hz}$ 车轮共振峰！</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch6_p043.jpg", caption: "第六章 p.43 正态超限概率表与标准差例题" },
          { src: "assets/slides/ch6_p045.jpg", caption: "第六章 p.45 三种输入谱与响应谱图解乘法" },
          { src: "assets/slides/ch6_p046.jpg", caption: "第六章 p.46 偏频与阻尼比对 |z̈/q̇| 曲线影响" },
          { src: "assets/slides/ch6_p048.jpg", caption: "第六章 p.48 悬架动挠度的高通滤波特性" },
          { src: "assets/slides/ch6_p049.jpg", caption: "第六章 p.49 悬架固有频率与阻尼比选择表（含勘误）" }
        ],
        quizIds: ["q6-4"]
      }
    ]
  },
  {
    id: "sec-6-6",
    chapter: "ch6",
    shortTitle: "6.6 车轮–车身二自由度系统",
    title: "第六章 6.6 车轮–车身二自由度振动系统、两阶主振型与传递特性",
    summary: "【原课件预习精讲】把非悬挂质量 m1 与轮胎刚度 kt 请回模型，看懂 1–2Hz 车身型振动与 10–15Hz 车轮型振动两阶主振型，掌握刚度比 γ 与质量比 μ 下的三项幅频式。",
    pptLabel: "6 汽车的噪声与振动性能.pdf（p.50–55）",
    replayLabel: "截至 12/07 尚未讲到 · 原课件完整预习",
    defaultDeck: "ch6",
    defaultPage: 52,
    topics: [
      {
        id: "t-6-2dof",
        title: "二自由度微分方程、偏频与两阶主振型及平顺性幅频特性",
        priority: "preview",
        pages: "第六章 p.50–55",
        pptDeck: "ch6",
        pptPage: 52,
        slidePages: [50, 51, 52, 53, 54, 55],
        pageNotes: {
          "50": "二自由度（1/4 车）运动方程与偏频定义：保留簧下质量 m1 与轮胎刚度 kt（反映 10–15Hz 车轮共振！）；车身部分偏频 ωn = √(k/m2)，车轮部分偏频 ωt = √[(k+kt)/m1]。",
          "51": "无阻尼自由振动特征方程：解得两阶固有主频 ω1, ω2，严格满足不等式 ω1 < ωn < ωt < ω2（两主频被耦合推开，且各自非常接近偏频 ωn 和 ωt）。",
          "52": "核心物理图像——两阶主振型！一阶（低频共振 ~ω1）：(z10/z20)1 ≈ +0.1（同相，车身大动、车轮几乎不动→车身型振动）；二阶（高频共振 ~ω2）：(z10/z20)2 ≈ -99.2（反相，车轮狂跳、车身几乎不动→车轮型振动）！",
          "53": "双质量频响函数推导：定义频率比 λ=ω/ωn、刚度比 γ=kt/k、质量比 μ=m2/m1、阻尼比 ζ=c/(2√(km2))，利用级联关系 H(z2/q) = H(z2/z1)·H(z1/q)。",
          "54": "车轮位移 |z1/q| 与车身位移 |z2/q| 幅频曲线：均呈现双峰特征（低频车身共振峰 ~1–2Hz ＋ 高频车轮共振峰 ~10–15Hz）。",
          "55": "二自由度三大平顺性指标对 q̇ 的幅频式（勘误：根号内 ξt 实为悬架阻尼比 ζ，模型已忽略轮胎阻尼！）：车身加速度 |z̈2/q̇|、相对动载 |Fd/(Gq̇)|、悬架动挠度 |δd/q̇|。"
        },
        plainHtml: String.raw`
          <p><strong>把单质量模型扔掉的“车轮质量 $m_1$”和“轮胎刚度 $k_t$”请回来，就得到了汽车悬架仿真界最经典的【1/4 车二自由度模型】（p.50–55）！</strong>它弥补了单质量模型最大的短板——捕捉车轮在 <strong>$10\sim 15\,\mathrm{Hz}$</strong> 的剧烈高频弹跳（也就是路过连续搓板路时，轮胎噼里啪啦快跳离地面的感觉）！</p>
          <p><strong>记牢两个“部分偏频”和两个“主振型”（p.50–52），整个二自由度就活起来了：</strong></p>
          <ul>
            <li><strong>什么是“偏频”？</strong>把车轮钉死不动（$z_1=0$），车身自己上下晃的频率叫<strong>车身偏频 $\omega_n = \sqrt{k/m_2}$</strong>（约 $1\sim 1.5\,\mathrm{Hz}$）；把车身钉死不动（$z_2=0$），车轮夹在悬架弹簧 $k$ 和轮胎弹簧 $k_t$ 之间自己上下弹的频率叫<strong>车轮偏频 $\omega_t = \sqrt{(k+k_t)/m_1}$</strong>（约 $10\sim 15\,\mathrm{Hz}$）。</li>
            <li><strong>两块质量松手连在一起动，实际两阶固有主频严格满足：$\omega_1 < \omega_n < \omega_t < \omega_2$！</strong>因为轮胎比悬架硬得多（$\gamma = k_t/k \approx 9$）且车身比车轮重得多（$\mu = m_2/m_1 \approx 8\sim 10$），$\omega_1$ 几乎就贴着 $\omega_n$，$\omega_2$ 几乎就贴着 $\omega_t$！</li>
            <li><strong>一阶主振型 vs 二阶主振型（p.52 必看画面！）</strong>：
              <ul>
                <li><strong>一阶低频共振（$\omega \approx \omega_1 \sim 1.2\,\mathrm{Hz}$）</strong>：振幅比 $(z_{10}/z_{20})_1 \approx \mathbf{+0.1}$——车身和车轮<strong>同向</strong>运动，车身振幅是车轮的 10 倍，主要是车身在大起大落 → 叫<strong>“车身型振动”</strong>；</li>
                <li><strong>二阶高频共振（$\omega \approx \omega_2 \sim 12\,\mathrm{Hz}$）</strong>：振幅比 $(z_{10}/z_{20})_2 \approx \mathbf{-99.2}$——车身和车轮<strong>反向</strong>运动，车轮疯狂上下蹦迪、车身几乎稳坐泰山 → 叫<strong>“车轮型振动”</strong>（直接威胁轮胎接地附着安全！）。</li>
              </ul>
            </li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>二自由度振动微分方程与偏频（p.50）：</strong></p>
          <p>$$\begin{cases} m_2\ddot z_2 + c(\dot z_2 - \dot z_1) + k(z_2 - z_1) = 0 \\ m_1\ddot z_1 + c(\dot z_1 - \dot z_2) + k(z_1 - z_2) + k_t(z_1 - q) = 0 \end{cases}, \qquad \omega_n = \sqrt{\frac{k}{m_2}}, \qquad \omega_t = \sqrt{\frac{k + k_t}{m_1}}$$</p>
          <p><strong>四个无量纲核心参数与公用分母 $\Delta$（p.53–55）：</strong></p>
          <p>$$\gamma = \frac{k_t}{k}\;(\text{刚度比}), \quad \mu = \frac{m_2}{m_1}\;(\text{质量比}), \quad \lambda = \frac{\omega}{\omega_n}, \quad \zeta = \frac{c}{2\sqrt{k m_2}}$$</p>
          <p>$$\Delta = \left[(1-\lambda^2)\left(1+\gamma-\frac{\lambda^2}{\mu}\right)-1\right]^2 + 4\zeta^2\lambda^2\left[\gamma - \left(\frac{1}{\mu}+1\right)\lambda^2\right]^2$$</p>
          <p>$$\left|H_{\ddot z_2/\dot q}\right| = \omega\gamma\sqrt{\frac{1+4\zeta^2\lambda^2}{\Delta}}, \qquad \left|H_{F_d/(G\dot q)}\right| = \frac{\gamma\omega}{g}\sqrt{\frac{\left(\frac{\lambda^2}{\mu+1}-1\right)^2+4\zeta^2\lambda^2}{\Delta}}, \qquad \left|H_{\delta_d/\dot q}\right| = \frac{\gamma}{\omega}\lambda^2\sqrt{\frac{1}{\Delta}}$$</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>原课件 p.55 下标印刷勘误！</strong>：p.55 两个幅频公式根号内把阻尼比印成了 <code>ξt</code>（容易让人误以为是“轮胎阻尼比”）；但整个二自由度模型（见 p.50 方程）<strong>压根没有计入轮胎阻尼</strong>，只含悬架阻尼 $c$，所以此处实为<strong>悬架阻尼比 $\zeta = c/(2\sqrt{k m_2})$</strong>！</li>
            <li><strong>“簧下轻一斤，簧上轻十斤”的物理来源</strong>：减小非悬挂质量 $m_1$（提高质量比 $\mu = m_2/m_1$，例如换铝合金摆臂、锻造轻量化轮毂）能显著抑制二阶车轮共振、改善轮胎接地性与高频舒适性！</li>
            <li><strong>车轮偏频公式别漏悬架弹簧 $k$！</strong>：把车身固定不动时，车轮同时连着上方的 $k$ 和下方的 $k_t$（两弹簧并联支撑车轮！），所以 $\omega_t = \sqrt{\dfrac{k + k_t}{m_1}}$，不是 $\sqrt{k_t/m_1}$！</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch6_p050.jpg", caption: "第六章 p.50 二自由度模型与车身/车轮偏频" },
          { src: "assets/slides/ch6_p052.jpg", caption: "第六章 p.52 一阶车身型与二阶车轮型主振型" },
          { src: "assets/slides/ch6_p054.jpg", caption: "第六章 p.54 二自由度双峰幅频特性曲线" },
          { src: "assets/slides/ch6_p055.jpg", caption: "第六章 p.55 三项平顺性指标幅频式（注意 ξt 勘误）" }
        ]
      }
    ]
  }
);
