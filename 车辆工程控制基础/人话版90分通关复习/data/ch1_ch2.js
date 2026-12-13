(function () {
  const R = String.raw;
  window.CTRL_DATA.sections.push(
    {
      id: "sec-1",
      chapter: "ch1",
      shortTitle: "第1章 · 绪论与系统分类",
      title: "第一章 · 自动控制原理绪论与系统分类",
      summary: "本章重点在 3 点：反馈纠偏原理、比较元件「同量纲」基本原则、以及线性/定常/动态判别的两大陷阱题",
      pptLabel: "第一章(1).pdf（16页）",
      replayLabel: "第 01–02 讲（09-14、09-16）",
      defaultDeck: "ch1",
      defaultPage: 1,
      topics: [
        {
          id: "t-1-feedback",
          title: "负反馈核心原理、闭环组成框图与“稳准快”三大矛盾",
          priority: "high",
          pages: "第一章 p.2–10, 15–16",
          pptDeck: "ch1",
          pptPage: 9,
          plainHtml: R`<p><strong>闭环控制原理：</strong>开环是“闭着眼按死规矩干活”（不怕失稳，但外面一吹风/一加负载就跑偏）；闭环是“睁眼盯着结果随时纠偏”——用传感器把实际输出量回来，跟目标给定相减算出<strong>偏差 $e$</strong>，只要还有偏差控制器就继续发力，直到把偏差压到尽量小。</p>
          <p><strong>性能三字诀“稳、准、快”</strong>：<strong>稳</strong>（受扰后能不能自己收住，最基本前提）→ <strong>快</strong>（过渡过程冲到目标有多快）→ <strong>准</strong>（稳定后还剩多少稳态误差）。<strong>开环放大倍数 $K$ 调大</strong>通常能变准、变快，但 <strong>$K$ 过大会剧烈振荡甚至闭环失稳</strong>——整门自控课就是在解决“精度与稳定性的矛盾”。</p>`,
          teacher: [
            {
              time: "第01讲 04:29–07:24",
              tag: "成绩构成、考勤、作业与实验原音",
              text: R`<strong>平时 40% + 期末 60%</strong>（期末是全院最严格考试之一）；最后两节课通常点名；每章布置一次作业；实验按组交一份报告、同组同分（第 19 讲确认取消第 2 部分校正实验，做第 1 部分仿真 + 第 3 部分实物 PID）。`,
              audio: "../核对资料/1951790_269-444.mp3"
            },
            {
              time: "第01讲 71:54–72:23 & 85:39–86:54",
              tag: "老师点名记住两句话",
              text: R`① 反馈控制基本原理：<strong>“检测偏差，用以纠正偏差”</strong>；② <strong>比较元件的所有输入必须具有完全相同的物理量纲。</strong>（例如给定是电压 V，输出是转角 rad，必须先经电位器 $k_c$ 变成反馈电压才能进比较点相减）。`
            }
          ],
          methodHtml: R`<ul>
            <li><strong>闭环六大功能元件认清分工</strong>：给定元件（产生参考输入 $e_r$）→ 比较元件（算偏差 $e=e_r-e_c$）→ 放大/校正控制器（把微弱偏差放大并塑形）→ 执行元件（如直流电机，出大力）→ 被控对象（如节气门活瓣）→ 反馈检测元件（传感器，把输出量转为与给定<strong>同量纲</strong>的反馈信号）。</li>
            <li><strong>分辨“跟踪系统”与“恒值（抗扰）系统”</strong>：看参考输入 $r(t)$ 是随时间变化的指令（如油门踏板随动跟踪），还是恒定不变的目标值（如恒温箱/定速巡航重点抵抗外部扰动）。</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>常见概念误区</strong>：“零偏差就等于给被控对象的控制能量为零？”——<strong>错。</strong>带积分环节的控制器，在偏差 $e=0$ 时仍可输出恒定控制力去顶住外部负载扰动；无积分系统则靠保留一个微小稳态偏差来维持输出。</li>
            <li><strong>比较点画图规范</strong>：比较点处必须明确标出反馈支路的 <code>-</code> 号（不标通常默认正反馈，极易算错闭环分母符号）。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch1_p005.jpg", caption: "第一章 p.5 节气门闭环系统物理结构" },
            { src: "assets/slides/ch1_p009.jpg", caption: "第一章 p.9 典型负反馈控制系统方框图与各功能环节" },
            { src: "assets/slides/ch1_p015.jpg", caption: "第一章 p.15 阶跃响应中的“稳、准、快”直观表现" }
          ],
          quizIds: ["q-ch1-02"]
        },
        {
          id: "t-1-classify",
          title: "系统分类判别：线性/非线性、定常/时变、动态/静态",
          priority: "must",
          pages: "第一章 p.11–14",
          pptDeck: "ch1",
          pptPage: 12,
          plainHtml: R`<p>拿一个输入 $r(t)$、输出 $c(t)$ 的方程，<strong>按以下三步</strong>即可判断：</p>
          <ol>
            <li><strong>有没有导数/积分？</strong>有 $\dot c, \ddot c, \dot r, \int r\,dt$ → <strong>动态</strong>；全是纯代数加减乘除 → <strong>静态</strong>。</li>
            <li><strong>是不是每一项都只含一次方的 $c$ 或 $r$？</strong>只要冒出平方/乘积/三角函数（$r^2, c\dot c, \sin c$），或者冒出一个<strong>跟 $r,c$ 无关的常数项 $+3$、固定外源 $+e^{-t}$</strong> → 立刻判<strong>非线性</strong>。（因为零输入时输出不为零，输入翻倍它不翻倍，齐次性不成立）</li>
            <li><strong>变量前面的系数含不含时间 $t$（或固定时刻起跳的外源）？</strong>含 $t$（如 $3t\dot c$、$\cos t\cdot r$）或固定外源 $e^{-t}$ → <strong>时变</strong>；系数全是常数 → <strong>定常（时不变）</strong>。</li>
          </ol>`,
          teacher: [
            {
              time: "第02讲 20:20–32:37",
              tag: "重点掌握 & 课堂陷阱题预警",
              text: R`老师明确要求掌握线性/非线性、定常/时变、静态/动态判别，并亲手在黑板上挖坑：<strong>① $c=2r+3$ 因为常数项 $+3$ 是非线性的；② 系数里出现自然常数 $e$（如 $\dot c + e\cdot c = r$）是陷阱，$e\approx 2.718$ 是常数，不是时变系统。</strong>`
            }
          ],
          methodHtml: R`<p><strong>严谨检验写出这 2 步就能拿满证明分：</strong></p>
          <ul>
            <li><strong>检线性（齐次＋叠加）</strong>：设 $r_1 \to c_1$、$r_2 \to c_2$，代入 $r = a r_1 + b r_2$，检查方程是否仍被 $c = a c_1 + b c_2$ 满足（特别注意零输入 $r=0$ 在零初值下必须推出 $c=0$）。</li>
            <li><strong>检定常（时不变）</strong>：在相同初始条件下，把输入延迟为 $r(t-t_0)$，把输出替换成 $c(t-t_0)$，看方程形式跟把原方程里的所有 $t$ 换成 $t-t_0$ 是否完全一致。</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>作业 1-2(2) 易错题 $\dot c + 5c = e^{-t} + r$</strong>：把 $r$ 作为唯一输入时，固定外加源 $e^{-t}$ 导致它既<strong>非线性</strong>（零输入仍有输出），又<strong>时变</strong>（$r(t)$ 平移时 $e^{-t}$ 的时间起点没跟着平移）。</li>
            <li><strong>“连续 vs 离散”</strong>：本课只考连续系统，离散控制系统不讲不考。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch1_p012.jpg", caption: "第一章 p.12 线性（齐次＋叠加）与时不变性定义" },
            { src: "assets/slides/ch1_p013.jpg", caption: "第一章 p.13 连续/离散、静态/动态与单/多变量分类" },
            { src: "../配图/回放_1951782_00-27-10.jpg", caption: "第02讲课堂板书：c=2r+3 与六道系统分类原题" }
          ],
          quizIds: ["q-ch1-01"]
        }
      ]
    },
    {
      id: "sec-2-1",
      chapter: "ch2",
      shortTitle: "2.1–2.2 物理建模与线性化",
      title: "第二章（上）· 物理系统微分方程建模与线性化",
      summary: "重点掌握三块积木（弹簧质量阻尼、齿轮平方折算、直流电机四式），以及先转 s 域再消元的方法",
      pptLabel: "2-1控制系统的数学模型(1).pdf（p.1–10）",
      replayLabel: "第 03–04 讲、第 08 讲前半",
      defaultDeck: "ch2a",
      defaultPage: 1,
      topics: [
        {
          id: "t-21-throttle",
          title: "机电耦合建模：直流电机四条基本方程 ＋ 多级齿轮折算（电子节气门母题）",
          priority: "must",
          pages: "2-1 建模 p.1–8",
          pptDeck: "ch2a",
          pptPage: 5,
          plainHtml: R`<p>机电系统看着部件多，拆开其实只有<strong>两件事</strong>：① 把后面那一串齿轮、轴、负载的转动惯量和阻尼<strong>全折算到电机转子那一根轴上</strong>（变成一根单轴）；② 写直流电机的 4 条固定关系把电枢电压和电机转角连起来。</p>
          <p><strong>齿轮折算 10 字口诀：</strong>“<strong>惯量阻尼平方折，负载转矩一次折。</strong>”为什么是平方？因为力矩换算乘一次传动比，角速度/角加速度换算又乘一次传动比，合起来就是角位移比 $(\theta_i/\theta_1)^2$（也可以用动能 $\frac{1}{2}J\dot\theta^2$ 相等快速验证）。</p>`,
          teacher: [
            {
              time: "第03讲 31:19–31:44",
              tag: "考试难度说明（含录音）",
              text: R`老师原话：“<strong>我们考试假设要建一个系统的微分方程，它的难度不会比电子节气门这个例子简单太多</strong>，不可能出课本上那种最简单的孤立元件。”`,
              audio: "../核对资料/1982264_1879-1904.mp3"
            },
            {
              time: "第04讲 14:24–14:54 & 第08讲 27:38",
              tag: "必考题型与消元方法（含录音）",
              text: R`“建模和消去中间变量每年都会考。<strong>不要在时域微分方程里硬消中间变量</strong>，先把各元件方程做零初值拉氏变换转成代数方程组再去消元，最后如果题目要微分方程再翻译回时域。”`,
              audio: "../核对资料/1951791_864-894.mp3"
            }
          ],
          methodHtml: R`<p><strong>1. 多级齿轮折算到第 1 轴（电机轴 $\theta_0=\theta_1$）：</strong>记 $q = \dfrac{\theta_2}{\theta_1} = \dfrac{Z_1}{Z_2}$，$k_m = \dfrac{\theta_3}{\theta_1} = \dfrac{Z_1 Z_3}{Z_2 Z_4}$：</p>
          $$J = J_m + J_1 + q^2 J_2 + k_m^2 J_3,\qquad f = f_m + f_1 + q^2 f_2 + k_m^2 f_3,\qquad T_{L,\text{eq}} = k_m T_L$$
          <p><strong>2. 电枢控制直流电机 4 条基本原则（转 $s$ 域零初值）：</strong></p>
          <ul>
            <li>电枢回路 KVL：$E_a(s) = (R_a + L_a s)I_a(s) + E_m(s)$（题若说忽略电感才令 $L_a=0$）；</li>
            <li><strong>反电动势（绝对别漏）</strong>：$E_m(s) = K_e s\Theta_0(s)$（平动音圈电机为 $K_b s X(s)$）；</li>
            <li>电磁转矩：$T(s) = K_T I_a(s)$；</li>
            <li>机械平衡：$T(s) = (Js^2 + fs)\Theta_0(s) + T_{L,\text{eq}}(s)$。</li>
          </ul>
          <p><strong>3. 30 秒消元到最终活瓣转角 $\Theta_c = k_m \Theta_0$（$T_L=0$）：</strong></p>
          $$\frac{\Theta_c(s)}{E_a(s)} = \frac{k_m K_T}{s\big[L_a J s^2 + (L_a f + R_a J)s + (R_a f + K_T K_e)\big]}$$
          <p>再代入闭环 $E_a = k_1(E_r - k_c\Theta_c)$ 移项，即得三阶闭环模型。</p>`,
          trapsHtml: R`<ul>
            <li><strong>五大常见扣分坑</strong>：① 合并机械负载时漏加电机转子自身的 $J_m, f_m$；② 漏写反电动势 $K_e\dot\theta_0$；③ 算完输入轴 $\theta_0$ 忘了乘传动比 $k_m$ 换算到输出轴 $\theta_c$；④ 把电磁转矩 $T$ 与传给减速器的输出转矩 $T_m$ 混为一谈；⑤ 外加负载转矩 $T_L$ 误用平方折算。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch2a_p003.jpg", caption: "2-1 建模 p.3 三轴转矩方程与齿轮齿数比消元" },
            { src: "assets/slides/ch2a_p005.jpg", caption: "2-1 建模 p.5 电机与等效机械负载同轴合并" },
            { src: "assets/slides/ch2a_p006.jpg", caption: "2-1 建模 p.6 直流电机四方程联立消去电流" },
            { src: "assets/slides/ch2a_p007.jpg", caption: "2-1 建模 p.7 闭环反馈放大联立得三阶方程" }
          ],
          quizIds: ["q-ch2-01"]
        },
        {
          id: "t-21-mech-linear",
          title: "多质量弹簧阻尼、储能元件阶次与工作点泰勒线性化",
          priority: "high",
          pages: "2-1 建模 p.8–10 + 第08讲补充",
          pptDeck: "ch2a",
          pptPage: 8,
          plainHtml: R`<p><strong>机械平动题怎么做到 100% 不写错正负号？</strong>把每一个质量块（或无质量连接点）单独圈出来当隔离体：<strong>弹簧只看两端位移差 $k(x_{\text{前}}-x_{\text{后}})$，阻尼只看两端速度差 $f(\dot x_{\text{前}}-\dot x_{\text{后}})$</strong>，无质量连接点就是“左边拉它的力 $=$ 右边拽它的力”。</p>
          <p><strong>线性化一句话讲透：</strong>真实阀门/流体/摆锤都是弯曲曲线 $y=f(x)$，没法用拉氏变换；我们在它日常干活的<strong>平衡工作点 $x_0$</strong> 处拿一根<strong>切线</strong>代替一小段曲线，只算偏离工作点的<strong>小增量</strong>：$\Delta y \approx f'(x_0)\Delta x$。</p>`,
          teacher: [
            {
              time: "第04讲 15:30–25:20 & 28:50",
              tag: "相似系统与储能阶次规律",
              text: R`老师强调：机械平动（$m, f, k$）、机械转动（$J, f, k$）与电学串联 RLC（$L, R, 1/C$）数学形式完全同构；<strong>系统微分方程阶次通常等于独立储能元件数</strong>（动能 $m/J$、势能 $k$、电感 $L$、电容 $C$），注意直流电机转角输出还多了一步运动学积分 $\dot\theta=\omega$。`
            },
            {
              time: "第08讲 83:40–85:54",
              tag: "补充作业原题要求（含录音）",
              text: R`布置两道补充大题（电路＋两质量机械系统），要求<strong>列式、画函数框图、化简并求传递函数</strong>。`,
              audio: "../核对资料/1951794_5020-5154.mp3"
            }
          ],
          methodHtml: R`<p><strong>1. 双质量块耦合“万能秒列法则”（转 $s$ 域直接写）：</strong></p>
          <ul>
            <li>对受力块 $m_1$：<code>（连在 x1 上的全部惯性/阻尼/刚度之和）·X1 −（m1 与 m2 之间的耦合项）·X2 = Fi</code></li>
            <li>对被动块 $m_2$：<code>（连在 x2 上的全部惯性/阻尼/刚度之和）·X2 −（m1 与 m2 之间的耦合项）·X1 = 0</code></li>
          </ul>
          <p><strong>2. 多元非线性函数 $y = f(x_1, x_2)$ 泰勒线性化：</strong>在平衡点 $(x_{10}, x_{20})$ 处求偏导，写增量方程：</p>
          $$\Delta y \approx \left.\frac{\partial f}{\partial x_1}\right|_0 \Delta x_1 + \left.\frac{\partial f}{\partial x_2}\right|_0 \Delta x_2$$`,
          trapsHtml: R`<ul>
            <li><strong>无质量连接点极易漏变量</strong>：像作业 2-22 图 2-31（质量块 $m$ 连弹簧 $k_2$ 到输出节点 $x_o$，节点再经并联 $k_1, f$ 接地），必须同时保留质量位移 $x_1$ 和节点位移 $x_o$ 两个变量，最终是<strong>三阶系统</strong>（$m$、$k_1$、$k_2$ 三个储能状态）。</li>
            <li><strong>线性化适用前提</strong>：只在工作点<strong>小偏差邻域</strong>成立，且工作点处函数必须光滑可导（存在死区、间隙等断点处不能直接泰勒展开）。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch2a_p008.jpg", caption: "2-1 建模 p.8 弹簧阻尼系统建模一般步骤与相似系统" },
            { src: "assets/slides/ch2a_p010.jpg", caption: "2-1 建模 p.10 平衡工作点附近的泰勒切线线性化" },
            { src: "../配图/回放_1951794_00-12-00.jpg", caption: "第08讲课堂例题：含无质量连接点的三阶机械建模" },
            { src: "../配图/回放_1951794_01-25-50.jpg", caption: "第08讲补充作业：电路与两质量块机械系统原图" }
          ],
          quizIds: ["q-ch2-02"]
        }
      ]
    },
    {
      id: "sec-2-2",
      chapter: "ch2",
      shortTitle: "2.3 拉氏变换与反变换",
      title: "第二章（中）· 拉普拉斯变换、性质与部分分式反变换",
      summary: "考试附拉氏变换表，不考复变积分。但 5 类基础变换、带初值微分定理、延迟正弦陷阱、终值定理失效条件、部分分式配方法必须全会",
      pptLabel: "2-1控制系统的数学模型(1).pdf（p.11–25）",
      replayLabel: "第 05–06 讲（09-21 补录、09-28）",
      defaultDeck: "ch2a",
      defaultPage: 11,
      topics: [
        {
          id: "t-22-laplace-props",
          title: "重点 5 类信号变换、微分/延迟/复频移性质与终值定理关键要求",
          priority: "must",
          pages: "2-1 建模 p.11–18",
          pptDeck: "ch2a",
          pptPage: 14,
          plainHtml: R`<p>拉氏变换干的就是一件伟大的事：把令人头大的<strong>微积分方程</strong>，翻译成初中水平的<strong>代数乘除方程</strong>（求导变乘 $s$，积分变除以 $s$，卷积变直接相乘）。</p>
          <p><strong>终值定理 $f(\infty)=\lim_{s\to 0}sF(s)$ 为什么经常坑人？</strong>它相当于拿“直流成分”猜最终稳态值——可如果信号本身正在爆炸发散（有右半平面极点 $e^{+2t}$）或者一直在抖动停不下来（有虚轴极点 $\sin\omega t$），它根本没有常数终点，硬套公式算出来的数字是彻底的假答案。</p>`,
          teacher: [
            {
              time: "第05讲 19:07–20:06 & 40:14–40:33",
              tag: "考试提供变换表 ＋ 四类信号重点（含录音）",
              text: R`<strong>试卷会提供常见拉氏正、反变换表</strong>；但<strong>指数、阶跃、冲激、斜坡</strong>（外加第 09 讲提醒的<strong>单位抛物线 $\frac{1}{2}t^2 \leftrightarrow \frac{1}{s^3}$</strong>）必须熟记，不能现翻表。`,
              audio: "../核对资料/1983541_1147-1206.mp3"
            },
            {
              time: "第06讲 25:57–30:50",
              tag: "终值定理失效反例警告",
              text: R`老师用 $Y(s)=\dfrac{3}{s(s-2)}$ 现场演示：不查极点硬套终值定理会得出 $-\frac{3}{2}$，但真实解是 $-\frac{3}{2}+\frac{3}{2}e^{2t}\to +\infty$。<strong>用终值定理前必须确认约分后 $sF(s)$ 所有极点严格在左半平面。</strong>`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>名称</th><th>时域 $f(t)\ (t\ge 0)$</th><th>拉氏变换 $F(s)$</th><th>考场提醒</th></tr></thead>
            <tbody>
              <tr><td>冲激 / 阶跃 / 斜坡</td><td>$\delta(t),\; 1(t),\; t$</td><td>$1,\; \dfrac{1}{s},\; \dfrac{1}{s^2}$</td><td>三者依次积分 $\leftrightarrow$ 除以 $s$</td></tr>
              <tr><td><strong>单位抛物线</strong></td><td>$\mathbf{\frac{1}{2}t^2}$</td><td>$\dfrac{1}{s^3}$</td><td> 看到 $3t^2$ 必须拆成 $6\times\frac{1}{2}t^2 \leftrightarrow \frac{6}{s^3}$。</td></tr>
              <tr><td>指数信号</td><td>$Ae^{at}$</td><td>$\dfrac{A}{s-a}$</td><td>老师点名“最重要的信号”</td></tr>
              <tr><td>带初值微分定理</td><td>$\dot f(t),\; \ddot f(t)$</td><td>$sF(s)-f(0),\; s^2F-sf(0)-\dot f(0)$</td><td>解带初值微分方程核心</td></tr>
              <tr><td>时移（纯延迟）</td><td>$f(t-T)u(t-T)$</td><td>$e^{-Ts}F(s)$</td><td>必须整个函数的 $t$ 都减了 $T$。</td></tr>
              <tr><td>复频移（衰减包络）</td><td>$e^{-at}f(t)$</td><td>$F(s+a)$</td><td>每个 $s$（含分子）全换成 $s+a$</td></tr>
            </tbody>
          </table>`,
          trapsHtml: R`<ul>
            <li><strong>作业 2-5 延迟正弦必踩坑</strong>：$u(t-t_0)\sin(\omega t)$ 里面的 $t$ 没减 $t_0$，<strong>绝不是 $e^{-t_0 s}\frac{\omega}{s^2+\omega^2}$</strong>。必须先凑成 $\sin[\omega(t-t_0)+\omega t_0]$ 展开和角再套延迟定理。</li>
            <li><strong>作业 2-2(6) 存在性陷阱</strong>：$\cos(2t)/t$ 在 $t\to 0^+$ 呈 $1/t$ 发散不可积，普通单边拉氏变换不存在。</li>
            <li><strong>课件 p.17 笔误勘误</strong>：$\mathcal{L}[f(t)/t] = \int_s^\infty F(u)\,du$，积分下限应为 $s$（课件印漏/错印）。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch2a_p012.jpg", caption: "2-1 建模 p.12 重点四类基础信号（指数、阶跃、冲激、斜坡）" },
            { src: "assets/slides/ch2a_p015.jpg", caption: "2-1 建模 p.15 延迟、复频移与微分定理" },
            { src: "assets/slides/ch2a_p018.jpg", caption: "2-1 建模 p.18 初值定理与终值定理（务必先查极点）" }
          ],
          quizIds: ["q-ch2-04"]
        },
        {
          id: "t-22-inv-laplace",
          title: "部分分式展开求拉氏反变换 & 带初值微分方程全解",
          priority: "high",
          pages: "2-1 建模 p.19–25",
          pptDeck: "ch2a",
          pptPage: 23,
          plainHtml: R`<p>反变换说白了就是<strong>“拆零件＋查表”</strong>：把一个复杂的分式 $F(s)$ 拆成一堆最简单的一阶项 $\frac{K}{s+p}$ 和二阶配方项 $\frac{A(s+a)+B\omega}{(s+a)^2+\omega^2}$，每一小块查表译回时域再加起来。</p>
          <p><strong>记住一个能救命的 10 秒验算习惯：</strong>算完带初值微分方程的时域解 $y(t)$ 后，顺手把 $t=0$ 代进去算一下 $y(0^+)$ 和 $\dot y(0^+)$，跟题干给的初始条件对一下——只要全对上，中间留数就 100% 没算错。</p>`,
          teacher: [
            {
              time: "第06讲 79:11–80:15",
              tag: "考试反变换计算方式说明（含录音）",
              text: R`老师明确确认：<strong>考试绝不要求用复变反演积分定义直接计算拉氏反变换</strong>，重点训练<strong>部分分式展开＋查表</strong>（含单实根、共轭复根、重根三种情形）。`,
              audio: "../核对资料/1951792_4751-4815.mp3"
            }
          ],
          methodHtml: R`<ul>
            <li><strong>情况 1（互异单实根）——手盖留数法</strong>：求 $\dfrac{K_i}{s-p_i}$ 的 $K_i$，直接用手盖住原式分母的 $(s-p_i)$，把 $s=p_i$ 代入剩下所有部分即得。</li>
            <li><strong>情况 2（共轭复根）——配方法最快（免算复数留数）</strong>：把二次分母配方成 $(s+a)^2 + \omega^2$，分子强行拆成 $A(s+a) + B\omega$，立刻对应 $e^{-at}(A\cos\omega t + B\sin\omega t)$。</li>
            <li><strong>情况 3（$r$ 重实根 $(s-p)^r$）</strong>：拆成 $\dfrac{K_r}{(s-p)^r} + \dfrac{K_{r-1}}{(s-p)^{r-1}} + \dots + \dfrac{K_1}{s-p}$，最高次 $K_r$ 直接手盖代入，往下每降一次求一阶导并除以阶乘：$K_{r-k} = \left.\dfrac{1}{k!}\dfrac{d^k}{ds^k}\big[(s-p)^r F(s)\big]\right|_{s=p}$。</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>课件 p.25 求导中间式勘误</strong>：原讲义重极点求导例题中间式漏写了一处因子，应保留 $s(s+3)$ 完整求导。</li>
            <li><strong>第 06 讲板书含初值题修正</strong>：按题干 $y(0^+)=2,\; \dot y(0^+)=1$，正确解系数为 $\frac{11}{2}, -2, -\frac{3}{2}$（板书另一组系数给的右导数是 2，务必养成代回 $t=0^+$ 验算初值的习惯）。</li>
            <li><strong>假分式先长除</strong>：若分子次数 $\ge$ 分母次数，必须先多项式长除拆出常数（对应冲激 $\delta(t)$）再做真分式展开。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch2a_p021.jpg", caption: "2-1 建模 p.21 拉氏反变换与部分分式三种根情况" },
            { src: "assets/slides/ch2a_p023.jpg", caption: "2-1 建模 p.23 共轭复根配方法与查表例题" },
            { src: "assets/slides/ch2a_p025.jpg", caption: "2-1 建模 p.25 重极点求导展开例题" }
          ],
          quizIds: ["q-ch2-05"]
        }
      ]
    },
    {
      id: "sec-2-3",
      chapter: "ch2",
      shortTitle: "2.4 传函、运放电路与框图",
      title: "第二章（下）· 传递函数、典型环节（含运放）与函数框图",
      summary: "掌握复阻抗快速求解 RLC/运放电路、区分零极点分工、掌握框图化简（引出点/比较点移动＋节点设变量保底大招）以及多输入叠加原理",
      pptLabel: "2-2传递函数(1).pdf（全24页）",
      replayLabel: "第 07–09 讲（09-30、10-12、10-14）",
      defaultDeck: "ch2b",
      defaultPage: 1,
      topics: [
        {
          id: "t-23-tf-opamp",
          title: "传递函数零极点物理意义、典型环节与有源运放/RLC 复阻抗快速求解法",
          priority: "must",
          pages: "2-2 传递函数 p.1–12",
          pptDeck: "ch2b",
          pptPage: 8,
          plainHtml: R`<p><strong>零点 vs 极点一句人话分清：</strong><strong>极点决定“长得像什么（命运）”</strong>——实部 $<0$ 收敛、实部 $>0$ 发散、有虚部就振荡；<strong>零点决定“各个模态占多大权重”</strong>——分子上出现 $s$（零点/微分）主要用来<strong>改善动态响应（变快、加超前）</strong>，分母上出现独立 $s$（积分）主要用来<strong>改善稳态精度（消稳态误差）</strong>。</p>
          <p><strong>电路求传函方法（零微分、零出错）：</strong>把电阻当 $R$、电感当 $Ls$、电容当 $\dfrac{1}{Cs}$，全按初中串并联分压/节点 KCL 算；遇到<strong>运算放大器</strong>只记 4 个字——<strong>“虚短（$u_+=u_-$）、虚断（$i_+=i_-=0$）”</strong>。反相输入端接地直接套 $\dfrac{U_o}{U_i} = -\dfrac{Z_f(s)}{Z_1(s)}$ 一秒出答案。</p>`,
          teacher: [
            {
              time: "第07讲 71:35–72:36 & 75:18–75:36",
              tag: "有源运放电路建模要求 & 复阻抗技巧（含录音）",
              text: R`老师看到往年试卷电路传函老写错，专门强调：直接用复阻抗 $Ls$、$\frac{1}{Cs}$ 当欧姆定律算永远不错；<strong>有运算放大器的有源电路也要求能用“虚短、虚断”写出微分方程或传递函数。</strong>`,
              audio: "../核对资料/1951783_4518-4536.mp3"
            },
            {
              time: "第07讲 63:33–64:13",
              tag: "分子/分母 s 项作用总规律",
              text: R`“记住一点：<strong>分子出现 $s$ 项主要改善系统动态性能，分母出现独立 $s$ 项主要改善系统稳态性能。</strong>”`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>典型环节</th><th>标准尾一传函</th><th>物理/电路典型例子与作用</th></tr></thead>
            <tbody>
              <tr><td>比例环节</td><td>$K$</td><td>放大器、杠杆、反相比例运放 $-R_2/R_1$</td></tr>
              <tr><td>惯性环节</td><td>$\dfrac{K}{Ts+1}$</td><td>一阶 RC 低通滤波（$T=RC$），有储能+耗能，输出不能突变</td></tr>
              <tr><td>积分环节</td><td>$\dfrac{K}{s}$</td><td>反相电容积分运放 $-\frac{1}{RCs}$；<strong>输入归零后输出维持不变</strong>；消稳态误差</td></tr>
              <tr><td>一阶微分 / PD</td><td>$1 + \tau s$</td><td>提供超前预测趋势，改善动态平稳性（纯微分 $Ks$ 物理难实现）</td></tr>
              <tr><td>二阶振荡环节</td><td>$\dfrac{\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$</td><td>弹簧-质量-阻尼 / RLC 串联（两种储能元件互相倒腾能量引起振荡）</td></tr>
              <tr><td>纯延迟环节</td><td>$e^{-\tau s}$</td><td>传送带、油管输运延迟 $\tau$ 秒，幅值不变只滞后相位</td></tr>
            </tbody>
          </table>`,
          trapsHtml: R`<ul>
            <li><strong>传递函数前提</strong>：仅适用于<strong>线性定常系统</strong>、且必须在<strong>零初始条件</strong>下定义，它只取决于系统自身结构和参数，跟输入信号无关。</li>
            <li><strong>反相运放别漏负号</strong>：单级反相运放 $\frac{U_o}{U_i} = -\frac{Z_f}{Z_1}$ 自带负号；作业 2-13(e) 原参考答案分子误算成了中间节点，<strong>算完电路传函一定用 $s=0$（电容开路、电感短路）做 5 秒物理极限自检。</strong></li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch2b_p004.jpg", caption: "2-2 传函 p.4 零极点定义与复平面分布意义" },
            { src: "assets/slides/ch2b_p008.jpg", caption: "2-2 传函 p.8 积分环节与有源运放积分电路" },
            { src: "assets/slides/ch2b_p010.jpg", caption: "2-2 传函 p.10 二阶振荡环节物理电路与机械模型" },
            { src: "assets/slides/ch2b_p013.jpg", caption: "2-2 传函 p.13 复杂系统求传函与运放/无源网络例题" }
          ],
          quizIds: ["q-ch2-03"]
        },
        {
          id: "t-23-block",
          title: "函数框图化简、移点原理与多输入（给定＋扰动）叠加法",
          priority: "must",
          pages: "2-2 传递函数 p.14–24",
          pptDeck: "ch2b",
          pptPage: 20,
          plainHtml: R`<p><strong>不必死背教材 33 页那一整张移点表。</strong>框图化简只有两条底层逻辑＋一个通用解法：</p>
          <ul>
            <li><strong>移点唯一原则（保持信号不变）</strong>：引出点从 $G$ 前移到 $G$ 后，主路多乘了 $G$，所以支路补乘 $\frac{1}{G}$；比较点从 $G$ 前移到 $G$ 后，侧路少了 $G$，所以侧路补乘 $G$。</li>
            <li><strong>通用解法（交叉嵌套框图直接求解）</strong>：实在看不出怎么移点，直接在每个比较点后面标个字母 $E_1, E_2$，顺着箭头写 2 行线性代数方程直接消元——不用背梅森公式，也不用画 5 遍草图，不易出错。</li>
            <li><strong>多输入（给定 $R$ ＋ 扰动 $N$）</strong>：永远用<strong>叠加原理</strong>——求 $C/R$ 就令 $N=0$；求 $C/N$ 就令 $R=0$（<strong>令 $R=0$ 时主反馈减号 <code>-</code> 必须留下来变成 <code>-1</code>，不能跟着 $R$ 一起擦掉。</strong>）。</li>
          </ul>`,
          teacher: [
            {
              time: "第08讲 54:33–57:08",
              tag: "开环传递函数定义警告",
              text: R`老师反复提醒：<strong>“系统的开环传递函数 $G(s)H(s)$ 是指闭环控制系统在主比较点之前断开后，整个回路上传递函数的乘积。不要理解成‘开环系统的传递函数’。”</strong>`
            },
            {
              time: "第09讲 04:43–06:11 & 第13讲 12:10–24:50",
              tag: "移点总原则与扰动框图防错",
              text: R`“变换前后<strong>前向通道乘积不变、各独立回路乘积不变</strong>；含外部扰动化简时最容易把变形后的正反馈和负反馈符号搞反，多用叠加原理逐路算。”`
            }
          ],
          methodHtml: R`<ul>
            <li><strong>三大基本连接</strong>：串联 $G_1 G_2$（本课框图默认无负载效应）；并联 $G_1 \pm G_2$；负反馈 $\Phi_- = \dfrac{G}{1+GH}$，正反馈 $\Phi_+ = \dfrac{G}{1-GH}$。</li>
            <li><strong>给定＋扰动标准单回路四公式</strong>（扰动 $N$ 以正号加在 $G_1, G_2$ 之间，记环路 $L = G_1 G_2 H$）：
              $$\frac{C}{R} = \frac{G_1 G_2}{1+L},\quad \frac{E}{R} = \frac{1}{1+L},\quad \frac{C}{N} = \frac{G_2}{1+L},\quad \frac{E}{N} = -\frac{G_2 H}{1+L}$$
            </li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>本班不考信号流图和梅森公式</strong>（第 01 讲明确划掉），老老实实用框图等效或节点方程法即可。</li>
            <li><strong>课件 p.19 小图勘误</strong>：独立反馈小图输入/输出标反，应以 $\theta_c$ 为输入、$E_c$ 为输出。</li>
            <li><strong>扰动点在输出端时</strong>：$C = G_1 G_2 E + N \implies \dfrac{C}{N} = \dfrac{1}{1+L},\; \dfrac{E}{N} = -\dfrac{H}{1+L}$，别死套中间注入公式。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch2b_p017.jpg", caption: "2-2 传函 p.17 负反馈闭环与开环传函 GH 定义" },
            { src: "assets/slides/ch2b_p020.jpg", caption: "2-2 传函 p.20 引出点与比较点移动等效法则" },
            { src: "assets/slides/ch2b_p024.jpg", caption: "2-2 传函 p.24 给定与双通道扰动叠加框图例题" },
            { src: "../配图/回放_1951784_00-57-00.jpg", caption: "第09讲课堂板书：两路扰动拆解与叠加原理" }
          ],
          quizIds: ["q-ch2-06"]
        }
      ]
    }
  );
})();
