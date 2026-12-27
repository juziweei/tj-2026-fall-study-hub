(function () {
  const R = String.raw;
  window.CTRL_PAGES = window.CTRL_PAGES || [];
  window.CTRL_PAGES.push(
    {
      id: "u-ch5-4",
      chapter: "ch5",
      shortTitle: "5.3–5.4 复杂 Bode 图与辨识（p.33–39）",
      title: "第五章（4）· 复杂开环 Bode 图画法、最小相位与频率辨识",
      deck: "ch5",
      pptLabel: "第五章讲义.pdf（p.33上–39上，13页）",
      replayLabel: "第 17 讲（11-23）",
      slides: [
        {
          id: "ch5-s065",
          pageLabel: "p.33 上",
          pdfPage: 33,
          src: "assets/slides_hd/ch5_p033_1.jpg",
          title: "开环 Bode 图正画例题（第 1–2 步）：尾一标准化与频率特性",
          level: "key",
          explainHtml: R`<p>前面已经学完七种典型环节各自的 Bode 图，从这一页开始进入考试高频大题：<strong>把多个典型环节串联而成的复杂开环传递函数画成一张完整的 Bode 图</strong>。</p>
          <p>画开环 Bode 图的<strong>第一步必须做尾一标准化</strong>——把分子、分母中每一个一次因子的常数项都化成 <code>1</code>（即写成 $Ts+1$ 或 $\tau s+1$ 的形式），把提出来的常数全部并到最前面的开环增益 $K$ 里：</p>
          $$G(s) = \frac{24(0.25s+0.5)}{(5s+2)(0.05s+2)} = \frac{24 \times 0.5\,(0.5s+1)}{2(2.5s+1)\cdot 2(0.025s+1)} = \frac{3(0.5s+1)}{(2.5s+1)(0.025s+1)}$$
          <p><strong>为什么要这么折腾？</strong>因为典型环节的转折频率公式 $\omega_T = 1/T$ 以及低频基准 $20\lg K$，都是建立在常数项等于 <code>1</code> 的前提下的。化完尾一之后，所有核心参数立刻显形：开环增益 $K=3$、系统型别 $\nu=0$（分母没有单独的 $s$ 因子），其余三个环节分别是分子的一阶微分 $0.5s+1$ 和分母的两个惯性环节 $2.5s+1$、$0.025s+1$。第二步将 $s=j\omega$ 代入，即得频率特性 $G(j\omega)$。</p>`,
          noteHtml: R`<p><strong>最常见的开局丢分点：</strong>拿到原式直接把分子的 <code>24</code> 当成开环增益 $K$，或者把 <code>5s+2</code> 的转折频率错算成 $1/5=0.2$。只要先提取常数项完成尾一化，就能彻底避免这类错误。</p>`,
          teacher: [
            {
              time: "第17讲 32:55–35:20",
              text: R`戴老师强调：拿到传递函数画 Bode 图，<strong>第一步无条件先化成尾一标准型</strong>，把开环增益 $K$ 和各时间常数提干净再动笔。`
            }
          ]
        },
        {
          id: "ch5-s066",
          pageLabel: "p.33 下",
          pdfPage: 33,
          src: "assets/slides_hd/ch5_p033_2.jpg",
          title: "开环 Bode 图正画例题（第 3–4 步）：分环节作图与线性叠加",
          level: "key",
          explainHtml: R`<p>由于对数坐标把复数乘法变成了加法，总幅频和总相频等于各环节之和。本页演示的是最直观的“先分画、再叠加”过程，配合右侧上下两张图一步步看懂：</p>
          <ol>
            <li><strong>拆出 4 个基本环节并排好转折频率</strong>：
              <ul>
                <li>比例环节 $G_1(j\omega)=3$：水平直线 $L_1(\omega)=20\lg 3 \approx 9.54\,\text{dB}$，相角恒为 $0^\circ$；</li>
                <li>惯性环节 $G_3(j\omega)=\dfrac{1}{1+j2.5\omega}$：转折频率 $\omega_{T3}=1/2.5 = 0.4\,\text{rad/s}$，此后斜率 $-20\,\text{dB/dec}$；</li>
                <li>一阶微分 $G_2(j\omega)=1+j0.5\omega$：转折频率 $\omega_{T2}=1/0.5 = 2\,\text{rad/s}$，此后斜率 $+20\,\text{dB/dec}$；</li>
                <li>惯性环节 $G_4(j\omega)=\dfrac{1}{1+j0.025\omega}$：转折频率 $\omega_{T4}=1/0.025 = 40\,\text{rad/s}$，此后斜率 $-20\,\text{dB/dec}$。</li>
              </ul>
            </li>
            <li><strong>看右上图红色合成幅频折线</strong>：按转折频率从小到大 $0.4 \to 2 \to 40$ 依次累加斜率：
              <ul>
                <li>$\omega < 0.4$：只有比例环节起作用，高度 $9.54\,\text{dB}$，斜率 $0\,\text{dB/dec}$；</li>
                <li>$0.4 \le \omega < 2$：过极点 $\omega_{T3}=0.4$，斜率变为 $-20\,\text{dB/dec}$；这段频率跨度为 $2/0.4=5$ 倍，高度下降 $20\lg 5 \approx 13.98\,\text{dB}$，到达 $\omega=2$ 时高度降为 $9.54 - 13.98 = -4.44\,\text{dB}$；</li>
                <li>$2 \le \omega < 40$：过零点 $\omega_{T2}=2$，斜率 $+20$ 抵消掉 $-20$，变为 $0\,\text{dB/dec}$ 的水平平台，高度维持在 $-4.44\,\text{dB}$；</li>
                <li>$\omega \ge 40$：过极点 $\omega_{T4}=40$，斜率再降 $20$，变为 $-20\,\text{dB/dec}$ 一直向右下方延伸。</li>
              </ul>
            </li>
            <li><strong>看右下图总相频曲线 $\angle G$</strong>：$\varphi(\omega) = \arctan(0.5\omega) - \arctan(2.5\omega) - \arctan(0.025\omega)$。低频段因为 $\omega_{T3}=0.4$ 最小，惯性滞后率先发力把总相角往下拉；进入 $\omega=2$ 附近后，微分环节的正相角开始抬头，把总相角往上托起一个“拱包”；高频超过 $40$ 后，另一个惯性环节接管，总相角最终趋近 $+90^\circ - 90^\circ - 90^\circ = -90^\circ$。</li>
          </ol>`,
          noteHtml: R`<p><strong>心算常用对数小工具：</strong>考场画折线标关键点高度时，熟记 $20\lg 2 \approx 6\,\text{dB}$、$20\lg 3 \approx 9.54\,\text{dB}$、$20\lg 5 \approx 14\,\text{dB}$、$20\lg 10 = 20\,\text{dB}$，能直接算出绝大部分平台和拐点高度。</p>`,
          quizIds: ["q-ch5-05"]
        },
        {
          id: "ch5-s067",
          pageLabel: "p.34 上",
          pdfPage: 34,
          src: "assets/slides_hd/ch5_p034_1.jpg",
          title: "开环对数幅频折线的四大规律与锚点 (1, 20lgK)",
          level: "key",
          explainHtml: R`<p>上面例题是把蓝色的分环节折线逐条画出来再叠加，但在实际做题时太慢。观察叠加结果可以提炼出四条极好用的通用规律，让你<strong>不用画分环节，直接一笔画出总折线</strong>：</p>
          <ol>
            <li><strong>最低频段斜率只看型别 $\nu$</strong>：在所有转折频率左侧（$\omega$ 很小时），惯性、微分、振荡环节的对数幅值都是 $0\,\text{dB}$，只剩下比例 $K$ 和 $\nu$ 个积分环节起作用，因此低频段斜率恒为 $-20\nu\,\text{dB/dec}$。</li>
            <li><strong>黄金定位锚点 $(\omega=1,\; L=20\lg K)$</strong>：最低频段的直线方程为
              $$L_{\text{低}}(\omega) = 20\lg K - 20\nu\lg\omega$$
              把 $\omega=1\,\text{rad/s}$ 代入，由于 $\lg 1 = 0$，无论系统是几型（$\nu=0,1,2$），<strong>最左段低频直线（或其延长线）在 $\omega=1$ 处的纵坐标必为 $20\lg K$</strong>。有了“一个定点 + 一个斜率”，最左段直线瞬间唯一确定。</li>
            <li><strong>折点即转折频率</strong>：各环节转折频率就是折线改变方向的位置。</li>
            <li><strong>遇拐点直接加减斜率</strong>：从左向右顺着折线走，每跨过一个转折频率，斜率变化量由该环节决定：一阶惯性 <code>-20</code>、二阶振荡 <code>-40</code>、一阶微分 <code>+20</code>、二阶微分 <code>+40</code>（单位均为 <code>dB/dec</code>）。如果某处有 $r$ 重相同转折频率，斜率变化量就乘以 $r$。</li>
          </ol>`,
          noteHtml: R`<p><strong>千万注意“或其延长线”五个字：</strong>如果系统最小的转折频率 $\omega_1 < 1$（例如上一页的 $\omega_{T3}=0.4 < 1$），那么折线在到达 $\omega=1$ 之前就已经拐弯了。此时是<strong>最左段直线的向右延长线</strong>过 $(1, 20\lg K)$，而不是已经拐弯后的真实折线过该点。</p>`
        },
        {
          id: "ch5-s068",
          pageLabel: "p.34 下",
          pdfPage: 34,
          src: "assets/slides_hd/ch5_p034_2.jpg",
          title: "单回路开环系统 Bode 图手绘标准步骤",
          level: "key",
          explainHtml: R`<p>把上一页的规律整理成考场直接照做的标准作图流程，画完一个三四阶系统通常不超过两分钟：</p>
          <ol>
            <li><strong>尾一化</strong>：将开环传递函数写成标准典型环节串联形式，明确读出开环增益 $K$ 和积分个数 $\nu$；</li>
            <li><strong>拐点排队</strong>：算出所有惯性、微分、振荡环节的转折频率（$1/T_i$、$1/\tau_j$、$\omega_n$），按从小到大的顺序标在对数横轴上；</li>
            <li><strong>定低频母线</strong>：算 $20\lg K$，在横轴 $\omega=1$ 处点出 $(1, 20\lg K)$，过此点按斜率 $-20\nu\,\text{dB/dec}$ 画直线，向左侧延伸到最小转折频率 $\omega_1$ 的左边，保留 $\omega \le \omega_1$ 这段作为最低频渐近线；</li>
            <li><strong>逐段右画改斜率</strong>：从 $\omega_1$ 起向右画折线，每碰到一个转折频率就按规则增减斜率（可用相邻两点高度差 $\Delta L = k\cdot\lg(\omega_2/\omega_1)$ 准确标出每个拐点分贝数）；</li>
            <li><strong>渐近线修正（按需）</strong>：一阶环节在转折点误差为 $\pm 3\,\text{dB}$，在半倍和两倍转折点处为 $\pm 1\,\text{dB}$；低阻尼二阶在 $\omega_n$ 处修正量为 $20\lg\frac{1}{2\zeta}$；</li>
            <li><strong>绘相频曲线</strong>：列出总相频表达式 $\varphi(\omega)$，挑低频极限、各转折频率及高频极限几个特征点算值，光滑连线即可。</li>
          </ol>`,
          teacher: [
            {
              time: "第16讲 79:10 & 92:38",
              text: R`老师在课堂明确确认了考试评分标准：<strong>期末考试画 Bode 幅频图只要求画出渐近线（折线）即可</strong>，但各转折频率、段间斜率与关键高度必须标注清楚。`,
              audio: "../核对资料/1951799_4745-4765.mp3"
            }
          ]
        },
        {
          id: "ch5-s069",
          pageLabel: "p.35 上",
          pdfPage: 35,
          src: "assets/slides_hd/ch5_p035_1.jpg",
          title: "5.3.3 最小相位系统引入：幅值衰减与相位时移",
          level: "normal",
          explainHtml: R`<p>前面都是“已知传递函数画 Bode 图”，马上要学反过来的“看实验 Bode 图求传递函数”。在做反推之前，必须先解决一个关键问题：<strong>幅频特性一样，系统就一定一样吗？</strong></p>
          <p>答案是否定的。频率特性是一个复变函数，必须由<strong>幅值</strong>和<strong>相位</strong>联合确定：幅值反映系统对不同频率输入信号的放大或衰减程度，相位反映系统对输入波形的时间平移（时移）特性，例如纯时间延迟 $f(t-T) \leftrightarrow e^{-jT\omega}F(j\omega)$ 根本不改变任何频率的幅值大小，只增加相位滞后。这就引出了下一页的最小相位系统概念。</p>`
        },
        {
          id: "ch5-s070",
          pageLabel: "p.35 下",
          pdfPage: 35,
          src: "assets/slides_hd/ch5_p035_2.jpg",
          title: "最小相位系统定义、相频对比与物理特点",
          level: "key",
          explainHtml: R`<p><strong>定义：</strong>传递函数中<strong>所有极点和零点的实部均小于零</strong>（即全在左半 $s$ 平面，且不含纯延迟环节 $e^{-\tau s}$）的线性定常系统，称为<strong>最小相位系统</strong>（开环在原点有积分极点通常也归入广义最小相位讨论）。只要存在哪怕一个右半平面零点、右半平面极点，或存在纯延迟环节，就属于<strong>非最小相位系统</strong>。</p>
          <p><strong>用最简单的例子看懂右上图 5-23：</strong>比较下面两个系统（设 $T_1 < T_2$）：</p>
          $$G_1(s) = \frac{1+T_1 s}{1+T_2 s}\text{（最小相位）},\qquad G_2(s) = \frac{1-T_1 s}{1+T_2 s}\text{（含右半平面零点，非最小相位）}$$
          <ul>
            <li><strong>幅频完全一模一样</strong>：$|1+jT_1\omega| = |1-jT_1\omega| = \sqrt{1+(T_1\omega)^2}$，所以仅看幅频图根本分不清 $G_1$ 和 $G_2$；</li>
            <li><strong>相频天差地别</strong>：对 $G_1$，左半平面零点贡献超前角 $+\arctan(T_1\omega)$，总相角 $\varphi_1(\omega)=\arctan(T_1\omega)-\arctan(T_2\omega)$，从 $0^\circ$ 略微下凹后再回到 $0^\circ$；对 $G_2$，右半平面零点 $1-jT_1\omega$ 位于第四象限，贡献的不是超前而是<strong>滞后角 $-\arctan(T_1\omega)$</strong>，总相角 $\varphi_2(\omega)=-\arctan(T_1\omega)-\arctan(T_2\omega)$ 一路单调掉到 $-180^\circ$。</li>
          </ul>
          <p>因此，在具有相同幅频特性的所有系统中，最小相位系统的相位变化范围最小，而且<strong>幅频特性与相频特性存在唯一对应关系</strong>。而非最小相位系统因为多出了额外相位滞后，时域上往往表现为<strong>启动慢、响应迟缓甚至先反向再正向（反向超调）</strong>，工程设计中应尽量避免。</p>`,
          noteHtml: R`<p><strong>零极点向量直觉：</strong>在复平面上从零点指向虚轴测试点 $j\omega$ 画一条向量，当 $\omega$ 从 $0$ 增到 $+\infty$ 时，左半平面零点向量逆时针转 $+90^\circ$（相位超前），而右半平面零点向量顺时针转 $-90^\circ$（相位滞后），两者整整相差 $180^\circ$。</p>`
        },
        {
          id: "ch5-s071",
          pageLabel: "p.36 上",
          pdfPage: 36,
          src: "assets/slides_hd/ch5_p036_1.jpg",
          title: "5.3.4 系统辨识概念：由实验频率特性反求传递函数",
          level: "normal",
          explainHtml: R`<p>第二章是通过牛顿定律、基尔霍夫定律做“机理建模”，但汽车里的液压阀、轮胎、发动机进气道等复杂部件往往很难直接列出精确微分方程。这时就可以采用<strong>频率特性实验辨识（黑箱建模）</strong>。</p>
          <p>做法很直观：给实物系统依次输入一系列不同频率的正弦激励 $x_r(t)=x_{rm}\sin(\omega t)$，等暂态过去后测出稳态输出 $x_c(t)=x_{cm}\sin(\omega t+\varphi(\omega))$，算出每个频率点的幅值比 $x_{cm}/x_{rm}$ 和相位差 $\varphi(\omega)$ 并描成实验 Bode 图。随后利用 Bode 折线与传递函数环节的一一对应关系，就能把系统的数学模型反推出来。</p>`
        },
        {
          id: "ch5-s072",
          pageLabel: "p.36 下",
          pdfPage: 36,
          src: "assets/slides_hd/ch5_p036_2.jpg",
          title: "由实验 Bode 图反求传递函数的五步标准流程",
          level: "key",
          explainHtml: R`<p>这一页给出频域系统辨识大题的完整操作框架，可以把它看成“正画 Bode 图”的精确逆过程：</p>
          <ol>
            <li><strong>折线逼近</strong>：用斜率为 $0$、$\pm 20$、$\pm 40$、$\pm 60\,\text{dB/dec}$ 的直线段去贴合实测对数幅频曲线，找出各段斜率与交点（即转折频率）；</li>
            <li><strong>低频定型别和增益</strong>：看最左段低频渐近线的斜率 $-20\nu\,\text{dB/dec}$，立刻确定积分环节个数 $\nu$，再由低频延长线确定开环增益 $K$（具体方法见下三页）；</li>
            <li><strong>逐拐点凑环节</strong>：从左到右扫描每一个转折频率 $\omega_i$，按斜率改变量 $\Delta k$ 补写因子：
              <ul>
                <li>$\Delta k = -20\,\text{dB/dec}$：分母乘一阶惯性 $\dfrac{1}{1+j\omega/\omega_i}$；</li>
                <li>$\Delta k = +20\,\text{dB/dec}$：分子乘一阶微分 $(1+j\omega/\omega_i)$；</li>
                <li>$\Delta k = -40\,\text{dB/dec}$：若折点附近有谐振凸起或实测曲线高于/接近折线，为分母二阶振荡环节 $\dfrac{1}{1+2\zeta(j\omega/\omega_n)+(j\omega/\omega_n)^2}$（否则可能是两个重合惯性环节）；</li>
              </ul>
            </li>
            <li><strong>定振荡环节阻尼比 $\zeta$</strong>：转折点横坐标即为 $\omega_n$；再量出实测幅频在 $\omega_n$ 处相对渐近线的高度差 $\Delta L(\omega_n) = 20\lg\frac{1}{2\zeta}$，或者读出谐振峰值 $M_r$、谐振频率 $\omega_r$ 反算 $\zeta$；</li>
            <li><strong>相频校验（不可或缺）</strong>：把以上环节相乘得到的只是“假定最小相位”时的传递函数。必须算出它的理论相频曲线，与实验测得的相频曲线逐点对比，排查是否隐藏着纯延迟或右半平面零点。</li>
          </ol>`
        },
        {
          id: "ch5-s073",
          pageLabel: "p.37 上",
          pdfPage: 37,
          src: "assets/slides_hd/ch5_p037_1.jpg",
          title: "辨识定型别与增益 K（一）：0 型系统（λ=0）",
          level: "normal",
          explainHtml: R`<p>把尾一标准型开环频率特性取对数幅频，严谨展开式为：</p>
          $$20\lg|G(j\omega)| = 20\lg K - 20\lambda\lg\omega + 10\sum_{i=1}^{m}\lg\!\big(1+(\tau_i\omega)^2\big) - 10\sum_{i=1}^{n}\lg\!\big(1+(T_i\omega)^2\big)$$
          <p>当 $\omega$ 远小于所有转折频率时，后两项对数均趋近于 $0$，低频渐近线简化为 $L_{\text{低}}(\omega) = 20\lg K - 20\lambda\lg\omega$。</p>
          <p>对于 <strong>0 型系统（$\lambda=0$）</strong>，低频段是一条斜率为 $0\,\text{dB/dec}$ 的水平直线，其纵坐标读数 $L_0$ 直接等于 $20\lg K$，因此直接反算 $K = 10^{L_0/20}$ 即可（例如低频水平高度为 $20\,\text{dB}$，则 $K=10$）。</p>`,
          noteHtml: R`<p><strong>课件小勘误：</strong>本页中部展开式括号里把 $20\lg\sqrt{1+(\tau_i\omega)^2} = 10\lg(1+(\tau_i\omega)^2)$ 前的系数 <code>10</code> 漏印了，推导结论与低频近似式完全正确。</p>`
        },
        {
          id: "ch5-s074",
          pageLabel: "p.37 下",
          pdfPage: 37,
          src: "assets/slides_hd/ch5_p037_2.jpg",
          title: "辨识定增益 K（二）：I 型系统（λ=1）",
          level: "key",
          explainHtml: R`<p>当最左段低频斜率为 <strong>$-20\,\text{dB/dec}$</strong> 时，系统为 <strong>I 型（$\lambda=1$）</strong>，低频渐近线方程为：</p>
          $$L_{\text{低}}(\omega) = 20\lg K - 20\lg\omega$$
          <p>令 $L_{\text{低}}(\omega) = 0$，立刻得到 $20\lg K = 20\lg\omega \implies \omega = K$。由此得到考场极速读数法：<strong>I 型系统最低频渐近线（或其虚线延长线）与 $0\,\text{dB}$ 轴交点处的频率数值，直接等于开环增益 $K$</strong>。</p>
          <p>对比下方左右两张图，把最容易出错的情形看清楚：左图中折线在到达 $0\,\text{dB}$ 前没有拐弯，所以剪切频率 $\omega_c$ 本身就等于 $K$；右图中折线在 $0\,\text{dB}$ 上方就已经折成了 $-40\,\text{dB/dec}$，此时<strong>不能读实线交点 $\omega_c$</strong>，必须把最左段 $-20\,\text{dB/dec}$ 的直线用虚线顺延下来交 $0\,\text{dB}$ 轴，虚线交点才是真正的 $\omega=K$。</p>`
        },
        {
          id: "ch5-s075",
          pageLabel: "p.38 上",
          pdfPage: 38,
          src: "assets/slides_hd/ch5_p038_1.jpg",
          title: "辨识定增益 K（三）：II 型系统（λ=2）",
          level: "key",
          explainHtml: R`<p>当最左段低频斜率为 <strong>$-40\,\text{dB/dec}$</strong> 时，系统为 <strong>II 型（$\lambda=2$）</strong>，低频渐近线方程为：</p>
          $$L_{\text{低}}(\omega) = 20\lg K - 40\lg\omega = 20\lg\!\left(\frac{K}{\omega^2}\right)$$
          <p>令 $L_{\text{低}}(\omega) = 0$，解得 $\omega^2 = K \implies \omega = \sqrt{K}$。因此：<strong>II 型系统最低频渐近线（或其延长线）与 $0\,\text{dB}$ 轴交点处的频率 $\omega_0$ 等于 $\sqrt{K}$，反求增益时别忘平方，即 $K = \omega_0^2$</strong>。</p>
          <p>同样看下方右图：若在 $0\,\text{dB}$ 上方已经折成 $-20\,\text{dB/dec}$，必须拿最左那段 $-40\,\text{dB/dec}$ 的虚线延长线去交 $0\,\text{dB}$ 轴，读出 $\sqrt{K}$。当然，无论 0 型、I 型还是 II 型，也可以通用“读最左段（或其延长线）在 $\omega=1$ 处的纵坐标等于 $20\lg K$”来互相验算。</p>`
        },
        {
          id: "ch5-s076",
          pageLabel: "p.38 下",
          pdfPage: 38,
          src: "assets/slides_hd/ch5_p038_2.jpg",
          title: "例 5-4：由实验 Bode 图反求最小相位传递函数",
          level: "key",
          explainHtml: R`<p>这一页是第五章最经典的频率辨识母题（图 5-25）。跟着右图从左到右逐项读数，把左侧两个公式彻底看明白：</p>
          <ol>
            <li><strong>先定型别与 $K$</strong>：$\omega < 1$ 时斜率为 $-20\,\text{dB/dec}$，确认为 <strong>I 型系统</strong>（分母含 $j\omega$）。顺着最左段直线看：$\omega=0.1$ 时高度 $40\,\text{dB}$，$\omega=1$ 时高度 $20\,\text{dB}$，向右作虚线延长正好交 $0\,\text{dB}$ 轴于 $\omega=10$，立刻得 <strong>$K=10$</strong>（用 $\omega=1$ 处 $20\lg K = 20\,\text{dB}$ 同样得 $K=10$）。</li>
            <li><strong>按转折频率写出所有因子</strong>：
              <ul>
                <li>$\omega_1 = 1\,\text{rad/s}$：斜率由 $-20$ 变为 $-40$（$\Delta k=-20$）$\implies$ 分母加一阶惯性 $(1+j\omega)$；</li>
                <li>$\omega_2 = 2\,\text{rad/s}$：斜率由 $-40$ 变为 $-20$（$\Delta k=+20$）$\implies$ 分子加一阶微分 $(1+j0.5\omega)$；</li>
                <li>$\omega_3 = 8\,\text{rad/s}$：斜率由 $-20$ 骤变为 $-60$（$\Delta k=-40$）$\implies$ 分母加二阶振荡环节 $\left[1+2\zeta\left(j\frac{\omega}{8}\right)+\left(j\frac{\omega}{8}\right)^2\right]$（至此写出左侧第一个含待定系数 $K,\zeta$ 的结构式）。</li>
              </ul>
            </li>
            <li><strong>定阻尼比 $\zeta$</strong>：观察图中绿色椭圆圈出的 $\omega_3=8$ 附近，实测幅频曲线（实线）在 $\omega_n=8$ 处几乎紧贴折线渐近线，即误差 $\Delta L(\omega_n) = 20\lg\dfrac{1}{2\zeta} \approx 0\,\text{dB} \implies 2\zeta \approx 1 \implies \zeta \approx 0.5$（若按实测微凸峰频 $\omega_r\approx 6$ 用 $\zeta=\sqrt{[1-(6/8)^2]/2}$ 算得约 $0.468$，讲义工程近似取 $2\zeta=1$）。代入 $K=10$ 和 $2\zeta=1$，就得到左侧下方的最小相位传递函数。</li>
            <li><strong>进入相频校验</strong>：把上面得到的最小相位传函画出理论相频曲线（右下方虚线 $G$），与实测相频曲线（实线）一比对，发现频率越高两条线叉开越大（例如 $\omega=10$ 处相差 $\theta$），说明系统绝不是纯最小相位，必须进入下一页修正。</li>
          </ol>`,
          teacher: [
            {
              time: "第17讲 86:51–88:05",
              text: R`老师对着本题给出考场按步拿分策略：“<strong>考试做辨识大题时，先纯粹根据幅频折线的斜率变化把传递函数的一般结构式写出来，这一步就已经拿到很大一档分了</strong>；然后再去算 $K$、各时间常数和阻尼比 $\zeta$，最后务必用相频图校验。”`,
              audio: "../核对资料/1951800_5245-5266.mp3"
            }
          ]
        },
        {
          id: "ch5-s077",
          pageLabel: "p.39 上",
          pdfPage: 39,
          src: "assets/slides_hd/ch5_p039_1.jpg",
          title: "非最小相位修正：相频校验识别纯延迟并计算 τ",
          level: "key",
          explainHtml: R`<p>当最小相位模型算出的理论相频曲线与实验实测相频曲线对不上时，如何判断缺的是“纯延迟环节”还是“右半平面零点”？本页给出一条极为清晰的判别法：</p>
          <ul>
            <li><strong>看相位差 $\Delta\varphi(\omega) = \varphi_{\text{理论}}(\omega) - \varphi_{\text{实测}}(\omega)$ 随 $\omega$ 的变化规律</strong>：
              <ul>
                <li>若 $\Delta\varphi$ 随 $\omega$ <strong>按固定比例持续线性增大</strong>（没有上限），说明系统含有<strong>纯延迟环节 $e^{-\tau s}$</strong>（因为纯延迟相角为 $-\omega\tau$，随 $\omega$ 线性增长）；</li>
                <li>若 $\Delta\varphi$ 在高频段<strong>趋于某一固定常数</strong>（例如趋近 $180^\circ$），说明系统存在右半平面零点 $(1-Ts)$ 等其他非最小相位环节（用 $(1-Ts)$ 替换 $(1+Ts)$ 即可在保持幅频不变的前提下补足滞后）。</li>
              </ul>
            </li>
          </ul>
          <p><strong>接续例 5-4 完成全部计算：</strong>先把上页尾一型整理成首一多项式形式：</p>
          $$G_{\min}(s) = \frac{10\cdot 0.5(s+2)}{s(s+1)\cdot\frac{1}{64}(s^2+8s+64)} = \frac{320(s+2)}{s(s+1)(s^2+8s+64)}$$
          <p>由图 5-25 下方相频图看出两条曲线越往高频分叉越狠，属于纯延迟，乘上 $e^{-\tau s}$。在 $\omega=10\,\text{rad/s}$ 处量得相位差 $\Delta\varphi = 115^\circ$，代入 $\Delta\varphi = \omega\tau$（<strong>务必先把度数转成弧度</strong>）：</p>
          $$\tau = \frac{\Delta\varphi\text{（弧度）}}{\omega} = \frac{115^\circ \times \frac{\pi}{180^\circ}}{10\,\text{rad/s}} \approx \frac{2.007}{10} \approx 0.20\,\text{s}$$
          <p>最终辨识结果为 $G(s) = \dfrac{320(s+2)e^{-0.2s}}{s(s+1)(s^2+8s+64)}$。工程中为减小读图误差，可多挑几个高频点算 $\tau$ 取平均值。</p>`,
          noteHtml: R`<p><strong>高频计算陷阱：</strong>算纯延迟时间 $\tau$ 时最容易忘记把度数换算成弧度，直接用 $115/10=11.5\,\text{s}$ 会相差 $57.3$ 倍。记住公式里的 $\omega\tau$ 单位是弧度（<code>rad</code>），等价写法是 $\Delta\varphi(^\circ) = 57.3\,\omega\tau$。</p>`,
          quizIds: ["q-ch5-06"]
        }
      ]
    },
    {
      id: "u-ch5-5",
      chapter: "ch5",
      shortTitle: "5.5 几何稳定判据（p.39–52）",
      title: "第五章（5）· Nyquist 稳定判据、辅助圆弧与 Bode 判稳",
      deck: "ch5",
      pptLabel: "第五章讲义.pdf（p.39下–52上，26页）",
      replayLabel: "第 18 讲、第 19 讲前半（11-25、11-30）",
      slides: [
        {
          id: "ch5-s078",
          pageLabel: "p.39 下",
          pdfPage: 39,
          src: "assets/slides_hd/ch5_p039_2.jpg",
          title: "5.5 几何稳定判据节目录",
          level: "brief",
          explainHtml: R`<p>本节是第五章分值最重的核心之一，核心任务是“不用解闭环特征方程，直接用开环频率特性图判断闭环稳定性”。全节按逻辑依次展开：幅角原理铺垫、Nyquist 基本判据、穿越法、开环含积分环节的辅助圆弧，以及 Bode 图判稳。</p>`
        },
        {
          id: "ch5-s079",
          pageLabel: "p.40 上",
          pdfPage: 40,
          src: "assets/slides_hd/ch5_p040_1.jpg",
          title: "Nyquist 判据预备知识：辅助函数 F(s)=1+G(s)H(s) 的桥梁作用",
          level: "key",
          explainHtml: R`<p>很多人初学 Nyquist 判据时最困惑的问题是：<strong>为什么拿着“开环”传递函数 $G(s)H(s)$ 画的图，能判断“闭环”系统稳不稳定？而且为什么全篇都盯着复平面上的 <code>(-1, j0)</code> 这个点？</strong>这一页用两行代数式彻底把谜底揭开。</p>
          <p>把开环传递函数写成有理分式 $G(s)H(s) = \dfrac{M_K(s)}{D_K(s)}$，再构造一个辅助函数 $F(s) = 1 + G(s)H(s)$，通分后得到：</p>
          $$F(s) = 1 + G(s)H(s) = \frac{D_G(s)D_H(s) + M_G(s)M_H(s)}{D_G(s)D_H(s)} = \frac{D_b(s)}{D_K(s)}$$
          <p>看这个分式的分子和分母，简直是绝妙的巧合：</p>
          <ul>
            <li><strong>$F(s)$ 的分子就是闭环特征多项式 $D_b(s)$</strong>，所以 $F(s)$ 的零点就是系统的<strong>闭环极点</strong>（右半平面个数记为 $Z$，闭环稳定就是要 $Z=0$）；</li>
            <li><strong>$F(s)$ 的分母就是开环特征多项式 $D_K(s)$</strong>，所以 $F(s)$ 的极点就是系统的<strong>开环极点</strong>（右半平面个数记为 $P$，直接看开环分母就能数出来）；</li>
            <li><strong>从 $F(s)$ 到 $G(s)H(s)$ 只是整体左移 1 个单位</strong>：因为 $G(s)H(s) = F(s) - 1$，所以 $F(s)$ 曲线包围原点 $(0, j0)$ 的圈数，和开环曲线 $G(s)H(s)$ 包围 <strong>$(-1, j0)$</strong> 点的圈数完全相同。</li>
          </ul>`
        },
        {
          id: "ch5-s080",
          pageLabel: "p.40 下",
          pdfPage: 40,
          src: "assets/slides_hd/ch5_p040_2.jpg",
          title: "幅角原理的几何直觉与圈数关系 N = P - Z",
          level: "normal",
          explainHtml: R`<p>这一页用复变函数的<strong>幅角原理</strong>把“右半平面里的零极点数 $Z, P$”和“曲线包围 $(-1,j0)$ 的圈数 $N$”直接连成等式。不必陷入繁琐证明，抓住下方两张图的核心几何直觉就能记一辈子：</p>
          <p>把辅助函数写成零极点因子乘积，其相角等于“各零点向量角之和减去各极点向量角之和”（图中示意 $\angle H(s)=\theta_1+\theta_2-\varphi_1-\varphi_2$）。当测试点 $s_0$ 沿着某条闭合围线顺时针绕一圈回到起点时：</p>
          <ul>
            <li><strong>落在围线外面的零点或极点</strong>（如左图全部点）：指向 $s_0$ 的向量只是左右摆动了一下又回到原位，相角净变化量为 $0$；</li>
            <li><strong>落在围线里面的点</strong>（如右图圈内的极点）：向量会被 $s_0$ 带着整整顺时针扫过 $-360^\circ$。由于零点带正号、极点在分母带负号，圈内每多 1 个零点（闭环右极点 $Z$）就让 $F(s)$ 顺时针绕原点 1 圈，每多 1 个极点（开环右极点 $P$）反而让 $F(s)$ <strong>逆时针</strong>绕原点 1 圈。</li>
          </ul>
          <p>把闭合围线放大到包住整个右半 $s$ 平面（虚轴 $\omega:-\infty\to +\infty$ 加无穷大右半圆），映射后 $G(s)H(s)$ 逆时针包围 $(-1,j0)$ 的净圈数便正好是 $N = P - Z$。</p>`
        },
        {
          id: "ch5-s081",
          pageLabel: "p.41 上",
          pdfPage: 41,
          src: "assets/slides_hd/ch5_p041_1.jpg",
          title: "Nyquist 稳定判据完整表述与半图公式 Z = P - 2N+",
          level: "key",
          explainHtml: R`<p>把上一页的 $N=P-Z$ 移项写成 $Z = P - N$，再结合闭环稳定的充要条件 $Z=0$（右半平面没有闭环极点），就得到完整的 <strong>Nyquist 稳定判据</strong>：</p>
          <ol>
            <li><strong>全频率图（$\omega: -\infty \to +\infty$）</strong>：闭环系统稳定的充要条件是，开环 Nyquist 曲线逆时针包围 $(-1, j0)$ 点的圈数 $N$ 等于开环右半平面极点数 $P$（即 $Z = P - N = 0$，且曲线不穿过 $(-1,j0)$）。</li>
            <li><strong>最常见特例（开环稳定，$P=0$）</strong>：闭环稳定的充要条件就是开环 Nyquist 曲线<strong>不包围 $(-1, j0)$ 点</strong>。</li>
            <li><strong>正频率半图实用公式（$\omega: 0^+ \to +\infty$）</strong>：因为负频率半图与正频率半图关于实轴完全对称，平时画图只画 $\omega$ 从 $0^+$ 到 $+\infty$ 这一半即可；此时全图包围圈数等于正频半图净逆时针穿越数的 2 倍，判据公式写为：
              $$Z = P - 2N_+$$
              闭环稳定当且仅当 $Z = 0$，即正频半图净穿越数满足 $N_+ = P/2$。</li>
          </ol>`,
          noteHtml: R`<p><strong>本页底部红字两条必记规则：</strong>第一，当开环存在原点极点（$s=0$，即积分环节）时，在围线绕行约定中将它划在<strong>左半平面</strong>处理，<strong>绝对不能算进 $P$ 里</strong>（例如 $\frac{K}{s(Ts+1)}$ 的 $P=0$）；第二，开环不稳定（$P>0$）时，只要负反馈能凑出足够的逆时针包围使 $Z=0$，闭环照样可以稳定。</p>`,
          teacher: [
            {
              time: "第18讲 57:05–62:14",
              text: R`老师强调幅角原理的复变推导用来帮助理解即可，<strong>做题时第一要务是分清 $P$（开环右半平面极点数）和 $Z$（闭环右半平面极点数）</strong>，只画正频率半图时牢记公式要乘以 2，即 $Z = P - 2N_+$。`
            }
          ]
        },
        {
          id: "ch5-s082",
          pageLabel: "p.41 下",
          pdfPage: 41,
          src: "assets/slides_hd/ch5_p041_2.jpg",
          title: "应用例题（一）：三阶惯性环节系统求稳定增益范围",
          level: "normal",
          explainHtml: R`<p>下面通过三道典型例题把 Nyquist 判据用活。第一题是工程中最常见的<strong>三阶最小相位 0 型系统</strong>：</p>
          $$G(s) = \frac{K}{(T_1 s+1)(T_2 s+1)(T_3 s+1)},\qquad T_1=0.1\,\text{s},\; T_2=0.05\,\text{s},\; T_3=0.01\,\text{s}$$
          <p><strong>先定 $P$ 再看草图：</strong>三个时间常数均为正，三个开环极点 $-10, -20, -100$ 全部位于左半平面，因此开环稳定、<strong>$P=0$</strong>。草图从正实轴 $(K,0)$ 出发，随 $\omega$ 增大相角从 $0^\circ$ 连续滞后到 $-270^\circ$，依次经过第四、第三、第二象限并从正上方切入原点，必然与负实轴交于一点 $a$。</p>
          <p>因为 $P=0$，闭环稳定要求曲线不包围 $(-1,j0)$，从图上一眼就能看出等价条件：<strong>负实轴交点 $a$ 必须落在 $(-1,j0)$ 点的右侧</strong>，即 $U(\omega_a) > -1$。</p>`
        },
        {
          id: "ch5-s083",
          pageLabel: "p.42 上",
          pdfPage: 42,
          src: "assets/slides_hd/ch5_p042_1.jpg",
          title: "应用例题（一）求解：负实轴交点推导与临界增益 K < 19.8",
          level: "key",
          explainHtml: R`<p>本页展示的是将 $G(j\omega)$ 分母有理化拆出 $U(\omega)+jV(\omega)$ 的标准推导；在考场手算时，遇到分子仅为常数 $K$ 的情形，有一个省去通分的<strong>免有理化速算法</strong>——直接把分母展开成实部加虚部，令<strong>分母虚部等于 0</strong> 即可（因为常数除以纯实数仍是纯实数）：</p>
          <ol>
            <li><strong>展开分母</strong>：
              $$D(j\omega) = (1+jT_1\omega)(1+jT_2\omega)(1+jT_3\omega) = \big[1-(T_1T_2+T_2T_3+T_3T_1)\omega^2\big] + j\omega\big[(T_1+T_2+T_3) - T_1T_2T_3\omega^2\big]$$
            </li>
            <li><strong>令虚部为 0 求交点频率 $\omega_a$</strong>（$\omega>0$）：
              $$(T_1+T_2+T_3) - T_1T_2T_3\omega_a^2 = 0 \implies \omega_a = \sqrt{\frac{T_1+T_2+T_3}{T_1T_2T_3}} = \sqrt{\frac{0.16}{0.00005}} = \sqrt{3200} \approx 56.57\,\text{rad/s}$$
            </li>
            <li><strong>代回实部得负实轴交点坐标</strong>：此时分母实部为 $1 - (0.005+0.0005+0.001)\times 3200 = 1 - 20.8 = -19.8$，故交点横坐标为 $U(\omega_a) = -\dfrac{K}{19.8}$。若按字母化简，可得本页底部的对称通式：
              $$0 < K < 2 + \frac{T_1}{T_2} + \frac{T_1}{T_3} + \frac{T_2}{T_1} + \frac{T_2}{T_3} + \frac{T_3}{T_1} + \frac{T_3}{T_2}$$
            </li>
            <li><strong>代入本题数值</strong>：$2 + 2 + 10 + 0.5 + 5 + 0.1 + 0.2 = 19.8$，由 $U(\omega_a) > -1$ 解得闭环稳定范围为 <strong>$0 < K < 19.8$</strong>。</li>
          </ol>`,
          noteHtml: R`<p><strong>5 秒交叉验算技巧：</strong>这类三阶题算完后，顺手写出闭环特征方程 $0.00005s^3+0.0065s^2+0.16s+(1+K)=0$，套三阶劳斯条件 $a_1a_2 > a_0a_3 \implies 0.0065\times 0.16 > 0.00005(1+K) \implies 20.8 > 1+K \implies K < 19.8$，两边一致就能确保万无一失。</p>`,
          quizIds: ["q-ch5-07"]
        },
        {
          id: "ch5-s084",
          pageLabel: "p.42 下",
          pdfPage: 42,
          src: "assets/slides_hd/ch5_p042_2.jpg",
          title: "经典反例（二）：开环不稳定系统 K/(Ts-1) 判稳",
          level: "key",
          explainHtml: R`<p>这道题专门用来打破“开环增益 $K$ 越大系统越不稳定”的思维定势。给定开环传递函数 $G(s)H(s) = \dfrac{K}{Ts-1}\;(K>0, T>0)$：</p>
          <ol>
            <li><strong>第一步数 $P$</strong>：分母 $Ts-1=0$ 有一个正实根 $s = +1/T > 0$，因此开环不稳定，<strong>$P=1$</strong>。</li>
            <li><strong>第二步画正频 Nyquist 轨迹</strong>：令 $s=j\omega$ 并有理化：
              $$G(j\omega)H(j\omega) = \frac{K}{-1 + jT\omega} = \frac{-K - jKT\omega}{1 + (T\omega)^2}$$
              当 $\omega=0$ 时，起点在负实轴 <strong>$(-K, 0)$</strong>；随 $\omega$ 增大，实部和虚部都为负，轨迹在第三象限顺着一个半径 $K/2$、圆心 $(-K/2, 0)$ 的<strong>下半圆</strong>走向原点 $(0,0)$（$\omega=\infty$）。补上关于实轴对称的负频上半圆，完整轨迹就是一个<strong>逆时针方向</strong>的圆。</li>
            <li><strong>第三步分情况判稳</strong>：
              <ul>
                <li><strong>当 $K > 1$</strong>：起点 $-K$ 在 $-1$ 的左侧，整个逆时针圆把 $(-1,j0)$ 完整包在里面 1 圈（用正频半图记为起点向下离开负实轴，即正半次穿越 $N_+ = +\frac{1}{2}$），$Z = P - 2N_+ = 1 - 1 = 0 \implies$ <strong>闭环稳定</strong>；</li>
                <li><strong>当 $0 < K < 1$</strong>：圆整个缩在 $(-1,0)$ 之间，不包围 $(-1,j0)$，$N_+=0 \implies Z=1 \implies$ <strong>闭环不稳定</strong>；</li>
                <li><strong>当 $K = 1$</strong>：轨迹起点恰好踩在 $(-1,j0)$ 上，闭环特征根落在原点，系统<strong>临界稳定</strong>。</li>
              </ul>
            </li>
          </ol>`,
          noteHtml: R`<p><strong>课件插图印刷纠偏：</strong>本页右下角插图里，蓝线上的增大箭头方向是正确的（从 $-K$ 往下弯向原点），但文字标注不小心把 <code>ω=0</code> 和 <code>ω=∞</code> 印反了——左侧起点 $(-K,0)$ 应当是 <strong>$\omega=0$</strong>，右侧原点应当是 <strong>$\omega=\infty$</strong>。</p>`,
          teacher: [
            {
              time: "第18讲 67:00–69:58",
              text: R`老师借本题着重提醒：“很多同学以为开环增益 $K$ 越大系统越不稳定，<strong>这条规律只适用于常规最小相位系统</strong>；对于开环不稳定的 $K/(Ts-1)$，反而是 $K>1$ 才能靠负反馈稳住。”`
            }
          ],
          quizIds: ["q-ch5-08"]
        },
        {
          id: "ch5-s085",
          pageLabel: "p.43 上",
          pdfPage: 43,
          src: "assets/slides_hd/ch5_p043_1.jpg",
          title: "应用例题（三）：纯延迟环节 e^(-Ts) 对稳定性的不利影响",
          level: "key",
          explainHtml: R`<p>对于不含延迟的常规一阶、二阶最小相位系统，例如 $G_0(s)H_0(s)=\dfrac{1}{s(s+1)}$（对应图中 $T=0$ 的最右侧曲线），其相角始终在 $(-90^\circ, -180^\circ)$ 之间，轨迹全程待在第三象限，永远不会碰到负实轴，因此无论怎么调增益都是<strong>绝对稳定</strong>的。</p>
          <p>但一旦串联纯延迟环节 $e^{-Ts}$（如汽车发动机的进气燃烧延迟、网络通信传输延迟），频率特性变为：</p>
          $$G(j\omega)H(j\omega) = \frac{1}{j\omega(1+j\omega)}e^{-j\omega T}$$
          <p>纯延迟的幅值恒为 $1$，不缩小轨迹长度，却会把每一个频率点顺时针额外旋转 $-\omega T$ 弧度。随着延迟时间 $T$ 从 $0 \to 0.5 \to 1$ 增大，曲线不断向左上方甩出第三象限，闯入第二象限甚至第一象限绕向原点；当 $T$ 足够大时，曲线越过 $(-1,j0)$ 点左侧将其包围，原本稳定的二阶系统立刻失稳。</p>
          <p>这一页同时也凸显了频域法的一大优势：面对含有超越函数 $e^{-Ts}$ 的时滞系统，第三章的劳斯判据无法直接套用，而 Nyquist 判据无需任何近似就能直接作图判稳。</p>`
        },
        {
          id: "ch5-s086",
          pageLabel: "p.43 下",
          pdfPage: 43,
          src: "assets/slides_hd/ch5_p043_2.jpg",
          title: "复杂轨迹示例：开环不稳定（P=2）但闭环稳定",
          level: "normal",
          explainHtml: R`<p>这一页给出一张绕圈比较复杂的开环轨迹，用来演示开环不稳定系统如何实现闭环稳定：已知开环右极点数 $P=2$，图中只画了正频率半支（$\omega: 0^+\to+\infty$），可以看到它围绕 $(-1,j0)$ 逆时针转了 1 圈（对应半图净逆时针圈数 $N_+=1$），代入半图公式：</p>
          $$Z = P - 2N_+ = 2 - 2\times 1 = 0$$
          <p>右半平面闭环极点数为 $0$，系统闭环稳定。不过大家看这张交错打结的图就会发现一个实际痛点：<strong>曲线稍微复杂一点，靠肉眼去数“到底逆时针包了几圈”很容易看花眼</strong>。怎样才能机械化、零出错地数出 $N_+$？接下来立刻介绍极好用的“穿越法”。</p>`
        },
        {
          id: "ch5-s087",
          pageLabel: "p.44 上",
          pdfPage: 44,
          src: "assets/slides_hd/ch5_p044_1.jpg",
          title: "四阶开环稳定系统 Nyquist 判稳实例",
          level: "normal",
          explainHtml: R`<p>再看一个四阶具体数字实例：$G(s)=\dfrac{5(s+20)}{s(s+4.59)(s^2+3.415s+16.35)}$（单位反馈）。</p>
          <ol>
            <li><strong>先判开环极点求 $P$</strong>：解开环特征方程 $D_K(s)=0$ 得 $s_1=0$（原点极点按规则划在左半平面，不计入 $P$）、$s_2=-4.59$、$s_{3,4}\approx -1.71 \pm j3.67$，全无右半平面极点，故 <strong>$P=0$</strong>；</li>
            <li><strong>描点看交轴位置</strong>：将 $s=j\omega$ 代入算出 $\omega=2, 2.4, 3, 3.4, 4, 5$ 等若干点连成右侧曲线，它在 $\omega\approx 3.3\,\text{rad/s}$ 处穿过负实轴约 $-0.43$，离 $(-1,j0)$ 还远得很，没有包围 $(-1,j0)$，故闭环系统稳定。</li>
          </ol>`,
          noteHtml: R`<p><strong>扫描图三处排版笔误提醒：</strong>图中 $s_{3,4}$ 的虚部应为 $3.67$（错印成了 $36.8$）；$G(j\omega)$ 分母一次项应为 $j3.415\omega$（错印成了 $s$）；原点处是高频终点应标 $\omega=\infty$（错印成了 $\omega=0$）。这些小瑕疵不影响结论。</p>`
        },
        {
          id: "ch5-s088",
          pageLabel: "p.44 下",
          pdfPage: 44,
          src: "assets/slides_hd/ch5_p044_2.jpg",
          title: "Nyquist 稳定判据穿越法：盯住 (-∞, -1) 与正负穿越定义",
          level: "key",
          explainHtml: R`<p>为了解决复杂轨迹不好数“包围圈数”的难题，工程上统一使用<strong>穿越法</strong>。它的几何思想非常巧妙：从临界点 $(-1, j0)$ 向正左方拉一条水平射线——也就是 <strong>$(-\infty, -1)$ 这段负实轴</strong>。一条封闭曲线每逆时针围绕 $(-1,j0)$ 转一圈，就必然从上往下横切过这条射线一次；每顺时针转一圈，就必然从下往上横切过一次。</p>
          <p>因此，不需要去管曲线绕得有多花哨，只要<strong>顺着 $\omega$ 增大的箭头方向，只盯住 $(-1, j0)$ 左边的负实轴 $(-\infty, -1)$</strong>，数交点方向就行：</p>
          <ul>
            <li><strong>正穿越（记 $+1$）</strong>：顺箭头<strong>由上而下</strong>穿过 $(-\infty, -1)$（相角在增大、相当于逆时针绕 $(-1,j0)$）；</li>
            <li><strong>负穿越（记 $-1$）</strong>：顺箭头<strong>由下而上</strong>穿过 $(-\infty, -1)$（相角在减小、相当于顺时针绕 $(-1,j0)$）；</li>
            <li><strong>无效穿越（记 $0$）</strong>：穿过 $(-1, 0)$ 之间（在 $-1$ 右边），或者只是相切擦边弹回没有跨过去，一律不计数。</li>
          </ul>
          <p>把正频段所有正穿越次数 $N_{\text{正}}$ 减去负穿越次数 $N_{\text{负}}$，得到的净差 $N_+ = N_{\text{正}} - N_{\text{负}}$，就是半图公式 $Z=P-2N_+$ 里的 $N_+$。</p>`
        },
        {
          id: "ch5-s089",
          pageLabel: "p.45 上",
          pdfPage: 45,
          src: "assets/slides_hd/ch5_p045_1.jpg",
          title: "穿越法数点演练（P=0 与 P=2 两张经典复杂轨迹）",
          level: "normal",
          explainHtml: R`<p>拿这两张看着很吓人的曲线练练手，马上就能体会穿越法有多省心。找准 $(-1,j0)$ 的位置，拿手指遮住它右边的所有部分，只看 $(-1,j0)$ 左侧的负实轴：</p>
          <ul>
            <li><strong>左图（$P=0$）</strong>：从 $\omega=0$ 沿箭头出发，先在 $-1$ 右侧进出不管它；随后在 $(-1,j0)$ 左侧，曲线先<strong>由下而上</strong>穿负实轴 1 次（标 <code>-</code>，记 $-1$），绕个小弯再在最左侧<strong>由上而下</strong>穿负实轴 1 次（标 <code>+</code>，记 $+1$），最后回到原点。净穿越 $N_+ = (+1) + (-1) = 0$。</li>
            <li><strong>右图（$P=2$）</strong>：同样只盯 $(-1,j0)$ 左侧负实轴，按箭头顺序共遇到 3 次穿越——1 次由下而上（标 <code>-</code>）和 2 次由上而下（标 <code>+</code>、<code>+</code>）。净穿越 $N_+ = (+1) + (+1) + (-1) = +1$。</li>
          </ul>`
        },
        {
          id: "ch5-s090",
          pageLabel: "p.45 下",
          pdfPage: 45,
          src: "assets/slides_hd/ch5_p045_2.jpg",
          title: "半次穿越的判定规则（+1/2 与 -1/2）",
          level: "key",
          explainHtml: R`<p>如果正频轨迹的<strong>起点（$\omega=0$）或终点（$\omega=\infty$）恰好就踩在 $(-\infty, -1)$ 负实轴上</strong>，那它既没有“穿过去”，又确实从负实轴出发或到达负实轴，算几次穿越？答案是算<strong>半次穿越（$\pm\frac{1}{2}$）</strong>。</p>
          <p><strong>为什么恰好是半次？</strong>别忘了完整的 Nyquist 曲线包含关于实轴对称的负频半支。在 $(-\infty,-1)$ 上的一个起点，负频半支从上方到达该点，正频半支从该点继续向下离开，正负两半正好拼成 <strong>1 次完整的由上而下正穿越</strong>；既然现在只画正频这一半，自然分摊一半，记为 <strong>$+\frac{1}{2}$</strong>。</p>
          <p>对照本页左右两图，方向口诀与整次穿越完全统一，不用额外背新规则：</p>
          <ul>
            <li><strong>左图（$+\frac{1}{2}$ 次穿越）</strong>：起点在 $(-\infty,-1)$ 上，顺箭头<strong>向下离开</strong>（趋势朝下为正）；</li>
            <li><strong>右图（$-\frac{1}{2}$ 次穿越）</strong>：从第三象限顺箭头<strong>向上到达</strong>终点并停在 $(-\infty,-1)$ 上（趋势朝上为负）。</li>
          </ul>`
        },
        {
          id: "ch5-s091",
          pageLabel: "p.46 上",
          pdfPage: 46,
          src: "assets/slides_hd/ch5_p046_1.jpg",
          title: "穿越法稳定判据充要条件汇总（N+ = P/2）",
          level: "key",
          explainHtml: R`<p>把前面两页合并，得到考场最直接的 <strong>Nyquist 穿越法稳定判据</strong>：</p>
          <p>当 $\omega$ 从 $0^+$ 变化到 $+\infty$ 时，如果开环 Nyquist 曲线在 $(-1,j0)$ 点左侧负实轴 $(-\infty,-1)$ 上的正负穿越次数之差满足</p>
          $$N_+ = N_{\text{正}} - N_{\text{负}} = \frac{P}{2} \qquad (\text{即 } Z = P - 2N_+ = 0)$$
          <p>且曲线不通过 $(-1,j0)$ 点，则闭环系统稳定；否则闭环系统不稳定（且右半平面闭环极点数就是 $Z = P - 2N_+$）。</p>
          <p>回看下方两张图立刻下结论：左图 $P=0, N_+=0=0/2 \implies$ 开环稳定、闭环稳定；右图 $P=2, N_+=+1=2/2 \implies$ 开环不稳定、但闭环稳定。</p>`
        },
        {
          id: "ch5-s092",
          pageLabel: "p.46 下",
          pdfPage: 46,
          src: "assets/slides_hd/ch5_p046_2.jpg",
          title: "穿越法复验：一步拆解 p.43 下复杂轨迹",
          level: "normal",
          explainHtml: R`<p>用刚学完的穿越法回头重看 p.43 下那张令人眼花的 $P=2$ 轨迹，感受一下效率提升：在 $(-1,j0)$ 点左边负实轴上一共 3 个交点，顺着箭头标出红字 <code>+</code>（下穿）、<code>+</code>（下穿）、<code>-</code>（上穿），心算 $N_+ = 1 + 1 - 1 = +1 = P/2$，瞬间确认 $Z=0$、闭环稳定，完全不用费力追踪每一圈怎么闭合。</p>`
        },
        {
          id: "ch5-s093",
          pageLabel: "p.47 上",
          pdfPage: 47,
          src: "assets/slides_hd/ch5_p047_1.jpg",
          title: "半次穿越图解验证：P=1 的完整闭圆（回扣 K/(Ts-1)）",
          level: "normal",
          explainHtml: R`<p>本页把 $P=1$ 系统（如前面做过的 $\frac{K}{Ts-1},\; K>1$）的正频实线半圆（$\omega: 0\to+\infty$）与负频虚线半圆（$\omega: -\infty\to 0$）画在同一张图上，直观验证半次穿越的合理性：</p>
          <p>看整个闭圆，它逆时针完整包围 $(-1,0)$ 一圈（$N=1$），$Z=P-N=1-1=0$ 闭环稳定；若只看正频实线下半圆，它从 $(-1,0)$ 左侧的 $\omega=0$ 出发向下离开，记 $N_+ = +\frac{1}{2}$，代入半图公式 $Z=P-2N_+ = 1 - 2\times\frac{1}{2} = 0$，结论严丝合缝。</p>`
        },
        {
          id: "ch5-s094",
          pageLabel: "p.47 下",
          pdfPage: 47,
          src: "assets/slides_hd/ch5_p047_2.jpg",
          title: "开环含有积分环节（ν=1, 2）：为什么必须补无穷远辅助圆弧",
          level: "key",
          explainHtml: R`<p>如果开环传递函数分母含有 $s^\nu$（积分环节，即原点处有 $\nu$ 重零根），在 $\omega=0$ 时幅值趋于无穷大，正频 Nyquist 曲线是一条没有起点封闭端的开放曲线。这时怎么闭合它、才能正确套用幅角原理数穿越？</p>
          <p><strong>背后的复变映射原理（听懂就不容易画反方向）：</strong>因为 $s=0$ 是开环极点，Nyquist 围线不能直接从原点轧过去，必须在 $s$ 平面上以极小半径 $\varepsilon\to 0^+$ <strong>向右半平面绕一个小半圆躲开原点</strong>（这样原点极点就被划在了左半平面，不计入 $P$）。对于正频半支，小半圆上点的坐标为 $s = \varepsilon e^{j\theta}$，$\theta$ 从 $0^\circ$ 逆时针转到 $+90^\circ$；代入开环低频近似 $G(s)H(s) \approx \dfrac{K}{s^\nu} = \dfrac{K}{\varepsilon^\nu}e^{-j\nu\theta}$：</p>
          <ul>
            <li>模长 $K/\varepsilon^\nu \to \infty$（半径无穷大的圆弧）；</li>
            <li>相角 $-\nu\theta$ 从 $0^\circ$ 变化到 $-\nu\cdot 90^\circ$，也就是从正实轴出发沿<strong>顺时针方向</strong>转过 $\nu\times 90^\circ$。</li>
          </ul>
          <p>对照本页两张图：图 (a) 为 I 型（$\nu=1$），虚线大圆弧从 $+\infty$ 顺时针转 $90^\circ$ 经第四象限接到 $\omega=0^+$；图 (b) 为 II 型（$\nu=2$），虚线大圆弧从 $+\infty$ 顺时针转 $180^\circ$ 经第四、第三象限接到负实轴左侧的 $\omega=0^+$。</p>`
        },
        {
          id: "ch5-s095",
          pageLabel: "p.48 上",
          pdfPage: 48,
          src: "assets/slides_hd/ch5_p048_1.jpg",
          title: "含积分环节无穷远辅助圆弧作图法则（ν=3 与必画规范）",
          level: "key",
          explainHtml: R`<p>把上一页的推导浓缩成考场直接可用的<strong>最小相位含积分补弧通则</strong>：只要系统开环增益 $K>0$ 且低频不含负号（最小相位），<strong>辅助大圆弧的起点始终在无穷远的正实轴 $(+\infty, j0)$ 上，沿顺时针方向以无穷大半径转过 $\nu\times 90^\circ$，正好连到正频曲线的 $\omega=0^+$ 起始端</strong>。</p>
          <p>看本页图 (c) 的 <strong>III 型系统（$\nu=3$）</strong>，最能明白为什么少画这段虚线就会判错稳：辅助圆弧顺时针转了 $270^\circ$（依次扫过第四、第三、第二象限，最后接到 $+j\infty$），它在无穷远处<strong>由下而上穿过了一次负实轴（贡献 $-1$ 次负穿越）</strong>，随后实线从 $+j\infty$ 出发由上而下穿过负实轴一次（贡献 $+1$ 次正穿越），两者相抵才得到真实的穿越数。如果偷懒不画虚线圆弧，就会漏掉那次 $-1$，导致结论完全相反。</p>`,
          noteHtml: R`<p><strong>高阶避坑（第 18 讲收课反例 · 非最小相位含积分）：</strong>如果开环含积分同时分母还有 $(s-a)$ 这类右半平面极点，例如 $L(s)=\dfrac{K(s+3)}{s(s-1)}$，当 $s\to 0$ 时低频表现像 $-\dfrac{3K}{s}$（多了一个负号），其 $\omega=0^+$ 起点在<strong>正虚轴 $+j\infty$</strong> 而非负虚轴。此时不能盲抄“从 $+\infty$ 起笔”，而应代 $s=\varepsilon e^{j\theta}\;(\theta:0\to 90^\circ)$ 看 $L(s)\sim \frac{-3K}{\varepsilon}e^{-j\theta}$，可知辅助圆弧是从<strong>负实轴 $-\infty$</strong> 起笔、顺时针转 $90^\circ$ 到 $+j\infty$（并在起点 $-\infty$ 处向上离开，贡献 $-\frac{1}{2}$ 次穿越）。</p>`,
          teacher: [
            {
              time: "第18讲 90:17–90:37",
              text: R`戴老师在课堂发出硬性作图要求：“考试画含积分环节的 Nyquist 判稳图时，<strong>必须把无穷远辅助圆弧画在答卷里面并标出顺时针方向，不要跟我说无穷远画到试卷外面去了，不画是不算分的</strong>。”`,
              audio: "../核对资料/1951787_5413-5441.mp3"
            }
          ]
        },
        {
          id: "ch5-s096",
          pageLabel: "p.48 下",
          pdfPage: 48,
          src: "assets/slides_hd/ch5_p048_2.jpg",
          title: "含积分环节判稳标准示范：G(s) = K / [s(Ts+1)]",
          level: "normal",
          explainHtml: R`<p>本页给出最基础的 I 型二阶系统 $G(s)=\dfrac{K}{s(Ts+1)}\;(K>0, T>0)$ 的规范判稳步骤，照着写就能拿满过程分：</p>
          <ol>
            <li><strong>定 $P$</strong>：开环极点为 $s_1=0$ 和 $s_2=-1/T$，原点极点按规定归入左半平面，故开环右极点数 <strong>$P=0$</strong>；</li>
            <li><strong>画正频曲线并补辅助弧</strong>：$\omega=0^+$ 起点在渐近线 $U=-KT$ 的正下方（$-j\infty$），全程位于第三象限，随 $\omega$ 增大沿箭头趋向原点（切入角 $-180^\circ$）；同时必须补画从正实轴 $\omega=0$（$+\infty$）出发、<strong>顺时针转 $90^\circ$</strong> 连向 $\omega=0^+$ 的虚线大圆弧；</li>
            <li><strong>数穿越下结论</strong>：整条闭合路径与负实轴 $(-\infty,-1)$ 无任何交点，$N_+=0 \implies Z = P - 2N_+ = 0$，故闭环系统对任意正参数 $K, T$ 均稳定。</li>
          </ol>`
        },
        {
          id: "ch5-s097",
          pageLabel: "p.49 上",
          pdfPage: 49,
          src: "assets/slides_hd/ch5_p049_1.jpg",
          title: "Nyquist 图与 Bode 图的几何对应关系",
          level: "key",
          explainHtml: R`<p>前面学了 Nyquist 判稳，但实际工程里高阶系统画 Nyquist 图很费劲，画 Bode 折线却轻而易举。能不能直接在 Bode 图上判稳？完全可以——因为 Bode 图只是把极坐标的 Nyquist 图“拉直摊平”了。对照本页左右两图，把四条一一对应关系牢记在心：</p>
          <ul>
            <li><strong>单位圆 $|GH|=1 \longleftrightarrow 0\,\text{dB}$ 水平线</strong>：因为 $20\lg 1 = 0\,\text{dB}$；单位圆以外（$|GH|>1$）对应幅频 <strong>$L(\omega) > 0\,\text{dB}$</strong> 的区域，单位圆以内（$|GH|<1$）对应 <strong>$L(\omega) < 0\,\text{dB}$</strong> 的区域；</li>
            <li><strong>负实轴 $\longleftrightarrow -180^\circ$（$-\pi$）水平线</strong>：因为负实轴上所有复数的辐角都是 $-180^\circ$（或其 $\pm 360^\circ$ 整数倍）；</li>
            <li><strong>交点频率逐一对齐</strong>：看图上标的四个频率——$\omega_1, \omega_2$ 在单位圆外穿负实轴，对应到 Bode 图里正好落在 $L(\omega)>0\,\text{dB}$ 区间穿 $-180^\circ$；$\omega_3$ 在单位圆上对应 $L(\omega_3)=0\,\text{dB}$；$\omega_4$ 在单位圆内穿负实轴，对应 $L(\omega)<0\,\text{dB}$ 区间；</li>
            <li><strong>无穷远顺时针辅助圆弧 $\longleftrightarrow$ 相频图最左端的竖直红虚线</strong>：在 $\omega\to 0^+$ 的极低频处，顺时针转 $-\nu\cdot 90^\circ$ 对应从上往下垂直画一条长度 $\nu\cdot 90^\circ$ 的虚线连到起点 $\varphi(0^+)$（例如 I 型最小相位从 $0^\circ$ 向下连到 $-90^\circ$）。</li>
          </ul>`,
          noteHtml: R`<p><strong>课件左侧公式笔误纠正：</strong>本页左下角红字把辅助线起点误印成了 <code>φ(0+) - ν·90°</code>，其实应为 <strong>$\varphi(0^+) + \nu\cdot 90^\circ$</strong> 向下连至 $\varphi(0^+)$（最小相位系统即从 $0^\circ$ 向下连至 $-\nu\cdot 90^\circ$），右侧插图里的红色虚线是从 $0^\circ$ 连到 $-90^\circ$，画法是完全正确的。</p>`
        },
        {
          id: "ch5-s098",
          pageLabel: "p.49 下",
          pdfPage: 49,
          src: "assets/slides_hd/ch5_p049_2.jpg",
          title: "Bode 图正负穿越方向为何与 Nyquist 图相反",
          level: "key",
          explainHtml: R`<p>这一页解决 Bode 图判稳里<strong>头号易错点</strong>：为什么 Nyquist 图是“由上而下”为正穿越，而 Bode 图反而是“由下而上”为正穿越？</p>
          <p><strong>不要死背，从物理含义（相角增减）一秒打通：</strong></p>
          <ul>
            <li>在 Nyquist 极坐标平面上，逆时针转动意味着<strong>相角增大（相角滞后减小）</strong>。当曲线在负实轴附近逆时针穿过 $(-1,j0)$ 左侧时，它是从第二象限（如 $-190^\circ$）进入第三象限（如 $-170^\circ$），画面上表现为<strong>由上而下</strong>；</li>
            <li>摊平到 Bode 相频图后，纵轴朝上是相角增大的方向，$-170^\circ$ 在 $-180^\circ$ 上面，$-190^\circ$ 在 $-180^\circ$ 下面。因此同样是“从 $-190^\circ$ 变到 $-170^\circ$（滞后减小）”，画在 Bode 图上就必然是<strong>由下而上穿过 $-180^\circ$ 线</strong>。</li>
          </ul>
          <p>结合图上的 $\omega_1, \omega_2, \omega_4$ 马上核对：$\omega_1$ 处 $L>0\,\text{dB}$ 且相频由上而下穿 $-180^\circ$（负穿越 $-1$）；$\omega_2$ 处 $L>0\,\text{dB}$ 且相频由下而上穿 $-180^\circ$（正穿越 $+1$）；$\omega_4$ 处虽然相频由上而下穿了 $-180^\circ$，但对应上方幅频已经掉到 $0\,\text{dB}$ 以下（单位圆内），<strong>直接忽略不计数</strong>。</p>`,
          teacher: [
            {
              time: "第19讲 34:04–37:37",
              text: R`老师反复叮嘱：“大家务必把方向分清：Nyquist 图从上往下是正穿越，而 <strong>Bode 图在 $L(\omega)>0\,\text{dB}$ 区间里，从下往上穿 $-180^\circ$ 才是正穿越</strong>，两张图上下方向恰好相反，千万不要搞混。”`
            }
          ]
        },
        {
          id: "ch5-s099",
          pageLabel: "p.50 上",
          pdfPage: 50,
          src: "assets/slides_hd/ch5_p050_1.jpg",
          title: "对数频率特性稳定判据（Bode 判稳）与方向对照表",
          level: "key",
          explainHtml: R`<p>综合前面两页，得到直接看 Bode 图判稳的<strong>三步标准流程</strong>：</p>
          <ol>
            <li><strong>圈区间</strong>：先看上方对数幅频图 $L(\omega)$，用铅笔把所有满足 <strong>$L(\omega) > 0\,\text{dB}$</strong> 的频段全部圈出来（落到 $0\,\text{dB}$ 以下的频段彻底划掉不看）；</li>
            <li><strong>数穿越</strong>：只看圈出来的频段对应的下方相频图 $\varphi(\omega)$（若有积分环节别忘补最左端辅助线），按“<strong>上穿 $-180^\circ$ 记 $+1$、下穿 $-180^\circ$ 记 $-1$</strong>”统计净穿越次数 $N_+ = N_{\text{正}} - N_{\text{负}}$（若起点/终点恰踩在 $-180^\circ$ 线上且 $L>0$，向上离去记 $+\frac{1}{2}$，向下离去记 $-\frac{1}{2}$）；</li>
            <li><strong>代公式</strong>：算闭环右半平面极点数 $Z = P - 2N_+$。当且仅当 <strong>$N_+ = P/2$</strong>（即 $Z=0$）时闭环稳定，否则不稳定。</li>
          </ol>
          <table class="nice-table">
            <thead><tr><th>穿越类型</th><th>Nyquist 图穿过 $(-\infty,-1)$ 段</th><th>Bode 图在 $L(\omega)>0\,\text{dB}$ 内穿过 $-180^\circ$ 线</th><th>相角变化本质</th></tr></thead>
            <tbody>
              <tr><td><strong>正穿越（$+1$）</strong></td><td>由上而下（$\downarrow$）</td><td><strong>由下而上（$\uparrow$）</strong></td><td>相角增大（滞后减小）</td></tr>
              <tr><td><strong>负穿越（$-1$）</strong></td><td>由下而上（$\uparrow$）</td><td><strong>由上而下（$\downarrow$）</strong></td><td>相角减小（滞后增大）</td></tr>
            </tbody>
          </table>`,
          quizIds: ["q-ch5-09"]
        },
        {
          id: "ch5-s100",
          pageLabel: "p.50 下",
          pdfPage: 50,
          src: "assets/slides_hd/ch5_p050_2.jpg",
          title: "Bode 判稳图例 1（P=2，闭环不稳定）",
          level: "normal",
          explainHtml: R`<p>接下来连续四页用典型图例把 Bode 判稳练到脱口而出。先看本题：题给开环右极点数 <strong>$P=2$</strong>，图上方已经用斜线标出了两段 $L(\omega) > 0\,\text{dB}$ 的有效频段：</p>
          <ul>
            <li>第一段有效频段内：下方相频曲线先由上而下穿 $-\pi$（记 $-1$），再由下而上穿 $-\pi$（记 $+1$）；</li>
            <li>两段斜线之间的低谷属于 $L(\omega) < 0\,\text{dB}$，其中发生的一次下穿和一次上穿全部无视；</li>
            <li>第二段小鼓包有效频段内：相频曲线由上而下穿 $-\pi$ 一次（记 $-1$）。</li>
          </ul>
          <p>合计 $N_+ = (-1) + (+1) + (-1) = -1$，代入判据得 $Z = P - 2N_+ = 2 - 2(-1) = 4 \neq 0$，因此<strong>闭环不稳定</strong>（闭环共有 4 个右半平面不稳定极点）。</p>`
        },
        {
          id: "ch5-s101",
          pageLabel: "p.51 上",
          pdfPage: 51,
          src: "assets/slides_hd/ch5_p051_1.jpg",
          title: "Bode 判稳图例 2（P=2，闭环稳定）",
          level: "normal",
          explainHtml: R`<p>对比上一页，同样是开环有 2 个右半平面极点（<strong>$P=2$</strong>），再顺着虚线对齐两段阴影区数一遍：</p>
          <ul>
            <li>左侧大块阴影区（$L>0$）：相频先下穿 $-\pi$（$-1$），再上穿 $-\pi$（$+1$），两者抵消；</li>
            <li>中间无阴影区（$L<0$）：虽然相频往下穿了一次 $-\pi$，但因为 $L<0$ 直接不算；</li>
            <li>右侧小块阴影区（$L>0$）：相频由下而上穿 $-\pi$ 一次（<strong>$+1$</strong>）；之后再往下穿 $-\pi$ 时已经出了虚线右界（幅频掉到了 $0\,\text{dB}$ 以下），也不计入。</li>
          </ul>
          <p>合计 $N_+ = (-1) + (+1) + (+1) = +1$，代入判据得 $Z = 2 - 2\times 1 = 0$，因此<strong>虽然开环不稳定，但闭环系统是稳定的</strong>。</p>`
        },
        {
          id: "ch5-s102",
          pageLabel: "p.51 下",
          pdfPage: 51,
          src: "assets/slides_hd/ch5_p051_2.jpg",
          title: "Bode 判稳图例 3（P=0，正负抵消后闭环稳定）",
          level: "normal",
          explainHtml: R`<p>本题开环稳定（<strong>$P=0$</strong>），起始相角 $-\pi/2$（I 型系统）。顺着虚线核对两段 $L>0$ 阴影区：</p>
          <ul>
            <li>第一段 $L>0$ 阴影内：相频先下穿 $-\pi$（$-1$）后上穿 $-\pi$（$+1$）；</li>
            <li>中间 $L<0$ 区间内：相频下穿 $-\pi$ 不计数；</li>
            <li>第二段 $L>0$ 阴影内：相频已经全程处于 $-\pi$ 线下方，没有与 $-\pi$ 线相交（记 $0$）。</li>
          </ul>
          <p>合计 $N_+ = (-1) + (+1) = 0 = P/2$，故 $Z=0$、<strong>闭环稳定</strong>。顺便体会一个有趣的控制现象：这是典型的<strong>条件稳定系统</strong>——如果盲目把增益调小让幅频曲线整体下移，使第一段上穿落到 $0\,\text{dB}$ 以下、只留下那次下穿在 $L>0$ 区内，系统反而会变成 $N_+=-1$ 而失稳。</p>`
        },
        {
          id: "ch5-s103",
          pageLabel: "p.52 上",
          pdfPage: 52,
          src: "assets/slides_hd/ch5_p052_1.jpg",
          title: "Bode 判稳综合实例：五阶含二重零极点系统",
          level: "key",
          explainHtml: R`<p>本页用一道完整的五阶传递函数把“画 Bode 图”和“Bode 判稳”串在一起演练：</p>
          $$G(s)H(s) = \frac{100(1.25s+1)^2}{s(5s+1)^2(0.02s+1)(0.005s+1)}$$
          <ol>
            <li><strong>先定 $P$ 与低频母线</strong>：分母极点 $0, -0.2$（二重）, $-50, -200$ 全不在右半平面，故 <strong>$P=0$</strong>；系统为 I 型，$K=100$，最低频段斜率 $-20\,\text{dB/dec}$，其延长线过点 $A(1, 20\lg 100 = 40\,\text{dB})$。</li>
            <li><strong>核对幅频折线拐点</strong>：$\omega_1=1/5=0.2$（二重惯性，斜率 $-20\to -60$）；$\omega_2=1/1.25=0.8$（二重微分，斜率 $-60\to -20$）；$\omega_3=1/0.02=50$（惯性，$-20\to -40$）；$\omega_4=1/0.005=200$（惯性，$-40\to -60$）。折线在 $\omega \approx 6.25\,\text{rad/s}$ 处穿过 $0\,\text{dB}$ 轴。</li>
            <li><strong>对照相频判稳</strong>：注意左侧纵轴是 $L(\omega)$，右侧纵轴是 $\varphi(\omega)$。在 $\omega=0.2\sim 0.8$ 之间，二重惯性一度把相角拽向 $-160^\circ$ 左右，但随即被 $\omega_2=0.8$ 处的二重微分稳稳托起回升到约 $-110^\circ$；直到 $\omega\approx 100$ 处相频曲线才真正穿过 $-180^\circ$，而此时幅频 $L(\omega)$ 早已跌破 $-25\,\text{dB}$。因此，在整个 $L(\omega) > 0\,\text{dB}$ 的频段内，$\varphi(\omega)$ 与 $-180^\circ$ 线<strong>没有任何交点</strong>，$N_+=0=P/2 \implies$ <strong>闭环稳定</strong>。</li>
          </ol>`,
          noteHtml: R`<p><strong>第六章预热伏笔：</strong>注意看这道题是怎么把一个险些跌破 $-180^\circ$ 的高阶系统救回来的——正是靠分子上那个在 $\omega_2=0.8$ 处介入的微分环节把中频斜率拉回了 $-20\,\text{dB/dec}$ 并抬高了相角。这就是下一章串联相位超前校正的核心思路。</p>`
        }
      ]
    },
    {
      id: "u-ch5-6",
      chapter: "ch5",
      shortTitle: "5.6 稳定裕量与三频段（p.52–64）",
      title: "第五章（6）· 稳定裕量计算、闭环频响与理想三频段",
      deck: "ch5",
      pptLabel: "第五章讲义.pdf（p.52下–64下，25页）",
      replayLabel: "第 19 讲后半、第 20 讲全讲（11-30、12-07）",
      slides: [
        {
          id: "ch5-s104",
          pageLabel: "p.52 下",
          pdfPage: 52,
          src: "assets/slides_hd/ch5_p052_2.jpg",
          title: "5.6 稳定性裕量节目录",
          level: "brief",
          explainHtml: R`<p>上一节解决了“绝对稳定性（稳还是不稳）”，本节进一步定量回答“相对稳定性（离失稳边界还有多远）”，依次讲解相对稳定概念、两个交界频率和两个稳定裕量的计算。</p>`
        },
        {
          id: "ch5-s105",
          pageLabel: "p.53 上",
          pdfPage: 53,
          src: "assets/slides_hd/ch5_p053_1.jpg",
          title: "工程上为什么必须留出足够的稳定裕度",
          level: "normal",
          explainHtml: R`<p>数学判据算出“闭环稳定”只是及格线，绝不代表实车装上去能放心跑。本页总结了四个无法回避的工程现实：建微分方程时忽略了高阶次要环节并做了线性化；质量、转动惯量、摩擦阻力等参数很难精确测准；实验辨识自带仪器与数据处理误差；车辆运行中油温、胎压、载重等参数还会随时间漂移。</p>
          <p>如果控制器只按刚好稳定来设计，参数稍微飘一点系统就会越过边界剧烈发散。因此工程设计必须要求系统离临界稳定边界保持明确的安全缓冲，也就是<strong>稳定裕度</strong>。</p>`
        },
        {
          id: "ch5-s106",
          pageLabel: "p.53 下",
          pdfPage: 53,
          src: "assets/slides_hd/ch5_p053_2.jpg",
          title: "相对稳定性在 s 平面的含义：最近虚轴根的距离 σ",
          level: "normal",
          explainHtml: R`<p>在第三章的 $s$ 平面视角下，虚轴是绝对稳定的边界线。闭环特征方程所有根里，离虚轴最近的那一对（或一个）极点到虚轴的水平距离记为 $\sigma$。因为它们对应的响应分量衰减速度按 $e^{-\sigma t}$ 决定，$\sigma$ 越大说明极点退进左半平面越深、衰减越快、离发散越远，这就是时域/复频域意义下的相对稳定性。</p>`
        },
        {
          id: "ch5-s107",
          pageLabel: "p.54 上",
          pdfPage: 54,
          src: "assets/slides_hd/ch5_p054_1.jpg",
          title: "相对稳定性在 GH 平面的含义：远离临界点 (-1, j0)",
          level: "normal",
          explainHtml: R`<p>把 $s$ 平面的虚轴边界映射到开环 $GH$ 平面，对应的临界边界就是点 <strong>$(-1, j0)$</strong>。看图中三条同一系统、不同开环增益 $K$ 的曲线：$K$ 很小时曲线躲在原点附近，离 $(-1,j0)$ 很远，相对稳定性好；$K$ 增大到中间那条时刚好轧过 $(-1,j0)$，进入临界振荡；$K$ 继续增大就把 $(-1,j0)$ 包了进去，系统彻底失稳。</p>
          <p>因此，在频域里衡量“系统有多稳”，本质上就是<strong>定量测量开环轨迹距离 $(-1, j0)$ 点还有多远</strong>。</p>`
        },
        {
          id: "ch5-s108",
          pageLabel: "p.54 下",
          pdfPage: 54,
          src: "assets/slides_hd/ch5_p054_2.jpg",
          title: "两大交界频率：增益交界频率 ωc 与相位交界频率 ωg",
          level: "key",
          explainHtml: R`<p>临界点 $(-1, j0)$ 在极坐标下同时由两个条件锁定：<strong>幅值等于 $1$</strong>（落在单位圆上）且<strong>相角等于 $-180^\circ$</strong>（落在负实轴上）。为了分别从“幅值”和“相位”两个方向量出轨迹离 $(-1,j0)$ 有多远，必须先定义两个核心频率：</p>
          <ul>
            <li><strong>增益交界频率（又称幅值穿越频率、剪切频率）$\omega_c$</strong>：开环轨迹与<strong>单位圆</strong>的交点频率，满足 $|G(j\omega_c)H(j\omega_c)| = 1$（即 $L(\omega_c)=0\,\text{dB}$）。</li>
            <li><strong>相位交界频率（又称相位穿越频率）$\omega_g$</strong>：开环轨迹与<strong>负实轴</strong>的交点频率，满足 $\varphi(\omega_g) = -180^\circ$。</li>
          </ul>
          <p>对照左侧图中开环稳定（$P=0$）的两条曲线（图中两对 $\omega_c, \omega_g$ 分别属于曲线 1 和曲线 2）：<strong>稳定系统（曲线 1，里圈内道）</strong>顺着 $\omega$ 增大箭头先在第三象限撞单位圆（$\omega_c$）、后在 $-1$ 右侧撞负实轴（$\omega_g$），即 <strong>$\omega_c < \omega_g$</strong>；<strong>不稳定系统（曲线 2，外圈甩大弯）</strong>先在 $-1$ 左侧撞负实轴（$\omega_g$）、再拐进第二象限撞单位圆（$\omega_c$），即 <strong>$\omega_c > \omega_g$</strong>。</p>`
        },
        {
          id: "ch5-s109",
          pageLabel: "p.55 上",
          pdfPage: 55,
          src: "assets/slides_hd/ch5_p055_1.jpg",
          title: "ωc 与 ωg 在 Bode 图上的直观读取与快速判稳",
          level: "key",
          explainHtml: R`<p>把上一页的 $\omega_c$ 和 $\omega_g$ 搬到 Bode 图上，读数更加一目了然：</p>
          <ul>
            <li><strong>$\omega_c$</strong> 就是幅频曲线 $L(\omega)$ 穿过 <strong>$0\,\text{dB}$ 线</strong>的横坐标；</li>
            <li><strong>$\omega_g$</strong> 就是相频曲线 $\varphi(\omega)$ 穿过 <strong>$-180^\circ$ 线</strong>的横坐标。</li>
          </ul>
          <p>对于常见的开环稳定单调衰减系统（$P=0$），对比右上“稳定系统”和右下“不稳定系统”可以一眼判稳：<strong>稳定时 $\omega_c$ 在 $\omega_g$ 左边（$\omega_c < \omega_g$）</strong>，此时在 $\omega_c$ 处相角还在 $-180^\circ$ 以上、在 $\omega_g$ 处幅值已经跌到 $0\,\text{dB}$ 以下；<strong>不稳定时 $\omega_c$ 在 $\omega_g$ 右边（$\omega_c > \omega_g$）</strong>，在 $\omega_c$ 处相角已跌破 $-180^\circ$、在 $\omega_g$ 处幅值仍在 $0\,\text{dB}$ 以上。</p>`
        },
        {
          id: "ch5-s110",
          pageLabel: "p.55 下",
          pdfPage: 55,
          src: "assets/slides_hd/ch5_p055_2.jpg",
          title: "相位裕量 γ 的定义、计算公式与工程范围",
          level: "key",
          explainHtml: R`<p>有了 $\omega_c$，立刻定义第一个核心指标——<strong>相位裕量（相角裕度）$\gamma$</strong>：</p>
          <p>在幅值恰好等于 $1$ 的增益交界频率 $\omega_c$ 处，看开环相角 $\varphi(\omega_c)$ 距离临界相角 $-180^\circ$ 还有多少余量：</p>
          $$\gamma = \varphi(\omega_c) - (-180^\circ) = 180^\circ + \varphi(\omega_c),\qquad \text{其中 } |G(j\omega_c)H(j\omega_c)| = 1$$
          <p><strong>物理意义极其直观：</strong>如果系统因为加入延迟环节或元件老化，开环相角在 $\omega_c$ 处<strong>再多滞后 $\gamma$ 度</strong>，轨迹就会顺时针转到刚好撞上 $(-1,j0)$ 点进入临界稳定。</p>
          <ul>
            <li>左图（稳定系统）：$\omega_c$ 落在第三象限（如 $\varphi(\omega_c)=-140^\circ$），则 $\gamma = 180^\circ - 140^\circ = +40^\circ > 0$，称为<strong>正相位裕量</strong>；</li>
            <li>右图（不稳定系统）：$\omega_c$ 落在第二象限（如 $\varphi(\omega_c)=-200^\circ$），则 $\gamma = 180^\circ - 200^\circ = -20^\circ < 0$，称为<strong>负相位裕量</strong>。</li>
          </ul>
          <p>工程设计中，一般要求相位裕量落在 <strong>$\gamma \approx 30^\circ\sim 60^\circ$</strong> 之间（最理想约 $45^\circ$）：太小会导致闭环阶跃超调大、振荡剧烈；过大则响应迟缓。</p>`
        },
        {
          id: "ch5-s111",
          pageLabel: "p.56 上",
          pdfPage: 56,
          src: "assets/slides_hd/ch5_p056_1.jpg",
          title: "幅值裕量 Kg 的定义、倍数与分贝计算",
          level: "key",
          explainHtml: R`<p>再从另一个维度，在相角恰好撞线（$\varphi(\omega_g)=-180^\circ$）的相位交界频率 $\omega_g$ 处，定义第二个核心指标——<strong>幅值裕量（增益裕度）$K_g$</strong>：</p>
          $$K_g = \frac{1}{|G(j\omega_g)H(j\omega_g)|},\qquad K_g(\text{dB}) = 20\lg K_g = -20\lg|G(j\omega_g)H(j\omega_g)| = -L(\omega_g)$$
          <p><strong>物理意义：</strong>它表示在不改变相角的前提下，开环增益<strong>还能再放大 $K_g$ 倍</strong>（或在 Bode 图上再整体向上平移 $K_g\,\text{dB}$），系统就会刚好把负实轴交点推到 $(-1,j0)$ 进入临界稳定。</p>
          <ul>
            <li>稳定系统：交点在单位圆内（$|GH|<1$，即 $L(\omega_g)<0\,\text{dB}$），因此倍数形式 <strong>$K_g > 1$</strong>，分贝形式 <strong>$K_g(\text{dB}) > 0\,\text{dB}$</strong>；</li>
            <li>不稳定系统：交点在单位圆外（$|GH|>1$，即 $L(\omega_g)>0\,\text{dB}$），因此倍数形式 <strong>$K_g < 1$</strong>，分贝形式 <strong>$K_g(\text{dB}) < 0\,\text{dB}$</strong>。</li>
          </ul>
          <p>工程上一般要求 <strong>$K_g > 6\,\text{dB}$</strong>（即增益至少还能承受 2 倍放大才不失稳）。</p>`,
          noteHtml: R`<p><strong>公式一步推回 + 防代反口诀：</strong>① <strong>$K_g$ 不是交点函数值，而是倒数</strong>：令 $K_g\cdot|GH(j\omega_g)|=1$（再放大几倍刚好撞 $-1$）得 $K_g=1/|GH(j\omega_g)|$，两边取 $20\lg$ 利用 $\lg(1/x)=-\lg x$ 即得 $K_g(\text{dB})=-20\lg|GH(j\omega_g)|=-L(\omega_g)$；② <strong>“交叉查——幅找相、相找幅”</strong>：算相位裕量 $\gamma$ 代幅值过 $0\,\text{dB}$ 的 $\omega_c$，算幅值裕量 $K_g$ 代相位过 $-180^\circ$ 的 $\omega_g$。</p>`
        },
        {
          id: "ch5-s112",
          pageLabel: "p.56 下",
          pdfPage: 56,
          src: "assets/slides_hd/ch5_p056_2.jpg",
          title: "稳定裕度应用的四条重要注意事项",
          level: "key",
          explainHtml: R`<p>这一页的四条结论几乎涵盖所有关于稳定裕度的判断与简答考点，逐条吃透：</p>
          <ol>
            <li><strong>$\gamma$ 和 $K_g$ 必须同时给出，缺一不可</strong>：只知道相位裕量很大并不保险——有可能曲线在 $\omega_c$ 处离 $(-1,j0)$ 很远，但随后绕了个弯在负实轴上紧擦着 $-0.95$ 穿过（$K_g$ 极小，增益微增就炸）；反之只看 $K_g$ 大也可能在单位圆上贴近 $(-1,j0)$（$\gamma$ 极小）。</li>
            <li><strong>对开环稳定系统（$P=0$）</strong>：$\gamma > 0^\circ$ 且 $K_g(\text{dB}) > 0\,\text{dB}$（即 $K_g>1$）同时成立，对应轨迹不包围 $(-1,j0)$，系统闭环稳定。</li>
            <li><strong>对开环不稳定系统（$P>0$）</strong>：因为闭环稳定恰恰要求轨迹去包围 $(-1,j0)$，此时稳定系统的 $\gamma$ 或 $K_g(\text{dB})$ <strong>完全可能是负值</strong>，不能机械套用“两个都大于 0 才稳定”。</li>
            <li><strong>最小相位系统斜率与型别的工程铁律</strong>：对最小相位系统，幅频斜率与相角滞后存在对应关系（斜率每陡 $-20\,\text{dB/dec}$，对应相角滞后倾向增加 $-90^\circ$）。为了保证 $\gamma \in [30^\circ, 60^\circ]$，在剪切频率 $\omega_c$ 处幅频斜率通常应为 <strong>$-20\,\text{dB/dec}$</strong>；若以 $-40\,\text{dB/dec}$ 穿过，即使稳定相位裕量也偏小；若降至 $-60\,\text{dB/dec}$ 则必然失稳。由此推出：<strong>一般 I 型系统稳定性好，II 型稳定性较差，III 型及以上基本不稳定</strong>。</li>
          </ol>`,
          teacher: [
            {
              time: "第20讲 13:19–17:56",
              text: R`老师重点强调第（4）条：“在 $\omega_c$ 附近斜率最好是 <strong>$-20\,\text{dB/dec}$</strong>；如果是 $-40$，即便稳定动态品质也很差；如果是 $-60$ 则<strong>一定不稳定</strong>。另外为保证稳定，<strong>系统型别一般不超过 II 型</strong>（III 型低频起步相角就到了 $-270^\circ$，相角裕量很难大于 $0$）。”`
            }
          ]
        },
        {
          id: "ch5-s113",
          pageLabel: "p.57 上",
          pdfPage: 57,
          src: "assets/slides_hd/ch5_p057_1.jpg",
          title: "例 5-10（第 1 步）：画折线与用直线方程求剪切频率 ωc",
          level: "key",
          explainHtml: R`<p>例 5-10 是第五章最核心的综合计算母题，完整串起了“尾一化 $\to$ 画 Bode 折线 $\to$ 算 $\omega_c, \gamma$ $\to$ 算 $\omega_g, K_g$ $\to$ 调增益平移规律”。题目给出 $G(s)H(s)=\dfrac{a}{s(s+1)(s+5)}$，先算 <strong>$a=10$</strong> 时的双裕量：</p>
          <ol>
            <li><strong>尾一标准化</strong>：分母提 <code>5</code> 得 $G(s)H(s) = \dfrac{K}{s(s+1)(0.2s+1)}$，其中 $K = a/5$，两个转折频率为 $\omega_{T1}=1$、$\omega_{T2}=5$。当 $a=10$ 时，<strong>$K=2$</strong>。</li>
            <li><strong>画出幅频折线并锁定 $\omega_c$ 所在频段</strong>：系统为 I 型，最左段（$\omega<1$）斜率 $-20\,\text{dB/dec}$，在 $\omega=1$ 处纵坐标恰为 $20\lg K = 20\lg 2 \approx +6.02\,\text{dB} > 0$。过了拐点 $\omega_{T1}=1$ 后斜率变为 $-40\,\text{dB/dec}$，走到下一个拐点 $\omega_{T2}=5$ 时高度降为 $6.02 - 40\lg 5 \approx 6.02 - 27.96 = -21.94\,\text{dB} < 0$。这说明<strong>折线一定在 $[1, 5]$ 这段 $-40\,\text{dB/dec}$ 直线上穿过 $0\,\text{dB}$ 轴</strong>。</li>
            <li><strong>用点斜式直线方程秒求折线 $\omega_c$</strong>：已知直线过 $(1,\; 20\lg 2)$ 和 $(\omega_c,\; 0)$，在对数横轴上斜率为 $-40$：
              $$\frac{0 - 20\lg 2}{\lg\omega_c - \lg 1} = -40 \implies 40\lg\omega_c = 20\lg 2 \implies \lg\omega_c = \frac{1}{2}\lg 2 \implies \omega_c = \sqrt{2} \approx 1.414\,\text{rad/s}$$
            </li>
          </ol>`,
          teacher: [
            {
              time: "第19讲 80:55–82:29",
              text: R`老师在课堂明确放宽计算要求：“高阶系统精确解 $|G(j\omega_c)|=1$ 往往是高次方程，手算非常困难。<strong>考试时用 Bode 图渐近线（折线）的直线方程算出 $\omega_c$，再代入相频式求 $\gamma$，我们完全认可</strong>，折线带来的一点误差是允许的。”`
            }
          ]
        },
        {
          id: "ch5-s114",
          pageLabel: "p.57 下",
          pdfPage: 57,
          src: "assets/slides_hd/ch5_p057_2.jpg",
          title: "例 5-10（第 2 步）：计算相位裕度 γ、ωg 与幅值裕度 Kg",
          level: "key",
          explainHtml: R`<p>接着上一页，继续算完 $a=10$（$K=2$）时的剩余三个量：</p>
          <ol>
            <li><strong>算相位裕度 $\gamma$</strong>：由 $G(j\omega)H(j\omega)=\dfrac{2}{j\omega(1+j\omega)(1+j0.2\omega)}$ 写出相频式 $\varphi(\omega) = -90^\circ - \arctan\omega - \arctan(0.2\omega)$，把 $\omega_c = \sqrt{2}\approx 1.414$ 代入：
              $$\gamma = 180^\circ + \varphi(\omega_c) = 90^\circ - \arctan(\sqrt{2}) - \arctan(0.2\sqrt{2}) \approx 90^\circ - 54.74^\circ - 15.79^\circ \approx 19.5^\circ$$
            </li>
            <li><strong>算相位交界频率 $\omega_g$</strong>：令 $\varphi(\omega_g) = -180^\circ$，即 $\arctan\omega_g + \arctan(0.2\omega_g) = 90^\circ$。利用“两正锐角之和为 $90^\circ \iff$ 两者正切值乘积为 $1$”的三角捷径：
              $$\omega_g \cdot (0.2\omega_g) = 1 \implies 0.2\omega_g^2 = 1 \implies \omega_g = \sqrt{5} \approx 2.236\,\text{rad/s}$$
              （也可直接把原分母 $j\omega(j\omega+1)(j\omega+5) = -6\omega^2 + j\omega(5-\omega^2)$ 令虚部为 0，同样秒得 $\omega_g=\sqrt{5}$。）</li>
            <li><strong>算幅值裕度 $K_g$</strong>：因为 $1 < \sqrt{5} < 5$，$\omega_g$ 依然落在 $-40\,\text{dB/dec}$ 这段折线上。用直线上两点 $(\omega_c, 0)$ 和 $(\omega_g, L(\omega_g))$ 列方程：
              $$\frac{0 - L(\omega_g)}{\lg\sqrt{2} - \lg\sqrt{5}} = -40 \implies L(\omega_g) = -40\lg\sqrt{\frac{5}{2}} = -20\lg 2.5 \approx -7.96\,\text{dB}$$
              因此折线法幅值裕度为 $K_g = -L(\omega_g) \approx +7.95\,\text{dB}$。双裕量均为正，<strong>$a=10$ 时闭环稳定</strong>。</li>
          </ol>`,
          noteHtml: R`<p><strong>反三角互余 3 秒自证 + 折线值与精确值对照：</strong>① 画一个直角边为 $x,y$ 的直角三角形，两锐角互余 $\alpha+\beta=90^\circ$，对邻边互换故 $\tan\alpha\cdot\tan\beta=\frac{x}{y}\cdot\frac{y}{x}=1$，即 $\arctan a+\arctan b=90^\circ \iff a\cdot b=1$（同门余角式 $90^\circ-\arctan x=\arctan(1/x)$）；② 若直接代原式精确计算，在 $\omega_g=\sqrt{5}$ 处 $|G(j\omega_g)H(j\omega_g)| = \frac{10}{6\times 5}=\frac{1}{3}$，精确幅值裕度为 $K_{g,\text{精}} = 20\lg 3 \approx +9.54\,\text{dB}$；精确解 $|GH|=1$ 得 $\omega_{c,\text{精}}\approx 1.227$、$\gamma_{\text{精}}\approx +25.4^\circ$。折线法结果略偏保守（误差约 1.5 dB / 5 度），但稳定性结论完全一致且老师明确认可。</p>`,
          teacher: [
            {
              time: "第20讲 22:00–22:26",
              text: R`讲到这一页计算反三角函数和对数时，老师再次叮嘱：“算 $\omega_g$、幅值裕度与相位裕度都会用到 <code>arctan</code> 和 <code>lg</code>，<strong>考试的时候一定要带科学计算器</strong>。”`,
              audio: "../核对资料/1951802_1328-1350.mp3"
            }
          ]
        },
        {
          id: "ch5-s115",
          pageLabel: "p.58 上",
          pdfPage: 58,
          src: "assets/slides_hd/ch5_p058_1.jpg",
          title: "例 5-10（第 3 步）：a=100 平移速算与课件漏负号勘误",
          level: "key",
          explainHtml: R`<p>现在把参数从 $a=10$（$K=2$）增大 10 倍到 <strong>$a=100$（$K=20$）</strong>，根本不需要推倒重画，直接利用 Bode 图最省力的<strong>增益平移规律</strong>：</p>
          <ul>
            <li><strong>相频曲线纹丝不动</strong>：因为常数 $K>0$ 的相角恒为 $0^\circ$，所以相位交界频率保持 $\omega_g = \sqrt{5} \approx 2.236\,\text{rad/s}$ 不变；</li>
            <li><strong>幅频曲线整体垂直向上平移 $+20\lg 10 = +20\,\text{dB}$</strong>（图中紫红色折线相对红线整体抬高 $20\,\text{dB}$）。</li>
          </ul>
          <p>于是新系统的双裕量立刻算出：</p>
          <ol>
            <li><strong>新幅值裕度 $K_g$</strong>：在 $\omega_g$ 处幅频高度由原来的 $-7.95\,\text{dB}$ 上移 $20\,\text{dB}$ 变成 $+12.05\,\text{dB}$，故
              $$K_g = -L_{\text{新}}(\omega_g) = -(20 - 7.95) = \mathbf{-12.05\,\text{dB}}$$
              （精确值同样直接减 $20\,\text{dB}$：$9.54 - 20 = \mathbf{-10.46\,\text{dB}}$。）</li>
            <li><strong>新剪切频率 $\omega_c$ 与相位裕度 $\gamma$</strong>：抬高 $20\,\text{dB}$ 后，$\omega=1$ 处高度为 $20\lg 20 \approx 26.02\,\text{dB}$，$\omega=5$ 处高度为 $26.02 - 40\lg 5 \approx -1.94\,\text{dB} < 0$，折线仍在 $[1,5]$ 段过 $0\,\text{dB}$。解 $\dfrac{0-20\lg 20}{\lg\omega_c - 0} = -40$ 得 $\omega_c = \sqrt{20} \approx 4.472\,\text{rad/s} > \omega_g$；代入相频得 $\gamma \approx 90^\circ - \arctan(4.472) - \arctan(0.894) \approx \mathbf{-29.2^\circ}$（精确值 $\omega_c\approx 3.91,\; \gamma\approx -23.7^\circ$）。</li>
          </ol>
          <p>双裕量均变为负值，<strong>$a=100$ 时闭环不稳定</strong>（用三阶劳斯判据验算闭环特征方程 $s^3+6s^2+5s+a=0$，稳定条件恰为 $0 < a < 30$，结果完全吻合）。</p>`,
          noteHtml: R`<p><strong>重要课件双勘误（p.58 上）：</strong>① <strong>右侧漏印负号</strong>：式子明明在括号前写了负号 <code>Kg = -(20 - 7.95)</code>，但在约等号后面漏印了负号误写成了 <code>≈ 12 dB</code>，失稳时分贝幅值裕度必须带负号，正确答案是 <strong>$-12.05\,\text{dB}$</strong>（精确值为 $-10.46\,\text{dB}$）；② <strong>左侧紫线拐点画歪</strong>：增益增大只做<strong>严格垂直上移</strong>，不改变分母 $(s+1)(0.2s+1)$，因此紫线两个拐点理应与红线<strong>上下垂直对齐在 $\omega=1$ 和 $\omega=5$</strong>（课件作图时误将紫线往右上角斜拖了）。</p>`,
          teacher: [
            {
              time: "第20讲 29:19–31:34",
              text: R`戴老师总结例 5-10 必须掌握两点：第一，<strong>这类 I 型三阶 Bode 图一定要会自己画</strong>（斜率 $-20\to -40\to -60$）；第二，看懂<strong>单纯调大开环增益 $K$ 虽然抬高了低频（精度提高）、右移了 $\omega_c$（响应变快），但相频不变导致稳定裕度严重恶化</strong>——这正是第六章必须引入动态校正装置的根本动机。`
            }
          ],
          quizIds: ["q-ch5-10"]
        },
        {
          id: "ch5-s116",
          pageLabel: "p.58 下",
          pdfPage: 58,
          src: "assets/slides_hd/ch5_p058_2.jpg",
          title: "影响系统相对稳定性的四大因素与三频段总纲",
          level: "key",
          explainHtml: R`<p>本页把前面的计算现象提炼成四条定性规律，专门应对概念判断与分析题：</p>
          <ol>
            <li><strong>开环增益 $K$</strong>：降低 $K$ 可使幅频下移、增大 $\gamma$ 和 $K_g$，但会直接增大稳态误差（稳与准的矛盾）；</li>
            <li><strong>积分环节个数 $\nu$</strong>：减少积分环节能减少低频相位滞后、改善稳定性，但会降低系统型别、恶化跟踪精度；</li>
            <li><strong>固有频率与阻尼比 $\zeta$</strong>：阻尼比 $\zeta$ 减小会加剧振荡、在 $\omega_n$ 附近拉高幅频峰并使相角骤降，明显减小相位裕量；</li>
            <li><strong>非最小相位与纯延迟环节</strong>：它们不减少幅值却强行叠加额外相位滞后，会直接削弱相对稳定性。</li>
          </ol>
          <p>页末一句话点破了整个经典频域设计的灵魂——<strong>三频段分工</strong>：从开环 Bode 图上看，<strong>低频段管稳态误差，中频段管相对稳定度，高频段管抗噪声能力</strong>。</p>`
        },
        {
          id: "ch5-s117",
          pageLabel: "p.59 上",
          pdfPage: 59,
          src: "assets/slides_hd/ch5_p059_1.jpg",
          title: "5.3 系统闭环频率特性节目录",
          level: "brief",
          explainHtml: R`<p>节过渡页。戴老师特意将原目录 5.3 节移到 5.6 稳定裕量之后来讲，目的是在掌握开环判稳和裕量计算后，进一步打通“开环 Bode 图 $\leftrightarrow$ 闭环频域/时域性能”的对应关系，为第六章频率法校正做好铺垫。</p>`
        },
        {
          id: "ch5-s118",
          pageLabel: "p.59 下",
          pdfPage: 59,
          src: "assets/slides_hd/ch5_p059_2.jpg",
          title: "5.3.1 闭环频率特性与开环频率特性的关系",
          level: "normal",
          explainHtml: R`<p>对一般负反馈系统，令闭环传递函数中的 $s=j\omega$ 即得闭环频率特性：</p>
          $$\Phi(j\omega) = \frac{C(j\omega)}{R(j\omega)} = \frac{G(j\omega)}{1+G(j\omega)H(j\omega)} = \frac{1}{H(j\omega)}\cdot\frac{G(j\omega)H(j\omega)}{1+G(j\omega)H(j\omega)}$$
          <p>在最常见的单位反馈情形（$H(j\omega)=1$）下，化简为 $\Phi(j\omega) = \dfrac{G(j\omega)}{1+G(j\omega)}$。闭环频响直接反映系统跟踪有用输入信号和抑制外部干扰信号的能力；但由于分母出现了加法 $1+G(j\omega)$，无法像开环那样直接把各环节对数相加来画图，因此工程上总是希望<strong>直接从好画的开环 Bode 图去估算闭环特性</strong>。</p>`
        },
        {
          id: "ch5-s119",
          pageLabel: "p.60 上",
          pdfPage: 60,
          src: "assets/slides_hd/ch5_p060_1.jpg",
          title: "由开环幅频特性直接估算闭环幅频特性",
          level: "key",
          explainHtml: R`<p>盯着单位反馈公式 $\Phi(j\omega) = \dfrac{G(j\omega)}{1+G(j\omega)}$ 和右侧的红蓝对照图（红线为开环 $|G(j\omega)|$，蓝线为闭环 $|\Phi(j\omega)|$），按频率分成三段做近似，闭环曲线的轮廓一秒就出来了：</p>
          <ul>
            <li><strong>低频段（$|G(j\omega)| \gg 1$，即开环远高于 $0\,\text{dB}$）</strong>：分母里的 $1$ 相比 $|G|$ 可以忽略不计，$\left|\dfrac{G}{1+G}\right| \approx 1$（即 $0\,\text{dB}$ 水平线）。物理含义：对低频慢变化指令，闭环输出与输入几乎完全相等，能够忠实复现给定信号；</li>
            <li><strong>高频段（$|G(j\omega)| \ll 1$，即开环远低于 $0\,\text{dB}$）</strong>：分母里的 $G$ 相比 $1$ 可以忽略不计，$\left|\dfrac{G}{1+G}\right| \approx |G(j\omega)|$。物理含义：高频段闭环蓝线直接和开环红线重合，开环高频衰减得越陡，闭环滤除高频测量噪声的能力就越强；</li>
            <li><strong>中频段（$\omega_c$ 附近，$|G(j\omega)| \approx 1$）</strong>：此时 $1$ 和 $G$ 大小相当，如果 $\varphi(\omega_c)$ 离 $-180^\circ$ 太近（相位裕量小），$1+G(j\omega)$ 的模就会变得很小，导致闭环蓝线在 $\omega_c$ 附近向上鼓出一个明显的谐振峰（对应时域阶跃大超调）。</li>
          </ul>`
        },
        {
          id: "ch5-s120",
          pageLabel: "p.60 下",
          pdfPage: 60,
          src: "assets/slides_hd/ch5_p060_2.jpg",
          title: "5.3.2 闭环系统的频域性能指标与 -3 dB 带宽 ωb",
          level: "key",
          explainHtml: R`<p>这一页给出评价闭环频率特性好坏的五个核心指标，对照右图逐一认清：</p>
          <ol>
            <li><strong>零频幅值 $M_0 = M(0)$</strong>：直流稳态增益（单位负反馈 I 型及以上系统 $M_0=1$）；</li>
            <li><strong>谐振频率 $\omega_r$ 与相对谐振峰值 $M_r = \dfrac{M_{\max}}{M(0)}$</strong>：衡量闭环的相对稳定性与振荡程度；$M_r$ 越大，对应时域阶跃超调量 $\sigma\%$ 越大（通常要求 $M_r \approx 1.1\sim 1.4$）；</li>
            <li><strong>截止频率 $\omega_b$ 与带宽 $[0, \omega_b]$</strong>：闭环幅频曲线下降到零频幅值的 $\dfrac{1}{\sqrt{2}} \approx 0.707$ 倍（即对数幅频比低频值<strong>下降 $-3\,\text{dB}$</strong>）所对应的频率，称为截止频率 $\omega_b$；从 $0$ 到 $\omega_b$ 的频率区间称为系统<strong>带宽</strong>；</li>
            <li><strong>剪切率</strong>：闭环对数幅频在截止频率 $\omega_b$ 附近的衰减斜率，反映高频截止的干脆程度。</li>
          </ol>
          <p><strong>带宽的双刃剑效应（必懂工程权衡）：</strong>第一，<strong>带宽越宽，系统允许通过的高频成分越充分，时域响应速度越快</strong>（上升时间、调节时间与带宽近似成反比，且闭环带宽 $\omega_b$ 与开环剪切频率 $\omega_c$ 同增同减、近似成正比）；第二，<strong>带宽越宽，开始衰减（跌破 $0\,\text{dB}$）的位置越靠右，留给高频噪声往下衰减的横轴距离越短，高频噪声越容易漏进输出</strong>。因此带宽必须在快速性与抗干扰之间折中。</p>`,
          noteHtml: R`<p><strong>3 条高频排雷提醒：</strong>① <strong>无视老教材多余符号</strong>：右下角原图里混印的 <code>ω₁/4</code>、<code>NM₀</code>、<code>ω₁</code>、<code>ω₀.₅</code> 课件文字未提、老师未讲，考试绝不考，直接无视；② <strong>分清第五章 3 个 $\omega$</strong>：判稳看 <strong>$\omega_c < \omega_g$</strong>（别跟 $\omega_b$ 混），$\omega_b$ 与 $\omega_c$ 是同增同减的正比兄弟；③ <strong>$M_r - M_0$ 不等于超调量</strong>：$M_r = M_{\max}/M(0)$ 是频域比值，与时域超调量 $\sigma\%$ 仅正相关而数值不相等（如 $0.707\le\zeta<1$ 时域有超调但 $M_r=1$）。</p>`
        },
        {
          id: "ch5-s121",
          pageLabel: "p.61 上",
          pdfPage: 61,
          src: "assets/slides_hd/ch5_p061_1.jpg",
          title: "用开环三频段预估闭环性能的总体分工",
          level: "normal",
          explainHtml: R`<p>把上面两页的结论正式收拢到开环 Bode 图的三段区域，并指明各段由哪些物理参数主导：</p>
          <ul>
            <li><strong>低频段</strong>：由开环增益 $K$ 和积分环节个数 $\nu$ 决定，直接映射闭环的<strong>稳态误差（准不准）</strong>；</li>
            <li><strong>中频段</strong>：指幅频曲线穿过 $0\,\text{dB}$ 轴（$\omega_c$）附近的区域，决定闭环的<strong>相对稳定度和动态响应快慢（稳不稳、快不快）</strong>；</li>
            <li><strong>高频段</strong>：由开环传递函数中时间常数很小的惯性/寄生环节决定（因为 $T$ 很小意味着转折频率 $1/T$ 很高），决定闭环对<strong>高频噪声的抑制能力（抗不抗噪）</strong>。</li>
          </ul>`
        },
        {
          id: "ch5-s122",
          pageLabel: "p.61 下",
          pdfPage: 61,
          src: "assets/slides_hd/ch5_p061_2.jpg",
          title: "开环三频段分析（1）低频段：0/I/II 型稳态误差系数直读",
          level: "key",
          explainHtml: R`<p>这一页把第三章的静态误差系数（$K_p, K_v, K_a$）和第五章的 Bode 图彻底打通。在最低频段，所有 $(1+Ts)$ 均近似为 $1$，开环增益 $K$ 在数值上就分别等于 0 型的 $K_p$、I 型的 $K_v$、II 型的 $K_a$。对照三张图记住直接读数法：</p>
          <ul>
            <li><strong>0 型系统</strong>：低频水平线高度 $= 20\lg K_p$，阶跃稳态误差 $e_{ss}=\frac{1}{1+K_p}$；</li>
            <li><strong>I 型系统</strong>：最左段 $-20\,\text{dB/dec}$ 直线（或其延长线）在 $\omega=1$ 处高度 $= 20\lg K_v$，与 $0\,\text{dB}$ 轴交点横坐标 $\omega = K_v$，斜坡稳态误差 $e_{ss}=1/K_v$；</li>
            <li><strong>II 型系统</strong>：最左段 $-40\,\text{dB/dec}$ 直线（或其延长线）在 $\omega=1$ 处高度 $= 20\lg K_a$，与 $0\,\text{dB}$ 轴交点横坐标 $\omega = \sqrt{K_a}$，抛物线稳态误差 $e_{ss}=1/K_a$。</li>
          </ul>
          <p><strong>结论一目了然：</strong>开环 Bode 图低频段位置越高（$K$ 越大）、斜率越陡（型别 $\nu$ 越高），系统的稳态精度就越高。</p>`
        },
        {
          id: "ch5-s123",
          pageLabel: "p.62 上",
          pdfPage: 62,
          src: "assets/slides_hd/ch5_p062_1.jpg",
          title: "开环三频段分析（2）中频段 A：为何以 -20 dB/dec 穿 0 dB 最优",
          level: "key",
          explainHtml: R`<p>前面反复说“中频段最好以 $-20\,\text{dB/dec}$ 穿过 $0\,\text{dB}$ 轴”，这一页用极简洁的闭环等效模型给出了硬核解释：</p>
          <p>如果在剪切频率 $\omega_c$ 附近足够宽的频段内，最小相位系统的开环对数幅频斜率都是 $-20\,\text{dB/dec}$，那么在这一段频率里开环传递函数就近似等效于一个纯积分环节（在 $\omega=\omega_c$ 处幅值恰为 $1$）：</p>
          $$G(s) \approx \frac{\omega_c}{s} \implies \Phi(s) = \frac{G(s)}{1+G(s)} = \frac{\omega_c/s}{1+\omega_c/s} = \frac{1}{\frac{s}{\omega_c}+1}$$
          <p>看这个等效闭环传递函数——它就是一个时间常数 $T = 1/\omega_c$ 的<strong>标准一阶惯性系统</strong>。回顾第三章一阶系统的优良特性立刻得出全部好处：</p>
          <ul>
            <li>绝对稳定，开环相角恒在 $-90^\circ$ 附近，<strong>相位裕量接近 $90^\circ$</strong>、幅值裕量无穷大；</li>
            <li>阶跃响应<strong>超调量为 $0$</strong>（完全无振荡）；</li>
            <li>调节时间 $t_s \approx (3\sim 4)T = \dfrac{3\sim 4}{\omega_c}$，可见 <strong>$\omega_c$ 越大，闭环响应越快</strong>。</li>
          </ul>`,
          noteHtml: R`<p><strong>本页两处课件印刷笔误提醒：</strong>第一，闭环传递函数分母应为 $\dfrac{s}{\omega_c}+1$（课件把分子分母倒印成了 $\dfrac{\omega_c}{s}+1$）；第二，调节时间应写作 $t_s = (3\sim 4)/\omega_c$（课件误粘贴成了 $G(s) = (3\sim 4)/\omega_c$）。</p>`
        },
        {
          id: "ch5-s124",
          pageLabel: "p.62 下",
          pdfPage: 62,
          src: "assets/slides_hd/ch5_p062_2.jpg",
          title: "开环三频段分析（2）中频段 B：为何不能以 -40 dB/dec 穿 0 dB",
          level: "key",
          explainHtml: R`<p>用完全相同的思路，如果剪切频率 $\omega_c$ 附近宽范围内都是 $-40\,\text{dB/dec}$，则该频段开环近似等效为双重积分 $G(s)\approx \dfrac{\omega_c^2}{s^2}$，单位反馈闭环变为：</p>
          $$\Phi(s) = \frac{\omega_c^2}{s^2 + \omega_c^2}$$
          <p>这是一个<strong>阻尼比 $\zeta=0$ 的无阻尼二阶振荡环节</strong>：闭环极点正好踩在虚轴 $\pm j\omega_c$ 上，系统处于临界稳定、持续等幅振荡状态，相位裕量趋近于 $0^\circ$。如果是 $-60\,\text{dB/dec}$ 穿过，相角接近 $-270^\circ$，闭环必然发散失稳。</p>
          <p><strong>怎么理解页底红字带问号的推论？</strong>并不是整个 Bode 图处处都不能有 $-40\,\text{dB/dec}$——仅仅是在穿越 $0\,\text{dB}$ 的 $\omega_c$ 处应当尽量避免以 $-40\,\text{dB/dec}$ 穿过；而在 $\omega_c$ 左侧的低频段（为了提高型别和精度）以及右侧的高频段（为了滤除噪声），不仅允许 $-40\,\text{dB/dec}$，而且往往故意设计成 $-40$ 甚至 $-60\,\text{dB/dec}$。那左右两边的 $-40\,\text{dB/dec}$ 离 $\omega_c$ 多近才会把裕量拖垮？下一页马上定量证明。</p>`
        },
        {
          id: "ch5-s125",
          pageLabel: "p.63 上",
          pdfPage: 63,
          src: "assets/slides_hd/ch5_p063_1.jpg",
          title: "中频段宽度定量证明（例子 1）：低频 -40 → 中频 -20 与型别不超 II 型",
          level: "key",
          explainHtml: R`<p>p.63 上下两页是戴老师第 20 讲专门展开的<strong>教材外重点补充推导</strong>，用极为简洁的公式证明了“中频段不仅斜率要 $-20\,\text{dB/dec}$，还必须有足够宽度”。先看<strong>例子 1</strong>（低频 $-40\,\text{dB/dec}$ 保精度，在左侧 $\omega_1=1/T_1 < \omega_c$ 处串入一个一阶微分把中频拉回 $-20\,\text{dB/dec}$）：</p>
          $$G(j\omega)H(j\omega) = \frac{K(1+jT_1\omega)}{(j\omega)^2} = \frac{K\left(1+j\frac{\omega}{\omega_1}\right)}{(j\omega)^2}$$
          <ol>
            <li><strong>写出相频特性</strong>：分母 $(j\omega)^2$ 贡献恒定 $-180^\circ$，分子微分贡献 $+\arctan(\omega/\omega_1)$，故
              $$\varphi(\omega) = -180^\circ + \arctan\!\left(\frac{\omega}{\omega_1}\right)$$
            </li>
            <li><strong>代入相位裕量定义</strong>：$-180^\circ$ 与 $+180^\circ$ 恰好消去，得到极简洁的闭式解：
              $$\gamma = 180^\circ + \varphi(\omega_c) = \arctan\!\left(\frac{\omega_c}{\omega_1}\right)$$
            </li>
            <li><strong>代具体数值体会“越远越好”</strong>：
              <ul>
                <li>若 $\omega_1$ 退到无穷远（$\omega_c/\omega_1 \to \infty$），$\gamma \to 90^\circ$；</li>
                <li>若 $\omega_c = 2\omega_1$，$\gamma = \arctan 2 \approx 63.4^\circ$；</li>
                <li>若要保证 $\gamma \ge 60^\circ$，须满足 $\omega_c/\omega_1 \ge \tan 60^\circ = \sqrt{3} \approx 1.732$；</li>
                <li>只要拐点在 $\omega_c$ 左侧（$\omega_1 < \omega_c$），$\gamma$ 至少大于 $\arctan 1 = 45^\circ$。</li>
              </ul>
            </li>
          </ol>
          <p><strong>顺手彻底回答“为什么工程上系统型别一般不超过 II 型”：</strong>本例正是 II 型系统（$1/s^2$），它虽然起步相角已经到了 $-180^\circ$，但只要在 $\omega_c$ 左侧加一个一阶微分把中频拉回 $-20\,\text{dB/dec}$，就能稳稳拉出 $45^\circ\sim 70^\circ$ 的相位裕量；而如果升到 III 型（$1/s^3$），低频初始相角已是 $-270^\circ$，单靠一个一阶微分最多只提供 $+90^\circ$ 超前，总相角永远回不到 $-180^\circ$ 以上，相位裕量无法大于 $0^\circ$，极难稳定。</p>`,
          teacher: [
            {
              time: "第20讲 68:25–86:20",
              text: R`老师在课堂明确给 p.62–63 定位：“<strong>这些都是课本上没有的，只是补充帮大家理解为什么会有前面那两个结论（中频 $-20\,\text{dB/dec}$、型别不超 II 型）——最好能理解，不考死背长推导，但结论一定要记住！</strong>”左右拐点 $\omega_1, \omega_2$ 离 $\omega_c$ 越远（中频宽一般要求 $\ge 10$ 倍频程），相位裕量 $\gamma$ 才越大。`
            }
          ],
          quizIds: ["q-ch5-12"]
        },
        {
          id: "ch5-s126",
          pageLabel: "p.63 下",
          pdfPage: 63,
          src: "assets/slides_hd/ch5_p063_2.jpg",
          title: "中频段宽度定量证明（例子 2）与“宽度 ≥ 10 倍频程”的由来",
          level: "key",
          explainHtml: R`<p>再看对称的<strong>例子 2</strong>（中低频保持 $-20\,\text{dB/dec}$，到右侧高频 $\omega_2 = 1/T_2 > \omega_c$ 处由惯性环节折为 $-40\,\text{dB/dec}$ 以抑制高频噪声）：</p>
          $$G(j\omega)H(j\omega) = \frac{K}{j\omega(1+jT_2\omega)} = \frac{K}{j\omega\left(1+j\frac{\omega}{\omega_2}\right)}$$
          <ol>
            <li><strong>相频特性</strong>：$\varphi(\omega) = -90^\circ - \arctan\!\left(\dfrac{\omega}{\omega_2}\right)$；</li>
            <li><strong>相位裕量</strong>：利用余角恒等式 $90^\circ - \arctan x = \arctan(1/x)$ 化简得
              $$\gamma = 180^\circ + \varphi(\omega_c) = 90^\circ - \arctan\!\left(\frac{\omega_c}{\omega_2}\right) = \arctan\!\left(\frac{\omega_2}{\omega_c}\right)$$
            </li>
          </ol>
          <p>同样一目了然：只要高频拐点在 $\omega_c$ 右侧（$\omega_2 > \omega_c$），$\gamma > 45^\circ$；且 $\omega_2$ 离 $\omega_c$ 越远（$\omega_2/\omega_c$ 越大），相位裕量越逼近 $90^\circ$。</p>
          <p><strong>把例子 1 和例子 2 拼成真实三频段（低频 $-40 \to$ 中频 $-20 \to$ 高频 $-40$），立刻看懂为什么要求中频宽度 $\ge 10$ 倍频程：</strong>此时左右两个拐点会同时扣减相位裕量，总相位裕量为：</p>
          $$\gamma = \arctan\!\left(\frac{\omega_c}{\omega_1}\right) - \arctan\!\left(\frac{\omega_c}{\omega_2}\right)$$
          <p>若中频段宽只有 4 倍（取对称放置 $\omega_c/\omega_1 = \omega_2/\omega_c = 2$），算出来 $\gamma = 63.4^\circ - 26.6^\circ \approx 36.8^\circ$，仅勉强擦边，参数稍飘就振荡；而当<strong>中频段宽度 $\omega_2/\omega_1 = 10$（10 倍频程，取 $\omega_c/\omega_1 = \omega_2/\omega_c = \sqrt{10}\approx 3.16$）</strong>时，$\gamma = 72.5^\circ - 17.5^\circ \approx 55^\circ$，正好稳稳落在工程黄金区间 $30^\circ\sim 60^\circ$ 内。这就是中频段宽度要求 10 倍频程以上的数学根源。</p>`
        },
        {
          id: "ch5-s127",
          pageLabel: "p.64 上",
          pdfPage: 64,
          src: "assets/slides_hd/ch5_p064_1.jpg",
          title: "第五章收官总纲：理想开环三频段四条核心结论",
          level: "key",
          explainHtml: R`<p>这一页的四条结论是整个第五章的最高浓缩，也是直接通往第六章“串联校正设计”的检验标尺，建议逐条熟记于心：</p>
          <ol>
            <li><strong>中频段斜率</strong>：以 <strong>$-20\,\text{dB/dec}$</strong> 穿过 $0\,\text{dB}$ 轴为宜（保证良好平稳性与足够相位裕量）；</li>
            <li><strong>低频段与高频段斜率</strong>：两端一般具有较大斜率绝对值——<strong>低频段起点高（增益大）、斜率陡（型别高，但不超 II 型）</strong>以提高稳态精度；<strong>高频段斜率陡（如 $-40, -60\,\text{dB/dec}$）</strong>以迅速衰减高频噪声干扰；</li>
            <li><strong>中频段宽度</strong>：必须具有较宽的频带（左右拐点 $\omega_1, \omega_2$ 离 $\omega_c$ 足够远，一般最好 $\ge 10$ 倍频程），中频段越宽平坦，相位裕量越大、抗参数摄动能力越强；</li>
            <li><strong>剪切频率 $\omega_c$ 的选择</strong>：取决于快速性与抗噪能力的折中——要求加快动态响应速度时 $\omega_c$ 应选大一些（同步拉宽闭环带宽 $\omega_b$），但 $\omega_c$ 越大、跌破 $0\,\text{dB}$ 开始衰减的位置越靠右，高频段衰减距离变短，高频干扰越容易漏进输出端。</li>
          </ol>`,
          noteHtml: R`<p><strong>一句话背走全页（第六章校正标尺）：</strong>低频高陡管精准（型别一般 $\le \text{II}$ 型），中频 <code>-20 dB/dec</code> 宽带（$\ge 10\times$）稳又快，高频陡掉（<code>-40 / -60</code>）砍噪声！</p>`,
          teacher: [
            {
              time: "第20讲收官 & 讲义红字",
              text: R`讲义底部红字明确点题：“<strong>以上结论是后面系统综合与校正的理论基础，请熟练掌握。</strong>”第六章画期望 Bode 折线和校验校正结果，依据的就是这四条。`
            }
          ],
          quizIds: ["q-ch5-11"]
        },
        {
          id: "ch5-s128",
          pageLabel: "p.64 下",
          pdfPage: 64,
          src: "assets/slides_hd/ch5_p064_2.jpg",
          title: "第五章结束页",
          level: "brief",
          explainHtml: R`<p>第五章全部 64 页讲义至此学完。至此已掌握频域分析的完整工具链（画图、辨识、判稳、算裕量、三频段估闭环），接下来进入第六章，正式把“理想三频段”落地为控制器和校正网络的设计。</p>`
        }
      ]
    }
  );
})();
