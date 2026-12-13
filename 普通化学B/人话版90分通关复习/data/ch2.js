(function () {
  const R = String.raw;
  window.CHEM_DATA.sections.push(
    {
      id: "sec-2-1",
      chapter: "ch2",
      shortTitle: "2.1 原子结构与周期律",
      title: "2.1 原子结构与元素周期律",
      summary: "不考解薛定谔方程，但判断/选择题狂出概念边界！死磕单电子陷阱、四个量子数、d 轨道辨图、过渡金属失电子序、镧系收缩和 I1/A1 例外简答。",
      pptLabel: "2.1 主课件（113页）+ 补充习题（9页）",
      replayLabel: "09-16、09-23、09-30 前半",
      topics: [
        {
          id: "t-21-quantum",
          title: "单电子 vs 多电子能级陷阱、波函数辨图与四个量子数",
          priority: "must",
          pages: "2.1 主 p.35–68",
          plainHtml: R`<p><strong>第一条保命直觉（救你躲开 2023–24 真题坑！）</strong>：原子的轨道谁高谁低，先看它肚子里有几个电子！</p>
          <ul>
            <li><strong>单电子体系（$\mathrm{H、He^+、Li^{2+}}$）</strong>：没人抢戏、没有屏蔽效应，<strong>能量只看主量子数 $n$</strong>！所以氢原子里 $E_{3s}=E_{3p}=E_{3d} < E_{4s}$！</li>
            <li><strong>多电子原子</strong>：内层电子挡视线（屏蔽），外层 $s$ 电子能往里钻（钻穿），能量才同时看 $n$ 和 $l$，变成 $E_{3p} < E_{4s} < E_{3d}$！</li>
          </ul>
          <p><strong>波函数 $\psi$ vs 电子云 $|\psi|^2$ 一句话分清</strong>：$\psi$（原子轨道）是空间数学函数，图上的 <code>+</code>/<code>-</code> 只是<strong>波的相位正负，绝不是电荷</strong>；平方变成 $|\psi|^2$（电子云）后全是正数，<strong>没有正负号、长得更“瘦”</strong>！</p>`,
          teacher: [
            {
              time: "2026-09-16 01:48:30 & 02:17:44",
              tag: "🔴 明确排除 & 必考题型",
              text: R`<strong>明确不考解薛定谔方程！</strong>但<strong>四量子数合法性检查</strong>和“最多能装几个电子”是老师亲点“很容易考的考点”！`
            },
            {
              time: "2026-09-23 10:48–11:42 & 49:57–51:05",
              tag: "🔴 强调无数遍！单电子陷阱",
              text: R`老师原话：“一再强调、考试最喜欢考、强调了无数遍——能量只由 $n$ 决定前提必须是<strong>单电子体系</strong>（H、$\mathrm{He^+}$、$\mathrm{Li^{2+}}$）！”`
            },
            {
              time: "2026-09-23 13:36–14:55",
              tag: "🟠 读图题预告",
              text: R`“比较容易考察直接给一张图，让你认出是哪一个 <strong>d 轨道</strong>（最复杂只考到 d 轨道）。”`
            }
          ],
          methodHtml: R`<p><strong>1. 四量子数 4 步秒检口诀：“一正、二小、三夹、四半”</strong></p>
          <ul>
            <li>$n = 1,2,3\dots$（正整数，定电子层）；</li>
            <li>$l = 0,1,\dots,n-1$（必须 $l < n$；$0,1,2,3 \leftrightarrow s,p,d,f$）；</li>
            <li>$m_l = -l\dots 0 \dots +l$（必须 $|m_l| \le l$）；</li>
            <li>$m_s = +\frac{1}{2}$ 或 $-\frac{1}{2}$（出现 $0, \pm 1, 2$ 直接枪毙！）。</li>
          </ul>
          <p><strong>2. 5 个 d 轨道 3 秒辨图</strong>：$d_{xy}, d_{xz}, d_{yz}$ 四瓣伸向<strong>两轴之间（45°）</strong>；$d_{x^2-y^2}$ 四瓣<strong>直接压在 $x, y$ 轴上</strong>；$d_{z^2}$ 沿 $z$ 轴两瓣 + 中间一圈<strong>呼啦圈</strong>。再看有没有 <code>+</code>/<code>-</code> 号：有号 = 轨道图 $Y$，无号偏瘦 = 电子云图 $|Y|^2$！</p>
          <p><strong>3. 容量速查</strong>：定 $n$ 有 $n^2$ 个轨道、最多 $2n^2$ 电子；定 $(n,l)$ 有 $2l+1$ 个轨道；<strong>定 $(n,l,m_l)$ 确定 1 个原子轨道</strong>（最多 2 电子）；<strong>定 4 个量子数确定 1 个单电子状态</strong>（最多 1 电子）。</p>`,
          trapsHtml: R`<ul>
            <li><strong>🔥 重大纠偏（2023–24 真题判断 3）</strong>：原卷写的是“基态<strong>氢</strong>原子中 $E_{3d}>E_{4s}>E_{3p}$”，之前旧网页误当多电子判了对！氢原子是单电子，$E_{4s}>E_{3d}=E_{3p}$，<strong>必须判错（×）！</strong></li>
            <li><strong>三大经典判断坑</strong>：① 玻尔半径 $52.9\,\mathrm{pm}$ 是径向分布 $D(r)$ 最大值（最概然半径），<strong>不是</strong>电子固定绕这个球面转！② 氢 1s 在核处 $|\psi|^2$ 最大，但 $D(0)=0$；③ 2.1 p.53 课件把 <code>m=-2..+2</code> 印成了 <code>l=-2..+2</code>，注意纠偏！</li>
          </ul>`,
          figures: [
            { src: "../配图/2.1_轨道形状.png", caption: "2.1 p.62 轨道图(有相位) vs 电子云图(瘦且无号)" },
            { src: "../配图/2.1_径向分布.png", caption: "2.1 p.67 径向分布曲线与 52.9 pm 最概然半径" },
            { src: "../期中复习/2.1原图/主063.jpg", caption: "2.1 p.63 五个 d 轨道辨图必背对照" }
          ],
          quizIds: ["q-ch2-01", "q-ch2-03", "q-ch2-04", "q-ch2-05"]
        },
        {
          id: "t-21-config",
          title: "Slater 屏蔽规则、电子排布例外与过渡金属离子",
          priority: "must",
          pages: "2.1 主 p.69–102",
          plainHtml: R`<p><strong>屏蔽与钻穿</strong>用教室听课一秒秒懂：前排同学（内层电子）挡住黑板（核电荷）叫<strong>屏蔽效应</strong>；后排高个子 $ns$ 电子时不时伸头钻到前排看黑板叫<strong>钻穿效应</strong>（同层钻穿 $ns > np > nd > nf$，所以能级 $E_{ns} < E_{np} < E_{nd} < E_{nf}$）。</p>
          <p><strong>过渡金属排布三条生死线：填充顺序 ≠ 书写顺序 ≠ 失电子顺序！</strong>画草稿按能级交错先填 $4s$ 再填 $3d$；抄到卷子上必须按层排写 <code>3d^x 4s^y</code>；<strong>变成阳离子时，永远先剥掉最外面的 $4s$，再剥 $3d$！</strong></p>`,
          teacher: [
            {
              time: "2026-09-23 88:36–92:04 & 09-30 09:24–10:41",
              tag: "🔴 非常非常经典的必考题型！",
              text: R`老师强调<strong>屏蔽与钻穿是考得最多的重点</strong>；“给零星电子排布信息反推元素符号、周期、族、区”肯定会考，而且<strong>卷面不给原子序数</strong>，务必背熟前 30 号！`
            }
          ],
          methodHtml: R`<p><strong>1. 本课简化 Slater 屏蔽常数 $\sigma$（针对 $ns, np$ 电子）：</strong></p>
          <ul>
            <li><strong>先扣掉被考察电子自己！</strong>同层 $(ns, np)$ 其他电子每个 <strong>$0.35$</strong>（1s 同组另一电子 $0.30$）；</li>
            <li>次内层 $(n-1)$ 每个 <strong>$0.85$</strong>；更内层 $(\le n-2)$ 每个 <strong>$1.00$</strong>；外层为 $0$。</li>
            <li>算有效核电荷：$Z^* = Z - \sigma$（例：O 的 2p 电子 $\sigma = 5\times 0.35 + 2\times 0.85 = 3.45 \implies Z^* = 4.55 > \mathrm{N}$ 的 $3.90$）。</li>
          </ul>
          <p><strong>2. 必须闭眼写出的高频原子/离子构型（直通配合物与极化！）：</strong></p>
          <table class="nice-table">
            <thead><tr><th>元素</th><th>基态原子</th><th>高频离子与关键特征</th></tr></thead>
            <tbody>
              <tr><td>$\mathrm{Cr}$ (24)</td><td>$[\mathrm{Ar}]3d^54s^1$（例外！）</td><td><strong>基态有 6 个未成对电子！</strong>$\mathrm{Cr^+:3d^5}$；$\mathrm{Cr^{3+}:3d^3}$</td></tr>
              <tr><td>$\mathrm{Mn}$ (25) / $\mathrm{Fe}$ (26)</td><td>$3d^54s^2$ / $3d^64s^2$</td><td>$\mathrm{Mn^{2+}:3d^5}$；$\mathrm{Fe^{2+}:3d^6}$；$\mathrm{Fe^{3+}:3d^5}$</td></tr>
              <tr><td>$\mathrm{Co}$ (27) / $\mathrm{Ni}$ (28)</td><td>$3d^74s^2$ / $3d^84s^2$</td><td>$\mathrm{Co^{3+}:3d^6}$；$\mathrm{Ni^{2+}:3d^8}$；$\mathrm{Ni(0)}$ 成键重排 $3d^{10}$</td></tr>
              <tr><td>$\mathrm{Cu}$ (29) / $\mathrm{Ag}$ (47)</td><td>$3d^{10}4s^1$ / $4d^{10}5s^1$（例外！）</td><td>$\mathrm{Cu^+:3d^{10}}$、$\mathrm{Cu^{2+}:3d^9}$；$\mathrm{Ag^+:4d^{10}}$（18e 型）</td></tr>
              <tr><td>$\mathrm{Zn/Cd/Hg}$ (ds 区)</td><td>$(n-1)d^{10}ns^2$</td><td>$+2$ 价离子全为 <strong>18 电子型</strong> $d^{10}$</td></tr>
              <tr><td>$\mathrm{Pb}$ (82)</td><td>$[\mathrm{Xe}]4f^{14}5d^{10}6s^26p^2$</td><td>$\mathrm{Pb^{2+}:4f^{14}5d^{10}6s^2}$（<strong>18+2 型</strong>，反极化/变形性大题常客！）</td></tr>
            </tbody>
          </table>`,
          trapsHtml: R`<ul>
            <li><strong>Cr 未成对电子数是 6 个，不是 5 个！</strong>（5 个 $3d$ + 1 个 $4s$）。</li>
            <li><strong>分区口径（2.1 主 p.100）</strong>：本课将 11、12 族（Cu/Zn 两列）单列为 <strong>ds 区</strong>；p.99 第 6 族公式下误列了 W（实际 W 为 $5d^46s^2$）。</li>
          </ul>`,
          figures: [
            { src: "../配图/2.1_能级.png", caption: "2.1 p.80 多电子近似填充顺序（不适用于氢原子！）" },
            { src: "../期中复习/2.1原图/主100.jpg", caption: "2.1 p.100 本课五分区周期表（含 ds 区）" }
          ],
          quizIds: ["q-ch2-06", "q-ch2-07", "q-ch2-08"]
        },
        {
          id: "t-21-periodic",
          title: "四大周期性质例外与三大必背简答模板",
          priority: "must",
          pages: "2.1 主 p.106–113 + 补充 p.1–6",
          plainHtml: R`<p>周期律背整体趋势谁都会，<strong>考试专挑“反常例外”考简答和排序！</strong>把下面三组反常的底层原因当成故事记住：</p>
          <ul>
            <li><strong>镧系收缩（为什么第 6 周期 Hf 跟第 5 周期 Zr 一样大？）</strong>：中间插了 14 个镧系元素，新填进去的 $4f$ 电子屏蔽太菜，原子核把外层越拽越紧，把多出一整层的体积全抵消掉了！</li>
            <li><strong>电离能反常（Be&gt;B、N&gt;O）</strong>：Be 的 $2s^2$ 全满、N 的 $2p^3$ 半满特别舒服；O 的 $2p^4$ 硬挤进一对成对电子互相嫌弃，踢走一个反而舒服，所以 O 比 N 更好剥电子！</li>
            <li><strong>电子亲和能反常（Cl&gt;F、S&gt;O）</strong>：F 原子太小了，$2p$ 房间挤得满满当当，再硬塞一个电子进来斥力爆表，放出的热量反而比宽敞的 Cl（$3p$）少！</li>
          </ul>`,
          teacher: [
            {
              time: "2026-09-23 02:14:23–02:16:49",
              tag: "🔴 简答逐点打分示范",
              text: R`讲镧系收缩（$r(\mathrm{Zr})\approx r(\mathrm{Hf})$）明确说“<strong>答到一个点 1 分、两个点 2 分</strong>”，必须答出 $4f$ 电子屏蔽不完全 $\to$ 有效核电荷增 $\to$ 半径累积收缩 $\to$ 抵消电子层增加！`
            },
            {
              time: "2026-09-30 13:26–15:15",
              tag: "🔴 往年期中简答原题！",
              text: R`老师亲口点名：“为什么第一电子亲和能 $\mathrm{Cl > F、S > O}$ 是<strong>有一年期中试卷直接考过的简答题</strong>！”并借此提醒平行阅卷必须把踩分点写全。`
            }
          ],
          methodHtml: R`<p><strong>背熟三组必考数字/顺序：</strong></p>
          <ul>
            <li><strong>相邻元素半径收缩幅度（2023–24 判断 9 真题）</strong>：<strong>主族 ＞ 过渡（d 区） ＞ 内过渡（f 区）</strong>。</li>
            <li><strong>$I_1$ 高频排序</strong>：$\mathrm{O < N < F < Ne}$；$\mathrm{Na < Al < Mg}$；$\mathrm{Na < Si < S < P}$。</li>
            <li><strong>电负性前四名（本课表）</strong>：<strong>$\mathrm{F(4.0) > O(3.4) > Cl(3.2) > N(3.0)}$</strong>（前三是 F、O、Cl！）。</li>
          </ul>
          <p><strong>🔥 平行阅卷满分简答句式（直接照抄拿满）：</strong></p>
          <ul>
            <li><strong>解释 $A_1(\mathrm{Cl}) > A_1(\mathrm{F})$</strong>：① F 原子半径小、$2p$ 轨道紧凑、电子云密度大；② 加入新电子时受到<strong>较强的电子间排斥</strong>；③ 故得电子放出能量较少（本课放热记正，$A_1$ 较小）；④ Cl 的 $3p$ 轨道宽展、排斥弱、放热更多，所以 $A_1(\mathrm{Cl}) > A_1(\mathrm{F})$。</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>本课电子亲和能符号约定</strong>：<strong>放热为正、吸热为负</strong>（所以 $A_1(\mathrm{Cl}) > A_1(\mathrm{F})$ 意思是 Cl 放热更多！第二电子亲和能 $A_2$ 通常吸热为负）。</li>
            <li><strong>三量定义别串</strong>：$I_1$（孤立气态原子失电子）、$A_1$（孤立气态原子得电子）、$\chi$（<strong>成键分子中</strong>吸共用电子能力）。</li>
          </ul>`,
          figures: [
            { src: "../期中复习/2.1原图/主108.jpg", caption: "2.1 p.108 镧系收缩与 Zr/Hf 半径接近" },
            { src: "../期中复习/2.1原图/补003.jpg", caption: "2.1 补充 p.3 电子亲和能 Cl>F、S>O 简答要点" }
          ],
          quizIds: ["q-ch2-02", "q-ch2-09"]
        }
      ]
    },
    {
      id: "sec-2-2",
      chapter: "ch2",
      shortTitle: "2.2 化学键、杂化与配合物",
      title: "2.2 化学键、杂化轨道与配位化合物",
      summary: "第二章体量最大的一节！核心拿下三座大山：① 晶格能与 σ/π 计数；② sp/sp2/sp3 与孤电子对键角压缩简答；③ 配合物命名 + 磁矩反推结构 5 步填表大题。",
      pptLabel: "2.2 完整版（112页）",
      replayLabel: "09-30 后半、10-10 全讲、10-14 开头",
      topics: [
        {
          id: "t-22-bonds",
          title: "离子键、晶格能与共价键 σ/π 计数",
          priority: "high",
          pages: "2.2 p.3–38",
          plainHtml: R`<p><strong>离子键</strong>像正负磁球全方位乱吸，所以<strong>无方向性、无饱和性</strong>；拆散 1 mol 离子晶体成气态自由离子要花多少力气，就是<strong>晶格能 $U$</strong>（本课记正值，电荷越高、间距越小通常越大）。</p>
          <p><strong>共价键</strong>讲究<strong>方向性、饱和性</strong>。记住 <strong>$\sigma$ 键是“头碰头”一根轴（能转）、$\pi$ 键是“肩并肩”两根肋骨（不能转，比 $\sigma$ 键弱）</strong>：两原子之间不管单双三键，<strong>永远只有 1 根 $\sigma$ 键</strong>，剩下的全是 $\pi$ 键！</p>`,
          teacher: [
            {
              time: "2026-09-30 01:29:07",
              tag: "🟠 晶格能比较",
              text: R`“考试可能会给你几个化合物比较晶格能大小：先看电荷乘积，再看半径间距，必要时还要看晶体构型和电子构型。”`
            }
          ],
          methodHtml: R`<ul>
            <li><strong>晶格能公式</strong>：$U \propto \dfrac{M |z_+ z_-|}{r_+ + r_-}\left(1-\dfrac{1}{n}\right)$。<em>注意！不只取决于电荷和半径，还受晶型马德隆常数 $M$ 和斥力指数 $n$ 影响（2023–24 选择 18B 考过！）</em>。</li>
            <li><strong>配位数之比铁律</strong>：正负离子绝对配位数看半径比，但<strong>配位数之比</strong>由电中性严格锁定为 $\dfrac{z_+}{z_-} = \dfrac{q_+}{|q_-|}$！</li>
            <li><strong>$\sigma/\pi$ 必背计数</strong>：$\mathrm{N_2}\ (1\sigma+2\pi)$、$\mathrm{CO_2}\ (2\sigma+2\pi)$、乙烯 $\mathrm{C_2H_4}\ (5\sigma+1\pi)$、乙炔 $\mathrm{C_2H_2}\ (3\sigma+2\pi)$、<strong>1,3-丁二烯 $\mathrm{CH_2=CH-CH=CH_2}\ (9\sigma+2\pi$，别漏 6 根 C–H 键！)</strong>。</li>
            <li><strong>键能关系（2023–24 判断 4）</strong>：$E(\mathrm{C-C}) < E(\mathrm{C=C}) < 2E(\mathrm{C-C})$（因为 $\pi$ 键比 $\sigma$ 键弱）。</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>判断必踩坑</strong>：“基态无未成对电子就不能成共价键”→ <strong>错！</strong>（Be 可激发重排；$\mathrm{H^+}$ 无电子还能跟 $\mathrm{NH_3}$ 成配位键！）。</li>
            <li><strong>课件笔误纠偏</strong>：2.2 p.47 把乙炔印成“1 个 $\pi$ 键”（实际是 <strong>2 个 $\pi$ 键</strong>！）；2.2 p.105 判断“$\mathrm{N_2}$ 三键键能不相等”课件判对，是指 $\sigma$ 与 $\pi$ 不同，但两根 $\pi$ 键是等价的。</li>
          </ul>`,
          figures: [
            { src: "../配图/2.2_sigma_pi.png", caption: "2.2 p.35 σ 与 π 键轨道重叠示意" },
            { src: "../配图/2.2_乙炔.png", caption: "2.2 p.63 乙炔 sp 杂化与 2 个互相垂直的 π 键" }
          ],
          quizIds: ["q-ch2-10", "q-ch2-11", "q-ch2-12"]
        },
        {
          id: "t-22-hybrid",
          title: "杂化轨道理论与孤电子对压缩键角（经典简答！）",
          priority: "must",
          pages: "2.2 p.39–66",
          plainHtml: R`<p><strong>杂化不是变魔术，就是“同一个原子”把手里几个能量差不多的旧轨道揉成一个面团，重新切出同样个数、方向更尖锐的新轨道！</strong></p>
          <p><strong>怎么秒判分子形状？两步搞定：</strong>① 数中心原子周围有几个<strong>电子域</strong>（一根单/双/三键都只算 <strong>1 个域</strong>，一对孤电子对算 <strong>1 个域</strong>）：2域=$sp$、3域=$sp^2$、4域=$sp^3$；② <strong>闭眼藏起孤电子对，只看原子核摆成的样子！</strong>孤电子对像个胖子占地方，斥力超大（孤–孤 &gt; 孤–成 &gt; 成–成），把成键键角越挤越小！</p>`,
          teacher: [
            {
              time: "2026-10-10 21:43–22:32",
              tag: "🔴 老师亲点简答题！",
              text: R`明确举考试简答题：“为什么 $\mathrm{CH_4、NH_3、H_2O}$ 都是 $sp^3$ 杂化，分子构型和键角却不同？排序是什么？”`
            },
            {
              time: "2026-10-14 09:27",
              tag: "🟠 课堂纠偏",
              text: R`亲自更正 2.2 p.110 答案：$\mathrm{CO_2}$ 中心 C 形成的是 <strong>2 个</strong> $sp$ 杂化轨道（不是原课件误写的 4 个！轨道数必须守恒！）。`
            }
          ],
          methodHtml: R`<p><strong>🔥 $\mathrm{CH_4、NH_3、H_2O}$ 键角简答 4 步满分模板：</strong></p>
          <ol>
            <li><strong>共同杂化</strong>：三者中心原子均有 4 个电子域，均采用 $sp^3$ 杂化；</li>
            <li><strong>孤对数不同</strong>：$\mathrm{CH_4}$ 为 0 对（等性），$\mathrm{NH_3}$ 为 1 对、$\mathrm{H_2O}$ 为 2 对（不等性）；</li>
            <li><strong>分子几何只看原子</strong>：依次为<strong>正四面体、三角锥形、折线形（V 形）</strong>；</li>
            <li><strong>排斥顺序与键角</strong>：排斥力 <strong>孤对–孤对 &gt; 孤对–成键对 &gt; 成键对–成键对</strong>，孤电子对越多压缩越狠 $\implies$ $\mathrm{CH_4(109^\circ 28') > NH_3(107^\circ 18') > H_2O(104^\circ 30')}$。</li>
          </ol>
          <p><strong>两个常考特例必须认脸：</strong>① <strong>$\mathrm{SO_2Cl_2}$</strong>（2023–24 填空 5）：2 根 S=O 双键 + 2 根 S–Cl 单键，共 <strong>4 域 0 孤对 $\implies sp^3$ 四面体</strong>（键角大于有 1 对孤对的三角锥 $\mathrm{PCl_3}$）；② <strong>$\mathrm{SnCl_2(g)}$</strong>：3 域 1 孤对 $\implies sp^2$ <strong>折线形（非直线！）</strong>；③ <strong>$\mathrm{H_2S}$</strong>（键角 $92^\circ$）：杂化极弱近未杂化 $p$ 轨道（简单 $p$ 轨道模型给 $90^\circ$，故 2.2 p.105 判断 6 判错）。</p>`,
          trapsHtml: R`<ul>
            <li><strong>2023–24 选择 11A 坑</strong>：“能量相近的原子轨道都可以参与杂化”→ <strong>错！</strong>漏了<strong>“同一原子”</strong>！</li>
            <li><strong>$sp^3$ 杂化一定是正四面体分子？错！</strong>（$\mathrm{NH_3}$ 三角锥、$\mathrm{H_2O}$ 折线形）。</li>
          </ul>`,
          figures: [
            { src: "../配图/2.2_孤电子对与构型.png", caption: "2.2 p.59 CH4 / NH3 / H2O 孤对排斥与键角压缩" }
          ],
          quizIds: ["q-ch2-13", "q-ch2-15"]
        },
        {
          id: "t-22-coord",
          title: "配合物命名 + 磁矩反推结构 5 步填表大题（🔴 必考大题！）",
          priority: "must",
          pages: "2.2 p.69–112",
          plainHtml: R`<p>配合物看着符号长，其实就两件事：<strong>一会起名字算配位数，二会看磁矩填一张表</strong>！</p>
          <p><strong>什么叫“内轨型 vs 外轨型”？</strong>中心金属要腾出空轨道来接配体的电子对。如果配体够强势（如 $\mathrm{CN^-、CO、NO_2^-}$），就把金属原本散着住的 $3d$ 电子硬挤到一起配对，腾出<strong>内层 $3d$ 空房</strong>用来杂化（$d^2sp^3$、$dsp^2$），这就是<strong>内轨型</strong>；如果配体太温柔（$\mathrm{F^-、Cl^-、H_2O、SCN^-}$），$3d$ 电子赖着不挪窝，金属只好借用<strong>外层 $4d$ 空房</strong>（$sp^3d^2$），这就是<strong>外轨型</strong>！</p>`,
          teacher: [
            {
              time: "2026-10-10 01:05:57 & 01:11:43",
              tag: "🔴 命名高频丢分 + en 必考！",
              text: R`考试看到 <strong><code>en</code></strong> 必须知道是<strong>中性双齿乙二胺</strong>（3 个 <code>en</code> 配位数 = 6！）；命名题常在“化/酸/合”与中心氧化数上丢分！`
            },
            {
              time: "2026-10-10 01:58:41–01:59:56 & 02:18:21",
              tag: "🔴 明确出题链条 & 考试级难度！",
              text: R`老师直接给出大题链条：<strong>给磁矩 $\mu$ $\to$ 反推单电子数 $u$ $\to$ 排布 $\to$ 内外轨 $\to$ 杂化 $\to$ 构型</strong>！另称 p.108 选择 7（四配位构型 $[\mathrm{Zn(NH_3)_4}]^{2+}$ vs $[\mathrm{Cu(NH_3)_4}]^{2+}$ vs $[\mathrm{Ni(CN)_4}]^{2-}$）为“考试级难度，很有迷惑性”！`
            },
            {
              time: "2026-10-14 11:56–19:36",
              tag: "🟠 防思维定式",
              text: R`提醒：① 零磁矩（抗磁）<strong>不一定是内轨</strong>（$d^{10}$ 外轨也零磁矩！）；② $\mathrm{Ni(CO)_4}$ 中 CO 中性，是 <strong>Ni(0)</strong> 不是 $\mathrm{Ni^{2+}}$！`
            }
          ],
          methodHtml: R`<p><strong>1. 自旋磁矩 6 组黄金数字（背死！）：</strong>$\mu = \sqrt{u(u+2)}\,\mu_B$<br>
          $u=0\to \mathbf{0}$（抗磁）；$u=1\to \mathbf{1.73}$；$u=2\to \mathbf{2.83}$；$u=3\to \mathbf{3.87}$；$u=4\to \mathbf{4.90}$；$u=5\to \mathbf{5.92}$（$u>0$ 均顺磁）！</p>
          <p><strong>2. 填表大题 5 步傻瓜流水线（秒杀 2023–24 简答 2）：</strong></p>
          <ol>
            <li><strong>算中心氧化数</strong>：先看外界反离子定方括号总电荷，再扣配体电荷（记住中性配体：$\mathrm{NH_3、H_2O、CO、en}$；$-1$ 价：$\mathrm{X^-、CN^-、NO_2^-、SCN^-}$；$-2$ 价：$\mathrm{C_2O_4^{2-}}$）。</li>
            <li><strong>写 $d$ 电子数</strong>：先去 $ns$ 再去 $(n-1)d$（速算：第一过渡系 $d$ 电子数 $=$ 族号 $1\text{–}12$ 减氧化数）。</li>
            <li><strong>看配位数</strong>：数直接连中心的<strong>配位原子数</strong>（<code>en</code>、$\mathrm{C_2O_4^{2-}}$ 乘 2；两可配体 $\mathrm{NO_2^-}$ 硝基 N 连 / $\mathrm{ONO^-}$ 亚硝酸根 O 连，每次只连 1 端仍是单齿！）。</li>
            <li><strong>定 $u$ 与内外轨</strong>：把实测 $\mu$ 匹配到与 $d^k$ 奇偶性相容的整数 $u$（如 $d^5$ 只能 $u=5$ 外轨 $sp^3d^2$ 或 $u=1$ 内轨 $d^2sp^3$；$d^6$ 只能 $u=4$ 外轨或 $u=0$ 内轨）。</li>
            <li><strong>填构型</strong>：配位数 2 $\to sp$ 直线；配位数 6 $\to$ <strong>全是正八面体</strong>；配位数 4 $\to$ $sp^3$ 正四面体（$[\mathrm{Zn(NH_3)_4}]^{2+}$、$\mathrm{Ni(CO)_4}$、$[\mathrm{Ni(H_2O)_4}]^{2+}$）vs $dsp^2$ <strong>平面正方形</strong>（$[\mathrm{Ni(CN)_4}]^{2-}$、$[\mathrm{Pt(CN)_4}]^{2-}$，<strong>外加特记 $[\mathrm{Cu(NH_3)_4}]^{2+}$ 平面正方形、$u=1$ 顺磁！</strong>）。</li>
          </ol>
          <p><strong>3. 命名口诀</strong>：整体先阴后阳（配阴离子结尾加“酸某”）；内界 <strong>先阴后中、先简后繁、先无机后有机、水先氨后</strong>，别忘写中心氧化数罗马数字！</p>`,
          trapsHtml: R`<ul>
            <li><strong>三条判断反例铁律</strong>：① <strong>内轨型 ≠ 磁矩一定变</strong>（$\mathrm{Cr^{3+}}\ d^3$ 本身就有 2 个空 $3d$ 轨道，成 $d^2sp^3$ 内轨 $u$ 仍是 3！）；② <strong>内轨型 ≠ 一定抗磁</strong>（$[\mathrm{Fe(CN)_6}]^{3-}$ 内轨但 $u=1$ 顺磁）；③ <strong>抗磁 ≠ 一定内轨</strong>（$[\mathrm{Zn(NH_3)_4}]^{2+}$ 外轨但 $d^{10}$ 抗磁）。</li>
            <li><strong>千万别信 2.2 p.111 “单电子数直接取整数部分不进一”！</strong>2023–24 简答 2 给 $\mu=5.78\,\mathrm{B.M.}$，按 $d^5$ 必须判 <strong>$u=5$</strong>（接近 5.92），不能机械向下取整成 4！</li>
            <li><strong>课件小笔误</strong>：$\mathrm{Ni(CO)_4}$ 配位原子是 <strong>C</strong> 不是 O；p.112 答案表把 $[\mathrm{Co(NO_2)_6}]^{3-}$ 误印成 <code>3+</code>；p.96 把 $[\mathrm{Ni(CN)_4}]^{2-}$ 局部印成 <code>2+</code>。</li>
          </ul>`,
          figures: [
            { src: "../配图/2.2_内外轨.png", caption: "2.2 p.98 强弱场配体与两可配体表（注：4d/5d场强实际更大）" },
            { src: "../配图/2.2_磁矩原题.png", caption: "2.2 p.111 磁矩推结构课堂例题（注：不可机械取整）" }
          ],
          quizIds: ["q-ch2-14", "q-ch2-16", "q-ch2-17"]
        }
      ]
    },
    {
      id: "sec-2-3",
      chapter: "ch2",
      shortTitle: "2.3 极性、范德华力与氢键",
      title: "2.3 分子极性、分子间作用力与氢键",
      summary: "全节超级短但个个是必考点！牢记 O3 极性、卤化氢取向力 vs 色散力反向排序、老师亲口盖章“必考”的分子对作用力判断，以及邻/对硝基苯酚氢键简答！",
      pptLabel: "2.3 课件（36页）",
      replayLabel: "10-14 23:17–120:57",
      topics: [
        {
          id: "t-23-vdw",
          title: "分子极性(O3反例)、三种范德华力与“必考”分子对判定",
          priority: "must",
          pages: "2.3 p.5–20, 32–36",
          plainHtml: R`<p><strong>分子有没有极性</strong>，就像拔河看合力是不是 0：虽然每根键都是极性键，但如果对称拉平（$\mathrm{CO_2、CS_2、C_2H_2、BF_3、BCl_3、CH_4、CCl_4、SiCl_4}$），合力为 0 → <strong>非极性分子</strong>！</p>
          <p><strong>三种范德华力人话版</strong>：① <strong>色散力</strong> = 所有分子天生自带（电子云乱晃撞出的瞬时磁铁），<strong>100% 全员都有</strong>，分子越大越强；② <strong>诱导力</strong> = 极性分子把旁边邻居电子云歪成磁铁（只要<strong>有一方是极性</strong>就有）；③ <strong>取向力</strong> = 两个极性小磁铁头尾相吸（必须<strong>双方都是极性</strong>才有）。</p>`,
          teacher: [
            {
              time: "2026-10-14 38:08 & 01:33:34",
              tag: "🔴 高频判断反例",
              text: R`特别强调<strong>臭氧 $\mathrm{O_3}$</strong>：由同种元素组成却呈折线形（$\mu=0.53\,\mathrm{D}\ne 0$），是<strong>极性分子</strong>！“同种元素组成的分子一定非极性”必判错！`
            },
            {
              time: "2026-10-14 01:57:16–01:59:23",
              tag: "🔴 老师原话：“必考题目类型”+ 审题巨坑！",
              text: R`“判断指定两个分子间有哪些作用力是<strong>必考的题目类型</strong>！”同时重点警示审题：<strong>“$\mathrm{H_2S}$ 与 $\mathrm{H_2O}$ 分子之间”</strong>（无常规氢键）≠ <strong>“$\mathrm{H_2S}$ 水溶液中”</strong>（有水–水氢键！）！`
            }
          ],
          methodHtml: R`<p><strong>🔥 必考“A—B 分子对间有哪些作用力”4 步傻瓜法：</strong></p>
          <ol>
            <li>判 A、B 各自极性；</li>
            <li>无脑先写 <strong>色散力</strong>；</li>
            <li>非+非 $\to$ 仅色散（$\mathrm{C_6H_6-CCl_4}$）；极+非 $\to$ 色散+诱导（$\mathrm{He-H_2O}$）；极+极 $\to$ 色散+诱导+取向（$\mathrm{H_2S-H_2O}$）；</li>
            <li>单独查 <strong>N/O/F 氢键</strong>（一方有 $\mathrm{N-H/O-H/F-H}$ 供体 <strong>且</strong> 另一方有 N/O/F 孤对受体才加氢键！）。</li>
          </ol>
          <p><strong>反向排序必背（2023–24 填空 8）：</strong>对 $\mathrm{HF、HCl、HBr、HI}$：<br>
          • <strong>取向力递增</strong>（看偶极矩）：$\mathrm{HI < HBr < HCl < HF}$；<br>
          • <strong>色散力递增</strong>（看电子云大小）：$\mathrm{HF < HCl < HBr < HI}$；<br>
          • <strong>沸点</strong>：$\mathrm{HCl < HBr < HI}$（色散力主导！），而 $\mathrm{HF}$ 靠分子间氢键逆袭登顶！</p>`,
          trapsHtml: R`<ul>
            <li><strong>绝不能混淆层次</strong>：水难分解 / HF 热稳定性高靠的是<strong>分子内共价键</strong>；结冰浮水 / 沸点异常高靠的是<strong>分子间氢键</strong>！</li>
            <li><strong>色散力只存在于非极性分子间？错！</strong>一切分子间都有色散力！</li>
          </ul>`,
          figures: [
            { src: "../配图/2.3_分子极性.png", caption: "2.3 p.9 键极性与偶极矩方向" }
          ],
          quizIds: ["q-ch2-18", "q-ch2-19", "q-ch2-20"]
        },
        {
          id: "t-23-hbond",
          title: "氢键 N/O/F 边界与分子内/间氢键简答模板",
          priority: "must",
          pages: "2.3 p.21–35",
          plainHtml: R`<p><strong>分子间氢键 vs 分子内氢键</strong>用社交一秒秒懂：</p>
          <ul>
            <li><strong>分子间氢键（对位）</strong> = 跟外人手拉手抱团，拆散它们飞上天很难 → <strong>沸点高</strong>；非极性的苯也插不进手拉手的圈子 → <strong>在苯里溶解度小</strong>！</li>
            <li><strong>分子内氢键（邻位）</strong> = 自己左手拉自己右手（内部消化成环），不爱跟外人抱团 → <strong>沸点低</strong>；极性基团还把自己藏起来了，跟非极性的苯很合拍 → <strong>在苯里溶解度大</strong>！</li>
          </ul>`,
          teacher: [
            {
              time: "2026-10-14 01:11:23 & 01:46:15",
              tag: "🟠 本课明确边界",
              text: R`本课常规氢键严格按 <strong>N、O、F</strong> 判断：必须同时有 $\mathrm{N/O/F-H}$ 供体和 N/O/F 孤对受体。因此 <strong>$\mathrm{CH_3F}$</strong>（H 连在 C 上）和 <strong>$\mathrm{HSCN}$</strong>（H 连在 S 上）自身均不能形成常规氢键！`
            },
            {
              time: "2026-10-14 01:22:27–01:23:35",
              tag: "🔴 常考简答题！",
              text: R`“用分子内/分子间氢键解释邻/对羟基苯甲酸、邻/对硝基苯酚的沸点和在苯中溶解度，经常考！”（直接命中 2023–24 简答 1！）`
            }
          ],
          methodHtml: R`<p><strong>🔥 邻/对硝基苯酚简答 4 步满分模板（2023–24 简答 1 原题）：</strong></p>
          <ol>
            <li><strong>先亮结论</strong>：沸点 <strong>对位 &gt; 邻位</strong>；在苯中溶解度 <strong>邻位 &gt; 对位</strong>。</li>
            <li><strong>定氢键类型</strong>：邻硝基苯酚的 $\mathrm{-OH}$ 与 $\mathrm{-NO_2}$ 相距近，易形成<strong>分子内氢键</strong>；对位两基团相距远，主要形成<strong>分子间氢键</strong>。</li>
            <li><strong>联沸点</strong>：邻位分子内氢键占用结合位点、削弱分子间缔合，分子易分离，故沸点低；对位分子间氢键缔合强，故沸点高。</li>
            <li><strong>联溶解度</strong>：苯为非极性溶剂，邻位分子间缔合弱且极性基团被部分屏蔽，更易在苯中分散溶解；对位缔合强不易被苯拆散，溶解度小。</li>
          </ol>
          <p><strong>冰的密度为什么小于水？</strong>氢键方向性迫使冰形成开放四面体空隙网络（每个 O 连 2 共价 H + 2 氢键 H，配位数 4），结冰体积膨胀约 9%！另记：可燃冰是水分子氢键笼包裹 $\mathrm{CH_4}$（低温高压稳定，甲烷自身不成氢键）。</p>`,
          trapsHtml: R`<ul>
            <li><strong>必排雷分子</strong>：$\mathrm{CH_3F}$ 不能（无 F–H）；纯二甲醚 $\mathrm{CH_3OCH_3}$ 自身不能，但<strong>溶于水时能和水成氢键</strong>；$\mathrm{H_3BO_3}$（课件 p.33 错印成 <code>H2BO3</code>）、苯胺、$\mathrm{HNCS}$（H 连 N！）都能成氢键！</li>
          </ul>`,
          figures: [
            { src: "../配图/2.3_内外氢键.png", caption: "2.3 p.28 分子内氢键成环示意（注：原图画为水杨酸根）" },
            { src: "../配图/2.3_冰结构.png", caption: "2.3 p.30 冰的开放网络结构与结冰膨胀" }
          ],
          quizIds: ["q-ch2-21", "q-ch2-22"]
        }
      ]
    },
    {
      id: "sec-2-4",
      chapter: "ch2",
      shortTitle: "2.4 晶体结构与离子极化",
      title: "2.4 晶体结构与离子极化（🔴 第二章简答大题王者！）",
      summary: "伏老师盖章“每回考试都会考，考得最多就是简答”！死背石墨 vs 金刚石、熔点比较 7 步决策树、4 分 FeCl2/FeCl3 模板、6 分 ZnI2/CdI2/HgI2 模板和碳酸盐反极化！",
      pptLabel: "2.4 课件（54页）+ 10-21 课堂新增 2 题",
      replayLabel: "10-14 结尾 & 10-21 前 90 分钟",
      topics: [
        {
          id: "t-24-crystals",
          title: "四类晶体分类、石墨 vs 金刚石与金属密堆积",
          priority: "must",
          pages: "2.4 p.4–31",
          plainHtml: R`<p><strong>石墨为什么既能当耐高温坩埚、又能当电池电极、还能当铅笔芯和润滑剂？</strong>因为它是<strong>三合一“混合型晶体”</strong>！</p>
          <ul>
            <li><strong>层内</strong>：碳原子 $sp^2$ 杂化手拉手织成超结实六元环共价 $\sigma$ 骨架（比金刚石键还短 → <strong>极耐高温</strong>），外加垂直 $p$ 轨道在<strong>层内</strong>形成自由跑动的离域大 $\pi$ 键（类金属键 → <strong>沿层导电、有金属光泽</strong>）；</li>
            <li><strong>层间</strong>：只有软趴趴的范德华力（类分子晶体 → <strong>一搓就滑，质软润滑</strong>）！</li>
          </ul>
          <p>对比<strong>金刚石</strong>：全员 $sp^3$ 三维死锁共价网，没层可滑、没自由电子 → <strong>极硬、纯净不导电</strong>！</p>`,
          teacher: [
            {
              time: "2026-10-21 07:33–08:33 & 15:51–16:50",
              tag: "🔴 考试特别喜欢为难大家！",
              text: R`① 跨类熔点题第一步必须先认晶体类型；② “<strong>考试特别喜欢考石墨</strong>，考杂化、结构、作用力，经常拿来和金刚石比较！”`
            }
          ],
          methodHtml: R`<p><strong>易错晶体归类红黑榜（2023–24 填空 2 & 选择 18）：</strong></p>
          <ul>
            <li><strong>原子晶体</strong>：金刚石、Si、Ge、SiC、<strong>水晶/石英 $\mathrm{SiO_2}$</strong>（非金属氧化物但绝不是分子晶体！）、<strong>BN、AlN</strong>；</li>
            <li><strong>离子晶体</strong>：$\mathrm{NaCl、MgO、CaF_2、Al_2O_3}$、<strong>$\mathrm{NH_4Cl}$</strong>（全非金属但是离子晶体！）；</li>
            <li><strong>分子晶体</strong>：冰、干冰、$\mathrm{I_2、SiCl_4}$、<strong>$\mathrm{SO_3}$</strong>；</li>
            <li><strong>混合型晶体</strong>：<strong>石墨</strong>。</li>
          </ul>
          <p><strong>金属三种堆积速记</strong>：面心立方 fcc（ABCABC，配位数 <strong>12</strong>，74%，$Z=4$）；六方最密 hcp（ABAB，配位数 <strong>12</strong>，74%）；体心立方 bcc（配位数 <strong>8</strong>，68%，$Z=2$）。金属键跟离子键一样<strong>无方向性、无饱和性</strong>！</p>`,
          trapsHtml: R`<ul>
            <li><strong>四大高频判断坑</strong>：① 金属键有方向性饱和性？<strong>错！</strong>② 非金属氧化物都是分子晶体？<strong>错！</strong>（反例 $\mathrm{SiO_2}$）；③ “水晶”是分子晶体？<strong>错！</strong>水晶是 $\mathrm{SiO_2}$ 原子晶体；④ n 型/p 型半导体带负电/正电？<strong>错！</strong>整体仍电中性！</li>
            <li><strong>课件笔误勘误</strong>：2.4 p.27 把 $\mathrm{SiO_2}$ 熔点误标成 <code>1414℃</code>（那是晶体 Si 的熔点）；p.50 红宝石掺杂物种应是 <strong>$\mathrm{Cr^{3+}}$</strong>（不是 <code>CrO3</code>）。</li>
          </ul>`,
          figures: [
            { src: "../配图/2.4_石墨.png", caption: "2.4 p.29 石墨混合型晶体三类作用力拆解" },
            { src: "../配图/2.4_密堆积.png", caption: "2.4 p.23 六方最密堆积与配位数 12" }
          ],
          quizIds: ["q-ch2-24", "q-ch2-25", "q-ch2-26"]
        },
        {
          id: "t-24-polar",
          title: "离子极化、反极化与 4分/6分 简答满分模板（🔴 绝对王者！）",
          priority: "must",
          pages: "2.4 p.32–48, 51–53",
          plainHtml: R`<p><strong>离子极化到底在干嘛？一句话：阳离子像一块强力吸铁石，把旁边胖乎乎的阴离子电子云拉歪、拉过来共用——原本纯粹的“离子键”就被硬生生拉向了“共价键”！</strong></p>
          <ul>
            <li><strong>极化力（谁拉得动别人？）</strong>：电荷越高、半径越小越狠；电荷半径差不多时看电子构型：<strong>$(18+2)e^-、18e^- > 9\text{–}17e^- > 8e^-$</strong>（$d$ 电子屏蔽太烂，露出的核电荷猛！）。</li>
            <li><strong>变形性（谁容易被拉歪？）</strong>：个头越大、电子层越多越软！阴离子 $\mathrm{F^- < Cl^- < Br^- < I^-}$；阳离子里 <strong>$\mathrm{Pb^{2+}}$（18+2 型六层）</strong> 和 $\mathrm{Hg^{2+}、Ag^+}$ 自己也超容易变形，和 $\mathrm{I^-}$ 碰上就互相拉扯放大（<strong>附加极化</strong>）！</li>
            <li><strong>极化拉向共价键的三大后果</strong>：① 晶体降维成层状/分子型 → <strong>熔点暴跌</strong>（$\mathrm{FeCl_2 > FeCl_3}$、$\mathrm{ZnI_2 > CdI_2 > HgI_2}$）；② 共价性增强难电离 → <strong>水溶性变差</strong>（$\mathrm{NaCl > CuCl > AgCl}$、$\mathrm{CuI > AgI}$）且<strong>颜色加深</strong>；③ 遇碳酸根 $\mathrm{CO_3^{2-}}$ 猛拽氧的电子云（<strong>反极化</strong>）把 $\mathrm{C-O}$ 键扯松 → <strong>碳酸盐热稳定性变差、更易受热分解</strong>！</li>
          </ul>`,
          teacher: [
            {
              time: "2026-10-21 01:23:54–01:25:04",
              tag: "🔴 老师亲授 4 分简答逐点打分表！",
              text: R`讲 $\mathrm{FeCl_2 > FeCl_3}$ 熔点原话：“<strong>电荷 1 分、半径 1 分、极化强 1 分、共价性/结构变化致熔点低 1 分！</strong>考得最多就是简答，没踩关键词只给 1–2 分太亏！”`
            },
            {
              time: "2026-10-21 01:25:01–01:27:12",
              tag: "🔴 老师亲授 6 分简答三段打分表！",
              text: R`讲 $\mathrm{ZnI_2 > CdI_2 > HgI_2}$ 熔点原话：“<strong>共性 2 分 + 阳离子变形性与附加极化 2 分 + 共价性/结构与熔点 2 分！</strong>三段关键词全要答到！”`
            },
            {
              time: "2026-10-21 01:15:02–01:16:56",
              tag: "🔴 反极化自推构型提醒！",
              text: R`新增碳酸盐选择题（$\mathrm{CaCO_3、PbCO_3、Na_2CO_3、BaCO_3}$ 谁最不稳定）：老师警告“考试不会替你写好电子排布，必须自己推出 <strong>$\mathrm{Pb^{2+}}$ 是 18+2 构型</strong> $\implies$ 选 $\mathrm{PbCO_3}$！”`
            }
          ],
          methodHtml: R`<p><strong>🔥 直接背死的 3 套满分踩分模板（线上平行阅卷稳拿满分）：</strong></p>
          <ol>
            <li><strong>4 分模板（$\mathrm{FeCl_2 > FeCl_3}$ 熔点；同类 $\mathrm{SnCl_2 > SnCl_4}$）</strong>：<br>
            “$\mathrm{Fe^{3+}}$ 比 $\mathrm{Fe^{2+}}$ <strong>电荷更高（1分）</strong>、<strong>离子半径更小（1分）</strong>，因此 $\mathrm{Fe^{3+}}$ 对 $\mathrm{Cl^-}$ 的<strong>极化能力更强（1分）</strong>，使 $\mathrm{FeCl_3}$ 化学键的<strong>共价性增强并向分子型/层状结构过渡</strong>，熔化需克服的作用力减弱，故熔点 $\mathrm{FeCl_2 > FeCl_3}$（1分）。”</li>
            <li><strong>6 分模板（$\mathrm{ZnI_2 > CdI_2 > HgI_2}$ 熔点；同类 $\mathrm{CuI > AgI}$ 溶解度）</strong>：<br>
            ① <strong>共性（2分）</strong>：$\mathrm{Zn^{2+}、Cd^{2+}、Hg^{2+}}$ 同为 +2 价、<strong>18 电子构型</strong>阳离子，阴离子同为半径大、易变形的 $\mathrm{I^-}$；<br>
            ② <strong>差异与附加极化（2分）</strong>：从 $\mathrm{Zn^{2+}\to Cd^{2+}\to Hg^{2+}}$ 半径增大、<strong>阳离子自身变形性依次增强</strong>，与 $\mathrm{I^-}$ 间的<strong>相互极化（附加极化）依次增强</strong>；<br>
            ③ <strong>结构与熔点（2分）</strong>：键的<strong>共价成分剧增</strong>，晶体向层状/分子型结构转变，单元间作用力减弱，故熔点依次降低。</li>
            <li><strong>反极化模板（碳酸盐热稳定性）</strong>：<br>
            碱土金属 $\mathrm{MgCO_3 < CaCO_3 < SrCO_3 < BaCO_3}$（阳离子半径增大 $\to$ 极化力减弱 $\to$ 对 $\mathrm{CO_3^{2-}}$ <strong>反极化</strong>减弱 $\to$ $\mathrm{C-O}$ 键更稳 $\to$ 越难分解！）。遇 $\mathrm{PbCO_3}$ 则 $\mathrm{Pb^{2+}}$ 18+2 构型极化力碾压 8 电子型，最不稳定！</li>
          </ol>
          <p><strong>经典系列对照（2.4 p.53）</strong>：$\mathrm{NaF > NaCl > NaBr > NaI}$（8e 离子晶体比晶格能）；$\mathrm{SiF_4 < SiCl_4 < SiBr_4 < SiI_4}$（分子晶体比色散力）；$\mathrm{MgO(2852^\circ C) > Al_2O_3(2054^\circ C)}$（不能唯晶格能论，须结合 $\mathrm{Al^{3+}}$ 极化与熔化熵 $T_m=\Delta H_m/\Delta S_m$）。</p>`,
          trapsHtml: R`<ul>
            <li><strong>三大超级坑</strong>：① <strong>$\mathrm{HgCl_2 > HgI_2}$</strong>（2023–24 选择 4C 专考坑！$\mathrm{I^-}$ 更易变形、附加极化更强，故 $\mathrm{HgI_2}$ 熔点 259℃ 低于 $\mathrm{HgCl_2}$ 277℃！）；② 别把碳酸盐热稳定性（化学分解：Mg 最差）和氧化物熔点（相变：MgO 最高）搞反！③ 2.4 p.42 $\mathrm{AgCl}$ 的 $K_{sp}$ 正确教学值为 $1.8\times 10^{-10}$（课件印 11.8 有误）。</li>
          </ul>`,
          figures: [
            { src: "../配图/2.4_极化与变形.png", caption: "2.4 p.34 阳离子极化力三大因素与 18e 相互极化" },
            { src: "../配图/Look_晶体新增习题.jpg", caption: "10-21 课堂新增题：PbCO3 反极化热稳定性" },
            { src: "../配图/Look_熔点综合解释.jpg", caption: "10-21 课堂：Al2O3 vs MgO 熔点综合解释" }
          ],
          quizIds: ["q-ch2-23", "q-ch2-27", "q-ch2-28", "q-ch2-29"]
        }
      ]
    }
  );
})();
