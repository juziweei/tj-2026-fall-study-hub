window.VEH_DATA.sections.push(
  {
    id: "sec-5-1",
    chapter: "ch5",
    shortTitle: "5.1 操稳概论与二自由度建模",
    title: "第五章 5.1 操纵稳定性概论与线性二自由度汽车模型",
    summary: "建立“人—车闭环系统”与“时域稳态/瞬态”框架，一步步推导核心二自由度微分方程，彻底搞懂为何侧向加速度是 v̇ + u·ωr 以及负侧偏刚度 k1, k2 的符号规矩。",
    pptLabel: "5 汽车的操纵稳定性.pdf（p.1–18）",
    replayLabel: "11/16 00:35–01:30 · 11/18 00:00–00:30",
    defaultDeck: "ch5",
    defaultPage: 17,
    topics: [
      {
        id: "t-5-overview",
        title: "操纵稳定性含义、时域稳态/瞬态响应与人—车闭环系统",
        priority: "normal",
        pages: "第五章 p.1–12",
        pptDeck: "ch5",
        pptPage: 8,
        slidePages: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        pageNotes: {
          "1": "第五章封面：《汽车的操纵稳定性》。",
          "2": "本章目录上：01 概述、02 线性二自由度模型、03 前轮角阶跃稳态响应。",
          "3": "本章目录下：04 瞬态响应与频响、05 悬架对操稳性的影响（侧倾/外倾/前束/变形）、06 汽车的侧翻。",
          "4": "第一节过渡页：《操纵稳定性的概述》。",
          "5": "操纵稳定性定义（高速车辆的生命线）：操纵性＝准确听从方向盘指令；稳定性＝受外界干扰后能自动恢复稳定。",
          "6": "ISO 8855 车辆坐标系（x 向前、y 向左、z 向上）与三大核心输出参量：横摆角速度 ωr、侧倾角 φr、侧向加速度 ay。",
          "7": "操稳性 8 大评价内容总表：前 3 项（稳态响应、瞬态响应、频率响应）为本章核心主线。",
          "8": "时域响应二分法：方向盘角阶跃输入后，从等速直线过渡到等速圆周的过程叫“瞬态响应”，进入后的等速圆周运动叫“稳态响应”（稳态不是 ωr=0，而是 ωr=常数！）。",
          "9": "三种稳态转向定性定义：固定方向盘转角缓慢加速，转弯半径 R 变大＝不足转向、不变＝中性转向、变小＝过多转向；好车应有适度不足转向！",
          "10": "瞬态响应四大指标图示：反应时间 τ（首达稳态）、峰值时间 ε、超调量、波动频率 ω 与进入 ±5% 误差带的稳定时间 σ。",
          "11": "人—汽车闭环系统 vs 开环系统：开环无驾驶员反馈，便于理论建模与客观重复对比；闭环真实但受驾驶员水平影响大、再现性差。",
          "12": "主要操稳试验（角阶跃、角脉冲、中间位置试验）与客观仪表评价 vs 主观试车员评分。"
        },
        plainHtml: String.raw`
          <p><strong>把《汽车理论》第五章想象成“给汽车把脉看它听不听话”：</strong></p>
          <ul>
            <li><strong>操纵性（听话程度）</strong>：我把方向盘往左打 $30^\circ$，车是不是干脆利落地按我脑子里的轨迹拐过去？</li>
            <li><strong>稳定性（抗干扰定力）</strong>：高速冲出隧道突然挨了一记横风，或者单侧压到一滩积水，车是稳稳自己修正回来，还是像脱缰野马一样甩尾失控？</li>
          </ul>
          <p><strong>用“固定方向盘跑圈加速”秒懂三种转向特性（p.9）：</strong>假设你在空旷大操场上把方向盘锁死在一个固定角度绕圈，然后慢慢踩油门提速：</p>
          <ul>
            <li><strong>不足转向（Under-steering，推头）</strong>：越跑快，画的圈<strong>越来越大（$R > R_0$）</strong>，车头往外推，你得再多打点方向才能留在原弯道上。</li>
            <li><strong>中性转向（Neutral-steering）</strong>：不管快慢，画的圈<strong>纹丝不动（$R = R_0$）</strong>。</li>
            <li><strong>过多转向（Over-steering，甩尾）</strong>：越跑快，画的圈<strong>越来越往里缩（$R < R_0$）</strong>，甚至越缩越猛直接甩翻！</li>
          </ul>
          <p><strong>为什么工程师不追求听起来最完美的“中性转向”，反而故意要把几乎所有家用车都调成“适度不足转向”？</strong>因为轮胎磨损、拉满行李或胎压变化时，汽车的转向特性往往会往“过多转向”偏移！如果原本调在中性转向的钢丝绳上，一装重物就滑进危险的过多转向区；而留出一点<strong>适度不足转向的安全裕度</strong>，怎么折腾车都稳如老狗！</p>
        `,
        methodHtml: String.raw`
          <table class="nice-table">
            <thead><tr><th>评价体系</th><th>特点</th><th>优缺点</th></tr></thead>
            <tbody>
              <tr><td>开环系统（无驾驶员反馈）</td><td>给固定方向盘阶跃/脉冲输入，测汽车固有响应</td><td>理论可建模、重复性好、适合对比底盘素质</td></tr>
              <tr><td>闭环系统（人—车闭环）</td><td>驾驶员盯轨迹偏差不断修方向</td><td>贴近真实路况，但结果高度依赖驾驶员个体差异</td></tr>
            </tbody>
          </table>
          <p><strong>易混概念提醒</strong>：稳态响应是指等速圆周行驶（$\omega_r = \text{非零常数}, \dot\omega_r = 0, \dot v = 0$），并不是“停着不动”或“走直线”！</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>前轮转角 $\delta$ ≠ 方向盘转角 $\delta_{sw}$</strong>：中间隔着转向系角传动比 $i_w$（一般 14–20）以及转向管柱/拉杆的弹性柔度；二自由度模型直接以前轮转角 $\delta$ 作输入。</li>
            <li><strong>不足转向不是越严重越好</strong>：过度“推头”会让车显得极其迟钝笨重、急弯根本拐不过去，工程上追求的是<strong>适度不足转向</strong>。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch5_p006.jpg", caption: "第五章 p.6 ISO 8855 车辆坐标系与三大操稳参量" },
          { src: "assets/slides/ch5_p008.jpg", caption: "第五章 p.8 角阶跃输入下的稳态与瞬态响应" },
          { src: "assets/slides/ch5_p009.jpg", caption: "第五章 p.9 不足/中性/过多转向轨迹对比" },
          { src: "assets/slides/ch5_p010.jpg", caption: "第五章 p.10 瞬态响应指标图" }
        ]
      },
      {
        id: "t-5-2dof",
        title: "线性二自由度汽车模型（自行车模型）推导与符号铁律",
        priority: "must",
        pages: "第五章 p.13–18",
        pptDeck: "ch5",
        pptPage: 17,
        slidePages: [13, 14, 15, 16, 17, 18],
        pageNotes: {
          "13": "第二节过渡页：《线性二自由度汽车模型》。",
          "14": "模型八大基本假设：忽略转向系与悬架侧倾、前进车速 u 不变、仅保留侧向 v 与横摆 ωr 两自由度、ay < 0.4g 线性轮胎、前后两轮合并为单轨“自行车模型”、忽略风阻与载荷转移。",
          "15": "动坐标系速度增量几何图：经 Δt 后车身既平移又转过 Δθ = ωr·Δt，把速度矢量投影回原车身轴。",
          "16": "核心运动学推导：因为车身坐标系本身在旋转，绝对侧向加速度不只是 v̇，而是 ay = v̇ + u·ωr（多出的 u·ωr 就是圆周向心加速度！）。",
          "17": "核心受力与前后轮侧偏角几何（必背推导！）：α1 = β + aωr/u - δ，α2 = β - bωr/u；侧向力 m(v̇+uωr) = k1α1 + k2α2，横摆力矩 Iz·ω̇r = a·k1α1 - b·k2α2。",
          "18": "最终线性二自由度微分方程组：将 α1, α2 代入即得关于 (β, ωr) 的耦合一阶微分方程组（其中 β = v/u 为质心侧偏角）。"
        },
        plainHtml: String.raw`
          <p>真实汽车有四个轮子、四套弹簧减震器、几十根连杆，直接列方程能写出几百个变量！工程师的天才简化叫<strong>线性二自由度“自行车模型”</strong>（p.14）：把左右两个前轮合成一个前轮（侧偏刚度 $k_1$）、左右两个后轮合成一个后轮（侧偏刚度 $k_2$），钉死在水平地面上不让它侧倾，锁定车速 $u$ 不变，只允许它做两件事——<strong>横向平移（侧向速度 $v$）</strong>和<strong>绕质心拧身子（横摆角速度 $\omega_r$）</strong>。</p>
          <p><strong>推导只需要搞通三个最关键的“防卡壳”关卡，全方程就能自己从头默写出来：</strong></p>
          <ol>
            <li><strong>关卡 1：为什么侧向加速度不是 $\dot v$，而是 $a_y = \dot v + u\omega_r$？（p.15–16）</strong><br/>哪怕车子在做最稳的匀速画圆（$\dot v = 0$），你的身体照样被甩向车门——因为车身坐标系自己在以角速度 $\omega_r$ 旋转，向前飞驰的车速矢量 $u$ 不断改变方向，产生了向心加速度 $u\omega_r = u^2/R$！所以完整侧向加速度永远等于“相对车厢的加速 $\dot v$”＋“旋转牵连向心加速度 $u\omega_r$”！</li>
            <li><strong>关卡 2：前后轮侧偏角 $\alpha_1, \alpha_2$ 怎么秒推不错符号？（p.17）</strong><br/>质心速度方向与车身 $x$ 轴夹角为质心侧偏角 $\beta \approx v/u$。前轴在质心前方距离 $a$，车身以 $\omega_r$ 左转时，前轴额外向左甩出速度 $+a\omega_r$，所以前轴速度偏角是 $\beta + \dfrac{a\omega_r}{u}$；再减去前轮主动向左转的角度 $\delta$，得到 <strong>$\alpha_1 = \beta + \dfrac{a\omega_r}{u} - \delta$</strong>！后轴在质心后方距离 $b$，甩出的速度是向<strong>右</strong>的 $-b\omega_r$ 且后轮不主动转向，所以 <strong>$\alpha_2 = \beta - \dfrac{b\omega_r}{u}$</strong>！</li>
            <li><strong>关卡 3：本课核心符号铁律——$k_1, k_2 < 0$！</strong><br/>按照上面 $\alpha_1 = \beta + a\omega_r/u - \delta$ 的定义，向左打方向 $\delta > 0$ 时 $\alpha_1 < 0$，而此时地面必须给前轮一个向左的<strong>正</strong>侧向力 $F_{Y1} > 0$ 帮车左转！为了让 $F_{Y1} = k_1\alpha_1 > 0$，本课整个第五章的 <strong>$k_1, k_2$ 都是负数</strong>！</li>
          </ol>
        `,
        methodHtml: String.raw`
          <p><strong>二自由度完整建模 3 步链条（p.16–18，闭卷能默写则全章无敌）：</strong></p>
          <p>$$\text{① 几何侧偏角：}\quad \alpha_1 = \beta + \frac{a\omega_r}{u} - \delta, \qquad \alpha_2 = \beta - \frac{b\omega_r}{u} \qquad \left(\beta = \frac{v}{u}\right)$$</p>
          <p>$$\text{② 线性轮胎力：}\quad F_{Y1} = k_1\alpha_1, \qquad F_{Y2} = k_2\alpha_2 \qquad (k_1, k_2 < 0)$$</p>
          <p>$$\text{③ 牛顿—欧拉方程：}\quad \begin{cases} (k_1 + k_2)\beta + \dfrac{a k_1 - b k_2}{u}\omega_r - k_1\delta = m(\dot v + u\omega_r) \\[6pt] (a k_1 - b k_2)\beta + \dfrac{a^2 k_1 + b^2 k_2}{u}\omega_r - a k_1\delta = I_z\dot\omega_r \end{cases}$$</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>绝对头号计算雷区——负刚度 $k_1, k_2$ vs 正刚度幅值 $C_f, C_r$！</strong>：如果考题给的是正数“前轴总侧偏刚度 $C_f = 80000\,\mathrm{N/rad}$”，代入本课课件公式前，<strong>必须添负号写成 $k_1 = -80000\,\mathrm{N/rad}$</strong>（或者改用下一节的正刚度版公式）！直接把正数塞进 $k_1, k_2$ 会把不足转向算成过多转向！</li>
            <li><strong>单轮刚度 vs 整轴刚度！</strong>：自行车模型里的 $k_1, k_2$ 是<strong>前轴两只轮胎之和</strong>、<strong>后轴两只轮胎之和</strong>！题目如果给“单个轮胎侧偏刚度 $-40000\,\mathrm{N/rad}$”，务必乘以 2 得整轴 $-80000\,\mathrm{N/rad}$！</li>
            <li><strong>字母 $\beta$ 跨章撞车提醒</strong>：第 4 章 $\beta$ 是制动力分配系数，第 5 章前面 $\beta = v/u$ 是质心侧偏角，第 5 章 p.70 侧翻时 $\beta$ 又是道路侧向坡道角，看清语境绝不混淆！</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch5_p014.jpg", caption: "第五章 p.14 线性二自由度模型八大假设" },
          { src: "assets/slides/ch5_p016.jpg", caption: "第五章 p.16 动坐标系侧向加速度 ay = v̇ + uωr 推导" },
          { src: "assets/slides/ch5_p017.jpg", caption: "第五章 p.17 自行车模型受力与前后轮侧偏角" },
          { src: "assets/slides/ch5_p018.jpg", caption: "第五章 p.18 线性二自由度运动微分方程" }
        ]
      }
    ]
  },
  {
    id: "sec-5-2",
    chapter: "ch5",
    shortTitle: "5.2 稳态响应与三类转向",
    title: "第五章 5.2 稳态横摆角速度增益、稳定性因数 K 与表征参数",
    summary: "老师 11/18 明确指出“三种稳态转向的横摆角速度增益曲线考得较多”（附课堂原音）！彻底掌握 K、特征车速 uch、临界车速 ucr、侧偏角差与静态储备系数 SM。",
    pptLabel: "5 汽车的操纵稳定性.pdf（p.19–29）",
    replayLabel: "11/18 00:30–01:28（含 58:25 原音）",
    defaultDeck: "ch5",
    defaultPage: 25,
    topics: [
      {
        id: "t-5-steady",
        title: "稳态横摆角速度增益、稳定性因数 K 与三类转向曲线（含原音）",
        priority: "must",
        pages: "第五章 p.19–25",
        pptDeck: "ch5",
        pptPage: 25,
        slidePages: [19, 20, 21, 22, 23, 24, 25],
        pageNotes: {
          "19": "第三节过渡页：《前轮角阶跃输入下进入的稳态响应》。",
          "20": "稳态条件（等速圆周）：ωr = 常数、v̇ = 0、ω̇r = 0，定义稳态横摆角速度增益（转向灵敏度）(ωr/δ)s，单位 s⁻¹。",
          "21": "必背核心导出页：消去 v 得 (ωr/δ)s = (u/L) / (1 + K·u²)，其中稳定性因数 K = (m/L²)·(a/k2 - b/k1)（负刚度版），单位 s²/m²。",
          "22": "① 中性转向（K=0）：增益 (ωr/δ)s = u/L 是一条斜率为 1/L 的过原点直线，转弯半径 R = L/δ 与车速无关。",
          "23": "② 不足转向（K>0）：曲线在中性线下方，先升后降，在特征车速 uch = 1/√K 处达到峰值（正好等于同速中性转向增益的一半 u/(2L)！）；K 越大，曲线越低、uch 越小。",
          "24": "③ 过多转向（K<0）：曲线在中性线上方加速上翘，当车速逼近临界车速 ucr = √(-1/K) 时分母 1+Ku² → 0，增益趋向无穷大，车辆瞬间失稳侧滑翻车！",
          "25": "全章第一高频必画神图（老师 11/18 58:25 明确点名考得较多！）：左图三类转向增益 (ωr/δ)s–u 对比（标 uch、ucr），右图固定半径所需转角 δ–u 对比（US/NS/OS）。"
        },
        plainHtml: String.raw`
          <p><strong>把上一节的二自由度微分方程令所有求导项为零（$\dot v = 0, \dot\omega_r = 0$），消去中间变量 $v$，就诞生了《汽车理论》第五章最璀璨的皇冠公式：</strong></p>
          <p style="text-align:center;">$$\left(\frac{\omega_r}{\delta}\right)_s = \frac{u/L}{1 + K u^2}, \qquad K = \frac{m}{L^2}\left(\frac{a}{k_2} - \frac{b}{k_1}\right) = \frac{m}{L^2}\left(\frac{b}{C_f} - \frac{a}{C_r}\right)$$</p>
          <p><strong>用大白话看穿公式里的全部奥秘——全看稳定性因数 $K$ 的正负号！</strong></p>
          <ul>
            <li><strong>$K = 0$（中性转向）</strong>：分母就是 $1$，增益 $= u/L$ 是条笔直的斜线，车速翻倍、转弯角速度正好翻倍，转弯半径 $R = u/\omega_r = L/\delta$ 纹丝不动！</li>
            <li><strong>$K > 0$（不足转向，家用车标配）</strong>：分母 $1 + K u^2$ 随车速平方越变越大，死死拽住分子！所以增益曲线<strong>先上升、到特征车速 $u_{ch} = 1/\sqrt{K}$ 处登顶达到最大值（正好是同速中性转向线高度的一半！），再往后不升反降</strong>！这说明车越快，方向盘越“沉稳不贼”，高速稍微手抖一下也不会猛甩出去！</li>
            <li><strong>$K < 0$（过多转向，危险！）</strong>：分母 $1 - |K|u^2$ 随车速升高越减越小，增益曲线像坐火箭一样往上猛冲！当车速撞上<strong>临界车速 $u_{cr} = \sqrt{-1/K}$</strong>，分母直接变零、增益冲向无穷大——意味着你只要微不可察地碰一下方向盘，车立刻失控暴转甩翻！</li>
          </ul>
          <p><strong>怎么一眼判断一辆车是不足转向还是过多转向？（看正刚度公式 $K = \frac{m}{L^2}(\frac{b}{C_f} - \frac{a}{C_r})$）</strong>：质心越靠<strong>前</strong>（$b$ 大、$a$ 小）或者后胎越<strong>硬</strong>（$C_r$ 大、$C_f$ 小），$\frac{b}{C_f} > \frac{a}{C_r} \Rightarrow K > 0$（不足转向）！所以发动机压在车头的前驱车天生自带强不足转向，后置发动机的老款跑车就天生容易过多转向！</p>
        `,
        methodHtml: String.raw`
          <table class="nice-table">
            <thead><tr><th>转向类型</th><th>稳定性因数 $K$</th><th>增益曲线特征（$( \omega_r/\delta )_s\text{ vs }u$）</th><th>特征 / 临界车速</th><th>定转角半径 $R=(1+Ku^2)L/\delta$</th></tr></thead>
            <tbody>
              <tr><td><strong>中性转向 (NS)</strong></td><td>$K = 0$</td><td>过原点直线，斜率 $1/L$</td><td>无</td><td>不变（$R = R_0$）</td></tr>
              <tr><td><strong>不足转向 (US)</strong></td><td>$K > 0$</td><td>在中性线下方，先升后降</td><td>特征车速 $u_{ch} = \dfrac{1}{\sqrt{K}}$（增益最大，等于中性线一半）</td><td>随车速增大（$R > R_0$）</td></tr>
              <tr><td><strong>过多转向 (OS)</strong></td><td>$K < 0$</td><td>在中性线上方，单调猛增趋无穷</td><td>临界车速 $u_{cr} = \sqrt{-\dfrac{1}{K}}$（线性失稳边界）</td><td>随车速减小（$R < R_0$）</td></tr>
            </tbody>
          </table>
          <p><strong>考场画 p.25 增益曲线满分 5 要素</strong>：① 标清横轴车速 $u$、纵轴稳态横摆角速度增益 $(\omega_r/\delta)_s$；② 画过原点斜率 $1/L$ 的 $K=0$ 直线；③ 下方画先升后降的 $K>0$ 曲线并标出峰值横坐标 $u_{ch}=1/\sqrt{K}$；④ 上方画渐近于竖直虚线 $u=u_{cr}=\sqrt{-1/K}$ 的 $K<0$ 曲线；⑤ 注明 $K$ 值绝对值越大偏离中性线越远。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>负刚度式 vs 正刚度式符号必须配套！</strong>：
              <ul>
                <li>课件负刚度（$k_1, k_2 < 0$）：$K = \dfrac{m}{L^2}\left(\dfrac{a}{k_2} - \dfrac{b}{k_1}\right)$（先 $a/k_2$ 减 $b/k_1$！）；</li>
                <li>正刚度幅值（$C_f=-k_1 > 0, C_r=-k_2 > 0$）：$K = \dfrac{m}{L^2}\left(\dfrac{b}{C_f} - \dfrac{a}{C_r}\right)$（先 $b/C_f$ 减 $a/C_r$！）。</li>
              </ul>
              记住物理校验法：“<strong>质心靠前（$b > a$）、前后胎一样硬（$C_f=C_r$）时，必为不足转向 $K > 0$</strong>”，1 秒查出正负号写没写反！
            </li>
            <li><strong>车速 $u$ 必须用 $\mathrm{m/s}$！</strong>：算出来的 $K$ 单位是 $\mathrm{s^2/m^2}$（轿车典型约 $0.002\sim 0.003\,\mathrm{s^2/m^2}$），求出的 $u_{ch}, u_{cr}$ 单位是 $\mathrm{m/s}$，题目若问 $\mathrm{km/h}$ 记得乘 $3.6$！</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-11-18 58:25 前后",
            tag: "高频必考画图（附课堂原音）",
            text: "老师原话明确强调：三种稳态转向的横摆角速度增益曲线（p.25）历年考得比较多，必须会自己完整画出来，标清横纵轴、不足转向特征车速 $u_{ch}$ 与过多转向临界车速 $u_{cr}$。",
            audio: "../核对资料/1952510_3499-3523.mp3"
          }
        ],
        figures: [
          { src: "assets/slides/ch5_p021.jpg", caption: "第五章 p.21 稳态横摆角速度增益与 K 推导" },
          { src: "assets/slides/ch5_p023.jpg", caption: "第五章 p.23 不足转向特征车速 uch 推导" },
          { src: "assets/slides/ch5_p024.jpg", caption: "第五章 p.24 过多转向临界车速 ucr" },
          { src: "assets/slides/ch5_p025.jpg", caption: "第五章 p.25 三类稳态转向增益与转角对比神图" }
        ],
        quizIds: ["q5-1"]
      },
      {
        id: "t-5-params",
        title: "表征稳态响应的三个等价参数（侧偏角差、半径比、静态储备）",
        priority: "must",
        pages: "第五章 p.26–29",
        pptDeck: "ch5",
        pptPage: 29,
        slidePages: [26, 27, 28, 29],
        pageNotes: {
          "26": "表征① 前后轮侧偏角绝对值之差 (α1-α2) = K·ay·L：大于 0 不足转向、等于 0 中性、小于 0 过多转向；非线性大侧向加速度区（>0.4g）改看斜率 d(α1-α2)/day！",
          "27": "几何推导 R = L / [δ - (α1-α2)]（即 δ = L/R + (α1-α2)）：前轮侧偏更大（α1>α2）就“往外推”，半径变大；后轮侧偏更大就“屁股往外甩”，车头往里扎，半径变小！",
          "28": "表征② 转向半径比 R/R0 = 1 + Ku²（含原页重要勘误！）：定圆试验保持 R 不变时，真实转角比应为 δ/δ0 = 1 + Ku²（原页左下蓝框印倒成了 δ0/δ！）。",
          "29": "表征③ 静态储备系数 SM = (a' - a)/L = k2/(k1+k2) - a/L：中性转向点 Cn 是令前后轮产生相等侧偏角的侧向力作用点；质心 C 在 Cn 之前（SM>0）即不足转向！"
        },
        plainHtml: String.raw`
          <p>除了稳定性因数 $K$，工程上还喜欢用另外<strong>三个极其好懂的直观指标</strong>描述同一件事——它们跟 $K$ 完全一一等价：</p>
          <ol>
            <li><strong>前后轮侧偏角绝对值之差 $|\alpha_1| - |\alpha_2| = K L a_y$（p.26–27）</strong><br/>闭上眼睛想画面：转弯时如果<strong>前轮歪得比后轮狠</strong>（$|\alpha_1| > |\alpha_2|$），车头往弯外滑出得多 → “推头”＝<strong>不足转向</strong>！如果<strong>后轮歪得比前轮狠</strong>（$|\alpha_2| > |\alpha_1|$），车屁股往弯外甩出得多、把车头逼着往弯里扎 → “甩尾”＝<strong>过多转向</strong>！大侧向加速度（$>0.4g$）轮胎非线性时，直接看曲线斜率 $\dfrac{\mathrm{d}(|\alpha_1|-|\alpha_2|)}{\mathrm{d}a_y}$ 的正负！</li>
            <li><strong>转向半径比 $R/R_0$ 与定圆转角比 $\delta/\delta_0$（p.28）</strong><br/>定转角加速画圈测 $R/R_0 = 1 + K u^2$；在试车场画一个固定大圆环绕圈加速（<strong>定圆试验</strong>），为了不冲出圆圈你必须不断调整方向盘，测出 $\delta/\delta_0 = 1 + K u^2$——以 $u^2$ 为横轴画出来是条直线，<strong>直线斜率直接就是稳定性因数 $K$</strong>！</li>
            <li><strong>静态储备系数 $SM = \dfrac{a' - a}{L}$（p.29）</strong><br/>就像第一章空气动力学里的“风压中心”一样，我们在车身上找一个特殊点叫<strong>中性转向点 $C_n$</strong>（距前轴 $a' = \dfrac{k_2}{k_1+k_2}L = \dfrac{C_r}{C_f+C_r}L$）：如果有一根杆子从侧面戳这个点，前后轮产生的侧偏角正好一模一样、车只平着横移不转头。只要<strong>汽车质心 $C$ 位于 $C_n$ 的前面（$a < a' \Rightarrow SM > 0$）</strong>，离心力作用在前面，车就会自动把车头往外推成稳健的<strong>不足转向</strong>！</li>
          </ol>
        `,
        methodHtml: String.raw`
          <p><strong>四种稳态转向等价判据一览表：</strong></p>
          <table class="nice-table">
            <thead><tr><th>判据</th><th>表达式</th><th>不足转向</th><th>中性转向</th><th>过多转向</th></tr></thead>
            <tbody>
              <tr><td>稳定性因数 $K$</td><td>$\dfrac{m}{L^2}\left(\dfrac{b}{C_f}-\dfrac{a}{C_r}\right)$</td><td>$K > 0$</td><td>$K = 0$</td><td>$K < 0$</td></tr>
              <tr><td>侧偏角幅值差</td><td>$|\alpha_1|-|\alpha_2| = K L a_y$</td><td>$> 0$</td><td>$= 0$</td><td>$< 0$</td></tr>
              <tr><td>定转角半径比 / 定圆转角比</td><td>$\dfrac{R}{R_0} = \dfrac{\delta}{\delta_0} = 1 + K u^2$</td><td>$> 1$</td><td>$= 1$</td><td>$< 1$</td></tr>
              <tr><td>静态储备系数 $SM$</td><td>$\dfrac{a'-a}{L} = \dfrac{C_r}{C_f+C_r} - \dfrac{a}{L}$</td><td>$SM > 0$（质心在前）</td><td>$SM = 0$</td><td>$SM < 0$（质心在后）</td></tr>
            </tbody>
          </table>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>原课件 p.28 蓝框印刷勘误！</strong>：p.28 左下蓝框把定圆试验的转角比误印成了 <code>δ0 / δ = 1 + Ku²</code>（上下写倒了！）。验算一下便知：不足转向（$K>0$）越快越推头，为了维持圆半径不变，你必须<strong>越打越大</strong>的方向盘（$\delta > \delta_0$），因此正确答案必定是 <strong>$\delta / \delta_0 = 1 + K u^2$</strong>！</li>
            <li><strong>中性转向点 $a'$ 分子是后轴刚度 $k_2$（或 $C_r$），不是前轴！</strong>：记忆法和静轴荷一模一样——后胎越硬，中性转向点越往后移（$a'$ 变大），质心相对越靠前，越容易不足转向！</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch5_p026.jpg", caption: "第五章 p.26 前后轮侧偏角绝对值之差" },
          { src: "assets/slides/ch5_p028.jpg", caption: "第五章 p.28 转向半径比与定圆试验（注意蓝框勘误）" },
          { src: "assets/slides/ch5_p029.jpg", caption: "第五章 p.29 中性转向点与静态储备系数 SM" }
        ]
      }
    ]
  },
  {
    id: "sec-5-3",
    chapter: "ch5",
    shortTitle: "5.3 瞬态响应、稳定性与频响",
    title: "第五章 5.3 横摆角速度瞬态响应、稳定性条件与频率响应特性",
    summary: "把二自由度联立成二阶微分方程，掌握固有频率 ω0、阻尼比 ζ、响应/峰值时间与车速的关系，用特征根证出稳定条件 1+Ku²>0，并学会看懂横摆频响五大指标。",
    pptLabel: "5 汽车的操纵稳定性.pdf（p.30–44）",
    replayLabel: "11/23 全讲 00:00–88:00",
    defaultDeck: "ch5",
    defaultPage: 42,
    topics: [
      {
        id: "t-5-trans",
        title: "二阶横摆微分方程与瞬态响应评价参数（ω0, ζ, τ, ε）",
        priority: "must",
        pages: "第五章 p.30–39",
        pptDeck: "ch5",
        pptPage: 37,
        slidePages: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39],
        pageNotes: {
          "30": "第四节过渡页：《前轮角阶跃输入下的瞬态响应》。",
          "31": "消去中间变量 β 与 β̇，把耦合一阶方程组合并成关于 ωr 的单变量二阶微分方程。",
          "32": "标准形式 ω̈r + 2ζω0·ω̇r + ω0²·ωr = B1·δ̇ + B0·δ：注意右边含输入导数项 B1·δ̇（有零点），角阶跃在 t=0 处 δ̇ 冲激影响初始导数！",
          "33": "t > 0 时 δ̇=0、δ=δ0，全解 = 稳态特解 (B0/ω0²)δ0 ＋ 齐次通解（特征方程 s² + 2ζω0s + ω0² = 0）。",
          "34": "三种阻尼状态（过阻尼 ζ>1、临界阻尼 ζ=1、欠阻尼 ζ<1）的时域响应与相平面轨线对比。",
          "35": "一般汽车均为欠阻尼（ζ<1），代入 t=0 初始条件求出欠阻尼瞬态振幅 C 与初相 Φ。",
          "36": "横摆角速度瞬态响应最终解析式 ωr(t) 及四大衰减振荡特征。",
          "37": "参数① 固有频率 ω0 = (L/u)·√[k1k2(1+Ku²)/(mIz)]：应偏高些（约 1 Hz）；车速 u↑、整车惯量 m/Iz↑ 会使 ω0↓（高速变差），L↑、侧偏刚度↑ 有利提高 ω0！",
          "38": "参数② 阻尼比 ζ（欠阻尼时应偏大些，一般 0.5–0.8）：车速 u↑ 会使 ζ↓（高速变差，u→∞ 时 ζ→0！）；轴距 L↑、质量 m↓、Iz↓ 均有利增大 ζ。",
          "39": "参数③ 反应时间 τ 与 ④ 峰值响应时间 ε（一般 0.23–0.59 s，均应小些好）及汽车因数 TB = ε·β（越小越好）。"
        },
        plainHtml: String.raw`
          <p>稳态响应只告诉你“最后转成什么圆”，但开车最吓人的是<strong>打完方向盘的那 0.5 秒过渡期</strong>：如果车反应慢半拍、然后猛地摆过头再左右晃三下才稳住（大超调、低阻尼），高速变道绝对让人心惊肉跳！</p>
          <p>把二自由度方程消元后，汽车的横摆运动就是一个标准的<strong>二阶阻尼弹簧振子</strong>：$\ddot\omega_r + 2\zeta\omega_0\dot\omega_r + \omega_0^2\omega_r = B_1\dot\delta + B_0\delta$。跟《车辆工程控制基础》完美梦幻联动！</p>
          <ul>
            <li><strong>固有频率 $\omega_0$（约 $1\,\mathrm{Hz}$，越高越好）</strong>：代表底盘动作的“利落劲儿”，越高反应越干脆；</li>
            <li><strong>阻尼比 $\zeta$（一般 $0.5\sim 0.8$，在欠阻尼内越大越好）</strong>：代表底盘的“稳重镇定劲儿”，越大晃动衰减越快、超调越小；</li>
            <li><strong>核心物理规律（p.37–38 必记！）</strong>：随着<strong>车速 $u$ 升高</strong>，$\omega_0$ 和 $\zeta$ <strong>双双下降</strong>（尤其是 $\zeta \propto 1/u$，车速极高时趋近于 $0$！），这意味着<strong>高速行驶时汽车的瞬态操纵稳定性天然变差</strong>（更容易发飘、摆动难收住）！而<strong>加长轴距 $L$、减轻质量 $m$ 和绕 $z$ 轴转动惯量 $I_z$、提高轮胎侧偏刚度</strong>，都能显著抬升 $\omega_0$ 和 $\zeta$！</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>固有角频率 $\omega_0$ 与阻尼比 $\zeta$ 核心公式（正刚度幅值 $C_f=-k_1, C_r=-k_2$，p.37–38）：</strong></p>
          <p>$$\omega_0^2 = \frac{C_f C_r L^2}{m I_z u^2}(1 + K u^2) = \frac{C_f C_r L^2}{m I_z}\left(\frac{1}{u^2} + K\right)$$</p>
          <p>$$2\zeta\omega_0 = \frac{C_f + C_r}{m u} + \frac{a^2 C_f + b^2 C_r}{I_z u}, \qquad \zeta = \frac{m(a^2 C_f + b^2 C_r) + I_z(C_f + C_r)}{2 L \sqrt{m I_z C_f C_r (1 + K u^2)}}$$</p>
          <table class="nice-table">
            <thead><tr><th>评价参数</th><th>工程期望方向</th><th>随车速 $u\uparrow$ 变化趋势</th></tr></thead>
            <tbody>
              <tr><td>固有频率 $\omega_0$（约 $1\,\mathrm{Hz}$）</td><td><strong>偏高</strong>些好</td><td>$u\uparrow \Rightarrow \omega_0\downarrow$（不足转向趋近定值 $\sqrt{C_f C_r L^2 K/(m I_z)}$）</td></tr>
              <tr><td>阻尼比 $\zeta$（约 $0.5\sim 0.8$）</td><td>欠阻尼内<strong>偏大</strong>些好</td><td>$u\uparrow \Rightarrow \zeta\downarrow$（趋向于 $0$，高速阻尼恶化！）</td></tr>
              <tr><td>反应时间 $\tau$、峰值时间 $\varepsilon$</td><td><strong>偏小</strong>些好</td><td>$u\uparrow \Rightarrow \tau\downarrow$（响应变敏感）</td></tr>
            </tbody>
          </table>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>切勿套用“无零点标准二阶系统”阶跃超调公式！</strong>：右侧存在 $B_1\dot\delta$（传递函数分子有零点），角阶跃在 $t=0$ 的导数项会改变初始条件 $\dot\omega_r(0^+)$，所以瞬态解系数比无零点系统更复杂。</li>
            <li><strong>稳态灵敏度高 ≠ 瞬态性能好</strong>：如果阻尼比太小、超调过大或响应滞后严重，即使稳态增益合适，开起来依然很吓人。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch5_p032.jpg", caption: "第五章 p.32 横摆二阶微分方程标准形式" },
          { src: "assets/slides/ch5_p037.jpg", caption: "第五章 p.37 固有频率 ω0 及其影响因素" },
          { src: "assets/slides/ch5_p038.jpg", caption: "第五章 p.38 阻尼比 ζ 及其随车速/轴距/惯量变化" }
        ]
      },
      {
        id: "t-5-stabfreq",
        title: "瞬态响应稳定性条件（1+Ku²>0）与横摆频率响应特性",
        priority: "must",
        pages: "第五章 p.40–44",
        pptDeck: "ch5",
        pptPage: 42,
        slidePages: [40, 41, 42, 43, 44],
        pageNotes: {
          "40": "稳定性基本判据：二阶系统瞬态收敛的充要条件是特征根实部全部严格小于 0（指数衰减项 e^(Re(s)t) → 0）。",
          "41": "分 ζ≤1 与 ζ>1 两种情况检验：由于 k1, k2 < 0，阻尼项 ζω0 > 0 恒成立！故只需保证过阻尼时的另一条件 ω0² > 0！",
          "42": "必考推导闭环！ω0² = [k1k2L²/(Iz·m)]·(K + 1/u²) > 0 ⇔ 1 + Ku² > 0！不足/中性转向恒稳定；过多转向（K<0）只有 u < ucr = √(-1/K) 才稳定，超过即发散失稳！",
          "43": "频率响应特性推导：将二阶方程作傅里叶变换得 H(jω) = ωr(jω)/δ(jω) = (B1·jω + B0) / (-ω² + 2ζω0jω + ω0²) = B(ω) + jC(ω)。",
          "44": "频响五大评价指标（必背！）：① 零频稳态增益 A0；② 共振峰频率 fr（越高越好）；③ 共振增幅比 Ar/A0（越小越好）；④ f=0.1Hz 相位滞后（近 0）；⑤ f=0.6Hz 快速打方向滞后（越小越好）。"
        },
        plainHtml: String.raw`
          <p><strong>为什么过多转向汽车一旦开超过临界车速 $u_{cr}$ 就会彻底失控？用二阶微分方程的特征根一锤定音！（p.40–42）</strong></p>
          <p>学过控制理论你立刻会笑出声：一个二阶系统 $\ddot\omega_r + 2\zeta\omega_0\dot\omega_r + \omega_0^2\omega_r = 0$ 要想受扰后自动收敛稳定，特征方程 $s^2 + 2\zeta\omega_0 s + \omega_0^2 = 0$ 的两个根实部必须全部为负——也就是两个系数必须都严格大于零：</p>
          <ol>
            <li><strong>$2\zeta\omega_0 > 0$</strong>：只要轮胎是正常的弹性胎（$k_1, k_2 < 0$，即 $C_f, C_r > 0$），这一项永远是正的，自动过关！</li>
            <li><strong>$\omega_0^2 > 0$</strong>：代入公式 $\omega_0^2 = \dfrac{C_f C_r L^2}{m I_z u^2}(1 + K u^2)$，立刻等价于 <strong>$1 + K u^2 > 0$</strong>！
              <ul>
                <li>如果 $K \ge 0$（不足转向或中性转向）：不管车速 $u$ 飙到多高，$1 + Ku^2$ 永远大于 $0$ → <strong>线性系统全车速恒稳定！</strong></li>
                <li>如果 $K < 0$（过多转向）：低速时 $1/u^2$ 很大还撑得住；车速一旦飙过 $u_{cr} = \sqrt{-1/K}$，$\omega_0^2$ 变成负数，特征方程蹦出一个<strong>正实根</strong>，$e^{+\lambda t}$ 指数爆炸 → <strong>系统发散失稳！</strong></li>
              </ul>
            </li>
          </ol>
          <p><strong>频率响应（p.43–44）说人话就是：“如果你以不同快慢的频率左右连续搓方向盘（比如蛇形绕桩），车尾能不能跟得上你的节奏？”</strong>看 p.44 下方那两张 Bode 图般的曲线，好车要满足 5 条：零频稳态增益 $A_0$ 适中、<strong>共振频率 $f_r$ 尽量高</strong>（快搓也不容易撞上共振）、<strong>共振峰增幅比 $A_r/A_0$ 尽量小</strong>（不乱晃）、慢打方向（$0.1\,\mathrm{Hz}$）几乎零滞后、快打方向（$0.6\,\mathrm{Hz}$）相位滞后尽量小！</p>
        `,
        methodHtml: String.raw`
          <p><strong>线性渐近稳定充要条件（p.41–42）：</strong></p>
          <p>$$\zeta\omega_0 > 0 \;\;(\text{恒成立}) \quad\text{且}\quad \omega_0^2 > 0 \iff 1 + K u^2 > 0 \implies \begin{cases} K \ge 0: & \forall u > 0 \text{ 恒稳定} \\ K < 0: & u < u_{cr} = \sqrt{-1/K} \text{ 稳定} \end{cases}$$</p>
          <p><strong>横摆频响函数与五大评价指标（p.43–44）：</strong></p>
          <p>$$H(\mathrm{j}\omega) = \frac{\omega_r(\mathrm{j}\omega)}{\delta(\mathrm{j}\omega)} = \frac{B_1\mathrm{j}\omega + B_0}{(\omega_0^2 - \omega^2) + 2\zeta\omega_0\mathrm{j}\omega} = B(\omega) + \mathrm{j}C(\omega)$$</p>
          <ol>
            <li>零频幅值比 $A_0$（即稳态增益）；</li>
            <li>共振峰值频率 $f_r$（<strong>越高</strong>操稳越好）；</li>
            <li>共振增幅比 $A_r/A_0$（<strong>越小</strong>越好）；</li>
            <li>$f=0.1\,\mathrm{Hz}$ 慢转向滞后角（应接近 $0$）；</li>
            <li>$f=0.6\,\mathrm{Hz}$ 快转向滞后角（应尽量小）。</li>
          </ol>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>$u = u_{cr}$ 不是渐近稳定！</strong>：等号处 $\omega_0^2 = 0$，出现零特征根，属于临界稳定边界；严格渐近稳定必须满足不等号 <strong>$1 + Ku^2 > 0$（即 $u < u_{cr}$）</strong>。</li>
            <li><strong>计算相位角 $\phi(\omega)$ 注意象限</strong>：不能只按普通 $\arctan(C/B)$ 丢掉负实部带来的 $-180^\circ$ 象限修正。</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch5_p042.jpg", caption: "第五章 p.42 瞬态稳定性条件 1+Ku² > 0 闭环证明" },
          { src: "assets/slides/ch5_p044.jpg", caption: "第五章 p.44 横摆角速度频响函数与五大评价指标" }
        ]
      }
    ]
  },
  {
    id: "sec-5-4",
    chapter: "ch5",
    shortTitle: "5.4 悬架侧倾、前束与变形转向",
    title: "第五章 5.4 悬架对操稳性的影响：侧倾力矩、载荷转移、外倾与前束判轴",
    summary: "包含两大老师明确点名考题：① 稳态圆周三种侧倾力矩（11/30 65:12 原音送分题！）；② 独立悬架前束变化曲线判轴（12/02 57:40 往年考过！），加上载荷转移、外倾和变形转向全解析。",
    pptLabel: "5 汽车的操纵稳定性.pdf（p.45–67）",
    replayLabel: "11/30 全讲（含 65:12 原音） · 12/02 00:00–65:00",
    defaultDeck: "ch5",
    defaultPage: 55,
    topics: [
      {
        id: "t-5-roll",
        title: "侧倾中心、悬架侧倾角刚度与稳态圆周三种侧倾力矩（送分题原音）",
        priority: "must",
        pages: "第五章 p.45–55",
        pptDeck: "ch5",
        pptPage: 55,
        slidePages: [45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55],
        pageNotes: {
          "45": "第五节过渡页：《悬架对汽车操纵稳定性的影响》。",
          "46": "车轮总侧偏角三大来源汇总：弹性侧偏角（载荷转移＋外倾变化）＋ 侧倾转向角（杆系刚体运动）＋ 变形转向角（衬套杆件弹性柔度）。",
          "47": "车身侧倾轴线（前后侧倾中心 Om1、Om2 连线）与侧倾中心概念（悬架导向机构决定，绝不是车身质心！）。",
          "48": "图解法求单横臂与双横臂独立悬架侧倾中心（利用“三心定理”与可逆原理）；一般轿车前侧倾中心高 0–14 cm、后 0–40 cm。",
          "49": "悬架线刚度 Kl（N/m）与侧倾角刚度 Kφr = dT/dφr（N·m/rad）；非独立螺旋弹簧悬架 Kl = 2ks。",
          "50": "独立悬架等效弹簧思想：单侧垂直弹性力来自弹簧垂向分力＋导向杆系约束反力，等效为竖直立在轮胎接地点的“等效弹簧”。",
          "51": "单横臂独立悬架线刚度杠杆法推导：轮端位移 Δst、弹簧位移 Δss = (m/n)Δst，推出整轴线刚度 Kl = 2ks·(m/n)²（注意位移传动比的平方！）。",
          "52": "虚位移原理（更普适！）推导任意独立悬架线刚度：Kl = 2ks·(δss/δst)²。",
          "53": "由等效弹簧推出悬架侧倾角刚度核心式：Kφr = (1/4)Kl·B² = (1/2)kw·B²（对非独立 =(1/2)ksB²，对独立 =(1/2)ks·(δss/δst)²·B²）；轿车前 300–1200、后 180–700 N·m/(°)。",
          "54": "车身侧倾角 φr = Mφr / ΣKφr：分母 ΣKφr 为前悬架＋后悬架＋横向稳定杆的侧倾角刚度之和；分子 Mφr 由三大侧倾力矩组成！",
          "55": "绝对必背送分题神页（老师 11/30 65:12 原音强调！）：详细给出三大侧倾力矩表达式与力臂——① 悬挂质量离心力矩 MφrI = Fsy·h；② 侧倾后悬挂质量重力矩 MφrII = Gs·e ≈ Gs·h·φr；③ 独立悬架非悬挂质量离心力矩 MφrIII = -Fuy·(h0 - r)！"
        },
        plainHtml: String.raw`
          <p>二自由度模型把车压成一块贴地铁板，可真车拐弯时车身是会歪的（<strong>侧倾</strong>）！这一组 11 页回答两个核心问题：<strong>车身绕哪根轴歪？歪多大角度 $\phi_r$？</strong></p>
          <p><strong>一、等效弹簧与侧倾角刚度（记住“位移比平方”和“轮距平方”）：</strong><br/>独立悬架的螺旋弹簧一般斜着装在摆臂中间，离轮心有一段杠杆比 $\mu = \delta s_s / \delta s_t$（例如单横臂里的 $m/n$）。你按能量守恒（虚功原理 $\frac{1}{2}k_w \Delta s_t^2 = \frac{1}{2}k_s \Delta s_s^2$）一秒就能推出单轮等效刚度 <strong>$k_w = k_s \mu^2$</strong>，整轴垂向线刚度 $K_l = 2k_w$。当车身绕中线侧倾微小角度 $\mathrm{d}\phi_r$ 时，左右两只等效弹簧分别拉压 $\pm\frac{B}{2}\mathrm{d}\phi_r$，产生的回正力矩为 $2 \cdot (k_w \frac{B}{2}\mathrm{d}\phi_r) \cdot \frac{B}{2} = \frac{1}{2}k_w B^2\mathrm{d}\phi_r$ → 一秒推出 <strong>$K_{\phi r} = \dfrac{1}{4}K_l B^2 = \dfrac{1}{2}k_w B^2$</strong>！</p>
          <p><strong>二、老师 11/30 65:12 点名“送分题”：稳态圆周行驶时，拧着车身往外歪的【三种侧倾力矩】（p.54–55，逐字背熟！）：</strong></p>
          <ol>
            <li><strong>① 悬挂质量（簧上质量）离心力引起的侧倾力矩 $M_{\phi r\text{I}}$</strong>：<br/>转弯时簧上质量（车身等）被离心力 $F_{sy} = m_s \dfrac{u^2}{R}$ 往弯外甩，它作用在簧上质心，到侧倾轴线的垂直力臂为 $h \approx h_s - \dfrac{h_1 b_s + h_2 a_s}{L}$，所以 <strong>$M_{\phi r\text{I}} = F_{sy} h$</strong>（主力！）。</li>
            <li><strong>② 车身侧倾后，悬挂质量重力引起的附加侧倾力矩 $M_{\phi r\text{II}}$</strong>：<br/>车身一旦歪了个角度 $\phi_r$，原本正对着侧倾轴线的车身重心也跟着往弯外偏出了水平距离 $e \approx h\phi_r$！重力 $G_s$ 顺势往外一坠，火上浇油产生附加侧倾力矩 <strong>$M_{\phi r\text{II}} = G_s e \approx G_s h \phi_r$</strong>！</li>
            <li><strong>③ 独立悬架中，非悬挂质量（簧下质量）离心力引起的侧倾力矩 $M_{\phi r\text{III}}$</strong>：<br/>车轮与摆臂（非悬挂质量 $m_u$）质心离地高为 $r$，而独立悬架侧倾中心离地高为 $h_0$；当 $h_0 > r$ 时，非悬挂离心力 $F_{uy} = m_u\frac{u^2}{R}$ 在侧倾中心下方往外拉，反而产生一个<strong>反向（扶正）</strong>的力矩：<strong>$M_{\phi r\text{III}} = -F_{uy}(h_0 - r)$</strong>！（若是 $h_0 < r$ 则变正助推侧倾）。</li>
          </ol>
        `,
        methodHtml: String.raw`
          <p><strong>线刚度、侧倾角刚度与稳态侧倾角完整公式链（p.51–55）：</strong></p>
          <p>$$K_l = 2 k_s \left(\frac{\delta s_s}{\delta s_t}\right)^2, \qquad K_{\phi r} = \frac{1}{4}K_l B^2 = \frac{1}{2}k_s \left(\frac{\delta s_s}{\delta s_t}\right)^2 B^2$$</p>
          <p>$$M_{\phi r} = \underbrace{F_{sy} h}_{M_{\phi r\text{I}}} + \underbrace{G_s h \phi_r}_{M_{\phi r\text{II}}} \underbrace{- F_{uy}(h_0 - r)}_{M_{\phi r\text{III}}}, \qquad \phi_r = \frac{M_{\phi r}}{\sum K_{\phi r}} = \frac{F_{sy} h - F_{uy}(h_0 - r)}{\sum K_{\phi r} - G_s h}$$</p>
          <p><strong>其中分母 $\sum K_{\phi r} = K_{\phi f} + K_{\phi r\text{后}} + K_{\phi\text{稳定杆}}$</strong>（前悬架＋后悬架＋横向防倾杆的侧倾角刚度之和）。</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>三种侧倾力矩一个都不能漏！</strong>：答题时必须把 ① 悬挂离心力矩、② 侧倾后悬挂重力矩、③ 独立悬架非悬挂离心力矩的名称、表达式、每个力臂（$h, e\approx h\phi_r, h_0-r$）和第三项的负号写全！</li>
            <li><strong>解 $\phi_r$ 时别把 $M_{\phi r\text{II}} = G_s h \phi_r$ 当成与 $\phi_r$ 无关的常数</strong>：精确反解侧倾角时需把含 $\phi_r$ 项移到等号同侧，分母变成 $\sum K_{\phi r} - G_s h$。</li>
            <li><strong>区分“侧倾力矩”（分子，外载激励）与“侧倾角刚度”（分母，悬架弹簧+防倾杆抵抗能力）</strong>：考题问三项侧倾力矩时，千万别错答成“前悬、后悬、稳定杆”！</li>
            <li><strong>角刚度单位切勿混代</strong>：工程常报 $\mathrm{N\cdot m/(^\circ)}$，代入弧度制公式 $\phi_r\,(\mathrm{rad})$ 前必须乘以 $57.3$ 换算成 $\mathrm{N\cdot m/rad}$！</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-11-30 65:12 前后",
            tag: "明确点名送分题（附课堂原音）",
            text: "老师原话明确强调：汽车稳态圆周行驶时作用于车身的三种侧倾力矩（p.54–55）一定要会，考到属于送分题！要答全三项来源、公式与对应力臂。",
            audio: "../核对资料/1952501_3896-3930.mp3"
          }
        ],
        figures: [
          { src: "assets/slides/ch5_p048.jpg", caption: "第五章 p.48 图解法确定独立悬架侧倾中心" },
          { src: "assets/slides/ch5_p053.jpg", caption: "第五章 p.53 悬架侧倾角刚度公式" },
          { src: "assets/slides/ch5_p054.jpg", caption: "第五章 p.54 稳态侧倾角与三大侧倾力矩总览" },
          { src: "assets/slides/ch5_p055.jpg", caption: "第五章 p.55 三种侧倾力矩详细表达式与受力图" }
        ],
        quizIds: ["q5-2"]
      },
      {
        id: "t-5-loadcamber",
        title: "左右载荷重新分配与悬架侧倾外倾变化对稳态转向的影响",
        priority: "must",
        pages: "第五章 p.56–62",
        pptDeck: "ch5",
        pptPage: 58,
        slidePages: [56, 57, 58, 59, 60, 61, 62],
        pageNotes: {
          "56": "载荷转移影响链条：转弯侧倾 → 左右轮垂向载荷一增一减（±ΔW）→ 轮胎非线性导致整轴侧偏特性改变 → 影响稳态转向！",
          "57": "前后轴左右垂向载荷转移量 ΔFz1、ΔFz2 力学模型推导（注：后轴式第二行原页误印 bs/L，按上式 Fs2y 应为 as/L！）。",
          "58": "核心曲线页！因侧偏刚度—载荷曲线上凸非线性，左右转移 ±ΔW 后平均侧偏刚度 k0' < k0（整轴变“软”、侧偏角 α > α0）→ 前轴转移大趋于不足转向，后轴转移大趋于过多转向！",
          "59": "外倾角变化万能口诀（老师 12/02 重点总结！）：α = FY/k - (γ·kγ)/k → 车轮外倾倾斜方向与地面侧向反力方向一致时，|α| 减小；相反时，|α| 增大！",
          "60": "双横臂悬架外倾分析（假想车厢不动、转地面 φr 再一起回转）：上下平行等长双横臂车轮随车身一起外倒（与侧向反力反向→|α|↑）；上短下长则外侧轮大体保持垂直地面！",
          "61": "单横臂（摆臂式）独立悬架：小侧向加速度时内倒与侧向反力同向（|α|↓），大侧向加速度时把车屁股顶起来发生“举升”现象，内轮离地、外轮侧偏暴增失稳！",
          "62": "非独立悬架（整体桥始终垂直地面保抓地）、单纵臂（同平行等长双横臂，增大 |α|）及侧倾外倾系数 ∂γ/∂φr（单位 (°)/(°)）。"
        },
        plainHtml: String.raw`
          <p><strong>一、赛车调教的终极绝招——防倾杆调前后载荷转移！（p.56–58）</strong></p>
          <p>第一章 p.39 我们埋下的伏笔现在正式收网了！因为轮胎的侧偏刚度随垂向载荷呈<strong>上凸非线性曲线</strong>，一根车轴如果左右均分承受 $W_0$ 和 $W_0$，平均侧偏刚度是 $k_0$；一旦转弯发生载荷转移变成 $W_0 - \Delta W$ 和 $W_0 + \Delta W$，外轮增载赚来的刚度<strong>抵不上</strong>内轮减载亏掉的刚度，整根车轴的平均侧偏刚度必然下跌（$k_0' < k_0$），为了扛住同样的侧向力，这根轴的侧偏角 $\alpha$ 必然<strong>增大</strong>！</p>
          <p>于是立刻推出<strong>工程改车黄金铁律</strong>：</p>
          <ul>
            <li><strong>加粗前防倾杆 / 加硬前悬侧倾刚度</strong> → 前轴抢走更多侧倾力矩 → <strong>前轴左右载荷转移增大</strong> → 前轴侧偏角 $|\alpha_1|$ 变大 → 整车趋于<strong>不足转向（更稳、更推头）</strong>！</li>
            <li><strong>加粗后防倾杆 / 加硬后悬侧倾刚度</strong> → 后轴载荷转移增大 → 后轴侧偏角 $|\alpha_2|$ 变大 → 整车趋于<strong>过多转向（车尾更活泼、甚至易甩尾）</strong>！</li>
          </ul>
          <p><strong>二、悬架外倾变化一句话无敌口诀（老师 12/02 09:00 强调，p.59–62）：</strong><br/>转弯时地面给轮胎一个<strong>指向弯心</strong>的侧向反力 $F_Y$。如果车轮跟着悬架歪斜时：</p>
          <ul>
            <li><strong>车轮上半部向弯心倾斜（与 $F_Y$ 同向，就像骑摩托车压弯！）</strong>：外倾侧向力顺着帮了忙，轮胎不用侧偏那么狠就能拐过去 → <strong>侧偏角 $|\alpha|$ 减小</strong>！</li>
            <li><strong>车轮上半部向弯外倾斜（与 $F_Y$ 反向，跟着车身往外倒）</strong>：外倾侧向力帮了倒忙，轮胎必须侧偏得更狠才能抵消 → <strong>侧偏角 $|\alpha|$ 增大</strong>！（这就是为什么普通双横臂必须做成<strong>上短下长</strong>不等长臂，抑制车轮随车身外倒！）</li>
          </ul>
        `,
        methodHtml: String.raw`
          <table class="nice-table">
            <thead><tr><th>悬架形式</th><th>转弯侧倾时外侧轮相对地面姿态</th><th>对侧偏角 $|\alpha|$ 影响</th></tr></thead>
            <tbody>
              <tr><td>上下平行等长双横臂 / 单纵臂</td><td>随车身等角向弯外倾倒（与 $F_Y$ 反向）</td><td>$|\alpha|$ <strong>增大</strong>（装前轴增不足转向）</td></tr>
              <tr><td><strong>上短下长不等长双横臂</strong></td><td>外侧轮大体保持与地面垂直</td><td>充分保持侧向附着特性（现代轿车/跑车前悬主流）</td></tr>
              <tr><td>非独立悬架（整体桥）</td><td>车轮相对地面保持垂直</td><td>保持侧向附着特性</td></tr>
              <tr><td>单横臂（摆臂式）</td><td>小 $a_y$ 向弯内倾（同向）；大 $a_y$ 产生严重“举升”</td><td>小 $a_y$ 减 $|\alpha|$；大 $a_y$ 内轮离地、外轮剧增失稳</td></tr>
            </tbody>
          </table>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>原课件 p.57 印刷小笔误</strong>：p.57 下方后轴载荷转移式 $\Delta F_{z2l} B_2$ 第一项误印成 <code>Fsy·(bs/L)·h2</code>，按该页上方 $F_{s2y} = F_{sy}(a_s/L)$，实际应为 <strong>$F_{sy}\dfrac{a_s}{L} h_2$</strong>！</li>
            <li><strong>别搞反装前轴还是装后轴的效果</strong>：某一效应使<strong>前轴</strong> $|\alpha_1|\uparrow$ → 增加<strong>不足转向</strong>；同一效应如果装在<strong>后轴</strong>使 $|\alpha_2|\uparrow$ → 增加<strong>过多转向</strong>！看清是前悬还是后悬再下结论！</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch5_p058.jpg", caption: "第五章 p.58 左右载荷转移降低平均侧偏刚度 k0'<k0" },
          { src: "assets/slides/ch5_p059.jpg", caption: "第五章 p.59 车轮外倾方向与侧偏角增减口诀" },
          { src: "assets/slides/ch5_p060.jpg", caption: "第五章 p.60 平行等长 vs 上短下长双横臂外倾图解" },
          { src: "assets/slides/ch5_p061.jpg", caption: "第五章 p.61 单横臂大侧向加速度“举升”现象" }
        ]
      },
      {
        id: "t-5-steercomp",
        title: "侧倾转向、独立悬架前束曲线判轴（往年考过！）与变形转向",
        priority: "must",
        pages: "第五章 p.63–67",
        pptDeck: "ch5",
        pptPage: 64,
        slidePages: [63, 64, 65, 66, 67],
        pageNotes: {
          "63": "侧倾转向概念与非独立悬架后轴“轴转向”（运动学侧偏）：后轴若随侧倾顺着转弯方向偏转（与原转向同向）→ 趋于不足转向；反向偏转 → 趋于过多转向。",
          "64": "超高含金量真题页（老师 12/02 52:32–57:55 明确说以前考过！）：独立悬架压缩/复原—前束变化曲线判轴！左倾曲线（双横臂：压减小、复增大）→ 装前轴增不足转向；右倾曲线（斜置单臂：压增大）→ 装后轴抑过多转向；近竖直（多杆）→ 直线稳定！",
          "65": "变形转向概念（衬套/杆件弹性柔度效应，区别于刚体运动学的侧倾转向）与侧向力变形转向系数 δc = (∂δ/∂Fy)·(Fy/1000)，单位 (°)/kN。",
          "66": "回正力矩变形转向 δa = (∂δ/∂T)·(1/100)·α·Na，单位 (°)/(100 N·m)（勘误：页底两行误印“侧向力变形转向系数”，实为回正力矩变形转向系数！）；回正力矩恒存在，前增不足、后减不足、总体趋不足。",
          "67": "侧向力变形外倾系数 γc = (∂γ/∂Fy)·(Fy/1000)，单位 (°)/kN（独立悬架在侧向力下弹性变形产生附加外倾角）。"
        },
        plainHtml: String.raw`
          <p><strong>【重磅预警】p.64 这张“独立悬架前束变化曲线图”，老师在 12 月 2 日课上直接点明：往年期末考试考过！复习过的轻松满分，没看懂的一分拿不到！下面用“万能四步法”带你 60 秒永久拿下：</strong></p>
          <p>先搞懂横纵坐标在说什么：<strong>纵轴向上 = 车轮向上跳动（压缩行程，即转弯时的外侧轮！）</strong>，<strong>纵轴向下 = 车轮向下拉长（复原行程，即转弯时的内侧轮！）</strong>；<strong>横轴向右 = 正前束增大（车轮前端往车厢中线里扣！）</strong>，<strong>横轴向左 = 前束减小/负前束（车轮前端往车外撇！）</strong>。</p>
          <p><strong>实战演练——假设汽车正在【向右转弯】</strong>（此时<strong>左侧是外侧轮→压缩</strong>，<strong>右侧是内侧轮→复原</strong>）：</p>
          <ol>
            <li><strong>看黑色左倾曲线（双横臂式独立前悬）</strong>：
              <ul>
                <li>外侧（左轮，压缩向上走）→ 曲线往<strong>左</strong>偏 → <strong>前束减小</strong> → 左轮前端往<strong>左</strong>（车外）撇！</li>
                <li>内侧（右轮，复原向下走）→ 曲线往<strong>右</strong>偏 → <strong>前束增大</strong> → 右轮前端也往<strong>左</strong>（车内）扣！</li>
                <li>神奇发生：<strong>左、右两只轮子竟然齐刷刷同时往【左】转（与原本的右转弯方向相反！）</strong>——相当于偷偷帮你回了一点方向！这种“反向附加转角”如果装在<strong>前轴</strong>，就会温和地减弱转向、<strong>增加不足转向（完美！）</strong>；如果误装到后轴，后轮反向转反而会加剧甩尾（过多转向）！</li>
              </ul>
            </li>
            <li><strong>看红色右倾曲线（斜置单臂式独立后悬）</strong>：
              <ul>
                <li>外侧（左轮，压缩向上走）→ 曲线往<strong>右</strong>偏 → <strong>前束增大</strong> → 左轮前端往<strong>右</strong>（车内）扣！</li>
                <li>内侧（右轮，复原向下走）→ 曲线几乎竖直不变；</li>
                <li>合力效果：整根车轴产生向<strong>右</strong>（与原本右转弯<strong>同向</strong>！）的附加转角！装在<strong>后轴</strong>上，后轮跟着前轮同向微转（类似高速同相四轮转向），立刻稳住车尾、<strong>抑制过多转向（增加不足转向）</strong>！</li>
              </ul>
            </li>
            <li><strong>看蓝色近竖直曲线（多杆式独立后悬）</strong>：无论过坑压缩还是复原，前束几乎不动，保证极佳的<strong>直线行驶稳定性</strong>！</li>
          </ol>
          <p><strong>再花 10 秒理清 p.65–67 的“变形转向”与“变形外倾”</strong>：上面说的侧倾外倾和侧倾转向，就算把连杆当成绝对刚硬的钢铁也会发生（刚体运动学）；而真实汽车连杆铰链里塞了橡胶衬套、转向拉杆也有弹性，在侧向力 $F_y$ 和回正力矩 $T_z$ 的硬拽下会“被掰弯一点”，由此多出来的转角和外倾角就叫<strong>变形转向</strong>（分侧向力变形转向 $\delta_c$ 与回正力矩变形转向 $\delta_a$）和<strong>变形外倾</strong>（$\gamma_c$）！记住：回正力矩始终试图掰回前轮，因此它在前轴<strong>增加不足转向</strong>，整车总体也趋于不足转向。</p>
        `,
        methodHtml: String.raw`
          <p><strong>p.64 前束曲线判轴 4 步满分答题套路（直接背下来考场照套！）：</strong></p>
          <ol>
            <li><strong>定转向与内外轮</strong>：画整车俯视图，设汽车向<strong>右</strong>（或左）转弯 → 标明<strong>外侧轮处于压缩行程、内侧轮处于复原行程</strong>；</li>
            <li><strong>读曲线定单轮前束增减</strong>：上移压缩看曲线左右偏（右偏＝前束增大/前端内扣，左偏＝前束减小/前端外撇）；下移复原同理读出；</li>
            <li><strong>统一到整车坐标系画偏转箭头</strong>：把左右轮的“内扣/外撇”翻译成全车统一的“向左偏/向右偏”，判断合成附加转角与原转向<strong>同向</strong>还是<strong>反向</strong>；</li>
            <li><strong>按增不足转向原则定装轴</strong>：<strong>等效转角差 $\delta_{\text{前}}-\delta_{\text{后}}$ 减小即增加不足转向</strong> → 与原转向<strong>反向</strong>的曲线装<strong>前轴</strong>（双横臂）；与原转向<strong>同向</strong>的曲线装<strong>后轴</strong>（斜置单臂）！</li>
          </ol>
          <p><strong>变形系数三公式（注意单位分母！p.65–67）：</strong></p>
          <p>$$\delta_c = \frac{\partial\delta}{\partial F_y}\cdot\frac{F_y}{1000}\;\big[(\circ)/\mathrm{kN}\big], \qquad \delta_a = \frac{\partial\delta}{\partial T}\cdot\frac{1}{100}\alpha N_a\;\big[(\circ)/(100\,\mathrm{N\cdot m})\big], \qquad \gamma_c = \frac{\partial\gamma}{\partial F_y}\cdot\frac{F_y}{1000}\;\big[(\circ)/\mathrm{kN}\big]$$</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>p.64 千万别凭感觉猜！一定画两只轮子标箭头！</strong>：同一轮“前束增大”在左轮是往右转、在右轮是往左转！不画俯视图极易搞错方向！</li>
            <li><strong>原课件 p.66 明显印刷勘误！</strong>：p.66 标题和公式明明讲的是<strong>回正力矩变形转向系数 $\partial\delta/\partial T$</strong>，单位也是 $(\circ)/(100\,\mathrm{N\cdot m})$，但最底部两行文字错印成了“前悬/后悬<strong>侧向力</strong>变形转向系数”——千万别被误导！</li>
            <li><strong>区分“侧倾转向（运动学刚体）”与“变形转向（衬套/杆件弹性柔度）”</strong>：前者由悬架跳动几何决定，后者由外力/力矩压弯弹性元件引起。</li>
          </ul>
        `,
        teacher: [
          {
            time: "2026-12-02 52:32–57:55",
            tag: "明确点名往年考过！",
            text: "老师原话明确指出 p.64 独立悬架前束变化曲线判轴问题以前考试考过，复习过的都会、没复习的一分拿不到！务必按压缩/复原行程读懂前束变化并能准确判定装前轴还是后轴。"
          }
        ],
        figures: [
          { src: "assets/slides/ch5_p063.jpg", caption: "第五章 p.63 非独立悬架后轴侧倾轴转向" },
          { src: "assets/slides/ch5_p064.jpg", caption: "第五章 p.64 独立悬架前束变化曲线判轴（往年考过！）" },
          { src: "assets/slides/ch5_p066.jpg", caption: "第五章 p.66 回正力矩变形转向系数（注意页底文字勘误）" }
        ],
        quizIds: ["q5-3"]
      }
    ]
  },
  {
    id: "sec-5-5",
    chapter: "ch5",
    shortTitle: "5.5 汽车的准静态侧翻",
    title: "第五章 5.5 刚性汽车与带悬架汽车的准静态侧翻阈值",
    summary: "掌握曲线侧翻与绊倒侧翻分类、高速公路弯道横坡设计原理、刚体与带悬架侧翻阈值公式推导，以及“先侧滑还是先侧翻”的实战判别。",
    pptLabel: "5 汽车的操纵稳定性.pdf（p.68–72）",
    replayLabel: "12/02 65:00–85:00",
    defaultDeck: "ch5",
    defaultPage: 70,
    topics: [
      {
        id: "t-5-rollover",
        title: "侧翻分类、刚体与带悬架准静态侧翻阈值及“先滑还是先翻”",
        priority: "must",
        pages: "第五章 p.68–72",
        pptDeck: "ch5",
        pptPage: 70,
        slidePages: [68, 69, 70, 71, 72],
        pageNotes: {
          "68": "第六节过渡页：《汽车的侧翻》。",
          "69": "侧翻定义（绕纵轴 x 转 ≥90° 车身触地）与两大分类：① 曲线引起的侧翻（maneuver induced）；② 绊倒侧翻（tripped rollover，侧滑撞路缘绊翻）。",
          "70": "必背刚体侧翻推导：在向弯心倾斜的小横坡 β 上对外侧轮胎接地点取矩，得 ay/g = (1/2 - Fzi/(mg))(B/hg) + β；内外均载即高速弯道坡角原理 β = ay/g；内轮离地 Fzi=0 得刚体侧翻阈值 ay/g = B/(2hg) + β！",
          "71": "各车型平路刚体侧翻阈值对照表（ay/g = B/(2hg)）：跑车 1.2–1.7g、轿车 1.1–1.6g（极难直接拐弯翻车，先侧滑！）、重型货车仅 0.4–0.6g（重心极高极易弯道侧翻！）。",
          "72": "带悬架汽车准静态侧翻推导：车身外侧倾导致质心向外平移 φ(hg-hr)，引入侧倾率 Rφ（φ = Rφ·ay/g），平路侧翻阈值降至 [B/(2hg)] · 1 / [1 + Rφ(1 - hr/hg)]，且杆系变形使有效轮距 B 缩小也会进一步降低阈值！"
        },
        plainHtml: String.raw`
          <p><strong>跑车在柏油路上狂飙拐急弯几乎永远不会“直接拐翻”，只会“横着侧滑出去”；而拉满货的高大重卡稍微快一点过匝道就一头翻进沟里——凭什么差这么多？一个极其干净的力矩平衡就全说明白了！（p.70–72）</strong></p>
          <p>站在车尾看这辆刚体汽车往左转弯：离心力 $m a_y$ 捏着高为 $h_g$ 的质心往右推（想把车向右掀翻），重力 $mg$ 捏着距外侧车轮半个轮距 $B/2$ 的质心往下压（拼命按住车不让翻）。什么时候车开始翻？——<strong>内侧车轮刚刚抬起离开地面那一瞬间（$F_{zi} = 0$）</strong>！对外侧轮接地点列个杠杆平衡：$m a_y h_g = mg\dfrac{B}{2}$，两边消掉 $mg$，瞬间诞生全书最优雅的公式之一：</p>
          <p style="text-align:center;">$$\text{平路刚体侧翻阈值：}\quad \frac{a_y}{g} = \frac{B}{2 h_g}$$</p>
          <ul>
            <li><strong>和路面附着系数 $\varphi$ 比大小，一秒判“先侧滑还是先侧翻”！</strong>：
              <ul>
                <li>普通轿车宽而矮，$B/(2h_g) \approx 1.2\sim 1.6$，远大于普通干燥柏油路附着系数 $\varphi \approx 0.8\sim 0.9$ → 侧向加速度刚冲到 $0.8g$ 轮胎就抓不住地<strong>先侧滑</strong>了，根本攒不到 $1.3g$ 去翻车！（但注意：如果侧滑出去撞上了马路牙子或排水沟，还是会被硬生生撬翻——那就是<strong>绊倒侧翻</strong>！）。</li>
                <li>重型货车质心高得吓人，$B/(2h_g)$ 只有 $0.4\sim 0.6 < \varphi$ → 轮胎还死死咬着路面没滑，车子就已经先翘轮<strong>曲线侧翻</strong>了！</li>
              </ul>
            </li>
            <li><strong>为什么装了软悬架以后，车子变得更容易翻了？（p.72）</strong>：车身往弯外一歪，质心跟着往外侧轮胎挪近了一段距离 $\phi(h_g - h_r)$，重力扶正力臂从 $B/2$ 缩水成了 $B/2 - \phi(h_g - h_r)$，同时悬架变形还可能让有效轮距 $B$ 略微缩窄，所以带悬架的侧翻阈值必然<strong>低于</strong>刚体值 $B/(2h_g)$！</li>
          </ul>
        `,
        methodHtml: String.raw`
          <p><strong>准静态侧翻核心三公式（p.70、72）：</strong></p>
          <p>$$\text{刚体（含向弯心小横坡 }\beta\text{）：}\quad \frac{a_y}{g} = \left(\frac{1}{2} - \frac{F_{zi}}{mg}\right)\frac{B}{h_g} + \beta \;\xrightarrow{F_{zi}=0}\; \frac{a_y}{g} = \frac{B}{2 h_g} + \beta$$</p>
          <p>$$\text{高速公路弯道无侧向载荷转移横坡原理（令 }F_{zi}=\frac{1}{2}mg\text{）：}\quad \beta = \frac{a_y}{g}$$</p>
          <p>$$\text{带悬架平路（}\beta=0,\; \phi = R_\phi\frac{a_y}{g}\text{）：}\quad \frac{a_y}{g} = \frac{B}{2 h_g}\cdot\frac{1}{1 + R_\phi\left(1 - \dfrac{h_r}{h_g}\right)}$$</p>
          <p><strong>判别口诀</strong>：比较侧翻阈值 $(a_y/g)_{\text{翻}}$ 与地面侧向附着系数 $\varphi$——若 $(a_y/g)_{\text{翻}} > \varphi$ 则<strong>先侧滑</strong>；若 $(a_y/g)_{\text{翻}} < \varphi$ 则<strong>先发生曲线侧翻</strong>！</p>
        `,
        trapsHtml: String.raw`
          <ul>
            <li><strong>此处的 $\beta$ 是道路侧向坡道角（弧度）</strong>，切勿和前面质心侧偏角混淆！若道路往弯<strong>外</strong>倾斜（反超高横坡），$\beta$ 取<strong>负值</strong>，侧翻阈值会大幅暴跌！</li>
            <li><strong>“不会曲线侧翻” ≠ “绝对不会翻车”</strong>：轿车虽大概率先侧滑，但高速侧滑撞上路缘石仍会触发<strong>绊倒侧翻</strong>，答应用题时顺带点出这一句极其显专业！</li>
            <li><strong>带悬架公式中 $h_r$ 的作用</strong>：提高侧倾中心高度 $h_r$（缩小 $h_g - h_r$）、减小侧倾率 $R_\phi$（加硬悬架防倾杆），都能减少质心外移、提高带悬架侧翻阈值！</li>
          </ul>
        `,
        figures: [
          { src: "assets/slides/ch5_p069.jpg", caption: "第五章 p.69 曲线侧翻与绊倒侧翻" },
          { src: "assets/slides/ch5_p070.jpg", caption: "第五章 p.70 刚性汽车准静态侧翻受力与横坡公式" },
          { src: "assets/slides/ch5_p071.jpg", caption: "第五章 p.71 各车型刚体侧翻阈值参考表" },
          { src: "assets/slides/ch5_p072.jpg", caption: "第五章 p.72 带悬架汽车准静态侧翻阈值公式" }
        ],
        quizIds: ["q5-4"]
      }
    ]
  }
);
