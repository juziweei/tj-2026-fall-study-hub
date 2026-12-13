window.VEH_DATA.sections.push(
  {
    id: "sec-req",
    chapter: "req",
    shortTitle: "课程结构与考核要求",
    title: "课程结构、考核方式与复习范围",
    summary: "先搞清《汽车理论》整门课学哪七大性能、期末考什么/不考什么、平时分与作业怎么算，再进入第1–6章系统攻克。",
    pptLabel: "课程结构及要求.pdf（p.1–2）",
    replayLabel: "9/14 首讲 00:00–00:19 · 12/02 85:07–92:34",
    defaultDeck: "req",
    defaultPage: 1,
    topics: [
      {
        id: "t-req",
        title: "整门课的知识版图、考核构成与自学边界",
        priority: "skim",
        pages: "课程要求 p.1–2",
        pptDeck: "req",
        pptPage: 1,
        slidePages: [1, 2],
        pageNotes: {
          "1": "全书框架与参考教材：以余志生（第5版）、吴光强（第3版）与 Wallentowitz《汽车工程学》为蓝本，按七大使用性能展开；第七章标 # 号为自学不考，第三章排放性亦自学。",
          "2": "考核比例与课堂要求：出勤 10% ＋ 手写章节作业 20%（第1–5章）＋ Teamwork 15% ＋ 闭卷期末考试 55%；原页写“课堂派”已改用 Canvas。"
        },
        plainHtml: String.raw`
          <p>如果你现在是从零开始学《汽车理论》，先用一句话抓住整门课的底层主线：<strong>汽车在地面和空气中跑，一切使用性能本质上都是“外力怎么产生（第1章）”决定了“跑多快（第2章动力性）、省不省油/电（第3章经济性与匹配）、刹不刹得稳（第4章制动性）、拐弯听不听话（第5章操纵稳定性）、坐着吵不吵颠不颠（第6章NVH与平顺性）”。</strong></p>
          <p>所以这门课<strong>千万不要当成六张互不相关的公式表来硬背</strong>。第1章的轮胎滚动阻力、附着极限、摩擦圆、侧偏刚度，会反复贯穿到第2章加速爬坡、第4章防抱死、第5章不足/过多转向；第1章的轮胎垂向刚度又会直接接到第6章平顺性振动模型。把物理图像建立起来，后面每章公式都能顺着受力图自己推出来。</p>
        `,
        methodHtml: String.raw`
          <table class="nice-table">
            <thead><tr><th>考核项</th><th>占比</th><th>实操要点</th></tr></thead>
            <tbody>
              <tr><td>课堂出勤</td><td>10%</td><td>按教师与平台记录核定，与考试资格关联。</td></tr>
              <tr><td>章节作业</td><td>20%</td><td>独立手写（纸笔或平板均可），转 PDF 交 Canvas；<strong>共第 1–5 章，第 6 章不单独布置作业</strong>。</td></tr>
              <tr><td>Teamwork</td><td>15%</td><td>四人一组，开放性综合任务，要求个人独立思路；末块任务核心为“道路激励表征＋车辆模型传递＋响应评价”。</td></tr>
              <tr><td><strong>期末考试</strong></td><td><strong>55%</strong></td><td><strong>2027-01-14（第18周周四）13:30–15:30，博楼 B216，闭卷</strong>；偏重物理理解、受力画图、过程分析与计算。</td></tr>
            </tbody>
          </table>
          <p><strong>课堂明确不考 / 非考试重点范围</strong>：第七章《汽车的通过性》（自学不考）；第三章《汽车排放性（*）》（自学）；第一章轮胎脉冲/频域动刚度推导（补充知识）；第六章目录中标星（<code>*</code>）的动力源噪声、轮胎噪声机理、风激励噪声（自学，非重点）。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>平台勘误（p.2）</strong>：原页红字印作“加入课堂派”，首讲已明确改为 <strong>Canvas</strong> 提交作业与查看通知。</li>
            <li><strong>比例勘误核实（p.2）</strong>：首讲自动转写曾误听为“期末 50%”，以本页饼图书面要求为准：<strong>期末占 55%</strong>（10%+20%+15%+55%=100%）。</li>
            <li><strong>切忌考前两天突击</strong>：老师在 12/02 明确提醒，《汽车理论》概念链条长、画图分析多，靠考前硬背结论极易在“受力图＋过程分析”大题丢分。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-09-14 00:03–00:19",
            tag: "课程边界与平台",
            text: "第七章汽车通过性、第三章排放性均明确为自学内容不纳入核心考查；课程互动与作业提交统一改用 Canvas，手写转 PDF 提交。"
          },
          {
            time: "2026-12-02 85:07–87:25",
            tag: "复习节奏提醒",
            text: "明确提醒 12 月尽早开始系统复习，不可最后两天突击；第六章不另留作业，结课前会安排一次全书作业集中讲评。"
          }
        ],
        figures: [
          { src: "assets/slides/req_p001.jpg", caption: "课程要求 p.1 课程结构与教材" },
          { src: "assets/slides/req_p002.jpg", caption: "课程要求 p.2 考核构成" }
        ]
      }
    ]
  },
  {
    id: "sec-1-1",
    chapter: "ch1",
    shortTitle: "1.1 轮胎概论与六分力",
    title: "第一章 1.1 汽车外力总览、轮胎规格与六分力坐标系",
    summary: "搞懂汽车外部受力的两大来源、看懂 245/45 R18 96V 轮胎标识，并牢记 SAE 轮胎坐标系与六分力/两角定义（作业第1题）。",
    pptLabel: "1 作用在汽车上的外力.pdf（p.1–10）",
    replayLabel: "9/14 首讲 00:20–00:46",
    defaultDeck: "ch1",
    defaultPage: 8,
    topics: [
      {
        id: "t-1-intro",
        title: "汽车外力来源、轮胎职能与规格读法",
        priority: "skim",
        pages: "第一章 p.1–7",
        pptDeck: "ch1",
        pptPage: 6,
        slidePages: [1, 2, 3, 4, 5, 6, 7],
        pageNotes: {
          "1": "第一章封面：《作用在汽车上的外力》。",
          "2": "全章鸟瞰图：作用在汽车上的外力只有两大来源——地面通过轮胎施加的六分力（轮胎力学）和空气施加的气动力（空气动力学）。",
          "3": "本章目录：01 轮胎受力及其特性（六分力、纵向、侧向、垂向）＋ 02 气动力及其特性（六分力、气动阻力）。",
          "4": "第一节过渡页：《轮胎受力及其特性》。",
          "5": "轮胎是车身与道路接触的唯一部件，五大职能与要求：承载缓震、传递驱动/制动力矩、提供转向侧向力、低滚动阻力、低噪声与高附着。",
          "6": "轮胎规格必会读法：245/45 R 18 96 V（断面宽 mm / 扁平率 % / R 子午线 / 轮辋直径 inch / 载荷指数 / 速度级别）。",
          "7": "轮胎力学建模层次：从最简点接触（point contact）到弹性环（flexible ring）与有限元模型（finite element），不同性能按需选模型。"
        },
        plainHtml: String.raw`
          <p>一辆车哪怕装了 1000 马力的发动机，只要离开地面悬浮在空中，它一步也走不动。<strong>真正推着车加速、拉着车减速、掰着车拐弯的，从来不是发动机本身，而是地面作用在四个巴掌大轮胎接地印迹上的反作用力</strong>，外加高速时迎面压过来的空气作用力。</p>
          <p>对工程上最常见的轮胎标识 <code>245/45 R 18 96 V</code>，逐项拆开记：</p>
          <ul>
            <li><strong>245</strong>：名义断面宽度 $245\,\mathrm{mm}$；</li>
            <li><strong>45</strong>：扁平率（高宽比）$45\%$，即胎侧断面高度 $= 245 \times 45\% \approx 110.25\,\mathrm{mm}$。数字越小胎壁越薄、侧向刚度越高（操控更好但滤震偏硬）；</li>
            <li><strong>R</strong>：子午线轮胎（Radial，帘线呈放射状排列；若是 <code>-</code> 则是斜交胎）；</li>
            <li><strong>18</strong>：轮辋名义直径 $18\,\mathrm{in}$（$1\,\mathrm{in}=25.4\,\mathrm{mm}$，即 $457.2\,\mathrm{mm}$）；</li>
            <li><strong>96</strong>：负荷指数（查表对应单胎最大承载 $710\,\mathrm{kg}$）；</li>
            <li><strong>V</strong>：速度级别标记（查表对应最高允许车速 $240\,\mathrm{km/h}$）。</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>由轮胎规格估算自由半径（做计算题常需顺手验算量级）：</strong></p>
          <p>$$r_f \approx \frac{18 \times 25.4}{2} + 245 \times 0.45 \approx 228.6 + 110.25 = 338.85\,\mathrm{mm} \approx 0.339\,\mathrm{m}$$</p>
          <p>一般乘用车轮胎半径都在 $0.30\sim 0.36\,\mathrm{m}$ 左右，做第二、三章计算题算出个 $3\,\mathrm{m}$ 或 $0.03\,\mathrm{m}$ 立刻就能察觉单位算错！</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>规格极限 ≠ 整车许可极限</strong>：96V 是该轮胎在标准胎压与试验工况下的设计能力上限，不等于装在任何车上都能无条件开到 $240\,\mathrm{km/h}$。</li>
            <li><strong>轮辋单位是英寸</strong>：18 是英寸不是厘米，换算成毫米必须乘以 $25.4$。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch1_p002.jpg", caption: "第一章 p.2 汽车外力两大来源" },
          { src: "assets/slides/ch1_p006.jpg", caption: "第一章 p.6 轮胎规格 245/45 R18 96V" }
        ]
      },
      {
        id: "t-1-sixforce",
        title: "SAE 轮胎坐标系、六分力与外倾角/侧偏角",
        priority: "must",
        pages: "第一章 p.8–10",
        pptDeck: "ch1",
        pptPage: 9,
        slidePages: [8, 9, 10],
        pageNotes: {
          "8": "SAE 轮胎坐标系：原点 O 在车轮平面与地面交线的接地印迹中心；x 轴沿交线指向车轮前进方向，z 轴垂直地面向上，y 轴按右手定则确定。",
          "9": "两个核心几何角：外倾角 γ（车轮平面与过原点垂线的夹角，正视图看）与侧偏角 α（车轮实际行进方向与 x 轴的夹角，俯视图看）。",
          "10": "轮胎六分力标准命名表：沿三轴的纵向力 Fx、侧向力 Fy、法向力 Fz，与绕三轴的翻转力矩 Tx、滚动阻力矩 Ty、回正力矩 Tz。"
        },
        plainHtml: String.raw`
          <p>为了不让全球汽车工程师把力的正负号吵成一锅粥，本课程采用图示 <strong>SAE 轮胎坐标系</strong>（务必和后文 p.55 的空气动力学坐标系区分开！）：</p>
          <ul>
            <li><strong>原点 $O$</strong>：车轮中心平面与道路平面交线上的<strong>轮胎接地印迹中心</strong>；</li>
            <li><strong>三根坐标轴</strong>：$x$ 轴沿车轮平面与地面交线指向<strong>前进方向</strong>，$z$ 轴垂直路面<strong>向上</strong>，$y$ 轴由右手定则确定（指向车轮前进方向左侧）。</li>
            <li><strong>三个力 + 三个力矩 = 六分力</strong>：地面施加给轮胎的全部作用力，都可以向原点 $O$ 简化为沿 $x,y,z$ 的三个力，和绕 $x,y,z$ 的三个力矩（按右手螺旋定则判断正方向）。</li>
          </ul>
          <p><strong>两个极易混淆的角，记住“一个从正面看、一个从天上看”：</strong></p>
          <ul>
            <li><strong>外倾角 $\gamma$（从车正前方看）</strong>：车轮平面相对竖直垂线往外歪还是往里歪。轮子上半部向外倒叫<strong>正外倾</strong>（常见的微外倾），向内倒叫负外倾（赛车常见的“外八字”）。</li>
            <li><strong>侧偏角 $\alpha$（从正上方俯视看）</strong>：车轮“朝哪边摆（$x$ 轴）”和“实际往哪边走（轮心速度 $v$ 方向）”之间的夹角。</li>
          </ul>
        `,
        methodHtml: String.raw`
          <table class="nice-table">
            <thead><tr><th>符号</th><th>中文名称</th><th>方向/绕轴</th><th>对应整车物理作用</th></tr></thead>
            <tbody>
              <tr><td>$F_x$</td><td>纵向力</td><td>沿 $x$ 轴</td><td>正为驱动力、负为制动力，决定加减速</td></tr>
              <tr><td>$F_y$</td><td>侧向力</td><td>沿 $y$ 轴</td><td>转弯向心力来源，决定操纵稳定性</td></tr>
              <tr><td>$F_z$</td><td>法向力</td><td>沿 $z$ 轴</td><td>地面支承车重，并决定可用附着力上限</td></tr>
              <tr><td>$T_x$</td><td>翻转力矩</td><td>绕 $x$ 轴</td><td>因外倾或接地压力横向偏置产生</td></tr>
              <tr><td>$T_y$</td><td>滚动阻力矩</td><td>绕 $y$ 轴</td><td>阻碍车轮滚动（由法向合力前移造成）</td></tr>
              <tr><td>$T_z$</td><td>回正力矩</td><td>绕 $z$ 轴</td><td>力图把侧偏的车轮掰回直行方向（方向盘回正感）</td></tr>
            </tbody>
          </table>
          <p><strong>简答/画图必答四要素</strong>：凡考“六分力”，必须同时写全 ① <strong>坐标原点</strong>、② <strong>三轴正方向</strong>、③ <strong>三个力名称符号</strong>、④ <strong>三个力矩名称符号</strong>，缺一项都会扣分。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>轮胎坐标 vs 气动坐标 $x$ 轴相反！</strong>：轮胎系（p.9）$x$ 轴指向<strong>前方</strong>；空气动力学系（p.55）$x$ 轴指向<strong>车后</strong>！作图题如果两张图一起考，千万不要画成同一方向。</li>
            <li><strong>六分力漏答力矩</strong>：很多同学一紧张只写 $F_x, F_y, F_z$，漏了 $T_x, T_y, T_z$，直接丢一半分数。</li>
            <li><strong>移动原点会改变力矩值</strong>：力矩数值与简化中心直接绑定，必须指明原点在“轮胎接地印迹中心”。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-09-14 00:37–00:44",
            tag: "高频基础考点",
            text: "轮胎六分力和气动六分力都是常见基础考点，必须把坐标原点、坐标轴方向、三个力和三个力矩全部画清楚、写完整。"
          }
        ],
        figures: [
          { src: "assets/slides/ch1_p008.jpg", caption: "第一章 p.8 SAE 轮胎坐标系与六分力" },
          { src: "assets/slides/ch1_p009.jpg", caption: "第一章 p.9 外倾角与侧偏角定义" },
          { src: "assets/slides/ch1_p010.jpg", caption: "第一章 p.10 轮胎六分力表" }
        ],
        quizIds: ["q1-1"]
      }
    ]
  },
  {
    id: "sec-1-2",
    chapter: "ch1",
    shortTitle: "1.2 滚动阻力与附着滑动率",
    title: "第一章 1.2 轮胎纵向力学：滚动阻力、附着条件与滑动率",
    summary: "彻底弄懂橡胶迟滞如何产生滚动阻力偶、从动轮/驱动轮受力怎么画、以及滑动率—附着系数曲线为何决定 ABS 的存在（作业第2–5题）。",
    pptLabel: "1 作用在汽车上的外力.pdf（p.11–30）",
    replayLabel: "9/14 01:05–01:25 · 9/21 00:00–01:05",
    defaultDeck: "ch1",
    defaultPage: 16,
    topics: [
      {
        id: "t-1-rollres",
        title: "滚动阻力的产生机理与从动轮/驱动轮受力分析",
        priority: "must",
        pages: "第一章 p.11–17",
        pptDeck: "ch1",
        pptPage: 16,
        slidePages: [11, 12, 13, 14, 15, 16, 17],
        pageNotes: {
          "11": "滚动阻力定性引入：橡胶内摩擦（弹性迟滞损失）＋软路面变形沉陷，使地面法向反力合力前移，形成阻止车轮滚动的力偶。",
          "12": "静止轮胎受力：ω=0, v=0 时，接地法向压力关于轴线 n-n' 对称分布，合力 Fz 与轮心载荷 W 共线抵消，没有阻力偶。",
          "13": "核心设问：当轮胎滚动（ω≠0, v≠0）且左右变形对称性破坏后，接地法向压力会怎样重新分布？",
          "14": "三种理想材料变形对比：刚体变形为 0（ΔE=0）；塑性体加载功全部耗散（ΔE=S）；理想弹性体加载功与卸载功完全抵消（ΔE=0）——说明理想弹性本身并不耗能！",
          "15": "滚动阻力偶机理：橡胶是黏弹性体，前部受压加载曲线高于后部恢复卸载曲线，回线包围面积 ΔE 即迟滞损失；软路还叠加土壤压挤损失 ΔE'。",
          "16": "核心公式导出页：前部压力大、后部压力小 → 法向合力 Fz 向前偏移距离 a → Tf = Fz·a = Wa = Ff·r，进而 Ff = Wf，f = a/r。",
          "17": "必考受力对比页：从动轮受地面纵向力 FX1 = Ff（向后，阻碍前进）；驱动轮受地面纵向力 FX2 = Ft - Ff（向前，推动整车）。"
        },
        plainHtml: String.raw`
          <p><strong>为什么轮胎在绝对平整的柏油路上纯滚动、没有任何打滑，车子还是会慢慢停下来？</strong>很多初学者会脱口而出“因为地面和轮胎之间有摩擦”——<strong>错！纯滚动时接地点瞬时速度为零，真正消耗能量的不是“胎面蹭地”，而是橡胶反复被压扁又弹回去时的“迟滞损失”。</strong></p>
          <p>把车轮想象成一圈小橡皮块依次滚过地面：</p>
          <ol>
            <li><strong>前半个印迹（正在被压扁）</strong>：橡皮块进入接地区，被车重狠狠压瘪，地面必须顶出<strong>更大</strong>的支持力（对应加载曲线 $OA$）。</li>
            <li><strong>后半个印迹（正在弹回原形）</strong>：橡皮块即将离开地面，因为橡胶有黏弹性内摩擦，回弹变慢“犯懒”，顶回地面的力变<strong>小</strong>了（对应卸载曲线 $AB$）。加载曲线和卸载曲线围出来的月牙面积 $\Delta E$，就是每一圈转化成轮胎热量的能量。</li>
            <li><strong>力偶的诞生</strong>：既然前半段压力大、后半段压力小，那整个接地面的法向总合力 $F_z$ 就不再正对着轮心正下方，而是<strong>向前偏移了一小段距离 $a$</strong>！向下的车重 $W$ 和向上的支持力 $F_z$ 错开了一个距离 $a$，正好拧出一个<strong>逆着车轮滚动方向的力偶</strong>，这就是<strong>滚动阻力矩 $T_f$</strong>！</li>
          </ol>
          <p>接着看 <strong>p.17 从动轮 vs 驱动轮的受力差异（作业第 3 题母题）</strong>：</p>
          <ul>
            <li><strong>从动轮</strong>：没有发动机拧它，全靠车轴往前拉（$F_{p1}$）。为了克服逆着转动的 $T_f$，地面必须给轮胎一个<strong>向后</strong>的搓力 $F_{X1} = T_f/r = F_f$，才能把轮子“搓转”。</li>
            <li><strong>驱动轮</strong>：发动机传过来驱动转矩 $T_t$，先拿出 $T_f$ 抵消自己轮子的滚阻，剩下的净转矩 $(T_t - T_f)$ 才会通过地面变成<strong>向前</strong>推整车的真实地面纵向力 $F_{X2} = (T_t - T_f)/r = F_t - F_f$。</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>核心三连式（水平路、忽略垂向加速度与角加速度）：</strong></p>
          <p>$$T_f = F_z a \simeq W a, \qquad F_f = \frac{T_f}{r} = W f, \qquad f = \frac{a}{r}$$</p>
          <table class="nice-table">
            <thead><tr><th>车轮类型</th><th>滚阻力矩 $T_f$ 方向</th><th>地面纵向反力 $F_X$ 方向与大小</th><th>车轴对轮心的推力（匀速）</th></tr></thead>
            <tbody>
              <tr><td>从动轮</td><td>与滚动方向相反</td><td><strong>向后</strong>（与车速反向），$F_{X1} = F_f$</td><td>向前，$F_{p1} = F_f$</td></tr>
              <tr><td>驱动轮</td><td>与滚动方向相反</td><td><strong>向前</strong>（与车速同向），$F_{X2} = F_t - F_f$</td><td>向后（车轮推着车轴走），$F_{p2} = F_{X2}$</td></tr>
            </tbody>
          </table>
          <p><strong>画受力图铁律</strong>：看滚阻力矩 $T_f$ 指向哪边，车轮就一定往<strong>反方向</strong>滚！记住“<strong>$T_f$ 永远和转动方向唱反调</strong>”，作业第 3 题两只轮子方向相反就能一秒看穿。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>最常见重复计算错误</strong>：滚动阻力本质是<strong>力偶 $T_f$</strong>，$F_f = T_f/r$ 只是把力偶折算成轮缘等效力的“记账写法”。画受力图时，要么画“法向力 $F_z$ 前移距离 $a$”，要么把 $F_z$ 移回轮心正下方并画一个“纯力偶 $T_f$”，<strong>绝不能既画前移又画 $T_f$，更不能在接地点再额外画一个独立的摩擦力 $F_f$</strong>！</li>
            <li><strong>理想弹性体不会产生滚阻</strong>：见 p.14，只有存在能量耗散的黏弹性迟滞（或软土塑性压实）才会产生滚动阻力。</li>
            <li><strong>$F_t$ 与真实地面力 $F_X$ 的区别</strong>：$F_t = T_t/r$ 是按轮端转矩折算的“名义驱动力”，真实地面给驱动轮的纵向力要扣掉驱动轮自身滚阻：$F_{X2} = F_t - F_f$。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-09-14 01:19–01:20；2026-09-21 00:00–00:02",
            tag: "受力图必考",
            text: "滚动阻力成因（迟滞回线 → 压力分布不对称 → 合力前移 $a$ → $T_f$）以及驱动轮、从动轮地面纵向力的区分，是整门课受力分析的根基，必须能独立作图推导。"
          }
        ],
        figures: [
          { src: "assets/slides/ch1_p015.jpg", caption: "第一章 p.15 迟滞回线与滚动阻力偶机理" },
          { src: "assets/slides/ch1_p016.jpg", caption: "第一章 p.16 滚动阻力矩与滚动阻力系数" },
          { src: "assets/slides/ch1_p017.jpg", caption: "第一章 p.17 从动轮与驱动轮地面纵向力" },
          { src: "../配图/作业1_第3题受力图.svg", caption: "作业第3题补画两轮方向与受力图（左从动、右驱动）" }
        ],
        quizIds: ["q1-2", "q1-3"]
      },
      {
        id: "t-1-rollfactor",
        title: "滚动阻力的影响因素与高速驻波现象",
        priority: "normal",
        pages: "第一章 p.18–24",
        pptDeck: "ch1",
        pptPage: 23,
        slidePages: [18, 19, 20, 21, 22, 23, 24],
        pageNotes: {
          "18": "路面条件①②：路面不平度引起车轮上下振动耗能；软路面除胎体迟滞外还叠加土壤压挤塑性损失。",
          "19": "路面条件③④：软土推土/车辙摩擦反力；湿路面排挤水层增加穿水阻力 Fw = C·b·u^n（水深 >0.5mm 时 n≈1.6）。",
          "20": "常见路面滚动阻力系数 f 参考表：良好沥青/混凝土 0.010–0.018，一般路面 0.018–0.020，干沙可达 0.100–0.300。",
          "21": "轮胎因素①②：子午线胎比斜交胎滚阻小 20%–30%；胎压在硬路面越高滚阻越小，在软路面越高越易陷反而滚阻越大——故对特定路面存在最佳胎压。",
          "22": "轮胎因素③（直径）：硬路面大直径略增接地面积差异可忽略；松软路面大直径显著减小沉陷、大幅降低滚阻。",
          "23": "车速影响与经验公式：轿车 f=f0(1+u²/19400)，商用车 f=0.0076+0.000056u；u<100km/h 近常数，u>200km/h 剧增并可能诱发“驻波”爆胎。",
          "24": "前束与转向影响：前束角 <2° 阻力很小通常并入滚阻；转弯时侧偏力在行进方向投影产生附加转向阻力 ΔF = Fy1·sinα1 + Fy2·sinα2。"
        },
        plainHtml: String.raw`
          <p>这一组 7 页其实全围绕同一个底层逻辑：<strong>凡是让轮胎“捏得更狠、弹得更慢、或者顺带把泥土/积水也搅动变形”的因素，都会让滚动阻力 $f$ 变大！</strong></p>
          <ul>
            <li><strong>胎压（最爱出辩证判断题）</strong>：在<strong>硬柏油路</strong>上，打高胎压 → 轮胎更圆更硬 → 胎体变形小 → 迟滞损失小 → 滚阻小；可到了<strong>松软沙地/泥地</strong>，胎压太高胎面变窄压强剧增 → 轮子像刀片一样深深切进沙里，推土耗能暴涨 → 滚阻反而<strong>大</strong>！所以越野跑沙地要故意放气降胎压，每种路面都有自己的<strong>最佳胎压</strong>。</li>
            <li><strong>子午线胎 vs 斜交胎</strong>：子午线胎胎冠有刚性带束层、胎侧薄柔，滚过地面时胎面切向蠕动小，滚阻比斜交胎低 <strong>20%–30%</strong>。</li>
            <li><strong>车速与驻波（Standing Wave）</strong>：低于 $100\,\mathrm{km/h}$ 时 $f$ 变化平缓，算题常当常数；车速极高（$>200\,\mathrm{km/h}$）时，离开接地印迹的胎面还没来得及弹回原位，下一圈又转回来了，胎冠后部抖出波浪状残余变形，这就是<strong>驻波现象</strong>——滚阻骤增、轮胎剧烈升温，几分钟内就可能脱层爆胎。</li>
          </ul>
        `,
        methodHtml: String.raw`
          <table class="nice-table">
            <thead><tr><th>车型 / 工况</th><th>课件经验公式（$u_a$ 单位均为 $\mathrm{km/h}$）</th><th>典型取值 / 规律</th></tr></thead>
            <tbody>
              <tr><td>轿车</td><td>$f = f_0\left(1 + \dfrac{u_a^2}{19400}\right)$</td><td>良好沥青路 $f_0 \approx 0.010\sim 0.018$</td></tr>
              <tr><td>商用车</td><td>$f = 0.0076 + 0.000056\,u_a$</td><td>近似随车速线性略增</td></tr>
              <tr><td>转向附加阻力</td><td>$\Delta F = F_{y1}\sin\alpha_1 + F_{y2}\sin\alpha_2$</td><td>随转弯半径 $R$ 增大而减小，随车速平方 $v^2$ 增大而增大</td></tr>
            </tbody>
          </table>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>不要把硬路面结论套到软路面</strong>：胎压升高、直径增大在硬路和软路上的效果正好相反！</li>
            <li><strong>经验公式的单位</strong>：轿车 $19400$ 和商用车 $0.000056$ 公式里，车速 $u_a$ 必须代 $\mathrm{km/h}$，不能代 $\mathrm{m/s}$；且它们只是特定经验拟合式，不是普适定律。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch1_p020.jpg", caption: "第一章 p.20 不同路面滚阻系数参考表" },
          { src: "assets/slides/ch1_p021.jpg", caption: "第一章 p.21 轮胎类型与气压影响" },
          { src: "assets/slides/ch1_p023.jpg", caption: "第一章 p.23 车速经验式与高速驻波" }
        ]
      },
      {
        id: "t-1-adhesion",
        title: "附着力、附着率、滑动率定义与纵/横向附着曲线（ABS 原理）",
        priority: "must",
        pages: "第一章 p.25–30",
        pptDeck: "ch1",
        pptPage: 29,
        slidePages: [25, 26, 27, 28, 29, 30],
        pageNotes: {
          "25": "附着力与附着系数：地面能提供的纵向力极限 Fφ = FXmax = Fz·φ，侧向力极限 Fy = Fz·φy。",
          "26": "附着条件与附着率：前驱 FX1 ≤ Fz1·φ，后驱 FX2 ≤ Fz2·φ；定义附着率 Cφ = FX/Fz，它代表“工况需求”，必须满足 Cφ ≤ φ（路面能力）。",
          "27": "三个轮胎半径（自由 rf、静力 rs、滚动 rr = s/(2πn)）与驱动滑转率 Sa = (ωrs - vx)/(ωrs) × 100%。驱动滑转时 rr < rs，制动滑移时 rr > rs。",
          "28": "制动滑移率 Sb = (vx - ωrs)/vx × 100%，以及统一滑动率表达式 S = [1 - (vx/(ωrs))^n]×100%（驱动 n=1，制动 n=-1）。",
          "29": "全书最高频神图之一：摩擦圆 Fm = √(Fmx²+Fmy²) 与纵向 φx、侧向 φy 随滑动率 S 变化曲线（15%–30% 达峰值 φm，抱死 100% 降至 φs 且 φy 趋近于 0）。",
          "30": "附着系数影响因素（车速增→φ降、有水油→φ降）与干湿沥青/冰雪典型 φm、φs 数值表（干路 φm≈1.2φs，湿路 ≈1.3φs）。"
        },
        plainHtml: String.raw`
          <p><strong>第一组必辨清的概念：“附着系数 $\varphi$” vs “附着率 $C_\varphi$”。</strong>打个比方：</p>
          <ul>
            <li><strong>附着系数 $\varphi$</strong> 是路面和轮胎的<strong>“银行存款余额（能力上限）”</strong>，干燥沥青约 $0.8\sim 0.9$，结冰路面只有 $0.1$；地面能顶住的最大纵向力叫<strong>附着力 $F_\varphi = \varphi F_z$</strong>。</li>
            <li><strong>附着率 $C_\varphi = |F_x|/F_z$</strong> 是你当前油门踩太猛或坡太陡所提出的<strong>“账单金额（工况需求）”</strong>。</li>
            <li>车子不打滑的条件极其直白：<strong>账单不能超过余额，即 $C_\varphi \le \varphi$</strong>！</li>
          </ul>
          <p><strong>第二组必会推导：为什么驱动和制动的滑动率分母不一样？</strong><br/>记忆秘诀一句话——<strong>“永远拿大的减小的，再除以大的！”</strong></p>
          <ul>
            <li><strong>驱动滑转</strong>：轮子转得比车快（$\omega r_s > v_x$），大的量是 $\omega r_s$，所以 $S_a = \dfrac{\omega r_s - v_x}{\omega r_s}\times 100\%$。原地空转（$v_x=0$）时 $S_a = 100\%$。</li>
            <li><strong>制动滑移</strong>：车子往前冲但轮子被卡慢了（$v_x > \omega r_s$），大的量是 $v_x$，所以 $S_b = \dfrac{v_x - \omega r_s}{v_x}\times 100\%$。完全抱死（$\omega=0$）时 $S_b = 100\%$。</li>
          </ul>
          <p><strong>第三组核心物理（p.29 神图，解释为什么抱死反而刹得更远且没法打方向）：</strong></p>
          <p>看 p.29 的曲线，横轴是滑动率 $S$（0% 到 100%）：</p>
          <ol>
            <li><strong>纵向附着系数 $\varphi_x$</strong>：先在 $0\sim 15\%$ 线性上升，到 <strong>$15\%\sim 30\%$ 附近冲到峰值 $\varphi_m$</strong>（峰值附着系数），之后反而下滑，到 $100\%$ 抱死时降到较低的<strong>滑动附着系数 $\varphi_s$</strong>（干路 $\varphi_m \approx 1.2\varphi_s$，湿路约 $1.3\varphi_s$）。</li>
            <li><strong>侧向附着系数 $\varphi_y$</strong>：随着 $S$ 增大<strong>一路暴跌</strong>，到了 $S=100\%$ 抱死时几乎归零！因为胎面全部在做纵向滑动摩擦，已经没余力提供抵抗侧滑的侧向力了（摩擦圆 $F_x^2 + F_y^2 \le (\varphi F_z)^2$ 被纵向吃光了）。</li>
            <li><strong>ABS 的核心价值</strong>：防抱死系统高频“点刹”，把滑移率稳在峰值附着区附近（约 15%–25%），既借用了更高的 $\varphi_m$ 缩短制动距离，又保住了相当一部分侧向附着能力 $\varphi_y$，让你紧急刹车时还能打方向避障、不甩尾！</li>
          </ol>
        `,
        methodHtml: String.raw`
          <p><strong>统一滑动率公式（p.28）：</strong></p>
          <p>$$S = \left[1 - \left(\frac{v_x}{\omega r_s}\right)^n\right] \times 100\%, \qquad n = \begin{cases} 1, & \text{驱动滑转} \\ -1, & \text{制动滑移} \end{cases}$$</p>
          <p><strong>摩擦圆（纵横向合力共享上限）：</strong></p>
          <p>$$F_x^2 + F_y^2 \le (\varphi F_z)^2 \quad \Longleftrightarrow \quad \varphi_x^2 + \varphi_y^2 \le \varphi^2$$</p>
          <p><strong>画 p.29 曲线答题模板（作业第 5 题）</strong>：横轴标滑动率 $S(0\sim 100\%)$，纵轴标附着系数 $\varphi$；画出先升后降的 $\varphi_x$ 曲线（标出峰值 $\varphi_m$、峰值区间 $15\%\sim 30\%$ 与末端 $\varphi_s$），再画出单调骤降趋近于 0 的 $\varphi_y$ 曲线；接着用阴影框出 ABS 目标工作区，从“高纵向制动力＋保留侧向转向/稳定能力”两面收尾。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>原课件 p.28 小笔误</strong>：p.28 上半页写制动滑移率 $S_b$ 时，第三行把 $0 < S_b < 100\%$ 误印成了 <code>0 &lt; Sa &lt; 100%</code>，复习时别抄错下标。</li>
            <li><strong>三个半径大小排序别反</strong>：纯滚动 $r_r = r_s$；驱动时轮子多转了白转、每圈走得短，所以 $r_r < r_s$；制动时轮子转得慢、滑着往前蹭、每圈走得长，所以 $r_r > r_s$（极端抱死 $r_r \to \infty$）。</li>
            <li><strong>峰值区间不是死数字</strong>：15%–30% 是典型沥青路示意区间，松软雪地或碎石路上峰值可能大幅后移，答理论题要补充“随轮胎与路面变化”。</li>
            <li><strong>附着率 $C_\varphi$ ≠ 附着利用率 $\lambda_\varphi$</strong>：附着率是需求（越小越容易不打滑），第2章的附着利用率是整车对附着潜力的利用比例（越大越好）。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-09-21 00:38；01:00–01:03",
            tag: "画图解释必考",
            text: "滑动率定义（区分驱动与制动分母）以及纵/横向附着系数随滑移率变化曲线（结合 ABS 工作原理）是高频必会内容，要会自己画图并讲清机理。"
          }
        ],
        figures: [
          { src: "assets/slides/ch1_p026.jpg", caption: "第一章 p.26 附着条件与附着率" },
          { src: "assets/slides/ch1_p027.jpg", caption: "第一章 p.27 轮胎半径与驱动滑转率" },
          { src: "assets/slides/ch1_p029.jpg", caption: "第一章 p.29 摩擦圆与纵/横向附着曲线" },
          { src: "assets/slides/ch1_p030.jpg", caption: "第一章 p.30 典型路面附着系数表" }
        ],
        quizIds: ["q1-4", "q1-5"]
      }
    ]
  },
  {
    id: "sec-1-3",
    chapter: "ch1",
    shortTitle: "1.3 侧偏、外倾与垂向刚度",
    title: "第一章 1.3 轮胎侧向力学（侧偏/回正/外倾）与垂向力学",
    summary: "攻克第5章操稳性的全部地基：侧偏角与侧偏刚度、回正力矩为何先增后减、转弯加减速对回正力矩的影响、外倾与前束匹配，以及垂向静/动刚度（作业第6–8题）。",
    pptLabel: "1 作用在汽车上的外力.pdf（p.31–53）",
    replayLabel: "9/21 01:07–01:30 · 9/23 全讲 · 9/28 00:00–00:35",
    defaultDeck: "ch1",
    defaultPage: 35,
    topics: [
      {
        id: "t-1-cornering",
        title: "侧偏现象、线性侧偏刚度与回正力矩的形成机理",
        priority: "must",
        pages: "第一章 p.31–36",
        pptDeck: "ch1",
        pptPage: 35,
        slidePages: [31, 32, 33, 34, 35, 36],
        pageNotes: {
          "31": "刚性轮对比：没有侧向弹性，只要侧向力 Fy < Fz·φy 就笔直走，只有超过附着极限才会突然整块侧滑改向。",
          "32": "弹性轮机理：受到未超附着极限的侧向力 Fy 时，接地胎体发生侧向弯曲变形，滚过的印迹逐步偏斜。",
          "33": "侧偏角 α 定义：车轮实际行进轨迹 a-a 与车轮平面交线 c-c 之间的夹角；侧偏特性（Fy-α、Tz-α）是研究操纵稳定性的核心地基。",
          "34": "线性侧偏公式 FY = kα·α：α ≤ 4°–5°（正常侧向加速度 ≤ 0.4g）近似线性；右手定则下正侧偏力对应负侧偏角，故轿车 kα ≈ -28000 ~ -80000 N/rad。",
          "35": "回正力矩 TZ 形成机理：接地印迹前端刚落地还没歪、越往后越歪，导致侧向分布力的合力 FY 作用点落在接地中心 O 之后一段距离——轮胎拖距 e！",
          "36": "TZ = FY·e 随 α 的四阶段演变：先随 FY 增大，α=4°–6° 达峰值；大侧偏时后部滑移区扩大导致拖距 e 骤降，TZ 反降并在 α=9°–16° 归零甚至变负。"
        },
        plainHtml: String.raw`
          <p><strong>第一关：彻底分清“侧偏”和“侧滑”！</strong></p>
          <p>假设你拿一只铁轮子（刚性轮）往前推，侧面轻轻推它一下，只要没超过摩擦极限，它纹丝不动地直走；一超过极限就“唰”地横飞出去——这叫<strong>侧滑</strong>。可汽车装的是<strong>弹性橡胶轮胎</strong>：只要有一点点侧向力 $F_Y$（远没到打滑极限！），胎冠落地时就像鞋底蹭着地皮被往旁边掰歪了一点，车轮滚着滚着，实际前进方向就偏离了轮毂朝向一个夹角 $\alpha$——这就叫<strong>侧偏现象</strong>！<strong>哪怕是非转向的后轮，只要转弯承受了侧向力，就一定有侧偏角和回正力矩！</strong>（作业第 6 题核心答案）。</p>
          <p><strong>第二关：为什么回正力矩 $T_Z$ 在侧偏角很大时反而会变小、甚至变负？</strong></p>
          <p>看 p.35 俯视图：把胎面想象成一排竖着的橡胶刷毛依次滚过接地印迹：</p>
          <ul>
            <li>刷毛刚踩到地面（印迹<strong>最前端</strong>）还没来得及歪，侧向变形 $\approx 0$；</li>
            <li>随着车轮往前滚，刷毛一路被往旁边拽得越来越歪，侧向力越积越大，因此侧向压力分布呈“前小后大”的三角形，<strong>总合力 $F_Y$ 的作用点必然落在接地中心之后</strong>，落后距离叫<strong>轮胎拖距 $e$</strong>。</li>
            <li>$F_Y$ 乘以拖距 $e$，产生绕 $z$ 轴的<strong>回正力矩 $T_Z = F_Y \cdot e$</strong>，天然想把歪掉的轮胎掰回运动方向——这就是你转完弯松手方向盘能自动回正的物理根源！</li>
            <li><strong>转折点来了</strong>：当你猛打方向、侧偏角 $\alpha$ 超过 $4^\circ\sim 6^\circ$ 时，印迹后半段变形太大撑不住了，开始局部打滑，压力封顶削平，分布重心反而<strong>往印迹中心前移</strong> → 拖距 $e$ 急剧缩小！尽管此时 $F_Y$ 还在缓慢增大，但 $T_Z = F_Y \cdot e$ 却开始<strong>下跌</strong>，到 $9^\circ\sim 16^\circ$ 甚至归零反号（这就是老司机常说的“快失控前方向盘突然发轻”的预警信号！）。</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>线性区侧偏关系（$\alpha \le 4^\circ\sim 5^\circ$，$a_y \le 0.4g$）：</strong></p>
          <p>$$F_Y = k_\alpha \alpha \qquad (\text{本课带符号约定 } k_\alpha < 0)$$</p>
          <p><strong>回正力矩四阶段速记（p.36）：</strong></p>
          <ol>
            <li><strong>未滑移 / 小滑移区</strong>：$F_Y\uparrow$、$e$ 较大 → $T_Z\uparrow$；</li>
            <li><strong>后部滑移区扩大</strong>：$F_Y\uparrow$ 但 $e\downarrow$ → $T_Z$ 增速放缓，在 $\alpha = 4^\circ\sim 6^\circ$ 达峰值；</li>
            <li><strong>大滑移区</strong>：$F_Y$ 慢增但 $e$ 暴跌 → $T_Z\downarrow$；</li>
            <li><strong>几乎全滑移</strong>：$F_Y$ 达极限且 $e\le 0$ → $T_Z \approx 0$（$\alpha = 9^\circ\sim 16^\circ$）继而变负。</li>
          </ol>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>侧偏刚度正负号两套记法</strong>：本课（含第 5 章全部推导）按 SAE 右手系，正侧偏力对应负侧偏角，所以 <strong>$k_\alpha < 0$</strong>（单位 $\mathrm{N/rad}$ 或 $\mathrm{N/^\circ}$）；若有些参考书用正刚度幅值 $C_\alpha = -k_\alpha > 0$，则必须改写为 $F_Y = -C_\alpha\alpha$，切忌混用。</li>
            <li><strong>弧度与角度换算别漏</strong>：$1\,\mathrm{rad} = 57.3^\circ$，题目给 $\mathrm{N/rad}$ 还是 $\mathrm{N/^\circ}$ 务必先统一单位（差 57.3 倍！）。</li>
            <li><strong>非转向轮也有回正力矩</strong>：回正力矩是轮胎接地变形的固有物理效应，它作用在轮胎和悬架系统上，并不要求车轮必须能绕主销自由转动。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-09-21 01:07 后",
            tag: "侧向动力学根基",
            text: "侧偏特性是全书第五章操纵稳定性的直接基础，必须清晰区分侧偏与侧滑、侧偏刚度的负号约定，以及回正力矩先增后减的物理原因。"
          }
        ],
        figures: [
          { src: "assets/slides/ch1_p033.jpg", caption: "第一章 p.33 侧偏角定义" },
          { src: "assets/slides/ch1_p034.jpg", caption: "第一章 p.34 线性侧偏特性曲线" },
          { src: "assets/slides/ch1_p035.jpg", caption: "第一章 p.35 侧向变形与轮胎拖距 e" },
          { src: "assets/slides/ch1_p036.jpg", caption: "第一章 p.36 回正力矩四阶段曲线" }
        ],
        quizIds: ["q1-6"]
      },
      {
        id: "t-1-cornerfactor",
        title: "侧偏特性的影响因素与切向力对回正力矩的附加作用",
        priority: "must",
        pages: "第一章 p.37–44",
        pptDeck: "ch1",
        pptPage: 42,
        slidePages: [37, 38, 39, 40, 41, 42, 43, 44],
        pageNotes: {
          "37": "轮胎结构：子午线胎侧偏刚度显著高于斜交胎；高宽比越小（如 60 系列 vs 82 系列）侧偏刚度越大；尺寸越大回正力矩越大。",
          "38": "充气压力（常考反直觉点）：小 α 下胎压升高 → 侧偏刚度增大（侧偏力增），但接地印迹变短导致拖距变小 → 同 α 下回正力矩反而降低！",
          "39": "垂向载荷对侧偏力：一定范围内 W 增大则 |kα|、|FY| 增大（但非正比，呈上凸非线性——这是第5章左右载荷转移降低总侧偏刚度的根源！）；过载后接地压力不均反而下降。",
          "40": "垂向载荷对回正力矩：小 α 下 W 增大使 TZ 增大，且保持正向回正力矩的侧偏角范围变宽。",
          "41": "切向力（驱动/制动力）影响①：摩擦圆制约下，纵向力 FX 越大，轮胎剩余可用的侧向力 FY 越小。",
          "42": "切向力影响②（高频大题！）：接地印迹在侧偏下偏离中心平面距离 y，使纵向力 FX 产生附加力矩 TZ = Tα + TFX = FY·e + FX·y——驱动增大 TZ、制动减小 TZ！",
          "43": "车速影响：α < 2° 时车速影响极小；大侧偏角时车速升高导致胎面滑动摩擦系数下降，同 α 下可用侧偏力减小。",
          "44": "路面干湿与薄水层：湿滑路面大幅压低最大侧向力；高速碾过积水形成水膜产生滑水（hydroplaning），可能完全丧失侧向引导能力。"
        },
        plainHtml: String.raw`
          <p>这 8 页里藏着两个<strong>全书含金量极高的考题机关</strong>，一定要学透：</p>
          <p><strong>机关一：垂向载荷与侧偏刚度的“上凸曲线”（p.39）——为什么第 5 章载荷转移一定让车轴变“软”？</strong><br/>看 p.39 中间那张图：随着垂向载荷 $W$ 增大，侧偏力先快速上升，接着越来越平缓（<strong>上凸函数</strong>），过载后甚至下跌。这意味着：把 1000 N 载荷从左轮挪到右轮时，<strong>右轮增载赚回来的侧偏力，比左轮减载亏掉的侧偏力要少！</strong>所以同一根车轴发生横向载荷转移后，整轴总侧偏能力一定下降——这个伏笔第 5 章直接拿来调不足/过多转向！</p>
          <p><strong>机关二：转弯时踩油门、踩刹车、突松油门，方向盘回正力矩怎么变？（p.42，作业第 7 题）</strong><br/>想象轮胎正在转弯：胎面受侧向力 $F_Y$ 已经被往旁边拽偏了一小段横向偏移距 $y$。现在我们在偏了心的接地点上再叠加一个纵向力 $F_X$：</p>
          <ul>
            <li><strong>转弯踩油门（驱动力向前）</strong>：向前的 $F_X$ 作用在偏到一侧的印迹上，拧出来的附加力矩 $T_{FX} = F_X \cdot y$ 和原来的回正力矩 $T_\alpha = F_Y \cdot e$ <strong>同向叠加</strong> → 总回正力矩 <strong>$T_Z$ 增大</strong>（方向盘变沉，更想回正）；</li>
            <li><strong>转弯踩刹车（制动力向后）</strong>：向后的 $F_X$ 拧出来的附加力矩与原 $T_\alpha$ <strong>反向抵消</strong> → 总回正力矩 <strong>$T_Z$ 减小</strong>（方向盘变轻，车头有向弯内猛扎的趋势）；</li>
            <li><strong>转弯突然松油门</strong>：驱动力瞬间消失，若带挡还有发动机制动，纵向力由正转零甚至转负 → 附加回正力矩骤减，驾驶员手上正使劲拧着方向盘，突然阻力没了，很容易操作过量导致险情！</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>含切向力作用的总回正力矩公式（p.42）：</strong></p>
          <p>$$T_Z = T_\alpha + T_{FX} = F_Y \cdot e + F_X \cdot y$$</p>
          <table class="nice-table">
            <thead><tr><th>因素增大</th><th>侧偏刚度 / 侧偏力 $|F_Y|$</th><th>回正力矩 $|T_Z|$</th><th>记忆要点</th></tr></thead>
            <tbody>
              <tr><td>子午线 / 低扁平比</td><td>增大</td><td>增大</td><td>胎体更硬、变形支撑强</td></tr>
              <tr><td>胎压升高（小 $\alpha$）</td><td><strong>增大</strong></td><td><strong>减小</strong></td><td>印迹变短 → 拖距 $e$ 减小</td></tr>
              <tr><td>垂向载荷（正常区）</td><td>增大（上凸非线性）</td><td>增大且正区加宽</td><td>过载后反而下降</td></tr>
              <tr><td>切向驱动力</td><td>可用余量减小</td><td><strong>增大</strong></td><td>$F_X \cdot y$ 与 $T_\alpha$ 同向</td></tr>
              <tr><td>切向制动力</td><td>可用余量减小</td><td><strong>减小</strong></td><td>$F_X \cdot y$ 与 $T_\alpha$ 反向</td></tr>
            </tbody>
          </table>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>胎压升高不是全都变大！</strong>：看清 p.38 两张图，小侧偏角时升高胎压让<strong>侧偏力增大</strong>，但让<strong>回正力矩降低</strong>（接地变短，拖距缩水），选择题极易挖坑。</li>
            <li><strong>作业第 7 题画图与限定条件</strong>：作答必须画出“胎面横向偏移 $y$＋纵向力 $F_X$ 方向＋附加力矩转向”；同时补一句严谨说明——这是限定在单轮受力模型下（其余条件不变）的结论，实车还叠加了前后轴载荷转移与悬架变化。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-09-23 00:31–00:35",
            tag: "经典分析考题",
            text: "转弯加速、制动及突松油门对回正力矩的影响必须结合 p.42 受力图讲透，画清横向偏心距 $y$ 和切向力产生的附加力矩方向。"
          }
        ],
        figures: [
          { src: "assets/slides/ch1_p038.jpg", caption: "第一章 p.38 胎压对侧偏力与回正力矩的相反趋势" },
          { src: "assets/slides/ch1_p039.jpg", caption: "第一章 p.39 垂向载荷的非线性上凸曲线" },
          { src: "assets/slides/ch1_p041.jpg", caption: "第一章 p.41 切向力与摩擦圆制约" },
          { src: "assets/slides/ch1_p042.jpg", caption: "第一章 p.42 切向力附加回正力矩 TZ = FY·e + FX·y" }
        ],
        quizIds: ["q1-7"]
      },
      {
        id: "t-1-camber",
        title: "车轮外倾特性、侧偏与外倾叠加（前束匹配原理）",
        priority: "must",
        pages: "第一章 p.45–49",
        pptDeck: "ch1",
        pptPage: 48,
        slidePages: [45, 46, 47, 48, 49],
        pageNotes: {
          "45": "外倾角定义：上部向外为正外倾，向内为负内倾；轿车前轮空载常设微小正外倾 5'–10'（适应拱形路面与载荷补偿）。",
          "46": "外倾侧向力 FYγ = kγ·γ（γ<10°）：外倾角正时车轮有向外滚开的趋势，地面给负侧向力，故外倾刚度 kγ < 0，大小约为 kα 的 1/20–1/10；左右轮同为正外倾时侧向力方向相反！",
          "47": "外倾侧向力曲线：垂向载荷越大 |kγ| 越大；叠加后总侧向力曲线整体沿纵轴平移。",
          "48": "高频公式页：同时存在侧偏与外倾时 FY = kα·α + kγ·γ；令 FY=0 得 α0 = -(kγ/kα)·γ，这正是用前束抵消外倾侧向力的定量公式！",
          "49": "外倾回正力矩的符号反差：正侧偏角 α → 负侧偏力、正回正力矩；正外倾角 γ → 负外倾侧向力、却是负外倾回正力矩！"
        },
        plainHtml: String.raw`
          <p><strong>把一枚硬币斜着立在桌上往前滚，它不会走直线，而是会朝倾斜的那一侧画圆弧滚出去</strong>——车轮也一样！车轮上部往外歪（正外倾 $\gamma > 0$）时，天然想往车外侧滚开，可车桥把它硬生生拉住逼着直走，于是地面就对轮胎产生一个<strong>指向车外倾斜方向的外倾侧向力 $F_{Y\gamma}$</strong>。</p>
          <p><strong>如果左右两只前轮都是正外倾，它们俩的侧向力方向一样吗？</strong><br/>想一想：左轮上部往左歪、想往左跑；右轮上部往右歪、想往右跑。所以在整车坐标系里，<strong>左右轮的外倾侧向力正好一左一右、方向相反</strong>！它们互相拉扯轮胎，虽然车子不会跑偏，但会让轮胎像八字脚拖着地走一样严重<strong>偏磨</strong>并且增加阻力。</p>
          <p><strong>工程师的绝妙解法——前束（Toe-in）匹配（p.48，作业第 8 题）：</strong><br/>既然正外倾让轮子想“往外滚开”，那我们就故意把两只前轮前端微微往里收一点点（形成正前束），让轮子直行时自带一个小小的负向等效侧偏角 $\alpha_0$，产生指向车内的侧偏力，<strong>刚好和外倾侧向力打个平手（$F_Y = 0$）</strong>！这样轮胎既享受了外倾带来的承载/转向轻便优势，又实现了零侧向拖磨的纯滚动！</p>
        `,
        methodHtml: String.raw`
          <p><strong>小角度线性叠加与前束零侧向力匹配公式（p.48）：</strong></p>
          <p>$$F_Y = F_{Y\alpha} + F_{Y\gamma} = k_\alpha \alpha + k_\gamma \gamma$$</p>
          <p>令 $F_Y = 0$，解得消除外倾侧向力所需的等效侧偏角（前束匹配目标）：</p>
          <p>$$\alpha_0 = -\frac{k_\gamma}{k_\alpha}\gamma$$</p>
          <p>因为本课约定 $k_\alpha < 0$、$k_\gamma < 0$ 且 $|k_\gamma| \approx (0.05\sim 0.10)|k_\alpha|$，所以 $\alpha_0$ 与 $\gamma$ 符号相反，且所需前束角远小于外倾角。</p>
          <table class="nice-table">
            <thead><tr><th>输入（取正值）</th><th>侧向力符号</th><th>回正力矩符号</th></tr></thead>
            <tbody>
              <tr><td>正侧偏角 $\alpha > 0$</td><td>负侧偏力（$F_{Y\alpha} < 0$）</td><td><strong>正</strong>回正力矩（$T_Z > 0$）</td></tr>
              <tr><td>正外倾角 $\gamma > 0$</td><td>负外倾侧向力（$F_{Y\gamma} < 0$）</td><td><strong>负</strong>外倾回正力矩（$T_Z < 0$）</td></tr>
            </tbody>
          </table>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>外倾刚度比侧偏刚度小得多</strong>：$|k_\gamma|$ 只有 $|k_\alpha|$ 的 $5\%\sim 10\%$（约 $1/10\sim 1/20$），所以 $1^\circ$ 外倾只需约 $0.05^\circ\sim 0.1^\circ$ 的侧偏角就能抵消。</li>
            <li><strong>左右轮不能直接照抄符号</strong>：两轮对称安装在车身两侧，做整车受力合成时必须分别把各自的轮胎系映射到整车坐标系。</li>
            <li><strong>外倾回正力矩符号和侧偏回正力矩相反（p.49）</strong>：别凭直觉以为都是负侧向力就同号！</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-09-23 00:58–01:03",
            tag: "经典简答推导",
            text: "外倾与前束的匹配原理是高频简答题，一定要能从线性叠加式 $F_Y=k_\alpha\alpha+k_\gamma\gamma=0$ 推出 $\alpha_0=-(k_\gamma/k_\alpha)\gamma$，并说明左右轮方向关系。"
          }
        ],
        figures: [
          { src: "assets/slides/ch1_p046.jpg", caption: "第一章 p.46 外倾侧向力与左右对称设问" },
          { src: "assets/slides/ch1_p048.jpg", caption: "第一章 p.48 外倾与侧偏叠加（前束抵消点 a）" },
          { src: "assets/slides/ch1_p049.jpg", caption: "第一章 p.49 外倾回正力矩符号对照" }
        ],
        quizIds: ["q1-8"]
      },
      {
        id: "t-1-vertical",
        title: "轮胎垂向静刚度、动刚度与结构振型（了解/补充）",
        priority: "skim",
        pages: "第一章 p.50–53",
        pptDeck: "ch1",
        pptPage: 50,
        slidePages: [50, 51, 52, 53],
        pageNotes: {
          "50": "轮胎垂向静刚度 Kts = ΔFZ / ΔS：静载下法向力与径向压缩变形曲线的斜率，承载主要来自压缩空气与胎体刚度。",
          "51": "轮胎动刚度（课堂说明为补充知识）：由 m z̈ + c ż + k z = f(t) 经频响得复动刚度 K(ω) = k - mω² + jωc，随激励频率变化。",
          "52": "扫频（0–300Hz）下的动刚度幅频曲线与各阶轮胎振动模态。",
          "53": "实测与仿真轮胎典型模态频率：转动模态 ~70.7Hz、平动模态 ~90.2Hz、一阶弯曲 ~113.3Hz、周向四边形 ~157.5Hz。"
        },
        plainHtml: String.raw`
          <p>把轮胎当成汽车第一级“橡胶空气弹簧”来看，就明白垂向力学在干什么了：</p>
          <ul>
            <li><strong>垂向静刚度 $K_{ts} = \Delta F_z / \Delta s$</strong>：静态压轮胎，每压缩 $1\,\mathrm{mm}$ 需要多少牛顿的力。这是第 6 章建立二自由度平顺性模型时轮胎弹簧刚度 $k_t$ 的直接来源。</li>
            <li><strong>垂向动刚度 $K(\omega)$</strong>：轮胎滚起来遇到高频路面凹凸时，惯性质量 $m$ 和橡胶阻尼 $c$ 都会掺和进来，复动刚度 $K(\omega) = k - m\omega^2 + \mathrm{j}\omega c$ 随频率剧烈波动，到 $70\sim 160\,\mathrm{Hz}$ 还会激发出转动、平动、弯曲等高频结构模态（这也是路噪的重要来源）。</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p>$$K_{ts} = \frac{\Delta F_z}{\Delta s}, \qquad H(\omega) = \frac{Z(\omega)}{F(\omega)} = \frac{1}{k - m\omega^2 + \mathrm{j}\omega c}, \qquad K(\omega) = \frac{1}{H(\omega)} = k - m\omega^2 + \mathrm{j}\omega c$$</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>考试边界</strong>：老师在 9/28 课堂明确说明 p.51–53 的脉冲/频域动刚度推导属于<strong>补充拓展知识</strong>，不要求闭卷推导，但要记住“静刚度 $K_{ts}$ 定义”及“动刚度随频率变化、不同于静刚度”的基本概念。</li>
            <li><strong>阻尼 ≠ 塑性变形</strong>：动刚度中的虚部 $\mathrm{j}\omega c$ 体现黏性阻尼相位滞后，不能和永久塑性变形混为一谈。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-09-28 00:13",
            tag: "非考试推导范围",
            text: "明确说明轮胎脉冲/频域动刚度推导属于补充知识，建立物理概念即可，不作为该段重点考核推导。"
          }
        ],
        figures: [
          { src: "assets/slides/ch1_p050.jpg", caption: "第一章 p.50 轮胎垂向静刚度" },
          { src: "assets/slides/ch1_p051.jpg", caption: "第一章 p.51 轮胎动刚度频响模型" }
        ]
      }
    ]
  },
  {
    id: "sec-1-4",
    chapter: "ch1",
    shortTitle: "1.4 空气动力学与六分力",
    title: "第一章 1.4 气动六分力、风阻公式与气动力矩控制",
    summary: "掌握空气动力学坐标系与六分力、两套风阻计算公式、压力阻力构成及减阻工程措施，并理清升力/侧风对高速稳定性的影响（作业第1、9题）。",
    pptLabel: "1 作用在汽车上的外力.pdf（p.54–63）",
    replayLabel: "9/28 00:35–01:15",
    defaultDeck: "ch1",
    defaultPage: 57,
    topics: [
      {
        id: "t-1-aero-force",
        title: "气动坐标系、六分力、空气阻力公式与减阻措施",
        priority: "must",
        pages: "第一章 p.54–60",
        pptDeck: "ch1",
        pptPage: 57,
        slidePages: [54, 55, 56, 57, 58, 59, 60],
        pageNotes: {
          "54": "第二节过渡页：《气动力及其特性》。",
          "55": "气动坐标系与风压中心（≠重心）：原点在轮距与轴距中线交点的地面投影，x 指向车后、z 向上；定义气动力系数与力矩系数（注：分母为 qA 或 qAL）。",
          "56": "气动六分力完整公式与美/日/德标准代号汇总表（阻力 Fx、侧向力 Fy、升力 Fz；侧倾 Mx、俯仰 My、横摆 Mz）。",
          "57": "必背核心公式页：Fw = (1/2)CD·A·ρ·vr²；无风且 ρ=1.2258 kg/m³ 时化为 Fw = CD·A·ua² / 21.15（ua 用 km/h）；示例构成为压力阻力 91% ＋ 摩擦阻力 9%。",
          "58": "压力阻力四大分量图示：形状阻力（58%，最大头，尾流分离决定）、干扰阻力（14%）、内循环阻力（12%，冷却进气）、诱导阻力（7%，上下压差边涡）。",
          "59": "影响因素 CD 与 A：乘员空间限制 A 变化不大，减阻主攻降 CD；现代轿车 CD≈0.28–0.4，跑车可达 0.25，赛车可达 0.15。",
          "60": "减小气动阻力系数 CD 的四大工程措施：光顺轮廓延迟分离、优化前后窗倾角、消除表面凸起（隐藏门把手/内藏雨刷）、加装气动附件（前阻流板/导流槽）。"
        },
        plainHtml: String.raw`
          <p>低速挪车时空气几乎没存在感，可车速一过 $80\sim 100\,\mathrm{km/h}$，空气就会变成全车最大的“隐形刹车”——因为<strong>空气阻力 $F_w$ 与相对车速的平方成正比，克服风阻的功率 $P_w$ 更是与车速的三次方成正比</strong>！车速翻一倍，风阻变 4 倍，对抗风阻烧掉的功率直接变 <strong>8 倍</strong>！</p>
          <p><strong>为什么汽车风阻的大头不是“空气擦过铁皮的摩擦力”，而是“车屁股后面拖着的真空漩涡”？</strong></p>
          <p>看 p.57–58 的分解：空气粘性摩擦阻力只占约 <strong>9%</strong>，而 <strong>91% 是前后压差造成的压力阻力</strong>！其中最大头是<strong>形状阻力（约 58%）</strong>——高速气流流到车尾突然脱离车身，在车屁股后面拉出一大片低压涡流区，就像车尾绑了一把隐形降落伞拼命往后拽车！所以<strong>想把风阻做低，光把车头削尖根本不够，优化车尾过渡、拉平底盘、减少门把手/后视镜凸起、疏导机舱冷却气流同样关键</strong>。</p>
        `,
        methodHtml: String.raw`
          <p><strong>空气阻力两套必背公式（千万别串单位！）：</strong></p>
          <p>$$F_w = \frac{1}{2} C_D A \rho v_r^2 \quad (v_r\text{ 用 }\mathrm{m/s}), \qquad F_w = \frac{C_D A u_a^2}{21.15} \quad (\text{无风、}\rho=1.2258\,\mathrm{kg/m^3}\text{、}u_a\text{ 用 }\mathrm{km/h})$$</p>
          <p>系数来源验证：$2 \times 3.6^2 / 1.2258 = 25.92 / 1.2258 \approx 21.15$。克服风阻的轮端功率：$P_w = \dfrac{F_w u_a}{3600} = \dfrac{C_D A u_a^3}{76140}\,\mathrm{kW}$。</p>
          <table class="nice-table">
            <thead><tr><th>减阻方向（作业第9题答题骨架）</th><th>核心机理与具体工程措施</th></tr></thead>
            <tbody>
              <tr><td>减小形状阻力（58%）</td><td>光顺车身纵/横轮廓，优化前风窗与后背倾角（快背/鸭尾），延迟附面层分离、缩小尾部低压涡流区</td></tr>
              <tr><td>减小干扰阻力（14%）</td><td>减少外露凸起（凹式/隐藏门把手、内藏雨刷、流线后视镜、平齐侧窗、平整底盘护板）</td></tr>
              <tr><td>减小内循环阻力（12%）</td><td>在满足散热前提下优化进气格栅开度（主动进气格栅）与散热通道导流</td></tr>
              <tr><td>减小诱导阻力（7%）与迎风面积 $A$</td><td>加装前阻流板/后扰流板抑制上下压差边涡；在空间允许下压低车身高度、缩小迎风面积 $A$</td></tr>
            </tbody>
          </table>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>原课件 p.55 措辞小勘误</strong>：p.55 文字称“气动力系数：气动力与气流动能之比”，实际公式分母是 $\frac{1}{2}\rho v_r^2 A = qA$，量纲是<strong>力（N）</strong>而非能量（J）；力矩系数分母是 $qAL$（$L$ 为轴距）。</li>
            <li><strong>逆风 / 顺风算风阻与算功率的速度不同！</strong>：有风时，$F_w$ 必须代入<strong>相对风速</strong> $v_r = u_a \pm v_{\text{wind}}$；但克服风阻所需功率 $P_w = F_w \cdot v_{\text{ground}}$ 乘的是<strong>对地车速</strong>，不是相对风速！</li>
            <li><strong>91% / 9% 与 58% / 14% / 12% / 7% 是教学示例比例</strong>，不同车型（如厢式货车 vs 流线跑车）比例会变，作答时注明“典型轿车示例”更严谨。</li>
            <li><strong>再次提醒坐标系</strong>：气动系（p.55）原点在轮距与轴距中线交点地面投影，<strong>$x$ 指向车后</strong>！</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch1_p055.jpg", caption: "第一章 p.55 气动坐标系与系数定义" },
          { src: "assets/slides/ch1_p056.jpg", caption: "第一章 p.56 气动六分力汇总表" },
          { src: "assets/slides/ch1_p057.jpg", caption: "第一章 p.57 风阻两套公式与阻力组成" },
          { src: "assets/slides/ch1_p058.jpg", caption: "第一章 p.58 四类压力阻力示意图" },
          { src: "assets/slides/ch1_p060.jpg", caption: "第一章 p.60 减小气动阻力系数的措施" }
        ],
        quizIds: ["q1-1", "q1-9"]
      },
      {
        id: "t-1-aero-moment",
        title: "气动升力、俯仰、横摆与侧倾力矩（高速稳定性关联）",
        priority: "normal",
        pages: "第一章 p.61–63",
        pptDeck: "ch1",
        pptPage: 62,
        slidePages: [61, 62, 63],
        pageNotes: {
          "61": "升力与俯仰力矩：车身上下流速差产生升力（削减轮胎附着力！），升力不通过质心便产生俯仰力矩；前低后高楔形＋前阻流板＋后扰流板可降升力，后置发动机质心靠后俯仰力矩往往更大。",
          "62": "侧向力与横摆力矩（核心直觉）：风压中心在质心之前会形成正反馈、越吹越偏；应尽量使风压中心位于质心之后（如前置前驱或楔形车身），并压低车高。",
          "63": "侧倾力矩：由车身侧面轮廓与宽高比决定，降低车身、增加车宽、使风压中心高度接近侧倾轴线均可有效减小侧倾力矩。"
        },
        plainHtml: String.raw`
          <p>减阻绝不是空气动力学的全部——如果一辆车为了极致省油做成机翼一样的拱背造型，开到 $180\,\mathrm{km/h}$ 可能会“发飘”甚至失控！原因就在于这三页讲的<strong>升力和三个气动力矩</strong>：</p>
          <ul>
            <li><strong>升力 $F_{zw}$ 与俯仰力矩 $M_y$（p.61）</strong>：车顶凸、车底平，像飞机机翼一样上面流速快压强小、下面压强大，把车往上“托”。车被托轻了，轮胎垂向载荷 $F_z$ 减少 → 附着力暴跌 → 高速发飘！装<strong>前阻流板（前唇）</strong>减少钻进车底的气流、装<strong>后扰流板（尾翼）</strong>压住车尾，既降升力又稳高速附着。</li>
            <li><strong>侧向力与横摆力矩 $M_z$（p.62，像羽毛球一样想！）</strong>：为什么羽毛球不管怎么抛，总是沉甸甸的球头朝前、羽毛在后稳稳飞？因为它的<strong>风压中心在质心后面</strong>！一阵侧风吹过来，作用在后面的风力会把车身自动“吹顺风”修正回来（稳定）；反过来，如果风压中心跑到了质心前面，侧风一吹车头更偏、流入角更大、风力更猛，瞬间恶性循环失控！</li>
            <li><strong>侧倾力矩 $M_x$（p.63）</strong>：宽而矮的车身（跑车比例）比高而窄的厢式车抗横风侧倾强得多，同时尽量让风压中心高度靠近悬架侧倾轴线，缩短力臂。</li>
          </ul>
        `,
        methodHtml: String.raw`
          <table class="nice-table">
            <thead><tr><th>气动效应</th><th>物理成因</th><th>核心改善措施</th></tr></thead>
            <tbody>
              <tr><td>升力 & 俯仰力矩</td><td>车顶/车底流速差，且风压中心 $\neq$ 质心</td><td>楔形车身（前低后高）、前阻流板＋后扰流板、使风压中心靠近质心</td></tr>
              <tr><td>侧向力 & 横摆力矩</td><td>横风使来流有偏角，风压中心偏离质心</td><td><strong>使风压中心位于质心之后</strong>（如前置发动机布局）、压低车高、优化横截面</td></tr>
              <tr><td>侧倾力矩</td><td>横风力作用点高于侧倾轴线</td><td>降低车身、加宽轮距/车宽、使风压中心高度接近侧倾轴线</td></tr>
            </tbody>
          </table>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>风压中心前后位置别记反</strong>：抗横风稳定要求<strong>风压中心在质心之后</strong>（类似羽毛球/风向标），千万不要背成“在质心之前”！</li>
            <li><strong>减阻与减升力常需折中</strong>：大型尾翼可以大幅提供下压力（负升力）增强高速抓地力，但通常会顺带增加一部分诱导阻力。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch1_p061.jpg", caption: "第一章 p.61 气动升力与俯仰力矩" },
          { src: "assets/slides/ch1_p062.jpg", caption: "第一章 p.62 侧向力与横摆力矩（风压中心位置）" },
          { src: "assets/slides/ch1_p063.jpg", caption: "第一章 p.63 侧倾力矩控制措施" }
        ]
      }
    ]
  }
);
