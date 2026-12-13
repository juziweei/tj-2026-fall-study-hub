(function () {
  const R = String.raw;
  window.CHEM_DATA.sections.push(
    {
      id: "sec-4-1",
      chapter: "ch4",
      shortTitle: "4.1 氧化还原与配平",
      title: "4.1 氧化还原反应与离子-电子法配平",
      summary: "先把氧化数、半反应、电对写法和离子-电子法配平过一遍——这是后面写电池符号和代能斯特方程电子数 n 的前提。",
      pptLabel: "4 原课件（p.1–17）",
      replayLabel: "11-18 课尾 01:56–02:19（完整原始字幕补全）",
      topics: [
        {
          id: "t-41-oxnum",
          title: "氧化数特例速查、半反应通式与电对写法",
          priority: "core",
          pages: "4 p.6–13",
          plainHtml: R`<p><strong>氧化数</strong>不用死背绕口定义，一句话：把共价键里的电子全都“霸道地算给电负性更强的那个原子”，算完各原子身上剩几点电荷，就是氧化数（所以它可以是分数！）。</p>
          <p><strong>记住高中老口诀：升失氧（还原剂），降得还（氧化剂）</strong>。写电对（如 $\mathrm{Fe^{3+}/Fe^{2+}}$）永远<strong>高价（氧化态）写左边、低价（还原态）写右边</strong>，而且必须按它在溶液里<strong>真实存在的样子</strong>写（例如 $\mathrm{MnO_4^-/Mn^{2+}}$、$\mathrm{AgCl/Ag}$，别瞎编裸离子！）。</p>`,
          teacher: [
            {
              time: "2026-11-18 02:01:14 & 02:08:25",
              tag: "🔵 评分口径放心丸",
              text: R`写氧化半反应时写成 $\mathrm{Zn - 2e^- \to Zn^{2+}}$ 或 $\mathrm{Zn \to Zn^{2+} + 2e^-}$ 考试<strong>不会扣分</strong>；但书上标准半反应通式统一写成还原方向：$\text{氧化态} + ne^- \rightleftharpoons \text{还原态}$。`
            }
          ],
          methodHtml: R`<p><strong>教材必备氧化数特例速查（别在算转移电子数 $n$ 上翻车！）：</strong></p>
          <table class="nice-table">
            <thead><tr><th>元素 / 物质</th><th>常规值</th><th>必背特例</th></tr></thead>
            <tbody>
              <tr><td><strong>F / 碱金属 / 碱土金属</strong></td><td>$-1$ / $+1$ / $+2$</td><td>恒定不变（F 无正价）</td></tr>
              <tr><td><strong>H</strong></td><td>$+1$</td><td>金属氢化物（$\mathrm{NaH、CaH_2}$）中为 <strong>$-1$</strong></td></tr>
              <tr><td><strong>O</strong></td><td>$-2$</td><td>过氧化物（$\mathrm{H_2O_2、Na_2O_2}$）<strong>$-1$</strong>；超氧化物（$\mathrm{KO_2}$）<strong>$-\frac{1}{2}$</strong>；$\mathrm{OF_2}$ 中为 <strong>$+2$</strong></td></tr>
              <tr><td><strong>混合价/平均氧化数</strong></td><td>可为分数</td><td>$\mathrm{Fe_3O_4}$ 中 Fe 为 $+\frac{8}{3}$；$\mathrm{S_2O_3^{2-}}$ 中 S 为 $+2$；$\mathrm{S_4O_6^{2-}}$ 中 S 为 $+2.5$；$\mathrm{FeS_2}$ 中 Fe $+2$、S $-1$</td></tr>
            </tbody>
          </table>
          <p><strong>极重要伏笔（p.13）</strong>：半反应里的“氧化态”包含<strong>参与反应的酸碱介质</strong>！比如 $\mathrm{MnO_4^- + 8H^+ + 5e^- \rightleftharpoons Mn^{2+} + 4H_2O}$ 中，氧化态是 $\mathrm{MnO_4^-}$ 和 $\mathbf{8H^+}$（$\mathrm{H_2O}$ 是溶剂不算）——后面写电池符号和能斯特方程全靠它！</p>`,
          trapsHtml: R`<ul>
            <li><strong>课件小笔误</strong>：4 p.7 $\mathrm{CH_4 + O_2 \to CO_2 + 2H_2O}$ 漏了 $\mathrm{O_2}$ 前的系数 2；4 p.24 镁条燃烧漏了 Mg 和 MgO 前的系数 2。</li>
          </ul>`,
          figures: [
            { src: "../配图/逐页复习/4_第006页.png", caption: "4 p.6 化合价与氧化数 IUPAC 定义" },
            { src: "../配图/逐页复习/4_第008页.png", caption: "4 p.8 氧化还原电子转移本质" }
          ]
        },
        {
          id: "t-41-balance",
          title: "离子-电子法配平（伏老师“调用 NPC 法”）",
          priority: "high",
          pages: "4 p.14–17",
          plainHtml: R`<p>大学配平别再瞎凑系数了，直接拆成氧化、还原两个半反应各自配平，最后按电子最小公倍数相加，百发百中！</p>
          <p>缺氧少氢怎么办？伏老师打了个特别形象的比方：溶液里的 <strong>$\mathrm{H^+、OH^-、H_2O}$ 都是随时能拉来干活的“NPC”</strong>，按介质查下面的 3 行补氧表就行！</p>`,
          teacher: [
            {
              time: "2026-11-18 02:12:41",
              tag: "🟠 课堂神比喻",
              text: R`“$\mathrm{H^+、OH^-、H_2O}$ 这些都属于 NPC，可以随时调用！酸性多一个氧加 $2\mathrm{H^+}$ 生成 $\mathrm{H_2O}$；像 $\mathrm{K^+}$ 是更没存在感的旁观 NPC，要分子式时再补回去。”`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>溶液介质</th><th>左边<strong>多 1 个 O</strong></th><th>左边<strong>少 1 个 O</strong></th></tr></thead>
            <tbody>
              <tr><td><strong>酸性</strong>（用 $\mathrm{H^+、H_2O}$）</td><td>左 $+ 2\mathrm{H^+} \to$ 右 $+ \mathrm{H_2O}$</td><td>左 $+ \mathrm{H_2O} \to$ 右 $+ 2\mathrm{H^+}$</td></tr>
              <tr><td><strong>碱性</strong>（用 $\mathrm{OH^-、H_2O}$）</td><td>左 $+ \mathrm{H_2O} \to$ 右 $+ 2\mathrm{OH^-}$</td><td>左 $+ 2\mathrm{OH^-} \to$ 右 $+ \mathrm{H_2O}$</td></tr>
              <tr><td><strong>中性</strong>（用 $\mathrm{H_2O}$）</td><td>左 $+ \mathrm{H_2O} \to$ 右 $+ 2\mathrm{OH^-}$</td><td>左 $+ \mathrm{H_2O} \to$ 右 $+ 2\mathrm{H^+}$</td></tr>
            </tbody>
          </table>
          <p><strong>经典难溶物配平示范（4 p.17）：</strong>$\mathrm{CuS(s) + HNO_3 \to CuSO_4 + NO(g)}$（酸性）<br>
          ① <strong>$\mathrm{CuS(s)}$ 是难溶固体，绝不能拆成 $\mathrm{S^{2-}}$！</strong>变价是 $\mathrm{S}(-2\to+6)$ 失 $8e^-$、$\mathrm{N}(+5\to+2)$ 得 $3e^-$；<br>
          ② 氧化：$\mathrm{CuS(s) + 4H_2O \to Cu^{2+} + SO_4^{2-} + 8H^+ + 8e^-}$；还原：$\mathrm{NO_3^- + 4H^+ + 3e^- \to NO(g) + 2H_2O}$；<br>
          ③ 电子最小公倍数 24（氧化$\times 3$ + 还原$\times 8$），消去两边多余 $\mathrm{H^+}$ 和 $\mathrm{H_2O}$ 得：$\mathrm{3CuS(s) + 8HNO_3 = 3CuSO_4 + 8NO(g) + 4H_2O}$。</p>`,
          trapsHtml: R`<ul>
            <li><strong>配平完一定验电荷！</strong>半反应写完马上数一下“左边总电荷 = 右边总电荷”，1 秒钟抓出电子数 $n$ 写错！</li>
            <li><strong>难溶固体（$\mathrm{CuS, AgCl, MnO_2}$）、气体、弱酸（$\mathrm{HNO_2}$）一律保留整体，不要强行拆离子！</strong></li>
          </ul>`
        }
      ]
    },
    {
      id: "sec-4-2",
      chapter: "ch4",
      shortTitle: "4.2 原电池与电池符号",
      title: "4.2 原电池、盐桥与电池符号（🔴 期末 100% 必考！）",
      summary: "伏露露老师亲口打包票“100% 会在期末考试出现”的核心模块！尤其小心大题最后一问“非标两极反转后再写电池符号”以及漏写 H+ 的连环崩盘坑。",
      pptLabel: "4 原课件（p.18–33）",
      replayLabel: "12-02 00:02–00:52",
      topics: [
        {
          id: "t-42-cell",
          title: "原电池原理、盐桥三大作用与四类电极（含甘汞电极）",
          priority: "high",
          pages: "4 p.19–28",
          plainHtml: R`<p>把锌片直接插进硫酸铜里，化学能全变成废热把烧杯烤热了（现象 3 个：蓝褪、红铜析出、<strong>温度升高</strong>）。原电池干的聪明事就是把两半反应<strong>分到两个杯子里</strong>，逼迫电子必须走外面的铜线顺便点亮灯泡！</p>
          <p><strong>为什么必须插一根“盐桥”（果冻管）？</strong>没有盐桥的话，左边不断冒出 $\mathrm{Zn^{2+}}$ 挤满正电荷、右边 $\mathrm{Cu^{2+}}$ 耗光剩下 $\mathrm{SO_4^{2-}}$ 挤满负电荷，灯泡亮一秒就憋死了！盐桥里灌的是高浓度、爱跑路又不乱惹事的果冻盐（$\mathrm{KCl/KNO_3}$ 琼脂凝胶），阴离子往负极跑、阳离子往正极跑，瞬间维持两边电中性、打通内电路！</p>`,
          teacher: [
            {
              time: "2026-12-02 00:13:05",
              tag: "🟠 盐桥选择与三大作用必背",
              text: R`电解质三条件：① 不与两侧溶液反应（遇 $\mathrm{Ag^+}$ 别用 $\mathrm{KCl}$ 改用 $\mathrm{KNO_3}$）；② 高溶解度；③ 阴阳离子迁移速率相近。三大作用：① 大大降低液接电势；② 保持两侧溶液电中性；③ 沟通内电路。`
            }
          ],
          methodHtml: R`<p><strong>四类电极一眼辨认（决定要不要加惰性电极 Pt / 石墨！）：</strong></p>
          <table class="nice-table">
            <thead><tr><th>电极类型</th><th>有没有自带导电固体金属？</th><th>标准单电极符号</th></tr></thead>
            <tbody>
              <tr><td><strong>1. 金属-金属离子</strong></td><td>✅ 有（Zn、Cu 等）→ <strong>不用 Pt</strong></td><td>$\mathrm{Zn \mid Zn^{2+}(c)}$</td></tr>
              <tr><td><strong>2. 气体-离子</strong></td><td>❌ 无 → <strong>必加 Pt（常镀铂黑吸气加速）</strong></td><td>$\mathrm{Pt \mid H_2(p) \mid H^+(c)}$</td></tr>
              <tr><td><strong>3. 金属-难溶盐/氧化物</strong></td><td>✅ 银电极不用 Pt；⚠️ <strong>甘汞中 Hg 是液态常引 Pt</strong></td><td>$\mathrm{Ag \mid AgCl(s) \mid Cl^-(c)}$<br>$\mathrm{Pt \mid Hg(l) \mid Hg_2Cl_2(s) \mid Cl^-(aq,c)}$</td></tr>
              <tr><td><strong>4. 溶液氧化还原</strong></td><td>❌ 全在溶液里 → <strong>必加 Pt/石墨，逗号隔开</strong></td><td>$\mathrm{Pt \mid Fe^{3+}(c_1),\,Fe^{2+}(c_2)}$</td></tr>
            </tbody>
          </table>`,
          trapsHtml: R`<ul>
            <li><strong>本节选择第 6 题秒杀技巧</strong>：问“哪个反应设计原电池<strong>不需要惰性电极</strong>？”→ 只要左右两个半电池都自带固态金属电极（例如 $\mathrm{Cu^{2+}|Cu}$ 配 $\mathrm{Ag|AgCl(s)|Cl^-}$）就不需要！只要任何一侧全是溶液离子、含气体或液态汞，就必须配惰性电极！</li>
          </ul>`,
          quizIds: ["q-ch4-16"]
        },
        {
          id: "t-42-symbol",
          title: "原电池符号 6+1 书写铁律 & 期末“两极反转”大坑",
          priority: "must",
          pages: "4 p.29–33",
          plainHtml: R`<p><strong>电池符号根本不用死记硬背——它就是把真实原电池装置从左到右“拍扁成一行字”！</strong></p>
          <p>想象两个杯子中间架盐桥：最外两头插着金属电极板，杯子里面是液体溶液挨着盐桥，气体吹在电极板表面紧紧贴着电极板！把这句话翻译成符号，就是全部 6 条规则！</p>`,
          teacher: [
            {
              time: "2026-12-02 00:25:41",
              tag: "🔴 打包票 100% 期末必考！",
              text: R`伏老师原话：“这个<strong>可以打包票 100% 会在期末考试当中体现出来</strong>！如果出现在大题第一问就笑吧很简单；<strong>如果出现在最后一问（第三问）就要小心小心再小心</strong>——非标状态下浓度压力一变，电极电势发生<strong>两极反转</strong>，原来的正极变负极、负极变正极！前面第二问算不对，第三问也全完了！”`
            },
            {
              time: "2026-12-02 00:51:11",
              tag: "🔴 漏写 H+ 连环崩盘警告！",
              text: R`原话：“直接参与半反应的介质离子（如 $\mathrm{H^+}$）<strong>千万不能少！</strong>在这里少了电极符号扣分，后面算非标电势时忘了 $[\mathrm{H^+}]$，算出来的电势全错，最终正负极可能都是错的！”`
            },
            {
              time: "2026-12-02 00:38:52 & 00:40:50",
              tag: "🟠 扣分细节与宽容点",
              text: R`“2 分的题但凡哪漏个竖线，1 分、1 分就扣没了！同相离子一般高价在前低价在后（写反目前不苛扣），但<strong>相界面竖线 <code>|</code> 绝对不能漏！</strong>”`
            }
          ],
          methodHtml: R`<p><strong>背熟“6+1 书写铁律”（写完逐条勾选，1 分不丢）：</strong></p>
          <ol>
            <li><strong>左负右正</strong>：左边写负极 <code>(-)</code>（氧化、电势低），右边写正极 <code>(+)</code>（还原、电势高）。</li>
            <li><strong>中间盐桥</strong>：用双竖线 <code>||</code> 隔开两半电池。</li>
            <li><strong>相界面画 <code>|</code>，同相用 <code>,</code></strong>：<strong>注意！不同固体算不同相</strong>（如 <code>Cu | CuCl(s) | Cl-</code>，Cu 和 CuCl 之间必须画 <code>|</code>！）。</li>
            <li><strong>溶液靠盐桥，电极板放两头</strong>（无导电金属就补 <code>Pt</code> 或石墨）。</li>
            <li><strong>气体 / 纯固 / 纯液紧靠惰性电极</strong>（如 <code>... || Cl-(c) | Cl2(p) | Pt (+)</code>）。</li>
            <li><strong>括号标浓度/分压</strong>：溶质标浓度（$\mathrm{mol\cdot L^{-1}}$），气体标分压（$\mathrm{kPa}$）。</li>
            <li><strong>🔥 +1 致命补刀：参与半反应的介质离子（$\mathrm{H^+、OH^-}$）必须写进半电池里！</strong></li>
          </ol>
          <p><strong>终极示范（4 p.32–33 $\mathrm{KMnO_4}$ + 浓 $\mathrm{HCl}$）：</strong>
          $$\mathrm{(-)\ Pt \mid Cl_2(p) \mid Cl^-(c) \parallel MnO_4^-(c_1),\,Mn^{2+}(c_2),\,H^+(c_3) \mid Pt\ (+)}$$</p>`,
          trapsHtml: R`<ul>
            <li><strong>⚠️ PPT 4 p.30 严重印刷错误必须纠偏</strong>：原题给 $\mathrm{Fe^{2+}(1.0)}$ 和 $\mathrm{Fe^{3+}(0.1)}$，但 PPT 答案把俩浓度<strong>写反了</strong>！正确写法应为 <code>(-) Pt | Fe3+(0.1 mol·L-1), Fe2+(1.0 mol·L-1) || Cl-(2.0 mol·L-1) | Cl2(100 kPa) | Pt (+)</code>（且右下标注应为“电极和<strong>气体</strong>相界面”）。</li>
            <li><strong>对位原题秒杀</strong>：本节判断第 3 题把高锰酸根正极写成 <code>MnO4-, Mn2+ | Pt (+)</code> → <strong>判错！</strong>就是因为漏写了 $\mathrm{H^+}$！</li>
          </ul>`,
          quizIds: ["q-ch4-03"]
        }
      ]
    },
    {
      id: "sec-4-3",
      chapter: "ch4",
      shortTitle: "4.3 电极电势与能斯特",
      title: "4.3 电极电势、能斯特方程与热力学黄金三角（🔴 计算核心！）",
      summary: "第四章计算题绝对霸主！吃透单电极 vs 整电池能斯特方程、ΔG°–E°–K° 黄金三角、非标两极反转与 5 步大题套路，期末电化学大题直接拿满分。",
      pptLabel: "4 原课件（p.34–76）+ 4.4 新课件（p.1–5）",
      replayLabel: "12-02 00:52–02:24 & 12-09 00:12–00:30",
      topics: [
        {
          id: "t-43-she",
          title: "标准氢电极(SHE)、甘汞电极与标态表五大铁律",
          priority: "high",
          pages: "4 p.35–44",
          plainHtml: R`<p>单个电极的绝对电势测不出来，就像山峰绝对高度没法量——化学家把<strong>标准氢电极（SHE：$298.15\,\mathrm{K}, p(\mathrm{H_2})=100\,\mathrm{kPa}, [\mathrm{H^+}]=1\,\mathrm{mol/L}$）规定为“海平面 $0.000\,\mathrm{V}$”</strong>，别的电极和它组原电池，比它高就是正电势，比它低就是负电势！</p>
          <p><strong>记住氧化还原共轭反比律</strong>（伏老师金句“桃李满天下，家里皆苦瓜”）：$E^\ominus$ 越正，氧化态越凶（如 $\mathrm{F_2}$ $+2.87\,\mathrm{V}$ 最强氧化剂），它对应的还原态就越菜（$\mathrm{F^-}$ 极难被氧化）；反之 $E^\ominus$ 越负，还原态越猛（$\mathrm{Li/K}$ 最活泼金属）。</p>`,
          teacher: [
            {
              time: "2026-12-02 01:04:18",
              tag: "🟠 甘汞电极写法挑错",
              text: R`SHE 制备麻烦又危险，实验常用二级参比电极：<strong>饱和甘汞电极（SCE，$0.2415\,\mathrm{V}$）</strong>与 $\mathrm{AgCl/Ag}$（$+0.222\sim 0.225\,\mathrm{V}$）。老师指正 PPT p.40 漏了物态，规范应写 <code>Pt | Hg(l) | Hg2Cl2(s) | Cl-(aq, c)</code>。`
            },
            {
              time: "2026-12-02 01:10:34–01:12:12",
              tag: "🔴 必考判断题铁律",
              text: R`电极电势是<strong>强度性质</strong>，方程式整体乘 2 或倒着写，<strong>$E^\ominus$ 绝对不翻倍、不变号！</strong>但改酸碱介质或生成沉淀会让电势剧变（如 $\mathrm{Fe^{3+}/Fe^{2+}}\ +0.771\,\mathrm{V}$ 在碱性沉淀为 $\mathrm{Fe(OH)_3/Fe(OH)_2}$ 后暴跌至 $-0.56\,\mathrm{V}$！）。`
            }
          ],
          methodHtml: R`<ul>
            <li><strong>为什么甘汞电极里 $\mathrm{KCl}$ 越浓，电势反而越低？</strong>（$0.1\,\mathrm{M}\to 0.3337\,\mathrm{V}$，$1.0\,\mathrm{M}\to 0.2801\,\mathrm{V}$，饱和 $\to 0.2415\,\mathrm{V}$）——看半反应 $\mathrm{Hg_2Cl_2 + 2e^- \rightleftharpoons 2Hg + 2Cl^-}$，$\mathrm{Cl^-}$ 在还原态（分母），浓度越大电势越低！</li>
            <li><strong>对角线规则</strong>：电势高的氧化态（强氧化剂）+ 电势低的还原态（强还原剂）$\to$ 弱还原态 + 弱氧化态。</li>
            <li><strong>适用边界</strong>：标准电极电势表仅限 <strong>$298.15\,\mathrm{K}$ 水溶液</strong>（高温、固相、非水溶液不适用）。</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>⚠️ 4 p.44 三处配平全错！</strong>正确应为：① $\mathrm{MnO_4^- + \mathbf{4}H^+ + 3e^- = MnO_2 + 2H_2O}$（不是 6H+）；② $\mathrm{Fe^{3+}+e^-=Fe^{2+}}$（去掉多余系数 3）；③ $\mathrm{Fe(OH)_3+e^-=Fe(OH)_2+OH^-}$（去掉多余系数 2）。</li>
            <li><strong>纯水中氢电极电势不是 0 V！</strong>（本节判断第 4 题）纯水 $[\mathrm{H^+}]=10^{-7}$，实际 $E(\mathrm{H^+/H_2}) = -0.414\,\mathrm{V}$！</li>
          </ul>`,
          figures: [
            { src: "../配图/逐页复习/4_第035页.png", caption: "4 p.35 双电层理论与电极电势" },
            { src: "../配图/逐页复习/4_第040页.png", caption: "4 p.40 甘汞电极结构与三种 KCl 浓度电势" }
          ],
          quizIds: ["q-ch4-04", "q-ch4-05"]
        },
        {
          id: "t-43-nernst",
          title: "单电极 vs 整电池能斯特方程（加号减号铁律！）",
          priority: "must",
          pages: "4 p.45–61",
          plainHtml: R`<p>只要浓度不是 $1\,\mathrm{mol/L}$、气压不是 $100\,\mathrm{kPa}$，就必须用<strong>能斯特方程</strong>算真实电势！</p>
          <p><strong>怎么一眼记住两套方程永远不混？</strong></p>
          <ul>
            <li><strong>单电极（只算一只手）</strong>：记住“<strong>氧化态越浓，越想抢电子，电势越高</strong>” → 所以中间是<strong>加号 <code>+</code></strong>，<strong>氧化态放分子，还原态放分母</strong>！</li>
            <li><strong>整电池（两只手合体）</strong>：从 $\Delta G = \Delta G^\ominus + RT\ln J$ 两边同除以 $-nF$ 得来的，负号把加号翻成了<strong>减号 <code>-</code></strong>，里面是标准的<strong>反应商 $J = \text{生成物}/\text{反应物}$</strong>！</li>
          </ul>
          <p><strong>偷懒保命法：</strong>算整电池电动势，<strong>强烈推荐分别用单电极公式把 $E_1, E_2$ 算出来再相减 $E_{\text{电池}} = E_{\text{大}} - E_{\text{小}}$</strong>——既不容易背错符号，还能顺便一眼看出有没有发生<strong>两极反转</strong>！</p>`,
          teacher: [
            {
              time: "2026-12-02 01:15:13 & 01:51:24",
              tag: "🔴 核心必背常数 & 加减号警告",
              text: R`必须背死 <strong>$F = 96485\,\mathrm{C\cdot mol^{-1}}$</strong> 和 298.15 K 常数 <strong>$0.059$</strong>！单电极是加号配 $\mathrm{[Ox]/[Red]}$（$n$ 为半反应电子数），整电池是减号配 $J$（$n$ 为总反应电子数），千万别混！`
            },
            {
              time: "2026-12-02 01:27:01",
              tag: "🔴 期中挂科复盘警告！",
              text: R`伏老师专门复盘期中最后一题：“一大堆人分压表达式都写不出来，给同情分都给不了；还有人算不对计算器！<strong>气体必须写相对分压 $p/p^\ominus$</strong>，不要高估自己的计算能力！”`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>维度</th><th>单电极能斯特方程（298.15 K）</th><th>整电池能斯特方程（298.15 K）</th></tr></thead>
            <tbody>
              <tr><td><strong>公式</strong></td><td>$E = E^\ominus \mathbf{+} \dfrac{0.059}{n}\lg\dfrac{[\text{氧化态}]^x}{[\text{还原态}]^y}$</td><td>$E_{\text{电池}} = E^\ominus_{\text{电池}} \mathbf{-} \dfrac{0.059}{n}\lg J$</td></tr>
              <tr><td><strong>$n$ 是什么</strong></td><td>该<strong>半反应</strong>转移电子数</td><td><strong>总电池反应</strong>转移电子数</td></tr>
              <tr><td><strong>对数里面</strong></td><td>含<strong>所有参与半反应的物种</strong>（如 $[\mathrm{H^+}]^8$）</td><td>生成物 / 反应物（同第三章反应商 $J$）</td></tr>
            </tbody>
          </table>
          <p><strong>四个必须闭眼写对的经典表达式（4 p.48–49）：</strong></p>
          <ul>
            <li>$\mathrm{MnO_4^- + 8H^+ + 5e^- \rightleftharpoons Mn^{2+} + 4H_2O}$：$E = E^\ominus + \dfrac{0.059}{5}\lg\dfrac{[\mathrm{MnO_4^-}][\mathrm{H^+}]^8}{[\mathrm{Mn^{2+}}]}$（pH 每升 1，电势狂降 $0.0944\,\mathrm{V}$！）</li>
            <li>$\mathrm{O_2 + 2H_2O + 4e^- \rightleftharpoons 4OH^-}$：$E = E^\ominus + \dfrac{0.059}{4}\lg\dfrac{p_{\mathrm{O_2}}/p^\ominus}{[\mathrm{OH^-}]^4}$</li>
            <li>$\mathrm{Br_2(l) + 2e^- \rightleftharpoons 2Br^-}$：$E = E^\ominus + \dfrac{0.059}{2}\lg\dfrac{\mathbf{1}}{[\mathrm{Br^-}]^2}$（纯液溴不列入，分子写 <strong>1</strong> 占位！）</li>
            <li>$\mathrm{O_2(g) + 4H^+ + 4e^- \rightleftharpoons 2H_2O(l)}$：$E = E^\ominus + \dfrac{0.059}{4}\lg\left[(p_{\mathrm{O_2}}/p^\ominus)[\mathrm{H^+}]^4\right]$</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>纯固/纯液别乱代，该写 1 占位别漏写！</strong>如果把 $\lg\frac{1}{[\mathrm{Br^-}]^2}$ 写成 $\lg[\mathrm{Br^-}]^2$，正负号直接反掉！</li>
            <li><strong>气体气压单位必须统一为 $100\,\mathrm{kPa}$ 再除</strong>；4 p.47 课件文本里把 $\mathrm{MnO_4^-}$ 错印成了 <code>MnO4^2-</code>，注意修正。</li>
          </ul>`,
          figures: [
            { src: "../配图/逐页复习/4_第047页.png", caption: "4 p.47 单电极能斯特方程写法四大铁律" },
            { src: "../配图/逐页复习/4_第058页.png", caption: "4 p.58 整电池反应商 J 与单电极式对比" }
          ]
        },
        {
          id: "t-43-triangle",
          title: "热力学—电化学黄金三角（ΔG°、E°、K° 互算）",
          priority: "must",
          pages: "4 p.52–64 + 4.4 p.4–5",
          plainHtml: R`<p>第三章的 $\Delta_r G_m^\ominus$、$K^\ominus$ 和第四章的 $E_{\text{电池}}^\ominus$ 其实是一家人，围成一个<strong>黄金三角</strong>，考场大题最爱让你绕圈换算：</p>
          $$\Delta_r G_m^\ominus = -nFE_{\text{电池}}^\ominus = -RT\ln K^\ominus \quad\Longleftrightarrow\quad \lg K^\ominus = \frac{nE_{\text{电池}}^\ominus}{0.059\,\mathrm{V}}\ \text{（仅 298.15 K！）}$$
          <p><strong>一句话判自发</strong>：电化学里 <strong>$E_{\text{电池}} > 0 \iff \Delta_r G_m < 0$（正向自发）</strong>；电池用到没电 $E_{\text{电池}} = 0$ 就是达到化学平衡！</p>`,
          teacher: [
            {
              time: "2026-12-02 01:43:13",
              tag: "🔴 期末大题连环套路剧透！",
              text: R`伏老师直接点破大题出题法：“绝不会老老实实只让你代标态！一般是先改非标条件 $\to$ 算两极非标 $E$ $\to$ 算新 $E_{\text{电池}}$ $\to$ 算 $\Delta_r G_m$ $\to$（再结合标态求）$K^\ominus$！<strong>这里的 $n$ 是总反应转移电子数！</strong>”`
            },
            {
              time: "2026-12-02 02:01:27",
              tag: "🔴 两大红牌警告！",
              text: R`① <strong>绝对不能拿非标 $E_{\text{电池}}$ 去算 $K^\ominus$！</strong>$K^\ominus$ 只认标准电动势 $E^\ominus_{\text{电池}}$！② <strong>$\Delta G^\ominus = -RT\mathbf{\ln}K^\ominus$ 是自然对数 $\ln$，而 $\mathbf{\lg}K^\ominus = nE^\ominus/0.059$ 是常用对数 $\lg$</strong>，差 2.303 倍！`
            },
            {
              time: "2026-12-09 00:29:34–00:30:11",
              tag: "🟠 锌汞电池单位与误差说明",
              text: R`伏老师强调：用 $\Delta_r G_m^\ominus / (-nF)$ 算 $E^\ominus$ 时，<strong>必须把 $\mathrm{kJ}$ 乘 $10^3$ 化成 $\mathrm{J}$</strong>（$1\,\mathrm{J}=1\,\mathrm{C\cdot V}$）再约分；求 $K^\ominus$ 走 $-RT\ln K^\ominus$ 或 $nE^\ominus/0.059$ 都可以，因取舍引起的微小差别均认可！`
            }
          ],
          methodHtml: R`<p><strong>新课件 p.5 锌汞电池综合例题（$\Delta_f G_m^\ominus \to E^\ominus \to K^\ominus$）：</strong><br>
          $\mathrm{Zn(s)+HgO(s)=ZnO(s)+Hg(l)}$，$\Delta_f G_m^\ominus$：$\mathrm{ZnO}=-318.32,\ \mathrm{HgO}=-58.56\,\mathrm{kJ/mol}$（单质为 0）：<br>
          ① $\Delta_r G_m^\ominus = -318.32 - (-58.56) = -259.76\,\mathrm{kJ\cdot mol^{-1}}$；$n = 2$；<br>
          ② <strong>乘 $10^3$ 换 $\mathrm{J}$</strong>（$1\,\mathrm{J}=1\,\mathrm{C\cdot V}$）：$E^\ominus = \dfrac{-259.76\times 10^3}{-2\times 96485} = 1.346 \approx \mathbf{1.35\,\mathrm{V}}$；<br>
          ③ $\lg K^\ominus = \dfrac{2\times 1.35}{0.059} = 45.76 \implies K^\ominus = 10^{45.76} = \mathbf{5.75\times 10^{45}}$（若直接走 $-RT\ln K^\ominus$ 得 $3.24\times 10^{45}$，课件已明示取舍误差可忽略）。</p>`,
          trapsHtml: R`<ul>
            <li><strong>单位翻车率 No.1</strong>：$\Delta_r G_m = -nFE$ 算出来的直接单位是 <strong>$\mathrm{J\cdot mol^{-1}}$</strong>，题目要 $\mathrm{kJ\cdot mol^{-1}}$ 必须除以 1000！（反之已知 $\Delta G(\mathrm{kJ})$ 求 $E$ 必须先乘 1000！）</li>
            <li><strong>只算了 $\lg K^\ominus = 45.76$ 就交卷？</strong>别忘了最后写成 $K^\ominus = 10^{45.76} = 5.75\times 10^{45}$！</li>
          </ul>`,
          figures: [
            { src: "../配图/逐页复习/4_第055页.png", caption: "4 p.55 标准电动势与自发性三判据" },
            { src: "assets/slides/4.4_p05.png", caption: "4.4 p.5 锌汞电池黄金三角完整计算" }
          ],
          quizIds: ["q-ch4-01"]
        },
        {
          id: "t-43-apply",
          title: "电极电势三大应用：选氧化剂、非标反转与 5 步大题模板",
          priority: "must",
          pages: "4 p.65–76 + 4.4 p.1–3",
          plainHtml: R`<p>电极电势落地到考题，就 3 种核心考法：</p>
          <ol>
            <li><strong>选“恰到好处”的氧化剂（夹逼区间题）</strong>：比如溶液里有 $\mathrm{I^-(0.54)、Br^-(1.07)、Cl^-(1.36)}$，只想氧化 $\mathrm{I^-}$ 不动另外俩 → 挑一个 $E^\ominus$ <strong>刚好夹在 $0.54$ 和 $1.07$ 之间</strong>的氧化剂（$\mathrm{Fe^{3+}}=0.77\,\mathrm{V}$ 完美命中！）。</li>
            <li><strong>判断谁能共存</strong>：能共存 = 不会自发打架 = 氧化剂电对 $E^\ominus$ <strong>小于</strong> 还原剂电对 $E^\ominus$。</li>
            <li><strong>非标态判断方向 & 两极反转（大题常客！）</strong>：只要两电对标态电势挨得近（如 $\mathrm{Pb^{2+}/Pb}=-0.1262$ vs $\mathrm{Sn^{2+}/Sn}=-0.1375$ 只差 $0.0113\,\mathrm{V}$），或者把浓盐酸 $[\mathrm{H^+}]^4$ 拉满（$\mathrm{MnO_2+12\,\mathrm{M\ HCl}}$），<strong>改浓度直接让正负极原地反转！</strong></li>
          </ol>`,
          teacher: [
            {
              time: "2026-12-02 02:11:46",
              tag: "🔴 伏老师亲授大题 5 步模板",
              text: R`“不给电池符号只给反应式问方向时，按 5 步走：①写两半反应 → ②用能斯特算非标电势 → ③高正低负定正负极 → ④配平总反应 → ⑤算 $E_{\text{电池}}=E_+-E_-$！”`
            },
            {
              time: "2026-12-09 00:15:19 & 00:26:10–00:27:03",
              tag: "🔴 期末压轴最后一题直接剧透！",
              text: R`伏老师原话：“铅锡和浓盐酸这两题只是简单版！<strong>期末考试最后一道题，很可能把第四章电化学、第六章沉淀溶解平衡/配位平衡（比如往铜半电池里加氨水配位或加沉淀剂算游离浓度）、以及第三章平衡常数合起来考！</strong>难度肯定不低，步骤一定要极其清晰！”`
            },
            {
              time: "2026-12-09 00:45:56–00:46:42",
              tag: "🔴 90+ 冲优分水岭警告！",
              text: R`伏老师原话：“<strong>最后一题基本上都在 12 分左右，大部分同学只能拿到 4–5 分</strong>——拿 80 分相对容易，<strong>想拿优秀（90+）两个电极电势千万不能算错！</strong>全年级一千多人里，能把这道压轴题拿满分的可能不到一百人！”`
            }
          ],
          methodHtml: R`<p><strong>两大必考非标反转示范（4.4 新课件 p.1–3）：</strong></p>
          <ul>
            <li><strong>铅锡反转（4.4 p.1）</strong>：$c(\mathrm{Pb^{2+}})=0.1, c(\mathrm{Sn^{2+}})=1.0$。标态本是 $\mathrm{Pb^{2+}}(-0.1262) > \mathrm{Sn^{2+}}(-0.1375)$ 正向自发；降 $c(\mathrm{Pb^{2+}})$ 后算出 $E(\mathrm{Pb^{2+}/Pb}) = -0.1262 + \frac{0.059}{2}\lg 0.1 = \mathbf{-0.1557\,\mathrm{V}} < -0.1375\,\mathrm{V}$ → <strong>正负极反转，逆反应自发！</strong></li>
            <li><strong>浓盐酸 + $\mathrm{MnO_2}$ 制 $\mathrm{Cl_2}$（4.4 p.2–3）</strong>：标态 $E^\ominus(\mathrm{Cl_2/Cl^-})=1.36 > E^\ominus(\mathrm{MnO_2/Mn^{2+}})=1.22$，稀盐酸制不了氯气。换 $12\,\mathrm{mol/L}$ 浓盐酸<strong>双重发力</strong>：$[\mathrm{Cl^-}]^2$ 把 $E(\mathrm{Cl_2/Cl^-})$ 压低到 $1.30\,\mathrm{V}$，$[\mathrm{H^+}]^4$ 把 $E(\mathrm{MnO_2/Mn^{2+}})$ 猛抬到 $1.38\,\mathrm{V}$（课件默认 $[\mathrm{Mn^{2+}}]=0.1$，即便 $1.0$ 也是 $1.35>1.30$）→ <strong>反转，顺利制出 $\mathrm{Cl_2}$！</strong></li>
            <li><strong>浓差电池（4 p.66）</strong>：同种电极不同浓度，<strong>浓溶液侧电势高作正极，稀溶液侧作负极</strong>。</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>⚠️ 4 p.71 严重笔误纠偏</strong>：课件把双氧水 $1.77\,\mathrm{V}$ 错标成 <code>E°(O2/H2O2)</code>！正确应为 <strong>$E^\ominus(\mathrm{H_2O_2/H_2O})=+1.77\,\mathrm{V}$</strong>（作氧化剂）；$E^\ominus(\mathrm{O_2/H_2O_2})=+0.695\,\mathrm{V}$。</li>
            <li><strong>⚠️ 12-02 录音结尾口误纠偏（4 p.76）</strong>：$\mathrm{2Fe^{3+}+Cu=2Fe^{2+}+Cu^{2+}}$ 标态 $E^\ominus=0.771-0.337=+0.434\,\mathrm{V}>0$ 是<strong>正向自发</strong>（与 PPT p.76 一致；12-02 02:23:12 临下课老师口误说成了逆向，切勿被录音带偏！）。</li>
            <li><strong>正极电势不一定大于 0、负极不一定小于 0！</strong>只比代数值谁大谁小（$-0.2\,\mathrm{V}$ 照样比 $-0.8\,\mathrm{V}$ 高作正极！）。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/4.4_p01.png", caption: "4.4 p.1 铅锡非标态两极反转例题" },
            { src: "assets/slides/4.4_p03.png", caption: "4.4 p.3 浓盐酸与 MnO2 制氯气计算" }
          ],
          quizIds: ["q-ch4-02", "q-ch4-11", "q-ch4-12", "q-ch4-13", "q-ch4-14", "q-ch4-18"]
        }
      ]
    },
    {
      id: "sec-4-4",
      chapter: "ch4",
      shortTitle: "4.4 电解与超电压",
      title: "4.4 电解原理、超电压与产物析出规律（新 57 页 PPT 核心！）",
      summary: "电解就是拿外接电源当水泵，强迫非自发反应倒着跑！盯紧“阴阳极防混铁律”“极化方向（阳抬高、阴压低）”“食盐水为什么先析 Cl2”和“金属分离默认判据 c < 10^-5”。",
      pptLabel: "4.4 新课件（p.6–39）",
      replayLabel: "2026-12-09 完整回放（00:30–01:47）已全部核对",
      topics: [
        {
          id: "t-44-principle",
          title: "原电池 vs 电解池防混铁律、分解电压与电极极化",
          priority: "must",
          pages: "4.4 p.6–23",
          plainHtml: R`<p><strong>老是把原电池、电解池的正负/阴阳极搞混？背死这两句全电化学通用的铁律，一辈子不会错：</strong></p>
          <ul>
            <li><strong>阴阳极只认反应（不分电池类型！）</strong>：<strong>阳极 = 氧化（失电子）</strong>；<strong>阴极 = 还原（得电子）</strong>！</li>
            <li><strong>正负极只认电势</strong>：电势高 = 正极；电势低 = 负极！（所以电解池里，接外电源正极的电势高、强迫失电子 → <strong>阳极</strong>；接外电源负极的电势低、强迫得电子 → <strong>阴极</strong>！）</li>
          </ul>
          <p><strong>什么叫“超电压（过电压）”和“电极极化”？</strong>理论上给水加 $1.23\,\mathrm{V}$ 就够电解了，但实际通电一跑起来，接口处离子跑得慢（<strong>浓差极化</strong>）或者冒气泡太费劲（<strong>电化学极化</strong>），就像推一台生锈的车比理论摩擦力更费劲，实际要加到 $1.70\,\mathrm{V}$ 才动得了！多出来的 $0.47\,\mathrm{V}$ 就是超电压！</p>`,
          teacher: [
            {
              time: "2026-12-09 00:37:59–00:38:34",
              tag: "🟠 双标准防混口诀",
              text: R`伏老师原话：“原电池和电解池很容易混淆！电化学统一规定：无论哪种池子，<strong>发生氧化反应就叫阳极，得电子就叫阴极</strong>；按电势高低，<strong>电势高叫正极，电势低叫负极</strong>——抓牢这两条标准绝不会混！”`
            },
            {
              time: "2026-12-09 00:56:00–00:57:10 & 01:00:36–01:00:56",
              tag: "🟠 极化消除对比（柠檬水比喻）",
              text: R`伏老师用“蜜雪冰城柠檬水摇一摇”比喻<strong>浓差极化</strong>：靠<strong>搅拌 + 升高温度</strong>即可消除；而<strong>电化学极化很难完全消除</strong>（只能换铂黑等吸附/催化更好的电极材料减弱）。`
            }
          ],
          methodHtml: R`<p><strong>极化方向铁律（必考判断，背成口诀：“电解极化——阳抬高、阴压低，越电解越费电！”）：</strong></p>
          $$(E_{\text{析出},r})_{\text{阳}} = (E_{\text{析出},t})_{\text{阳}} + \eta_{\text{阳}} > (E_{\text{析出},t})_{\text{阳}}$$
          $$(E_{\text{析出},r})_{\text{阴}} = (E_{\text{析出},t})_{\text{阴}} - \eta_{\text{阴}} < (E_{\text{析出},t})_{\text{阴}}$$
          $$E_{\text{分解},r} = E_{\text{分解},t} + (\eta_{\text{阳}} + \eta_{\text{阴}}) > E_{\text{分解},t}$$
          <table class="nice-table">
            <thead><tr><th>极化类型</th><th>产生原因</th><th>能不能消除？</th></tr></thead>
            <tbody>
              <tr><td><strong>浓差极化</strong></td><td>界面反应快、离子扩散慢，导致表面浓度偏离本体</td><td>✅ 可以减弱/消除：<strong>搅拌 + 升高温度</strong></td></tr>
              <tr><td><strong>电化学极化</strong></td><td>放电、成气泡等某步电化学反应本身慢</td><td>❌ <strong>一般无法消除</strong>（只能换电极材料/催化剂降低）</td></tr>
            </tbody>
          </table>
          <p><strong>超电势黄金规律 & “双刃剑”：</strong>① <strong>析出金属超电势很小，析出气体（尤其 $\mathrm{H_2、O_2}$）超电势很大</strong>；② 电流密度越大超电势越大，升温超电势降低；③ <strong>害处</strong>：多耗电；<strong>好处</strong>：正因 $\mathrm{H_2}$ 超电势大，才让比氢活泼的金属（Zn、Fe、Ni、Cd）能在水溶液里镀出来而不被 $\mathrm{H_2}$ 抢走！</p>`,
          trapsHtml: R`<ul>
            <li><strong>本节判断第 7 题巨坑！</strong>已知 $\mathrm{H_2}$ 在 Ni 电极超电位 $0.21\,\mathrm{V}$，电解 $0.1\,\mathrm{mol/L}$ 镍盐溶液时，$\mathrm{H^+}$ 实际析出电位是 $-0.21\,\mathrm{V}$ 吗？<strong>错！</strong>中性水里 $[\mathrm{H^+}]=10^{-7}$，理论析出电位本身就是 <strong>$-0.414\,\mathrm{V}$</strong>（不是 $0\,\mathrm{V}$！），再减 $0.21\,\mathrm{V}$ 约 $-0.624\,\mathrm{V}$！</li>
            <li><strong>课件两处印刷笔误</strong>：① 4.4 p.9 左下红箭头图例误把电流方向印成“负电荷”（实际按正电荷方向）；② 4.4 p.13 电解水 $E(\mathrm{H^+/H_2})$ 第 2 行漏印了 $(10^{-7})$ 外的平方 <code>^2</code>（结果 $-0.414\,\mathrm{V}$ 本身是对的）。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/4.4_p11.png", caption: "4.4 p.11 原电池 vs 电解池终极对照" },
            { src: "assets/slides/4.4_p21.png", caption: "4.4 p.21 电解极化曲线：阳抬高、阴压低" }
          ],
          quizIds: ["q-ch4-07", "q-ch4-10"]
        },
        {
          id: "t-44-products",
          title: "阴阳极电解产物析出规律（必考食盐水析 Cl2 & 熔融对比！）",
          priority: "must",
          pages: "4.4 p.24–34",
          plainHtml: R`<p>判断电解两极冒什么东西，只要死记两条方向相反的“抢跑规则”：</p>
          <ul>
            <li><strong>阴极（抢电子还原）</strong>：<strong>实际析出电势越高（越正）越先放电！</strong>（比谁更爱抢电子！）</li>
            <li><strong>阳极（被迫交电子氧化）</strong>：<strong>实际析出电势越低（越负）越先放电！</strong>（比谁更容易被扒光电子！）</li>
          </ul>`,
          teacher: [
            {
              time: "2026-12-09 01:15:18–01:16:40 & 01:19:08–01:19:30",
              tag: "🟠 课堂两大易漏细节（钝化 & 碱/中性反转）",
              text: R`① <strong>Cu 作阳极表面易形成氧化膜钝化</strong>，实际析出电位从 $0.337\,\mathrm{V}$ 被推高到约 $0.5\,\mathrm{V}$ 以上（排在 $\mathrm{I^-}$ 后），但仍远低于中性析氧 $0.81\,\mathrm{V}$，所以电解中性 $\mathrm{CuSO_4}$ 仍是 Cu 溶解！<br>② <strong>碱性条件下 $\mathrm{OH^-}$ 浓度高（$0.5\text{–}0.7\,\mathrm{V}$），排在 $\mathrm{Cl^-}$ 前面</strong>；只有<strong>中性条件下</strong>因析氧过电位大（推高到 $\sim 1.8\,\mathrm{V}$），$\mathrm{OH^-}$ 才排到 $\mathrm{Cl^-}$（$\sim 1.4\,\mathrm{V}$）后面！`
            },
            {
              time: "2026-12-09 01:31:41–01:31:59",
              tag: "🔴 氯碱工业必考追问！",
              text: R`伏老师原话：“考试可能会问你：<strong>生成的 $\mathrm{OH^-}$（烧碱）积累在哪个极附近？——阴极区！</strong>因为阴极 $\mathrm{H^+}$ 放电跑了，留下大量 $\mathrm{OH^-}$！如果把 $\mathrm{Cl^-}$ 全部电解完，后面才会变成电解水。”`
            }
          ],
          methodHtml: R`<p><strong>1. 阳极产物两步决策树（先看电极材质，再看阴离子！）：</strong></p>
          <ol>
            <li><strong>阳极是活泼金属（除 Pt、Au、石墨以外，如 Zn、Fe、Cu）</strong> → <strong>电极本身优先溶解成金属离子！</strong>（例 p.30：Cu 作阳极电解中性 $\mathrm{CuSO_4}$，$E(\mathrm{Cu^{2+}/Cu})=0.337\,\mathrm{V} \ll E(\mathrm{O_2/OH^-})=0.81\,\mathrm{V}$ → 必是 Cu 溶解，绝不析 $\mathrm{O_2}$！）。</li>
            <li><strong>阳极是惰性电极（Pt / 石墨）</strong> → 看阴离子放电顺序：
              $$\mathrm{S^{2-} > I^- > Br^- > Cl^- > OH^- > SO_4^{2-}、NO_3^-、PO_4^{3-}、F^-}$$
              凡是含氧酸根（$\mathrm{SO_4^{2-}、NO_3^-、PO_4^{3-}}$）和 $\mathrm{F^-}$ 在水溶液里<strong>绝不放电</strong>，全部换成 <strong>$\mathrm{OH^-}$ 放电析出 $\mathrm{O_2}$</strong>！</li>
          </ol>
          <p><strong>🔥 必考大特例（p.28–29 & p.34 氯碱工业）：中性电解饱和 $\mathrm{NaCl}$ 水溶液，为什么阳极先析出 $\mathrm{Cl_2}$ 而不是 $\mathrm{O_2}$？</strong><br>
          理论上析氧平衡电势更低，但析氧是复杂四电子反应，<strong>过电位极大</strong>（实际析氧被推高到约 <strong>$+1.8\,\mathrm{V}$</strong>），而析氯过电位很小（实际仅约 <strong>$+1.4\,\mathrm{V}$</strong>），再加上饱和食盐水 $[\mathrm{Cl^-}]$ 高进一步拉低析氯电势 → <strong>$\mathrm{Cl^-}$ 实际析出电位更小，捷足先登！</strong><br>
          总反应：$\mathrm{2NaCl + 2H_2O \rightleftharpoons Cl_2\uparrow + H_2\uparrow + 2NaOH}$（阴极 $\mathrm{H^+}$ 耗掉后剩余 $\mathrm{OH^-}$ 生成烧碱）。</p>
          <p><strong>2. 阴极产物三类金属速查（p.31–33）：</strong></p>
          <ul>
            <li><strong>活泼金属（$\mathrm{Al}$ 及以前：K, Ca, Na, Mg, Al）水溶液</strong> → <strong>$\mathrm{H^+}$ 放电析出 $\mathrm{H_2}$！</strong>（想制金属单质必须<strong>电解熔融态</strong>！例 p.32：电解 $\mathrm{MgCl_2}$ 水溶液得 $\mathrm{Cl_2+H_2}$；电解<strong>熔融</strong> $\mathrm{MgCl_2}$ 才得 $\mathrm{Cl_2+Mg}$！）</li>
            <li><strong>不活泼金属（H 以后：Cu, Ag, Hg 等）</strong> → <strong>金属离子析出金属</strong>。</li>
            <li><strong>H 之前不远的金属（Zn, Fe, Ni, Cd, Sn, Pb）中性水溶液</strong> → <strong>通常是金属先析出！</strong>（因金属离子浓度远大于 $10^{-7}$ 的 $\mathrm{H^+}$，且 $\mathrm{H_2}$ 超电势极大！例 p.33：Cd 电极上 $\mathrm{H_2}$ 超电势高达 $1\,\mathrm{V}$，把氢压到 $-1.414\,\mathrm{V} \ll -0.403\,\mathrm{V}$，必然析出 Cd！）</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>记住阴阳极方向别说反（本节判断 6 & 9）</strong>：阳极是析出电位<strong>越低（越小）</strong>越优先；阴极是析出电位<strong>越高（越正）</strong>越优先！</li>
            <li><strong>审题看清“水溶液”还是“熔融态”！</strong>差两个字产物全变！</li>
            <li><strong>课件 p.28 小勘误</strong>：“过点位”应为“过电位”；中性析氧平衡电势实际是 $+0.815\,\mathrm{V}$（$+1.229\,\mathrm{V}$ 是 pH=0 酸性标态值），实际析出推高到 $\sim 1.8\,\mathrm{V}$ 结论不变。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/4.4_p27.png", caption: "4.4 p.27 阳极产物决策树" },
            { src: "assets/slides/4.4_p32.png", caption: "4.4 p.32 阴极产物决策树与水溶液/熔融对比" }
          ],
          quizIds: ["q-ch4-06", "q-ch4-09", "q-ch4-17"]
        },
        {
          id: "t-44-apps",
          title: "电解四大应用（🔴 金属分离默认判据 c < 10^-5 考试不给！）",
          priority: "must",
          pages: "4.4 p.35–39",
          plainHtml: R`<p>电解的四个工业套路特别容易出计算、填空和选择：</p>
          <ol>
            <li><strong>金属离子分离（计算题！）</strong>：不同金属电势从高到低排队在阴极析出。怎么判断“前一种金属彻底捞干净了没，后一种才开始析出”？看残留浓度是不是 <strong>$< 10^{-5}\,\mathrm{mol\cdot L^{-1}}$</strong>！</li>
            <li><strong>电解精炼铜</strong>：粗铜当阳极（溶解），纯铜当阴极（长纯铜），比铜还懒的金、银不溶解掉池底攒成值钱的<strong>阳极泥</strong>，比铜活泼的 Zn、Fe、Ni 化成离子留在汤里不往阴极爬！</li>
            <li><strong>电镀</strong>：想给谁穿金属衣，谁就当<strong>阴极</strong>（镀件作阴极、镀层金属作阳极、含镀层离子的盐作电解液）。</li>
            <li><strong>电沉积制备合金</strong>：铜（$+0.337\,\mathrm{V}$）和锌（$-0.763\,\mathrm{V}$）差了 $1.10\,\mathrm{V}$ 本来没法同时析出，加配体（$\mathrm{CN^-}$）生成配合物把铜的电位大幅往下拽到 $-1.0\,\mathrm{V}$，跟锌（$-1.2\,\mathrm{V}$）拉近就能一起析出黄铜合金！</li>
          </ol>`,
          teacher: [
            {
              time: "2026-12-09 01:39:50–01:40:36",
              tag: "🔴 默认判据 & 踩分 1 分必写句！",
              text: R`伏老师原话：“<strong>小于 $10^{-5}$ 这个判据考试不会告诉你，跟 $R=8.314$ 一样必须自己背（第六章沉淀平衡还会用）！</strong>而且考试如果问你有没有分离完全，算完数<strong>一定要把‘$< 10^{-5}$，分离完全’这句话写上，那这 1 分你才能拿到！</strong>别算完一个数字直接扔那儿就交卷！”`
            },
            {
              time: "2026-12-09 01:46:06–01:46:33",
              tag: "🔴 压轴大题最后一问再次点题！",
              text: R`伏老师讲完加 $\mathrm{CN^-}$ 配合改变电极电势后再次点题：“<strong>期末大题考察大家的最后一问，就会以配合物或沉淀的形式考察大家</strong>，要结合配位平衡、沉淀溶解平衡算出新的电极电势！”`
            }
          ],
          methodHtml: R`<p><strong>🔥 金属离子分离计算模板（4.4 p.35–36，原页红标 IMPORTANT！）：</strong></p>
          <ul>
            <li><strong>必须死背的默认判据（课件原话：“考试时不会给这个判据，是默认判据”）</strong>：当溶液中残留离子浓度 <strong>$c < 10^{-5}\,\mathrm{mol\cdot L^{-1}}$</strong> 时，认为分离比较完全！</li>
            <li><strong>例题演练</strong>：混合液含 $1\,\mathrm{mol/L}$ 的 $\mathrm{Ag^+(+0.799\,\mathrm{V})、Cu^{2+}(+0.337\,\mathrm{V})、Cd^{2+}(-0.403\,\mathrm{V})}$。析出顺序：$\mathrm{Ag \to Cu \to Cd}$。<br>
            当 $\mathrm{Cu^{2+}}$ 刚开始析出（阴极电势降到 $0.337\,\mathrm{V}$）时，求剩余 $[\mathrm{Ag^+}]$：
            $$0.337 = 0.799 + 0.059\lg[\mathrm{Ag^+}] \implies \lg[\mathrm{Ag^+}] = -7.83 \implies [\mathrm{Ag^+}] \approx 1.5\times 10^{-8} < 10^{-5}$$
            结论：Ag 已基本分离完全！（同理 Cd 开始析出时 $[\mathrm{Cu^{2+}}] \approx 9.5\times 10^{-26} \ll 10^{-5}$，Cu 分离极完全。）</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>课件两处印刷笔误</strong>：① <strong>4.4 p.36</strong> 第 2 行漏印了 <code>0.059</code>（写成了 <code>0.337 = 0.799 + lg[Ag+]</code>），实际算出的 $10^{-8}$ 是带 <code>0.059</code> 算出来的；② <strong>4.4 p.39</strong> 电对写成了 <code>[Cu(CN)4]2-/Cu2+</code>，还原态应是金属单质 <code>/Cu</code> 和 <code>/Zn</code>。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/4.4_p36.png", caption: "4.4 p.36 金属离子分离计算与 <10^-5 默认判据" },
            { src: "assets/slides/4.4_p37.png", caption: "4.4 p.37 精炼铜与阳极泥示意图" },
            { src: "assets/slides/4.4_p38.png", caption: "4.4 p.38 电镀池三条件" }
          ],
          quizIds: ["q-ch4-19"]
        }
      ]
    },
    {
      id: "sec-4-5",
      chapter: "ch4",
      shortTitle: "4.5 金属腐蚀与防护",
      title: "4.5 金属的腐蚀与防护（概念/判断/选择高发区！）",
      summary: "全章最容易出文字陷阱的板块！牢记三大杀手考点：① 氧浓差腐蚀是“缺氧处”被腐蚀；② 白铁破了护铁，马口铁破了加速锈铁；③ 牺牲阳极保护法中“被保护金属作阴极”！",
      pptLabel: "4.4 新课件（p.40–52）",
      replayLabel: "2026-12-09 完整回放（01:47–02:24）已全部核对",
      topics: [
        {
          id: "t-45-corrosion",
          title: "化学腐蚀 vs 三种电化学腐蚀（🔴 氧浓差腐蚀简答逐分点！）",
          priority: "must",
          pages: "4.4 p.41–48",
          plainHtml: R`<p><strong>化学腐蚀 vs 电化学腐蚀</strong>区别就一句话：有没有电解质溶液、有没有形成原电池产生电流！高温干气体（$\mathrm{O_2, H_2S, Cl_2}$）或非电解质液体（苯、石油）直接咬金属 = 化学腐蚀（无电流）；金属沾上潮湿水膜/雨水组成无数微型原电池 = 电化学腐蚀（有电流，更普遍更凶！）。</p>
          <p><strong>为什么铁板上的小孔/水线下方/地下管道锈得最惨？（氧浓差腐蚀，反直觉大坑！）</strong><br>
          看氧电极能斯特方程：<strong>氧气多的地方电势高 → 当阴极（正极）被保护！氧气少的角落（埋在土里、水线下面、铁锈盖住的小孔底）电势低 → 当阳极（负极）疯狂溶解生锈！</strong>铁锈越积越厚把孔盖得越死，孔里越缺氧，越蚀越深直至穿孔（<strong>孔蚀</strong>）！</p>`,
          teacher: [
            {
              time: "2026-12-09 01:51:23–01:51:43",
              tag: "🔴 析氢/吸氧电极反应式必背！",
              text: R`伏老师原话：“析氢和吸氧腐蚀的<strong>阴阳极反应、电极反应方程式大家一定要记住</strong>，考试的时候可能会考察它的阴阳极到底发生什么反应、电极反应方程式是什么，这个式子很重要！”`
            },
            {
              time: "2026-12-09 01:57:28–01:58:00",
              tag: "🔴 氧浓差腐蚀简答题逐分踩分点！",
              text: R`伏老师原话：“水或泥土<strong>上部溶解氧浓度大 → 电极电势大 → 金属上部作阴极受保护；下部溶解氧浓度小 → 电极电势小 → 金属下部作阳极受腐蚀</strong>——<strong>如果这道题是一道简答题，这里面每一个知识点都是 1 分、1 分、1 分的！</strong>”`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>电化学腐蚀类型</th><th>介质条件</th><th>电极反应与铁律</th></tr></thead>
            <tbody>
              <tr><td><strong>1. 析氢腐蚀</strong></td><td>水膜<strong>酸性较强</strong>（如酸洗），金属电势低于氢（Fe, Zn, Cd）</td><td>阳(负)：$\mathrm{Fe\to Fe^{2+}+2e^-}$；阴(正)：$\mathrm{2H^++2e^-\to H_2\uparrow}$</td></tr>
              <tr><td><strong>2. 吸氧腐蚀（大气最主要！）</strong></td><td><strong>酸、中、碱有氧都能发生！</strong>条件：$E_{\text{金属}} < E_{\mathrm{O_2}}$（中性 $+0.815\,\mathrm{V}$）</td><td>阴(正)：$\mathrm{O_2+2H_2O+4e^-\to 4OH^-}$。<br><strong>铁律：发生析氢的同时只要有氧也伴随吸氧！</strong></td></tr>
              <tr><td><strong>3. 氧浓差腐蚀</strong></td><td>金属各部位溶解氧浓度不均</td><td><strong>富氧处 = 阴极（不锈）；缺氧处 = 阳极（局部严重腐蚀）！</strong>解释水线腐蚀、地下管道、孔蚀。</td></tr>
            </tbody>
          </table>
          <p><strong>铜板铁铆钉为什么铁钉烂得飞快？（p.43）</strong>潮湿空气溶入 $\mathrm{CO_2, SO_2, NaCl}$ 成电解质膜 → Cu 电势高作正极，Fe 电势低作负极加速氧化成 $\mathrm{Fe(OH)_2 \to Fe(OH)_3 \to Fe_2O_3}$ 铁锈！</p>`,
          trapsHtml: R`<ul>
            <li><strong>本节判断第 8 题必杀坑</strong>：“金属表面因氧气分布不均匀被腐蚀时，金属溶解处是在氧气浓度较大的部位。”→ <strong>大错！是在氧气浓度较小（缺氧）的部位！</strong></li>
            <li><strong>吸氧 vs 析氢范围坑</strong>：不是“只有中性才吸氧”——<strong>酸性、中性、碱性只要有氧都能吸氧腐蚀</strong>，且因 $\mathrm{O_2}$ 氧化性强于 $\mathrm{H^+}$，吸氧腐蚀比析氢更容易、更普遍！</li>
          </ul>`,
          figures: [
            { src: "assets/slides/4.4_p43.png", caption: "4.4 p.43 铜板铁铆钉电化学腐蚀" },
            { src: "assets/slides/4.4_p47.png", caption: "4.4 p.47 氧浓差腐蚀（上部富氧阴极，下部缺氧阳极）" },
            { src: "assets/slides/4.4_p48.png", caption: "4.4 p.48 铁板孔蚀原理" }
          ],
          quizIds: ["q-ch4-08"]
        },
        {
          id: "t-45-protect",
          title: "金属防护四大法（白铁 vs 马口铁、电化学保护对比）",
          priority: "must",
          pages: "4.4 p.49–52",
          plainHtml: R`<p>防生锈就四招：<strong>换好料（合金化）</strong>、<strong>穿雨衣（保护膜）</strong>、<strong>改水质（缓蚀剂）</strong>、<strong>玩电化学（让人替它挨打或逼它钝化）</strong>！</p>
          <p><strong>最爱考的两个对比，用人话一秒分清：</strong></p>
          <ul>
            <li><strong>白铁（铁镀锌）vs 马口铁（铁镀锡）</strong>：表面完好时都能隔绝空气；<strong>一旦划破一道口子</strong>，白铁里 Zn 比 Fe 活泼，Zn 主动当阳极替铁挨打（<strong>阳极保护层，“李代桃僵”</strong>）；马口铁里 Sn 比 Fe 懒，破口处 Fe 反成阳极烂得比光铁还快（<strong>阴极保护层，“养虎为患”</strong>）！</li>
            <li><strong>阴极保护法（核心：让被保护金属做阴极！）</strong>：① <strong>牺牲阳极法</strong>（原电池）：船底绑 Mg/Al/Zn 块，让锌块当阳极去死，船体当<strong>阴极</strong>活下来；② <strong>外加电流法</strong>（电解池）：把输油管道接<strong>直流电源负极</strong>逼它当阴极，废铁接正极去烂！</li>
          </ul>`,
          teacher: [
            {
              time: "2026-12-09 02:01:18–02:04:08",
              tag: "🟠 伏老师课堂原话神比喻",
              text: R`① 白铁镀锌（阳极保护层）= <strong>“李代桃僵、祸水东引”</strong>，让外层更负的锌替铁挨打；<br>② 马口铁镀锡（阴极保护层）= <strong>“引进外资反被兼并、养虎为患”</strong>，破损后反而加速铁腐蚀；<br>③ 阴极保护法核心一句话：<strong>“要么找替罪羊（牺牲阳极）替你当阳极，要么外接电源负极人为逼你当阴极，总之别让被保护金属发生阳极溶解！”</strong>`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>防护方法</th><th>原理 / 关键接法</th><th>代表实例与易考细节</th></tr></thead>
            <tbody>
              <tr><td><strong>1. 合金化法</strong></td><td>提高金属自身电极电势、降低活性</td><td>含铬不锈钢</td></tr>
              <tr><td><strong>2. 保护膜层法</strong></td><td>非金属层需完整无缺；金属层分<strong>阳极保护层（白铁镀 Zn）</strong>与<strong>阴极保护层（马口铁镀 Sn）</strong></td><td>破损后白铁仍护铁，马口铁加速蚀铁</td></tr>
              <tr><td><strong>3. 缓蚀剂法</strong></td><td>无机（中/碱性）：成氧化/沉淀膜；<br>有机（酸性，含 N/S/O）：吸附阴极<strong>增大氢超电势</strong></td><td>铬酸盐/磷酸盐；动物胶、苯胺、乌洛托品；气相缓蚀剂</td></tr>
              <tr><td><strong>4a. 阴极保护法</strong></td><td><strong>让被保护金属作阴极！</strong><br>① 牺牲阳极法（连 Mg/Al/Zn，原电池）<br>② 外加电流法（被保护金属接<strong>电源负极</strong>，电解池）</td><td>海船船底镶锌块；地下输油管道接负极、废铁接正极</td></tr>
              <tr><td><strong>4b. 阳极保护法</strong></td><td>被保护金属接<strong>外加电源正极</strong>作阳极，在<strong>特定电解液（如 $\mathrm{Fe+H_2SO_4}$）</strong>中阳极极化使表面<strong>钝化</strong></td><td>只适用于易钝化体系，别跟阴极保护法接反！</td></tr>
            </tbody>
          </table>`,
          trapsHtml: R`<ul>
            <li><strong>本节选择第 5 题必杀坑</strong>：“牺牲阳极保护法中，被保护金属作为腐蚀电池的阳极”→ <strong>错！</strong>名字叫“牺牲阳极”，牺牲的是绑上去的锌块（阳极），<strong>被保护金属是阴极</strong>！</li>
            <li><strong>外加电流阴极保护 vs 阳极保护接电源哪极？</strong>阴极保护接<strong>负极</strong>（防氧化）；阳极保护接<strong>正极</strong>（特定介质里故意强氧化让它钝化穿致密膜）！</li>
          </ul>`,
          figures: [
            { src: "assets/slides/4.4_p51.png", caption: "4.4 p.51 输油管道阴极保护法示意图" }
          ],
          quizIds: ["q-ch4-15"]
        }
      ]
    }
  );
})();
