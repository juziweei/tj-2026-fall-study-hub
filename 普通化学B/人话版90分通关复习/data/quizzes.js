(function () {
  const R = String.raw;
  window.CHEM_DATA.quizzes = [
    // ==================== 第二章真题与课堂原题 (29 题) ====================
    {
      id: "q-ch2-01", chapter: "ch2", type: "判断", highFreq: true,
      source: "2023–24 期中 判断3（重大纠偏！）",
      stem: R`在基态<strong>氢</strong>原子中，$3p、3d、4s$ 轨道的能级由高到低的顺序是 $E_{3d} > E_{4s} > E_{3p}$。`,
      answer: R`<strong>错（×）</strong>`,
      explanation: R`<strong>人话秒杀</strong>：圈出“<strong>氢原子</strong>”三个字！氢原子是<strong>单电子体系</strong>，轨道能量只看主量子数 $n$，同层简并，所以 $E_{4s} > E_{3d} = E_{3p}$！题目拿多电子原子的近似交错顺序来套氢原子，正中伏老师强调无数遍的单电子陷阱！`
    },
    {
      id: "q-ch2-02", chapter: "ch2", type: "判断", highFreq: true,
      source: "2023–24 期中 判断9",
      stem: R`$f$ 区内过渡元素的原子半径，随原子序数递增，变化幅度小于 $d$ 区元素。`,
      answer: R`<strong>对（√）</strong>`,
      explanation: R`<strong>人话秒杀</strong>：同周期相邻元素半径收缩幅度：<strong>主族 &gt; 过渡(d区) &gt; 内过渡(f区)</strong>。因为 f 区新电子填进更内层的 $(n-2)f$，挡视线（屏蔽）更强，把核电荷增加的效果抵消得多，所以半径缩得更缓。`
    },
    {
      id: "q-ch2-03", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择1",
      stem: R`下列关于原子轨道的描述中，正确的是：`,
      options: [
        R`量子力学中的原子轨道与玻尔理论中的原子轨道概念相同`,
        R`表示电子在核外空间出现的概率密度`,
        R`代表 $n、l、m$ 三个量子数都具有合理取值的空间波函数状态`,
        R`代表 $n、l、m、m_s$ 四个量子数都具有合理取值的电子运动状态`
      ],
      answer: R`<strong>C</strong>`,
      explanation: R`<strong>逐项排雷</strong>：A 错（量子力学轨道是波函数，不是玻尔画圈轨迹）；B 错（概率密度是 $|\psi|^2$ 电子云）；<strong>C 对（前三个量子数确定 1 个原子轨道）</strong>；D 错（4 个量子数确定的是含自旋的“单电子运动状态”，比轨道更细）。`
    },
    {
      id: "q-ch2-04", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择2",
      stem: R`下列各组量子数 $(n, l, m_l, m_s)$ 中，合理的是：`,
      options: [
        R`$3,\ 2,\ +2,\ 1$`,
        R`$3,\ 0,\ -1,\ \tfrac{1}{2}$`,
        R`$1,\ 0,\ 0,\ 0$`,
        R`$2,\ 1,\ 0,\ -\tfrac{1}{2}$`
      ],
      answer: R`<strong>D</strong>`,
      explanation: R`<strong>套口诀“一正、二小、三夹、四半”</strong>：A 错在 $m_s=1$（只能 $\pm\frac{1}{2}$）；B 错在 $l=0$ 时 $m_l$ 只能为 $0$；C 错在 $m_s=0$；<strong>D 全部合规</strong>（对应 $2p$ 轨道）。`
    },
    {
      id: "q-ch2-05", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择3（读图）",
      stem: R`下列哪一种图形表示 $d_{xy}$ <strong>电子云</strong>角度分布图？`,
      options: [
        R`$xy$ 平面内四瓣位于 $x、y$ 轴之间，标有交替 $+$、$-$ 号`,
        R`$xy$ 平面内四瓣位于 $x、y$ 轴之间，<strong>无</strong>正负号且瓣形更瘦`,
        R`$xy$ 平面内四瓣直接沿 $x、y$ 坐标轴，标有 $+$、$-$ 号`,
        R`$xy$ 平面内四瓣直接沿 $x、y$ 坐标轴，无正负号`
      ],
      answer: R`<strong>B</strong>`,
      explanation: R`<strong>两步秒杀</strong>：① 看下标：$d_{xy}$ 四瓣伸向 $x、y$ 轴<strong>之间（45°）</strong>，排除压轴的 C、D（那是 $d_{x^2-y^2}$）；② 看名称：问的是<strong>电子云</strong>（$|Y|^2 \ge 0$），<strong>绝无正负相位号</strong>且比波函数图瘦，选 B！`
    },
    {
      id: "q-ch2-06", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择6",
      stem: R`根据 Pauling 近似能级图，下列原子轨道能量关系式只用电子的钻穿效应可以解释的是：`,
      options: [
        R`$E_{1s} < E_{2p} < E_{3d} < E_{4f}$`,
        R`$E_{4s} < E_{4p} < E_{4d} < E_{4f}$`,
        R`$E_{4s} < E_{3d} < E_{4p} < E_{4f}$`,
        R`$E_{4s} < E_{3s} < E_{2s} < E_{1s}$`
      ],
      answer: R`<strong>B</strong>`,
      explanation: R`<strong>人话秒杀</strong>：只看钻穿效应，必须锁死<strong>同一个主量子数 $n$</strong>！B 项全在 $n=4$ 层，钻穿能力 $4s>4p>4d>4f$ 导致能量递增；A、C 跨层了，D 顺序全反。`
    },
    {
      id: "q-ch2-07", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择10",
      stem: R`根据 Slater 规则，作用在氧原子与氮原子的一个 $2p$ 电子上的有效核电荷，大小关系为：`,
      options: [R`前者小于后者`, R`前者等于后者`, R`前者大于后者`, R`无法确定`],
      answer: R`<strong>C（前者大于后者）</strong>`,
      explanation: R`<strong>手算秒杀</strong>：$\mathrm{O}\ (Z=8, 1s^2 2s^2 2p^4)$ 扣掉自己剩 5 个同层 + 2 个内层：$\sigma=5\times 0.35+2\times 0.85=3.45 \implies Z^*=8-3.45=\mathbf{4.55}$；$\mathrm{N}\ (Z=7)$ 剩 4 个同层 + 2 个内层：$\sigma=4\times 0.35+2\times 0.85=3.10 \implies Z^*=7-3.10=\mathbf{3.90}$。同周期每右移 1 格，$Z$ 增 1 而 $\sigma$ 仅增 0.35，故 $Z^*$ 稳增 0.65！`
    },
    {
      id: "q-ch2-08", chapter: "ch2", type: "简答/填空", highFreq: true,
      source: "2023–24 期中 填空1",
      stem: R`某元素原子序数小于 36，失去 1 个电子后，角量子数 $l=2$ 的轨道刚好半充满。写出元素符号、周期、族和区。`,
      answer: R`<strong>$\mathrm{Cr}$；第四周期；第 ⅥB 族（第 6 族）；d 区</strong>`,
      explanation: R`<strong>反推流水线</strong>：$l=2$ 是 $d$ 亚层，半充满即 $d^5$；原子序数 $<36$ 说明是第四周期 $3d$ 过渡金属。$\mathrm{Cr}\ ([\mathrm{Ar}]3d^54s^1)$ 失 1 个 $4s$ 电子正好成 $\mathrm{Cr^+}\ ([\mathrm{Ar}]3d^5)$！位于第四周期、ⅥB 族、d 区。`
    },
    {
      id: "q-ch2-09", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择5",
      stem: R`下列各组元素中，按第一电离能 $I_1$ <strong>增加</strong>顺序排列的是：`,
      options: [
        R`$\mathrm{O,\ N,\ F,\ Ne}$`,
        R`$\mathrm{Li,\ Na,\ K,\ Rb}$`,
        R`$\mathrm{Li,\ Be,\ B,\ C}$`,
        R`$\mathrm{C,\ N,\ O,\ F}$`
      ],
      answer: R`<strong>A</strong>`,
      explanation: R`<strong>记住两大反常（IIA&gt;IIIA、VA&gt;VIA）</strong>：B 同主族递减错；C 里 $\mathrm{Be}(2s^2)>\mathrm{B}(2p^1)$ 错；D 里 $\mathrm{N}(2p^3\text{半满})>\mathrm{O}(2p^4)$ 错；<strong>A 正确</strong>：$\mathrm{O < N < F < Ne}$！`
    },
    {
      id: "q-ch2-10", chapter: "ch2", type: "判断", highFreq: true,
      source: "2023–24 期中 判断4",
      stem: R`$\mathrm{C=C}$ 的键能大于 $\mathrm{C-C}$ 的键能，小于 2 倍的 $\mathrm{C-C}$ 的键能。`,
      answer: R`<strong>对（√）</strong>`,
      explanation: R`<strong>人话秒杀</strong>：双键 $= 1\sigma + 1\pi$；肩并肩的 $\pi$ 键比头碰头的 $\sigma$ 键弱，所以 $E_\sigma < E_\sigma + E_\pi < 2E_\sigma$！`
    },
    {
      id: "q-ch2-11", chapter: "ch2", type: "判断", highFreq: true,
      source: "2023–24 期中 判断6（同 2.2 p.105）",
      stem: R`成键原子的价电子层中若无未成对电子，则不能形成共价键。`,
      answer: R`<strong>错（×）</strong>`,
      explanation: R`<strong>两招反杀</strong>：① Be ($2s^2$) 基态无单电子，但可激发重排成 $\mathrm{BeCl_2}$；② 配位共价键只需一方给孤对、另一方给空轨道（如 $\mathrm{H^+ + NH_3 \to NH_4^+}$）。`
    },
    {
      id: "q-ch2-12", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择12",
      stem: R`下列化合物中，同时存在 $\sigma$ 键和 $\pi$ 键的是：`,
      options: [R`$\mathrm{NH_3}$`, R`$\mathrm{H_2O_2}$`, R`$\mathrm{C_2H_6}$`, R`$\mathrm{CO_2}$`],
      answer: R`<strong>D（$\mathrm{CO_2}$）</strong>`,
      explanation: R`前三个全是单键（只有 $\sigma$ 键）；$\mathrm{O=C=O}$ 有 2 根双键，共 $2\sigma + 2\pi$！`
    },
    {
      id: "q-ch2-13", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择11",
      stem: R`下列关于杂化轨道的说法中，<strong>错误</strong>的是：`,
      options: [
        R`能量相近的原子轨道都可以参与杂化`,
        R`$sp$ 杂化轨道的成键能力强于 $p$ 轨道`,
        R`杂化轨道能量重新分配后，有利于轨道间更大重叠`,
        R`杂化轨道成键也需要对称性匹配`
      ],
      answer: R`<strong>A</strong>`,
      explanation: R`<strong>扣字眼必杀</strong>：A 漏掉了最关键的三个字——必须是<strong>“同一原子”</strong>内能量相近的轨道才能杂化！不同原子的轨道不能杂化！`
    },
    {
      id: "q-ch2-14", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择16（老师称考试级难度）",
      stem: R`下列配离子中空间构型是<strong>平面正方形</strong>的是：`,
      options: [
        R`$[\mathrm{BF_4}]^-$`,
        R`$[\mathrm{Cu(NH_3)_4}]^{2+}$`,
        R`$[\mathrm{Ni(H_2O)_4}]^{2+}$`,
        R`$[\mathrm{Zn(NH_3)_4}]^{2+}$`
      ],
      answer: R`<strong>B</strong>`,
      explanation: R`<strong>四配位必背名单</strong>：A、C（弱场 $d^8$）、D（$d^{10}$）全都是 $sp^3$ <strong>正四面体</strong>；平面正方形记住三个代表：<strong>$[\mathrm{Ni(CN)_4}]^{2-}、[\mathrm{Pt(CN)_4}]^{2-}、[\mathrm{Cu(NH_3)_4}]^{2+}$</strong>（其中铜氨 $3d^9$ 有 1 个单电子呈顺磁）！`
    },
    {
      id: "q-ch2-15", chapter: "ch2", type: "简答/填空", highFreq: true,
      source: "2023–24 期中 填空5",
      stem: R`根据杂化轨道理论判断：$\mathrm{PCl_3}$ 构型与杂化？$\mathrm{SO_2Cl_2}$ 构型与杂化？键角 $\mathrm{PCl_3}$ ____ $\mathrm{SO_2Cl_2}$。`,
      answer: R`<strong>三角锥形、$sp^3$；四面体（畸变四面体）、$sp^3$；$<$</strong>`,
      explanation: R`<strong>防坑重点</strong>：$\mathrm{SO_2Cl_2}$ 中心 S 连 2 根 $\mathrm{S=O}$ 双键 + 2 根 $\mathrm{S-Cl}$ 单键，<strong>双键只算 1 域</strong>，共 4 域 0 孤对 $\implies sp^3$ 四面体；$\mathrm{PCl_3}$ 有 1 对孤电子对把键角压小到约 $100^\circ$，故填 $<$。`
    },
    {
      id: "q-ch2-16", chapter: "ch2", type: "简答/填空", highFreq: true,
      source: "2023–24 期中 填空6",
      stem: R`写出配合物 $\mathrm{K[FeCl_2(C_2O_4)(en)]}$ 的中文名称及中心离子的配位数。`,
      answer: R`<strong>二氯(草酸根)(乙二胺)合铁(Ⅲ)酸钾；配位数 = 6</strong>`,
      explanation: R`① 外界 $\mathrm{K^+}$ 说明内界 $-1$，$x + 2(-1) + (-2) + 0 = -1 \implies \mathrm{Fe(III)}$；② 顺序：简单阴离子(二氯) $\to$ 有机阴离子(草酸根) $\to$ 中性有机(乙二胺)；③ 配位数 = $2\times 1 + 1\times 2 + 1\times 2 = \mathbf{6}$！`
    },
    {
      id: "q-ch2-17", chapter: "ch2", type: "简答/填空", highFreq: true,
      source: "2023–24 期中 简答2（必考填表大题！）",
      stem: R`已知实测磁矩：① $\mathrm{K_4[Mn(CN)_6]}$（$\mu = 2.00\,\mathrm{B.M.}$）；② $\mathrm{(NH_4)_2[FeF_5(H_2O)]}$（$\mu = 5.78\,\mathrm{B.M.}$）。分别写出中心离子价电子排布、杂化方式、内外轨类型、未成对电子数。`,
      answer: R`① $\mathrm{Mn^{2+}}(3d^5)$、$d^2sp^3$、内轨型、<strong>1 个</strong>单电子；<br>② $\mathrm{Fe^{3+}}(3d^5)$、$sp^3d^2$、外轨型、<strong>5 个</strong>单电子。`,
      explanation: R`<strong>5 步流水线直接拿满</strong>：① $\mathrm{K_4}\implies$ 内界 $-4 \implies \mathrm{Mn^{2+}}(3d^5)$；$\mu=2.00$ 靠近 $1.73$，低自旋 $u=1$，腾出 2 个空 $3d \implies d^2sp^3$ 内轨八面体。② $(\mathrm{NH_4})_2\implies$ 内界 $-2 \implies \mathrm{Fe^{3+}}(3d^5)$；$\mu=5.78$ 靠近 $5.92$，高自旋 <strong>$u=5$</strong>（千万不能按 2.2 p.111 机械取整成 4！），无空 $3d \implies sp^3d^2$ 外轨八面体。`
    },
    {
      id: "q-ch2-18", chapter: "ch2", type: "判断", highFreq: true,
      source: "2023–24 期中 判断1（同 2.3 p.32）",
      stem: R`同种元素组成的单质一定是非极性分子。`,
      answer: R`<strong>错（×）</strong>`,
      explanation: R`<strong>条件反射反例：臭氧 $\mathrm{O_3}$！</strong>折线形（$116.8^\circ$），实测永久偶极矩 $\mu=0.53\,\mathrm{D}\ne 0$，是极性分子！`
    },
    {
      id: "q-ch2-19", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择9",
      stem: R`下列分子中，偶极矩不为零（极性分子）的是：`,
      options: [R`$\mathrm{CS_2}$`, R`$\mathrm{C_2H_2}$`, R`$\mathrm{H_2S}$`, R`$\mathrm{BCl_3}$`],
      answer: R`<strong>C（$\mathrm{H_2S}$）</strong>`,
      explanation: R`$\mathrm{CS_2、C_2H_2}$（直线）、$\mathrm{BCl_3}$（正三角）均对称抵消 $\mu=0$；$\mathrm{H_2S}$ 有 2 对孤对呈 V 形，不对称，$\mu\ne 0$！`
    },
    {
      id: "q-ch2-20", chapter: "ch2", type: "简答/填空", highFreq: true,
      source: "2.3 p.35 问答4（老师亲口说“必考！”）+ 2023–24 填空8",
      stem: R`(1) 判断各分子对间的作用力：① $\mathrm{C_6H_6-CCl_4}$；② $\mathrm{CH_3OH-H_2O}$；③ $\mathrm{He-H_2O}$；④ $\mathrm{H_2S-H_2O}$。<br>(2) 将 $\mathrm{HF、HCl、HBr、HI}$ 分别按取向力递增和色散力递增排序。`,
      answer: R`(1) ① 仅色散；② 色散+诱导+取向+氢键；③ 色散+诱导；④ 色散+诱导+取向（两者间无常规氢键，若问整个水溶液才有水-水氢键！）；<br>(2) 取向力递增：$\mathrm{HI < HBr < HCl < HF}$；色散力递增：$\mathrm{HF < HCl < HBr < HI}$。`,
      explanation: R`<strong>审题必防坑</strong>：① 别漏“色散力”（全员都有）和“诱导力”（极+非有）；② 严分“$\mathrm{H_2S}$ 与 $\mathrm{H_2O}$ 分子间”和“$\mathrm{H_2S}$ 水溶液中”；③ 看清题目要“递增”还是“递减”！`
    },
    {
      id: "q-ch2-21", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择13（同 2.3 p.33）",
      stem: R`下列各化合物自身分子间<strong>不能</strong>形成氢键的是：`,
      options: [R`$\mathrm{CH_3F}$`, R`$\mathrm{H_3BO_3}$`, R`$\mathrm{C_6H_5NH_2}$`, R`$\mathrm{HNCS}$`],
      answer: R`<strong>A（$\mathrm{CH_3F}$）</strong>`,
      explanation: R`$\mathrm{CH_3F}$ 的 H 全连在 C 上，没有 $\mathrm{F-H}$ 供体，所以自身分子间不能形成氢键！B 有 $\mathrm{O-H}$、C 有 $\mathrm{N-H}$、D ($\mathrm{H-N=C=S}$) 有 $\mathrm{N-H}$ 都可以！`
    },
    {
      id: "q-ch2-22", chapter: "ch2", type: "简答/填空", highFreq: true,
      source: "2023–24 期中 简答1（同 2.3 p.34）",
      stem: R`比较对硝基苯酚和邻硝基苯酚的沸点及在苯中的溶解度大小，并简要说明理由。`,
      answer: R`沸点：<strong>对位 &gt; 邻位</strong>；在苯中溶解度：<strong>邻位 &gt; 对位</strong>。`,
      explanation: R`<strong>平行阅卷 4 踩分点</strong>：① 亮结论；② 邻位基团相近成<strong>分子内氢键</strong>，对位距离远成<strong>分子间氢键</strong>；③ 邻位分子内氢键削弱分子间缔合，易分离故沸点低，对位分子间缔合强沸点高；④ 苯是非极性溶剂，邻位缔合弱且极性基团部分屏蔽更易溶，对位缔合强难被苯拆散故溶解度小。`
    },
    {
      id: "q-ch2-23", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择4",
      stem: R`下列化合物的熔点高低，关系<strong>不正确</strong>的是：`,
      options: [
        R`$\mathrm{SnCl_2 > SnCl_4}$`,
        R`$\mathrm{KF < CaF_2}$`,
        R`$\mathrm{HgI_2 > HgCl_2}$`,
        R`$\mathrm{BaO < MgO}$`
      ],
      answer: R`<strong>C</strong>`,
      explanation: R`<strong>极化大坑！</strong>$\mathrm{Hg^{2+}}$ 是 18e 构型，配变形性超大的 $\mathrm{I^-}$ 相互极化更剧烈、共价性更强，实测熔点 $\mathrm{HgCl_2(277^\circ C) > HgI_2(259^\circ C)}$！A（$\mathrm{Sn^{4+}}$ 强极化使 $\mathrm{SnCl_4}$ 成低熔点分子晶体）、B/D（8e 离子晶体比晶格能）均对。`
    },
    {
      id: "q-ch2-24", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择14",
      stem: R`下列物质的熔、沸点变化顺序正确的是：`,
      options: [
        R`$\mathrm{He > Ne > Ar > Kr}$`,
        R`$\mathrm{SiO_2 > NaCl > NH_3 > N_2}$`,
        R`$\mathrm{H_2O < H_2S < H_2Se < H_2Te}$`,
        R`$\mathrm{NaCl < MgCl_2 < AlCl_3 < SiCl_4}$`
      ],
      answer: R`<strong>B</strong>`,
      explanation: R`<strong>跨晶体排序一眼秒</strong>：B 依次为原子晶体($\mathrm{SiO_2}$) &gt; 离子晶体($\mathrm{NaCl}$) &gt; 氢键分子晶体($\mathrm{NH_3}$) &gt; 纯色散分子晶体($\mathrm{N_2}$)，完美！A 色散反了；C 水有氢键应最高；D 极化导致 $\mathrm{AlCl_3、SiCl_4}$ 熔点暴跌。`
    },
    {
      id: "q-ch2-25", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择18",
      stem: R`下列有关晶体的陈述中，正确的是：`,
      options: [
        R`金属晶体中的金属键具有饱和性与方向性`,
        R`离子晶体的晶格能大小仅与离子的电荷、半径有关`,
        R`非金属元素的氧化物都是分子晶体，熔点较低`,
        R`原子晶体熔化时必须克服共价键力，所以其熔点高于分子晶体的熔点`
      ],
      answer: R`<strong>D</strong>`,
      explanation: R`A 错（金属键<strong>无</strong>饱和性、<strong>无</strong>方向性）；B 错（漏了晶体构型马德隆常数 $M$、排斥指数与极化）；C 错（反例 $\mathrm{SiO_2}$ 是原子晶体）；D 对！`
    },
    {
      id: "q-ch2-26", chapter: "ch2", type: "简答/填空", highFreq: true,
      source: "2023–24 期中 填空2",
      stem: R`判断晶体类型：$\mathrm{NaCl}$ 是离子晶体；$\mathrm{AlN}$ 是____晶体；$\mathrm{SO_3}$ 是____晶体；石墨是____晶体。`,
      answer: R`<strong>原子（共价网络）；分子；混合型（层状混合型）</strong>`,
      explanation: R`必背三组对照：$\mathrm{AlN、BN、SiO_2}$ 原子晶体 vs $\mathrm{Al_2O_3}$ 离子晶体 vs $\mathrm{SO_3、SiCl_4}$ 分子晶体；石墨混合型晶体。`
    },
    {
      id: "q-ch2-27", chapter: "ch2", type: "选择", highFreq: true,
      source: "2023–24 期中 选择17",
      stem: R`下列阳离子中，<strong>变形性</strong>最大的是：`,
      options: [R`$\mathrm{Fe^{2+}}$`, R`$\mathrm{Ca^{2+}}$`, R`$\mathrm{Pb^{2+}}$`, R`$\mathrm{Zn^{2+}}$`],
      answer: R`<strong>C（$\mathrm{Pb^{2+}}$）</strong>`,
      explanation: R`问的是“变形性”（自己电子云多松散容易被拉歪）！四者同 +2 价，$\mathrm{Pb^{2+}}$ 在第六周期（6 层电子、半径最大）又是 <strong>18+2 构型</strong>（$4f^{14}5d^{10}6s^2$），变形性断层第一！`
    },
    {
      id: "q-ch2-28", chapter: "ch2", type: "选择", highFreq: true,
      source: "10-21 课堂新增题（反极化必考！）",
      stem: R`下列碳酸盐中，热稳定性<strong>最差</strong>（最易受热分解）的是：`,
      options: [R`$\mathrm{CaCO_3}$`, R`$\mathrm{PbCO_3}$`, R`$\mathrm{Na_2CO_3}$`, R`$\mathrm{BaCO_3}$`],
      answer: R`<strong>B（$\mathrm{PbCO_3}$）</strong>`,
      explanation: R`$\mathrm{Na^+、Ca^{2+}、Ba^{2+}}$ 全是 8 电子型；$\mathrm{Pb^{2+}}$ 是 <strong>18+2 电子构型</strong>，极化力与对 $\mathrm{CO_3^{2-}}$ 的<strong>反极化作用</strong>最强，把 $\mathrm{C-O}$ 键扯得最松，最易分解！`
    },
    {
      id: "q-ch2-29", chapter: "ch2", type: "简答/填空", highFreq: true,
      source: "2023–24 期中 简答3（+ 2.4 p.51/52 4分/6分模板）",
      stem: R`已知 $\mathrm{CuI}$ 为白色粉末、$\mathrm{AgI}$ 为黄色粉末（同族）。用离子极化理论判断二者水中溶解度大小并解释。`,
      answer: R`<strong>水中溶解度 $\mathrm{CuI > AgI}$</strong>（$\mathrm{AgI}$ 更难溶）。`,
      explanation: R`<strong>4 步满分踩分链</strong>：① 结论 $\mathrm{CuI > AgI}$；② $\mathrm{Cu^+}$ 与 $\mathrm{Ag^+}$ 均为 +1 价 18e 构型阳离子，$\mathrm{Ag^+}$ 半径更大、<strong>自身变形性更强</strong>；③ 遇易变形的 $\mathrm{I^-}$，$\mathrm{Ag^+}$ 与 $\mathrm{I^-}$ 间的<strong>相互极化（附加极化）更强</strong>（颜色白 $\to$ 黄也印证极化加深）；④ 因此 $\mathrm{AgI}$ 键的<strong>共价成分更大</strong>，更难在极性水中电离溶解，故溶解度更小。`
    },

    // ==================== 第三章真题与课堂原题 (26 题) ====================
    {
      id: "q-ch3-01", chapter: "ch3", type: "判断", highFreq: true,
      source: "2025–26 判断6 / 2021–22 判断1,4,6 / 3.1 p.76",
      stem: R`判断正误：(1) 体系向环境放热时内能必然减少；(2) 等压过程一定有 $\Delta H = Q_p$；(3) 气体标准态必须是 298.15 K、100 kPa；(4) 有几种固态物质就有几相。`,
      answer: R`<strong>全部错（× × × ×）</strong>`,
      explanation: R`(1) $\Delta U=Q+W$，外界做功大于放热时内能反而增；(2) 缺“封闭且无非体积功”；(3) 标准态温度任意指定，298.15 K 只是常见表温；(4) 必须排除固溶体和部分合金！`
    },
    {
      id: "q-ch3-02", chapter: "ch3", type: "选择", highFreq: true,
      source: "2025–26 期中 选择1",
      stem: R`关于理想气体混合物，下列公式<strong>错误</strong>的是：`,
      options: [
        R`$p_A V_{\text{总}} = n_A RT$`,
        R`$p_A V_A = n_A RT$`,
        R`$p_{\text{总}} V_A = n_A RT$`,
        R`$p_A = x_A p_{\text{总}}$`
      ],
      answer: R`<strong>B</strong>`,
      explanation: R`分压必须乘<strong>总体积</strong>，分体积必须乘<strong>总压</strong>，B 项同时取分压和分体积直接错！`
    },
    {
      id: "q-ch3-03", chapter: "ch3", type: "选择", highFreq: false,
      source: "2021–22 选择20 & 2023–24 判断10",
      stem: R`密闭容器中装有葡萄糖饱和水溶液、未溶葡萄糖晶体、冰块，上方为水蒸气、$\mathrm{O_2}$ 和 $\mathrm{N_2}$ 混合气，共有几相？`,
      answer: R`<strong>4 相</strong>`,
      explanation: R`1 液相（饱和溶液）+ 2 固相（葡萄糖晶体 + 冰）+ 1 气相（所有混合气体一律算 1 相！）$= 4$ 相。`
    },
    {
      id: "q-ch3-04", chapter: "ch3", type: "简答/填空", highFreq: true,
      source: "2025–26 期中 填空4",
      stem: R`封闭体系吸热 $800\,\mathrm{J}$，反抗 $197.3\,\mathrm{kPa}$ 恒外压膨胀 $0.30\,\mathrm{L}$，求环境对体系做的功 $W$ 及 $\Delta U$。`,
      answer: R`<strong>$W = -59.2\,\mathrm{J}$，$\Delta U = +740.8\,\mathrm{J}$</strong>`,
      explanation: R`利用 $1\,\mathrm{kPa\cdot L} = 1\,\mathrm{J}$：$W = -197.3\times 0.30 = -59.19\,\mathrm{J}$（膨胀为负）；$\Delta U = 800 + (-59.19) = +740.81\,\mathrm{J}$。`
    },
    {
      id: "q-ch3-05", chapter: "ch3", type: "简答/填空", highFreq: true,
      source: "2025–26 期中 填空3",
      stem: R`$373\,\mathrm{K}、101.3\,\mathrm{kPa}$ 下，$1\,\mathrm{mol}$ 液态水汽化吸热 $40.59\,\mathrm{kJ}$，求 $\Delta H$ 和 $\Delta U$。`,
      answer: R`<strong>$\Delta H = +40.59\,\mathrm{kJ}$，$\Delta U = +37.49\,\mathrm{kJ}$</strong>`,
      explanation: R`恒压只做体积功 $\Delta H = Q_p = +40.59\,\mathrm{kJ}$；$\Delta n_g = +1\,\mathrm{mol}$，$\Delta(pV)\approx RT = 8.314\times 373/1000 = 3.101\,\mathrm{kJ}$；$\Delta U = 40.59 - 3.101 = +37.49\,\mathrm{kJ}$。<strong>切忌因等温就误填 $\Delta U=0$！</strong>`
    },
    {
      id: "q-ch3-06", chapter: "ch3", type: "选择", highFreq: true,
      source: "2023–24 选择20 & 2021–22 选择7",
      stem: R`$298.15\,\mathrm{K}$ 时 $2\mathrm{PbS(s)+3O_2(g)\to 2PbO(s)+2SO_2(g)}$ 的 $\Delta_r H_m^\ominus = -843.4\,\mathrm{kJ/mol}$，求 $\xi=1\,\mathrm{mol}$ 时的恒容热 $Q_V$。`,
      answer: R`<strong>$-840.9\,\mathrm{kJ}$</strong>`,
      explanation: R`只数气体：$\Delta\nu_g = 2 - 3 = -1$；$Q_V = \Delta_r U_m^\ominus = -843.4 - (-1)\times 8.314\times 298.15/1000 = -843.4 + 2.48 = \mathbf{-840.9\,\mathrm{kJ}}$！`
    },
    {
      id: "q-ch3-07", chapter: "ch3", type: "选择", highFreq: true,
      source: "3.1 p.77 题11（参考态单质定义必考！）",
      stem: R`下列哪项反应焓等于 $\Delta_f H_m^\ominus[\mathrm{AgI(s)}]$？`,
      options: [
        R`$2\mathrm{Ag(s)+I_2(s)\to 2AgI(s)}$`,
        R`$\mathrm{Ag(s)+\tfrac{1}{2}I_2(s)\to AgI(s)}$`,
        R`$\mathrm{Ag^+(aq)+I^-(aq)\to AgI(s)}$`,
        R`$\mathrm{Ag(s)+\tfrac{1}{2}I_2(g)\to AgI(s)}$`
      ],
      answer: R`<strong>B</strong>`,
      explanation: R`生成焓双条件：① <strong>参考态单质</strong>（常温碘是固态 $\mathrm{I_2(s)}$，排除 C、D）；② 生成 <strong>1 mol</strong> 目标物（排除生成 2 mol 的 A）！`
    },
    {
      id: "q-ch3-08", chapter: "ch3", type: "判断", highFreq: true,
      source: "2025–26 判断7,8 & 3.2 p.58",
      stem: R`判断正误：(1) 孤立体系中凡 $\Delta G > 0$ 的过程一定不能自发发生；(2) $298\,\mathrm{K}$ 时稳定单质的标准摩尔熵 $S_m^\ominus=0$；(3) 放热反应在任何条件下都自发。`,
      answer: R`<strong>全部错（× × ×）</strong>`,
      explanation: R`(1) 孤立体系用 $\Delta S_{\text{孤立}} \ge 0$ 判，绝不能用 $\Delta G$；(2) $0\,\mathrm{K}$ 纯物质完美晶体熵才为 0，298 K 单质 $S_m^\ominus > 0$；(3) 放热但熵减的反应在高温不自发！`
    },
    {
      id: "q-ch3-09", chapter: "ch3", type: "选择", highFreq: true,
      source: "2023–24 选择25 & 11-11 补充题4",
      stem: R`将 ① $\mathrm{LiCl(s)}$、② $\mathrm{Cl_2(g)}$、③ $\mathrm{Li(s)}$、④ $\mathrm{Ne(g)}$、⑤ $\mathrm{I_2(g)}$ 按标准摩尔熵 $S_m^\ominus$ 从小到大排序：`,
      answer: R`<strong>③ $\mathrm{Li(s)}$ &lt; ① $\mathrm{LiCl(s)}$ &lt; ④ $\mathrm{Ne(g)}$ &lt; ② $\mathrm{Cl_2(g)}$ &lt; ⑤ $\mathrm{I_2(g)}$</strong>`,
      explanation: R`先分固/气两档；固相复杂大于单质（$\mathrm{Li < LiCl}$）；气相单原子 $\mathrm{Ne}$ &lt; 双原子 $\mathrm{Cl_2}$ &lt; 更重双原子 $\mathrm{I_2(g)}$！`
    },
    {
      id: "q-ch3-10", chapter: "ch3", type: "简答/填空", highFreq: true,
      source: "2023–24 填空9 & 2022–23 选择19",
      stem: R`(1) 白锡 $\to$ 灰锡低温更稳定、高温白锡更稳定，判断其 $\Delta H$ 和 $\Delta S$ 符号。<br>(2) 某反应 $\Delta_r G_m/(\mathrm{J/mol}) = -4500 + 11T$，什么温度下正向非自发？`,
      answer: R`(1) <strong>$\Delta H < 0$（放热）、$\Delta S < 0$（熵减）</strong>；(2) <strong>$T > 409.1\,\mathrm{K}$</strong>`,
      explanation: R`(1) 低温有利对应放热熵减象限；(2) 正向非自发即 $\Delta_r G_m > 0 \implies 11T > 4500 \implies T > 409.1\,\mathrm{K}$。`
    },
    {
      id: "q-ch3-11", chapter: "ch3", type: "选择", highFreq: true,
      source: "11-04 课堂附加题第2题",
      stem: R`仅用反应吉布斯自由能变 $\Delta_r G_m$ 的正负号（$\Delta_r G_m \le 0$）直接判断方向与限度的严格前提是：`,
      options: [R`等温等压`, R`等温等压且不做膨胀功`, R`等温等容`, R`封闭体系、等温等压且不做非体积功（有用功）`],
      answer: R`<strong>D（注意区分教材泛问法选 A，严格正负号判据必选 D）</strong>`,
      explanation: R`有电功等有用功时一般式为 $\Delta G \le W'$；只有无非体积功（$W'=0$）时才能直接凭 $\Delta G < 0$ 判自发！`
    },
    {
      id: "q-ch3-12", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "2025–26 期中 计算1（必刷模板！）",
      stem: R`$\mathrm{CaO(s)+SO_3(g)\to CaSO_4(s)}$，298 K 数据：$\Delta_f H_m^\ominus(\mathrm{kJ/mol})$ 为 $\mathrm{CaSO_4}:-1434.5,\ \mathrm{CaO}:-634.9,\ \mathrm{SO_3}:-395.7$；$S_m^\ominus(\mathrm{J/(mol\cdot K)})$ 为 $106.5,\ 38.1,\ 256.8$。求：(1) $373\,\mathrm{K}$ 的 $\Delta_r G_m^\ominus$；(2) 逆转温度 $T_*$ 及正向自发温区。`,
      answer: R`<strong>(1) $-333.6\,\mathrm{kJ/mol}$；(2) $T_* = 2144\,\mathrm{K}$，$T < 2144\,\mathrm{K}$ 正向自发</strong>`,
      explanation: R`① $\Delta_r H_m^\ominus = -1434.5 - (-634.9) - (-395.7) = -403.9\,\mathrm{kJ/mol}$；<br>② $\Delta_r S_m^\ominus = 106.5 - 38.1 - 256.8 = -188.4\,\mathrm{J/(mol\cdot K)} = -0.1884\,\mathrm{kJ/(mol\cdot K)}$；<br>③ $\Delta_r G_m^\ominus(373) = -403.9 - 373\times(-0.1884) = \mathbf{-333.6\,\mathrm{kJ/mol}} < 0$；<br>④ $T_* = (-403.9)/(-0.1884) = \mathbf{2144\,\mathrm{K}}$，放热熵减低温有利 $\implies$ <strong>$T < 2144\,\mathrm{K}$ 正向自发</strong>（别忘写不等号！）。`
    },
    {
      id: "q-ch3-13", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "2021–22 期中 计算2（变温+非标必刷！）",
      stem: R`$100^\circ\mathrm{C}$、总压 $100\,\mathrm{kPa}$、空气中 $\mathrm{CO_2}$ 体积分数 $0.03\%$，判断 $\mathrm{MgCO_3(s)\rightleftharpoons MgO(s)+CO_2(g)}$ 能否自发分解？（已知 298 K：$\Delta_r H_m^\ominus=+116.54\,\mathrm{kJ/mol}$，$\Delta_r S_m^\ominus=+175.1\,\mathrm{J/(mol\cdot K)}$）`,
      answer: R`<strong>$\Delta_r G_m = +26.0\,\mathrm{kJ/mol} > 0$，不自发分解</strong>`,
      explanation: R`① 先算 $T=373.15\,\mathrm{K}$ 的标态值：$\Delta_r G_m^\ominus(373.15) = 116.54 - 373.15\times 0.1751 = +51.20\,\mathrm{kJ/mol}$（绝不能拿 298 K 生成自由能直代！）；<br>② 算相对分压商：$0.03\% = 3.0\times 10^{-4}$，$J = (3.0\times 10^{-4}\times 100)/100 = 3.0\times 10^{-4}$；<br>③ $\Delta_r G_m = 51.20 + 0.008314\times 373.15\ln(3.0\times 10^{-4}) = 51.20 - 25.16 = \mathbf{+26.0\,\mathrm{kJ/mol}} > 0$，不自发！`
    },
    {
      id: "q-ch3-14", chapter: "ch3", type: "选择", highFreq: true,
      source: "2022–23 A 选择20",
      stem: R`$1000\,\mathrm{K}$ 时 $\mathrm{C(s)+2H_2(g)\rightleftharpoons CH_4(g)}$ 的 $\Delta_r G_m^\ominus = +19.29\,\mathrm{kJ/mol}$。若总压 $100\,\mathrm{kPa}$，$x(\mathrm{H_2})=0.70, x(\mathrm{CH_4})=0.20, x(\mathrm{N_2})=0.10$，反应向哪进行？`,
      answer: R`<strong>逆向自发</strong>`,
      explanation: R`$\mathrm{C(s)}$ 和惰性 $\mathrm{N_2}$ 均不入 $J$；因 $p_{\text{总}}=100\,\mathrm{kPa}$，$J = 0.20 / 0.70^2 = 0.4082$。$\Delta_r G_m = 19.29 + 0.008314\times 1000\ln(0.4082) = +11.84 > 0 \implies$ 逆向！`
    },
    {
      id: "q-ch3-15", chapter: "ch3", type: "选择", highFreq: true,
      source: "2025–26 期中 选择14（超级杀手坑！）",
      stem: R`某反应 $\Delta_r G_m^\ominus / (\mathrm{J/mol}) = -232600 - 167.7\,(T/\mathrm{K})$，升高温度时标准平衡常数 $K^\ominus$ 如何变化？`,
      options: [R`增大`, R`不变`, R`减小`, R`无法确定`],
      answer: R`<strong>C（减小）</strong>`,
      explanation: R`<strong>别被 $-167.7T$ 骗了！</strong>对照 $\Delta_r G_m^\ominus = \Delta_r H_m^\ominus - T\Delta_r S_m^\ominus$，读出 $\Delta_r H_m^\ominus = -232.6\,\mathrm{kJ/mol} < 0$（<strong>放热反应</strong>）！放热反应升温 $K^\ominus$ <strong>必减小</strong>！（或者直接看 $\ln K^\ominus = 232600/(RT) + 167.7/R$，$T$ 在分母，升温必变小！）`
    },
    {
      id: "q-ch3-16", chapter: "ch3", type: "简答/填空", highFreq: true,
      source: "2023–24 期中 填空3（惰气经典题！）",
      stem: R`$\mathrm{N_2+3H_2\rightleftharpoons 2NH_3}$ 某温度下 $K^\ominus=1.74$，当前各组分分压均 $75.0\,\mathrm{kPa}$，则 $J$ __ $K^\ominus$，向 __ 移动；平衡后恒温恒容加 Ar，产率 __；恒温恒压加 Ar，产率 __。`,
      answer: R`<strong>$>$；逆向；不变；减小</strong>`,
      explanation: R`$p_i/p^\ominus = 0.75 \implies J = 0.75^2/(0.75\times 0.75^3) = 1.778 > 1.74$（逆向）。<strong>恒容加惰气</strong>分压不变 $\to$ 不移（产率不变）；<strong>恒压加惰气</strong>容器吹大稀释分压 $\to$ 向气体增多（左）移，产率减小！`
    },
    {
      id: "q-ch3-17", chapter: "ch3", type: "选择", highFreq: true,
      source: "2022–23 A 选择21",
      stem: R`恒温下 $\mathrm{CaCO_3(s)\rightleftharpoons CaO(s)+CO_2(g)}$ 已达平衡（两固相均有余），再通入少量 $\mathrm{CO_2}$ 重新达平衡（两固相仍存在），容器总压如何变？`,
      answer: R`<strong>不变</strong>`,
      explanation: R`只要两固相还在，平衡分压死死锁在 $p_{\mathrm{CO_2,eq}} = K^\ominus p^\ominus$，同温下 $K^\ominus$ 不变，总压纹丝不动！`
    },
    {
      id: "q-ch3-18", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "2021–22 计算1 & 3.3 p.31（N2O4 加压分解率）",
      stem: R`$\mathrm{N_2O_4(g)\rightleftharpoons 2NO_2(g)}$ 在 $325\,\mathrm{K}、100\,\mathrm{kPa}$ 时平衡分解率为 $50.2\%$，求 $K^\ominus$；若同温加压至 $1000\,\mathrm{kPa}$，求新分解率。`,
      answer: R`<strong>$K^\ominus = 1.348$；加压后新分解率 = $18.1\%$</strong>`,
      explanation: R`套万能推导式 $K^\ominus = \dfrac{4\alpha^2}{1-\alpha^2}\cdot\dfrac{p}{p^\ominus}$：<br>① $100\,\mathrm{kPa}$ 时：$K^\ominus = \dfrac{4(0.502)^2}{1-0.502^2}\times 1 = \mathbf{1.348}$；<br>② 加压至 $1000\,\mathrm{kPa}$（$p/p^\ominus=10$）：$\alpha_2 = \sqrt{\dfrac{1.348}{1.348+40}} = \mathbf{18.1\%}$（加压左移，分解率暴跌）。`
    },
    {
      id: "q-ch3-19", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "2025–26 期中 计算2（全链条反推王者！）",
      stem: R`$\mathrm{CuBr_2(s)\rightleftharpoons CuBr(s)+\tfrac{1}{2}Br_2(g)}$ 在 $450\,\mathrm{K}$ 和 $550\,\mathrm{K}$ 时 $\mathrm{Br_2}$ 平衡分压分别为 $0.6798\,\mathrm{kPa}$ 和 $67.98\,\mathrm{kPa}$。求 $\Delta_r H_m^\ominus、\Delta_r S_m^\ominus$ 及 $298\,\mathrm{K}$ 时的 $\Delta_r G_m^\ominus$ 和 $K^\ominus$。`,
      answer: R`<strong>$\Delta_r H_m^\ominus=+47.38\,\mathrm{kJ/mol}$，$\Delta_r S_m^\ominus=+84.54\,\mathrm{J/(mol\cdot K)}$，$\Delta_r G_m^\ominus(298)=+22.19\,\mathrm{kJ/mol}$，$K^\ominus(298)=1.29\times 10^{-4}$</strong>`,
      explanation: R`<strong>最大坑：系数 $\frac{1}{2}$ 必须开根号！</strong><br>① $K_1^\ominus=\sqrt{0.6798/100}=0.08245$，$K_2^\ominus=\sqrt{67.98/100}=0.8245$；<br>② 范特霍夫反求 $\Delta_r H_m^\ominus = \dfrac{8.314\ln 10}{1/450-1/550} = +47.38\,\mathrm{kJ/mol}$；<br>③ 代回 450 K：$\Delta_r S_m^\ominus = R\ln K_1^\ominus + \Delta_r H_m^\ominus/T_1 = +84.54\,\mathrm{J/(mol\cdot K)}$；<br>④ 外推 298 K：$\Delta_r G_m^\ominus = 47.38 - 298\times 0.08454 = +22.19\,\mathrm{kJ/mol}$，$K^\ominus = e^{-22187/(8.314\times 298)} = 1.29\times 10^{-4}$。`
    },
    {
      id: "q-ch3-20", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "2022–23 计算4（多相固体耗尽临界量）",
      stem: R`$\mathrm{MgCO_3(s)\rightleftharpoons MgO(s)+CO_2(g)}$ 在 $623\,\mathrm{K}$ 时 $K^\ominus=0.191$。向 $0.010\,\mathrm{m^3}$ 含 $0.100\,\mathrm{mol\ MgO}$ 的密闭容器中在 $623\,\mathrm{K}$ 下至少通入多少 mol $\mathrm{CO_2}$ 才能使 $\mathrm{MgO}$ 全转成 $\mathrm{MgCO_3}$？`,
      answer: R`<strong>$0.137\,\mathrm{mol}$</strong>`,
      explanation: R`<strong>算两份账！</strong>① 维持气相平衡分压 $p_{\mathrm{CO_2}}=0.191\times 100=19.1\,\mathrm{kPa}=19100\,\mathrm{Pa}$，需留气体 $n_g = \frac{19100\times 0.010}{8.314\times 623}=0.0369\,\mathrm{mol}$；② 把 $0.100\,\mathrm{mol\ MgO}$ 全部吃掉另耗 $0.100\,\mathrm{mol}$；合计 $0.100+0.0369 = \mathbf{0.137\,\mathrm{mol}}$！`
    },
    {
      id: "q-ch3-21", chapter: "ch3", type: "判断", highFreq: true,
      source: "2025–26 判断9 / 2023–24 判断8 / 11-18 课堂判断",
      stem: R`判断正误：(1) 只要分子碰撞能量足够大就是有效碰撞；(2) 正逆反应活化能大小相等、符号相反；(3) 实测速率指数等于总方程系数则必为基元反应；(4) 所有化学反应速率都随温度升高而增大。`,
      answer: R`<strong>全部错（× × × ×）</strong>`,
      explanation: R`(1) 缺合适取向；(2) 正逆都是正能垒，相减才得 $\Delta H$；(3) 复杂反应也可凑巧相等（如 $\mathrm{H_2+I_2}$）；(4) NO 氧化和酶高温失活随升温减慢！`
    },
    {
      id: "q-ch3-22", chapter: "ch3", type: "简答/填空", highFreq: true,
      source: "2025–26 期中 填空9,10,11",
      stem: R`(1) 某反应由 $27^\circ\mathrm{C}$ 升至 $37^\circ\mathrm{C}$ 速率<strong>增加 1 倍</strong>，求 $E_a$；<br>(2) 某反应仅将 B 加倍速率变 4 倍，仅将 A 加倍速率变 2 倍，求总级数及 $k$ 单位（时间 s）。`,
      answer: R`(1) <strong>$53.6\,\mathrm{kJ/mol}$</strong>；(2) <strong>总三级，$\mathrm{L^2\cdot mol^{-2}\cdot s^{-1}}$</strong>`,
      explanation: R`(1) “增加 1 倍”= 变为 <strong>2 倍</strong>！$E_a = \dfrac{8.314\ln 2}{1/300.15 - 1/310.15} = 53.6\,\mathrm{kJ/mol}$；(2) $m=1, n=2 \implies N=3$，$[k]=[c]^{1-3}\mathrm{s^{-1}}=\mathrm{L^2\cdot mol^{-2}\cdot s^{-1}}$。`
    },
    {
      id: "q-ch3-23", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "2025–26 期中 计算3（控制变量+阿伦尼乌斯一条龙！）",
      stem: R`$650\,\mathrm{K}$ 时 $\mathrm{CO+NO_2\to CO_2+NO}$：组1 $(0.025, 0.040)\to v=2.2\times 10^{-4}$；组2 $(0.050, 0.040)\to 4.4\times 10^{-4}$；组3 $(0.025, 0.120)\to 6.6\times 10^{-4}\ \mathrm{mol\cdot L^{-1}\cdot s^{-1}}$。(1) 求速率方程、总级数与 $k_{650}$（含单位）；(2) 若 $800\,\mathrm{K}$ 时 $k_{800}=23.0$，求 $E_a$。`,
      answer: R`<strong>(1) $v=k c(\mathrm{CO})c(\mathrm{NO_2})$，总二级，$k_{650}=0.22\,\mathrm{L\cdot mol^{-1}\cdot s^{-1}}$；(2) $E_a = 134\,\mathrm{kJ/mol}$</strong>`,
      explanation: R`组1→2：CO 翻倍 $v$ 翻倍 $\implies m=1$；组1→3：$\mathrm{NO_2}$ 变 3 倍 $v$ 变 3 倍 $\implies n=1$；<strong>必写总级数 $N=2$！</strong>$k_{650}=2.2\times 10^{-4}/(0.025\times 0.040)=0.22\,\mathrm{L\cdot mol^{-1}\cdot s^{-1}}$；$E_a = \dfrac{8.314\ln(23.0/0.22)}{1/650-1/800} = 134\,\mathrm{kJ/mol}$。`
    },
    {
      id: "q-ch3-24", chapter: "ch3", type: "计算大题", highFreq: true,
      source: "3.4 p.49（老师亲点：往年考过原题！）",
      stem: R`某一级反应在 $10^\circ\mathrm{C}$ 时 $k_1=1.08\times 10^{-4}\,\mathrm{s^{-1}}$，$60^\circ\mathrm{C}$ 时 $k_2=5.48\times 10^{-2}\,\mathrm{s^{-1}}$。求活化能 $E_a$ 及 $30^\circ\mathrm{C}$ 时的 $k$。`,
      answer: R`<strong>$E_a = 97.6\,\mathrm{kJ/mol}$，$k_{30} = 1.67\times 10^{-3}\,\mathrm{s^{-1}}$</strong>`,
      explanation: R`换开尔文 $T_1=283, T_2=333, T_3=303\,\mathrm{K}$：<br>① $E_a = \dfrac{8.314\ln(5.48\times 10^{-2}/1.08\times 10^{-4})}{1/283 - 1/333} = \mathbf{97.6\,\mathrm{kJ/mol}}$；<br>② $k_{30} = 1.08\times 10^{-4}\exp\!\left[\dfrac{97600}{8.314}\left(\dfrac{1}{283}-\dfrac{1}{303}\right)\right] = \mathbf{1.67\times 10^{-3}\,\mathrm{s^{-1}}}$（别忘乘回 $k_1$！）。`
    },
    {
      id: "q-ch3-25", chapter: "ch3", type: "简答/填空", highFreq: true,
      source: "2023–24 期中 简答4（三步机理消元）",
      stem: R`总反应 $\mathrm{CO+Cl_2\to COCl_2}$：(1) $\mathrm{Cl_2\rightleftharpoons 2Cl\cdot}$（快平衡 $K_1$）；(2) $\mathrm{Cl\cdot+CO\rightleftharpoons COCl\cdot}$（快平衡 $K_2$）；(3) $\mathrm{COCl\cdot+Cl_2\to COCl_2+Cl\cdot}$（慢步 $k_3$）。推速率方程及总级数。`,
      answer: R`<strong>$v = k_3 K_2\sqrt{K_1}\,c(\mathrm{CO})c(\mathrm{Cl_2})^{3/2}$，总级数 $5/2$</strong>`,
      explanation: R`由慢步 $v = k_3 c(\mathrm{COCl\cdot})c(\mathrm{Cl_2})$，依次用 (2) 消 $\mathrm{COCl\cdot}$、用 (1) 消 $\mathrm{Cl\cdot}=\sqrt{K_1 c(\mathrm{Cl_2})}$，合并得 $v=k_{\text{表观}} c(\mathrm{CO})c(\mathrm{Cl_2})^{3/2}$！`
    },
    {
      id: "q-ch3-26", chapter: "ch3", type: "计算大题", highFreq: false,
      source: "2021–22 计算4 & 2025–26 填空6（旧卷防偷袭补丁）",
      stem: R`(1) 反应 $A\to B$ 半衰期与初浓度无关，$27^\circ\mathrm{C}$ 与 $37^\circ\mathrm{C}$ 半衰期分别为 $300\,\mathrm{s}$ 和 $100\,\mathrm{s}$，判级数并求 $E_a$。<br>(2) 298 K 水饱和蒸气压 $3.168\,\mathrm{kPa}$，$\Delta_f G_m^\ominus[\mathrm{H_2O(l)}]=-237.19\,\mathrm{kJ/mol}$，求 $\Delta_f G_m^\ominus[\mathrm{H_2O(g)}]$。`,
      answer: R`(1) <strong>一级，$E_a = 85.0\,\mathrm{kJ/mol}$</strong>；(2) <strong>$-228.63\,\mathrm{kJ/mol}$</strong>`,
      explanation: R`(1) 半衰期与初浓度无关 $\implies$ 一级，$k_2/k_1 = t_{1/2,1}/t_{1/2,2} = 3$，$E_a = \frac{8.314\ln 3}{1/300.15-1/310.15} = 85.0\,\mathrm{kJ/mol}$；<br>(2) $K^\ominus = 3.168/100$，$\Delta_{\text{vap}}G_m^\ominus = -0.008314\times 298\ln(0.03168) = +8.56\,\mathrm{kJ/mol}$，加上 $-237.19$ 得 $-228.63\,\mathrm{kJ/mol}$。`
    },

    // ==================== 第四章全 17 道本节练习 + 2 道计算 (19 题) ====================
    {
      id: "q-ch4-01", chapter: "ch4", type: "判断", highFreq: true,
      source: "4.4 新课件 p.53 判断1",
      stem: R`原电池只有在可逆电池的情况下才能将化学能最大限度地转化为电能，体系做最大功。`,
      answer: R`<strong>对（√）</strong>`,
      explanation: R`恒温恒压下 $-\Delta_r G_m = W'_{\max} = nFE_{\text{可逆}}$，只有电流趋近于 0、无极化损耗的可逆极限才能把自由能全部转化为最大电功。`
    },
    {
      id: "q-ch4-02", chapter: "ch4", type: "判断", highFreq: true,
      source: "4.4 新课件 p.53 判断2",
      stem: R`将 $\mathrm{Zn(s)+Cu^{2+}(aq)\rightleftharpoons Zn^{2+}(aq)+Cu(s)}$ 设计为原电池，若在铜半电池溶液中加入氨水，则电池正负极将无法判断。（已知 $E^\ominus(\mathrm{Cu^{2+}/Cu})=0.342\,\mathrm{V},\ E^\ominus(\mathrm{Zn^{2+}/Zn})=-0.76\,\mathrm{V}$）`,
      answer: R`<strong>错（×）</strong>`,
      explanation: R`加氨水生成 $[\mathrm{Cu(NH_3)_4}]^{2+}$ 使 $c(\mathrm{Cu^{2+}})$ 降低、$E(\mathrm{Cu^{2+}/Cu})$ 下降，但铜氨电对电势（约 $-0.05\,\mathrm{V}$）仍远大于 $-0.76\,\mathrm{V}$，Cu 仍为正极、Zn 仍为负极，并非无法判断！`
    },
    {
      id: "q-ch4-03", chapter: "ch4", type: "判断", highFreq: true,
      source: "4.4 新课件 p.53 判断3（对应伏老师 12-02 警告！）",
      stem: R`以 $\mathrm{MnO_4^-/Mn^{2+}}$ 电对作为原电池正极时，半电池符号可表示为 $\mathrm{MnO_4^-,\ Mn^{2+}\mid Pt\ (+)}$。`,
      answer: R`<strong>错（×）</strong>`,
      explanation: R`<strong>必杀书写细节！</strong>半反应 $\mathrm{MnO_4^- + 8H^+ + 5e^- \rightleftharpoons Mn^{2+} + 4H_2O}$ 有 $\mathrm{H^+}$ 参与，<strong>漏写了 $\mathrm{H^+}$</strong>（及浓度）！`
    },
    {
      id: "q-ch4-04", chapter: "ch4", type: "判断", highFreq: true,
      source: "4.4 新课件 p.53 判断4",
      stem: R`$298\,\mathrm{K}、p(\mathrm{H_2})=100\,\mathrm{kPa}$ 时，电对 $\mathrm{H^+/H_2}$ 在纯水中的电极电势为 $0\,\mathrm{V}$。`,
      answer: R`<strong>错（×）</strong>`,
      explanation: R`纯水中 $[\mathrm{H^+}]=10^{-7}\,\mathrm{mol/L} \ne 1\,\mathrm{mol/L}$，不是标准氢电极！实际 $E = 0 + 0.059\lg(10^{-7}) = \mathbf{-0.414\,\mathrm{V}}$！`
    },
    {
      id: "q-ch4-05", chapter: "ch4", type: "判断", highFreq: true,
      source: "4.4 新课件 p.53 判断5",
      stem: R`因为电对 $\mathrm{Ni^{2+}+2e^-=Ni}$ 的 $E^\ominus=-0.25\,\mathrm{V}$，故 $2\mathrm{Ni^{2+}+4e^-=2Ni}$ 的 $E^\ominus=-0.50\,\mathrm{V}$。`,
      answer: R`<strong>错（×）</strong>`,
      explanation: R`电极电势是<strong>强度性质</strong>，与方程式计量系数无关，翻倍后依然是 $-0.25\,\mathrm{V}$！`
    },
    {
      id: "q-ch4-06", chapter: "ch4", type: "判断", highFreq: true,
      source: "4.4 新课件 p.53 判断6",
      stem: R`在电解食盐水时，阳极是氯离子放电，是因为 $\mathrm{Cl^-}$ 的实际析出电位比 $\mathrm{OH^-}$ 的实际析出电位更小。`,
      answer: R`<strong>对（√）</strong>`,
      explanation: R`阳极氧化看“实际析出电位越低越先放电”。析氧过电位极大（实际推高到约 $+1.8\,\mathrm{V}$），而析氯过电位很小（实际约 $+1.4\,\mathrm{V}$），所以 $\mathrm{Cl^-}$ 实际析出电位更小而优先放电！`
    },
    {
      id: "q-ch4-07", chapter: "ch4", type: "判断", highFreq: true,
      source: "4.4 新课件 p.53 判断7（高危阴险坑！）",
      stem: R`已知氢气在镍电极上的超电位为 $0.21\,\mathrm{V}$。在电解 $0.1\,\mathrm{mol\cdot L^{-1}}$ 镍盐溶液时，$\mathrm{H^+}$ 在阴极镍片上的实际析出电位等于 $-0.21\,\mathrm{V}$。`,
      answer: R`<strong>错（×）</strong>`,
      explanation: R`<strong>巨坑！</strong>中性镍盐水溶液 $[\mathrm{H^+}]=10^{-7}$，理论析出电位本身就是 <strong>$-0.414\,\mathrm{V}$</strong>（不是 $0\,\mathrm{V}$！），再减去超电位 $0.21\,\mathrm{V}$ 约为 <strong>$-0.624\,\mathrm{V}$</strong>！`
    },
    {
      id: "q-ch4-08", chapter: "ch4", type: "判断", highFreq: true,
      source: "4.4 新课件 p.53 判断8（氧浓差腐蚀必考坑！）",
      stem: R`金属表面因氧气分布不均匀而被腐蚀时，金属溶解处是在氧气浓度较大的部位。`,
      answer: R`<strong>错（×）</strong>`,
      explanation: R`<strong>反直觉必考坑！</strong>氧浓差腐蚀中，<strong>富氧处电势高作阴极（受保护）</strong>，<strong>缺氧处（氧浓度较小部位）电势低作阳极（发生溶解腐蚀）</strong>！`
    },
    {
      id: "q-ch4-09", chapter: "ch4", type: "判断", highFreq: true,
      source: "4.4 新课件 p.53 判断9",
      stem: R`实际析出电位越低的电对中的氧化态物质，越优先在阴极放电。`,
      answer: R`<strong>错（×）</strong>`,
      explanation: R`阴极是得电子（还原），实际析出电位<strong>越高（越正）</strong>越容易得电子、越优先放电！阳极才是越低越优先！`
    },
    {
      id: "q-ch4-10", chapter: "ch4", type: "判断", highFreq: true,
      source: "4.4 新课件 p.53 判断10",
      stem: R`电解的实际分解电压往往大于理论分解电压，是由于电解过程中阴阳电极上发生极化作用，使得阳极的实际析出电位升高，而使得阴极的实际析出电位降低。`,
      answer: R`<strong>对（√）</strong>`,
      explanation: R`完美口诀“阳抬高、阴压低”：$E_{\text{分解},r} = (E_{\text{阳},t}+\eta_a) - (E_{\text{阴},t}-\eta_c) = E_{\text{分解},t} + \eta_a + \eta_c > E_{\text{分解},t}$！`
    },
    {
      id: "q-ch4-11", chapter: "ch4", type: "选择", highFreq: true,
      source: "4.4 新课件 p.54 选择1",
      stem: R`由反应 (1) $2\mathrm{FeCl_3+Cu\to 2FeCl_2+CuCl_2}$ 与 (2) $2\mathrm{KMnO_4+10FeSO_4+8H_2SO_4=2MnSO_4+5Fe_2(SO_4)_3+K_2SO_4+8H_2O}$，判断电极电势最大的电对是：`,
      options: [
        R`$\mathrm{Mn^{2+}/MnO_4^-}$`,
        R`$\mathrm{MnO_4^-/Mn^{2+}}$`,
        R`$\mathrm{Fe^{3+}/Fe^{2+}}$`,
        R`$\mathrm{Cu^{2+}/Cu}$`
      ],
      answer: R`<strong>B</strong>`,
      explanation: R`由反应得氧化性强弱 $\mathrm{MnO_4^- > Fe^{3+} > Cu^{2+}}$。<strong>小心 A 项陷阱</strong>：电对必须按“氧化态/还原态（高价在前）”写，所以选 B 不选 A！`
    },
    {
      id: "q-ch4-12", chapter: "ch4", type: "选择", highFreq: true,
      source: "4.4 新课件 p.54 选择2（同 4 p.71 课堂题）",
      stem: R`溶液含 $\mathrm{Cl^-、Br^-、I^-}$，欲只把 $\mathrm{I^-}$ 氧化出来而 $\mathrm{Cl^-、Br^-}$ 留在溶液中，应选的氧化剂是：（$E^\ominus$：$\mathrm{Cl_2/Cl^-}=1.36,\ \mathrm{Br_2/Br^-}=1.07,\ \mathrm{I_2/I^-}=0.54,\ \mathrm{MnO_4^-}=1.491,\ \mathrm{Cr_2O_7^{2-}}=1.33,\ \mathrm{Fe^{3+}}=0.770,\ \mathrm{Cu^{2+}}=0.3402\,\mathrm{V}$）`,
      options: [R`$\mathrm{Cr_2O_7^{2-}}$`, R`$\mathrm{Cu^{2+}}$`, R`$\mathrm{Fe^{3+}}$`, R`$\mathrm{MnO_4^-}$`],
      answer: R`<strong>C（$\mathrm{Fe^{3+}}$）</strong>`,
      explanation: R`区间夹逼：$0.54\,\mathrm{V} < E^\ominus < 1.07\,\mathrm{V}$，唯一命中 <strong>$\mathrm{Fe^{3+}}$（$0.770\,\mathrm{V}$）</strong>！太强会把 $\mathrm{Br^-}$ 也氧化，太弱氧化不动 $\mathrm{I^-}$。`
    },
    {
      id: "q-ch4-13", chapter: "ch4", type: "选择", highFreq: true,
      source: "4.4 新课件 p.55 选择3",
      stem: R`$\mathrm{Fe^{3+}}$ 能把 $\mathrm{I^-}$ 氧化为 $\mathrm{I_2}$，但 $\mathrm{FeF_6^{3-}}$ 却不能氧化 $\mathrm{I^-}$，这表明：`,
      options: [
        R`$E^\ominus(\mathrm{Fe^{3+}/Fe^{2+}}) < E^\ominus(\mathrm{FeF_6^{3-}/FeF_6^{4-}})$`,
        R`$E^\ominus(\mathrm{Fe^{3+}/Fe^{2+}}) = E^\ominus(\mathrm{FeF_6^{3-}/FeF_6^{4-}})$`,
        R`$E^\ominus(\mathrm{Fe^{3+}/Fe^{2+}}) > E^\ominus(\mathrm{FeF_6^{3-}/FeF_6^{4-}})$`,
        R`无法判断`
      ],
      answer: R`<strong>C</strong>`,
      explanation: R`$\mathrm{Fe^{3+}}$ 氧化性高于 $\mathrm{I_2}$，配位成 $\mathrm{FeF_6^{3-}}$ 后氧化性跌到 $\mathrm{I_2}$ 以下，说明 $\mathrm{F^-}$ 配合大幅拉低了电极电势！`
    },
    {
      id: "q-ch4-14", chapter: "ch4", type: "选择", highFreq: true,
      source: "4.4 新课件 p.55 选择4（伏老师 12-09 02:15:52 亲口实锤：往年真题！）",
      stem: R`已知 $E^\ominus$：$\mathrm{Fe^{3+}/Fe^{2+}}=0.77,\ \mathrm{Br_2/Br^-}=1.07,\ \mathrm{H_2O_2/H_2O}=1.78,\ \mathrm{Cu^{2+}/Cu}=0.34,\ \mathrm{Sn^{4+}/Sn^{2+}}=0.15\,\mathrm{V}$，标准状态下能共存的一组是：`,
      options: [
        R`$\mathrm{Sn^{2+},\ Fe^{3+}}$`,
        R`$\mathrm{Fe^{3+},\ Cu}$`,
        R`$\mathrm{H_2O_2,\ Fe^{2+}}$`,
        R`$\mathrm{Fe^{3+},\ Br^-}$`
      ],
      answer: R`<strong>D（$\mathrm{Fe^{3+},\ Br^-}$）</strong>`,
      explanation: R`能共存 = 氧化剂打不过还原剂（$E^\ominus_{\text{氧化剂}} < E^\ominus_{\text{还原剂}}$）：A($0.77>0.15$)、B($0.77>0.34$)、C($1.78>0.77$) 都会打架；只有 D（$0.77 < 1.07$）和平共存！`
    },
    {
      id: "q-ch4-15", chapter: "ch4", type: "选择", highFreq: true,
      source: "4.4 新课件 p.56 选择5",
      stem: R`下列说法中<strong>错误</strong>的是：`,
      options: [
        R`金属在潮湿的空气中主要发生吸氧腐蚀`,
        R`在外加电流保护法中，被保护金属外加直流电源的负极`,
        R`牺牲阳极保护法中，被保护金属作为腐蚀电池的阳极`,
        R`在金属表面涂刷油漆，可以防止腐蚀`
      ],
      answer: R`<strong>C</strong>`,
      explanation: R`<strong>必杀坑</strong>：牺牲阳极保护法中，牺牲的是更活泼金属（作阳极），<strong>被保护金属作阴极</strong>！A、B、D 全对。`
    },
    {
      id: "q-ch4-16", chapter: "ch4", type: "选择", highFreq: true,
      source: "4.4 新课件 p.56 选择6",
      stem: R`下列哪一个反应设计出来的原电池，<strong>不需要</strong>用到惰性电极：`,
      options: [
        R`$\mathrm{Fe^{3+} + Ce^{3+} \to Ce^{4+} + Fe^{2+}}$`,
        R`$\mathrm{Cu^{2+} + Ag + Cl^- \to Cu + AgCl(s)}$`,
        R`$\mathrm{Hg_2Cl_2(s) + H_2(g) \to H^+ + Hg(l) + Cl^-}$`,
        R`$\mathrm{H_2 + Cl_2 \to 2HCl}$`
      ],
      answer: R`<strong>B</strong>`,
      explanation: R`B 的正极是 $\mathrm{Cu^{2+}|Cu}$（铜片），负极是 $\mathrm{Ag|AgCl(s)|Cl^-}$（银片），两极都自带固态导电金属，不需惰性电极！A 全离子、C 含气和液汞、D 全气体，都必须用 Pt/石墨。`
    },
    {
      id: "q-ch4-17", chapter: "ch4", type: "选择", highFreq: true,
      source: "4.4 新课件 p.57 选择7",
      stem: R`若用石墨电极电解 $1\,\mathrm{mol\cdot L^{-1}}\ \mathrm{FeSO_4}$ 和 $1\,\mathrm{mol\cdot L^{-1}}\ \mathrm{ZnSO_4}$ 的混合溶液，则阳极上析出的电解产物是：`,
      options: [R`$\mathrm{OH^-}$`, R`$\mathrm{SO_2}$`, R`$\mathrm{H_2}$`, R`$\mathrm{O_2}$`],
      answer: R`<strong>D（$\mathrm{O_2}$）</strong>`,
      explanation: R`按本课阳极产物决策树：惰性电极（石墨）电解含氧酸盐（$\mathrm{SO_4^{2-}}$）水溶液，$\mathrm{SO_4^{2-}}$ 不放电，$\mathrm{OH^-}$ 放电析出 <strong>$\mathrm{O_2}$</strong>！（注：即便考虑溶液中 $\mathrm{Fe^{2+}}$ 氧化为 $\mathrm{Fe^{3+}}$，四个选项中也无 $\mathrm{Fe^{3+}}$，唯一稳选 D。）`
    },
    {
      id: "q-ch4-18", chapter: "ch4", type: "计算大题", highFreq: true,
      source: "4 p.67–68 课堂大题模板（5步综合题）",
      stem: R`计算 $298\,\mathrm{K}$ 原电池 $\mathrm{Pt\mid Fe^{2+}(1.0),Fe^{3+}(0.10)\parallel NO_3^-(1.0),HNO_2(0.010),H^+(1.0)\mid Pt}$ 的电动势、正负极及总反应。（$E^\ominus(\mathrm{Fe^{3+}/Fe^{2+}})=0.771\,\mathrm{V},\ E^\ominus(\mathrm{NO_3^-/HNO_2})=0.94\,\mathrm{V}$）`,
      answer: R`<strong>$\mathrm{NO_3^-/HNO_2}$ 为正极，$\mathrm{Fe^{3+}/Fe^{2+}}$ 为负极，$E_{\text{电池}}=0.287\,\mathrm{V}$，$\mathrm{NO_3^-+3H^++2Fe^{2+}=HNO_2+H_2O+2Fe^{3+}}$</strong>`,
      explanation: R`① 半反应：$\mathrm{Fe^{3+}+e^-\rightleftharpoons Fe^{2+}}$；$\mathrm{NO_3^-+3H^++2e^-\rightleftharpoons HNO_2+H_2O}$；<br>② 算非标电势：$E(\mathrm{Fe})=0.771+0.059\lg(0.10/1.0)=0.712\,\mathrm{V}$；$E(\mathrm{NO_3^-})=0.94+\frac{0.059}{2}\lg\frac{1.0\times 1.0^3}{0.010}=0.999\,\mathrm{V}$；<br>③ 高正低负得 $E_{\text{电池}}=0.999-0.712=\mathbf{0.287\,\mathrm{V}}$（用 0.0592 为 0.2874 V）。`
    },
    {
      id: "q-ch4-19", chapter: "ch4", type: "计算大题", highFreq: true,
      source: "4.4 新课件 p.35–36（默认判据 c < 10^-5 必练！）",
      stem: R`电解液含均为 $1\,\mathrm{mol/L}$ 的 $\mathrm{Ag^+(+0.799\,\mathrm{V})、Cu^{2+}(+0.337\,\mathrm{V})、Cd^{2+}(-0.403\,\mathrm{V})}$。指出阴极析出顺序，并计算 $\mathrm{Cu}$ 开始析出时剩余 $[\mathrm{Ag^+}]$，判断能否分离完全。`,
      answer: R`<strong>顺序 $\mathrm{Ag\to Cu\to Cd}$；$[\mathrm{Ag^+}]\approx 1.5\times 10^{-8}\,\mathrm{mol/L} < 10^{-5}$，分离完全！</strong>`,
      explanation: R`阴极电势由高到低依次析出。当 $\mathrm{Cu^{2+}}$ 开始析出（$E=0.337\,\mathrm{V}$）时，代入银的能斯特方程：$0.337 = 0.799 + 0.059\lg[\mathrm{Ag^+}] \implies \lg[\mathrm{Ag^+}] = -7.83 \implies [\mathrm{Ag^+}] \approx 1.5\times 10^{-8}\,\mathrm{mol/L} < 10^{-5}\,\mathrm{mol/L}$，分离完全！（<strong>12-09 01:40:22 伏老师踩分铁律：</strong>$10^{-5}$ 考试不给，且算完<strong>必须写上“$< 10^{-5}$，分离完全”才能拿到结论那 1 分！</strong>）`
    }
  ];
})();
