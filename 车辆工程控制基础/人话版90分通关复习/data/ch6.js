(function () {
  const R = String.raw;
  window.CTRL_DATA.sections.push(
    {
      id: "sec-6-1",
      chapter: "ch6",
      shortTitle: "6.1 校正形式与三频段整形",
      title: "第六章（1）· 系统综合本质、四种校正形式与频响整形方法（投影 p.1–48）",
      summary: "对应第 21 讲前半，说明“为什么单调 K 救不了系统”，对比图 6-1 四种校正形式（串联/反馈/顺馈/前馈）的物理限制，再掌握理想三频段定量标准与综合法 / 分析法设计路径",
      pptLabel: "第六章课堂投影.pdf（p.1–48）",
      replayLabel: "第 21 讲前半（2026-12-09 00:00–69:50）",
      defaultDeck: "ch6",
      defaultPage: 19,
      topics: [
        {
          id: "t-61-essence-structures",
          title: "校正本质（零极点＋频响整形）& 四种校正形式对比（图 6-1）",
          priority: "must",
          pages: "第六章投影 p.5–28",
          pptDeck: "ch6",
          pptPage: 19,
          slidePages: [5, 8, 11, 13, 19, 21],
          plainHtml: R`<p><strong>综合与校正的含义：</strong>前五章是在给已有的系统“体检”（建模＋算指标），发现它不稳、太慢或者精度不够；第六章就是给它“开药方”。其中<strong>被控对象、执行机构、检测传感器</strong>一旦定型就属于<strong>不可变部分</strong>，真正能动手改的<strong>可变部分</strong>就是<strong>放大器与校正装置</strong>（现代车控里通常是一段运行在 ECU 里的控制程序代码）。</p>
          <p><strong>为什么不能光靠拧放大倍数 $K$ 解决？</strong>调小 $K$ 虽然能让相位裕度 $\gamma\uparrow$，但同时会把低频压低（稳态误差 $e_{ss}\uparrow$）并把 $\omega_c$ 左移（响应变慢↓）——<strong>鱼与熊掌不可兼得。</strong>所以必须引入带零极点的校正装置，从两个等价视角改造系统：</p>
          <ul>
            <li><strong>视角 1（时域/复频域）</strong>：引入新的零极点，重新配置闭环极点位置（如在坏极点旁配零点削弱振荡分量）；</li>
            <li><strong>视角 2（频域，本章主线）</strong>：对<strong>开环 Bode 图的高、中、低三频段做“整形”</strong>，把它捏成理想形状。</li>
          </ul>`,
          teacher: [
            {
              time: "第21讲 00:33–06:40",
              tag: "第六章考试主攻范围：重串联 & 复合，反馈略讲",
              text: R`老师说明：“第六章是本课程最后一章，<strong>重点讲串联校正和复合校正</strong>；反馈校正因为整个反馈控制课程本身就是反馈，本章<strong>一带而过、不再详细展开</strong>。”`
            },
            {
              time: "第21讲 38:00–38:32",
              tag: "工程无唯一解 ≠ 考试无标准答案。（含录音）",
              text: R`“理论上系统校正没有唯一答案，工程上达到指标即可；<strong>但这不是说我们考试没有标准答案，考试题目还是有标准答案的。</strong>”`,
              audio: "../核对资料/1951788_2280-2312.mp3"
            },
            {
              time: "第21讲 27:30–46:30",
              tag: "四大工程主要限制：低能量端 / 负载效应 / 局部反馈点 / 扰动可测",
              text: R`① <strong>串联校正</strong>要放在<strong>能量低的纯信号端</strong>（放执行器后功率损耗太大），且串联连接必须注意<strong>负载效应</strong>；② <strong>反馈校正</strong>看着公式完美，但实操有两大主要限制：一是密闭对象的内部局部反馈点常找不到，二是 $1/G_c$ 可能分子阶次高于分母出现<strong>纯微分（物理不可实现、信号突变会饱和）</strong>；③ <strong>前馈复合校正</strong>前提条件是<strong>扰动必须可测</strong>。`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>校正形式（图 6-1）</th><th>装在哪里</th><th>核心优势</th><th>工程限制 / 考试高频问法</th></tr></thead>
            <tbody>
              <tr><td><strong>(a) 串联校正</strong><br/>（本章重点）</td><td>前向通道低能量信号端</td><td>设计简单、易做信号变换（如 PID）；<strong>Bode 图直接相加。</strong></td><td>注意前后级<strong>负载效应</strong>；需放在低功率信号端。</td></tr>
              <tr><td><strong>(b) 反馈校正</strong><br/>（作了解）</td><td>系统内部局部反馈回路</td><td>削弱原对象参数波动/非线性影响，元件少</td><td>① 密封对象<strong>内部反馈点难引出</strong>；② 倒数可能含纯微分<strong>物理不可实现</strong>。</td></tr>
              <tr><td><strong>(c) 按给定顺馈复合</strong></td><td>给定输入端顺馈＋前向串联</td><td>理论上可无差跟踪任意输入信号</td><td>需引入较高阶微分，易受噪声与饱和限制。</td></tr>
              <tr><td><strong>(d) 按扰动前馈复合</strong></td><td>扰动测量点前馈＋前向串联</td><td><strong>前馈管稳态精度、串联管动态性能，可分开独立设计。</strong></td><td>前提条件：<strong>外部扰动必须可测量。</strong>（联系第三章 3.6 复合控制大题）</td></tr>
            </tbody>
          </table>`,
          trapsHtml: R`<ul>
            <li><strong>别把串联校正画在被控对象后面</strong>：从纯数学乘积 $G_c G_0 = G_0 G_c$ 好像一样，但物理上绝对不行——对象出口已是高功率/机械量，校正网络必须放在前向通道低能量纯信号端。</li>
            <li><strong>复合校正的分工别答反</strong>：<strong>前馈/顺馈通路</strong>负责把<strong>稳态误差压到 0（管稳态精度）</strong>；<strong>前向串联通路</strong>负责调节<strong>阻尼、超调与稳定裕度（管动态性能）</strong>，两者互不干扰、可分开设计。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch6_p005.jpg", caption: "第六章投影 p.5 不可变部分 vs 可变部分 & 校正的两大本质" },
            { src: "assets/slides/ch6_p008.jpg", caption: "第六章投影 p.8 单纯调小增益 K 的矛盾（γ↑ 但稳态误差↑、速度↓）" },
            { src: "assets/slides/ch6_p019.jpg", caption: "第六章投影 p.19 图 6-1 四种典型校正形式结构框图" },
            { src: "assets/slides/ch6_p021.jpg", caption: "第六章投影 p.21 串联 / 反馈 / 复合校正优缺点官方汇总" }
          ],
          quizIds: ["q-ch6-01"]
        },
        {
          id: "t-61-threeband-methods",
          title: "为什么用频率响应法？理想三频段定量标准 ＋ 综合法 vs 分析法",
          priority: "high",
          pages: "第六章投影 p.29–48",
          pptDeck: "ch6",
          pptPage: 36,
          slidePages: [29, 31, 33, 36, 43, 44],
          plainHtml: R`<p><strong>为什么第六章不用时域解微分方程做设计，而全用开环 Bode 图（频率响应法）？</strong>四个原因：① 低/中/高频段精准对应稳态精度/动态品质/抗噪，<strong>一眼指明该整哪一段</strong>；② 串联校正时 <strong>$L_{\text{新}}(\omega) = L_0(\omega) + L_c(\omega)$ 直接图形相加</strong>，算起来极快；③ 液压、气动等难建数学模型的元件可以直接做扫频实验测出 Bode 图；④ 抑制高频噪声在频域最直观。</p>
          <p><strong>具体怎么动手设计？课本两条路线：</strong></p>
          <ul>
            <li><strong>综合法（期望特性法）</strong>：先根据指标画出“期望特性”——期望开环 Bode 折线 $L_d(\omega)$，然后直接拿它<strong>减去原系统折线 $L_0(\omega)$</strong>，得到的差值 $L_c(\omega) = L_d(\omega) - L_0(\omega)$ 就是校正装置的 Bode 图。</li>
            <li><strong>分析法（试探法）</strong>：先凭经验挑一种常见校正网络（超前/滞后/滞后-超前），串上去叠加检验指标；达标就收工，不达标就调参数重算——<strong>直观且物理上一定容易实现。</strong></li>
          </ul>`,
          teacher: [
            {
              time: "第21讲 57:22–61:18",
              tag: "理想三频段四条基本要求（与第20讲闭环串联）",
              text: R`老师再次重申三频段关键要求：① <strong>低频段（$\omega < \omega_1$）</strong>斜率绝对值大（型别高、增益大）保稳态精度，<strong>但一定不能超过 II 型（斜率不超 $-40\,\text{dB/dec}$）</strong>；② <strong>中频段（$\omega_1 \sim 10\omega_c$）</strong>斜率以 <strong>$-20\,\text{dB/dec}$</strong> 为宜，且<strong>带宽最好在 10 倍频程（1 decade）以上</strong>；③ $\omega_c$ 越大越快，但抗噪下降；④ <strong>高频段（$>10\omega_c$）</strong>斜率越大，抑制高频干扰越强。`
            },
            {
              time: "第21讲 61:50–69:50",
              tag: "综合法黑板示范：把 -40 掰成 -20 的思路",
              text: R`老师在黑板上用综合法示范：原系统在 $\omega_c$ 处以 $-40\,\text{dB/dec}$ 穿 0 dB（稳定性差）；只要串入一个在 $\omega_c$ 附近斜率为 $+20\,\text{dB/dec}$ 的超前环节，两者相加 $-40 + 20 = \mathbf{-20\,\text{dB/dec}}$，即可变为理想中频段。`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>设计方法</th><th>核心操作流程</th><th>优点</th><th>注意点</th></tr></thead>
            <tbody>
              <tr><td><strong>综合法<br/>（期望特性法）</strong></td><td>指标 → 画期望开环 $L_d(\omega)$ → 相减得 $L_c(\omega)=L_d(\omega)-L_0(\omega)$ → 读出 $G_c(s)$</td><td>一步到位、目标明确，极其适合 Bode 折线设计</td><td>需检验反求出的 $G_c(s)$ 结构是否太复杂、物理是否容易实现</td></tr>
              <tr><td><strong>分析法<br/>（试探法）</strong></td><td>凭经验选典型 $G_c(s)$（超前/滞后）→ 算 $L_0+L_c$ → 验算 $\gamma, K_g, e_{ss}$ → 不达标则重调</td><td><strong>物理上必然易于实现</strong>，思路直观</td><td>需要熟悉三种典型串联校正装置的作用规律与公式</td></tr>
            </tbody>
          </table>`,
          trapsHtml: R`<ul>
            <li><strong>斜率“更大”是指绝对值更大。</strong>老师特意在 <code>57:40</code> 补充：“说低频段和高频段可以有‘更大’的斜率，指的是<strong>斜率绝对值更大</strong>（如 $-40, -60\,\text{dB/dec}$），别理解成正斜率。”</li>
            <li><strong>中频段不是只要有一个点是 $-20\,\text{dB/dec}$ 就行</strong>：左右拐点离 $\omega_c$ 太近，相角拉不回来。一般要求中频段宽度达到 <strong>10 倍频程</strong>量级。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch6_p029.jpg", caption: "第六章投影 p.29 本章采用频率响应设计法的四大理由" },
            { src: "assets/slides/ch6_p031.jpg", caption: "第六章投影 p.31 三频段划分（低频 <ω1、中频 ω1~10ωc、高频 >10ωc）" },
            { src: "assets/slides/ch6_p036.jpg", caption: "第六章投影 p.36 一个设计合理的系统的理想三频段要求" },
            { src: "assets/slides/ch6_p043.jpg", caption: "第六章投影 p.43 综合法（期望特性法）设计逻辑框图" },
            { src: "assets/slides/ch6_p044.jpg", caption: "第六章投影 p.44 分析法（试探法）设计逻辑框图" }
          ],
          quizIds: []
        }
      ]
    },
    {
      id: "sec-6-2",
      chapter: "ch6",
      shortTitle: "6.2 串联相位超前校正",
      title: "第六章（2）· 串联校正三类型、相位超前网络公式与 RC 电路实现（投影 p.49–75）",
      summary: "对应第 21 讲后半，涵盖牢记相位超前网络传函、ωm 与 φm 互推公式（警惕课件 p.56 错印的 arcsin）、为什么把 ωm 放在新 ωc' 处最划算、α > 0.07 约束，以及无源/有源 RC 电路对比",
      pptLabel: "第六章课堂投影.pdf（p.49–75）",
      replayLabel: "第 21 讲后半（2026-12-09 69:50–94:06）",
      defaultDeck: "ch6",
      defaultPage: 53,
      topics: [
        {
          id: "t-62-series-lead",
          title: "串联校正三类型分工 & 相位超前网络核心公式、最优放置与 p.56 勘误",
          priority: "must",
          pages: "第六章投影 p.50–71",
          pptDeck: "ch6",
          pptPage: 53,
          slidePages: [50, 53, 56],
          plainHtml: R`<p><strong>串联校正的三种基本类型（投影 p.50）：</strong></p>
          <ul>
            <li><strong>相位超前（$\varphi_c > 0$ 恒正，本质：微分强于惯性）</strong>：专给系统“补相角＋提速” → <strong>增大相位裕度 $\gamma$、右移 $\omega_c$ 加快响应</strong>（改善动态品质），代价是削弱高频抗噪；</li>
            <li><strong>相位滞后（$\varphi_c < 0$ 恒负）</strong>：专给系统“保稳定提精度” → <strong>提高稳态精度的同时不过度损害相位裕度</strong>（下节课细讲）；</li>
            <li><strong>相位滞后—超前</strong>： 顺序不能颠倒。<strong>必须「先滞后、后超前」</strong>——滞后作用在<strong>低频段</strong>提稳态精度，超前作用在<strong>中频段</strong>拉起相位裕度与速度。</li>
          </ul>
          <p><strong>相位超前校正装置全部重点公式（图 6-2，投影 p.53，注意课堂符号体系 $0 < \alpha < 1$）：</strong></p>
          $$G_c(s) = \alpha\frac{\tau s + 1}{\alpha\tau s + 1} = \frac{s + 1/\tau}{s + 1/(\alpha\tau)} = \frac{s - z_c}{s - p_c} \qquad (0 < \alpha < 1)$$
          <p>因为 $\alpha < 1$，零点 $z_c = -\dfrac{1}{\tau}$ 严格在极点 $p_c = -\dfrac{1}{\alpha\tau}$ 的<strong>右侧</strong>（先遇微分 $+20\,\text{dB/dec}$ 再遇惯性拉平回 $0\,\text{dB/dec}$），所以全频段相角 $\varphi(\omega) = \arctan(\tau\omega) - \arctan(\alpha\tau\omega) > 0$。对 $\omega$ 求导令 $\dfrac{d\varphi}{d\omega}=0$ 得三个核心公式：</p>
          $$\omega_m = \frac{1}{\tau\sqrt{\alpha}} = \sqrt{\frac{1}{\tau}\cdot\frac{1}{\alpha\tau}} \quad(\text{两拐点几何中点。}),\qquad \sin\varphi_m = \frac{1-\alpha}{1+\alpha} \iff \alpha = \frac{1-\sin\varphi_m}{1+\sin\varphi_m}$$
          $$L_c(\omega_m) = 10\lg\alpha\,\text{dB}\quad\Big(\text{串接 }1/\alpha\text{ 补偿放大器恢复稳态精度后：} L_{c,\text{补}}(\omega_m) = -10\lg\alpha = 10\lg\frac{1}{\alpha} > 0\,\text{dB}\Big)$$`,
          teacher: [
            {
              time: "第21讲 81:25–85:40",
              tag: "参数关键要求：为什么实际选 α > 0.07（一般 α = 0.1）？",
              text: R`“$\alpha$ 越小，最大超前角 $\varphi_m$ 越大，但会带来两大坏处：① 低频衰减 $20\lg\alpha$ 越严重，必须另加更大的放大器（$1/\alpha$ 倍）补偿增益才能保住稳态精度；② 超前网络本质是<strong>高通滤波</strong>，$\alpha$ 太小对抑制高频噪声极其不利。所以<strong>工程实际选用 $\alpha > 0.07$，一般取 $\alpha = 0.1$</strong>（此时 $\varphi_m \approx 54.9^\circ$）。”`
            },
            {
              time: "第21讲 87:20–88:45",
              tag: "核心考点：φm 应该放在哪个频率最划算？（含录音）",
              text: R`老师抛出课堂思考：“<strong>设计超前校正时，把最大超前角 $\varphi_m$ 对准哪里最划算？</strong>答案：必须让 <strong>$\omega_m$ 正好落在校正后新系统的剪切频率 $\omega_c'$ 处。</strong>只有这样，为了凑出所需相角，你选取的 $\alpha$ 才能<strong>取到最大</strong>（衰减最小、成本最低、高频噪声放大最轻）。”`,
              audio: "../核对资料/1951788_5240-5325.mp3"
            }
          ],
          methodHtml: R`<p><strong>相位超前校正手算设计标准 5 步：</strong></p>
          <ol>
            <li><strong>保稳态定增益</strong>：按稳态误差要求确定原系统开环增益 $K$，并记住若用无源超前网络，必须串联增益为 <strong>$1/\alpha$</strong> 的补偿放大器抵消 $\alpha$ 衰减（等效传函 $G_{c,\text{补}}(s)=\dfrac{\tau s+1}{\alpha\tau s+1}$）；</li>
            <li><strong>算需补的最大超前角 $\varphi_m$</strong>：算出原系统当前相位裕度 $\gamma_0$，结合目标裕度 $\gamma^*$ 与留余量（通常多留 $5^\circ\sim 12^\circ$ 抵消 $\omega_c$ 右移带来的额外滞后）定出所需 $\varphi_m$；</li>
            <li><strong>由 $\varphi_m$ 反求 $\alpha$（绝对没有 <code>arcsin</code>）</strong>：
              $$\alpha = \frac{1 - \sin\varphi_m}{1 + \sin\varphi_m}\qquad (\text{检验是否满足 } \alpha > 0.07\text{。})$$
            </li>
            <li><strong>把 $\omega_m$ 精准放到新剪切频率 $\omega_c'$ 上</strong>：因为补偿后超前网络在 $\omega_m$ 处会抬高 $+10\lg(1/\alpha) = -10\lg\alpha\,\text{dB}$，所以找原系统幅频曲线上满足 <strong>$L_0(\omega_c') = 10\lg\alpha\,\text{dB}$</strong>（负数）的频率，直接令 <strong>$\omega_m = \omega_c'$</strong>。</li>
            <li><strong>反求时间常数 $\tau$ 并写传函＋验算</strong>：
              $$\tau = \frac{1}{\omega_m\sqrt{\alpha}} \implies G_c(s) = \alpha\frac{\tau s + 1}{\alpha\tau s + 1}$$
              （最后验算校正后的相位裕度 $\gamma'$ 是否达标、中频段是否以 $-20\,\text{dB/dec}$ 穿过 0 dB）</li>
          </ol>`,
          trapsHtml: R`<ul>
            <li><strong>课件公式勘误（第六章投影 p.56 左上角）</strong>：投影 p.56 错把反求 $\alpha$ 的公式多印了一个 <code>arcsin</code>（印成了 <code>α = arcsin[(1-sinφm)/(1+sinφm)]</code>）。这是把旁边 $\varphi_m = \arcsin\!\left(\frac{1-\alpha}{1+\alpha}\right)$ 的 <code>arcsin</code> 误复制过去了。<strong>正确公式不含 <code>arcsin</code>：$\alpha = \dfrac{1-\sin\varphi_m}{1+\sin\varphi_m}$。</strong>考场不要在计算器上多按一次 <code>arcsin</code>。</li>
            <li><strong>别把 $\omega_m$ 放到旧 $\omega_c$ 上</strong>：加入带增益补偿的超前网络后，中高频会被抬高，剪切频率会向右移动到 $\omega_c' > \omega_c$。所以必须把 $\omega_m$ 对准<strong>校正后的新 $\omega_c'$</strong>，而不是旧 $\omega_c$。</li>
            <li><strong>记清符号体系</strong>：戴老师课件用 $0 < \alpha < 1$（衰减系数）；部分考研辅导书用 $a = 1/\alpha > 1$（此时 $\sin\varphi_m = \frac{a-1}{a+1}$）。考试按老师课件 $0<\alpha<1$ 写最稳，不要把 $\alpha$ 和 $1/\alpha$ 混代。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch6_p050.jpg", caption: "第六章投影 p.50 三种串联校正装置相频曲线对比（超前 / 滞后 / 先滞后后超前）" },
            { src: "assets/slides/ch6_p053.jpg", caption: "第六章投影 p.53 图 6-2 相位超前校正装置传递函数、Bode 图与 ωm、φm 推导" },
            { src: "assets/slides/ch6_p056.jpg", caption: "第六章投影 p.56  注意左上角多印了 arcsin。正确为 α=(1-sinφm)/(1+sinφm)，α>0.07" }
          ],
          quizIds: ["q-ch6-02"]
        },
        {
          id: "t-62-rc-circuits",
          title: "超前校正网络物理实现：无源 RC（图 6-3）vs 有源运放（图 6-4）",
          priority: "high",
          pages: "第六章投影 p.72–75",
          pptDeck: "ch6",
          pptPage: 74,
          slidePages: [72, 74],
          plainHtml: R`<p><strong>设计出的 $G_c(s) = \alpha\dfrac{\tau s+1}{\alpha\tau s+1}$ 在硬件电路里怎么搭出来？</strong>两种实现路径，考试常结合第二章复阻抗/运放建模一起考。</p>
          <ul>
            <li><strong>图 6-3 无源超前 RC 网络</strong>（$R_1$ 并联 $C_1$ 再与 $R_2$ 分压）：直接用复阻抗分压直接推导。
              $$Z_1(s) = R_1 \parallel \frac{1}{C_1 s} = \frac{R_1}{R_1 C_1 s + 1} \implies G_c(s) = \frac{U_o(s)}{U_i(s)} = \frac{R_2}{Z_1 + R_2} = \frac{R_2}{R_1+R_2}\cdot\frac{R_1 C_1 s + 1}{\dfrac{R_2}{R_1+R_2}R_1 C_1 s + 1} = \alpha\frac{\tau s + 1}{\alpha\tau s + 1}$$
              其中 <strong>$\alpha = \dfrac{R_2}{R_1+R_2} < 1,\quad \tau = R_1 C_1$</strong>。</li>
            <li><strong>图 6-4 有源运放超前网络</strong>（反相运放配 T 型 RC 反馈网络）：利用虚短虚断得
              $$G_c(s) = \frac{U_o(s)}{U_i(s)} = -K\frac{T s + 1}{T_1 s + 1},\qquad K = \frac{R_2+R_3}{R_1},\quad T_1 = R_4 C,\quad T = \left(\frac{R_2 R_3}{R_2+R_3} + R_4\right)C > T_1$$
            </li>
          </ul>`,
          teacher: [
            {
              time: "第21讲 89:10–93:36",
              tag: "无源网络为什么工程上几乎不直接单独用？",
              text: R`老师指出无源阻容网络两大主要缺点：① <strong>输入阻抗较低、输出阻抗较高</strong>，串进前向通道极易产生<strong>负载效应</strong>，必须另加隔离放大器；② <strong>只有信号衰减（$\alpha < 1$）、不能放大</strong>（能量守恒），必须另配放大器补增益。而<strong>有源运放网络</strong>高输入阻抗、低输出阻抗、自带可调增益，缺点只是元件/电源特性容易漂移。`
            }
          ],
          methodHtml: R`<table class="nice-table">
            <thead><tr><th>实现类型</th><th>组成元件</th><th>核心优点</th><th>主要缺点（简答必踩得分点）</th></tr></thead>
            <tbody>
              <tr><td><strong>无源校正网络<br/>（图 6-3）</strong></td><td>纯阻容（$R, C$）无源元件</td><td>参数与特性<strong>比较稳定</strong>，无需外接工作电源</td><td>① <strong>输出阻抗高、输入阻抗低 → 易产生负载效应</strong>，需另加隔离放大器；<br/>② <strong>没有放大增益，只有衰减（$\alpha < 1$）</strong>，需另补 $1/\alpha$ 增益放大器。</td></tr>
              <tr><td><strong>有源校正网络<br/>（图 6-4）</strong></td><td>阻容电路 + 线性集成运算放大器</td><td>自带放大器<strong>增益可调</strong>；高输入阻抗/低输出阻抗<strong>基本消除负载效应</strong>，使用方便灵活</td><td>需供电，<strong>特性容易漂移</strong>（温漂、电源波动）。</td></tr>
            </tbody>
          </table>`,
          trapsHtml: R`<ul>
            <li><strong>把无源网络当成现成传函大题练手</strong>：图 6-3 的传递函数根本不用死背。直接用第二章的复阻抗分压 $Z_1 = \frac{R_1}{1+R_1 C_1 s}$ 配 $U_o/U_i = \frac{R_2}{Z_1+R_2}$，两行就能推出 $\alpha = \frac{R_2}{R_1+R_2}$ 和 $\tau = R_1 C_1$。</li>
            <li><strong>“理想输入/输出阻抗”别说反</strong>：避免负载效应要求理想网络具有<strong>无穷大输入阻抗</strong>（不从前级抽电流）和<strong>零输出阻抗</strong>（不被后级拉低电压）——无源 RC 网络正好反着来。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch6_p072.jpg", caption: "第六章投影 p.72 无源校正网络 vs 有源校正网络优缺点对照" },
            { src: "assets/slides/ch6_p074.jpg", caption: "第六章投影 p.74 图 6-3 无源超前 RC 电路与图 6-4 有源运放超前电路公式" },
            { src: "../配图/1951788_05350.jpg", caption: "第21讲课堂板书实拍：无源超前 RC 网络阻抗与负载效应讲解" }
          ],
          quizIds: ["q-ch6-03"]
        }
      ]
    }
  );
})();
