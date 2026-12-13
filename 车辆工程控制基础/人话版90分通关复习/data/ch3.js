(function () {
  const R = String.raw;
  window.CTRL_DATA.sections.push(
    {
      id: "sec-3-1",
      chapter: "ch3",
      shortTitle: "3.1–3.4 一二阶指标与降阶",
      title: "第三章（上）· 一阶、二阶动态响应指标与高阶主导极点降阶",
      summary: "时域计算第一大主力。掌握标准二阶四大指标正算与“极点实虚部反求法”，牢记高阶主导极点降阶必须化尾一保静态增益不变",
      pptLabel: "第三章讲义(1).pdf（p.1–51）",
      replayLabel: "第 09 讲后半、第 10–11 讲",
      defaultDeck: "ch3",
      defaultPage: 29,
      topics: [
        {
          id: "t-31-first-second",
          title: "一阶时间常数与标准二阶系统四大动态指标（正算＋反求参数）",
          priority: "must",
          pages: "第三章 p.14–40",
          pptDeck: "ch3",
          pptPage: 35,
          plainHtml: R`<p><strong>一阶看 $T$，二阶看 $\zeta$ 和 $\omega_n$：</strong></p>
          <ul>
            <li><strong>一阶系统 $\frac{K}{Ts+1}$</strong>：永远不超调，$T$ 越小爬得越快。重点 3 个时间：$t=T$ 到终值 <strong>63.2%</strong>，$t_r\approx 2.2T$，$t_s \approx 3T\,(5\%)$ 或 $4T\,(2\%)$。</li>
            <li><strong>二阶系统的两个旋钮</strong>：<strong>阻尼比 $\zeta$ 管“震不震（平稳度）”</strong>——$\zeta$ 越小超调越凶，工程取 $0.4\sim 0.8$，<strong>最佳阻尼比 $\zeta = 0.707$</strong>（超调仅 4.3%）；<strong>固有角频率 $\omega_n$ 管“快不快”</strong>——$\zeta$ 固定时 $\omega_n$ 越大，所有时间越短、带宽越宽。</li>
          </ul>`,
          teacher: [
            {
              time: "第10讲 91:30–93:00 & 第11讲 08:59–11:52",
              tag: "二阶反求标准步骤 & 最佳阻尼比",
              text: R`老师总结常规设计套路：<strong>先由超调量 $\sigma\%$ 唯一确定阻尼比 $\zeta$，再由时间指标（$t_p, t_s, t_r$）确定 $\omega_n$。</strong>务必记住最佳阻尼比 $\zeta=0.707$，且闭环传函必须先化成标准形式再读 $\omega_n$ 和 $\zeta$。`
            },
            {
              time: "第14讲 51:47–52:20",
              tag: "期末四大指标公式必会（含录音）",
              text: R`第三章总结时老师再次重申：欠阻尼标准二阶的<strong>上升时间 $t_r$、峰值时间 $t_p$、调节时间 $t_s$、超调量 $\sigma\%$</strong> 这四个公式大家一定要会算。`,
              audio: "../核对资料/1951798_3114-3138.mp3"
            }
          ],
          methodHtml: R`<p><strong>1. 拿到任何二阶闭环传函，先做“标准化 3 步”：</strong>把分母 $s^2$ 系数除成 <code>1</code> → 盯分母常数项读 $\omega_n^2$ → 盯分母一次项读 $2\zeta\omega_n$ → 分子凑出 $\omega_n^2$，多出的提作静态增益 $K$。</p>
          <p><strong>2. 标准欠阻尼二阶（$0<\zeta<1$，无额外零点）四大重点公式</strong>（记 $\omega_d = \omega_n\sqrt{1-\zeta^2}$）：</p>
          $$t_r = \frac{\pi - \arccos\zeta}{\omega_d},\quad t_p = \frac{\pi}{\omega_d},\quad M_p = e^{-\frac{\pi\zeta}{\sqrt{1-\zeta^2}}},\quad t_s \approx \frac{3}{\zeta\omega_n}\,(5\%)\text{ 或 }\frac{4}{\zeta\omega_n}\,(2\%)$$
          <p><strong>3.  反向设计题（已知 $M_p$ 和 $t_p$ 反求参数）快捷反求法：</strong>记 $\alpha = \zeta\omega_n$，直接由 $t_p = \dfrac{\pi}{\omega_d}$ 算 $\omega_d = \dfrac{\pi}{t_p}$，由 $M_p = e^{-\alpha t_p}$ 算 $\alpha = \dfrac{-\ln M_p}{t_p}$，闭环分母立刻写出 $s^2 + 2\alpha s + (\alpha^2 + \omega_d^2)$。</p>`,
          trapsHtml: R`<ul>
            <li><strong>计算器弧度制注意</strong>：算 $t_r = \dfrac{\pi - \arccos\zeta}{\omega_d}$ 时，卡西欧计算器必须用<strong>弧度（Rad）模式</strong>算 $\arccos\zeta$（如 $\zeta=0.5$ 时 $\arccos 0.5 = \frac{\pi}{3} \approx 1.047$，不能拿 $3.14 - 60^\circ$）。</li>
            <li><strong>近似公式别乱跨界</strong>：$t_s \approx 3/(\zeta\omega_n)$ 仅适用于欠阻尼（典型 $0.4\sim 0.8$），过阻尼（$\zeta > 1$）或带闭环零点（如例题有零点会增大超调、缩短上升时间）不能直接硬套。</li>
            <li><strong>第 11 讲例 3.2 字幕勘误</strong>：原字幕误听为 1.486 s，实际正确上升时间为 $t_r \approx 0.484\,\mathrm{s}$。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch3_p014.jpg", caption: "第三章 p.14 一阶系统单位阶跃响应与 63.2% / 3T / 4T 指标" },
            { src: "assets/slides/ch3_p029.jpg", caption: "第三章 p.29 标准二阶形式与阻尼比对极点/响应的影响" },
            { src: "assets/slides/ch3_p035.jpg", caption: "第三章 p.35–36 欠阻尼二阶四大性能指标汇总" },
            { src: "assets/slides/ch3_p038.jpg", caption: "第三章 p.38 由阶跃曲线超调和峰值时间反求二阶模型" }
          ],
          quizIds: ["q-ch3-01", "q-ch3-02"]
        },
        {
          id: "t-31-dominant",
          title: "高阶系统主导极点判据与“保静态增益”标准化降阶",
          priority: "must",
          pages: "第三章 p.41–49",
          pptDeck: "ch3",
          pptPage: 42,
          plainHtml: R`<p>三阶、四阶系统手算响应太痛苦，但指数衰减 $e^{-at}$ 有个特点：实部越靠左（离虚轴越远），衰减得飞快，一眨眼就没影了。所以只要最靠右的那对极点附近没零点，其他极点离虚轴都在它 <strong>5 倍以上</strong>，整个系统就全听它俩的（叫<strong>主导极点</strong>），直接把远处快极点砍掉降成二阶算指标。</p>`,
          teacher: [
            {
              time: "第11讲 73:18–80:40",
              tag: "降阶致命扣分警告：严禁改变放大倍数",
              text: R`老师在黑板前连喊两遍“<strong>千万不能搞错。</strong>”：简化高阶系统时，<strong>去掉的是“尾一标准环节 $(1+Ts)$”，绝对不能直接把 $(s+5)$ 划掉</strong>——直接划掉相当于把放大倍数偷乘了 5 倍，稳态终值全错了。`
            }
          ],
          methodHtml: R`<ol>
            <li><strong>验两个条件</strong>：① 找到离虚轴最近的极点（实部大小 $|\sigma_1|$）；② 确认它附近<strong>无闭环零点</strong>，且其余所有极点满足 $|\sigma_{\text{其他}}| \ge 5\,|\sigma_1|$。</li>
            <li><strong>尾一化砍快极点（满分得分步）</strong>：把非主导极点因子 $(s+p)$ 提取常数写成 $p\left(1+\dfrac{s}{p}\right)$，把前面的常数 $p$ 留在分母里跟分子约分，<strong>只令括号里的 $\left(1+\dfrac{s}{p}\right) \approx 1$</strong>。</li>
            <li><strong>2 秒自检</strong>：代入 $s=0$，检查降阶后的 $\Phi_{\text{approx}}(0)$ 是否与原闭环传递函数 $\Phi(0)$ <strong>完全相等</strong>。</li>
          </ol>`,
          trapsHtml: R`<ul>
            <li><strong>偶极子例外</strong>：如果某个主导极点旁边紧挨着一个闭环零点，两者作用相互抵消，这个极点对响应影响很小，不能算主导极点。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch3_p041.jpg", caption: "第三章 p.41 高阶系统主导极点定义与 5 倍距离判据" },
            { src: "assets/slides/ch3_p042.jpg", caption: "第三章 p.42 三阶系统保直流增益降阶母题与对比曲线" }
          ],
          quizIds: ["q-ch3-03"]
        }
      ]
    },
    {
      id: "sec-3-2",
      chapter: "ch3",
      shortTitle: "3.5 劳斯判据与相对稳定度",
      title: "第三章（中）· 稳定性概念、劳斯判据与相对稳定度",
      summary: "赫尔维茨不考，全班统一用劳斯表。重点掌握：临界稳定算不稳定、首列为 0（ε 法）、全零行求导辅助方程、以及 s=z-a 平移判相对稳定度",
      pptLabel: "第三章讲义(1).pdf（p.52–70）",
      replayLabel: "第 11 讲末尾、第 12 讲前半",
      defaultDeck: "ch3",
      defaultPage: 58,
      topics: [
        {
          id: "t-32-routh",
          title: "劳斯表判稳、求临界参数 K 范围与两类特殊情况",
          priority: "must",
          pages: "第三章 p.52–66, 70",
          pptDeck: "ch3",
          pptPage: 60,
          plainHtml: R`<p><strong>稳定性唯一根源</strong>：闭环特征方程 $D(s)=0$ 的所有根必须<strong>全部严格在左半平面（实部 $<0$）</strong>。四阶、五阶方程手解不出根，<strong>劳斯表</strong>就是一台“只看多项式系数就能数出右半平面有几个坏根”的数学黑盒。</p>
          <p><strong>为什么经典控制里“临界稳定（虚轴根）一律算不稳定”？</strong>因为数学模型有误差、实际零件会温漂，站在悬崖边（虚轴上）只要刮一阵小风就会掉进右半平面炸掉。所以求 $K$ 的稳定范围永远写<strong>开区间 <code>a &lt; K &lt; b</code>，不能带等号。</strong></p>`,
          teacher: [
            {
              time: "第12讲 61:29–62:21",
              tag: "劳斯与赫尔维茨要求说明（含录音）",
              text: R`老师明确说明：<strong>赫尔维茨行列式法留作自学不讲，两种方法掌握一种即可，课堂统一用劳斯法。</strong>`,
              audio: "../核对资料/1951785_3689-3741.mp3"
            },
            {
              time: "第12讲 35:16–37:17",
              tag: "务必分清传函分子常数与“开环放大倍数”",
              text: R`老师在四阶例题里专门追问“这个系统的开环放大倍数是多少？”——把 $(s+2)$ 化成 $2(1+0.5s)$ 后，$K_{\text{开环}} = K/2$ 而不是 $K$。`
            }
          ],
          methodHtml: R`<ol>
            <li><strong>1 秒必要条件体检</strong>：最高次系数调正后，只要<strong>缺项</strong>或有<strong>负系数</strong>，直接判不稳定。（一二阶系数全正即稳；<strong>三阶 $a_0s^3+a_1s^2+a_2s+a_3$ 稳定充要条件：$a_i>0$ 且内项积 $a_1a_2 > a_0a_3$</strong>）。</li>
            <li><strong>劳斯表交叉防算反口诀</strong>：用紧挨上一行首列 $L_1$ 作分母，<strong>（左下 $\times$ 右上 $-$ 左上 $\times$ 右下）$\div$ 左下</strong>；<strong>第一列全正 $\iff$ 稳定</strong>；第一列变号次数 $=$ 右半平面不稳定根数。</li>
            <li><strong>特殊情况 1（首列为 0，同行后面非零）</strong>：用极小正数 $\varepsilon > 0$ 替换那个 0，带 $\varepsilon$ 算完表后取 $\varepsilon\to 0^+$ 数第一列变号次数。</li>
            <li><strong>特殊情况 2（整行全为 0）</strong>：退回<strong>全零行的上一行</strong>按隔 2 次幂写辅助多项式 $A(s)$，对 $A(s)$ <strong>求导得 $A'(s)$</strong> 用其系数替换全零行继续算。<strong>并且 $A(s)=0$ 的根就是系统真实的对称根（如纯虚根 $\pm j\omega$）</strong>，即使续表后第一列全正，有纯虚根仍不是渐近稳定。</li>
          </ol>`,
          trapsHtml: R`<ul>
            <li><strong>求参数范围别漏交集</strong>：第一列里每一行含 $K$ 的式子都要严格 $>0$，最后取所有不等式的<strong>交集</strong>。</li>
            <li><strong>全零行漏查虚轴根</strong>：即使 $A'(s)$ 续完表后第一列全是正数（无右半平面根），只要出现了全零行就往往有虚轴对称根 $\pm j\omega$，属于临界稳定（不满足严格渐近稳定）。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch3_p058.jpg", caption: "第三章 p.58 劳斯表递推规则与首列符号判定" },
            { src: "assets/slides/ch3_p060.jpg", caption: "第三章 p.60 四阶含参 K 求稳定范围 0<K<14/9" },
            { src: "assets/slides/ch3_p063.jpg", caption: "第三章 p.63 特殊情况一：首列为零用 ε 法" },
            { src: "assets/slides/ch3_p065.jpg", caption: "第三章 p.65 特殊情况二：全零行辅助方程求导" }
          ],
          quizIds: ["q-ch3-04", "q-ch3-05"]
        },
        {
          id: "t-32-rel-stab",
          title: "相对稳定度平移检验（s = z − a）与 PI 零点保稳",
          priority: "high",
          pages: "第三章 p.61, 67–69",
          pptDeck: "ch3",
          pptPage: 61,
          plainHtml: R`<p>不仅想知道根在不在虚轴左边，还想知道<strong>所有根是不是都在 $s = -a$（比如 $-1$）的左边</strong>（衰减够不够快）？把整张复平面往右推 $a$ 格——令 <strong>$s = z - a$</strong> 代入特征方程，把新方程 $D(z-a)=0$ 当普通多项式列劳斯表。新表第一列全正，就说明原方程所有根都严格落在 $\operatorname{Re}(s) < -a$ 里面。</p>`,
          teacher: [
            {
              time: "第12讲 68:20–73:21",
              tag: "为什么用 PI 而不用纯积分（跨章主线）",
              text: R`老师在 p.68 对比纯积分和 PI 控制器：单独加积分提高型别会让闭环特征方程缺项失稳；<strong>PI 控制器 $\dfrac{1+Ts}{s}$ 相当于在分母加极点的同时在分子配了一个开环零点</strong>，把稳定性拉回来。`
            }
          ],
          methodHtml: R`<ul>
            <li><strong>平移验相对稳定度 2 步</strong>：要验 $\operatorname{Re}(s) < -a\ (a>0)$ → 令 $s = z - a$ 展开成关于 $z$ 的多项式 → 对 $z$ 列劳斯表看首列是否全严格大于 0。</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>课件 p.61 题面冲突勘误</strong>：原多项式 $s^3+7s^2+14s+8$ 代入 $s=z-1$ 精确得 $z^3+4z^2+3z=0$（缺常数项，恰有一根 $s=-1$ 踩在边界线上）；课件后段多出的常数 14 属于另一组题面，复习时别被它迷惑。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch3_p061.jpg", caption: "第三章 p.61 相对稳定度平移检验例题（含课件勘误对照）" },
            { src: "assets/slides/ch3_p068.jpg", caption: "第三章 p.68 纯积分 vs PI 控制器稳定性对比" }
          ],
          quizIds: ["q-ch3-06"]
        }
      ]
    },
    {
      id: "sec-3-3",
      chapter: "ch3",
      shortTitle: "3.6 稳态误差与复合控制",
      title: "第三章（下）· 稳态误差、型别与前馈抗扰复合控制",
      summary: "第 12–14 讲绝对重头戏。牢记“第 0 步先判稳”、分清给定误差与扰动误差、盯死 3t² 拆 6×(½t²)，掌握第 14 讲两大压轴板书综合题",
      pptLabel: "第三章讲义(1).pdf（p.73–102）",
      replayLabel: "第 12 讲末尾、第 13–14 讲前半",
      defaultDeck: "ch3",
      defaultPage: 76,
      topics: [
        {
          id: "t-33-ess",
          title: "稳态误差计算基本原则：先判稳 ＋ 型别与 Kp/Kv/Ka ＋ 扰动误差",
          priority: "must",
          pages: "第三章 p.73–91",
          pptDeck: "ch3",
          pptPage: 89,
          plainHtml: R`<p><strong>算稳态误差，脑子里永远分两套账：</strong></p>
          <ul>
            <li><strong>账本 A（参考输入 $R$ 引起的误差）</strong>：查开环传函 $L(s)=G(s)H(s)$ 的<strong>型别 $\nu$（分母独立 $s$ 个数）</strong>和<strong>尾一化后的开环放大倍数 $K$</strong>，直接套静态误差系数 $K_p, K_v, K_a$ 表格最快。</li>
            <li><strong>账本 B（外部扰动 $N$ 引起的误差）</strong>：<strong>不能套 $K_p, K_v, K_a$ 表。</strong>必须老老实实由框图写出 $E_N(s) = -\dfrac{G_2 H}{1+G_1 G_2 H}N(s)$，再用终值定理 $\lim_{s\to 0} sE_N(s)$ 算。最后<strong>带着正负号代数相加</strong>：$e_{ss} = e_{ssR} + e_{ssN}$。</li>
          </ul>`,
          teacher: [
            {
              time: "第14讲 28:00–32:11",
              tag: "删 PI 零点失稳大坑（课堂板书重点）",
              text: R`把 $L_2=\frac{10(s+1)}{s^2(s+4)}$ 分子 $(s+1)$ 删掉后，表面看仍是 II 型且 $K_a=2.5$，但闭环特征方程变成 $s^3+4s^2+10=0$ <strong>缺项失稳</strong>。老师警告：“你系统都不稳定还谈什么稳态误差？算 2.4 全错。”`
            },
            {
              time: "第13讲 61:35–63:32",
              tag: "工程型别一般不超过 II 型",
              text: R`“记住一个结论：一般情况下系统的型别不会超过 2，超过 II 型（3 个积分）系统基本就不再稳定了。”`
            }
          ],
          methodHtml: R`<p><strong>稳态误差满分 4 步模板：</strong></p>
          <ol>
            <li><strong>第 0 步（保命步）</strong>：写出闭环特征方程 $1 + G(s)H(s) = 0$，用劳斯判据确认<strong>闭环稳定</strong>。</li>
            <li><strong>拆输入</strong>：把 $r(t)$ 拆成 $A\cdot 1(t) + B\cdot t + C\cdot \mathbf{\frac{1}{2}t^2}$（看到 $3t^2$ 必写成 $6\times\frac{1}{2}t^2$，幅值是 6）。</li>
            <li><strong>查表算 $e_{ssR}$</strong>（先化尾一型读型别 $\nu$ 与增益 $K$）：
              <table class="nice-table">
                <thead><tr><th>型别 $\nu$</th><th>阶跃 $A$</th><th>斜坡 $Bt$</th><th>抛物线 $C\cdot\frac{1}{2}t^2$</th></tr></thead>
                <tbody>
                  <tr><td>0 型（$K_p=K$）</td><td>$A/(1+K)$</td><td>$\infty$</td><td>$\infty$</td></tr>
                  <tr><td>I 型（$K_v=K$）</td><td>$0$</td><td>$B/K$</td><td>$\infty$</td></tr>
                  <tr><td>II 型（$K_a=K$）</td><td>$0$</td><td>$0$</td><td>$C/K$</td></tr>
                </tbody>
              </table>
            </li>
            <li><strong>有扰动再用终值定理算 $e_{ssN}$</strong>：$e_{ssN} = \lim_{s\to 0} s\cdot\dfrac{-G_2(s)H(s)}{1+G_1(s)G_2(s)H(s)}N(s)$，两路带符号相加。</li>
          </ol>`,
          trapsHtml: R`<ul>
            <li><strong>非单位反馈区分“偏差 $E$”与“实际输出误差 $E_{\text{out}}$”</strong>：$E=R-HC$；在输入标定一致 $R=HC_r$ 时，实际输出误差 $E_{\text{out}} = C_r - C = E/H$。</li>
            <li><strong>课件 p.76 符号核实</strong>：扰动在 $G_1, G_2$ 之间以正号进入时，$E_N = -\dfrac{HG_2}{1+G_1G_2H}N$ <strong>必须带负号</strong>。</li>
            <li><strong>课件 p.95 数值说明</strong>：p.95 所示 0.0089 是微分近似值，p.94 原条件精确闭环误差为 $1/111\approx 0.0090$。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch3_p076.jpg", caption: "第三章 p.76 给定与扰动双输入偏差方程（注意负号）" },
            { src: "assets/slides/ch3_p089.jpg", caption: "第三章 p.89 0/I/II 型静态误差系数与稳态误差总表" },
            { src: "../配图/回放_1951798_板书22-50.png", caption: "第14讲板书母题一：混合输入 4+6t+3t² 与删零点失稳变式" }
          ],
          quizIds: ["q-ch3-07"]
        },
        {
          id: "t-33-feedforward",
          title: "提高稳态精度的五大措施与前馈（复合控制）全补偿设计",
          priority: "must",
          pages: "第三章 p.92–102 + 第14讲板书",
          pptDeck: "ch3",
          pptPage: 99,
          plainHtml: R`<p><strong>单靠负反馈为什么总有遗憾？</strong>因为负反馈是“事后诸葛亮”——必须等误差真的发生了才去纠偏；想把增益 $K$ 或型别拉太高又会振荡失稳。</p>
          <p><strong>复合控制（前馈＋反馈）一句人话</strong>：既然路面起伏（扰动 $N$）或指令 $R$ 能提前测出来，我就修一条<strong>顺风耳旁路（前馈 $G_c$）</strong>提前发一个刚好大小相等、方向相反的信号，在干扰还没把车身晃起来之前就<strong>双路精准抵消</strong>。（主动悬架就是这么干的）</p>`,
          teacher: [
            {
              time: "第13讲 33:31–35:09 & 第14讲 11:15–19:35",
              tag: "抗内部漂移与两类前馈全补偿公式",
              text: R`① 提高精度先选<strong>高精度传感器</strong>（开环增益大时反馈闭环能扛住前向通道自身温漂/零漂，但扛不住传感器误差）；② <strong>抑制扰动必须增大扰动点“之前”的增益或把积分放在扰动点前</strong>；③ 分清<strong>输入量补偿（令 $E/R=0$）</strong>与<strong>干扰量补偿（令 $C/N=0$）</strong>圈的是哪个环节的倒数。`
            }
          ],
          methodHtml: R`<p><strong>两类前馈补偿不用死背谁的倒数——直接列节点方程令分子为 0。</strong></p>
          <ul>
            <li><strong>干扰量全补偿（令 $\dfrac{C}{N}=0$）</strong>：扰动 $N$ 正号加在 $G_1$ 后，测量 $N$ 经 $G_c$ 负号加在 $G_1$ 前 $\implies \dfrac{C}{N} = \dfrac{G_2(1 - G_1 G_c)}{1+G_1 G_2} = 0 \implies \mathbf{G_c(s) = \dfrac{1}{G_1(s)}}$。（若是经 $G_N$ 正号加在 $G_2$ 前、扰动直接加输出端，则 $1 + G_N G_2 = 0 \implies \mathbf{G_N = -1/G_2}$）</li>
            <li><strong>输入量全补偿（令 $\dfrac{E}{R}=0$）</strong>：给定 $R$ 经前馈 $G_r$ 正号加在 $G_1$ 后（或直接加在 $G_2$ 前）$\implies$ 列 $E/R$ 令分子为 0 即可。</li>
            <li><strong>工程解耦神效</strong>：加上扰动前馈 $G_N$ 后，<strong>不会改变闭环特征方程 $1+GH=0$</strong>。也就是说前馈专管抗扰、不破坏原系统稳定性，设计题里直接把“前馈抗扰”和“二阶指标求 $K_1, K_f$”拆开独立算。</li>
          </ul>`,
          trapsHtml: R`<ul>
            <li><strong>别牢记 $G_c=1/G_1$</strong>：如果题图把补偿支路的加号/减号改了，或者把干扰注入点改到了输出端，倒数和正负号全会变。<strong>永远用节点方程列 $C/N$ 令分子为 0</strong>，15 秒且 100% 准确。</li>
            <li><strong>物理实现限制</strong>：算出的理想补偿器常含纯微分（如 $-s^2$），答题可顺手注一句“理想条件，工程上受高频噪声与物理可实现性限制需加滤波近似”。</li>
          </ul>`,
          figures: [
            { src: "assets/slides/ch3_p099.jpg", caption: "第三章 p.99 按干扰补偿与按输入补偿复合控制框图" },
            { src: "../配图/干扰量前馈补偿_框图.png", caption: "第14讲板书整理：干扰量前馈补偿两路抵消机制" },
            { src: "../配图/回放_1951798_板书41-50.png", caption: "第14讲板书压轴母题二：前馈抗扰 + 超调25%/峰值2s 联合设计" }
          ],
          quizIds: ["q-ch3-08"]
        }
      ]
    }
  );
})();
