(function () {
  const R = String.raw;
  window.CTRL_PAGES = window.CTRL_PAGES || [];
  window.CTRL_PAGES.push(
    {
      id: "u-ch1",
      chapter: "ch1",
      shortTitle: "第1章 绪论与系统分类（p.1–16）",
      title: "第一章 · 绪论与系统分类",
      deck: "ch1",
      pptLabel: "第一章(1).pdf（31页）",
      replayLabel: "第 01–02 讲（09-14、09-16）",
      slides: [
        {
          id: "ch1-s001",
          pageLabel: "p.1（上）",
          pdfPage: 1,
          src: "assets/slides_hd/ch1_p001_1.jpg",
          title: "课程封面：车辆工程控制基础",
          level: "brief",
          explainHtml: R`<p>课程封面页，标明授课教师戴海峰及联系方式。可快速略过，直接进入后续课程介绍与绪论正文。</p>`
        },
        {
          id: "ch1-s002",
          pageLabel: "p.1（下）",
          pdfPage: 1,
          src: "assets/slides_hd/ch1_p001_2.jpg",
          title: "课程欢迎页与公共邮箱说明",
          level: "brief",
          explainHtml: R`<p>本页给出课程公共邮箱及访问信息，用于下载课件与作业通知。戴老师在开课之初借此交代了本门课的考核方式、作业和实验安排，详见下方课堂原话。</p>`,
          teacher: [
            {
              time: "第01讲 04:29–07:24",
              text: R`<strong>平时成绩占 40%，期末考试占 60%</strong>（期末考核严格）；最后两节课通常会点名；每章布置一次作业；实验按组提交一份报告、同组同分（第 19 讲确认取消第 2 部分校正实验，做第 1 部分仿真与第 3 部分实物 PID）。`,
              audio: "../核对资料/1951790_269-444.mp3"
            }
          ]
        },
        {
          id: "ch1-s003",
          pageLabel: "p.2（上）",
          pdfPage: 2,
          src: "assets/slides_hd/ch1_p002_1.jpg",
          title: "引入案例一：瓦特离心飞球调速器（转速升高）",
          level: "normal",
          explainHtml: R`<p>这是控制理论史上最经典的机械自动控制案例——<strong>蒸汽机离心飞球调速器</strong>。它没有任何电子元件，却完整实现了自动稳速。顺着图里的机械连杆看转速突然升高时的调节链条：</p>
          <p>当外部<strong>负载突然减小</strong>时，蒸汽机转速变大 → 经锥齿轮带动飞球转轴加速旋转 → 两个绿色飞球在离心力作用下向外张开，顺带把套筒往上拉 → 杠杆绕中间支点撬动，左端阀杆向下压，把底部<strong>进蒸汽阀门关小</strong> → 进汽量减少，蒸汽机转速自动降回原设定值。</p>
          <p>这一页的核心直觉是：<strong>输出（转速）变大了，系统就自动往反方向（减小进汽）动作</strong>，这就是后面反复要讲的“负反馈”。</p>`
        },
        {
          id: "ch1-s004",
          pageLabel: "p.2（下）",
          pdfPage: 2,
          src: "assets/slides_hd/ch1_p002_2.jpg",
          title: "引入案例一：瓦特离心飞球调速器（转速降低）",
          level: "brief",
          explainHtml: R`<p>上一页的对称工况演示：当负载增大导致蒸汽机转速变小时，飞球离心力减小而向内下垂，杠杆左端上抬将进蒸汽阀门开大，增加进汽量使转速自动回升。快速理解双向自动纠偏即可略过。</p>`
        },
        {
          id: "ch1-s005",
          pageLabel: "p.3（上）",
          pdfPage: 3,
          src: "assets/slides_hd/ch1_p003_1.jpg",
          title: "引入案例二：浮球式自动蓄水系统",
          level: "normal",
          explainHtml: R`<p>第二个生活化案例（类似家用抽水马桶水箱）：目标是在出水管随时放水的情况下，把水箱液面自动维持在设定水位线。</p>
          <p>图中的<strong>空心铜球</strong>充当水位传感器，通过<strong>金属杆</strong>这个杠杆直接连接左边的进水管阀门：放水后水位下降 → 浮球下落 → 杠杆左端抬起打开进水阀补水；随着水位上升，浮球上浮并把阀门重新压紧关闭。转动右侧的<strong>调节螺母</strong>就能改变希望维持的目标水位高度。</p>`
        },
        {
          id: "ch1-s006",
          pageLabel: "p.3（下）",
          pdfPage: 3,
          src: "assets/slides_hd/ch1_p003_2.jpg",
          title: "课程全景图：自动控制的基本逻辑与全课主线",
          level: "normal",
          explainHtml: R`<p>这一页把开车或走路保持方向的过程抽象成自动控制的标准闭环框图，同时也点出了整门课的四块主线内容：</p>
          <ul>
            <li><strong>闭环回路逻辑</strong>：大脑记住“设定前进方向”，眼睛“测量感知”当前的“实际前进方向”，两者在圆圈处做减法“比较”（注意下方的 <code>-</code> 号表示负反馈），算出偏离量后做“控制决策”，再由手脚“执行调整”修正方向。</li>
            <li><strong>底部四行字即全课章节地图</strong>：先认识<strong>反馈控制与闭环系统</strong>（第 1 章），再建立描述<strong>动态过程</strong>的数学模型（第 2 章），接着做<strong>时域与频域的性能分析</strong>（第 3、5 章），最后在指标不满意时进行<strong>性能校正</strong>（第 6 章）。</li>
          </ul>`
        },
        {
          id: "ch1-s007",
          pageLabel: "p.4（上）",
          pdfPage: 4,
          src: "assets/slides_hd/ch1_p004_1.jpg",
          title: "自动控制的定义与汽车电子节气门体实物",
          level: "normal",
          explainHtml: R`<p>本页正式给出<strong>自动控制</strong>的定义：在没有人直接参与的情况下，利用控制装置使被控对象的某些物理量（如转速、水位、转角）在一定精度范围内按照给定规律变化。</p>
          <p>为了让车辆工程专业的同学建立真实工程感，接下来贯穿第 1、2 章的核心例子选用了汽车发动机的<strong>电子节气门体</strong>。实物图里可以看到四个集成部件：装在进气道里的圆形<strong>节气门活瓣</strong>（靠开度控制进气量）、侧面的<strong>驱动直流电机</strong>、下方壳体内的<strong>齿轮减速器</strong>以及检测活瓣实际转角的<strong>位置传感器</strong>，它们通过接插件与汽车控制器相连。</p>`
        },
        {
          id: "ch1-s008",
          pageLabel: "p.4（下）",
          pdfPage: 4,
          src: "assets/slides_hd/ch1_p004_2.jpg",
          title: "电子加速油门踏板实物结构",
          level: "brief",
          explainHtml: R`<p>展示电子节气门系统的输入端实物——电子加速油门踏板。现代汽车取消了传统的机械拉线，踩下踏板时内部电位器滑动触头沿电阻滑轨转动，将脚踩角度转换成电压信号发给控制系统。本页作实物认识即可快速略过。</p>`
        },
        {
          id: "ch1-s009",
          pageLabel: "p.5（上）",
          pdfPage: 5,
          src: "assets/slides_hd/ch1_p005_1.jpg",
          title: "电子节气门自动控制系统工作原理简图",
          level: "key",
          explainHtml: R`<p>这张原理简图会在第二章建模时再次原样出现，务必在这里把每一个物理部件和信号流向彻底看懂。从左到右顺着能量与信息的传递路径拆解：</p>
          <ol>
            <li><strong>参考输入与误差测量环节（左侧大框）</strong>：左圆盘是<strong>输入电位计</strong>（连着油门踏板），右圆盘是<strong>输出电位计</strong>（通过虚线机械连着最右端的节气门活瓣）。两者共用同一控制电源 $U_b$。驾驶员踩下角度 $\theta_r$ 产生希望电压 $e_r$，节气门实际转角 $\theta_c$ 产生反馈电压 $e_c$。两个滑动触头之间引出电压差 $e = e_r - e_c$，这就是<strong>偏差电压</strong>。</li>
            <li><strong>放大器（虚线框 $K_1$）</strong>：电位计引出的偏差信号很微弱，带不动电机，因此先经增益为 $K_1$ 的放大器放大为电枢电压 $K_1 e$。</li>
            <li><strong>执行器（直流电动机）</strong>：励磁电流 $i_f$ 保持常数（他励电枢控制模式），电枢绕组有电阻 $R_a$ 和电感 $L_a$，在电压 $K_1 e$ 驱动下产生电流 $i_a$ 和电磁转矩，拖动电机轴转动，同时旋转时产生反电动势 $e_m$。</li>
            <li><strong>被控对象（两级齿轮减速器 + 节气门活瓣）</strong>：齿轮 $Z_1/Z_2$ 与 $Z_3/Z_4$ 构成两级减速增矩传动，将电机轴转角 $\theta_1$ 减速为活瓣实际开度 $\theta_c$。活瓣转角经机械反馈传回输出电位计，形成完整闭环。</li>
          </ol>`,
          noteHtml: R`<p><strong>读图要点：</strong>图里的两个电位计是把“机械转角”统一转换成“电压”的桥梁。如果不做这种转换，踏板转角与电路电压量纲不同，无法直接做减法比较。</p>`
        },
        {
          id: "ch1-s010",
          pageLabel: "p.5（下）",
          pdfPage: 5,
          src: "assets/slides_hd/ch1_p005_2.jpg",
          title: "电子节气门工作原理（1）：静止平衡状态",
          level: "normal",
          explainHtml: R`<p>从本页开始的连续四页，分四种典型工况把上一页原理图的动态过程一步步演练清楚。工况（1）是系统启动前的<strong>静止状态</strong>：</p>
          <p>驾驶员未踩油门踏板，输入电位计触头在零位，给定电压 $e_r = 0$；节气门活瓣处于关闭位置，输出电位计反馈电压 $e_c = 0$。于是比较环节算出的偏差电压 $e = e_r - e_c = 0$，经放大器输出电枢电压 $k_1 e = 0$，直流电机不产生电磁转矩，活瓣保持静止关闭。</p>`
        },
        {
          id: "ch1-s011",
          pageLabel: "p.6（上）",
          pdfPage: 6,
          src: "assets/slides_hd/ch1_p006_1.jpg",
          title: "电子节气门工作原理（2）：正角位移指令的跟踪过程",
          level: "key",
          explainHtml: R`<p>工况（2）演示<strong>闭环系统如何自动跟踪给定输入</strong>。当驾驶员把油门踏板踩下一个正角度 $\theta_r$ 时，完整调节链条分两阶段展开：</p>
          <ul>
            <li><strong>启动与纠偏阶段</strong>：踏板刚踩下瞬间，活瓣由于惯性还停在原处，此时给定电压 $e_r = k_r\theta_r > 0$ 而反馈电压 $e_c = 0$，所以偏差电压 $e = e_r - e_c > 0$。放大器输出正的电枢电压（上正下负），驱动电机正转，经减速器带动活瓣向开大方向转动；同时输出电位计随之转动，反馈电压 $e_c$ 从零逐渐增大，偏差 $e$ 随之逐步减小。</li>
            <li><strong>到达平衡阶段</strong>：只要 $\theta_c < \theta_r$，就有 $e > 0$，电机就会继续正转；直到活瓣转角 $\theta_c$ 追上设定角 $\theta_r$ 时，反馈电压 $e_c = e_r$，偏差 $e = e_r - e_c = 0$，电机电枢电压归零、停止转动，调节过程结束。</li>
          </ul>
          <p>可以看到，整个过程完全不需要人工盯着活瓣位置去算“该给电机通几秒电”，系统只凭“偏差是否归零”就能自动停在准确位置。</p>`
        },
        {
          id: "ch1-s012",
          pageLabel: "p.6（下）",
          pdfPage: 6,
          src: "assets/slides_hd/ch1_p006_2.jpg",
          title: "电子节气门工作原理（3）：受外部扰动时的自动抗扰过程",
          level: "key",
          explainHtml: R`<p>工况（3）展示闭环控制最核心的优势——<strong>抗扰动能力</strong>。假设此时驾驶员稳住踏板不动（$\theta_r$ 和 $e_r$ 恒定），但进气道内气流冲击或回位弹簧给活瓣施加了一个试图关小开度的外部阻力矩：</p>
          <ul>
            <li>受外力作用，活瓣实际开度 $\theta_c$ 偏离设定值而变小（$\theta_c < \theta_r$）；</li>
            <li>输出电位计立刻感知到这一变化，反馈电压 $e_c$ 随之变小，导致原本为零的偏差重新变为正值：$e = e_r - e_c > 0$；</li>
            <li>放大器立刻输出正电压驱动电机正转，产生顶住外力的电磁转矩，把活瓣重新推回目标开度附近，直到偏差再次趋近于零。</li>
          </ul>`,
          noteHtml: R`<p><strong>思考一个容易考的细节：</strong>如果那个关小活瓣的外部阻力矩一直持续存在（比如恒定的回位弹簧力），在没有积分控制器的纯比例放大系统里，活瓣能严格回到 $\theta_c = \theta_r$ 吗？不能。因为如果 $\theta_c = \theta_r$，则 $e = 0$、电机电压和电磁转矩全为零，就顶不住弹簧力了；所以实际会保留一个微小的<strong>稳态偏差</strong>，让电机刚好产生与外力平衡的转矩。这也是后文说“相等或相近”的严谨原因。</p>`
        },
        {
          id: "ch1-s013",
          pageLabel: "p.7（上）",
          pdfPage: 7,
          src: "assets/slides_hd/ch1_p007_1.jpg",
          title: "电子节气门工作原理（4）：松开踏板时的反向回位过程",
          level: "normal",
          explainHtml: R`<p>工况（4）是工况（2）的反向过程：当驾驶员松开油门踏板回到初始位置（$\theta_r = 0,\; e_r = 0$）的瞬间，活瓣仍停在原来的较大开度 $\theta_c > 0$，反馈电压 $e_c > 0$。</p>
          <p>此时偏差电压变为负值 $e = 0 - e_c < 0$，放大器输出负的电枢电压 $k_1 e < 0$（下正上负），直流电机反向旋转，经减速器带动活瓣往关闭方向转动；随着 $\theta_c$ 减小到零，偏差 $e$ 归零，电机停转。这说明负反馈不仅管“大小”，还通过偏差的正负号自动决定调节“方向”。</p>`
        },
        {
          id: "ch1-s014",
          pageLabel: "p.7（下）",
          pdfPage: 7,
          src: "assets/slides_hd/ch1_p007_2.jpg",
          title: "例2：恒温箱自动控制系统工作原理",
          level: "normal",
          explainHtml: R`<p>除了汽车节气门这种“跟踪型”系统，本页再给出一个典型的“恒值调节型”例子——<strong>恒温箱温度自动控制系统</strong>。把图里每个器件对应到闭环角色上，很容易读懂：</p>
          <ul>
            <li><strong>给定信号 $+U_1$</strong>：由左上角电位器调出，代表希望达到的炉温；</li>
            <li><strong>检测与反馈信号 $+U_2$</strong>：箱内的<strong>热电偶</strong>把实际温度转成电压 $+U_2$；</li>
            <li><strong>偏差与放大</strong>：两者相减得到电压差 $\Delta u = U_1 - U_2$，依次送入电压放大器和功率放大器；</li>
            <li><strong>执行与调节</strong>：驱动执行电机 $M$ 经减速器转动<strong>调压器</strong>滑臂，改变加在加热电阻丝上的交流电压（由 220 V 调压而来），从而调节发热量。箱温偏低时 $\Delta u > 0$，调压器往升压方向转、加大加热；箱温偏高时反向降压减少加热，最终稳定在设定温度。</li>
          </ul>`
        },
        {
          id: "ch1-s015",
          pageLabel: "p.8（上）",
          pdfPage: 8,
          src: "assets/slides_hd/ch1_p008_1.jpg",
          title: "负反馈（闭环）控制系统的核心特征归纳",
          level: "key",
          explainHtml: R`<p>从蒸汽机、蓄水箱、电子节气门到恒温箱，物理外壳虽然截然不同，但背后共用的控制规律完全一致。本页提炼出四条需要牢记的核心结论：</p>
          <ol>
            <li><strong>自动跟踪与抗扰能力</strong>：无论给定值变化，还是给定不变而系统受到外部扰动，系统都能自动把输出调回到与给定值相等或相近的状态。</li>
            <li><strong>控制作用由偏差驱动</strong>：真正驱动执行器干活的不是给定信号本身，而是偏差信号 $e = e_r - e_c$。</li>
            <li><strong>反馈控制的核心原理</strong>：将输出检测信号反向引入并与给定相减形成偏差，再用偏差去消除偏差——戴老师要求背下来的八字真言就是<strong>“检测偏差，用以纠正偏差”</strong>。按此原理构成的系统叫<strong>负反馈控制系统</strong>或<strong>闭环控制系统</strong>。</li>
            <li><strong>随动系统概念</strong>：像电子节气门这样，输出量（节气门开度）需要随时准确跟踪未知变化的参考输入量（油门踏板角位移）的系统，称为<strong>随动系统（伺服系统）</strong>。</li>
          </ol>`,
          teacher: [
            {
              time: "第01讲 71:54–72:23",
              text: R`戴老师点名记住自动控制最本质的一句话：<strong>反馈控制的基本原理就是“检测偏差，用以纠正偏差”。</strong>`
            }
          ]
        },
        {
          id: "ch1-s016",
          pageLabel: "p.8（下）",
          pdfPage: 8,
          src: "assets/slides_hd/ch1_p008_2.jpg",
          title: "典型闭环控制系统的抽象结构框图",
          level: "key",
          explainHtml: R`<p>为了摆脱具体物理器件（齿轮、热电偶、浮球等）的干扰，控制理论用<strong>结构框图</strong>来统一表达所有闭环系统的信号传递关系。读懂这张标准框图要记住四个常用术语：</p>
          <ul>
            <li><strong>前向通道</strong>：从比较环节（偏差 $e$）出发，经控制器、执行器、被控对象一直通向系统输出的上方主干通道。</li>
            <li><strong>反馈通道</strong>：从输出端引出，经测量环节（反馈元件）返回到比较环节下方的通道。</li>
            <li><strong>比较环节（圆圈 $\otimes$）</strong>：左侧进入参考输入 $e_r$（标 <code>+</code>），下方进入反馈信号 $e_c$（标 <code>-</code>），输出偏差 $e = e_r - e_c$。</li>
            <li><strong>广义对象</strong>：图中用大括号把“执行器 + 被控对象”合并称为<strong>广义对象</strong>。在实际工程设计中，执行器和被控对象一旦选型完成通常不可改动，控制工程师真正负责设计的是前面的“控制器（校正环节）”。外部扰动通常直接作用在被控对象上。</li>
          </ul>`,
          noteHtml: R`<p><strong>画图规范提醒：</strong>比较点处的反馈支路必须明确标注 <code>-</code> 号（负反馈）。如果不标符号，在控制框图约定中容易被误判为正反馈，后续求闭环传递函数时分母加减号会直接写反。</p>`
        },
        {
          id: "ch1-s017",
          pageLabel: "p.9（上）",
          pdfPage: 9,
          src: "assets/slides_hd/ch1_p009_1.jpg",
          title: "闭环系统的基本元件（一）：给定元件与反馈元件",
          level: "key",
          explainHtml: R`<p>接下来的三页逐一界定闭环控制系统的六大基本功能元件，并以电子节气门为例对号入座。本页先讲一头一尾两个信号转换元件：</p>
          <ul>
            <li><strong>给定元件</strong>：负责产生系统的给定信号（参考输入信号）。在电子节气门中就是电子油门踏板及其输入电位计，把驾驶员的踩踏意图转换成电压信号 $e_r$。</li>
            <li><strong>反馈元件（测量元件）</strong>：负责检测被控对象的实际输出量，并按确定的函数关系转换成反馈信号。在电子节气门中就是节气门位置传感器（输出电位计），把活瓣转角 $\theta_c$ 转换成反馈电压 $e_c = k_c\theta_c$。</li>
          </ul>
          <p><strong>本页最关键的原则是“同量纲”</strong>：给定信号是电压（单位 V），实际被控制量是转角（单位 rad），两者物理量纲不同，绝对不能直接相减。反馈元件的核心职责之一，就是把输出量转换成<strong>与给定信号具有完全相同物理量纲</strong>的信号，再送去比较。</p>`,
          teacher: [
            {
              time: "第01讲 85:39–86:54",
              text: R`戴老师重点提醒第二句话：<strong>进入比较元件的所有输入信号必须具有完全相同的物理量纲。</strong>例如不能用给定电压 $e_r$ 直接去减节气门转角 $\theta_c$，必须先经传感器系数 $k_c$（V/rad）转换。`
            }
          ]
        },
        {
          id: "ch1-s018",
          pageLabel: "p.9（下）",
          pdfPage: 9,
          src: "assets/slides_hd/ch1_p009_2.jpg",
          title: "闭环系统的基本元件（二）：比较、被控对象与执行元件",
          level: "key",
          explainHtml: R`<p>继续对号入座中间三大功能部件：</p>
          <ul>
            <li><strong>比较元件</strong>：把给定信号与反馈信号做减法得出偏差信号 $e = e_r - e_c$，与反馈元件共同构成负反馈条件。注意比较元件不一定是一个独立盒子——在电子节气门中，它就是把两个电位计触头以差分方式接到放大器输入端实现的；在现代电控系统里，它就是单片机里的一句减法代码。</li>
            <li><strong>控制对象（被控对象）</strong>：系统要操纵的主体，其输出就是被控制量。本例中是“两级减速器 + 节气门活瓣”，被控制量是活瓣开度 $\theta_c$。</li>
            <li><strong>执行元件</strong>：直接对控制对象施加力或转矩的“肌肉部件”（如电动机、液压马达、液压缸、电磁阀）。它的核心特点是<strong>有功率输出需求</strong>，输出功率取决于被控对象有多“沉”。本例中由直流电动机和为其供电的功率放大器共同承担。</li>
          </ul>`,
          noteHtml: R`<p><strong>高频概念辨析：</strong>不要把“偏差 $e=0$”等同于“作用在被控对象上的控制能量必为零”。对于含有积分环节的控制器（如 PI 控制器），即使稳态偏差已经归零，积分器内部保存的历史累积量依然会输出恒定的控制能量，用来抵消恒定负载扰动或维持稳态运转。</p>`,
          quizIds: ["q-ch1-02"]
        },
        {
          id: "ch1-s019",
          pageLabel: "p.10（上）",
          pdfPage: 10,
          src: "assets/slides_hd/ch1_p010_1.jpg",
          title: "闭环系统的基本元件（三）：放大元件与校正元件",
          level: "normal",
          explainHtml: R`<p>本页介绍控制系统里的“神经与大脑”部分：</p>
          <ul>
            <li><strong>放大元件（功率放大元件）</strong>：比较环节出来的偏差信号电压低、电流极小，无法直接推动电机或液压阀，因此需要放大元件完成信号放大与功率放大，向大功率执行元件提供足够驱动能量。</li>
            <li><strong>校正元件（控制器）</strong>：对偏差信号按照特定数学算法（如 PID 算法、超前/滞后串联校正等）进行运算加工，产出更有针对性的控制信号，从而让系统既稳定又兼具优良的动态和静态性能。校正按接法分为<strong>串联校正</strong>与<strong>反馈校正</strong>两种基本形式（第六章会专门学习设计方法）。</li>
          </ul>`
        },
        {
          id: "ch1-s020",
          pageLabel: "p.10（下）",
          pdfPage: 10,
          src: "assets/slides_hd/ch1_p010_2.jpg",
          title: "带串联校正与局部反馈校正的闭环系统框图",
          level: "normal",
          explainHtml: R`<p>本页把前几页的六大元件全部装进一张更完整的工程框图里，提前展示两种反馈回路的层次关系：</p>
          <ul>
            <li><strong>主反馈（外环）</strong>：从最右端输出 $c$ 经反馈元件取回主反馈信号 $b$，回到最左侧比较点与给定 $r$ 相减得偏差 $e$。</li>
            <li><strong>局部反馈（内环）</strong>：图中间把执行元件输出引回放大变换元件之前，经“反馈校正元件”构成一个负反馈小环，用于改善局部环节特性（例如电机速度内环）。</li>
            <li><strong>串联校正元件</strong>：放在最左端比较点之后、放大变换元件之前，处于小功率信号端，便于用运放电路或软件代码实现。图中同时标出了作用在控制对象上的<strong>扰动信号 $d$</strong>。</li>
          </ul>`
        },
        {
          id: "ch1-s021",
          pageLabel: "p.11（上）",
          pdfPage: 11,
          src: "assets/slides_hd/ch1_p011_1.jpg",
          title: "开环控制与闭环控制的结构及性能对比",
          level: "key",
          explainHtml: R`<p>用同一台直流电动机调速作为对照，一眼看清<strong>开环</strong>与<strong>闭环</strong>的本质区别：</p>
          <ul>
            <li><strong>左图（速度开环控制系统）</strong>：10 V 电源经电位器分压给放大器，直接输出电压 $u_0$ 驱动电机旋转。这里<strong>没有反馈回路</strong>，电机实际转速 $\omega$ 是多少，控制器根本不知道。如果电机轴上突然加了重负载，转速掉下来，系统无法自动补加电压纠偏。优点是结构简单、成本低、<strong>不存在由反馈引起的失稳问题</strong>。</li>
            <li><strong>右图（速度闭环控制系统）</strong>：电机轴上加装了一台<strong>测速发电机</strong>，把实际转速 $\omega$ 变成反馈电压 $u$，反向引回放大器输入端算出偏差 $e = u_i - u$。一旦负载增大导致转速下降，反馈电压 $u$ 变小，偏差 $e$ 立刻变大，放大器自动抬高电枢电压 $u_0$ 把转速拉回来。</li>
          </ul>
          <p><strong>工程权衡：</strong>闭环控制靠反馈换来了高精度与强抗扰能力，但代价是结构更复杂，且一旦放大倍数或相位滞后配合不当，反馈信号可能“帮倒忙”导致系统剧烈振荡甚至失稳——这正是后面几章分析稳定性的原因。</p>`
        },
        {
          id: "ch1-s022",
          pageLabel: "p.11（下）",
          pdfPage: 11,
          src: "assets/slides_hd/ch1_p011_2.jpg",
          title: "自动控制系统的核心分类维度（前三种）",
          level: "key",
          explainHtml: R`<p>本页列出控制系统的三个核心分类视角，其中第一类常考概念辨析，后两类是期末判断大题的常客：</p>
          <ol>
            <li><strong>按给定量的运动规律分类</strong>：
              <ul>
                <li><strong>恒值调节系统</strong>：给定量 $r(t)$ 是固定常数（如恒温箱、汽车定速巡航），主要任务是抵抗外部扰动、守住设定值。</li>
                <li><strong>程序控制系统</strong>：给定量 $r(t)$ 按事先编好的时间函数变化（如数控机床轨迹加工、热处理升温曲线）。</li>
                <li><strong>随动（伺服）控制系统</strong>：给定量 $r(t)$ 是时间的未知函数，随时可能改变（如电子节气门跟踪脚踩油门、雷达跟踪目标），核心任务是快速准确跟踪。</li>
              </ul>
            </li>
            <li><strong>按线性特性分类</strong>：分为<strong>线性系统</strong>与<strong>非线性系统</strong>。现实物理世界严格意义上都是非线性的（存在饱和、死区、摩擦、间隙），只是在工作点小范围内可近似按线性处理。</li>
            <li><strong>按参数是否随时间变化分类</strong>：所有参数为常数称为<strong>定常系统（时不变系统）</strong>；只要有参数随时间变化（如火箭燃料消耗导致质量 $m(t)$ 不断减小）就称为<strong>时变系统</strong>。</li>
          </ol>
          <p>本课程主要研究<strong>线性定常系统</strong>的建模、分析与设计。</p>`
        },
        {
          id: "ch1-s023",
          pageLabel: "p.12（上）",
          pdfPage: 12,
          src: "assets/slides_hd/ch1_p012_1.jpg",
          title: "线性系统与非线性系统的定义",
          level: "normal",
          explainHtml: R`<p>本页给出线性与非线性的根本判据：<strong>同时满足齐次性与叠加性</strong>的系统才是线性系统；只要有一条不满足，就是非线性系统。</p>
          <p>初学者最容易犯的错是以为“图像是一条直线 $y = kx + b$ 就是线性系统”。实际上只要截距 $b \neq 0$，就不满足齐次性（输入翻倍时输出并没有跟着翻倍），在控制理论里属于<strong>非线性系统</strong>。下一页马上用数学式子把这两条性质写透。</p>`
        },
        {
          id: "ch1-s024",
          pageLabel: "p.12（下）",
          pdfPage: 12,
          src: "assets/slides_hd/ch1_p012_2.jpg",
          title: "线性判别公式：齐次性与叠加性",
          level: "key",
          explainHtml: R`<p>注意这一页课件的符号习惯：本页用 $e(t)$ 表示系统输入、$r(t)$ 表示系统输出（借用了信号与系统课程记号，不要和前面闭环里的偏差 $e$ 混淆）。线性必须同时满足两条规则：</p>
          <ul>
            <li><strong>齐次性（比例性）</strong>：若输入 $e(t)$ 产生输出 $r(t)$，则输入放大 $a$ 倍变为 $a e(t)$ 时，输出必须严格变为 $a r(t)$。特别地，取 $a = 0$ 可得一条极好用的快速排查法：<strong>在零初始条件下，零输入必须对应零输出</strong>。</li>
            <li><strong>叠加性</strong>：若 $e_1(t)\to r_1(t)$ 且 $e_2(t)\to r_2(t)$，则同时输入 $e_1(t)+e_2(t)$ 时，输出必须等于两者各自输出之和 $r_1(t)+r_2(t)$。</li>
            <li><strong>合写为线性综合判据</strong>：对任意常数 $a_1, a_2$，均有 $a_1 e_1(t)+a_2 e_2(t) \to a_1 r_1(t)+a_2 r_2(t)$。</li>
          </ul>
          <p><strong>实战秒判法：</strong>看输入输出方程里的每一项——如果每一项都只含输出 $c$（或其各阶导数/积分）或输入 $r$（或其导数/积分）的<strong>一次方</strong>，且没有交叉乘积、没有非线性函数（如 $r^2,\; c\dot c,\; \sin c,\; |r|$），也<strong>没有脱离 $r, c$ 独立存在的常数项或固定外加时间函数</strong>，就是线性系统；否则一律判非线性。</p>`,
          noteHtml: R`<p><strong>经典陷阱 $c(t) = 2r(t) + 3$：</strong>虽然画出来是直线，但代入 $r_1 \to c_1 = 2r_1 + 3$，把输入变成 $2r_1$ 后输出为 $4r_1 + 3 \neq 2(2r_1 + 3) = 4r_1 + 6$（而且零输入 $r=0$ 时输出为 $3\neq 0$），破坏了齐次性，因此是<strong>非线性系统</strong>。</p>`,
          teacher: [
            {
              time: "第02讲 20:20–27:30",
              text: R`戴老师在黑板上专门用 $c = 2r + 3$ 演示：带有非零常数偏置的系统不满足齐次性和叠加性，<strong>属于非线性系统</strong>，期末辨析题极容易在此失分。`
            }
          ]
        },
        {
          id: "ch1-s025",
          pageLabel: "p.13（上）",
          pdfPage: 13,
          src: "assets/slides_hd/ch1_p013_1.jpg",
          title: "齐次性与叠加性的框图直观示意",
          level: "brief",
          explainHtml: R`<p>本页用方框图直观重复上一页的三条关系：上排为齐次性（输入乘 $C$ 输出乘 $C$），中排为叠加性（输入相加输出相加），下排为两者的线性组合。理解后可直接翻页。</p>`
        },
        {
          id: "ch1-s026",
          pageLabel: "p.13（下）",
          pdfPage: 13,
          src: "assets/slides_hd/ch1_p013_2.jpg",
          title: "时变系统与时不变（定常）系统的判别",
          level: "key",
          explainHtml: R`<p>本页给出<strong>定常（非时变、时不变）系统</strong>的严格定义：如果系统自身的参数不随时间改变，那么在相同初始条件下，把输入信号延迟 $t_0$ 施加，即 $e_2(t) = e_1(t - t_0)$，所得到的输出仅仅是原输出原封不动地延迟 $t_0$，即 $r_2(t) = r_1(t - t_0)$，波形形状完全不变。</p>
          <p><strong>如何从方程一眼判别？</strong></p>
          <ul>
            <li><strong>看变量前的系数是否显含时间 $t$</strong>：若输出 $c$、输入 $r$ 及其导数前面的系数全是常数（例如 $2\ddot c + 5\dot c + 3c = r$），就是<strong>定常系统</strong>；只要出现 $3t\dot c$、$(\cos t)r$ 或变质量 $m(t)$，就是<strong>时变系统</strong>。</li>
            <li><strong>警惕固定时刻起跳的外加时间函数</strong>：例如作业 1-2(2) 中的 $\dot c + 5c = e^{-t} + r(t)$（以 $r(t)$ 为唯一输入）。若把输入延迟为 $r(t-t_0)$，方程右边变为 $e^{-t} + r(t-t_0)$，而将原解平移 $c(t-t_0)$ 代入方程左边后，原本对应的右边应是 $e^{-(t-t_0)} + r(t-t_0)$，两者不相等（因为 $e^{-t}$ 的衰减起点锁死在 $t=0$，没跟着输入平移），所以它既是<strong>非线性</strong>的，又是<strong>时变</strong>的。</li>
          </ul>`,
          noteHtml: R`<p><strong>课堂必考符号坑：</strong>如果方程写成 $\dot c + e\cdot c = 4r$，一定要看清 $e$ 上面没有指数 $t$——这里的 $e \approx 2.718$ 是自然常数，不是时间变量 $t$，因此该系统是<strong>线性定常系统</strong>，千万别一看到字母 $e$ 就反射性写“时变”。</p>`,
          teacher: [
            {
              time: "第02讲 27:30–32:37",
              text: R`戴老师现场在黑板上写下 $\dot c + e\cdot c = r$ 提醒大家：<strong>自然常数 $e$ 是常系数，不是时间函数，不要掉进这个陷阱</strong>；同时强调必须会用平移检验法严格判断定常与时变。`
            }
          ]
        },
        {
          id: "ch1-s027",
          pageLabel: "p.14（上）",
          pdfPage: 14,
          src: "assets/slides_hd/ch1_p014_1.jpg",
          title: "非时变系统的波形时间平移图示",
          level: "normal",
          explainHtml: R`<p>本页用矩形脉冲输入图形化解释时不变性：上方是在 $t = 0$ 时刻施加一个宽为 $T$、高为 $E$ 的脉冲 $e(t)$，系统输出一条先升后降的响应曲线 $r(t)$；下方是把同一个脉冲推迟到 $t = t_0$ 才施加（持续到 $t_0 + T$），输出曲线形状与上方一模一样，只是整条曲线向右平移了 $t_0$，即 $r(t - t_0)$。</p>
          <p>通俗理解就是：<strong>定常系统“今天做实验和明天做实验结果完全一样”</strong>，响应只取决于输入长什么样，不取决于你在几点钟按下开关。</p>`
        },
        {
          id: "ch1-s028",
          pageLabel: "p.14（下）",
          pdfPage: 14,
          src: "assets/slides_hd/ch1_p014_2.jpg",
          title: "信号类型、变量数、静/动态分类与全章判别总法",
          level: "key",
          explainHtml: R`<p>本页补齐最后三个分类维度，把整个第一章的分类体系收口：</p>
          <ul>
            <li><strong>连续系统 vs 离散系统</strong>：系统内所有信号都是时间的连续函数称为连续系统（本课程全部内容只研究连续系统，离散采样控制不考）。</li>
            <li><strong>单变量（SISO）vs 多变量（MIMO）</strong>：只有一个输入和一个输出叫单变量系统；输入或输出多于一个叫多变量系统（本课程以单变量为主）。</li>
            <li><strong>静态系统 vs 动态系统</strong>：输出只取决于<strong>当前时刻</strong>输入、方程不含导数或积分（纯代数关系，如纯电阻、纯比例放大器）的是<strong>静态系统</strong>；输出还受过去历史状态影响、必须用微分方程或积分方程描述（含有电容、电感、质量块、弹簧等储能元件）的是<strong>动态系统</strong>。</li>
          </ul>
          <p><strong>面对任意一个输入 $r(t)$、输出 $c(t)$ 的方程，按三步直接给出完整分类：</strong>第一步查导数/积分（有则动态，无则静态）；第二步查线性（仅含 $c, r$ 一次项且无独立常数项或固定外源则线性，否则非线性）；第三步查系数含不含 $t$ 或固定时刻外源（不含则定常，含则时变）。</p>`,
          quizIds: ["q-ch1-01"]
        },
        {
          id: "ch1-s029",
          pageLabel: "p.15（上）",
          pdfPage: 15,
          src: "assets/slides_hd/ch1_p015_1.jpg",
          title: "课程研究内容与阶跃输入的五种典型响应曲线",
          level: "key",
          explainHtml: R`<p>本页引出自动控制理论要解决的前两大任务——<strong>数学建模（第 2 章）</strong>和<strong>性能分析（第 3、5 章）</strong>，并用一张非常经典的图画出电子节气门收到固定角位移阶跃输入 $\theta_r$ 后，实际输出 $\theta_c(t)$ 可能出现的 5 种典型响应曲线。请逐条对照曲线编号与物理表现：</p>
          <ol>
            <li><strong>曲线 1</strong>：围绕目标值 $\theta_r$ 持续等幅（甚至发散）来回振荡，永远停不下来——这是<strong>不稳定</strong>的表现。</li>
            <li><strong>曲线 2</strong>：虽然不振荡，最终也能贴近 $\theta_r$，但爬升得太慢，耗时过长——这是<strong>快速性差</strong>。</li>
            <li><strong>曲线 3</strong>：冲上去很快，但冲过头太多（峰值远超 $\theta_r$），之后大幅震荡衰减——这是<strong>超调太大、平稳性差</strong>。</li>
            <li><strong>曲线 4</strong>：过程挺平稳，可不管等多久，最终都停在 $\theta_r$ 下方一小段距离，留下一块消不掉的<strong>稳态误差 $E_{ss}$</strong>——这是<strong>准确性差</strong>。</li>
            <li><strong>曲线 5</strong>：上升较快、只略微超调一两次就迅速收敛并准确贴合 $\theta_r$——这才是工程上期望的<strong>又稳、又快、又准</strong>的理想响应。</li>
          </ol>`
        },
        {
          id: "ch1-s030",
          pageLabel: "p.15（下）",
          pdfPage: 15,
          src: "assets/slides_hd/ch1_p015_2.jpg",
          title: "控制系统的三大基本要求：稳、准、快及其制约关系",
          level: "key",
          explainHtml: R`<p>本页将上一页的五条响应曲线凝练为评价一切控制系统的三项基本指标——<strong>稳定性、快速性、准确性</strong>（简称“稳、准、快”）：</p>
          <ul>
            <li><strong>稳定性（稳）</strong>：系统正常工作的<strong>最基本前提</strong>。受扰后能自己收敛回平衡状态，不发散、不等幅振荡。系统不稳，谈速度和精度毫无意义。</li>
            <li><strong>快速性（快）</strong>：动态响应过程要快且平稳，既要求上升时间、调节时间短，又不能出现过大的超调量。</li>
            <li><strong>准确性（准）</strong>：过渡过程结束进入稳态后，实际输出与期望值之间的稳态误差 $E_{ss}$ 要足够小。</li>
          </ul>
          <p><strong>核心矛盾提醒：</strong>“稳、准、快”三者天然互相制约。最典型的例子是放大倍数 $K$：把开环增益 $K$ 调大，系统纠偏力气更大，通常会<strong>变准、变快</strong>，但力气过猛就容易冲过头，导致超调剧增甚至<strong>破坏稳定性</strong>。第三章（时域分析）和第五章（频域分析）就是定量算清这三项指标的工具。</p>`
        },
        {
          id: "ch1-s031",
          pageLabel: "p.16（上）",
          pdfPage: 16,
          src: "assets/slides_hd/ch1_p016_1.jpg",
          title: "第三大基本问题：系统的综合与校正（第六章预告）",
          level: "brief",
          explainHtml: R`<p>第一章收尾页，给出课程最后一个任务：如果分析发现原系统的响应属于前页曲线 1–4 中的不理想情况，就需要改变结构或加入控制器（校正环节）来改善性能，这称为“系统的综合与校正”，将在第六章用频率法展开。了解全课闭环逻辑后即可进入第二章。</p>`
        }
      ]
    },
    {
      id: "u-ch2a-1",
      chapter: "ch2",
      shortTitle: "2.1–2.2 物理建模与线性化（p.1–10）",
      title: "第二章（1）· 物理系统微分方程建模与线性化",
      deck: "ch2a",
      pptLabel: "2-1控制系统的数学模型(1).pdf（p.1–10，20页）",
      replayLabel: "第 03–04 讲（09-16、09-21）",
      slides: [
        {
          id: "ch2a-s001",
          pageLabel: "p.1（上）",
          pdfPage: 1,
          src: "assets/slides_hd/ch2a_p001_1.jpg",
          title: "第二章引入：数学模型的意义与建微分方程的总体思路",
          level: "brief",
          explainHtml: R`<p>第二章开篇页，交代系统微分方程的定义（描述时域内输出与参考输入关系的动力学方程）以及全节的统一方法：<strong>先拆分元件分别列方程，再按信号连接关系联立消去中间变量</strong>。可快速浏览后直接进入电子节气门完整建模。</p>`
        },
        {
          id: "ch2a-s002",
          pageLabel: "p.1（下）",
          pdfPage: 1,
          src: "assets/slides_hd/ch2a_p001_2.jpg",
          title: "电子节气门角位移控制系统建模任务与物理总图",
          level: "key",
          explainHtml: R`<p>本页明确整个 2.1 节的建模目标：已知油门踏板转化出的节气门开度给定电压 $e_r(t)$（输入量），求节气门活瓣实际转角 $\theta_c(t)$（输出量）满足的微分方程。</p>
          <p>看懂这张总图里的物理量分工，后面 13 页推导就完全不会迷路：</p>
          <ul>
            <li><strong>纯代数信号环节（3 个）</strong>：输出电位计（$\theta_c \to e_c$）、比较环节（$e = e_r - e_c$）、放大器（$e \to e_a = k_1 e$）。</li>
            <li><strong>机械传动对象（两级齿轮减速器 + 活瓣）</strong>：输入为电机传递给第 1 轴的转矩 $T_m$，依次经齿轮对 $Z_1/Z_2$、$Z_3/Z_4$ 驱动三根轴（转角 $\theta_1, \theta_2, \theta_3=\theta_c$，转动惯量 $J_1, J_2, J_3$，粘性阻尼 $f_1, f_2, f_3$，外负载阻力矩 $T_L$）。</li>
            <li><strong>机电耦合执行器（直流电动机）</strong>：励磁电流 $i_f$ 恒定，靠改变电枢电压 $e_a$ 控制电枢电流 $i_a$、反电动势 $e_m$ 与电磁转矩，拖动电机转子及折算过来的负载转动。</li>
          </ul>
          <p><strong>建模总路线</strong>：先写三个简单代数环节 → 把两级齿轮和负载全部折算成电机轴上的一根等效单轴 → 列直流电机四条方程消去电流 → 联立全部环节得到闭环微分方程。</p>`,
          teacher: [
            {
              time: "第03讲 31:19–31:44",
              text: R`老师明确划定考试难度底线：“<strong>我们考试假设要建一个系统的微分方程，它的难度不会比电子节气门这个例子简单太多</strong>，不可能只出课本上最简单的单个孤立元件。”务必把本例每一环节吃透。`,
              audio: "../核对资料/1982264_1879-1904.mp3"
            }
          ]
        },
        {
          id: "ch2a-s003",
          pageLabel: "p.2（上）",
          pdfPage: 2,
          src: "assets/slides_hd/ch2a_p002_1.jpg",
          title: "静态环节方程：反馈元件、比较元件与放大元件",
          level: "normal",
          explainHtml: R`<p>先挑最简单的三个静态（无储能、无导数）环节写出代数关系式：</p>
          <ul>
            <li><strong>反馈元件（输出电位计）</strong>：$e_c(t) = k_c \theta_c(t)$。电位计总电源电压为 $u_b$，节气门从全关到全开的最大转角为 $\theta_{c\max}$，滑臂均匀分压，因此转换系数 $k_c = \dfrac{u_b}{\theta_{c\max}}$（单位：伏/弧度，把角度换算成电压）。</li>
            <li><strong>比较元件</strong>：$e(t) = e_r(t) - e_c(t)$，同量纲电压直接相减得偏差电压。</li>
            <li><strong>放大元件</strong>：$e_a(t) = k_1 e(t)$，忽略放大器内部极小的电气时间常数，视为纯比例放大，$k_1$ 为放大增益。</li>
          </ul>`
        },
        {
          id: "ch2a-s004",
          pageLabel: "p.2（下）",
          pdfPage: 2,
          src: "assets/slides_hd/ch2a_p002_2.jpg",
          title: "控制对象：两级机械齿轮减速传动系统结构图",
          level: "normal",
          explainHtml: R`<p>接下来攻克第一块硬骨头——两级齿轮减速器与负载 $L$（节气门活瓣）。本页先把机械部分单独从总图中抽出来画清楚：</p>
          <p>最下方的第 1 轴由电机输入转矩 $T_m$，转角为 $\theta_1$，轴上挂齿轮 $Z_1$；$Z_1$ 啮合中间第 2 轴的齿轮 $Z_2$，第 2 轴同轴还固连着齿轮 $Z_3$（转角均为 $\theta_2$）；$Z_3$ 再啮合最上方第 3 轴（输出轴）的大齿轮 $Z_4$，带动负载 $L$ 转出角位移 $\theta_3$（即活瓣开度 $\theta_c$），并克服负载阻力矩 $T_L$。图中 $T_1, T_2, T_3, T_4$ 分别是各齿轮啮合处的相互作用转矩。</p>`,
          noteHtml: R`<p><strong>文字小修正：</strong>课件正文中写“输出转速 $\theta_3$”，从前后文及微分方程可见 $\theta_3$ 实际指的是输出轴的<strong>角位移（转角）</strong>，转速应为 $\dot\theta_3$。</p>`
        },
        {
          id: "ch2a-s005",
          pageLabel: "p.3（上）",
          pdfPage: 3,
          src: "assets/slides_hd/ch2a_p003_1.jpg",
          title: "三根刚性轴的转动牛顿第二定律方程组",
          level: "key",
          explainHtml: R`<p>在假设各转轴绝对刚性（不发生扭转变形，因此同一根轴上各齿轮转角完全相同）的前提下，把三根轴分别拿出来作隔离体，对每一根轴写转动平衡方程：<strong>驱动转矩 $=$ 惯性转矩 $J\ddot\theta$ $+$ 粘性阻尼转矩 $f\dot\theta$ $+$ 传给下一级的阻力矩</strong>：</p>
          $$T_m = J_1 \ddot\theta_1 + f_1 \dot\theta_1 + T_1 \quad (1)$$
          $$T_2 = J_2 \ddot\theta_2 + f_2 \dot\theta_2 + T_3 \quad (2)$$
          $$T_4 = J_3 \ddot\theta_3 + f_3 \dot\theta_3 + T_L \quad (3)$$
          <p><strong>怎么理解式中的 $T_1, T_2, T_3, T_4$ 不搞混？</strong>按能量从第 1 轴流向第 3 轴看：电机施加驱动力矩 $T_m$ 推动第 1 轴，第 1 轴除了加速自身惯量 $J_1$ 和克服阻尼 $f_1$ 之外，剩下的力矩 $T_1$ 经齿轮 $Z_1$ 传给齿轮 $Z_2$（反过来就是 $Z_1$ 对第 1 轴的阻力矩）；到了第 2 轴，啮合给它提供驱动力矩 $T_2$，扣除自身消耗后输出 $T_3$ 给齿轮 $Z_3$；到了第 3 轴，啮合提供驱动力矩 $T_4$，用来克服自身惯量与负载惯量之和 $J_3$、阻尼之和 $f_3$ 以及外部阻力矩 $T_L$。</p>`
        },
        {
          id: "ch2a-s006",
          pageLabel: "p.3（下）",
          pdfPage: 3,
          src: "assets/slides_hd/ch2a_p003_2.jpg",
          title: "齿轮啮合关系与逐级代入消元（平方项的由来）",
          level: "key",
          explainHtml: R`<p>三根轴的方程里有 7 个中间量（$\theta_2, \theta_3, T_1, T_2, T_3, T_4$），必须用理想齿轮啮合的两条基本定律全部消掉，只留输入轴 $\theta_1$：</p>
          <ul>
            <li><strong>线速度相等（转角与齿数成反比）</strong>：啮合齿面不打滑，弧长 $r_1\theta_1 = r_2\theta_2$，又半径与齿数成正比，故 $\theta_2 = \dfrac{Z_1}{Z_2}\theta_1$；同理 $\theta_3 = \dfrac{Z_3}{Z_4}\theta_2 = \dfrac{Z_1 Z_3}{Z_2 Z_4}\theta_1$。</li>
            <li><strong>无摩擦损耗（功率相等 $T_1\dot\theta_1 = T_2\dot\theta_2$，力矩与齿数成正比）</strong>：$T_2 = \dfrac{Z_2}{Z_1}T_1 \implies T_1 = \dfrac{Z_1}{Z_2}T_2$；同理 $T_4 = \dfrac{Z_4}{Z_3}T_3 \implies T_3 = \dfrac{Z_3}{Z_4}T_4$。</li>
          </ul>
          <p><strong>补全 PPT 上从后往前逐级代入的完整步骤：</strong></p>
          <ol>
            <li>先把式（3）代入 $T_3 = \dfrac{Z_3}{Z_4}T_4$，得到 $T_3 = \dfrac{Z_3}{Z_4}(J_3\ddot\theta_3 + f_3\dot\theta_3 + T_L)$；</li>
            <li>把上式代入式（2）得 $T_2 = J_2\ddot\theta_2 + f_2\dot\theta_2 + \dfrac{Z_3}{Z_4}(J_3\ddot\theta_3 + f_3\dot\theta_3 + T_L)$；</li>
            <li>再乘以 $\dfrac{Z_1}{Z_2}$ 得到 $T_1$ 并代入式（1）：
              $$T_m = J_1\ddot\theta_1 + f_1\dot\theta_1 + \frac{Z_1}{Z_2}\left[J_2\ddot\theta_2 + f_2\dot\theta_2 + \frac{Z_3}{Z_4}(J_3\ddot\theta_3 + f_3\dot\theta_3 + T_L)\right]$$
            </li>
            <li>最后把 $\theta_2 = \dfrac{Z_1}{Z_2}\theta_1$、$\theta_3 = \dfrac{Z_1 Z_3}{Z_2 Z_4}\theta_1$（对时间求一阶、二阶导数比例系数不变）代入括号中：
              <ul>
                <li>$J_2$ 项前面本来从力矩换算乘了一次 $\dfrac{Z_1}{Z_2}$，把 $\ddot\theta_2$ 换成 $\ddot\theta_1$ 又乘了一次 $\dfrac{Z_1}{Z_2}$，合起来正好是 $\left(\dfrac{Z_1}{Z_2}\right)^2 J_2$；</li>
                <li>$J_3$ 项同理从力矩换算乘了一次 $\dfrac{Z_1 Z_3}{Z_2 Z_4}$，把 $\ddot\theta_3$ 换成 $\ddot\theta_1$ 再乘一次，变成 $\left(\dfrac{Z_1 Z_3}{Z_2 Z_4}\right)^2 J_3$；</li>
                <li>而外加负载转矩 $T_L$ 里面不含 $\theta_3$，只经历了力矩换算那一次，所以前面只是<strong>一次方</strong> $\dfrac{Z_1 Z_3}{Z_2 Z_4}T_L$。</li>
              </ul>
            </li>
          </ol>
          <p>合并 $\ddot\theta_1$ 和 $\dot\theta_1$ 同类项即得到式（4）。</p>`
        },
        {
          id: "ch2a-s007",
          pageLabel: "p.4（上）",
          pdfPage: 4,
          src: "assets/slides_hd/ch2a_p004_1.jpg",
          title: "等效转动惯量、等效阻尼系数与等效负载转矩公式",
          level: "key",
          explainHtml: R`<p>把上一页式（4）括号里合并出来的三个系数直接命名，就得到齿轮折算的核心公式（折算到输入轴 $\theta_1$ 上）：</p>
          $$J_{eq} = J_1 + \left(\frac{Z_1}{Z_2}\right)^2 J_2 + \left(\frac{Z_1 Z_3}{Z_2 Z_4}\right)^2 J_3$$
          $$f_{eq} = f_1 + \left(\frac{Z_1}{Z_2}\right)^2 f_2 + \left(\frac{Z_1 Z_3}{Z_2 Z_4}\right)^2 f_3$$
          $$T_{Leq} = \left(\frac{Z_1 Z_3}{Z_2 Z_4}\right) T_L$$
          <p><strong>记住这句 10 字口诀，考试绝不写错次方：</strong>“<strong>惯量阻尼平方折，负载转矩一次折</strong>”。</p>
          <p><strong>3 秒物理防错检验（动能守恒法）</strong>：如果考场上突然拿不准该乘 $(Z_1/Z_2)^2$ 还是 $(Z_2/Z_1)^2$，立刻写总动能相等：$\dfrac{1}{2}J_{eq}\dot\theta_1^2 = \dfrac{1}{2}J_1\dot\theta_1^2 + \dfrac{1}{2}J_2\dot\theta_2^2 + \dfrac{1}{2}J_3\dot\theta_3^2$，两边同除以 $\dfrac{1}{2}\dot\theta_1^2$ 立刻得到 $J_{eq} = J_1 + \left(\dfrac{\dot\theta_2}{\dot\theta_1}\right)^2 J_2 + \left(\dfrac{\dot\theta_3}{\dot\theta_1}\right)^2 J_3$。对于减速器（输出轴转得慢，即 $\dot\theta_3/\dot\theta_1 \ll 1$），折算到高速电机轴上的等效惯量会按减速比平方大幅缩小，这正是减速器让小电机能轻松拖动大惯量负载的原因。</p>`
        },
        {
          id: "ch2a-s008",
          pageLabel: "p.4（下）",
          pdfPage: 4,
          src: "assets/slides_hd/ch2a_p004_2.jpg",
          title: "从减速器输入轴看进去的等效单轴传动模型",
          level: "normal",
          explainHtml: R`<p>引入 $J_{eq}, f_{eq}, T_{Leq}$ 之后，复杂的多级齿轮传动动力学方程就浓缩成了一行极其简洁的单轴方程：</p>
          $$T_m = J_{eq}\ddot\theta_1 + f_{eq}\dot\theta_1 + T_{Leq}$$
          <p>从电机输出轴（减速器输入轴 $\theta_1$）往右看进去，后面哪怕有两级、三级甚至更多级齿轮，对电机来说都完全等价于图 2 里这一根单一转轴——惯量是 $J_{eq}$，阻尼是 $f_{eq}$，阻力矩是 $T_{Leq}$。</p>`
        },
        {
          id: "ch2a-s009",
          pageLabel: "p.5（上）",
          pdfPage: 5,
          src: "assets/slides_hd/ch2a_p005_1.jpg",
          title: "控制对象抽象为理想变速传动与总传动比 km",
          level: "normal",
          explainHtml: R`<p>完成折算之后，两级减速器 + 节气门活瓣这个控制对象就被干净地拆成两层：动力学特性全部归拢到输入轴 $\theta_1$ 上（惯量 $J_{eq}$、阻尼 $f_{eq}$，无外部阻力时 $T_{Leq} = 0$）；而输出轴这边则变成一个<strong>无惯量、无阻尼的纯几何比例变速装置</strong>，只负责按总变比 $k_m$ 把输入转角缩放到输出转角：</p>
          $$k_m = \frac{\theta_3}{\theta_1} = \frac{Z_1 Z_3}{Z_2 Z_4}$$
          <p>这样后面建立电机方程时，只需要把 $J_{eq}, f_{eq}$ 直接加到电机转子上算 $\theta_1$，最后再乘一个常数 $k_m$ 就能得到活瓣开度 $\theta_c = \theta_3 = k_m\theta_1$。</p>`
        },
        {
          id: "ch2a-s010",
          pageLabel: "p.5（下）",
          pdfPage: 5,
          src: "assets/slides_hd/ch2a_p005_2.jpg",
          title: "执行元件（直流电动机）的物理结构与总惯量、总阻尼合并",
          level: "key",
          explainHtml: R`<p>现在进入第二块核心部件——<strong>电枢控制直流电动机</strong>。它采用他励（或永磁）方式，励磁电流 $i_f$ 保持常数，因此磁场磁通恒定，电机只受电枢端输入电压 $e_i(t)$（接入闭环后就是放大器输出的 $e_a(t)$）控制。</p>
          <p>对照电路与机械结构图认清全部物理量：电枢电路串联电阻 $R_a$、电感 $L_a$ 与旋转电枢（产生反电动势 $e_m$），回路电流为 $i_a(t)$；机械轴上电机产生电磁转矩 $T(t)$，带动转角 $\theta_0(t)$ 旋转。</p>
          <p><strong>本页极易漏掉的合并步骤：</strong>电机转子本身也有转动惯量 $J_m$ 和自身粘性阻尼 $f_m$，加上上一页从减速器和负载折算到电机轴上的 $J_{eq}$ 和 $f_{eq}$，因此作用在电机轴上的<strong>总惯量</strong>和<strong>总阻尼</strong>为：</p>
          $$J = J_m + J_{eq}, \qquad f = f_m + f_{eq}$$`,
          noteHtml: R`<p><strong>考场高频扣分点：</strong>很多同学算完 $J_{eq}$ 直接拿去代入电机方程，忘了加上电机转子本身的 $J_m$ 与 $f_m$；或者把电磁转矩 $T(t)$ 与电机传给减速器的输出转矩 $T_m(t)$ 混为一谈（两者相差转子自身消耗的 $J_m\ddot\theta_0 + f_m\dot\theta_0$）。只要一开始就把 $J = J_m + J_{eq}$ 和 $f = f_m + f_{eq}$ 合在一起，直接用电磁转矩 $T(t)$ 列整体轴平衡就不会错。</p>`
        },
        {
          id: "ch2a-s011",
          pageLabel: "p.6（上）",
          pdfPage: 6,
          src: "assets/slides_hd/ch2a_p006_1.jpg",
          title: "直流电动机的三条电学与机电耦合基本方程",
          level: "key",
          explainHtml: R`<p>直流电机是典型的机电能量转换元件，必须把“电”和“机”两条腿同时写齐。本页给出前三条基本方程，考试凡涉及直流电机必默写：</p>
          <ol>
            <li><strong>电枢回路电压平衡方程（基尔霍夫电压定律 KVL）</strong>：外加电枢电压 $e_i(t)$ 用来克服电阻压降 $R_a i_a$、电感自感电动势 $L_a\dfrac{di_a}{dt}$ 以及电枢旋转产生的反电动势 $e_m(t)$：
              $$e_i(t) = R_a i_a(t) + L_a \frac{di_a(t)}{dt} + e_m(t) \quad (1)$$
            </li>
            <li><strong>电磁转矩方程（安培力定律）</strong>：恒定磁场中，电磁转矩与电枢电流成正比，$K_T$ 为转矩常数：
              $$T(t) = K_T i_a(t) \quad (2)$$
            </li>
            <li><strong>反电动势方程（法拉第电磁感应定律）</strong>：电枢线圈在磁场中切割磁感线，感应出阻碍外电压的反电动势，其大小与电机角速度 $\dot\theta_0$ 成正比，$K_e$ 为反电动势常数：
              $$e_m(t) = K_e \frac{d\theta_0(t)}{dt} \quad (3)$$
            </li>
          </ol>`,
          noteHtml: R`<p><strong>两点细致提醒：</strong>第一，<strong>式（3）的反电动势 $e_m = K_e \dot\theta_0$ 是整门课建模里最常被漏写的一项</strong>，如果漏掉它，后面得到的电机方程里就会少掉关键的电磁阻尼项 $K_T K_e$；第二，课件第一行文字写“基尔霍夫第一定律”，按电路学严格习惯，回路电压和为零是基尔霍夫第二定律（KVL），自己写题时直接写“由回路电压方程（KVL）”即可。如果题目明确说明“忽略电枢电感”，则令 $L_a = 0$，方程随之降为一阶电气代数关系。</p>`
        },
        {
          id: "ch2a-s012",
          pageLabel: "p.6（下）",
          pdfPage: 6,
          src: "assets/slides_hd/ch2a_p006_2.jpg",
          title: "联立机械平衡方程消去电流得电机三阶微分方程",
          level: "key",
          explainHtml: R`<p>写完前三条后，再补上第 4 条<strong>机械转轴牛顿第二定律</strong>（无外加负载转矩 $T_{Leq} = 0$）：</p>
          $$T(t) - f\frac{d\theta_0(t)}{dt} = J\frac{d^2\theta_0(t)}{dt^2} \quad (4)$$
          <p><strong>把 PPT 上跳过的一步代数代入完全展开</strong>，看清最终式（6）是怎么一字不差推导出来的：</p>
          <ol>
            <li>将 $T(t) = K_T i_a(t)$ 代入式（4），反解出中间变量电枢电流 $i_a(t)$：
              $$i_a(t) = \frac{J}{K_T}\frac{d^2\theta_0}{dt^2} + \frac{f}{K_T}\frac{d\theta_0}{dt} \quad (5)$$
            </li>
            <li>因为式（1）里还需要 $\dfrac{di_a}{dt}$，对式（5）两边再求一次导数：
              $$\frac{di_a(t)}{dt} = \frac{J}{K_T}\frac{d^3\theta_0}{dt^3} + \frac{f}{K_T}\frac{d^2\theta_0}{dt^2}$$
            </li>
            <li>将式（3）$e_m = K_e \dfrac{d\theta_0}{dt}$、式（5）及其导数全部代入式（1）：
              $$e_i(t) = R_a\left(\frac{J}{K_T}\ddot\theta_0 + \frac{f}{K_T}\dot\theta_0\right) + L_a\left(\frac{J}{K_T}\theta_0^{(3)} + \frac{f}{K_T}\ddot\theta_0\right) + K_e\dot\theta_0$$
            </li>
            <li>两边同乘 $K_T$ 并按 $\theta_0$ 的导数从高到低合并同类项，即得电机本身的输入输出微分方程（6）：
              $$L_a J \frac{d^3\theta_0(t)}{dt^3} + (L_a f + R_a J)\frac{d^2\theta_0(t)}{dt^2} + (R_a f + K_T K_e)\frac{d\theta_0(t)}{dt} = K_T e_i(t) \quad (6)$$
            </li>
          </ol>
          <p><strong>观察一下物理意义：</strong>一次导数前的系数是 $R_a f + K_T K_e$，说明反电动势在等效效果上给机械系统增加了额外的“电磁阻尼” $K_T K_e / R_a$，能帮助电机更快稳住转速。另外式（6）左边不含 $\theta_0$ 零阶项，意味着电机从电压到转角天生含有一个积分环节。</p>`
        },
        {
          id: "ch2a-s013",
          pageLabel: "p.7（上）",
          pdfPage: 7,
          src: "assets/slides_hd/ch2a_p007_1.jpg",
          title: "由电机转角换算到节气门活瓣输出转角",
          level: "normal",
          explainHtml: R`<p>上一页求到的是电机轴转角 $\theta_0(t)$，而系统真正关心的输出量是节气门活瓣转角 $\theta_c(t)$。由于电机轴与减速器输入轴同轴固连（$\theta_0 = \theta_1$），且经两级减速后有 $\theta_c(t) = \theta_3(t) = k_m \theta_0(t)$，因此反过来：</p>
          $$\theta_0(t) = \frac{1}{k_m}\theta_c(t)$$
          <p>直接把上式代入式（6）（因为 $k_m$ 是常数，求各阶导数直接把 $\frac{1}{k_m}$ 提出来即可），就得到电枢电压 $e_i(t)$ 到节气门活瓣开度 $\theta_c(t)$ 的开环前向微分方程（*）：</p>
          $$\frac{L_a J}{k_m}\frac{d^3\theta_c}{dt^3} + \frac{L_a f + R_a J}{k_m}\frac{d^2\theta_c}{dt^2} + \frac{R_a f + K_T K_e}{k_m}\frac{d\theta_c}{dt} = K_T e_i(t)$$`,
          noteHtml: R`<p><strong>防错提醒：</strong>这一步看似只是乘除常数 $k_m$，但考试时很多同学算完 $\theta_0$ 就收笔忘了乘 $k_m$ 换到输出轴，或者把乘除方向写反（记住减速器输出角位移小，所以 $\theta_0 = \theta_c / k_m$）。</p>`
        },
        {
          id: "ch2a-s014",
          pageLabel: "p.7（下）",
          pdfPage: 7,
          src: "assets/slides_hd/ch2a_p007_2.jpg",
          title: "闭合反馈回路：代入反馈、比较与放大环节方程",
          level: "key",
          explainHtml: R`<p>前向通道的“电机 + 减速器 + 活瓣”微分方程已经建好，现在把前面写好的反馈、比较、放大三条代数方程合并起来接上闭环。注意此时电机电枢电压记号由 $e_i(t)$ 统一改写为放大器输出 $e_a(t)$：</p>
          $$e_a(t) = k_1 e(t) = k_1\big[e_r(t) - e_c(t)\big] = k_1\big[e_r(t) - k_c \theta_c(t)\big]$$
          <p>把上式代入电枢电压方程右边，右边变成 $K_T k_1 e_r(t) - K_T k_1 k_c \theta_c(t)$。随后做两步整理：① 把含输出量 $\theta_c(t)$ 的项 $-K_T k_1 k_c \theta_c(t)$ 移到等号左边变为正号（输出项全部归左，输入项 $e_r(t)$ 单独留右）；② 两边同除以 $K_T k_1$，即得出下一页的最终闭环微分方程。</p>`,
          teacher: [
            {
              time: "第04讲 14:24–14:54",
              text: R`老师传授实战提速大招：“建模与消去中间变量每年必考。<strong>学完拉氏变换之后，不要在时域微分方程里硬求导、硬消中间变量</strong>，应该先把各元件方程按零初值取拉氏变换变成纯代数方程组，轻松消元，如果题目要微分方程最后再把 $s^k$ 翻译回 $k$ 阶导数。”`,
              audio: "../核对资料/1951791_864-894.mp3"
            }
          ]
        },
        {
          id: "ch2a-s015",
          pageLabel: "p.8（上）",
          pdfPage: 8,
          src: "assets/slides_hd/ch2a_p008_1.jpg",
          title: "电子节气门闭环控制系统的最终三阶微分方程模型",
          level: "key",
          explainHtml: R`<p>经过上一页的移项与整理，电子节气门角位移闭环控制系统的完整数学模型正式出炉：</p>
          $$\frac{L_a J}{k_m K_T k_1}\frac{d^3\theta_c(t)}{dt^3} + \frac{L_a f + R_a J}{k_m K_T k_1}\frac{d^2\theta_c(t)}{dt^2} + \frac{R_a f + K_T K_e}{k_m K_T k_1}\frac{d\theta_c(t)}{dt} + k_c\theta_c(t) = e_r(t)$$
          <p><strong>花半分钟读懂这个方程背后的物理规律，你会对整门课豁然开朗：</strong></p>
          <ul>
            <li><strong>为什么它是三阶系统？</strong>系统里有 2 个独立储能元件（电枢电感 $L_a$ 存磁能、转轴总惯量 $J$ 存动能），本来对应角速度 $\omega = \dot\theta_c$ 是二阶方程；而我们取的是<strong>角位移 $\theta_c$</strong> 作为输出，速度积分得位移又多出一阶，所以一共是三阶（若忽略电感 $L_a = 0$，立刻退化为二阶系统）。</li>
            <li><strong>为什么左边突然多出了零阶项 $+k_c\theta_c(t)$？</strong>开环电机方程原本没有 $\theta_c$ 项，正是因为闭环位置负反馈把 $\theta_c$ 引回输入端做减法，才补齐了常数项。你看稳态时所有导数全为零，方程直接剩下 $k_c\theta_c(\infty) = e_r \implies \theta_c(\infty) = e_r / k_c$，说明闭环确实能让活瓣最终准确停在目标开度。</li>
            <li><strong>模型性质</strong>：各项均为 $\theta_c, e_r$ 的一次项，所有系数皆为结构常数，因此这是一个<strong>三阶线性定常系统</strong>。</li>
          </ul>`,
          quizIds: ["q-ch2-01"]
        },
        {
          id: "ch2a-s016",
          pageLabel: "p.8（下）",
          pdfPage: 8,
          src: "assets/slides_hd/ch2a_p008_2.jpg",
          title: "建立物理系统微分方程的一般步骤与机械隔离体建模法",
          level: "key",
          explainHtml: R`<p>本页将电子节气门建模提炼为通用于机械、电路、机电、液压一切物理系统的 4 步标准流程：① 划分环节 → ② 确定各环节输入/输出信号 → ③ 按物理定律（牛顿定律、KVL/KCL、流量连续等）列写各环节原始方程并做合理化简 → ④ 联立消去中间变量，留下仅含系统输入、输出和结构参数的微分方程。</p>
          <p><strong>补齐期末必考的另一大建模题型——多质量弹簧阻尼（含无质量连接点）系统：</strong></p>
          <ul>
            <li><strong>隔离体受力口诀</strong>：对每个质量块（或无质量连接点）单独画受力图。<strong>弹簧力只看两端位移差 $k(x_{\text{前}} - x_{\text{后}})$，粘性阻尼力只看两端速度差 $f(\dot x_{\text{前}} - \dot x_{\text{后}})$</strong>。</li>
            <li><strong>无质量连接点铁律</strong>：如果题图里出现一个没有质量的节点（比如两根弹簧或弹簧与阻尼的串联接头），它虽然没有惯性力 $m\ddot x = 0$，但<strong>必须给它设一个独立的位移变量</strong>，列“左边拉它的力 $=$ 右边拽它的力”的静力平衡方程，绝不能忽略该节点。</li>
            <li><strong>消元防错习惯</strong>：列完各隔离体方程后直接转 $s$ 域（$\dot x \to sX,\; \ddot x \to s^2 X$）用代数消元，算完立刻令 $s = 0$（静力平衡，阻尼力归零）做 5 秒物理极限自检。</li>
          </ul>`,
          noteHtml: R`<p><strong>配套演练提醒：</strong>下方挂载的 <code>q-ch2-02</code>（第 08 讲课堂原题 / 作业 2-22 图 2-31）正是含无质量连接点的经典三阶机械系统建模题，建议立刻结合本页口诀亲手推导一遍。</p>`,
          quizIds: ["q-ch2-02"]
        },
        {
          id: "ch2a-s017",
          pageLabel: "p.9（上）",
          pdfPage: 9,
          src: "assets/slides_hd/ch2a_p009_1.jpg",
          title: "相似系统的概念：机械平动、机械转动与 RLC 电路同构",
          level: "key",
          explainHtml: R`<p>这一页揭示了自动控制理论能横跨汽车、机械、电子、化工等学科的深层原因——<strong>相似系统（数学同构）</strong>。对比图上的三个物理系统：</p>
          <ul>
            <li><strong>机械平动系统（弹簧-质量-阻尼）</strong>：$m\dfrac{d^2 x}{dt^2} + f\dfrac{dx}{dt} + kx = F$（注：图上阻尼标了字母 $c$，方程中按本课惯例写为 $f$）；</li>
            <li><strong>机械转动系统（扭簧-转盘-阻尼）</strong>：$J\dfrac{d^2\theta}{dt^2} + f\dfrac{d\theta}{dt} + k\theta = T$；</li>
            <li><strong>串联 RLC 电路系统</strong>（以电容电荷量 $q$ 为输出，电流 $i = \dot q$，电容电压 $u_C = q/C$）：由 KVL 得 $L\dfrac{d^2 q}{dt^2} + R\dfrac{dq}{dt} + \dfrac{1}{C}q = U_i$。</li>
          </ul>
          <p>它们虽然物理本质风马牛不相及，但剥去外壳后，服从的是<strong>完全相同的二阶常系数微分方程</strong> $b_2\ddot y + b_1\dot y + b_0 y = a_0 x$。对应关系一览：质量 $m \leftrightarrow$ 惯量 $J \leftrightarrow$ 电感 $L$（惯性/磁能储能）；阻尼 $f \leftrightarrow$ 电阻 $R$（能量耗散）；刚度 $k \leftrightarrow$ 电容倒数 $1/C$（弹性势能/电场能储能）；外力 $F \leftrightarrow$ 转矩 $T \leftrightarrow$ 电压 $U_i$。</p>
          <p><strong>顺带掌握“阶次规律”</strong>：上述三个系统各含 2 个独立储能元件（动能 $m/J$ + 势能 $k$，或电感 $L$ + 电容 $C$），因此都是二阶系统。一般而言，<strong>系统的微分方程阶次等于系统中独立储能元件的个数</strong>（若像电机位置控制那样再对外接运动学积分，则相应加一阶）。</p>`,
          noteHtml: R`<p><strong>电路建模实战预告：</strong>在时域里对多回路 RLC 电路列微积分方程消元比较繁琐；学完下一单元拉氏变换并在 2.4 节引入复阻抗（电阻 $R$、电感 $Ls$、电容 $1/(Cs)$）和运放“虚短、虚断”后，所有电路都能像初中串并联分压一样快速求解。下方先挂载 <code>q-ch2-03</code> 作为电路与运放建模标杆题，可先了解题型，学完 2.4 节再回来动手做透。</p>`,
          teacher: [
            {
              time: "第04讲 15:30–25:20",
              text: R`戴老师借相似系统强调：控制理论只关心数学模型结构，不管里面是力学还是电学；<strong>系统阶次通常对应独立储能元件的个数</strong>（动能、势能、电场能、磁场能）。`
            },
            {
              time: "第08讲 83:40–85:54",
              text: R`老师在第二章后段专门布置了“无源电路 + 两质量块机械系统”两道补充综合大题，要求从列写方程、画函数框图到求传递函数全程熟练掌握。`,
              audio: "../核对资料/1951794_5020-5154.mp3"
            }
          ],
          quizIds: ["q-ch2-03"]
        },
        {
          id: "ch2a-s018",
          pageLabel: "p.9（下）",
          pdfPage: 9,
          src: "assets/slides_hd/ch2a_p009_2.jpg",
          title: "n 阶线性定常系统微分方程的一般标准形式",
          level: "normal",
          explainHtml: R`<p>任何由线性定常元件组成的单输入单输出系统，其输入 $x(t)$ 与输出 $y(t)$ 之间的动力学关系最终都可以整理成这一标准形式：</p>
          $$B_n\frac{d^n y(t)}{dt^n} + B_{n-1}\frac{d^{n-1} y(t)}{dt^{n-1}} + \dots + B_1\frac{dy(t)}{dt} + B_0 y(t) = A_m\frac{d^m x(t)}{dt^m} + A_{m-1}\frac{d^{m-1} x(t)}{dt^{m-1}} + \dots + A_1\frac{dx(t)}{dt} + A_0 x(t)$$
          <p>养成规范书写习惯：<strong>等号左边全部放输出 $y$ 及其各阶导数，等号右边全部放输入 $x$ 及其各阶导数，均按降幂排列</strong>。系统阶次由输出最高导数阶数 $n$ 决定；对于一切物理可实现的实际系统，必然满足 $n \ge m$（否则输入阶跃变化时输出会出现无穷大冲激）。</p>`
        },
        {
          id: "ch2a-s019",
          pageLabel: "p.10（上）",
          pdfPage: 10,
          src: "assets/slides_hd/ch2a_p010_1.jpg",
          title: "控制系统的线性化：齿轮间隙（滞环）示例",
          level: "normal",
          explainHtml: R`<p>前面第一章说过，真实物理世界里严格线性的元件是不存在的。比如本例电子节气门里的齿轮减速器，齿与齿之间必须留有微小间隙防止卡死，因此正转与反转切换时，电机轴 $\theta_1$ 要先空转一小段间隙，活瓣 $\theta_c$ 才会跟着动——画在坐标图上是一个平行四边形的<strong>间隙（滞环）非线性</strong>。</p>
          <p><strong>工程处理思想：抓主要矛盾。</strong>当齿轮加工精度高、间隙很小时，滞环非常窄，直接用中间那条斜率等于 $k_m$ 的虚直线代替，误差极小，从而可以顺利套用线性控制理论；但如果齿轮磨损严重、间隙很大，这种线性近似就会带来严重误差（可能引发系统持续小幅抖动，即极限环振荡），此时就必须按非线性系统处理。</p>`
        },
        {
          id: "ch2a-s020",
          pageLabel: "p.10（下）",
          pdfPage: 10,
          src: "assets/slides_hd/ch2a_p010_2.jpg",
          title: "一般的线性化方法：工作点邻域的泰勒展开（小偏差线性化）",
          level: "key",
          explainHtml: R`<p>对于特性曲线弯曲但光滑的非线性元件 $y = f(x)$（例如阀门流量与压差的平方根关系、单摆的 $\sin\theta$、空气阻力的 $v^2$），工程上通用的做法叫<strong>工作点小偏差线性化（切线法）</strong>：</p>
          <ol>
            <li><strong>明确平衡工作点 $(x_0, y_0)$</strong>：先确定元件平时稳定运行的静态工作点，满足 $y_0 = f(x_0)$。（课件图示的是工作点恰在原点 $x_0=0, y_0=0$ 的特例）。</li>
            <li><strong>在工作点附近做泰勒展开</strong>：设输入在工作点附近做小幅度波动 $x = x_0 + \Delta x$（限定在 $[x_{\min}, x_{\max}]$ 小邻域内），将 $y = f(x)$ 展开：
              $$y = f(x_0) + \left.\frac{df}{dx}\right|_{x_0}\Delta x + \frac{1}{2!}\left.\frac{d^2 f}{dx^2}\right|_{x_0}(\Delta x)^2 + \dots$$
            </li>
            <li><strong>舍去高阶小量，写成增量线性方程</strong>：因为 $\Delta x$ 很小，$(\Delta x)^2$ 及更高次项微乎其微，全部略去；再减去静态平衡等式 $y_0 = f(x_0)$，记 $\Delta y = y - y_0$，即得线性化模型：
              $$\Delta y \approx K\Delta x, \qquad K = \left.\frac{df}{dx}\right|_{x_0}$$
            </li>
            <li><strong>推广到二元非线性函数 $y = f(x_1, x_2)$</strong>（比如阀门流量同时受开度 $x_1$ 与压差 $x_2$ 影响）：在平衡点 $(x_{10}, x_{20})$ 处求两个偏导数，增量方程为：
              $$\Delta y \approx \left.\frac{\partial f}{\partial x_1}\right|_0 \Delta x_1 + \left.\frac{\partial f}{\partial x_2}\right|_0 \Delta x_2$$
            </li>
          </ol>`,
          noteHtml: R`<p><strong>线性化成立的三大前提（常考概念题）：</strong>① 非线性函数在工作点处必须<strong>单值、连续、光滑可导</strong>（像继电器开关、死区、间隙拐点这类不可导的“本质非线性”不能直接泰勒展开）；② 变量只允许在工作点附近做<strong>小范围偏差</strong>变化；③ 线性化后的方程描述的是<strong>增量 $\Delta y$ 与 $\Delta x$</strong> 之间的关系，工作点不同，切线斜率 $K$ 也会随之改变。</p>`
        }
      ]
    },
    {
      id: "u-ch2a-2",
      chapter: "ch2",
      shortTitle: "2.3–2.4 拉氏变换与反变换（p.11–25）",
      title: "第二章（2）· 拉普拉斯变换、基本定理与反变换",
      deck: "ch2a",
      pptLabel: "2-1控制系统的数学模型(1).pdf（p.11–25，29页）",
      replayLabel: "第 05–06 讲（09-21、09-28）",
      slides: [
        {
          id: "ch2a-s021",
          pageLabel: "p.11（上）",
          pdfPage: 11,
          src: "assets/slides_hd/ch2a_p011_1.jpg",
          title: "拉普拉斯变换的定义与复变量 s 的作用",
          level: "key",
          explainHtml: R`<p>前面建立物理模型得到的都是高阶微分方程。如果直接在时域里硬解微分方程、消去中间变量，计算量非常大。<strong>拉普拉斯变换（拉氏变换）</strong>就是整门经典控制理论的核心数学翻译器——它把时域里麻烦的<strong>求导、积分、卷积</strong>，全部翻译成复频域（$s$ 域）里初中水平的<strong>乘除与加减</strong>。</p>
          <p>对于在 $t < 0$ 时恒为零、在 $t \ge 0$ 时有定义的因果时间函数 $f(t)$，其单边拉氏变换定义为：</p>
          $$F(s) = \mathcal{L}[f(t)] = \int_0^\infty f(t)e^{-st}\,dt, \qquad s = \sigma + j\omega$$
          <p><strong>怎么直观理解积分里的因子 $e^{-st}$？</strong>展开写成 $e^{-\sigma t}\cdot e^{-j\omega t}$：其中 $e^{-j\omega t}$ 负责提取信号的频率成分（跟傅里叶变换一样），而实指数衰减因子 $e^{-\sigma t}$ 负责“强行压住”不收敛的信号（比如阶跃 $1(t)$、斜坡 $t$ 甚至增长指数 $e^{at}$，只要挑一个足够大的正实部 $\sigma$，乘上 $e^{-\sigma t}$ 就能让积分收敛）。因此工程中几乎所有常见信号都存在拉氏变换。称 $f(t)$ 为<strong>原函数</strong>，$F(s)$ 为<strong>象函数</strong>。</p>`
        },
        {
          id: "ch2a-s022",
          pageLabel: "p.11（下）",
          pdfPage: 11,
          src: "assets/slides_hd/ch2a_p011_2.jpg",
          title: "例1与例2：指数函数与单位阶跃函数的拉氏变换",
          level: "key",
          explainHtml: R`<p>本页用定义积分算出控制工程里出场率最高的两个基础信号：</p>
          <ul>
            <li><strong>例 1：指数函数 $f(t) = Ae^{at}\ (t \ge 0)$</strong>（老师称其为“最重要的基础信号”，因为线性定常微分方程的自由响应本质上全是各种指数项之和）：
              $$\mathcal{L}[Ae^{at}] = \int_0^\infty Ae^{at}e^{-st}\,dt = \int_0^\infty Ae^{-(s-a)t}\,dt = \left.-\frac{A}{s-a}e^{-(s-a)t}\right|_0^\infty = \frac{A}{s-a}$$
              <p>这里要求 $\mathrm{Re}(s) > a$，从而保证上限 $t \to \infty$ 时 $e^{-(s-a)t} \to 0$，只留下下限 $t = 0$ 处的值 $1$。记住符号规律：时域是衰减指数 $e^{-at}$ 时，分母是 $s + a$；增长指数 $e^{+at}$ 时，分母是 $s - a$。</p>
            </li>
            <li><strong>例 2：单位阶跃函数 $1(t)$（也记作 $u(t)$）</strong>：相当于把例 1 取特例 $A = 1,\; a = 0$，立即得到：
              $$\mathcal{L}[1(t)] = \int_0^\infty 1\cdot e^{-st}\,dt = \left.-\frac{e^{-st}}{s}\right|_0^\infty = \frac{1}{s}$$
              <p>阶跃信号代表开关合闸、突然踩下固定角度油门等“突变恒定输入”，是全书测试系统性能最常用的输入信号。</p>
            </li>
          </ul>`,
          noteHtml: R`<p><strong>补齐必记的第五类基础信号——单位抛物线（等加速度）函数：</strong>$\mathcal{L}\!\left[\dfrac{1}{2}t^2\right] = \dfrac{1}{s^3}$。注意它自带系数 $\dfrac{1}{2}$。以后在第三章遇到输入 $r(t) = 3t^2$ 时，必须先改写成 $6\cdot\left(\dfrac{1}{2}t^2\right)$，其拉氏变换是 $\dfrac{6}{s^3}$ 而不是 $\dfrac{3}{s^3}$。</p>`,
          teacher: [
            {
              time: "第05讲 19:07–20:06",
              text: R`<strong>期末试卷会附带常见拉氏正、反变换表</strong>，不需要死背生僻函数；但<strong>指数、单位阶跃、单位冲激、单位斜坡</strong>（加上单位抛物线 $\frac{1}{2}t^2 \leftrightarrow \frac{1}{s^3}$）这几类最常用信号必须脱口而出，不能现翻表。`,
              audio: "../核对资料/1983541_1147-1206.mp3"
            }
          ]
        },
        {
          id: "ch2a-s023",
          pageLabel: "p.12（上）",
          pdfPage: 12,
          src: "assets/slides_hd/ch2a_p012_1.jpg",
          title: "例3：单位脉冲（冲激）函数 δ(t) 的定义、筛选性与拉氏变换",
          level: "key",
          explainHtml: R`<p><strong>单位脉冲函数（狄拉克 $\delta(t)$ 函数）</strong>是工程里用来模拟“极短时间内施加巨大冲击”（例如锤子猛敲一下机械结构、电路受到瞬间电脉冲）的理想化数学模型：</p>
          <ul>
            <li><strong>构造直觉</strong>：想象一个宽为 $\Delta t$、高为 $1/\Delta t$ 的矩形脉冲，无论怎么变窄变高，它的<strong>面积（称为强度）始终恒等于 $1$</strong>。令 $\Delta t \to 0$ 取极限，就在 $t = 0$ 处得到一个宽度趋零、高度无穷大、但总面积为 $1$ 的尖峰 $\delta(t)$。</li>
            <li><strong>极其好用的“筛选性”</strong>：因为 $\delta(t)$ 只有在 $t = 0$ 处非零，把任何在原点连续的函数 $f(t)$ 乘上 $\delta(t)$ 再积分，相当于把 $f(t)$ 在 $t = 0$ 这一点的取值 $f(0)$ 拎出来，剩余面积积分为 $1$：
              $$\int_{-\infty}^{\infty} \delta(t)f(t)\,dt = f(0)$$
            </li>
            <li><strong>求拉氏变换</strong>：把 $f(t) = e^{-st}$ 代入筛选性（注意积分下限应理解为 $0^-$ 以把原点处的整个冲激包进去），立刻得出：
              $$\mathcal{L}[\delta(t)] = \int_{0^-}^{\infty} \delta(t)e^{-st}\,dt = \left.e^{-st}\right|_{t=0} = 1$$
            </li>
          </ul>
          <p><strong>为什么记住 $\mathcal{L}[\delta(t)] = 1$ 很重要？</strong>后面学传递函数 $G(s) = Y(s)/R(s)$ 时，如果给系统输入一个单位脉冲 $r(t) = \delta(t)$，则 $R(s) = 1$，于是输出 $Y(s) = G(s)\cdot 1 = G(s)$——这说明<strong>传递函数就是系统单位脉冲响应的拉氏变换</strong>。</p>`
        },
        {
          id: "ch2a-s024",
          pageLabel: "p.12（下）",
          pdfPage: 12,
          src: "assets/slides_hd/ch2a_p012_2.jpg",
          title: "例4：单位斜坡函数的拉氏变换与幂函数规律",
          level: "normal",
          explainHtml: R`<p><strong>单位斜坡函数</strong> $f(t) = t\ (t \ge 0)$ 代表匀速增长的指令（例如雷达匀速扫过目标，又称单位速度信号）。用分部积分法 $\int u\,dv = uv - \int v\,du$ 推导，令 $u = t,\; dv = e^{-st}\,dt \implies du = dt,\; v = -\dfrac{e^{-st}}{s}$：</p>
          $$\mathcal{L}[t] = \int_0^\infty t e^{-st}\,dt = \left.-t\frac{e^{-st}}{s}\right|_0^\infty + \int_0^\infty \frac{e^{-st}}{s}\,dt = 0 + \left(-\left.\frac{e^{-st}}{s^2}\right|_0^\infty\right) = \frac{1}{s^2}$$
          <p>（说明：在 $t \to \infty$ 时，只要 $\mathrm{Re}(s) > 0$，指数衰减 $e^{-st}$ 远快于多项式 $t$ 的增长，因此第一项上下限均为 $0$。）</p>
          <p><strong>串联记忆 4 个连续积分的信号家族</strong>：冲激 $\delta(t) \leftrightarrow 1$；阶跃 $1(t) \leftrightarrow \dfrac{1}{s}$；斜坡 $t \leftrightarrow \dfrac{1}{s^2}$；抛物线 $\dfrac{1}{2}t^2 \leftrightarrow \dfrac{1}{s^3}$；一般幂函数 $t^n \leftrightarrow \dfrac{n!}{s^{n+1}}$。每在时域积分一次，在 $s$ 域就正好除以一个 $s$。</p>`
        },
        {
          id: "ch2a-s025",
          pageLabel: "p.13（上）",
          pdfPage: 13,
          src: "assets/slides_hd/ch2a_p013_1.jpg",
          title: "拉氏变换运算法则（1–2）：线性定理与延迟定理",
          level: "key",
          explainHtml: R`<p>记住几类基础信号之后，绝大多数复杂信号和微分方程都要靠运算法则来算。本页先讲前两条：</p>
          <ol>
            <li><strong>线性定理</strong>：$\mathcal{L}[k_1 f_1(t) + k_2 f_2(t)] = k_1 F_1(s) + k_2 F_2(s)$。常数可直接提出来，加减法可拆开分别变换。这是把线性微分方程逐项转到 $s$ 域、以及后面做部分分式反变换的基础。</li>
            <li><strong>延迟定理（时移定理）</strong>：如果把因果信号 $f(t)$ 整体向右延迟 $T$ 秒（即在 $t < T$ 时输出全为 $0$，从 $t = T$ 起才按原波形播放，严格写作 $f(t - T)u(t - T)$），那么它的拉氏变换只需在原象函数上乘一个纯延迟因子 $e^{-Ts}$：
              $$\mathcal{L}[f(t - T)u(t - T)] = e^{-Ts}F(s)$$
            </li>
          </ol>
          <p>为了证明它，课件先写出定义积分并令换元 $\tau = t - T$（证明的后续两行接在下一页）。</p>`,
          noteHtml: R`<p><strong>期末超高频易错坑（作业 2-5 延迟正弦题）：</strong>套用延迟定理的铁律是——<strong>函数括号里和阶跃截断项里，必须统统出现的是 $(t - T)$</strong>。如果题目给的是 $u(t - t_0)\sin(\omega t)$，注意正弦里面的 $t$ 并没有减去 $t_0$，<strong>千万不能直接写成 $e^{-t_0 s}\dfrac{\omega}{s^2 + \omega^2}$</strong>。正确做法是强行凑出 $(t - t_0)$ 再用和角公式展开：</p>
          $$\sin(\omega t) = \sin\big[\omega(t - t_0) + \omega t_0\big] = \cos(\omega t_0)\sin\big[\omega(t - t_0)\big] + \sin(\omega t_0)\cos\big[\omega(t - t_0)\big]$$
          <p>这样两项里的自变量就都是 $(t - t_0)$ 了，再套延迟定理立刻得正确结果 $e^{-t_0 s}\dfrac{\omega\cos(\omega t_0) + s\sin(\omega t_0)}{s^2 + \omega^2}$。</p>`
        },
        {
          id: "ch2a-s026",
          pageLabel: "p.13（下）",
          pdfPage: 13,
          src: "assets/slides_hd/ch2a_p013_2.jpg",
          title: "延迟定理证明收尾与运算法则（3）：复频域位移定理",
          level: "key",
          explainHtml: R`<p>先接续上一页完成延迟定理的证明：令 $\tau = t - T$，则 $t = \tau + T,\; dt = d\tau$，积分下限由 $t = 0$ 变为 $\tau = -T$：</p>
          $$\int_{-T}^{\infty} f(\tau)e^{-s(\tau+T)}\,d\tau = e^{-Ts}\left[\int_{-T}^{0} f(\tau)e^{-s\tau}\,d\tau + \int_{0}^{\infty} f(\tau)e^{-s\tau}\,d\tau\right] = e^{-Ts}F(s)$$
          <p><strong>关键一步为什么第一段积分直接没了？</strong>因为原函数 $f(\tau)$ 是因果函数，当 $\tau < 0$（即 $-T \le \tau < 0$）时恒有 $f(\tau) = 0$，所以第一段积分为零，剩下的正好是 $F(s)$。</p>
          <p><strong>3. 位移定理（复频移定理，极其常用）</strong>：时域乘上衰减指数包络 $e^{-at}$，在 $s$ 域只需把原象函数 $F(s)$ 中<strong>所有的 $s$（包括分子和分母）全部替换为 $s + a$</strong>：</p>
          $$\mathcal{L}[e^{-at}f(t)] = F(s + a)$$
          <p><strong>举两个后面反变换天天用的例子：</strong>已知 $\mathcal{L}[\sin\omega t] = \dfrac{\omega}{s^2+\omega^2}$、$\mathcal{L}[\cos\omega t] = \dfrac{s}{s^2+\omega^2}$，由位移定理立刻得衰减振荡信号变换：</p>
          $$\mathcal{L}[e^{-at}\sin\omega t] = \frac{\omega}{(s+a)^2 + \omega^2}, \qquad \mathcal{L}[e^{-at}\cos\omega t] = \frac{s+a}{(s+a)^2 + \omega^2}$$
          <p>以及幂次衰减项（重极点反变换的核心公式）：由 $\mathcal{L}[t^n] = \dfrac{n!}{s^{n+1}}$ 立刻得 $\mathcal{L}[t^n e^{-at}] = \dfrac{n!}{(s+a)^{n+1}}$。</p>`
        },
        {
          id: "ch2a-s027",
          pageLabel: "p.14（上）",
          pdfPage: 14,
          src: "assets/slides_hd/ch2a_p014_1.jpg",
          title: "运算法则（4–5）：相似定理与核心中的核心——微分定理",
          level: "key",
          explainHtml: R`<p><strong>4. 相似定理（尺度变换）</strong>：若 $a > 0$（注意课件写“任意常数”，实际上单边拉氏变换要求 $a > 0$，否则负号会翻转时间轴），时域时间压缩 $a$ 倍（播放快进 $a$ 倍），复频域就向外展宽 $a$ 倍且幅值缩小为 $1/a$：</p>
          $$\mathcal{L}[f(at)] = \frac{1}{a}F\!\left(\frac{s}{a}\right)$$
          <p><strong>5. 微分定理（整门课最重要的定理，解微分方程与求传函的基石）</strong>：时域求一次导，对应 $s$ 域乘一个 $s$ 再减去初始值：</p>
          $$\mathcal{L}[f'(t)] = sF(s) - f(0^+)$$
          $$\mathcal{L}[f''(t)] = s^2 F(s) - s f(0^+) - f'(0^+)$$
          $$\mathcal{L}[f^{(n)}(t)] = s^n F(s) - s^{n-1}f(0^+) - s^{n-2}f'(0^+) - \dots - s f^{(n-2)}(0^+) - f^{(n-1)}(0^+)$$
          <p><strong>记忆规律很简单</strong>：求 $n$ 阶导时，第一项是 $s^n F(s)$，后面全部带<strong>减号</strong>；$s$ 的幂次从 $n-1$ 每次降 1 直到 $0$，而初始导数阶数从 $0$ 阶 $f(0^+)$ 每次升 1 直到 $n-1$ 阶 $f^{(n-1)}(0^+)$，两者阶数之和始终为 $n-1$。</p>
          <p><strong>两个使用场景务必分清：</strong></p>
          <ul>
            <li><strong>求传递函数时</strong>：按定义处于<strong>零初始条件</strong>，所有初值全为 $0$，于是直接简化为 $\mathcal{L}[f^{(n)}(t)] = s^n F(s)$（几阶导数就换几个 $s$）。</li>
            <li><strong>解带非零初始条件的微分方程时（必考大题）</strong>：每一项初值都绝不能漏，尤其当方程右边也含有输入导数 $\dot x(t)$ 时，也要老老实实写成 $sX(s) - x(0^+)$。</li>
          </ul>`
        },
        {
          id: "ch2a-s028",
          pageLabel: "p.14（下）",
          pdfPage: 14,
          src: "assets/slides_hd/ch2a_p014_2.jpg",
          title: "运算法则（6）：积分定理及其分部积分证明（上）",
          level: "normal",
          explainHtml: R`<p>与微分定理正好对偶，<strong>积分定理</strong>说明：时域积分一次，对应 $s$ 域除以一个 $s$（若积分器在 $t = 0$ 前存有历史初值 $f^{(-1)}(0)$，则额外加上一项 $\dfrac{f^{(-1)}(0)}{s}$）：</p>
          $$\mathcal{L}\!\left[\int f(t)\,dt\right] = \frac{F(s)}{s} + \frac{1}{s}f^{(-1)}(0)$$
          <p>本页展示分部积分证明的准备工作：设 $u = \int f(t)\,dt$（则 $du = f(t)\,dt$），$dv = e^{-st}\,dt$（则 $v = -\dfrac{1}{s}e^{-st}$），代入 $\int u\,dv = uv - \int v\,du$，结果在下一页展开。</p>`,
          noteHtml: R`<p><strong>积分记号的小说明：</strong>如果写的是严格的定积分 $\int_0^t f(\tau)\,d\tau$，它在 $t = 0$ 处的值必然是 $0$，因此拉氏变换就是纯粹的 $\dfrac{F(s)}{s}$；课件公式同时保留了 $\frac{1}{s}f^{(-1)}(0)$，其中的 $f^{(-1)}(0)$ 表达的是不定积分（或从 $-\infty$ 到 $0^-$ 的历史累积量，例如电容在 $t=0$ 时刻的初始电荷量）。在零初始条件下，该项为零。</p>`
        },
        {
          id: "ch2a-s029",
          pageLabel: "p.15（上）",
          pdfPage: 15,
          src: "assets/slides_hd/ch2a_p015_1.jpg",
          title: "积分定理证明（下）与 n 重积分推广",
          level: "normal",
          explainHtml: R`<p>完成上一页的分部积分代入：边界项 $-\left.\dfrac{e^{-st}}{s}\int f(t)\,dt\right|_0^\infty$ 在上限 $t \to \infty$ 处趋于 $0$，减去下限 $t = 0$ 处的负值后变成 $+\dfrac{f^{(-1)}(0)}{s}$；剩余积分项正好是 $+\dfrac{1}{s}\int_0^\infty f(t)e^{-st}\,dt = \dfrac{F(s)}{s}$。</p>
          <p>连续套用 $n$ 次即得 $n$ 重积分公式。而在控制理论绝大多数零初值场合，各重积分初值皆为零，公式极其清爽：</p>
          $$\mathcal{L}\!\left[\underbrace{\int\!\!\int\cdots\int}_{n\text{重}} f(t)\,dt^n\right] = \frac{F(s)}{s^n}$$
          <p>到此为止，微分变乘 $s$、积分变除以 $s$，微积分方程就彻底变成了代数方程。</p>`
        },
        {
          id: "ch2a-s030",
          pageLabel: "p.15（下）",
          pdfPage: 15,
          src: "assets/slides_hd/ch2a_p015_2.jpg",
          title: "运算法则（7）：初值定理及其证明",
          level: "key",
          explainHtml: R`<p>有时候我们不想费劲求拉氏反变换，只想知道信号在刚启动那一瞬间 $t \to 0^+$ 的取值是多少。<strong>初值定理</strong>直接从象函数 $F(s)$ 一步算出初值：</p>
          $$f(0^+) = \lim_{t\to 0^+} f(t) = \lim_{s\to \infty} s F(s)$$
          <p><strong>看懂它的 3 行证明，永远不会把 $s\to\infty$ 和 $s\to 0$ 记反：</strong></p>
          <ol>
            <li>从微分定理出发：$\displaystyle\int_{0^+}^{\infty} f'(t)e^{-st}\,dt = sF(s) - f(0^+)$；</li>
            <li>两边同时令 $s \to \infty$：因为 $t > 0$，所以 $e^{-st} \to 0$，把整个左边积分直接压成了 $0$；</li>
            <li>于是 $\lim_{s\to\infty}\big[sF(s) - f(0^+)\big] = 0 \implies f(0^+) = \lim_{s\to\infty} sF(s)$。</li>
          </ol>
          <p><strong>直观记忆（时域与频域的倒数对偶）</strong>：时间极短（$t \to 0^+$，变化极快的瞬间）对应频率极高（$s \to \infty$）。</p>`,
          noteHtml: R`<p><strong>适用前提与考场妙用：</strong>初值定理要求 $F(s)$ 是<strong>真分式</strong>（分母阶次严格高于分子阶次，即 $f(t)$ 在原点不含 $\delta(t)$ 冲激；若为假分式须先多项式长除把冲激项分离出去）。在考场上做完拉氏反变换得到 $f(t)$ 后，花 5 秒分别算 $\lim_{s\to\infty}sF(s)$ 和 $f(0^+)$ 对一下数，就能立刻发现留数是否算错。</p>`
        },
        {
          id: "ch2a-s031",
          pageLabel: "p.16（上）",
          pdfPage: 16,
          src: "assets/slides_hd/ch2a_p016_1.jpg",
          title: "运算法则（8）：终值定理及其证明",
          level: "key",
          explainHtml: R`<p>在控制系统分析中，我们最常关心的往往是“经过足够长时间后，输出或稳态误差最终停在什么值”（第三章算稳态误差全靠它）。<strong>终值定理</strong>让我们直接从 $F(s)$ 求出 $t \to \infty$ 的稳态值：</p>
          $$\lim_{t\to\infty} f(t) = \lim_{s\to 0} s F(s)$$
          <p><strong>同样从微分定理出发 3 步证出（同时记牢为什么对应 $s \to 0$）：</strong></p>
          <ol>
            <li>由微分定理 $\displaystyle\int_{0^+}^{\infty} f'(t)e^{-st}\,dt = sF(s) - f(0^+)$，两边取 $s \to 0$ 的极限；</li>
            <li>当 $s \to 0$ 时，$e^{-st} \to 1$，左边变为 $\displaystyle\int_{0^+}^{\infty} f'(t)\,dt = \lim_{t\to\infty} f(t) - f(0^+)$（注意这一步能写成立的前提是 $\lim_{t\to\infty} f(t)$ 必须真实存在）；</li>
            <li>对比左右两边消去 $-f(0^+)$，便得 $\lim_{t\to\infty} f(t) = \lim_{s\to 0} sF(s)$。</li>
          </ol>
          <p><strong>直观记忆</strong>：时间趋于无穷（$t \to \infty$，趋于平稳直流）对应频率趋于零（$s \to 0$）。</p>`
        },
        {
          id: "ch2a-s032",
          pageLabel: "p.16（下）",
          pdfPage: 16,
          src: "assets/slides_hd/ch2a_p016_2.jpg",
          title: "终值定理的适用条件与失效反例（必考高危坑）",
          level: "key",
          explainHtml: R`<p>终值定理的公式极其简单，但却是<strong>全书最容易出陷阱的地方</strong>。记住一条死规矩：<strong>使用终值定理之前，必须先检查极点位置。</strong></p>
          <ul>
            <li><strong>什么是极点？</strong>使有理分式 $F(s)$ 分母为零（从而 $F(s) \to \infty$）的复变量 $s$ 的取值。</li>
            <li><strong>严格适用条件</strong>：终值 $\lim_{t\to\infty} f(t)$ 存在且有限的充要条件是——<strong>乘上 $s$ 并约分之后，$sF(s)$ 的所有极点都严格位于复平面左半平面（$\mathrm{Re}(s) < 0$）</strong>。换句话说，$F(s)$ 自身的所有非零极点必须严格在左半平面，原点 $s = 0$ 处最多只能有一个单极点（比如单位阶跃 $1/s$，乘上 $s$ 约分后无极点，终值为 $1$）。</li>
            <li><strong>课件反例（虚轴极点）</strong>：正弦 $\mathcal{L}[\sin\omega t] = \dfrac{\omega}{s^2+\omega^2}$ 和余弦 $\mathcal{L}[\cos\omega t] = \dfrac{s}{s^2+\omega^2}$，分母令零得一对纯虚极点 $s_{1,2} = \pm j\omega$，落在虚轴上而非左半平面。如果硬套终值定理会算出 $\lim_{s\to 0} s\cdot\dfrac{\omega}{s^2+\omega^2} = 0$，但周期函数永远在 $[-1, 1]$ 之间振荡，根本没有终值。</li>
            <li><strong>更隐蔽的课堂反例（右半平面极点）</strong>：若 $Y(s) = \dfrac{3}{s(s-2)}$，不查极点硬算 $\lim_{s\to 0} sY(s)$ 会得到看似很正常的数字 $-\dfrac{3}{2}$；但 $sY(s) = \dfrac{3}{s-2}$ 在右半平面有不稳定极点 $s = +2$，真实反变换是 $y(t) = -\dfrac{3}{2} + \dfrac{3}{2}e^{2t} \to +\infty$，发散爆炸，根本不存在有限终值。</li>
          </ul>`,
          noteHtml: R`<p><strong>考场保命习惯：</strong>以后无论是第二章做终值计算，还是第三章算稳态误差，只要想用 $\lim_{s\to 0} sF(s)$，第一行务必先写一句极点（或稳定性）判定；只要有极点落在右半平面、虚轴（原点单极点除外）或原点二重及以上极点，终值定理一律失效。</p>`,
          teacher: [
            {
              time: "第06讲 25:57–30:50",
              text: R`戴老师现场用 $Y(s) = \dfrac{3}{s(s-2)}$ 演示硬套终值定理得出 $-\frac{3}{2}$ 的荒谬错误，郑重提醒：<strong>用终值定理前必须先确认 $sF(s)$ 的所有极点都在开左半平面</strong>，否则直接零分。`
            }
          ],
          quizIds: ["q-ch2-04"]
        },
        {
          id: "ch2a-s033",
          pageLabel: "p.17（上）",
          pdfPage: 17,
          src: "assets/slides_hd/ch2a_p017_1.jpg",
          title: "运算法则（9–10）：象函数的微分与积分性质（含重要勘误）",
          level: "normal",
          explainHtml: R`<p>前几页是在时域里对 $t$ 做微积分，本页反过来是在复频域里对 $s$ 做微积分：</p>
          <ul>
            <li><strong>9. 象函数的微分性质（时域乘 $t$）</strong>：
              $$\mathcal{L}[t f(t)] = -\frac{dF(s)}{ds}$$
              <p>实用举例：求 $\mathcal{L}[t e^{-at}]$ 时，已知 $\mathcal{L}[e^{-at}] = \dfrac{1}{s+a}$，对 $s$ 求导加负号即得 $-\left(-\dfrac{1}{(s+a)^2}\right) = \dfrac{1}{(s+a)^2}$。一般地，$\mathcal{L}[t^n f(t)] = (-1)^n \dfrac{d^n F(s)}{ds^n}$。</p>
            </li>
            <li><strong>10. 象函数的积分性质（时域除以 $t$）</strong>：当极限 $\lim_{t\to 0^+}\dfrac{f(t)}{t}$ 存在时，有：
              $$\mathcal{L}\!\left[\frac{f(t)}{t}\right] = \int_s^\infty F(u)\,du$$
            </li>
          </ul>`,
          noteHtml: R`<p><strong>两处必看提醒（含课件勘误）：</strong>① <strong>课件印刷笔误</strong>：原图底部公式把积分下限印成了 $0$（写成 $\int_0^\infty F(s)\,ds$），<strong>正确的积分下限应为 $s$</strong>，即 $\int_s^\infty F(u)\,du$（如果下限是 $0$，积完就成了常数，不再是 $s$ 的函数）；② <strong>作业 2-2(6) 存在性陷阱</strong>：求 $\dfrac{\cos 2t}{t}$ 的拉氏变换时，由于 $t \to 0^+$ 时 $\cos 2t \to 1$，整个函数按 $1/t$ 发散不可积，因此它的普通单边拉氏变换<strong>不存在</strong>（必须满足 $\lim_{t\to 0^+} f(t)/t$ 有限，例如 $\dfrac{\sin 2t}{t}$ 才存在）。</p>`
        },
        {
          id: "ch2a-s034",
          pageLabel: "p.17（下）",
          pdfPage: 17,
          src: "assets/slides_hd/ch2a_p017_2.jpg",
          title: "卷积定理与卷积交换律",
          level: "normal",
          explainHtml: R`<p>（注：课件此处序号重复标为 10，实为第 11 条法则。）<strong>卷积定理</strong>揭示了时域“卷积积分”与复频域“普通乘法”的等价关系：若 $F(s) = \mathcal{L}[f(t)]$、$G(s) = \mathcal{L}[g(t)]$，则：</p>
          $$\mathcal{L}\!\left[\int_0^t f(t-\lambda)g(\lambda)\,d\lambda\right] = \mathcal{L}[f(t) * g(t)] = F(s)G(s)$$
          <p>课件下半部分通过简单换元 $\tau = t - \lambda$（$d\lambda = -d\tau$，上下限由 $0 \to t$ 翻转为 $t \to 0$ 再消去负号）证明了卷积满足交换律：$f(t) * g(t) = g(t) * f(t)$。</p>
          <p><strong>物理意义（为什么这条定理在自控里极其重要）：</strong>对于零初值线性定常系统，任意输入 $r(t)$ 引起的输出 $c(t)$ 在时域里是输入 $r(t)$ 与系统脉冲响应 $g(t)$ 的复杂卷积积分 $c(t) = g(t) * r(t)$；经过卷积定理翻译到 $s$ 域后，就变成了极其简单的直接相乘 $C(s) = G(s)R(s)$，这正是传递函数法的理论根基。</p>`
        },
        {
          id: "ch2a-s035",
          pageLabel: "p.18（上）",
          pdfPage: 18,
          src: "assets/slides_hd/ch2a_p018_1.jpg",
          title: "卷积定理证明（一）：利用因果性扩展积分上限",
          level: "brief",
          explainHtml: R`<p>本页为卷积定理证明的前半步（考试一般不要求默写证明）：把内层积分上限从 $t$ 扩展到 $\infty$，理由是因果函数当 $\lambda > t$ 时 $t - \lambda < 0$，故 $f(t - \lambda) \equiv 0$，多积的 $[\,t, \infty)$ 区间贡献为零。了解思路即可快速略过。</p>`
        },
        {
          id: "ch2a-s036",
          pageLabel: "p.18（下）",
          pdfPage: 18,
          src: "assets/slides_hd/ch2a_p018_2.jpg",
          title: "卷积定理证明（二）：交换积分次序与换元分离",
          level: "brief",
          explainHtml: R`<p>卷积定理证明的后半步：交换 $\lambda$ 和 $t$ 的二重积分顺序，再作换元 $\tau = t - \lambda$ 并再次利用 $f(\tau) = 0\ (\tau < 0)$ 把下限 $-\lambda$ 缩回 $0$，二重积分便彻底拆成关于 $\lambda$ 和 $\tau$ 的两个独立积分相乘，即 $G(s)F(s)$。了解即可略过。</p>`
        },
        {
          id: "ch2a-s037",
          pageLabel: "p.19（上）",
          pdfPage: 19,
          src: "assets/slides_hd/ch2a_p019_1.jpg",
          title: "拉氏反变换的复变积分定义（明确不考）",
          level: "brief",
          explainHtml: R`<p>从本页进入 §2-2 拉氏反变换（已知 $F(s)$ 求回时域原函数 $f(t)$）。本页给出的复平面路径反演积分 $\mathcal{L}^{-1}[F(s)] = \dfrac{1}{2\pi j}\int_{r-j\infty}^{r+j\infty} F(s)e^{st}\,ds$ 属于理论定义，工程与考试均不采用，快速了解后直接跳过，把全部精力放在下一页开始的部分分式展开法。</p>`,
          teacher: [
            {
              time: "第06讲 79:11–80:15",
              text: R`老师明确确认：<strong>考试绝不要求用复变反演积分定义直接计算拉氏反变换</strong>，重点掌握后续的<strong>部分分式展开法 + 查表</strong>（包含单实根、共轭复根、重根三种情形）。`,
              audio: "../核对资料/1951792_4751-4815.mp3"
            }
          ]
        },
        {
          id: "ch2a-s038",
          pageLabel: "p.19（下）",
          pdfPage: 19,
          src: "assets/slides_hd/ch2a_p019_2.jpg",
          title: "部分分式展开法的总体思路与有理分式因式分解",
          level: "key",
          explainHtml: R`<p>控制系统里遇到的象函数几乎全都是 $s$ 的有理分式：</p>
          $$F(s) = \frac{B(s)}{A(s)} = \frac{b_m s^m + b_{m-1}s^{m-1} + \dots + b_1 s + b_0}{a_n s^n + a_{n-1}s^{n-1} + \dots + a_1 s + a_0} = \frac{1}{a_n}\frac{B(s)}{(s - s_1)(s - s_2)\cdots(s - s_n)}$$
          <p><strong>部分分式法的本质就是“化整为零、拆完查表”：</strong>把分母 $A(s) = 0$ 的全部根（极点）$s_1, s_2, \dots, s_n$ 找出来，按照根的类型把复杂的大分式拆成若干个最简单的一阶或二阶标准分式之和，再对每一小块逐个查表译回时域相加（线性定理）。</p>`,
          noteHtml: R`<p><strong>下手拆之前的第一步检查（真假分式检查）：</strong>部分分式展开要求 $F(s)$ 必须是<strong>严格真分式</strong>（分母最高次数 $n >$ 分子最高次数 $m$）。如果遇到 $m = n$（甚至 $m > n$）的假分式，例如 $\dfrac{s^2+3s+5}{s^2+3s+2}$，必须先做<strong>多项式长除</strong>（或凑项拆出常数 $1 + \dfrac{3}{(s+1)(s+2)}$），把常数项单独译回 $\delta(t)$，再对剩下的真分式做部分分式展开。</p>`
        },
        {
          id: "ch2a-s039",
          pageLabel: "p.20（上）",
          pdfPage: 20,
          src: "assets/slides_hd/ch2a_p020_1.jpg",
          title: "情况 1：A(s)=0 仅有互异单根时的部分分式与留数法（方法一）",
          level: "key",
          explainHtml: R`<p>最简单也最常见的情况——分母 $A(s) = 0$ 的 $n$ 个根 $s_1, s_2, \dots, s_n$ 互不相同。此时 $F(s)$ 可唯一拆成 $n$ 个一阶分式之和：</p>
          $$F(s) = \frac{k_1}{s - s_1} + \frac{k_2}{s - s_2} + \dots + \frac{k_n}{s - s_n}$$
          <p><strong>方法一（手盖留数法，考场最常用、最快）</strong>：为了求任意一个系数 $k_i$，公式为：</p>
          $$k_i = \left.F(s)(s - s_i)\right|_{s = s_i}$$
          <p><strong>为什么一盖一代就准？</strong>看证明立刻明白：把整个展开式两边同时乘以 $(s - s_i)$，那么第 $i$ 项的分母正好消掉只剩光秃秃的 $k_i$，而其余所有项分子上都挂着一个因子 $(s - s_i)$；再令 $s = s_i$ 代入，其余项全变成 $0$，孤零零剩下的就是 $k_i$。</p>
          <p><strong>实操动作（3 秒算一个系数）</strong>：求分母因子 $(s - s_i)$ 上面的分子 $k_i$ 时，直接用手指盖住原式 $F(s)$ 分母里的 $(s - s_i)$，把 $s = s_i$ 代进露出来的全部分子分母里，算出来的数就是 $k_i$。</p>`
        },
        {
          id: "ch2a-s040",
          pageLabel: "p.20（下）",
          pdfPage: 20,
          src: "assets/slides_hd/ch2a_p020_2.jpg",
          title: "互异单根的留数求导法（方法二）",
          level: "normal",
          explainHtml: R`<p>除了手盖法，本页给出求互异单根系数的第二种等价公式（利用洛必达法则或导数定义，因为 $A(s_i) = 0$）：</p>
          $$k_i = \lim_{s\to s_i}\frac{B(s)}{\dfrac{A(s) - A(s_i)}{s - s_i}} = \left.\frac{B(s)}{A'(s)}\right|_{s = s_i}$$
          <p><strong>什么时候方法二比方法一好用？</strong>如果分母 $A(s)$ 已经写成因式乘积形式（如 $(s+2)(s+3)(s+4)$），用方法一手盖最快；如果分母 $A(s)$ 是展开的多项式（如 $s^3 + 6s^2 + 11s + 6$）而你恰好知道其中一个根 $s_i$、又懒得因式分解剩下部分，直接对分母多项式求导 $A'(s) = 3s^2 + 12s + 11$ 再代 $s = s_i$ 反而更省事。</p>`
        },
        {
          id: "ch2a-s041",
          pageLabel: "p.21（上）",
          pdfPage: 21,
          src: "assets/slides_hd/ch2a_p021_1.jpg",
          title: "单实根反变换收尾 & 情况 2：含共轭复根的展开形式",
          level: "key",
          explainHtml: R`<p>上半页为情况 1（互异单根）收尾：每一个一阶部分分式 $\dfrac{k_i}{s - s_i}$ 查表都对应一个指数函数 $k_i e^{s_i t}$，线性相加即得完整时域原函数：</p>
          $$f(t) = \mathcal{L}^{-1}[F(s)] = \sum_{i=1}^{n} k_i e^{s_i t}$$
          <p><strong>完整串一下“拉氏变换解带初值微分方程”的必考大题全流程（见下方 <code>q-ch2-05</code>）：</strong>① 方程两边套微分定理（千万别漏输入导数的初值项 $-x(0^+)$）；② 移项解出 $Y(s)$；③ 因式分解分母并用部分分式展开求留数；④ 逐项反变换得 $y(t)$；⑤ <strong>把 $t = 0^+$ 代回算出 $y(0^+)$ 和 $\dot y(0^+)$ 与题干初始条件核对</strong>，10 秒验算保满分。</p>
          <p>下半页转入<strong>情况 2：$A(s) = 0$ 有一对共轭复根 $s_1, s_2$</strong>。虽然也可以强行把 $s_1, s_2$ 当两个复数单根求复留数再按欧拉公式合并，但复数运算容易算错。更稳妥的工程写法是<strong>把一对共轭复根绑成一个实系数二次因式</strong>，分子设成一次式 $k_1 s + k_2$：</p>
          $$F(s) = \frac{k_1 s + k_2}{(s - s_1)(s - s_2)} + \frac{k_3}{s - s_3} + \dots + \frac{k_n}{s - s_n}$$`,
          noteHtml: R`<p><strong>板书题核对提示：</strong>第 06 讲课堂板书那道含初值微分方程题，按题面 $0^+$ 初始约定 $y(0^+)=2,\; \dot y(0^+)=1,\; x(0^+)=1$ 的精确解系数为 $\frac{11}{2}, -2, -\frac{3}{2}$；请在下方 <code>q-ch2-05</code> 中跟着完整推导并养成代回 $t = 0^+$ 验算初值的习惯。</p>`,
          quizIds: ["q-ch2-05"]
        },
        {
          id: "ch2a-s042",
          pageLabel: "p.21（下）",
          pdfPage: 21,
          src: "assets/slides_hd/ch2a_p021_2.jpg",
          title: "共轭复根系数 k1, k2 的求法与例题引入",
          level: "normal",
          explainHtml: R`<p>本页给出求共轭复根分子系数 $k_1, k_2$ 的标准公式（* 式）：把展开式两边同乘二次因式 $(s - s_1)(s - s_2)$，再任取一对复根中的一个（$s = s_1$ 或 $s = s_2$）代入，其余单实根项都因乘了 $(s - s_1)$ 而归零，剩下：</p>
          $$\left.F(s)(s - s_1)(s - s_2)\right|_{s = s_1} = \left.(k_1 s + k_2)\right|_{s = s_1}$$
          <p>因为 $s_1$ 是复数，等号左右算完后各是一个复数（$a + jb$ 与 $c(k_1, k_2) + jd(k_1, k_2)$）。根据<strong>两个复数相等当且仅当实部等于实部、虚部等于虚部</strong>，直接列出关于 $k_1, k_2$ 的二元一次实系数方程组就能解出 $k_1, k_2$。</p>
          <p>底部给出经典例题 $F(s) = \dfrac{s+1}{s(s^2 + s + 1)}$，接下来三页将完整演示解答过程。</p>`
        },
        {
          id: "ch2a-s043",
          pageLabel: "p.22（上）",
          pdfPage: 22,
          src: "assets/slides_hd/ch2a_p022_1.jpg",
          title: "共轭复根例题（一）：求根、算实根留数 k3 与代入复根",
          level: "normal",
          explainHtml: R`<p>对例题 $F(s) = \dfrac{s+1}{s(s^2 + s + 1)}$ 按部就班求解：</p>
          <ol>
            <li><strong>求分母全部根</strong>：实根 $s_3 = 0$；对 $s^2 + s + 1 = 0$ 用求根公式得共轭复根 $s_{1,2} = \dfrac{-1 \pm \sqrt{1 - 4}}{2} = -0.5 \pm j\dfrac{\sqrt{3}}{2} \approx -0.5 \pm j0.866$（记 $s_1 = -0.5 - j0.866,\; s_2 = -0.5 + j0.866$）。</li>
            <li><strong>写部分分式结构</strong>：$F(s) = \dfrac{k_1 s + k_2}{s^2 + s + 1} + \dfrac{k_3}{s}$。</li>
            <li><strong>先用手盖法秒算实根系数 $k_3$</strong>：盖住分母的 $s$ 代入 $s = 0$，得 $k_3 = \left.\dfrac{s+1}{s^2+s+1}\right|_{s=0} = 1$。</li>
            <li><strong>计算 * 式左边</strong>：盖住 $(s^2+s+1)$ 剩下 $\dfrac{s+1}{s}$，代入 $s_1 = -0.5 - j0.866$，分子变为 $(-0.5 - j0.866) + 1 = 0.5 - j0.866$，因此左边为 $\dfrac{0.5 - j0.866}{-0.5 - j0.866}$。</li>
          </ol>`
        },
        {
          id: "ch2a-s044",
          pageLabel: "p.22（下）",
          pdfPage: 22,
          src: "assets/slides_hd/ch2a_p022_2.jpg",
          title: "共轭复根例题（二）：复数整理解方程与更快的实数通分法（含勘误）",
          level: "key",
          explainHtml: R`<p><strong>补全本页省略的复数相乘步骤：</strong>由上一页和本页前两行有：</p>
          $$\frac{0.5 - j0.866}{-0.5 - j0.866} = k_1(-0.5 - j0.866) + k_2$$
          <p>把左边分母 $(-0.5 - j0.866)$ 乘到等号右边：先算 $(-0.5 - j0.866)^2 = (-0.5)^2 - 0.866^2 + j2(-0.5)(-0.866) = 0.25 - 0.75 + j0.866 = -0.5 + j0.866$，于是右边展开为：</p>
          $$k_1(-0.5 + j0.866) + k_2(-0.5 - j0.866) = (-0.5 k_1 - 0.5 k_2) + j(0.866 k_1 - 0.866 k_2)$$
          <p>令左右两边实部、虚部分别相等（注意左边是 $0.5 \mathbf{-} j0.866$）：</p>
          $$-0.5 k_1 - 0.5 k_2 = 0.5 \implies k_1 + k_2 = -1$$
          $$0.866 k_1 - 0.866 k_2 = -0.866 \implies k_1 - k_2 = -1$$
          <p>两式相加立刻解出 $k_1 = -1,\; k_2 = 0$。</p>
          <p><strong>教你一个考场快 5 倍且绝对不碰复数的技巧（通分对比系数法）：</strong>既然前面已经一秒手盖算出了 $k_3 = 1$，直接写通分恒等式：</p>
          $$\frac{s+1}{s(s^2+s+1)} = \frac{1}{s} + \frac{k_1 s + k_2}{s^2+s+1} = \frac{(s^2+s+1) + s(k_1 s + k_2)}{s(s^2+s+1)}$$
          <p>直接对比分子各项系数：$s^2$ 项 $1 + k_1 = 0 \implies k_1 = -1$；$s^1$ 项 $1 + k_2 = 1 \implies k_2 = 0$。全程纯实数心算，5 秒搞定，完全不需要算复数乘法。</p>`,
          noteHtml: R`<p><strong>课件勘误提醒：</strong>原图倒数第二行虚部方程右侧误漏了一个负号，印成了 $0.866k_1 - 0.866k_2 = 0.866$（若按误印方程会解错成 $k_1 = 0, k_2 = -1$）；正确方程右侧应为 <strong>$-0.866$</strong>，解出 $k_1 = -1,\; k_2 = 0$ 与后文结果一致。</p>`
        },
        {
          id: "ch2a-s045",
          pageLabel: "p.23（上）",
          pdfPage: 23,
          src: "assets/slides_hd/ch2a_p023_1.jpg",
          title: "共轭复根例题（三）：二次分母配方法与查表反变换（含勘误）",
          level: "key",
          explainHtml: R`<p>系数确定后得到 $F(s) = \dfrac{1}{s} - \dfrac{s}{s^2 + s + 1}$。接下来这三步<strong>“配方法”</strong>是所有欠阻尼二阶系统求反变换的标准动作，必须烂熟于心：</p>
          <ol>
            <li><strong>第一步：分母配方成 $(s + a)^2 + \omega^2$</strong>：把 $s^2 + s + 1$ 按一次项系数的一半（$0.5$）配成完全平方：
              $$s^2 + s + 1 = (s + 0.5)^2 + 1 - 0.25 = (s + 0.5)^2 + 0.75 = (s + 0.5)^2 + 0.866^2$$
              <p>这里立刻读出衰减率 $a = 0.5$，振荡角频率 $\omega = \dfrac{\sqrt{3}}{2} \approx 0.866$。</p>
            </li>
            <li><strong>第二步：分子强行凑出 $(s + a)$ 和 $\omega$ 两个标准头</strong>（目的是直接套位移定理那两条衰减正余弦公式）：先把分子 $s$ 写成 $(s + 0.5) - 0.5$，注意前面带负号展开时<strong>符号别反</strong>：
              $$-\frac{s}{(s+0.5)^2 + 0.866^2} = -\frac{(s + 0.5) - 0.5}{(s+0.5)^2 + 0.866^2} = -\frac{s + 0.5}{(s+0.5)^2 + 0.866^2} + \frac{0.5}{(s+0.5)^2 + 0.866^2}$$
              <p>再把第二项分子 $0.5$ 凑成 $\omega = 0.866$ 的倍数：$\dfrac{0.5}{0.866} = \dfrac{1}{\sqrt{3}} \approx 0.577$（课件保留 0.866 计算取 $0.578$），写成 $+0.578\dfrac{0.866}{(s+0.5)^2 + 0.866^2}$。</p>
            </li>
            <li><strong>第三步：逐项查表反变换</strong>：
              $$f(t) = 1 - e^{-0.5t}\cos(0.866t) + 0.578 e^{-0.5t}\sin(0.866t)$$
            </li>
          </ol>
          <p><strong>5 秒双定理验算</strong>：算初值 $f(0^+) = 1 - 1 + 0 = 0$，核对 $\lim_{s\to\infty}sF(s) = \lim\frac{s+1}{s^2+s+1} = 0$（对上了）；算终值 $f(\infty) = 1$，核对 $\lim_{s\to 0}sF(s) = 1$（且复极点实部 $-0.5 < 0$ 合法，对上了）。</p>`,
          noteHtml: R`<p><strong>课件勘误提醒：</strong>原图最后一行结果把第三项指数里的自变量 $t$ 漏印了（印成了 $0.578 e^{-0.5}\sin 0.866t$），正确写法必须带上 $t$，即 <strong>$0.578 e^{-0.5t}\sin(0.866t)$</strong>。</p>`
        },
        {
          id: "ch2a-s046",
          pageLabel: "p.23（下）",
          pdfPage: 23,
          src: "assets/slides_hd/ch2a_p023_2.jpg",
          title: "情况 3：A(s)=0 有 p 重极点时的部分分式展开公式",
          level: "key",
          explainHtml: R`<p>最后一种情形是分母里出现了<strong>重极点</strong> $(s - s_1)^p$（比如控制系统加斜坡输入时常见 $s^2$，或二阶临界阻尼 $(s+a)^2$，或多重实根 $(s+2)^3$）。</p>
          <ul>
            <li><strong>展开结构铁律（绝对不能漏降幂项）</strong>：$p$ 重因子 $(s - s_1)^p$ 必须从最高次 $p$ 次一路降到 $1$ 次，展开出整整 $p$ 个分式：
              $$F(s) = \frac{k_{11}}{(s-s_1)^p} + \frac{k_{12}}{(s-s_1)^{p-1}} + \dots + \frac{k_{1p}}{s-s_1} + \frac{k_2}{s-s_2} + \dots + \frac{k_{n-p}}{s-s_{n-p}}$$
            </li>
            <li><strong>其余单根系数 $k_2, \dots, k_{n-p}$</strong>：完全照旧用手盖法直接算。</li>
            <li><strong>重根的 $p$ 个系数求法（最高次手盖，往下逐次求导除阶乘）</strong>：先记乘去重因子后的剩余函数为 $Q(s) = F(s)(s - s_1)^p$，那么：
              $$k_{11} = \left.Q(s)\right|_{s=s_1}, \quad k_{12} = \left.\frac{dQ}{ds}\right|_{s=s_1}, \quad k_{13} = \left.\frac{1}{2!}\frac{d^2 Q}{ds^2}\right|_{s=s_1}, \quad \dots, \quad k_{1p} = \left.\frac{1}{(p-1)!}\frac{d^{p-1} Q}{ds^{p-1}}\right|_{s=s_1}$$
            </li>
          </ul>
          <p><strong>记住最容易丢分的一处：</strong>从第 3 个系数 $k_{13}$ 开始，千万别忘了前面那个阶乘倒数 $\dfrac{1}{2!},\; \dfrac{1}{3!},\; \dots,\; \dfrac{1}{(p-1)!}$。（本质上这就是 $Q(s)$ 在 $s = s_1$ 处的泰勒展开系数。）</p>`
        },
        {
          id: "ch2a-s047",
          pageLabel: "p.24（上）",
          pdfPage: 24,
          src: "assets/slides_hd/ch2a_p024_1.jpg",
          title: "重极点求导公式的证明原理与例题引入",
          level: "normal",
          explainHtml: R`<p>本页用 $k_{12}$ 证明了重极点求导公式为什么成立，逻辑非常透明：</p>
          <p>把展开式两边同乘 $(s - s_1)^p$，得到 $Q(s) = k_{11} + k_{12}(s-s_1) + k_{13}(s-s_1)^2 + \dots + k_{1p}(s-s_1)^{p-1} + (s-s_1)^p(\text{单根项})$。看这个多项式结构就懂了：直接代 $s = s_1$，只剩常数项 $k_{11}$；对 $s$ 求一阶导数，常数项 $k_{11}$ 消失，$k_{12}(s-s_1)$ 变成常数 $k_{12}$，其余各项都还带着 $(s-s_1)$ 的正整数次幂，代 $s = s_1$ 统统归零，精准留下 $k_{12}$；再求二阶导数，$k_{13}(s-s_1)^2$ 变成 $2!k_{13}$，所以要除以 $2!$ 才能还原出 $k_{13}$。</p>
          <p>底部给出三重根例题 $F(s) = \dfrac{1}{s(s+2)^3(s+3)}$，后面两页完整算完。</p>`
        },
        {
          id: "ch2a-s048",
          pageLabel: "p.24（下）",
          pdfPage: 24,
          src: "assets/slides_hd/ch2a_p024_2.jpg",
          title: "重极点例题（一）：求单根系数与三重根前两个系数（含勘误）",
          level: "key",
          explainHtml: R`<p>把 $F(s) = \dfrac{1}{s(s+2)^3(s+3)}$ 的极点全部列出：$s_1 = -2$（三重根，$p = 3$）、$s_2 = 0$（单根）、$s_3 = -3$（单根）。展开为 5 项：</p>
          $$F(s) = \frac{k_{11}}{(s+2)^3} + \frac{k_{12}}{(s+2)^2} + \frac{k_{13}}{s+2} + \frac{k_2}{s} + \frac{k_3}{s+3}$$
          <p>逐个求系数：</p>
          <ol>
            <li><strong>单根 $s = 0$（手盖 $s$）</strong>：$k_2 = \left.\dfrac{1}{(s+2)^3(s+3)}\right|_{s=0} = \dfrac{1}{8 \times 3} = \dfrac{1}{24}$。</li>
            <li><strong>单根 $s = -3$（手盖 $s+3$）</strong>：$k_3 = \left.\dfrac{1}{s(s+2)^3}\right|_{s=-3} = \dfrac{1}{(-3)\times(-1)^3} = \dfrac{1}{3}$。</li>
            <li><strong>三重根构造剩余函数</strong>：$Q(s) = F(s)(s+2)^3 = \dfrac{1}{s(s+3)} = (s^2 + 3s)^{-1}$。</li>
            <li><strong>最高次 $k_{11}$（直接代入 $s = -2$）</strong>：$k_{11} = \left.\dfrac{1}{s(s+3)}\right|_{s=-2} = \dfrac{1}{(-2)\times 1} = -\dfrac{1}{2}$。</li>
            <li><strong>次高次 $k_{12}$（一阶导后代入 $s = -2$）</strong>：用复合函数求导法则得 $Q'(s) = -\dfrac{2s + 3}{(s^2 + 3s)^2}$。代入 $s = -2$（分子 $2(-2)+3 = -1$，分母 $[(-2)(1)]^2 = 4$）：
              $$k_{12} = -\frac{-1}{4} = \frac{1}{4}$$
            </li>
          </ol>`,
          noteHtml: R`<p><strong>课件书写勘误提醒：</strong>原图最后一行把一阶导数多写了一个负号，印成了 $-\dfrac{-(2s+3)}{s^2(s+3)^2}$（若按两个负号抵消代入 $s=-2$ 会得到 $-\frac{1}{4}$）。正确的一阶导数前面只有一个负号，即 $Q'(s) = -\dfrac{2s+3}{s^2(s+3)^2}$，代入 $s=-2$ 才得出正确的最终结果 $k_{12} = \dfrac{1}{4}$。</p>`
        },
        {
          id: "ch2a-s049",
          pageLabel: "p.25（上）",
          pdfPage: 25,
          src: "assets/slides_hd/ch2a_p025_1.jpg",
          title: "重极点例题（二）：求 k13、查表还原与验算收官",
          level: "key",
          explainHtml: R`<p><strong>补全本页省略的 $k_{13}$ 完整二阶导数推导：</strong>上一页已得 $Q'(s) = -\dfrac{2s+3}{(s^2+3s)^2}$，对它再求一次商的导数（先记 $u = 2s+3,\; v = s^2+3s$，注意 $v' = u$）：</p>
          $$Q''(s) = -\frac{2(s^2+3s)^2 - (2s+3)\cdot 2(s^2+3s)(2s+3)}{(s^2+3s)^4} = \frac{2(2s+3)^2 - 2(s^2+3s)}{(s^2+3s)^3}$$
          <p>代入 $s = -2$（此时 $2s+3 = -1,\; s^2+3s = -2$）：</p>
          $$Q''(-2) = \frac{2(-1)^2 - 2(-2)}{(-2)^3} = \frac{2 + 4}{-8} = -\frac{3}{4}$$
          <p>再乘阶乘倒数 $\dfrac{1}{2!} = \dfrac{1}{2}$，即得 $k_{13} = \dfrac{1}{2}\times\left(-\dfrac{3}{4}\right) = -\dfrac{3}{8}$。</p>
          <p><strong>把 5 个系数拼齐后，逐项反变换最易漏的细节（看图里蓝色括号）：</strong></p>
          <p>标准变换对是 $\dfrac{n!}{(s+a)^{n+1}} \leftrightarrow t^n e^{-at}$，反过来查 $\dfrac{1}{(s+a)^{n+1}}$ 时，<strong>必须除以 $n!$</strong>：</p>
          <ul>
            <li>$-\dfrac{1/2}{(s+2)^3}$：此处 $n+1 = 3 \implies n = 2,\; 2! = 2$，所以系数要除以 $2$，变为 $-\dfrac{1}{4}t^2 e^{-2t}$（千万别漏除 $2!$ 错写成 $-\dfrac{1}{2}t^2 e^{-2t}$）；</li>
            <li>$+\dfrac{1/4}{(s+2)^2}$：此处 $n = 1,\; 1! = 1$，变为 $+\dfrac{1}{4}t e^{-2t}$；</li>
            <li>其余三项均为一阶指数/阶跃项：$-\dfrac{3}{8}e^{-2t} + \dfrac{1}{24} + \dfrac{1}{3}e^{-3t}$。</li>
          </ul>
          <p>合并同底指数项即得最终答案：$f(t) = \dfrac{1}{4}\!\left(-t^2 + t - \dfrac{3}{2}\right)e^{-2t} + \dfrac{1}{3}e^{-3t} + \dfrac{1}{24}$。</p>`,
          noteHtml: R`<p><strong>养成收尾 10 秒验算习惯（初值 + 终值双保险）：</strong>① $f(0^+) = -\dfrac{3}{8} + \dfrac{1}{3} + \dfrac{1}{24} = \dfrac{-9 + 8 + 1}{24} = 0$，与 $\lim_{s\to\infty} sF(s) = 0$ 吻合；② $f(\infty) = \dfrac{1}{24}$，与终值定理 $\lim_{s\to 0} sF(s) = \dfrac{1}{8\times 3} = \dfrac{1}{24}$（非零极点 $-2, -3$ 均严格在左半平面）完全吻合。同时可顺手记一个重根免二阶导小技巧：算出 $k_2, k_3, k_{11}, k_{12}$ 后，还剩最后一个未知数 $k_{13}$ 时，直接在原展开式里代入一个最简单的实数（比如 $s = 1$ 或令 $s\to\infty$ 乘 $s$ 取极限得 $k_{13} + k_2 + k_3 = 0 \implies k_{13} = -\frac{1}{24}-\frac{1}{3} = -\frac{3}{8}$），3 秒就能出 $k_{13}$，连二阶导数都不用求。</p>`
        }
      ]
    }
  );
})();
