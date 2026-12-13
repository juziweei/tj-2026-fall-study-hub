(function () {
  const R = String.raw;
  window.CHEM_DATA.sections.push(
    {
      id: "sec-3-1",
      chapter: "ch3",
      shortTitle: "3.1 热力学基础与第一定律",
      title: "3.1 基本概念、质量守恒与热力学第一定律",
      summary: "先把“状态函数 vs 过程量”“功和热的正负号”“恒压热 vs 恒容热”“盖斯定律和生成焓”彻底理顺，这是第三章所有大题的地基。",
      pptLabel: "3.1 课件（78页，含正文3.1+3.2）",
      replayLabel: "10-21 后半 & 10-28 主体",
      topics: [
        {
          id: "t-31-basics",
          title: "体系、状态函数、标准态、分压与相数",
          priority: "high",
          pages: "3.1 p.10–34",
          plainHtml: R`<p>这一堆名词其实就是给你立<strong>记账规矩</strong>，免得后面算热量、算功算串行：</p>
          <ul>
            <li><strong>三种体系</strong>：敞开 = 没盖的锅（水蒸气和热都能跑）；封闭 = 盖严实的锅（东西跑不掉，但还能传热、能推活塞做功）；孤立 = 绝对保温的硬铁壳（东西、热、功全都进不去出不来）。<strong>绝热 ≠ 孤立</strong>！绝热只是不传热，还能推活塞做功。</li>
            <li><strong>状态函数 vs 过程量</strong>：状态函数（$p,V,T,U,H,S,G$）就像<strong>银行卡余额</strong>，只看月初和月末差多少，不管你中间怎么花、怎么存；转一圈回到原状态，变化量必为 0。热 $Q$ 和功 $W$ 就像<strong>微信转账流水</strong>，走的路不同金额就不同，不能说“某状态拥有多少热/功”。</li>
            <li><strong>标准态不是“25℃ 标况”！</strong>标准态只是规定压力 $p^\ominus = 100\,\mathrm{kPa}$、浓度 $c^\ominus = 1\,\mathrm{mol\cdot L^{-1}}$，<strong>温度可以随便指定</strong>（298.15 K 只是课本附表最爱给的温度）。</li>
            <li><strong>反应进度 $\xi$</strong>：你可以理解为“<strong>按你写出来的这个方程式，整体走了几轮</strong>”。方程式系数全乘 2，同样的实际反应量，轮数 $\xi$ 就减半！</li>
          </ul>`,
          teacher: [
            {
              time: "2026-10-21 126:16–127:12",
              tag: "🔴 考试绝不提供！必须背死",
              text: R`<strong>气体常数 $R = 8.314\,\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$</strong>，老师原话：“有个考生在考试的时候问我，不知道 $R$ 最后计算一个都没拿分，它的数值和单位考试前必须记住。”`
            },
            {
              time: "2026-10-21 135:13–135:52",
              tag: "🟠 高频判断坑",
              text: R`数相数时，“有多少种固态物质就有多少相”必须排除<strong>固溶体和部分合金</strong>。`
            },
            {
              time: "2026-10-28 18:39–19:12 & 116:28–122:28",
              tag: "🟠 概念判断主力",
              text: R`老师强调：“考试往往因为概念不清晰、前置条件把握不住用错公式”；3.1 课末 1–9 题就是判断题常考题型。`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>考点</th><th>一句话拿分法则</th><th>经典反例 / 避坑</th></tr></thead>
            <tbody>
              <tr><td><strong>广度 vs 强度</strong></td><td>加倍规模跟着翻倍 = 广度（$m,n,V,U,H,S,G$）；不变 = 强度（$T,p,\rho,c,V_m$）</td><td>两广度相除得强度（$V/n=V_m$）；道尔顿分压相加不违背强度性质</td></tr>
              <tr><td><strong>分压定律</strong></td><td>$p_i V_{\text{总}}=n_i RT$，$p_{\text{总}}V_i=n_i RT$，$p_i=x_i p_{\text{总}}$</td><td><strong>$p_i V_i=n_i RT$ 错！</strong>分压配总体积，分体积配总压</td></tr>
              <tr><td><strong>数相数</strong></td><td>混合气一律 <strong>1 相</strong>；互溶液体 1 相，分层（油+水）算 2 相；不同固体各算 1 相</td><td>排除<strong>固溶体/合金</strong>！例：$\mathrm{I_2(s),H_2(g),HI(g)}$ 共 <strong>2 相</strong>（不是 3 相）</td></tr>
              <tr><td><strong>反应进度 $\xi$</strong></td><td>$\xi = \dfrac{n_B - n_{B,0}}{\nu_B}$，反应物 $\nu_B<0$，生成物 $\nu_B>0$</td><td>$\mathrm{N_2+3H_2\to 2NH_3}$ 与 $\frac{1}{2}\mathrm{N_2}+\frac{3}{2}\mathrm{H_2}\to\mathrm{NH_3}$ 同一变化，$\xi$ 分别为 1 mol 与 2 mol</td></tr>
            </tbody>
          </table>`,
          trapsHtml: R`<ul>
            <li><strong>四个压力别混</strong>：$p^\ominus$（固定 100 kPa）、$p_i$（组分分压）、$p_{\text{总}}$（混合气总压）、$p_{\text{外}}$（算体积功反抗的外压）。</li>
            <li><strong>课件勘误（3.1 p.30）</strong>：课件把质量守恒写成了“体系总<strong>能量</strong>始终不变”，老师 10-21 140:17 现场纠正应为“总<strong>质量</strong>不变”。</li>
          </ul>`,
          figures: [
            { src: "../配图/3.1_反应进度.png", caption: "3.1 p.33 反应进度与计量数归一化" }
          ],
          quizIds: ["q-ch3-01", "q-ch3-02", "q-ch3-03"]
        },
        {
          id: "t-31-firstlaw",
          title: "热力学第一定律与体积功（正负号 + 单位红线）",
          priority: "must",
          pages: "3.1 p.35–46",
          plainHtml: R`<p>第一定律 $\Delta U = Q + W$ 说白了就是<strong>体系的钱包账本</strong>：永远站在<strong>体系自己</strong>的角度看钱进钱出！</p>
          <ul>
            <li>别人给我热量（吸热）$Q > 0$，我掏出去热量（放热）$Q < 0$；</li>
            <li>别人压缩我、对我做功 $W > 0$，我自己膨胀推活塞对外做功 $W < 0$。</li>
          </ul>
          <p><strong>为什么放热（$Q<0$）不代表内能一定减少？</strong>就像你今天花了 100 块吃饭（$Q=-100$），但老板给你发了 500 块奖金（$W=+500$），你余额反而多了 400（$\Delta U = +400$）！</p>`,
          teacher: [
            {
              time: "2026-10-28 54:16–54:49",
              tag: "🔴 老师明确提到考试",
              text: R`原话：“考试做题目的时候他<strong>没有给你理想气体</strong>这个状态的话，你就不能简单认为它的内能只是温度的单值函数（等温 $\Delta U=0$）。”`
            },
            {
              time: "2026-10-28 66:29–66:50",
              tag: "🟠 经典例题单位坑",
              text: R`恒外压等温膨胀题必须先找准<strong>外压 $p_{\text{外}}$</strong>，且 $\mathrm{Pa}$ 必须配 $\mathrm{m^3}$、$\mathrm{kPa}$ 必须配 $\mathrm{L(dm^3)}$，绝不能拿 $\mathrm{Pa}\times\mathrm{L}$！`
            }
          ],
          methodHtml: R`<p><strong>体积功三种情况一键选公式：</strong></p>
          <ol>
            <li><strong>真空自由膨胀</strong>（$p_{\text{外}}=0$）：直接 $W_V = 0$。</li>
            <li><strong>恒外压过程</strong>（不要求等温！）：$W_V = -p_{\text{外}}(V_2 - V_1)$。<em>注意：一定要代外压，不要代气体初压！</em></li>
            <li><strong>理想气体等温可逆过程</strong>（必须同时满足：定量、理想气体、等温、可逆）：$W_{\text{rev}} = -nRT\ln\dfrac{V_2}{V_1} = -nRT\ln\dfrac{p_1}{p_2}$。</li>
          </ol>
          <p><strong>🔥 单位换算红线（刻进 DNA）：</strong> $1\,\mathrm{Pa\cdot m^3} = 1\,\mathrm{kPa\cdot L} = 1\,\mathrm{kPa\cdot dm^3} = 1\,\mathrm{J}$。</p>
          <p><strong>实战示范（3.1 p.45 经典例）：</strong>一定量理想气体 $p_1=16\times 10^5\,\mathrm{Pa}, V_1=1.0\,\mathrm{dm^3}$，在恒外压 $p_{\text{外}}=1.0\times 10^5\,\mathrm{Pa}$ 下等温膨胀到 $p_2=1.0\times 10^5\,\mathrm{Pa}$：<br>
          ① 理想气体等温 $\implies \Delta U=0$，且 $p_1V_1=p_2V_2 \implies V_2=16.0\,\mathrm{dm^3}$，$\Delta V=15.0\times 10^{-3}\,\mathrm{m^3}$；<br>
          ② $W = -1.0\times 10^5 \times 15.0\times 10^{-3} = -1500\,\mathrm{J} = -1.50\,\mathrm{kJ}$；<br>
          ③ $Q = \Delta U - W = +1.50\,\mathrm{kJ}$。</p>`,
          trapsHtml: R`<ul>
            <li><strong>等温就 $\Delta U=0$？错！</strong>只有<strong>固定量、固定组成的理想气体</strong>等温才 $\Delta U=0$。等温水沸腾、等温化学反应 $\Delta U\ne 0$！</li>
            <li><strong>课件小毛病（3.1 p.39–40）</strong>：原页在一般体积功公式旁附了“等温”字样，其实 $W_V=-\int p_{\text{外}}dV$ 和恒外压 $-p_{\text{外}}\Delta V$ 根本不要求等温。</li>
          </ul>`,
          figures: [
            { src: "../配图/3.1_体积功.png", caption: "3.1 p.40 体积功活塞模型与符号" }
          ],
          quizIds: ["q-ch3-04"]
        },
        {
          id: "t-31-enthalpy",
          title: "焓 H、恒压热 Qp 与恒容热 QV 换算（四量齐求）",
          priority: "must",
          pages: "3.1 p.47–57",
          plainHtml: R`<p>平时实验室都在敞口烧杯里做反应（<strong>恒压</strong>），每次算内能都要额外算推开大气的体积功太麻烦。化学家偷懒造了个打包新变量叫<strong>焓 $H = U + pV$</strong>——只要是<strong>封闭体系、恒压、不做电功等非体积功</strong>，反应吸收/放出的热量就直接等于焓变：$Q_p = \Delta H$！</p>
          <p>同理，把反应锁死在刚性钢弹里（<strong>恒容</strong>、无非体积功），体积不变就不做功，热量直接等于内能变：$Q_V = \Delta U$。</p>
          <p>两者差多少？只差反应前后<strong>气体</strong>把大气顶开做的那点功：$\Delta H - \Delta U = Q_p - Q_V = \Delta n_g RT$！</p>`,
          teacher: [
            {
              time: "2026-10-28 78:29–83:56",
              tag: "🔴 难度标尺 & 必考搭桥法",
              text: R`讲 3.1 p.54 $\mathrm{CaCO_3}$ 分解四量齐求时明确说：“选择、填空难度大概就是这个程度，大题会更难。”没给体积数据时，必须用 $p\Delta V = \Delta n_g RT$ 搭桥，<strong>只数气体物质的量变化</strong>！`
            },
            {
              time: "2026-10-28 86:20–88:15",
              tag: "🟠 高频判断坑",
              text: R`“恒压热与恒容热不可能相等”判<strong>错</strong>！只要反应前后气体计量数不变（$\Delta \nu_g = 0$），$Q_p = Q_V$。`
            }
          ],
          methodHtml: R`<p><strong>“$\Delta H, \Delta U, Q_p, W$ 四量齐求”傻瓜 4 步：</strong></p>
          <ol>
            <li>写清方程和物态，<strong>只数气体</strong>算 $\Delta n_g = \sum n_{\text{产,气}} - \sum n_{\text{反,气}}$（固、液、溶液一律当 0！）。</li>
            <li>恒压只做体积功 $\implies Q_p = \Delta H$。</li>
            <li>算体积功：$W = -p\Delta V \approx -\Delta n_g RT$（<strong>务必把 $R=8.314$ 除以 1000 换成 $\mathrm{kJ}$！</strong>）。</li>
            <li>算内能变：$\Delta U = \Delta H - \Delta n_g RT = Q_p + W$（也就是恒容热 $Q_V$）。</li>
          </ol>
          <p><strong>验算示范（3.1 p.54 $\mathrm{CaCO_3}$ 分解）：</strong>1170 K 恒压下 $1\,\mathrm{mol\ CaCO_3(s)\to CaO(s)+CO_2(g)}$ 吸热 $178\,\mathrm{kJ}$：<br>
          $\Delta n_g = +1\,\mathrm{mol}$；$Q_p = \Delta H = +178\,\mathrm{kJ}$；$W = -1\times 8.314\times 1170/1000 = -9.73\,\mathrm{kJ}$；$\Delta U = 178 - 9.73 = +168.27\,\mathrm{kJ}$。</p>`,
          trapsHtml: R`<ul>
            <li><strong>条件漏写就判错</strong>：“等压过程一定 $\Delta H=Q_p$”是<strong>错的</strong>！必须补齐“封闭、不做非体积功”。</li>
            <li><strong>放热多少比绝对值！</strong>如 $\mathrm{Fe(s)+2HCl(aq)\to FeCl_2(aq)+H_2(g)}$ 放热且 $\Delta n_g=+1>0$，恒压时一部分能量拿去推开空气做功了，所以<strong>恒容放热更多</strong>（$|Q_V|>|Q_p|$，不要因为 $Q_p = Q_V + RT$ 看着大就以为恒压放热多，因为它们都是负数！）。</li>
            <li><strong>量热器符号相反</strong>：弹式量热计里水/量热器吸热升温（正），说明反应是<strong>放热</strong>（$Q_{\text{反应}} = -Q_{\text{量热器}} < 0$）。</li>
          </ul>`,
          figures: [
            { src: "../配图/3.1_恒压反应热.png", caption: "3.1 p.51 恒压反应热推导" }
          ],
          quizIds: ["q-ch3-05", "q-ch3-06"]
        },
        {
          id: "t-31-hess",
          title: "盖斯定律与标准摩尔生成焓（参考态单质排雷）",
          priority: "must",
          pages: "3.1 p.58–75",
          plainHtml: R`<p><strong>盖斯定律</strong>就是“爬山不管走哪条路，海拔变化一样”：把已知反应像解二元一次方程一样加加减减、倒过来、乘倍数，凑出目标反应，对应的 $\Delta H$ 照做一样的加减乘除就行。</p>
          <p><strong>标准摩尔生成焓 $\Delta_f H_m^\ominus$</strong> 就是给所有化合物定一个统一的“海平面”——把自然界最常见/表规定的<strong>参考态单质</strong>定为 0（海平面），生成 1 mol 某化合物爬了多高，就是它的 $\Delta_f H_m^\ominus$。于是任何反应焓 = <strong>产物海拔总和 − 反应物海拔总和</strong>！</p>`,
          teacher: [
            {
              time: "2026-10-28 89:35–92:37",
              tag: "🟠 物态陷阱",
              text: R`特别提醒 $\mathrm{H_2(g)+I_2(g)\to 2HI(g)}$ 中 $\mathrm{I_2}$ 是<strong>气态</strong>，不能当成零生成焓参考态 $\mathrm{I_2(s)}$ 乱代！`
            },
            {
              time: "2026-10-28 109:29–113:47",
              tag: "🔴 必背参考态 + 除系数",
              text: R`本课数据表约定<strong>白磷</strong>（不是红磷）生成焓为 0；由 $2\mathrm{Ag+Cl_2\to 2AgCl}$（$-254\,\mathrm{kJ}$）反推 $\Delta_f H_m^\ominus(\mathrm{AgCl})$ <strong>必须除以 2 得 $-127\,\mathrm{kJ/mol}$</strong>！`
            }
          ],
          methodHtml: R`<p><strong>必须背死的“零生成焓”参考态单质（$\Delta_f H_m^\ominus=0, \Delta_f G_m^\ominus=0$，但 $S_m^\ominus\ne 0$！）：</strong></p>
          <ul>
            <li>气态：$\mathrm{H_2(g), N_2(g), O_2(g), F_2(g), Cl_2(g)}$（注意 $\mathrm{O_3}$ 不是 0！）</li>
            <li>液态：$\mathrm{Br_2(l), Hg(l)}$（$\mathrm{Br_2(g)}$ 不是 0！）</li>
            <li>固态：$\mathrm{I_2(s)}$、$\mathrm{C(\text{石墨})}$（金刚石不是 0）、<strong>$\mathrm{S(\text{正交/斜方硫})}$</strong>、<strong>$\mathrm{P(\text{白磷})}$</strong></li>
          </ul>
          <p><strong>反应焓公式：</strong>$$\Delta_r H_m^\ominus = \sum_{\text{产物}} |\nu|\Delta_f H_m^\ominus - \sum_{\text{反应物}} |\nu|\Delta_f H_m^\ominus$$
          <em>防错口诀：要么全都用“产物减反应物”（系数全取正），要么全用“$\sum\nu_B\Delta_f H_{m,B}^\ominus$”（反应物系数取负），绝不要混用导致负负得正！</em></p>`,
          trapsHtml: R`<ul>
            <li><strong>课件笔误勘误（3.1 p.69）</strong>：课件把 298.15 K 硫的参考态错印成“单斜硫”，<strong>正确为正交硫（斜方硫）</strong>！</li>
            <li><strong>生成焓定义的两个卡点</strong>：① 反应物必须是<strong>参考态单质</strong>（不能是离子或气态碘）；② 生成物必须是 <strong>1 mol</strong>（生成 2 mol 记得除以 2！）。</li>
          </ul>`,
          figures: [
            { src: "../配图/3.1_Hess定律.png", caption: "3.1 p.63 盖斯定律双路径示意" }
          ],
          quizIds: ["q-ch3-07"]
        }
      ]
    },
    {
      id: "sec-3-2",
      chapter: "ch3",
      shortTitle: "3.2 熵与吉布斯自由能",
      title: "3.2 熵增加与吉布斯自由能减少（课件正文 3.3）",
      summary: "核心就回答一个问题：“在给定的温度和浓度/压力下，这个反应到底往哪边自发走？”转向温度 T* 和相对分压商是必考大题！",
      pptLabel: "3.2 课件（58页+2页补充题）",
      replayLabel: "11-04 全讲 & 11-11 前半",
      topics: [
        {
          id: "t-32-entropy",
          title: "自发性、熵 S、第三定律与“两个可逆”终极辨析",
          priority: "high",
          pages: "3.2 p.3–29",
          plainHtml: R`<p><strong>熵 $S$</strong> 用最直白的人话讲，就是<strong>“乱的程度”</strong>（微观状态数越多越乱，$S=k_B\ln\Omega$）：气体满屋乱飞最乱，液体其次，固体乖乖排队最整齐——所以同物质<strong>气 &gt; 液 &gt; 固</strong>。</p>
          <p><strong>为什么水能结冰（体系变整齐、$\Delta S_{\text{体系}}<0$）还不违背熵增定律？</strong>因为熵增定律管的是<strong>孤立体系（体系 + 环境总和）</strong>！水结冰放热把冷空气烤乱了，$\Delta S_{\text{环境}}$ 增得更多，加起来总熵还是增的。</p>
          <p><strong>两个“可逆”千万别混：</strong></p>
          <ul>
            <li><strong>化学可逆反应（$\rightleftharpoons$）</strong>：只是说正逆都能发生；但还没平衡时自发往平衡冲的过程，是<strong>热力学不可逆</strong>的！</li>
            <li><strong>热力学可逆过程</strong>：慢到无限接近平衡、毫无能量摩擦浪费的理想极限（$\Delta S_{\text{总}}=0$）。</li>
          </ul>`,
          teacher: [
            {
              time: "2026-11-04 49:35–49:59",
              tag: "🟠 现场纠偏",
              text: R`纠正 3.2 p.23 幻灯片把不同压力下 $\mathrm{O_2}$ 的熵全标成了 $S_m^\ominus$，明确不同压力下应讲实际摩尔熵 $S_m$（压力升高、体积变小，气体熵变小）。`
            }
          ],
          methodHtml: R`<p><strong>比大小 3 步秒杀标准摩尔熵 $S_m^\ominus$：</strong></p>
          <ol>
            <li>先看<strong>物态</strong>：气 &gt; 液 &gt; 固（跨相无脑比物态！）。</li>
            <li>同物态看<strong>原子数/结构复杂度</strong>：$\mathrm{MgSO_4 > MgCO_3 > MgF_2 > MgO}$。</li>
            <li>结构类似看<strong>摩尔质量</strong>：$\mathrm{I_2(g) > Cl_2(g) > Ne(g)}$。</li>
          </ol>
          <p><strong>记住 298 K 单质三连对比（年年考判断！）：</strong>参考态单质在 298.15 K 时 $\Delta_f H_m^\ominus = 0$、$\Delta_f G_m^\ominus = 0$，但 <strong>$S_m^\ominus > 0$（绝不为 0！）</strong>。只有<strong>纯物质完美晶体在 $0\,\mathrm{K}$</strong> 时熵才为 0（热力学第三定律）。</p>`,
          trapsHtml: R`<ul>
            <li><strong>自发 ≠ 快，也不等于“不需要点火”！</strong>木头燃烧需要火柴点一下，但热力学上依然是自发反应。</li>
            <li><strong>别乱用 $\Delta S = Q/T$</strong>：只有<strong>等温可逆参考路径</strong>才能用 $Q_{\text{rev}}/T$；理想气体绝热自由膨胀 $Q=0$，但体积变大了，$\Delta S = nR\ln(V_2/V_1) > 0$！</li>
          </ul>`,
          figures: [
            { src: "../配图/Look_1104_028_熵的特性.jpg", caption: "11-04 课堂：熵的特性与玻尔兹曼公式" }
          ],
          quizIds: ["q-ch3-08", "q-ch3-09"]
        },
        {
          id: "t-32-gibbs",
          title: "吉布斯自由能四象限与转向温度 T*（必考大题！）",
          priority: "must",
          pages: "3.2 p.34–44, 49–50",
          plainHtml: R`<p>化学反应其实在打一场拔河比赛：一方面自然界喜欢<strong>放热省能量</strong>（$\Delta H < 0$），另一方面喜欢<strong>越乱越自由</strong>（$\Delta S > 0$）。</p>
          <p><strong>吉布斯自由能 $\Delta G = \Delta H - T\Delta S$ 就是总裁判！</strong>温度 $T$ 是给“熵（自由度）”加权的系数：低温时能量 $\Delta H$ 说了算，高温时熵 $T\Delta S$ 说了算。只要总账 $\Delta G < 0$，反应就往正方向自发冲！</p>`,
          teacher: [
            {
              time: "2026-11-04 77:31–79:57 & 116:33–117:09",
              tag: "🔴 特别容易出题 + 扣分警告！",
              text: R`老师明说<strong>转向温度特别容易出题</strong>（常先让你算某温度 $\Delta G^\ominus$，再问什么温度下反应转向）。而且<strong>明确警告：算完 $T_*$ 不等号写反也会扣分！</strong>拿不准就随便代一个比 $T_*$ 大的数回去验算。`
            },
            {
              time: "2026-11-04 68:20–71:51",
              tag: "🟠 判据条件扣分点",
              text: R`用 $\Delta G$ 正负直接判方向必须同时满足：<strong>封闭体系、恒温、恒压、不做非体积功（$W'=0$）</strong>。孤立体系不能用 $\Delta G$ 判！`
            },
            {
              time: "2026-11-04 87:27–89:24",
              tag: "🟠 单位红线",
              text: R`算 $\mathrm{Ag_2O}$ 变温题反复强调：$200^\circ\mathrm{C}\to 473.15\,\mathrm{K}$，$\Delta S$ 的 $\mathrm{J}$ 必须除以 1000 变 $\mathrm{kJ}$！`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>$\Delta_r H_m^\ominus$</th><th>$\Delta_r S_m^\ominus$</th><th>人话拔河结果</th><th>正向自发温区</th></tr></thead>
            <tbody>
              <tr><td>$&lt;0$（放热）</td><td>$&gt;0$（熵增）</td><td>两边全帮忙，闭眼赢</td><td><strong>任何温度都自发</strong></td></tr>
              <tr><td>$&gt;0$（吸热）</td><td>$&lt;0$（熵减）</td><td>两边全拖后腿</td><td><strong>任何温度都不自发</strong></td></tr>
              <tr><td>$&lt;0$（放热）</td><td>$&lt;0$（熵减）</td><td>低温听放热的，高温熵减反水</td><td><strong>低温自发：$T &lt; T_*$</strong>（如合成氨、$\mathrm{CaO+SO_3}$）</td></tr>
              <tr><td>$&gt;0$（吸热）</td><td>$&gt;0$（熵增）</td><td>高温熵增发力反超</td><td><strong>高温自发：$T &gt; T_*$</strong>（如 $\mathrm{CaCO_3、Ag_2O}$ 分解）</td></tr>
            </tbody>
          </table>
          <p><strong>转向温度大题 5 步拿满分模板：</strong></p>
          <ol>
            <li>表值算 $\Delta_r H_m^\ominus$（$\mathrm{kJ/mol}$）和 $\Delta_r S_m^\ominus$（$\mathrm{J/(mol\cdot K)}$）。</li>
            <li><strong>先除以 1000！</strong>把 $\Delta_r S_m^\ominus$ 变成 $\mathrm{kJ/(mol\cdot K)}$；温度全换成 $\mathrm{K}$。</li>
            <li>代 $\Delta_r G_m^\ominus(T) = \Delta_r H_m^\ominus - T\cdot(\Delta_r S_m^\ominus/1000)$ 算指定温度值并判方向。</li>
            <li>令 $\Delta_r G_m^\ominus = 0 \implies T_* = \dfrac{\Delta_r H_m^\ominus}{\Delta_r S_m^\ominus/1000}$（单位 $\mathrm{K}$，问 $^\circ\mathrm{C}$ 再减 273.15）。</li>
            <li><strong>书面写全不等号</strong>（如 $T < 2144\,\mathrm{K}$ 正向自发），并用刚算过的温度反验证一遍正负号！</li>
          </ol>`,
          trapsHtml: R`<ul>
            <li><strong>课件数据勘误（3.2 p.44 & p.53）</strong>：p.44 $\mathrm{Ag_2O}$ 常温应为 <strong>$+21.66\,\mathrm{kJ/mol}$</strong>（课件错印 21.92）；p.53 甲醇题漏写甲烷生成焓负号，修正后 $\Delta H^\ominus=+163.8\,\mathrm{kJ/mol}, \Delta S^\ominus=+162.0\,\mathrm{J/(mol\cdot K)}, T_*\approx 1011\,\mathrm{K}$。</li>
            <li><strong>大坑</strong>：变温题（比如 373 K）就算题表给了 298 K 的 $\Delta_f G_m^\ominus$，<strong>绝对不能拿来直接求和！</strong>必须用 $\Delta H^\ominus - T\Delta S^\ominus$！</li>
          </ul>`,
          figures: [
            { src: "../配图/Look_1104_072_方向与温度.jpg", caption: "11-04 课堂：ΔG-T 四象限与转向温度" }
          ],
          quizIds: ["q-ch3-10", "q-ch3-11", "q-ch3-12"]
        },
        {
          id: "t-32-nonstd",
          title: "非标准态方向判据：范特霍夫等温式（每年必犯错！）",
          priority: "must",
          pages: "3.2 p.45–48, 55",
          plainHtml: R`<p>$\Delta_r G_m^\ominus$ 只是“大家都按 100 kPa、1 mol/L 排排站”时的裁判结果。可现实中气体分压常常只有几十帕（比如空气里 $\mathrm{CO_2}$ 只有 30 Pa）！</p>
          <p>所以必须加一个<strong>现实浓度/压力修正项 $RT\ln J$</strong>：$$\Delta_r G_m(T) = \Delta_r G_m^\ominus(T) + RT\ln J$$
          产物分压极小时 $J \ll 1 \implies \ln J$ 是个大负数，能把本来标态不自发的反应<strong>生生拉成自发</strong>！（比如 850 K 标态 $\mathrm{CaCO_3}$ 不分解，但在 30 Pa 低 $\mathrm{CO_2}$ 空气里 $\Delta_r G_m = -1.36\,\mathrm{kJ/mol} < 0$，反而自发分解了！）</p>`,
          teacher: [
            {
              time: "2026-11-04 93:26–94:23 & 100:50–102:38",
              tag: "🔴 老师点名：每一年都有人犯错！",
              text: R`相对分压商 $p_i / p^\ominus$ 是<strong>每年必踩大坑</strong>：① 必须统一单位（30 Pa 除以 $10^5$ Pa = $3.0\times 10^{-4}$，绝不能 30/100！）；② 给体积分数/摩尔分数必须先算 $p_i = x_i p_{\text{总}}$ 再除以 $100\,\mathrm{kPa}$！`
            },
            {
              time: "2026-11-11 23:41–31:31",
              tag: "🟠 固定三步序",
              text: R`拿到多条件大题按固定顺序：<strong>先看温度 → 再看标态/实际组成 → 选公式算 $\Delta_r G_m$ 判方向</strong>。`
            }
          ],
          methodHtml: R`<p><strong>反应商 $J$ 怎么写绝对不错：</strong></p>
          <ul>
            <li>气体：写 $(p_i / p^\ominus)^{\nu_i}$，其中 $p^\ominus = 100\,\mathrm{kPa} = 10^5\,\mathrm{Pa}$；</li>
            <li>稀溶液溶质：写 $(c_i / c^\ominus)^{\nu_i}$，其中 $c^\ominus = 1\,\mathrm{mol\cdot L^{-1}}$；</li>
            <li><strong>纯固体、纯液体、大量溶剂：活度为 1，不写进 $J$！</strong>（但算 $\Delta H, \Delta S$ 时必须照算！）</li>
            <li>体积分数 $0.03\%$ = <strong>$0.0003 = 3.0\times 10^{-4}$</strong>（千万别手抖写成 $0.03$！）。</li>
            <li>$R$ 记得用 <strong>$0.008314\,\mathrm{kJ/(mol\cdot K)}$</strong> 来跟 $\Delta_r G_m^\ominus$（$\mathrm{kJ/mol}$）相加！</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>课件两处严重印刷错误必须纠偏</strong>：① <strong>3.2 p.47</strong> 把标准压力印成 <code>101.93 kPa</code>（大错！正确为 <strong>$100\,\mathrm{kPa}$</strong>）；② <strong>3.2 p.55</strong> 把 $J = p/p^\ominus$ 错印成 $\ln J = p/p^\ominus$，正确算完 298 K 为 $+115.54\,\mathrm{kJ/mol}$，850 K 为 $-1.36\,\mathrm{kJ/mol}$。</li>
          </ul>`,
          quizIds: ["q-ch3-13", "q-ch3-14"]
        }
      ]
    },
    {
      id: "sec-3-3",
      chapter: "ch3",
      shortTitle: "3.3 化学平衡",
      title: "3.3 化学平衡与平衡移动（课件正文 3.4）",
      summary: "伏露露老师亲口盖章“每年必不可少、期中不考期末也考”的计算核心！掌握 ICE 三段式、惰性气体两情景、范特霍夫换温，大题稳拿满分。",
      pptLabel: "3.3 课件（42页）",
      replayLabel: "11-11 41:15–128:57",
      topics: [
        {
          id: "t-33-kj",
          title: "标准平衡常数 K° 写法、与 ΔG° 互算及多重平衡",
          priority: "must",
          pages: "3.3 p.4–23",
          plainHtml: R`<p>当反应跑到平衡态停下来（宏观不变、微观正逆一样快），实际推动力归零：$\Delta_r G_m = 0$。把此时平衡态的反应商 $J_{\text{eq}}$ 专门起个名字，就叫<strong>标准平衡常数 $K^\ominus$</strong>！</p>
          <p>把 $\Delta_r G_m = 0$ 代回 $\Delta_r G_m = \Delta_r G_m^\ominus + RT\ln J$，直接蹦出电化学和平衡通吃的神公式：
          $$\Delta_r G_m^\ominus(T) = -RT\ln K^\ominus(T),\qquad \Delta_r G_m = RT\ln\frac{J}{K^\ominus}$$
          人话判方向：<strong>当前比值 $J$ 还没涨到终点 $K^\ominus$（$J < K^\ominus$）就继续向右走；超过终点（$J > K^\ominus$）就倒车向左走！</strong></p>`,
          teacher: [
            {
              time: "2026-11-11 41:22–42:02",
              tag: "🔴 每年必不可少！",
              text: R`原话：“化学平衡也是非常重要的，这个<strong>平衡常数的计算基本上也是每年必不可少的要考</strong>。”`
            },
            {
              time: "2026-11-18 10:20–10:42",
              tag: "🔴 期中不考期末也会考！",
              text: R`原话：“$K$ 的算式或者 $J$ 的表达式写法，基本上是每年考试，就算期中不考期末也会考，期末不考期中也会考。”`
            }
          ],
          methodHtml: R`<p><strong>多重平衡口诀（同温度下，对应盖斯定律的指数版）：</strong></p>
          <ul>
            <li>两方程<strong>相加</strong> $\implies K^\ominus$ <strong>相乘</strong>（$K_1^\ominus K_2^\ominus$）；</li>
            <li>两方程<strong>相减</strong> $\implies K^\ominus$ <strong>相除</strong>（$K_1^\ominus / K_2^\ominus$）；</li>
            <li>方程<strong>倒写</strong> $\implies K^\ominus$ <strong>取倒数</strong>（$1/K^\ominus$）；</li>
            <li>方程整体<strong>乘以 $n$</strong> $\implies K^\ominus$ <strong>变 $n$ 次方</strong>（$(K^\ominus)^n$）。</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>平衡时为 0 的是实际 $\Delta_r G_m$，绝不是 $\Delta_r G_m^\ominus$！</strong>（$\Delta_r G_m^\ominus$ 只有恰巧 $K^\ominus=1$ 时才为 0！）</li>
            <li><strong>算完 $\ln K^\ominus$ 千万别忘按 $e^x$ 取指数！</strong></li>
            <li><strong>$K^\ominus$ 无量纲，同温下只认反应本性与方程式写法</strong>——加原料、加压、充惰气、加催化剂都<strong>改不了 $K^\ominus$</strong>！</li>
          </ul>`,
          figures: [
            { src: "../配图/Look_1111_044_平衡与反应进度.jpg", caption: "11-11 课堂：G-ξ 曲线与最低点平衡" },
            { src: "../配图/Look_1111_064_平衡常数与方程.jpg", caption: "11-11 课堂：方程式变换与 K° 关系" }
          ],
          quizIds: ["q-ch3-15"]
        },
        {
          id: "t-33-ice",
          title: "ICE 三段式、平衡分压、转化率与多相临界通入量",
          priority: "must",
          pages: "3.3 p.17–18, 24, 31, 41–42",
          plainHtml: R`<p>做气体平衡大题只有一个套路：<strong>画“初始—变化—平衡”三行表（ICE）</strong>，算出平衡时每种气体的摩尔数 → <strong>除以平衡总摩尔数得摩尔分数 $x_i$ → 乘总压得实际分压 $p_i$ → 除以 $100\,\mathrm{kPa}$ 塞进 $K^\ominus$</strong>。</p>
          <p><strong>记住一个最容易漏的“多相固体临界题”套路</strong>：虽然固体不写进 $K^\ominus$，但如果题目问“最少通入多少 $\mathrm{CO_2}$ 才能把 $0.10\,\mathrm{mol\ MgO}$ 全部变成 $\mathrm{MgCO_3}$”，你必须算<strong>两份账</strong>：反应吃掉的 $0.10\,\mathrm{mol}$ + 气相里必须留着维持平衡分压 $p_{\mathrm{CO_2,eq}}=K^\ominus p^\ominus$ 的那一份！</p>`,
          teacher: [
            {
              time: "2026-11-11 85:54–86:23 & 126:18–128:57",
              tag: "🟠 老师点名最易错步骤",
              text: R`由平衡摩尔数换算摩尔分数 $x_i = n_i/n_{\text{总}}$ 再乘总压 $p_{\text{总}}$ 是最常丢分的环节，绝不能直接把摩尔数往 $K^\ominus$ 里代！`
            }
          ],
          methodHtml: R`<p><strong>必背 $\mathrm{N_2O_4(g)\rightleftharpoons 2NO_2(g)}$ 万能推导结论（课堂+真题反复考）：</strong></p>
          <p>初取 $1\,\mathrm{mol\ N_2O_4}$，分解率 $\alpha$，平衡量 $1-\alpha$ 与 $2\alpha$，总摩尔数 $1+\alpha$：</p>
          $$K^\ominus = \frac{4\alpha^2}{1-\alpha^2}\cdot\frac{p_{\text{总}}}{p^\ominus} \implies \alpha = \sqrt{\frac{K^\ominus}{K^\ominus + 4(p_{\text{总}}/p^\ominus)}}$$
          <p><strong>验算示范（3.3 p.41–42 $\mathrm{SO_2}$ 氧化综合题）：</strong>800 K、$p_{\text{总}}=101.325\,\mathrm{kPa}$，初投 $\mathrm{SO_2}\ 1.20\,\mathrm{mol}$、$\mathrm{O_2}\ 2.00\,\mathrm{mol}$，平衡生 $\mathrm{SO_3}\ 1.10\,\mathrm{mol}$：<br>
          ① 平衡量：$\mathrm{SO_2}=0.10,\ \mathrm{O_2}=1.45,\ \mathrm{SO_3}=1.10$，总 $n_{\text{总}}=2.65\,\mathrm{mol}$；<br>
          ② 分压乘 $101.325/2.65$ 分别得 $3.824,\ 55.442,\ 42.059\,\mathrm{kPa}$；<br>
          ③ 除以 $100\,\mathrm{kPa}$ 代入得 $K^\ominus = 218.25$（课件舍入 219），$\Delta_r G_m^\ominus = -35.82\,\mathrm{kJ/mol}$，$\alpha(\mathrm{SO_2}) = 1.10/1.20 = 91.7\%$。</p>`,
          trapsHtml: R`<ul>
            <li><strong>摩尔分数 $x_i$ vs 转化率 $\alpha$ 别串台</strong>：$x_i$ 分母是当前<strong>总摩尔数</strong>；$\alpha$ 分母是该反应物的<strong>初始投入量</strong>。</li>
            <li><strong>分数系数别漏开根号！</strong>如 $\mathrm{CuBr_2(s)\rightleftharpoons CuBr(s)+\frac{1}{2}Br_2(g)}$，$K^\ominus = \sqrt{p_{\mathrm{Br_2}}/p^\ominus}$（2025–26 计算 2 大坑！）。</li>
          </ul>`,
          figures: [
            { src: "../配图/Look_1111_086_平衡组成算例.jpg", caption: "11-11 课堂：SO2 平衡组成算例" },
            { src: "../配图/Look_1111_108_加压后的分解率.jpg", caption: "11-11 课堂：N2O4 加压分解率计算" }
          ],
          quizIds: ["q-ch3-17", "q-ch3-18", "q-ch3-20"]
        },
        {
          id: "t-33-shift",
          title: "平衡移动（充惰气大坑！）与范特霍夫等压式换温",
          priority: "must",
          pages: "3.3 p.25–38",
          plainHtml: R`<p><strong>充惰性气体（如 Ar、$\mathrm{N_2}$）到底移不移动？只问一句话：“参与反应的气体自己挤不挤（分压 $p_i=n_iRT/V$ 变没变）？”</strong></p>
          <ul>
            <li><strong>恒温恒容充惰气</strong>：房子大小 $V$ 没变，反应气体分子数 $n_i$ 没变，它俩互不理睬，反应气体分压<strong>完全不变 → 绝对不移动！</strong></li>
            <li><strong>恒温恒压充惰气</strong>：为了维持总压不变，气球必须<strong>吹大（$V$ 变大）</strong>，反应气体被稀释分压下降 → 等效于减压，向<strong>气体分子数变多</strong>的一侧移！</li>
          </ul>
          <p><strong>温度是唯一能改 $K^\ominus$ 的开关</strong>：吸热反应升温 $K^\ominus$ 变大（右移），放热反应升温 $K^\ominus$ 变小（左移）。两温度定量换算直接上<strong>范特霍夫等压式</strong>！</p>`,
          teacher: [
            {
              time: "2026-11-11 103:17–104:37",
              tag: "🔴 考试高频考法",
              text: R`老师说考试常给具体案例和条件让你判断是否移动——先辨认是<strong>压缩、恒容充惰气还是恒压充惰气</strong>，再核对 $\Delta\nu_g$ 是否为 0。`
            },
            {
              time: "2026-11-11 114:04–118:27 & 11-18 15:39–18:17",
              tag: "🔴 范特霍夫计算重点",
              text: R`称范特霍夫等压式非常重要：$\Delta_r H_m^\ominus$ 换 $\mathrm{J}$ 配 $R=8.314$，温度换 $\mathrm{K}$，算完 $\ln(K_2/K_1)$ 必须取指数！`
            }
          ],
          methodHtml: R`<p><strong>范特霍夫等压式（两温度换算 $K^\ominus$ 或反求 $\Delta_r H_m^\ominus$）：</strong></p>
          $$\ln\frac{K_2^\ominus}{K_1^\ominus} = \frac{\Delta_r H_m^\ominus}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$
          <p><strong>防写反口诀：</strong>分子是 $K_2$，括号后面就是 $-\frac{1}{T_2}$！或者验算一下：吸热（$\Delta H>0$）且升温（$T_2>T_1 \implies \frac{1}{T_1}-\frac{1}{T_2}>0$）算出 $\ln(K_2/K_1)>0 \implies K_2>K_1$，100% 不会写反！</p>
          <p><strong>工业合成氨（3.3 p.38）：</strong>$\mathrm{N_2+3H_2\rightleftharpoons 2NH_3}$（$\Delta H<0, \Delta\nu_g=-2$）→ 平衡喜欢低温高压，实际选<strong>适宜温度 + 高压（20–50 MPa，课件错印 mPa！）+ 铁催化剂</strong>（照顾速率）。</p>`,
          trapsHtml: R`<ul>
            <li><strong>2025–26 真实杀手坑（选择 14）</strong>：题目给 $\Delta_r G_m^\ominus = -232600 - 167.7T$，问升温 $K^\ominus$ 怎么变？很多人看 $T$ 增大 $\Delta G^\ominus$ 更负就错选“变大”！错！对照 $\Delta H^\ominus - T\Delta S^\ominus$ 看出 $\Delta H^\ominus = -232.6\,\mathrm{kJ/mol} < 0$（放热），升温 <strong>$K^\ominus$ 反而变小！</strong>（因为 $\ln K^\ominus = -\Delta G^\ominus/(RT) = 232600/(RT) + 167.7/R$，分母有个 $T$！）</li>
          </ul>`,
          figures: [
            { src: "../配图/Look_1111_102_平衡移动判据.jpg", caption: "11-11 课堂：平衡移动判据总图" },
            { src: "../配图/Look_1111_118_温度改变平衡常数.jpg", caption: "11-11 课堂：范特霍夫等压式" }
          ],
          quizIds: ["q-ch3-16", "q-ch3-19"]
        }
      ]
    },
    {
      id: "sec-3-4",
      chapter: "ch3",
      shortTitle: "3.4 化学反应速率",
      title: "3.4 化学反应速率（课件正文 3.5）",
      summary: "热力学说“能不能走”，动力学说“走多快”。盯死四件必考大杀器：控制变量求级数（别漏加总级数！）、k 的单位互推、机理消元、阿伦尼乌斯算 Ea 和 k。",
      pptLabel: "3.4 课件（61页）",
      replayLabel: "11-11 结尾 & 11-18 全讲",
      topics: [
        {
          id: "t-34-collision",
          title: "速率定义、有效碰撞与过渡态正逆活化能",
          priority: "high",
          pages: "3.4 p.8–23",
          plainHtml: R`<p><strong>反应速率 $v$</strong> 为了不让同一个反应按不同物质算出来好几个数，统一<strong>除以各自的计量系数</strong>（反应物加负号保证 $v>0$）：$v = -\frac{1}{a}\frac{dc_A}{dt} = +\frac{1}{d}\frac{dc_D}{dt}$。</p>
          <p><strong>有效碰撞</strong>就像两辆碰碰车想撞出火花，缺一不可两条件：① <strong>能量够大</strong>（活化分子，翻得过山头 $E_a$）；② <strong>撞击角度对</strong>（合适取向）。</p>
          <p><strong>过渡态 vs 中间体</strong>：过渡态是翻山时的<strong>山顶瞬间</strong>，根本停不住也抓不到；中间体是连绵群山中间的<strong>小山谷</strong>，先生成后消耗。</p>`,
          teacher: [
            {
              time: "2026-11-18 18:17–28:39",
              tag: "🟠 图像与概念",
              text: R`强调能量曲线横轴是<strong>反应历程</strong>（不是时间），正逆活化能都是从各自山脚爬到山顶的<strong>正能垒高度</strong>，两者之差才是反应焓：$\Delta_r H_m \approx E_{a,\text{正}} - E_{a,\text{逆}}$。`
            }
          ],
          methodHtml: R`<ul>
            <li><strong>放热反应（$\Delta_r H_m < 0$）</strong>：产物山脚更低 $\implies E_{a,\text{正}} < E_{a,\text{逆}}$。</li>
            <li><strong>吸热反应（$\Delta_r H_m > 0$）</strong>：产物山脚更高 $\implies E_{a,\text{正}} > E_{a,\text{逆}}$。</li>
            <li><strong>知二求一秒算</strong>：$\Delta_r H_m \approx E_{a,\text{正}} - E_{a,\text{逆}}$（如 25–26 填空 11：正向 $E_a=114$，$\Delta H=+113 \implies E_{a,\text{逆}}=1\,\mathrm{kJ/mol}$）。</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>高频判断题坑</strong>：① “只要碰撞能量够大就是有效碰撞”→ <strong>错</strong>（缺合适取向）；② “正逆活化能大小相等、符号相反”→ <strong>错</strong>（两者都是正值，相减才得 $\Delta H$！）。</li>
          </ul>`,
          figures: [
            { src: "../配图/Look_1111_138_有效碰撞.jpg", caption: "11-11 课堂：有效碰撞双条件" },
            { src: "../配图/逐页复习/3.4_第022页.png", caption: "3.4 p.22 正逆活化能与吸/放热能垒图" }
          ],
          quizIds: ["q-ch3-21"]
        },
        {
          id: "t-34-order",
          title: "质量作用定律、实验求级数与 k 的单位互推",
          priority: "must",
          pages: "3.4 p.25–39",
          plainHtml: R`<p><strong>基元反应</strong> = 一步直接撞出来的反应，才能按计量系数直接写指数（质量作用定律）；绝大多数总反应是<strong>多步复杂反应</strong>，浓度的指数 $m, n$ 只能<strong>靠做实验测出来或从机理推出来</strong>，可以是分数、0 甚至负数！</p>
          <p><strong>记住 $k$ 的单位怎么背最省脑子：</strong>速率 $v$ 的单位永远是 $\mathrm{mol\cdot L^{-1}\cdot s^{-1}}$，右边浓度乘了 $N$ 次方，为了凑平两边，<strong>$k$ 的单位就是 $[c]^{1-N}[t]^{-1}$</strong>（一级就是 $\mathrm{s^{-1}}$，每涨一级多乘一个 $\mathrm{L\cdot mol^{-1}}$！）。</p>`,
          teacher: [
            {
              time: "2026-11-18 34:41–37:21",
              tag: "🔴 必须先确认基元性",
              text: R`原话：“写到公式你要不会那考试基本上就写菜了……<strong>一定要先确定这个反应是基元反应</strong>才能按系数写指数！”`
            },
            {
              time: "2026-11-18 42:58–43:54 & 49:49–50:53",
              tag: "🔴 往年踩坑 + 必考判断！",
              text: R`明确说考试会给实验数据推级数，<strong>往年很多人算出 $m, n$ 却漏加总级数 $N=m+n$！</strong>并且专门提醒判断题：“指数碰巧等于总方程系数，<strong>绝不能证明它是基元反应！</strong>”`
            },
            {
              time: "2026-11-18 54:01–55:44",
              tag: "🔴 经常考互推！",
              text: R`原话：“这个经常考察，给级数写 $k$ 的单位，或者反过来给你 $k$ 的单位倒推总级数！”`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>总级数 $N$</th><th>$k$ 的单位（时间单位 s，换 min 同理）</th><th>速记锚点</th></tr></thead>
            <tbody>
              <tr><td>$0$</td><td>$\mathrm{mol\cdot L^{-1}\cdot s^{-1}}$</td><td>和速率 $v$ 一模一样</td></tr>
              <tr><td>$1$</td><td>$\mathrm{s^{-1}}$</td><td>最简洁，半衰期与初浓度无关</td></tr>
              <tr><td>$2$</td><td>$\mathrm{L\cdot mol^{-1}\cdot s^{-1}}$</td><td>常见二级实验大题</td></tr>
              <tr><td>$3$</td><td>$\mathrm{L^2\cdot mol^{-2}\cdot s^{-1}}$</td><td>注意平方别漏</td></tr>
              <tr><td>$5/2$</td><td>$\mathrm{L^{3/2}\cdot mol^{-3/2}\cdot s^{-1}}$</td><td>三步机理常见分数级数</td></tr>
            </tbody>
          </table>
          <p><strong>控制变量实验表 5 步拿满分：</strong>① 设 $v=k c_A^m c_B^n$；② 找 B 不变的两组算 $m=\frac{\ln(v_2/v_1)}{\ln(c_{A2}/c_{A1})}$；③ 同理算 $n$；④ <strong>另起一行写清总级数 $N=m+n$</strong>；⑤ 代第一组求 $k$ 并核对单位（<strong>看清表里时间是 s 还是 min！</strong>）。</p>`,
          trapsHtml: R`<ul>
            <li><strong>反例必背</strong>：$\mathrm{H_2+I_2\to 2HI}$ 实测 $v=kc(\mathrm{H_2})c(\mathrm{I_2})$，恰等于系数，但它是多步复杂反应，<strong>不是基元反应</strong>！</li>
            <li><strong>课堂口误纠偏（3.4 p.29）</strong>：整体倍乘总方程绝不改变实验浓度指数 $m,n$，只按比例改变归一后的 $v$ 与 $k$。</li>
          </ul>`,
          figures: [
            { src: "../配图/逐页复习/3.4_第035页.png", caption: "3.4 p.35 k 的单位推导" },
            { src: "../配图/逐页复习/3.4_第038页.png", caption: "3.4 p.38 控制变量实验表" }
          ],
          quizIds: ["q-ch3-22", "q-ch3-23"]
        },
        {
          id: "t-34-mech",
          title: "多步机理推导速率方程（慢步定速 + 快平衡消元）",
          priority: "must",
          pages: "3.4 p.40",
          plainHtml: R`<p>整条流水线的产出速度，取决于<strong>最慢的那个卡脖子工人（决速步 / 慢步骤）</strong>！</p>
          <p>但慢步骤里往往出现一个外面看不见的“半成品”（<strong>中间体</strong>），题目只认总反应的原料浓度。怎么办？去前面那步<strong>快速平衡</strong>里，用平衡常数 $K_1$ 把这个半成品解出来，塞回慢步骤里消掉就搞定了！</p>`,
          teacher: [
            {
              time: "2026-11-18 62:04–70:17",
              tag: "🔴 考试变形预告！",
              text: R`原话：“如果这道题变一变，变成<strong>三步的</strong>，可能不只出现 $K_1$，还会出现 $K_2, K_3$，但逻辑完全一样——<strong>最终速率表达式里只能剩总反应的反应物，不能留中间体！</strong>”`
            }
          ],
          methodHtml: R`<p><strong>三步机理真题实战（2023–24 简答 4，光气合成 $\mathrm{CO+Cl_2\to COCl_2}$）：</strong></p>
          <ol>
            <li>(1) $\mathrm{Cl_2\rightleftharpoons 2Cl\cdot}$（快平衡 $K_1$）$\implies c(\mathrm{Cl\cdot}) = \sqrt{K_1 c(\mathrm{Cl_2})}$；</li>
            <li>(2) $\mathrm{Cl\cdot + CO\rightleftharpoons COCl\cdot}$（快平衡 $K_2$）$\implies c(\mathrm{COCl\cdot}) = K_2 c(\mathrm{Cl\cdot})c(\mathrm{CO})$；</li>
            <li>(3) $\mathrm{COCl\cdot + Cl_2\to COCl_2 + Cl\cdot}$（<strong>慢步 $k_3$</strong>）$\implies v = k_3 c(\mathrm{COCl\cdot})c(\mathrm{Cl_2})$；</li>
            <li>逐层回代消掉 $\mathrm{COCl\cdot}$ 和 $\mathrm{Cl\cdot}$：$$v = k_3 K_2 \sqrt{K_1}\, c(\mathrm{CO})c(\mathrm{Cl_2})^{3/2} = k_{\text{表观}}\,c(\mathrm{CO})c(\mathrm{Cl_2})^{3/2}$$
            结论：对 $\mathrm{CO}$ 一级、对 $\mathrm{Cl_2}$ $3/2$ 级、<strong>总级数 $5/2$</strong>。</li>
          </ol>`,
          trapsHtml: R`<ul>
            <li><strong>压缩容器求速率倍率时，必须看慢步骤！</strong>例（3.4 p.59 题 6）：总反应 $2\mathrm{NO+2H_2}$，但慢步是 $2\mathrm{NO+H_2}$，$v=kc(\mathrm{NO})^2 c(\mathrm{H_2})$；容积减半浓度全翻倍，速率变 $2^2\times 2 = \mathbf{8}$ 倍，不是按总方程算的 16 倍！</li>
          </ul>`,
          figures: [
            { src: "../配图/逐页复习/3.4_第040页.png", caption: "3.4 p.40 慢步骤+快平衡消中间体" }
          ],
          quizIds: ["q-ch3-25"]
        },
        {
          id: "t-34-arrhenius",
          title: "阿伦尼乌斯方程、升温反常、催化剂 + 旧卷防偷袭补丁",
          priority: "must",
          pages: "3.4 p.41–56",
          plainHtml: R`<p><strong>为什么一升温反应快那么多？</strong>并不是因为分子撞得猛了多少（升温 10℃ 平均动能才涨 3%），而是高能尾部<strong>“翻得过门槛的活化分子比例”暴增</strong>！</p>
          <p><strong>谁对升温最敏感？</strong>门槛（$E_a$）越高、原本温度越低的反应，升温时相对倍率涨得越夸张（就像考 40 分提分到 80 分翻了一倍，比 90 分提到 95 分倍率大得多）。</p>
          <p><strong>催化剂是什么？</strong>它不是站旁边喊加油的拉拉队，而是<strong>亲自下场挖隧道（参与反应、改变途径、降低正逆 $E_a$、跑完一圈完好吐出来）</strong>！它只管加速到达终点，<strong>绝不改变终点的位置（$\Delta G$ 和 $K^\ominus$ 不变）</strong>。</p>`,
          teacher: [
            {
              time: "2026-11-18 73:43–76:38",
              tag: "🟠 判断选择常考图像",
              text: R`$\ln k$–$1/T$ 直线：<strong>横轴 $1/T$ 越往右温度越低！</strong>斜率 $= -E_a/R$，越陡活化能越大。`
            },
            {
              time: "2026-11-18 84:35–90:17",
              tag: "🔴 老师亲口点名：往年考过原题！",
              text: R`讲 3.4 p.49（10℃ 和 60℃ 的 $k$ 求 $E_a$ 再求 30℃ 的 $k$）原话：“有一年考过的题目了，真题还不赶紧练一下！”强调温度换 $\mathrm{K}$、$E_a$ 换 $\mathrm{J}$、算完 $\ln$ 取指数，<strong>必须算出最终数字！</strong>`
            },
            {
              time: "2026-11-18 90:17–93:08",
              tag: "🔴 必考判断题！",
              text: R`明确给出原句：“<strong>反应速率一定随温度升高而增大</strong>”应<strong>判错</strong>！反例：① $\mathrm{2NO+O_2\to 2NO_2}$（前置放热平衡升温使中间体减少）；② 酶高温变性失活。`
            }
          ],
          methodHtml: R`<p><strong>阿伦尼乌斯两温度核心式：</strong>$$\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) \implies k_3 = k_1\exp\!\left[\frac{E_a}{R}\left(\frac{1}{T_1}-\frac{1}{T_3}\right)\right]$$
          <em>计算器避坑：算完 $e^x$ 别忘乘回 $k_1$；“速率增加 1 倍” = 变为原来的 <strong>2 倍</strong>！</em></p>
          <p><strong>🛡️ 10 分钟防偷袭补丁（现行 PPT 没细讲，但 21–26 往年卷真考过！）：</strong></p>
          <table class="nice-table">
            <thead><tr><th>补丁模块</th><th>直接背公式</th><th>秒杀信号</th></tr></thead>
            <tbody>
              <tr><td><strong>一级半衰期</strong></td><td>$\ln\dfrac{c_0}{c}=k_c t$，$t_{1/2}=\dfrac{\ln 2}{k_c}\approx\dfrac{0.693}{k_c}$</td><td>见到<strong>“半衰期与初浓度无关”</strong>秒判一级！且 $k_2/k_1 = t_{1/2,1}/t_{1/2,2}$</td></tr>
              <tr><td><strong>二级半衰期</strong></td><td>$\dfrac{1}{c}-\dfrac{1}{c_0}=k_c t$，$t_{1/2}=\dfrac{1}{k_c c_0}$</td><td>注意：速率降半时 $c=c_0/\sqrt{2}$，所需时间 $t=(\sqrt{2}-1)t_{1/2}$</td></tr>
              <tr><td><strong>饱和蒸气压求 $\Delta_f G_m^\ominus$</strong></td><td>$\mathrm{H_2O(l)\rightleftharpoons H_2O(g)}$，$K^\ominus = p_{\text{sat}}/p^\ominus$</td><td>算 $\Delta_{\text{vap}}G_m^\ominus=-RT\ln(p_{\text{sat}}/100)$，再加上 $\Delta_f G_m^\ominus[\mathrm{H_2O(l)}]$</td></tr>
            </tbody>
          </table>`,
          trapsHtml: R`<ul>
            <li><strong>角色区分</strong>：<strong>催化剂</strong> = 先消耗、后再生；<strong>中间体</strong> = 先生成、后消耗；<strong>自催化</strong> = 产物催化自身（如 $\mathrm{Mn^{2+}}$ 催化高锰酸钾氧化草酸）。</li>
            <li><strong>同温比较快慢 vs 比较升温倍率别搞反</strong>：同温 $A$ 相近时 <strong>$E_a$ 越小越快</strong>；但升高同样温度时，<strong>$E_a$ 越大、初温越低，相对倍率 $k_2/k_1$ 越大</strong>！</li>
          </ul>`,
          figures: [
            { src: "../配图/逐页复习/3.4_第049页.png", caption: "3.4 p.49 老师点名往年真题原页" },
            { src: "../配图/逐页复习/3.4_第054页.png", caption: "3.4 p.54 催化剂改变途径与能垒" }
          ],
          quizIds: ["q-ch3-24", "q-ch3-26"]
        }
      ]
    }
  );
})();
