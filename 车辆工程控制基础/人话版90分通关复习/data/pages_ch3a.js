(function () {
  const R = String.raw;
  window.CTRL_PAGES = window.CTRL_PAGES || [];
  window.CTRL_PAGES.push(
    {
      id: "u-ch3-1",
      chapter: "ch3",
      shortTitle: "3.1–3.2 典型输入与一阶系统（p.1–24）",
      title: "第三章（1）· 典型输入信号与一阶系统时间响应",
      deck: "ch3",
      pptLabel: "第三章讲义(1).pdf（p.1–24，24页）",
      replayLabel: "第 09 讲后半、第 10 讲前半",
      slides: [
        {
          id: "ch3-s001",
          pageLabel: "讲义 p.1",
          pdfPage: 1,
          src: "assets/slides/ch3_p001.jpg",
          title: "第三章封面：控制系统的时间响应分析",
          level: "brief",
          explainHtml: R`<p>本章封面页，可略看。第二章已经学会给系统建立微分方程和传递函数，本章正式进入“分析”阶段：直接把时间 $t$ 作为横轴，求解系统在给定输入下的输出曲线，并用它定量评价系统的“稳、准、快”。</p>`
        },
        {
          id: "ch3-s002",
          pageLabel: "讲义 p.2",
          pdfPage: 2,
          src: "assets/slides/ch3_p002.jpg",
          title: "第三章内容目录（3-1 至 3-6）",
          level: "brief",
          explainHtml: R`<p>全章结构导航，可略看。全章按“基本概念与性能指标 → 一阶系统 → 二阶系统 → 高阶降阶 → 稳定性判据 → 稳态误差”六节展开，前四节聚焦动态响应，后两节专攻稳定性与稳态精度。</p>`,
          teacher: [
            {
              time: "第09讲 70:47–73:51",
              text: R`老师在开篇明确主次：<strong>一阶与二阶响应、稳定性判据、稳态误差</strong>是第三章主线；高阶系统的时间响应要求相对低一些，重点掌握主导极点降阶思想即可。`
            }
          ]
        },
        {
          id: "ch3-s003",
          pageLabel: "讲义 p.3",
          pdfPage: 3,
          src: "assets/slides/ch3_p003.jpg",
          title: "3-1 节封面：时间响应及系统性能指标",
          level: "brief",
          explainHtml: R`<p>节过渡页，可略看。本节先约定统一的初始状态与测试输入信号，再定义评价响应好坏的五个核心时域指标。</p>`
        },
        {
          id: "ch3-s004",
          pageLabel: "讲义 p.4",
          pdfPage: 4,
          src: "assets/slides/ch3_p004.jpg",
          title: "用拉氏变换求解微分方程：零输入响应与零状态响应",
          level: "normal",
          explainHtml: R`<p>这一页用一道二阶常系数微分方程复习拉氏变换解方程的流程，并引出响应的两个来源：已知 $\ddot y(t)+5\dot y(t)+6y(t)=6$（右端为幅值 6 的阶跃输入），初值 $y(0)=2,\; \dot y(0)=2$。</p>
          <ol>
            <li><strong>两边取拉氏变换</strong>：$\big[s^2 Y(s)-sy(0)-\dot y(0)\big]+5\big[sY(s)-y(0)\big]+6Y(s)=\dfrac{6}{s}$，把含 $Y(s)$ 的项合并到左侧，初值项移到右侧。</li>
            <li><strong>拆成两项看物理来源</strong>：除过 $(s^2+5s+6)=(s+2)(s+3)$ 后，输出分成两部分——
              $$Y(s)=\underbrace{\frac{6}{s(s+2)(s+3)}}_{\text{零状态响应 }Y_{zs}(s)}+\underbrace{\frac{sy(0)+\dot y(0)+5y(0)}{(s+2)(s+3)}}_{\text{零输入响应 }Y_{zi}(s)}$$
              前一项由外部输入单独产生（初值为零时只剩它），后一项由系统初始储能单独产生（没有外加输入时只剩它）。</li>
            <li><strong>部分分式反变换</strong>：代入 $y(0)=2,\; \dot y(0)=2$ 得 $Y(s)=\dfrac{6}{s(s+2)(s+3)}+\dfrac{2s+12}{(s+2)(s+3)}=\dfrac{1}{s}+\dfrac{5}{s+2}-\dfrac{4}{s+3}$，反变换即得 $y(t)=1+5e^{-2t}-4e^{-3t}$。代回检验：$y(0)=1+5-4=2$、$\dot y(0)=-10+12=2$、$y(\infty)=1$，完全吻合。</li>
          </ol>`,
          noteHtml: R`<p><strong>看页细节提醒：</strong>本页中部拉氏变换展开式重复排印了两行，属于排版冗余；右侧零输入响应项分子分母同时写了一个公共因子 $s$，约去后即为 $\dfrac{sy(0)+\dot y(0)+5y(0)}{(s+2)(s+3)}$。</p>`
        },
        {
          id: "ch3-s005",
          pageLabel: "讲义 p.5",
          pdfPage: 5,
          src: "assets/slides/ch3_p005.jpg",
          title: "典型初始状态（零状态约定）",
          level: "normal",
          explainHtml: R`<p>上一页已经看到，输出响应同时受“外部输入”和“初始状态”影响。为了公平比较不同控制系统本身的响应特性，工程上统一规定在施加测试信号前的 $t=0^-$ 时刻系统处于<strong>零初始状态</strong>：</p>
          $$c(0^-)=\dot c(0^-)=\ddot c(0^-)=\cdots=0$$
          <p><strong>注意这里的“零”不是绝对静止在零刻度，而是“相对于平衡工作点的增量为零”。</strong>例如汽车原本正以 $80\,\mathrm{km/h}$ 匀速巡航，此时车速、加速度相对于 $80\,\mathrm{km/h}$ 平衡点的偏差均为零，再给一个目标提速指令，就可以直接按零状态模型处理，直接用 $C(s)=G(s)R(s)$ 求输出响应。</p>`
        },
        {
          id: "ch3-s006",
          pageLabel: "讲义 p.6",
          pdfPage: 6,
          src: "assets/slides/ch3_p006.jpg",
          title: "时域分析法与瞬态响应、稳态响应的概念",
          level: "normal",
          explainHtml: R`<p><strong>时域分析法</strong>最直接：拿到微分方程或传递函数后，直接把输出 $c(t)$ 作为时间 $t$ 的函数算出来，看波形评价系统好坏。</p>
          <p>对于一个稳定的线性控制系统，任何时间响应都可以按时间进程分成两段来看：</p>
          <ul>
            <li><strong>瞬态响应（暂态响应）</strong>：从 $t=0$ 启动到响应稳定下来之前的过渡过程，它随时间推移最终衰减为零，决定了系统<strong>反应快不快、晃动剧不剧烈</strong>。</li>
            <li><strong>稳态响应</strong>：瞬态分量衰减完毕后，在 $t\to\infty$ 时持续存在的响应分量，用来衡量系统最终<strong>跟得准不准</strong>。</li>
          </ul>`
        },
        {
          id: "ch3-s007",
          pageLabel: "讲义 p.7",
          pdfPage: 7,
          src: "assets/slides/ch3_p007.jpg",
          title: "图 3-1 单位阶跃下的瞬态响应与稳态响应",
          level: "normal",
          explainHtml: R`<p>对照图 3-1 理解“瞬态”与“稳态”在波形上的分界：输入为高度 1 的单位阶跃后，输出 $c(t)$ 从 0 起步，先冲过 1 再来回摆动，在 $t_1$ 时刻之前波动明显，这一整段过渡区叫<strong>瞬态响应</strong>；$t_1$ 之后曲线基本贴平在常值 1 上，进入<strong>稳态响应</strong>。</p>
          <p>图中文字点出了时域分析的三把尺子：如果 $t\to\infty$ 时 $c(t)$ 收敛于有限稳态值，系统才<strong>稳定</strong>（发散或等幅震荡不停都不稳定）；瞬态段看<strong>动态特性（快、稳）</strong>，稳态段看<strong>稳态精度（准）</strong>。</p>`,
          noteHtml: R`<p><strong>概念辨析：</strong>稳态响应不一定是水平直线。阶跃输入下稳态响应是常数，但斜坡输入下稳态响应是斜直线，正弦输入下稳态响应是同频正弦波——只要“暂态衰减项消失后剩下的长期规律”，都叫稳态响应。</p>`
        },
        {
          id: "ch3-s008",
          pageLabel: "讲义 p.8",
          pdfPage: 8,
          src: "assets/slides/ch3_p008.jpg",
          title: "典型实验信号的选取原则与五种常用输入",
          level: "key",
          explainHtml: R`<p>真实车辆运行时的油门、方向盘或路面激励千变万化，没法挨个去算响应，因此控制理论挑选了五种标准“考题信号”来给系统做体检。选信号必须同时满足三条：<strong>① 数学简单好算；② 能把系统逼到较严苛的工况（比如阶跃瞬间跳变）；③ 具有代表性，能反映典型实际工况</strong>。</p>
          <p>前四种用于本章时域分析，第五种正弦信号留到第五章频域分析。请把时域四兄弟的表达式、拉氏变换和内在求导关系一次记牢：</p>
          <table class="nice-table">
            <thead><tr><th>典型输入</th><th>时间表达式（$t > 0$）</th><th>拉氏变换 $R(s)$</th><th>工程模拟工况</th></tr></thead>
            <tbody>
              <tr><td>单位脉冲（冲激）</td><td>$\delta(t)$</td><td>$1$</td><td>极短时间强冲击（如车轮压过减速带瞬间）</td></tr>
              <tr><td>单位阶跃</td><td>$1(t)$</td><td>$1/s$</td><td>指令突然切换（如定速巡航突然改设定车速）</td></tr>
              <tr><td>单位斜坡（速度）</td><td>$t$</td><td>$1/s^2$</td><td>目标匀速变化（如跟车时前车匀速远离）</td></tr>
              <tr><td>单位抛物线（加速度）</td><td>$\frac{1}{2}t^2$</td><td>$1/s^3$</td><td>目标匀加速变化（如前车匀加速驶离）</td></tr>
            </tbody>
          </table>
          <p><strong>核心规律：</strong>从下往上逐行看，<strong>抛物线求导 $\to$ 斜坡，斜坡求导 $\to$ 阶跃，阶跃求导 $\to$ 脉冲</strong>；拉氏域每求一次导就乘一个 $s$（$1/s^3 \to 1/s^2 \to 1/s \to 1$）。这条求导/积分链会在后面 p.23 直接用来由一个响应秒推其他响应。</p>`,
          teacher: [
            {
              time: "第05讲补录 40:14–40:33",
              text: R`虽然期末试卷会附常见拉氏变换表，但老师明确要求<strong>指数、阶跃、冲激、斜坡</strong>这几类最基本的典型信号变换必须熟记，做题时要脱口而出。`,
              audio: "../核对资料/1983541_2414-2433.mp3"
            }
          ]
        },
        {
          id: "ch3-s009",
          pageLabel: "讲义 p.9",
          pdfPage: 9,
          src: "assets/slides/ch3_p009.jpg",
          title: "典型信号 1：阶跃信号",
          level: "normal",
          explainHtml: R`<p>阶跃信号在 $t \le 0$ 时为 $0$，$t > 0$ 时瞬间跳变到常值 $A$，拉氏变换为 $R(s)=\dfrac{A}{s}$；当 $A=1$ 时称为<strong>单位阶跃信号</strong> $1(t)$（也记作 $u(t)$）。</p>
          <p>为什么后续定义性能指标几乎全用阶跃信号？因为它在 $t=0$ 处存在无限陡的瞬时跳变，对系统来说属于很严苛的突变指令：如果系统在阶跃下既不剧烈振荡、又能很快跟上，那么面对平时更平缓的实际操作通常都能表现良好。</p>`
        },
        {
          id: "ch3-s010",
          pageLabel: "讲义 p.10",
          pdfPage: 10,
          src: "assets/slides/ch3_p010.jpg",
          title: "典型信号 2：斜坡信号（速度信号）",
          level: "normal",
          explainHtml: R`<p>斜坡信号在 $t > 0$ 时按恒定斜率 $A$ 线性上升：$r(t)=At$，拉氏变换为 $R(s)=\dfrac{A}{s^2}$；当 $A=1$ 时称为单位斜坡信号。因为它的导数（变化速度）是常数 $A$，所以也叫<strong>速度信号</strong>。</p>
          <p>它在位置随动、匀速跟车等场景中非常常见：阶跃只考验系统“能不能停在目标点”，斜坡则进一步考验系统“能不能跟上正在匀速移动的目标，落后多少距离”。</p>`
        },
        {
          id: "ch3-s011",
          pageLabel: "讲义 p.11",
          pdfPage: 11,
          src: "assets/slides/ch3_p011.jpg",
          title: "典型信号 3：等加速度信号（抛物线信号）",
          level: "normal",
          explainHtml: R`<p>等加速度信号（抛物线信号）在 $t > 0$ 时表达式为 $r(t)=\dfrac{1}{2}At^2$，二次求导后得到恒定加速度 $A$，其拉氏变换为：</p>
          $$\mathcal{L}\!\left\{\frac{1}{2}At^2\right\}=\frac{A}{s^3}$$
          <p>当 $A=1$ 时称为单位抛物线信号 $\dfrac{1}{2}t^2$。它用于测试系统跟踪匀加速目标的能力，对系统结构的考验比斜坡更严格。</p>`,
          noteHtml: R`<p><strong>高危易错点（第 09 讲老师强调）：</strong>标准抛物线前面<strong>一定带有 $\dfrac{1}{2}$</strong>。后面 3-6 节算稳态误差时，如果题目给出 $r(t)=3t^2$，必须先改写成 $6\times\left(\dfrac{1}{2}t^2\right)$，加速度幅值是 $A=6$ 而不是 $3$（对应的 $R(s)=\dfrac{6}{s^3}$）。</p>`
        },
        {
          id: "ch3-s012",
          pageLabel: "讲义 p.12",
          pdfPage: 12,
          src: "assets/slides/ch3_p012.jpg",
          title: "典型信号 4：脉冲信号（冲激信号）的工程定义",
          level: "normal",
          explainHtml: R`<p>真实世界里不可能产生“宽度绝对为零、高度无穷大”的信号，因此先从工程近似出发理解图 3-5(a)：构造一个宽度为 $\varepsilon$、高度为 $\dfrac{1}{\varepsilon}$ 的矩形窄脉冲，它的面积（即冲量）恒等于 $\varepsilon \times \dfrac{1}{\varepsilon} = 1$。</p>
          <p>不断压窄宽度让 $\varepsilon \to 0$，矩形越来越瘦、越来越高，但面积始终保持为 1，极限形态就是图 3-5(b) 的理想单位冲激 $\delta(t)$。只要工程上的短时冲击持续时间远小于系统的时间常数，就可以近似看作脉冲信号。</p>`
        },
        {
          id: "ch3-s013",
          pageLabel: "讲义 p.13",
          pdfPage: 13,
          src: "assets/slides/ch3_p013.jpg",
          title: "单位脉冲函数（狄拉克函数）的抽象定义与筛选性质",
          level: "normal",
          explainHtml: R`<p>数学上用两条广义函数性质来刻画单位脉冲 $\delta(t)$：</p>
          <ul>
            <li><strong>定义 1（面积归一化）</strong>：除 $t=0$ 外处处为零，在 $t=0$ 处趋于无穷大，但全轴积分面积严格等于 1，即 $\int_{-\infty}^{+\infty}\delta(t)\,dt=1$。</li>
            <li><strong>定义 2（筛选 / 采样性质）</strong>：任意在 $t=0$ 处连续的函数 $f(t)$ 与 $\delta(t)$ 相乘再积分，会把函数在 $t=0$ 处的值“筛”出来：$\int_{-\infty}^{+\infty}\delta(t)f(t)\,dt=f(0)$。</li>
          </ul>
          <p>把 $f(t)=e^{-st}$ 代入定义 2，立刻得到最重要的结论：$\mathcal{L}\{\delta(t)\}=e^{0}=1$。因此在零初始状态下，系统在单位脉冲下的输出 $G(s)\cdot 1 = G(s)$，即<strong>传递函数 $G(s)$ 的拉氏反变换就是系统的单位脉冲响应 $g(t)$</strong>。</p>`
        },
        {
          id: "ch3-s014",
          pageLabel: "讲义 p.14",
          pdfPage: 14,
          src: "assets/slides/ch3_p014.jpg",
          title: "瞬态响应性能指标（td, tr, tp, ts）与阶跃曲线读图",
          level: "key",
          explainHtml: R`<p>在零初始状态、单位阶跃输入下，我们用图 3-7 所示的五个定量指标来刻画瞬态响应。本页先给出反映<strong>响应快速性</strong>的四个时间指标，对照图中紫红虚线逐一认准：</p>
          <ol>
            <li><strong>延迟时间 $t_d$</strong>：响应曲线<strong>第一次</strong>达到稳态终值 $50\%$ 所需的时间（图中对应纵坐标 $0.5$ 处的横坐标）。</li>
            <li><strong>上升时间 $t_r$</strong>：存在两种定义，必须按系统是否振荡区分使用——
              <ul>
                <li>对<strong>无振荡的单调系统</strong>（如一阶系统、过阻尼/临界阻尼二阶系统），曲线永远碰不到终值 $100\%$，故定义为从终值 <strong>$10\%$ 上升到 $90\%$</strong> 所需时间；</li>
                <li>对<strong>有振荡的欠阻尼系统</strong>（如图 3-7），通常定义为从 <strong>$0$ 第一次上升到终值 $100\%$</strong> 所需时间。</li>
              </ul>
            </li>
            <li><strong>峰值时间 $t_p$</strong>：有振荡的系统越过终值后，到达<strong>第一个最高峰</strong>所需的时间。</li>
            <li><strong>调节时间 $t_s$</strong>：响应曲线进入终值附近的 $\pm\Delta$ 误差带（工程通常取 $\Delta=2\%$ 或 $5\%$），<strong>并且此后永远不再跑出该误差带</strong>所需的最短时间。</li>
          </ol>`,
          noteHtml: R`<p><strong>三个最容易丢分的理解误区（第 10 讲重点提示）：</strong></p>
          <ul>
            <li>不要把延迟时间 $t_d$ 和传递函数里的纯延迟环节 $e^{-\tau s}$ 混为一谈；</li>
            <li>峰值时间 $t_p$ 是到达<strong>首个波峰</strong>的时间（对应半个振荡周期），不是完整振荡周期；</li>
            <li>调节时间 $t_s$ 必须满足“<strong>进入且保持在内</strong>”。如图 3-7 中曲线在 $t_r$ 处早就穿过误差带了，但后面又冲出去，所以不能算 $t_s$，必须等到最后一次进入 $\pm\Delta$ 且不再越界的那一刻。</li>
          </ul>`,
          teacher: [
            {
              time: "第10讲 03:44–09:55",
              text: R`老师总结指标分工：<strong>$t_d, t_r, t_p, t_s$ 这四个时间指标总体反映系统的快速性</strong>；下一页的超调量则反映系统的平稳性与相对稳定性。`
            }
          ]
        },
        {
          id: "ch3-s015",
          pageLabel: "讲义 p.15",
          pdfPage: 15,
          src: "assets/slides/ch3_p015.jpg",
          title: "第五个瞬态指标：超调量 σ%",
          level: "key",
          explainHtml: R`<p>第五个瞬态指标是<strong>超调量</strong>（讲义记作 $\sigma\%$，部分教材与公式表也记作 $M_p$），定义为响应最高峰超出稳态终值的部分占稳态终值的百分比：</p>
          $$\sigma\% = \frac{h(t_p) - h(\infty)}{h(\infty)} \times 100\%$$
          <p><strong>物理意义：</strong>超调量衡量响应冲过头有多严重，直接反映系统的<strong>平稳程度和相对稳定性</strong>。超调量越大，说明系统越容易来回剧烈晃动、离失稳越近；无振荡单调系统没有超过终值的波峰，其超调量为 $0$。</p>`,
          noteHtml: R`<p><strong>算超调量时盯紧分母：</strong>分母永远是<strong>输出稳态终值 $h(\infty)$</strong>，既不是峰值 $h(t_p)$，也不是输入幅值 1。例如后面第 11 讲的机械辨识题中，稳态位移 $0.03\,\mathrm{m}$、峰值 $0.0329\,\mathrm{m}$，超调量是 $\dfrac{0.0329-0.03}{0.03}\approx 9.67\%$。此外要注意题目要求写小数还是百分数。</p>`
        },
        {
          id: "ch3-s016",
          pageLabel: "讲义 p.16",
          pdfPage: 16,
          src: "assets/slides/ch3_p016.jpg",
          title: "3-2 节封面：一阶系统的时间响应",
          level: "brief",
          explainHtml: R`<p>节过渡页，可略看。接下来把上一节定义的四种典型信号逐一送入最简单的一阶系统，看清时间常数 $T$ 如何决定全部响应特征。</p>`
        },
        {
          id: "ch3-s017",
          pageLabel: "讲义 p.17",
          pdfPage: 17,
          src: "assets/slides/ch3_p017.jpg",
          title: "一阶系统的数学模型（RC 电路与等效反馈结构图）",
          level: "normal",
          explainHtml: R`<p>凡是运动方程为一阶线性常系数微分方程（最高导数为一阶，本质上只含一个独立储能元件）的系统，统称<strong>一阶系统</strong>。讲义以最经典的 RC 电路为例：由 $i=C\dfrac{du_c}{dt}$ 和 $u_r = Ri + u_c$ 得 $RC\dfrac{du_c}{dt}+u_c=u_r$，令时间常数 $T=RC$，零初态拉氏变换即得标准一阶传函：</p>
          $$\Phi(s)=\frac{1}{Ts+1}$$
          <p><strong>看懂下方右边的结构图很关键：</strong>把前向通道为积分环节 $\dfrac{1}{Ts}$ 的支路接成单位负反馈，其闭环传函恰好为 $\dfrac{1/(Ts)}{1+1/(Ts)}=\dfrac{1}{Ts+1}$。这个等效框图提前解释了为什么标准一阶系统阶跃无静差、斜坡有常值静差——它本质上就是一个 I 型单位负反馈闭环。</p>`
        },
        {
          id: "ch3-s018",
          pageLabel: "讲义 p.18",
          pdfPage: 18,
          src: "assets/slides/ch3_p018.jpg",
          title: "一阶系统的单位阶跃响应、极点分布与时间常数读图",
          level: "key",
          explainHtml: R`<p>输入单位阶跃 $R(s)=\dfrac{1}{s}$，输出拉氏变换做部分分式展开：</p>
          $$Y(s)=\frac{1}{s(Ts+1)}=\frac{1}{s}-\frac{T}{Ts+1}=\frac{1}{s}-\frac{1}{s+1/T} \implies y(t)=1-e^{-t/T}\quad (t \ge 0)$$
          <p>把页面上的两张图合在一起看，能把一阶系统彻底看透：</p>
          <ul>
            <li><strong>左图 (a) 零极点分布</strong>：系统只有一个负实极点 $p=-\dfrac{1}{T}$。<strong>$T$ 越小，极点越往左远离虚轴</strong>，指数项 $e^{-t/T}$ 衰减越快，响应就越迅速。</li>
            <li><strong>右图 (b) 单位阶跃响应曲线与关键刻度</strong>：曲线从 0 单调爬向 1，绝不超调。必须记住 4 个时间刻度上的输出高度：
              <ul>
                <li>$t = T$ 时：$y(T)=1-e^{-1}\approx \mathbf{0.632}$（到达终值的 <strong>$63.2\%$</strong>）；</li>
                <li>$t = 2T$ 时：$y(2T)=1-e^{-2}\approx 0.865$；</li>
                <li>$t = 3T$ 时：$y(3T)=1-e^{-3}\approx \mathbf{0.950}$（进入 $5\%$ 误差带）；</li>
                <li>$t = 4T$ 时：$y(4T)=1-e^{-4}\approx \mathbf{0.982}$（进入 $2\%$ 误差带）。</li>
              </ul>
            </li>
            <li><strong>图中斜切线的几何妙用</strong>：对 $y(t)$ 求导得 $\dot y(t)=\dfrac{1}{T}e^{-t/T}$，在 $t=0$ 处<strong>初始斜率为 $\dfrac{1}{T}$</strong>。因此过原点作响应曲线的切线，如果一直保持这个初始速度往上冲，恰好在 $t=T$ 时撞到终值线 $y=1$（图中洋红斜线所示）。实验测未知一阶系统时，直接量“到 $63.2\%$ 的时间”或“原点切线交终值线的时间”，就能读出 $T$。</li>
          </ul>`,
          noteHtml: R`<p><strong>带增益 $K$ 时别照抄终值 1：</strong>本页针对直流增益为 1 的标准形式 $\dfrac{1}{Ts+1}$。如果闭环传函是一般形式 $\dfrac{K}{Ts+1}$，则单位阶跃响应为 $y(t)=K(1-e^{-t/T})$，终值是 $K$，在 $t=T$ 时升至 $0.632K$，相对单位给定的跟踪误差为 $1-K$。</p>`
        },
        {
          id: "ch3-s019",
          pageLabel: "讲义 p.19",
          pdfPage: 19,
          src: "assets/slides/ch3_p019.jpg",
          title: "一阶系统阶跃响应特点与性能指标推导（td, tr, ts）",
          level: "key",
          explainHtml: R`<p>本页直接列出了标准一阶系统单位阶跃响应的三个时间指标。讲义省略了代数推演，这里一步不跳把每个系数从哪来算清楚：</p>
          <ol>
            <li><strong>延迟时间 $t_d$</strong>：令 $1-e^{-t_d/T}=0.5 \implies e^{-t_d/T}=0.5 \implies t_d = T\ln 2 \approx \mathbf{0.693T}$（讲义取 $0.69T$）。</li>
            <li><strong>上升时间 $t_r$</strong>（单调无振荡，按 $10\%$ 到 $90\%$ 定义）：
              $$1-e^{-t_{0.1}/T}=0.1 \implies t_{0.1}=T\ln\frac{10}{9};\qquad 1-e^{-t_{0.9}/T}=0.9 \implies t_{0.9}=T\ln 10$$
              两式相减得 $t_r = t_{0.9}-t_{0.1} = T\ln\dfrac{10}{10/9} = T\ln 9 \approx \mathbf{2.197T}$（讲义取 $2.20T$）。</li>
            <li><strong>调节时间 $t_s$</strong>：由 $|(1-e^{-t_s/T})-1|=e^{-t_s/T}=\Delta \implies t_s = -T\ln\Delta$：
              <ul>
                <li>取 $\Delta=5\%$：$t_s = T\ln 20 \approx 2.996T \approx \mathbf{3T}$；</li>
                <li>取 $\Delta=2\%$：$t_s = T\ln 50 \approx 3.912T \approx \mathbf{4T}$。</li>
              </ul>
            </li>
          </ol>
          <p>一阶系统单调收敛，没有超调（$\sigma\%=0$），也不存在峰值时间 $t_p$；对于 $\dfrac{1}{Ts+1}$ 稳态误差 $e_{ss}=0$。所有时间指标都与 $T$ 成正比，所以一阶系统快慢只看 $T$。</p>`
        },
        {
          id: "ch3-s020",
          pageLabel: "讲义 p.20",
          pdfPage: 20,
          src: "assets/slides/ch3_p020.jpg",
          title: "一阶系统的单位脉冲响应",
          level: "normal",
          explainHtml: R`<p>输入单位脉冲 $R(s)=1$，则输出 $G(s)=\dfrac{1}{Ts+1}=\dfrac{1/T}{s+1/T}$，拉氏反变换直接得单位脉冲响应：</p>
          $$g(t)=\frac{1}{T}e^{-t/T}\quad (t \ge 0)$$
          <p><strong>怎么读图 (c)：</strong>曲线在 $t=0^+$ 瞬间跳到初始高度 $\dfrac{1}{T}$，随后纯指数衰减回 $0$。求导得 $\dot g(0^+)=-\dfrac{1}{T^2}$，因此过 $(0, 1/T)$ 所作的初始切线恰好在 $t=T$ 处交到横轴上。在 $T, 2T, 3T, 4T$ 处，高度分别衰减到 $\dfrac{0.368}{T}, \dfrac{0.135}{T}, \dfrac{0.05}{T}, \dfrac{0.018}{T}$——注意纵轴读数都带着系数 $\dfrac{1}{T}$。</p>
          <p>仔细对比前两页公式就会发现：$\dfrac{d}{dt}(1-e^{-t/T})=\dfrac{1}{T}e^{-t/T}=g(t)$，这正是后面 p.23 结论 2 的直接体现。</p>`
        },
        {
          id: "ch3-s021",
          pageLabel: "讲义 p.21",
          pdfPage: 21,
          src: "assets/slides/ch3_p021.jpg",
          title: "一阶系统的单位斜坡响应与单位加速度响应",
          level: "normal",
          explainHtml: R`<p>继续把斜坡和加速度信号送入 $\Phi(s)=\dfrac{1}{Ts+1}$，观察一阶系统的跟踪能力边界：</p>
          <ul>
            <li><strong>单位斜坡输入 $r(t)=t$（$R(s)=1/s^2$）</strong>：部分分式展开得
              $$C(s)=\frac{1}{s^2(Ts+1)}=\frac{1}{s^2}-\frac{T}{s}+\frac{T^2}{Ts+1} \implies c(t)=t-T+Te^{-t/T}\quad (t \ge 0)$$
              检验起始斜率 $\dot c(0^+)=1-e^0=0$（起步平缓），当 $t\to\infty$ 时指数项消失，稳态输出为 $c_{ss}(t)=t-T$。它是一条与输入 $r(t)=t$ <strong>斜率相同（均为 1）但向后滞后了时间 $T$</strong> 的平行直线，因此存在常值跟踪误差 $e_{ss}=r(t)-c_{ss}(t)=\mathbf{T}$。</li>
            <li><strong>单位加速度输入 $r(t)=\dfrac{1}{2}t^2$（$R(s)=1/s^3$）</strong>：同理展开并反变换得
              $$c(t)=\frac{1}{2}t^2-Tt+T^2(1-e^{-t/T})$$
              误差 $e(t)=r(t)-c(t)=Tt-T^2(1-e^{-t/T})$ 含有一项随时间线性增长的 $Tt$，当 $t\to\infty$ 时 $e(t)\to\infty$。也就是说，输出越落越远，<strong>一阶系统无法跟踪加速度信号</strong>。</li>
          </ul>`
        },
        {
          id: "ch3-s022",
          pageLabel: "讲义 p.22",
          pdfPage: 22,
          src: "assets/slides/ch3_p022.jpg",
          title: "结论 1：时间常数 T 对一阶系统性能的统一影响",
          level: "normal",
          explainHtml: R`<p>本页把前面四种输入的结果拧成一句话：对标准一阶系统 $\dfrac{1}{Ts+1}$，<strong>减小时间常数 $T$ 一举两得</strong>——阶跃响应的调节时间 $3T/4T$ 同步缩短（更快），斜坡响应的稳态滞后误差 $e_{ss}=T$ 也同步减小（更准）。</p>
          <p>但它也有结构上的“天花板”：无论把 $T$ 调得多小，它只能无差跟踪阶跃、有差跟踪斜坡，永远跟不住加速度信号（对应后续 3-6 节的 I 型系统特性）。</p>`
        },
        {
          id: "ch3-s023",
          pageLabel: "讲义 p.23",
          pdfPage: 23,
          src: "assets/slides/ch3_p023.jpg",
          title: "结论 2：线性定常系统对输入导数与积分的响应性质",
          level: "key",
          explainHtml: R`<p>把一阶系统的脉冲、阶跃、斜坡响应排成三行对照表，会发现一个极其好用的普适规律：在表中从下往上每走一行，输入信号 $r(t)$ 做一次求导（$t \xrightarrow{d/dt} 1(t) \xrightarrow{d/dt} \delta(t)$），对应的输出响应 $y(t)$ 也恰好做一次求导：</p>
          $$\frac{d}{dt}\big(t-T+Te^{-t/T}\big)=1-e^{-t/T},\qquad \frac{d}{dt}\big(1-e^{-t/T}\big)=\frac{1}{T}e^{-t/T}$$
          <p><strong>为什么对所有线性定常系统都成立？</strong>从拉氏域一行就能证明：在零初始条件下，$Y(s)=G(s)R(s)$。如果新输入是原输入的导数 $r_1(t)=\dot r(t)$，其拉氏变换为 $R_1(s)=sR(s)$，于是新输出 $Y_1(s)=G(s)\cdot sR(s)=sY(s)$，反变换回去正好就是 $\dot y(t)$。同理，输入积分一次对应除以 $s$，输出也正好积分一次。</p>
          <p><strong>考试实用价值：</strong>题目如果先让你求出了系统的单位阶跃响应 $c(t)$，紧接着下一问求单位脉冲响应 $g(t)$（第 11 讲板书例题就是这样考的），千万别重新去做拉氏反变换，直接对 $c(t)$ 关于 $t$ 求导即可一秒得满分。</p>`,
          noteHtml: R`<p><strong>适用前提：</strong>该性质要求系统为<strong>线性定常（LTI）系统</strong>且处于<strong>零初始状态</strong>；对 $t=0$ 处存在阶跃跳变的响应求导时，需按广义函数规则保留起始处的冲激项。</p>`
        },
        {
          id: "ch3-s024",
          pageLabel: "讲义 p.24",
          pdfPage: 24,
          src: "assets/slides/ch3_p024.jpg",
          title: "例 3.1：通过反馈系数 Kh 设计一阶系统的调节时间 ts",
          level: "key",
          explainHtml: R`<p>例 3.1 是本章第一道标准闭环参数设计题。看清结构图：前向通道 $G(s)=\dfrac{100}{s}$，反馈通道是比例系数 $H(s)=K_h$（注意这是<strong>非单位负反馈</strong>）。</p>
          <ol>
            <li><strong>先闭环，再“尾一标准化”</strong>：这是解一切一阶题的固定动作——
              $$\Phi(s)=\frac{G(s)}{1+G(s)H(s)}=\frac{100/s}{1+(100/s)K_h}=\frac{100}{s+100K_h}$$
              要套用 $t_s=3T$，必须把分母常数项除成 1（化成 $\dfrac{K}{1+Ts}$），分子分母同除以 $100K_h$：
              $$\Phi(s)=\frac{1/K_h}{1+\dfrac{1}{100K_h}s}$$
              立刻读出两个参数：<strong>时间常数 $T=\dfrac{1}{100K_h}$</strong>，闭环静态放大倍数 $K=\dfrac{1}{K_h}$。</li>
            <li><strong>第（1）问（$K_h=0.1$）</strong>：代入得 $T=\dfrac{1}{100\times 0.1}=0.1\,\mathrm{s}$，按 $\Delta=5\%$ 误差带得调节时间 $t_s \approx 3T = \mathbf{0.3\,\mathrm{s}}$。</li>
            <li><strong>第（2）问（要求 $t_s=0.1\,\mathrm{s}$）</strong>：令 $3T=0.1 \implies T=\dfrac{0.1}{3}\,\mathrm{s}$，代入 $T=\dfrac{1}{100K_h}$ 得：
              $$\frac{1}{100K_h}=\frac{0.1}{3} \implies K_h=\frac{3}{10}=\mathbf{0.3}$$
              （若用精确式 $-T\ln 0.05=0.1$ 计算得 $K_h\approx 0.2996$，与工程近似 $0.3$ 一致。）</li>
          </ol>`,
          noteHtml: R`<p><strong>工程权衡提醒（第 10 讲重点）：</strong>把负反馈系数 $K_h$ 从 $0.1$ 增大到 $0.3$，闭环极点从 $-10$ 推到 $-30$，系统响应快了 3 倍；但同时也要看清代价——闭环静态增益 $1/K_h$ 也从 $10$ 降到了 $10/3$。做题时务必先化标准形，把时间常数 $T$ 和增益 $K$ 分清楚。</p>`
        }
      ]
    },
    {
      id: "u-ch3-2",
      chapter: "ch3",
      shortTitle: "3.3–3.4 二阶指标与高阶降阶（p.25–42）",
      title: "第三章（2）· 二阶系统动态指标与高阶主导极点降阶",
      deck: "ch3",
      pptLabel: "第三章讲义(1).pdf（p.25–42，18页）",
      replayLabel: "第 10 讲后半、第 11 讲前半",
      slides: [
        {
          id: "ch3-s025",
          pageLabel: "讲义 p.25",
          pdfPage: 25,
          src: "assets/slides/ch3_p025.jpg",
          title: "3-3 节封面：二阶系统的时间响应",
          level: "brief",
          explainHtml: R`<p>节过渡页，可略看。3-3 节是第三章时域计算的核心主力——大量高阶工程系统最终也会降阶成二阶来设计，因此本节标准模型与四大指标公式必须彻底吃透。</p>`
        },
        {
          id: "ch3-s026",
          pageLabel: "讲义 p.26",
          pdfPage: 26,
          src: "assets/slides/ch3_p026.jpg",
          title: "二阶系统的数学模型与标准形式",
          level: "key",
          explainHtml: R`<p>运动方程为二阶微分方程的系统称为<strong>二阶系统</strong>。为什么一阶系统永远不振荡，二阶系统却会来回晃动？因为二阶系统拥有<strong>两个独立的储能元件</strong>（例如本页质量—弹簧—阻尼系统的质量动能和弹簧弹性势能），能量可以在两者之间反复倒腾，同时由阻尼器 $f$ 不断消耗能量。</p>
          <p><strong>如何把任意二阶模型化成标准形式？</strong>以本页 $m\ddot x+f\dot x+kx=F(t)$ 为例：</p>
          <ol>
            <li>取拉氏变换得 $G(s)=\dfrac{1}{ms^2+fs+k}$；</li>
            <li><strong>把 $s^2$ 前的系数除成 1</strong>（分子分母同除以 $m$）：$G(s)=\dfrac{1/m}{s^2+\frac{f}{m}s+\frac{k}{m}}$；</li>
            <li><strong>对照标准分母 $s^2+2\zeta\omega_n s+\omega_n^2$</strong>，令常数项为 $\omega_n^2$、一次项为 $2\zeta\omega_n$，解出：
              $$\omega_n=\sqrt{\frac{k}{m}},\qquad \zeta=\frac{f}{2\sqrt{mk}}$$</li>
            <li><strong>分子凑出 $\omega_n^2=k/m$</strong>，把多余常数提出来作为系统静态增益 $K=\dfrac{1}{k}$：
              $$G(s)=\frac{1}{k}\cdot\frac{\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$$</li>
          </ol>
          <p>当静态增益为 1 时，即得到全章最重要的<strong>标准二阶传递函数</strong>：$G(s)=\dfrac{\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$。</p>`,
          noteHtml: R`<p><strong>做题铁律（标准化 3 步）：</strong>以后无论题目给的闭环传函分母长什么样（例如 $0.2s^2+s+5$），第一步必须把 $s^2$ 系数除成 1（得 $s^2+5s+25$），再依次从常数项读 $\omega_n^2$、从一次项读 $2\zeta\omega_n$，绝对不能没除首项系数就直接硬读。</p>`
        },
        {
          id: "ch3-s027",
          pageLabel: "讲义 p.27",
          pdfPage: 27,
          src: "assets/slides/ch3_p027.jpg",
          title: "二阶系统结构图与阶跃响应的拉氏变换",
          level: "normal",
          explainHtml: R`<p>标准二阶系统只有两个特征参数：<strong>无阻尼自然角频率 $\omega_n$</strong>（单位 $\mathrm{rad/s}$，决定系统固有的快慢尺度）和<strong>阻尼比 $\zeta$</strong>（无量纲数，决定能量耗散强弱与振荡程度）。</p>
          <p>在零初始条件下输入单位阶跃 $R(s)=\dfrac{1}{s}$，输出的拉氏变换为：</p>
          $$C(s)=G(s)R(s)=\frac{\omega_n^2}{s(s^2+2\zeta\omega_n s+\omega_n^2)}$$
          <p>接下来求 $c(t)$ 的唯一任务，就是对分母二次式求根并按根的类型分类做拉氏反变换。</p>`,
          noteHtml: R`<p><strong>符号小提示：</strong>本页最右端将分母写成了 $s(s+s_1)(s+s_2)$，若沿用下一页把特征方程的两个根记为 $s_1,s_2$（带负号），严格因式分解应写作 $s(s-s_1)(s-s_2)$。</p>`
        },
        {
          id: "ch3-s028",
          pageLabel: "讲义 p.28",
          pdfPage: 28,
          src: "assets/slides/ch3_p028.jpg",
          title: "二阶特征根分布与单位阶跃响应形态的一一对应",
          level: "key",
          explainHtml: R`<p>令二阶特征方程 $s^2+2\zeta\omega_n s+\omega_n^2=0$，求根公式直接给出两个闭环极点：</p>
          $$s_{1,2}=-\zeta\omega_n\pm\omega_n\sqrt{\zeta^2-1}$$
          <p>根号里面 $\zeta^2-1$ 的正负号把系统切成四种状态。请把本页下方<strong>左图 (a) 闭环极点分布</strong>和<strong>右图 (b) 单位阶跃响应曲线</strong>的 1–5 号标号一一对齐，这是建立“看极点猜波形”直觉的最好一张图：</p>
          <ul>
            <li><strong>对比 1 号与 2 号（同一条竖直虚线，实部 $-\sigma$ 相同，虚部 $\omega_d$ 增大）</strong>：2 号极点离实轴更远（虚部更大、与负实轴夹角更大、阻尼比 $\zeta$ 更小）。看右图：曲线 2 比曲线 1 <strong>振荡频率更高、超调猛增</strong>，但因为实部 $-\sigma$ 相同，两者的衰减包络快慢基本一致。</li>
            <li><strong>对比 1 号与 3 号（同一条水平虚线，虚部 $\omega_d$ 相同，实部 $-\sigma$ 更靠左）</strong>：3 号极点离虚轴更远。看右图：曲线 3 与曲线 1 <strong>达到第一个波峰的时间（振荡节拍）完全一样</strong>，但曲线 3 <strong>衰减快得多、超调也小得多</strong>。</li>
            <li><strong>4 号（负实轴上的二重实根，$\zeta=1$ 临界阻尼）</strong>：两根重合在实轴上，虚部为零。看右图：曲线 4 <strong>完全不振荡、无超调</strong>，单调升向 1。</li>
            <li><strong>5 号（负实轴上两个不等实根，$\zeta > 1$ 过阻尼）</strong>：其中一个极点往右逼近虚轴、另一个往左远离虚轴。看右图：曲线 5 虽然也无超调，但被靠近虚轴的慢极点拖住，<strong>上升和收敛都最慢</strong>。</li>
          </ul>`
        },
        {
          id: "ch3-s029",
          pageLabel: "讲义 p.29",
          pdfPage: 29,
          src: "assets/slides/ch3_p029.jpg",
          title: "1. 欠阻尼二阶系统（0 < ζ < 1）的完整推导与极点几何三角形",
          level: "key",
          explainHtml: R`<p>当 $0 < \zeta < 1$ 时，$\zeta^2-1 < 0$，系统有一对左半平面共轭复极点：</p>
          $$s_{1,2}=-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}=-\sigma\pm j\omega_d$$
          <p>其中衰减系数 $\sigma=\zeta\omega_n$，<strong>阻尼振荡角频率 $\omega_d=\omega_n\sqrt{1-\zeta^2}$</strong>。讲义直接给出了时域响应结果，下面补全关键推导步骤：</p>
          <ol>
            <li><strong>配平方拆部分分式</strong>：
              $$C(s)=\frac{\omega_n^2}{s(s^2+2\zeta\omega_n s+\omega_n^2)}=\frac{1}{s}-\frac{s+2\zeta\omega_n}{(s+\zeta\omega_n)^2+\omega_d^2}=\frac{1}{s}-\frac{s+\zeta\omega_n}{(s+\zeta\omega_n)^2+\omega_d^2}-\frac{\zeta}{\sqrt{1-\zeta^2}}\cdot\frac{\omega_d}{(s+\zeta\omega_n)^2+\omega_d^2}$$</li>
            <li><strong>利用频移性质反拉氏变换</strong>：
              $$c(t)=1-e^{-\zeta\omega_n t}\left(\cos\omega_d t+\frac{\zeta}{\sqrt{1-\zeta^2}}\sin\omega_d t\right)$$</li>
            <li><strong>辅助角合并</strong>：看右上角 $s$ 平面的直角三角形——极点到原点的斜边长恰好等于 $\sqrt{(\zeta\omega_n)^2+(\omega_n\sqrt{1-\zeta^2})^2}=\mathbf{\omega_n}$，水平边为 $\zeta\omega_n$，竖直边为 $\omega_d$。记极点连线与负实轴的夹角为 <strong>$\beta=\arccos\zeta$</strong>（即 $\cos\beta=\zeta,\; \sin\beta=\sqrt{1-\zeta^2}$），代入两角和正弦公式即得：
              $$c(t)=1-\frac{e^{-\zeta\omega_n t}}{\sqrt{1-\zeta^2}}\sin(\omega_d t+\beta)\quad (t \ge 0)$$</li>
          </ol>
          <p><strong>把这张极点直角三角形刻进脑子里：</strong>极点实部 $-\sigma=-\zeta\omega_n$ 控制振幅衰减速度；极点虚部 $\omega_d$ 控制实际来回摆动的角频率；极点与原点连线的长度是 $\omega_n$；连线与负实轴的夹角 $\beta$ 唯一对应阻尼比 $\zeta=\cos\beta$（夹角越小越稳、超调越小）。</p>`
        },
        {
          id: "ch3-s030",
          pageLabel: "讲义 p.30",
          pdfPage: 30,
          src: "assets/slides/ch3_p030.jpg",
          title: "2. 临界阻尼（ζ = 1）与 3. 无阻尼（ζ = 0）二阶系统",
          level: "normal",
          explainHtml: R`<p>两种边界阻尼状态的推导都很简洁，记清它们的极点位置和响应形态：</p>
          <ul>
            <li><strong>临界阻尼（$\zeta=1$）</strong>：有两个相等的负实根 $s_{1,2}=-\omega_n$。展开 $C(s)=\dfrac{\omega_n^2}{s(s+\omega_n)^2}=\dfrac{1}{s}-\dfrac{1}{s+\omega_n}-\dfrac{\omega_n}{(s+\omega_n)^2}$，反变换得：
              $$c(t)=1-e^{-\omega_n t}(1+\omega_n t)\quad (t \ge 0)$$
              它位于“不振荡”与“开始振荡”的分界线上——在所有不产生超调的二阶系统里，临界阻尼响应最快，且稳态误差为零。</li>
            <li><strong>无阻尼（$\zeta=0$）</strong>：两个特征根落在虚轴上 $s_{1,2}=\pm j\omega_n$。展开 $C(s)=\dfrac{\omega_n^2}{s(s^2+\omega_n^2)}=\dfrac{1}{s}-\dfrac{s}{s^2+\omega_n^2}$，反变换得：
              $$c(t)=1-\cos\omega_n t\quad (t \ge 0)$$
              系统以固有频率 $\omega_n$ 在 $0$ 与 $2$ 之间永不衰减地等幅振荡（超调 $100\%$）。经典控制理论中将这种临界稳定状态一律视为不稳定。</li>
          </ul>`
        },
        {
          id: "ch3-s031",
          pageLabel: "讲义 p.31",
          pdfPage: 31,
          src: "assets/slides/ch3_p031.jpg",
          title: "4. 过阻尼二阶系统（ζ > 1）",
          level: "normal",
          explainHtml: R`<p>当 $\zeta > 1$ 时，特征根为两个不相等的负实根 $s_{1,2}=-\zeta\omega_n\pm\omega_n\sqrt{\zeta^2-1}$。把两个极点写成惯性时间常数的倒数 $-\dfrac{1}{T_1}$ 和 $-\dfrac{1}{T_2}$（其中 $T_1 > T_2$），即把二阶系统看成两个一阶惯性环节串联：$\Phi(s)=\dfrac{1}{(T_1 s+1)(T_2 s+1)}$。</p>
          <p>部分分式反变换得单位阶跃响应（与讲义式等价）：</p>
          $$c(t)=1+\frac{1}{\frac{T_2}{T_1}-1}e^{-t/T_1}+\frac{1}{\frac{T_1}{T_2}-1}e^{-t/T_2}=1-\frac{T_1}{T_1-T_2}e^{-t/T_1}+\frac{T_2}{T_1-T_2}e^{-t/T_2}$$
          <p>容易检验 $c(0)=0$、$\dot c(0)=0$，曲线起步呈 S 形、无振荡、无超调、无稳态误差。随着 $\zeta$ 越变越大，较慢的极点 $-1/T_1$ 会越来越靠近虚轴（$T_1$ 变大），导致整个系统越来越迟钝；如果 $T_1 \gg T_2$，后面 $e^{-t/T_2}$ 项很快消失，响应就几乎退化成一个时间常数为 $T_1$ 的一阶系统（提前呼应 3-4 节的主导极点思想）。</p>`
        },
        {
          id: "ch3-s032",
          pageLabel: "讲义 p.32",
          pdfPage: 32,
          src: "assets/slides/ch3_p032.jpg",
          title: "标准二阶系统单位阶跃响应曲线族（横轴为无量纲时间 ωnt）",
          level: "key",
          explainHtml: R`<p>这张曲线族把 $\zeta$ 从 $0$ 变到 $2.0$ 的所有阶跃波形画在了同一张图里。先注意一个极为巧妙的细节——<strong>横轴不是时间 $t$，而是无量纲组合 $\omega_n t$</strong>。正是因为横轴是 $\omega_n t$，这张图直接揭示了两个核心规律：</p>
          <ol>
            <li><strong>看懂 $\omega_n$ 的作用（固定 $\zeta$ 改 $\omega_n$）</strong>：只要 $\zeta$ 不变，波形在 $\omega_n t$ 坐标系下就是同一条曲线，真实时间 $t=\dfrac{\omega_n t}{\omega_n}$。因此<strong>增大 $\omega_n$ 只是把整条曲线按比例横向压缩</strong>——上升、峰值、调节时间全部等比例缩短，但<strong>曲线最高峰的高度（超调量 $\sigma\%$）纹丝不动</strong>。</li>
            <li><strong>看懂 $\zeta$ 的作用（固定 $\omega_n$ 改 $\zeta$）</strong>：从上往下扫过每一条曲线——
              <ul>
                <li>$\zeta=0$（最外红线）：在 $0\sim 2.0$ 间等幅震荡不停；</li>
                <li>$\zeta=0.1\sim 0.3$：虽然冲得很快，但超调极大（$73\%\sim 37\%$），来回摇晃很久才停稳；</li>
                <li>$\zeta=0.6\sim 0.8$：小幅过冲后迅速贴紧 $1.0$，尤其看 $\zeta=0.7$ 那条线，冲高不到 $5\%$ 且最快躺平在稳态值附近；</li>
                <li>$\zeta=1.0, 2.0$（下方蓝线）：虽然一点不超调，但爬升越来越缓慢，$\zeta=2.0$ 到 $\omega_n t=12$ 还没到 $0.95$。</li>
              </ul>
            </li>
          </ol>`
        },
        {
          id: "ch3-s033",
          pageLabel: "讲义 p.33",
          pdfPage: 33,
          src: "assets/slides/ch3_p033.jpg",
          title: "3-3 小节过渡页：欠阻尼二阶系统的动态性能指标",
          level: "brief",
          explainHtml: R`<p>小节过渡页，可略看。工程上绝大多数二阶系统工作在欠阻尼状态（$0 < \zeta < 1$），接下来三页正式推导出期末必考的四大指标公式。</p>`
        },
        {
          id: "ch3-s034",
          pageLabel: "讲义 p.34",
          pdfPage: 34,
          src: "assets/slides/ch3_p034.jpg",
          title: "欠阻尼二阶性能指标推导（上）：上升时间 tr 与峰值时间 tp",
          level: "key",
          explainHtml: R`<p>从标准欠阻尼单位阶跃响应 $c(t)=1-\dfrac{e^{-\zeta\omega_n t}}{\sqrt{1-\zeta^2}}\sin(\omega_d t+\beta)$ 出发，完整推出前两个时间指标：</p>
          <ol>
            <li><strong>上升时间 $t_r$（欠阻尼按“从 0 第一次升到终值 1”计算）</strong>：
              令 $c(t_r)=1$，因指数项恒正，必有 $\sin(\omega_d t_r+\beta)=0$。由于 $0 < \zeta < 1 \implies 0 < \beta < \dfrac{\pi}{2}$，要找满足 $t_r > 0$ 的<strong>第一次</strong>过零点，必须取 $\omega_d t_r+\beta=\pi$，解得：
              $$t_r = \frac{\pi - \beta}{\omega_d} = \frac{\pi - \arccos\zeta}{\omega_n\sqrt{1-\zeta^2}}$$</li>
            <li><strong>峰值时间 $t_p$（第一次到达最高峰的时间）</strong>：
              对 $c(t)$ 求导，利用 $\cos\beta=\zeta$ 与 $\sin\beta=\sqrt{1-\zeta^2}$ 化简：
              $$\frac{dc(t)}{dt}=\frac{e^{-\zeta\omega_n t}}{\sqrt{1-\zeta^2}}\big[\zeta\omega_n\sin(\omega_d t+\beta)-\omega_d\cos(\omega_d t+\beta)\big]=\frac{\omega_n e^{-\zeta\omega_n t}}{\sqrt{1-\zeta^2}}\sin(\omega_d t+\beta-\beta)=\frac{\omega_n}{\sqrt{1-\zeta^2}}e^{-\zeta\omega_n t}\sin(\omega_d t)$$
              令导数为 0 得 $\sin(\omega_d t)=0 \implies \omega_d t=k\pi\ (k=1,2,3,\dots)$。其中 $k=1,3,\dots$ 为波峰，$k=2,4,\dots$ 为波谷，取首个波峰 $k=1$ 即得：
              $$t_p = \frac{\pi}{\omega_d} = \frac{\pi}{\omega_n\sqrt{1-\zeta^2}}$$
              可见 $t_p$ 正好是阻尼振荡周期 $T_d=\dfrac{2\pi}{\omega_d}$ 的<strong>一半</strong>。</li>
          </ol>`,
          noteHtml: R`<p><strong>考场计算器防错提醒：</strong>计算 $t_r=\dfrac{\pi-\arccos\zeta}{\omega_d}$ 时，分子中的 $\pi\approx 3.1416$ 是<strong>弧度</strong>，因此计算器必须切到<strong>弧度（Rad）模式</strong>算 $\beta=\arccos\zeta$（例如 $\zeta=0.5$ 时 $\beta=\dfrac{\pi}{3}\approx 1.0472$，绝不能拿 $3.1416-60^\circ$）。</p>`
        },
        {
          id: "ch3-s035",
          pageLabel: "讲义 p.35",
          pdfPage: 35,
          src: "assets/slides/ch3_p035.jpg",
          title: "欠阻尼二阶性能指标推导（下）：超调量 σ% 与调节时间 ts",
          level: "key",
          explainHtml: R`<p>接着推导最核心的平稳性指标<strong>超调量 $\sigma\%$</strong> 和收敛速度指标<strong>调节时间 $t_s$</strong>：</p>
          <ol>
            <li><strong>超调量 $\sigma\%$ 推导</strong>：把刚刚推出的 $t_p=\dfrac{\pi}{\omega_d}$ 代回 $c(t)$，关键一步在三角函数化简——
              $$\sin(\omega_d t_p+\beta)=\sin(\pi+\beta)=-\sin\beta=-\sqrt{1-\zeta^2}$$
              它正好与分母的 $\sqrt{1-\zeta^2}$ 消掉，负负得正，于是首个峰值高度为 $c(t_p)=1+e^{-\zeta\omega_n t_p}=1+e^{-\frac{\pi\zeta}{\sqrt{1-\zeta^2}}}$，代入定义得：
              $$\sigma\% = \frac{c(t_p)-1}{1}\times 100\% = e^{-\frac{\pi\zeta}{\sqrt{1-\zeta^2}}}\times 100\%$$
              <strong>重要结论：标准二阶系统的超调量只与阻尼比 $\zeta$ 有关，与 $\omega_n$ 完全无关</strong>，且随 $\zeta$ 增大严格单调递减。记住两个高频参考值：<strong>$\zeta=0.5 \implies \sigma\%\approx 16.3\%$</strong>，<strong>$\zeta=0.707 \implies \sigma\%\approx 4.3\%$</strong>。</li>
            <li><strong>调节时间 $t_s$ 的包络不等式</strong>：精确定义要求当 $t \ge t_s$ 时始终满足 $|c(t)-1|\le\Delta$，即 $\left|\dfrac{e^{-\zeta\omega_n t}}{\sqrt{1-\zeta^2}}\sin(\omega_d t+\beta)\right|\le\Delta$。由于正弦因子来回摆动难直接反解 $t$，工程上利用 $|\sin(\omega_d t+\beta)|\le 1$ 放缩，只要外层指数包络满足 $\dfrac{e^{-\zeta\omega_n t}}{\sqrt{1-\zeta^2}}\le\Delta$，实际曲线就一定被锁在 $\pm\Delta$ 误差带里（详见下一页）。</li>
          </ol>`,
          teacher: [
            {
              time: "第14讲 51:47–52:20",
              text: R`第三章全章总结时老师再次点名强调：欠阻尼标准二阶的<strong>上升时间 $t_r$、峰值时间 $t_p$、调节时间 $t_s$、超调量 $\sigma\%$</strong> 这四个公式大家一定要会算。`,
              audio: "../核对资料/1951798_3114-3138.mp3"
            }
          ]
        },
        {
          id: "ch3-s036",
          pageLabel: "讲义 p.36",
          pdfPage: 36,
          src: "assets/slides/ch3_p036.jpg",
          title: "包络线估算 ts、参数 ζ 与 ωn 的影响及最佳阻尼比 0.707",
          level: "key",
          explainHtml: R`<p>看右上图的洋红虚线——上下两条<strong>指数包络线</strong> $1\pm\dfrac{e^{-\zeta\omega_n t}}{\sqrt{1-\zeta^2}}$ 像喇叭口一样把衰减振荡曲线夹在中间。这两条包络线的衰减时间常数为 $T_{\text{env}}=\dfrac{1}{\zeta\omega_n}$。</p>
          <p>类比一阶系统“$3T$ 进 $5\%$、$4T$ 进 $2\%$”，在工程常用的欠阻尼区间（约 $0.4\sim 0.8$）内，讲义采用简洁的包络近似公式：</p>
          $$t_s \approx \frac{3}{\zeta\omega_n}\quad (\Delta=5\%),\qquad t_s \approx \frac{4}{\zeta\omega_n}\quad (\Delta=2\%)$$
          <p><strong>全面梳理两个旋钮 $\zeta$ 和 $\omega_n$ 对动态性能的影响：</strong></p>
          <ul>
            <li><strong>阻尼比 $\zeta$（主控平稳性）</strong>：$\zeta$ 太小，超调量大、剧烈震荡且 $\zeta\omega_n$ 小导致 $t_s$ 很长；$\zeta$ 过大（尤其过阻尼 $\zeta > 1$），响应迟钝，实际 $t_s$ 同样很长。工程上通常取 <strong>$0.4 \le \zeta \le 0.8$</strong>；特别是 <strong>$\zeta=\dfrac{\sqrt{2}}{2}\approx 0.707$ 称为最佳阻尼比</strong>，此时超调量仅 $4.3\% < 5\%$（几乎刚触碰 $5\%$ 误差带顶部），调节时间短、平稳性和快速性兼顾得最好。</li>
            <li><strong>自然角频率 $\omega_n$（主控快速性）</strong>：当 $\zeta$ 固定时，$\omega_n$ 出现在 $t_r, t_p, t_s$ 的分母上，因此 <strong>$\omega_n$ 越大，系统带宽越宽，所有时间指标越短、响应越快</strong>，且不改变超调量 $\sigma\%$。</li>
          </ul>`,
          noteHtml: R`<p><strong>近似公式适用边界：</strong>$t_s\approx 3/(\zeta\omega_n)$ 和 $4/(\zeta\omega_n)$ 仅适用于<strong>标准欠阻尼二阶系统（尤其是 $0.4\sim 0.8$）</strong>。不要看着公式就误以为“$\zeta$ 越大 $t_s$ 越小”——当 $\zeta \ge 1$ 时该近似式失效，过阻尼时 $\zeta$ 越大响应反而越慢。</p>`,
          teacher: [
            {
              time: "第10讲 91:30–93:00 & 第11讲 08:59–11:52",
              text: R`老师归纳二阶系统分析与设计的固定顺序：<strong>先由超调量 $\sigma\%$ 唯一确定阻尼比 $\zeta$，再由时间指标（$t_p, t_s$ 或 $t_r$）确定 $\omega_n$</strong>。`
            }
          ]
        },
        {
          id: "ch3-s037",
          pageLabel: "讲义 p.37",
          pdfPage: 37,
          src: "assets/slides/ch3_p037.jpg",
          title: "例 3.2：已知开环传函正向求解二阶四大动态指标",
          level: "key",
          explainHtml: R`<p>例 3.2 演示正向算指标的标准考场流程：单位负反馈系统前向通道 $G(s)=\dfrac{K}{s(T_m s+1)}$，已知 $T_m=0.2,\; K=5$。</p>
          <ol>
            <li><strong>求闭环传递函数并标准化</strong>：
              $$\Phi(s)=\frac{G(s)}{1+G(s)}=\frac{K}{s(T_m s+1)+K}=\frac{K/T_m}{s^2+(1/T_m)s+K/T_m}=\frac{25}{s^2+5s+25}$$
              检查三件事：分母首项系数已是 1；分子没有 $s$（无闭环零点）；分子常数 25 恰好等于分母常数项 25（静态增益为 1）。完全符合标准二阶形式。</li>
            <li><strong>读出 $\omega_n, \zeta$ 及中间量 $\omega_d, \beta$</strong>：
              $$\omega_n^2=25 \implies \omega_n=5\,\mathrm{rad/s};\qquad 2\zeta\omega_n=5 \implies \zeta=0.5$$
              属于欠阻尼（$0 < 0.5 < 1$），算出 $\omega_d = 5\sqrt{1-0.5^2}=\dfrac{5\sqrt{3}}{2}\approx 4.330\,\mathrm{rad/s}$，$\beta=\arccos(0.5)=\dfrac{\pi}{3}\approx 1.0472\,\mathrm{rad}$。</li>
            <li><strong>依次代入四大指标公式</strong>：
              <ul>
                <li>超调量：$\sigma\% = e^{-\frac{\pi\times 0.5}{\sqrt{0.75}}}\times 100\% = e^{-\pi/\sqrt{3}}\times 100\% \approx \mathbf{16.3\%}$；</li>
                <li>峰值时间：$t_p = \dfrac{\pi}{4.330} \approx \mathbf{0.726\,\mathrm{s}}$（讲义四舍五入写 $0.73\,\mathrm{s}$）；</li>
                <li>上升时间：$t_r = \dfrac{\pi - \pi/3}{4.330} = \dfrac{2\pi/3}{4.330} \approx \mathbf{0.484\,\mathrm{s}}$（讲义因中间值舍入写 $0.486\,\mathrm{s}$）；</li>
                <li>调节时间（按 $5\%$ 带）：$t_s \approx \dfrac{3}{\zeta\omega_n} = \dfrac{3}{0.5\times 5} = \mathbf{1.2\,\mathrm{s}}$（若题目问 $2\%$ 带则为 $\dfrac{4}{2.5}=1.6\,\mathrm{s}$）。</li>
              </ul>
            </li>
          </ol>`,
          noteHtml: R`<p><strong>第 11 讲原字幕勘误与计算器提醒：</strong>原课堂自动转写字幕将本例上升时间误听为 <code>1.486 s</code>，经核对课件与精确公式 $\dfrac{4\pi}{15\sqrt{3}}\approx 0.4837\,\mathrm{s}$，正确值为 <strong>$0.484\,\mathrm{s}$</strong>（课件近似写 $0.486\,\mathrm{s}$）。另外务必确认计算器处于<strong>弧度（Rad）模式</strong>再算 $\arccos(0.5)$。</p>`,
          quizIds: ["q-ch3-01"]
        },
        {
          id: "ch3-s038",
          pageLabel: "讲义 p.38",
          pdfPage: 38,
          src: "assets/slides/ch3_p038.jpg",
          title: "例 3.3：由阶跃曲线反求开环传函（附闭环零点影响拓展）",
          level: "key",
          explainHtml: R`<p>例 3.3 是高频反向设计母题：给定单位负反馈二阶系统的单位阶跃响应曲线，要求确定其<strong>开环传递函数 $G(s)$</strong>。</p>
          <ol>
            <li><strong>先从曲线读信息</strong>：稳态终值 $h(\infty)=1$（说明闭环直流增益为 1），首个峰值 $1.3$，峰值时刻 $t_p=0.1\,\mathrm{s}$，因此超调量 $\sigma\%=\dfrac{1.3-1}{1}\times 100\%=30\%$（$M_p=0.3$）。</li>
            <li><strong>常规反求法（先由 $\sigma\%$ 求 $\zeta$，再由 $t_p$ 求 $\omega_n$）</strong>：
              由 $e^{-\frac{\pi\zeta}{\sqrt{1-\zeta^2}}}=0.3$ 两边取自然对数得 $\dfrac{-\pi\zeta}{\sqrt{1-\zeta^2}}=\ln 0.3\approx -1.204$，平方整理得到常用反解公式：
              $$\zeta = \frac{-\ln M_p}{\sqrt{\pi^2+(\ln M_p)^2}} \approx \mathbf{0.358}\quad(\text{讲义约取 }0.36)$$
              再由 $t_p=\dfrac{\pi}{\omega_n\sqrt{1-\zeta^2}}=0.1$ 解得 $\omega_n=\dfrac{\pi}{0.1\sqrt{1-0.358^2}}\approx \mathbf{33.64\,\mathrm{rad/s}}$（讲义约取 $33.6$）。</li>
            <li><strong>更快的“极点实虚部反求法”（考场省时不易算错）</strong>：记 $\alpha=\zeta\omega_n$，因为 $\sigma\%=e^{-\zeta\omega_n t_p}=e^{-\alpha t_p}$，直接两步算出闭环极点实虚部——
              $$\omega_d = \frac{\pi}{t_p} = 10\pi \approx 31.416,\qquad \alpha = \frac{-\ln M_p}{t_p} = \frac{-\ln 0.3}{0.1} \approx 12.040$$
              闭环分母系数一步到位：$2\zeta\omega_n=2\alpha\approx 24.08$，$\omega_n^2=\alpha^2+\omega_d^2\approx 1131.9$。</li>
            <li><strong>最后别忘了题目问的是开环 $G(s)$</strong>：先写闭环 $\Phi(s)=\dfrac{\omega_n^2}{s^2+2\zeta\omega_n s+\omega_n^2}$，再按单位反馈关系 $G(s)=\dfrac{\Phi(s)}{1-\Phi(s)}$ 换算：
              $$G(s)=\frac{\omega_n^2}{s(s+2\zeta\omega_n)}\approx\frac{1131.9}{s(s+24.08)}$$</li>
          </ol>
          <p><strong>课堂重要拓展——如果闭环分子多了附加零点会怎样？（第 11 讲板书补充）</strong>讲完例 3.3 后，老师专门把有零点系统 $\Phi_z(s)=\dfrac{0.4s+1}{s^2+s+1}$ 与同极点的无零点系统 $\Phi_0(s)=\dfrac{1}{s^2+s+1}$ 作了对比：从时域看，$(1+\tau_z s)\Phi_0(s)$ 相当于在原响应上叠加了一项微分分量 $c_z(t)=c_0(t)+\tau_z\dot c_0(t)$。结果是<strong>上升时间明显缩短（响应变快，由 $2.42\,\mathrm{s}$ 降到 $1.95\,\mathrm{s}$），但同时削弱了等效阻尼、使超调量增大（由 $16.3\%$ 升到 $18.0\%$）</strong>。因此<strong>只要闭环分子含有零点，就绝对不能直接套用标准二阶四大公式</strong>，必须老实求拉氏反变换后按指标定义计算。</p>`,
          noteHtml: R`<p><strong>两处审题与数值核对：</strong>① 讲义本页倒数第二行写 $\Phi(s)$ 常数项为 <code>1130</code>，最后一行写 $G(s)$ 分子为 <code>1129</code>，这是因为 $33.6^2=1128.96$ 在不同行取了不同舍入；全程保留精度算得约为 $1131.9/[s(s+24.08)]$。② 若题给物理系统（如第 11 讲质量—弹簧—阻尼辨识）直流增益 $K\neq 1$，除了超调和峰值时间外，还必须利用“输出终值 / 输入阶跃幅值”得到第 3 个方程才能解全三个未知参数。</p>`,
          teacher: [
            {
              time: "第11讲 16:30–25:56",
              text: R`老师对比有零点与无零点二阶系统后强调：附加闭环零点本质上是引入了微分作用，能加快上升速度、扩大带宽，但会抵消一部分阻尼使超调增大；此时四大标准公式不再适用。`
            }
          ],
          quizIds: ["q-ch3-02"]
        },
        {
          id: "ch3-s039",
          pageLabel: "讲义 p.39",
          pdfPage: 39,
          src: "assets/slides/ch3_p039.jpg",
          title: "3-4 节封面：高阶系统的时间响应",
          level: "brief",
          explainHtml: R`<p>节过渡页，可略看。实际工程系统常是三阶、四阶以上，手算完整时域响应十分繁琐，本节讲清高阶响应的构成规律以及如何合理降阶成二阶来估算性能。</p>`
        },
        {
          id: "ch3-s040",
          pageLabel: "讲义 p.40",
          pdfPage: 40,
          src: "assets/slides/ch3_p040.jpg",
          title: "高阶系统的单位阶跃响应：一阶与二阶模态的线性叠加",
          level: "normal",
          explainHtml: R`<p>任意 $n$ 阶线性定常闭环系统的分母都可以因式分解为 $q$ 个实极点与 $r$ 对共轭复极点（$q+2r=n$）。施加单位阶跃输入 $1/s$ 并展开成部分分式（设闭环直流增益为 1、无重极点），拉氏反变换后必呈如下结构：</p>
          $$c(t) = 1 + \sum_{i=1}^{q} A_i e^{s_i t} + \sum_{k=1}^{r} D_k e^{-\zeta_k\omega_{nk}t}\cos\!\left(\omega_{nk}\sqrt{1-\zeta_k^2}\,t+\theta_k\right)$$
          <p><strong>记住这条极其有用的结构结论：</strong></p>
          <ul>
            <li><strong>高阶响应就是若干个简单一阶指数项与二阶衰减振荡项的线性叠加</strong>；</li>
            <li><strong>稳态项来自输入信号的极点</strong>（这里是阶跃的 $s=0$ 对应常数 1），而<strong>所有瞬态衰减项的指数和振荡频率完全由系统自身的闭环极点决定</strong>（闭环零点不改变模态形态，只通过留数系数 $A_i, D_k$ 改变各模态所占权重）。</li>
          </ul>`,
          noteHtml: R`<p><strong>课堂反向妙招（第 11 讲 52:00 板书题）：</strong>如果题目直接给你单位阶跃响应表达式，例如 $c(t)=1-\frac{4}{3}e^{-2t}+\frac{1}{3}e^{-8t}$，千万别傻傻去对含未知参数的传函做部分分式展开——直接从指数 $-2t$ 和 $-8t$ 读出闭环极点就是 $s_1=-2,\; s_2=-8$，立刻写出闭环特征多项式 $(s+2)(s+8)=s^2+10s+16$，对比系数秒求未知参数。</p>`
        },
        {
          id: "ch3-s041",
          pageLabel: "讲义 p.41",
          pdfPage: 41,
          src: "assets/slides/ch3_p041.jpg",
          title: "闭环主导极点的定义、两条件与留数抵消机理",
          level: "key",
          explainHtml: R`<p>高阶系统有好多极点，究竟哪几个极点真正主导了整个瞬态曲线的形状？看本页右侧把输出写成极点展开形式 $c(t)=a+\sum a_i e^{p_i t}$，其中每个极点 $p_i$ 对应模态的权重（留数）为：</p>
          $$a_i = \left.\frac{K(s-z_1)(s-z_2)\cdots(s-z_m)}{s(s-p_1)(s-p_2)\cdots(s-p_n)}(s-p_i)\right|_{s=p_i}$$
          <p>盯着这个留数公式，就能把<strong>闭环主导极点的两条定义</strong>从根上彻底懂透：</p>
          <ol>
            <li><strong>条件（1）：该极点附近没有闭环零点靠近</strong>。为什么？如果某个极点 $p_i$ 旁边紧挨着一个闭环零点 $z_j$（构成“偶极子”），那么代入 $s=p_i$ 时分子里 $(p_i-z_j)\approx 0$，导致留数 $a_i$ 变得极小（直观上看就是传函里 $\dfrac{s-z_j}{s-p_i}\approx 1$ 发生<strong>零极点互消</strong>），该极点在响应中几乎没有存在感，自然不能当主导极点。</li>
            <li><strong>条件（2）：离虚轴最近，且其余所有闭环极点到虚轴的距离都在该极点距离的 5 倍以上（$|\operatorname{Re}(s_{\text{其他}})| \ge 5\sigma$）</strong>。为什么远离虚轴的快极点可以忽略？一是因为它的等效时间常数 $1/|p_i|$ 很小，指数项 $e^{p_i t}$ 衰减极快，一眨眼就消失；二是因为物理可实现系统满足分母阶次高于分子（$n > m$），极点离原点越远，留数分母比分子增长更快，权重 $|a_i|$ 本身也很小。</li>
          </ol>
          <p>同时满足这两条的最近极点（常见为一对共轭复极点 $s_{1,2}=-\sigma\pm j\omega_d$）就是<strong>闭环主导极点</strong>，高阶系统的动态指标就可以近似只由它们来估算。</p>`
        },
        {
          id: "ch3-s042",
          pageLabel: "讲义 p.42",
          pdfPage: 42,
          src: "assets/slides/ch3_p042.jpg",
          title: "主导极点降阶母题：“化尾一、保静态增益”与曲线对比",
          level: "key",
          explainHtml: R`<p>这一页是高阶降阶的期末核心母题，完整演示如何把三阶系统安全降成二阶：</p>
          <p>已知三阶闭环传递函数 $\varphi(s)=\dfrac{10}{(s+5)(s^2+1.5s+2)}$。</p>
          <ol>
            <li><strong>第一步：算全部极点并检验 5 倍距离</strong>。三个闭环极点分别为实极点 $p_1=-5$（距虚轴 5），以及共轭复极点 $p_{2,3}=-0.75\pm j\sqrt{2-0.75^2}\approx -0.75\pm j1.199$（讲义近似写 $\pm j1.2$，距虚轴 $0.75$）。系统无闭环零点，且距离比 $\dfrac{5}{0.75}\approx 6.67 \ge 5$，满足条件，故 $p_{2,3}$ 是闭环主导极点，$-5$ 是可忽略的非主导快极点。</li>
            <li><strong>第二步：化尾一标准环节、保持静态增益不变（决定生死的一步）</strong>。先把非主导因子 $(s+5)$ 提出常数 5 改写成尾一形式 $5\left(\dfrac{s}{5}+1\right)$，把常数 5 与分子 10 约掉，<strong>只令标准惯性环节 $\left(1+\dfrac{s}{5}\right)\approx 1$</strong>：
              $$\varphi(s)=\frac{10}{5\left(\dfrac{s}{5}+1\right)(s^2+1.5s+2)}=\frac{1}{1+\dfrac{s}{5}}\cdot\frac{2}{s^2+1.5s+2}\approx \varphi'(s)=\frac{2}{s^2+1.5s+2}$$
              <strong>2 秒满分自检：</strong>令 $s=0$，原系统直流增益 $\varphi(0)=\dfrac{10}{5\times 2}=1$，降阶后 $\varphi'(0)=\dfrac{2}{2}=1$，完全相等。随后即可读出 $\omega_n=\sqrt{2}\approx 1.414,\; \zeta=\dfrac{1.5}{2\sqrt{2}}\approx 0.530$，直接套二阶公式估算动态指标。</li>
            <li><strong>第三步：看懂右下角图 (b) 的两条阶跃曲线（第 11 讲课堂提问）</strong>。图中一实一虚两条曲线：我们砍掉的是一个快惯性环节 $\dfrac{1}{1+s/5}$，惯性环节会让信号起步略微拖慢，因此<strong>右侧略慢、起步更平缓的粗实线是原三阶系统</strong>，<strong>左侧略快、稍早抬头的细虚线是降阶后的二阶近似系统</strong>。可以看到两者稳态值完全重合在 1，超调和整体轮廓高度吻合，验证了主导极点近似的有效性。</li>
          </ol>`,
          noteHtml: R`<p><strong>致命扣分陷阱与小笔误核对：</strong>绝对不能直接把分母里的 $(s+5)$ 划掉写成 $\dfrac{10}{s^2+1.5s+2}$——那样相当于偷偷把系统放大倍数乘大了 5 倍，阶跃稳态终值会错成 5 而不是 1。另外讲义最右端因式分解处有一处小笔误 <code>07.5</code>，应为 <code>0.75</code>（精确虚部为 $1.199$）。</p>`,
          teacher: [
            {
              time: "第11讲 77:58–79:07",
              text: R`老师在黑板前反复强调：<strong>做主导极点降阶时，去掉的一定是化好标准形式后的环节 $(1+s/5)$，绝对不能直接把 $(s+5)$ 拿掉</strong>，否则放大倍数相当于乘上了 5 倍，结果全错。`,
              audio: "../核对资料/1951796_4678-4747.mp3"
            }
          ],
          quizIds: ["q-ch3-03"]
        }
      ]
    }
  );
})();
