(function () {
  const R = String.raw;
  window.CTRL_PAGES = window.CTRL_PAGES || [];
  window.CTRL_PAGES.push(
    {
      id: "u-ch6-4",
      chapter: "ch6",
      shortTitle: "6.3 频率法串联校正设计（p.37–55）",
      title: "第六章（4）· 超前/滞后分析法、期望频率特性综合法与三类校正对比",
      deck: "ch6",
      pptLabel: "第六章讲义.pdf（p.37–55，共 19 页）",
      replayLabel: "第 23 讲（12-21 07:15–95:42）+ 第 24 讲前中段（12-23 00:00–79:45）",
      slides: [
        {
          id: "ch6-s037",
          pageLabel: "p.37",
          pdfPage: 37,
          src: "assets/slides_hd/ch6_p037.jpg",
          title: "第三节封面：用频率特性法确定串联校正装置",
          level: "brief",
          explainHtml: R`<p>本节是第六章的计算大题主战场：系统掌握<strong>分析法（试探法）</strong>设计串联超前与串联滞后校正，以及<strong>期望频率特性法（综合法）</strong>一步设计滞后-超前（及超前/滞后）校正。</p>`
        },
        {
          id: "ch6-s038",
          pageLabel: "p.38",
          pdfPage: 38,
          src: "assets/slides_hd/ch6_p038.jpg",
          title: "例 6-1（前半）：串联相位超前校正的未校正系统分析",
          level: "key",
          explainHtml: R`<p><strong>题面</strong>：I 型单位负反馈系统 $G_0(s)=\dfrac{K}{s(s+1)}$，要求设计串联校正装置，使 $K=12$、$\gamma \ge 40^\circ$、$\omega_c \ge 4\,\mathrm{rad/s}$。</p>
          <p><strong>第 1 步（画未校正 Bode 图并诊断不足）</strong>：尾一标准型已满足，开环增益 $K=12$（$20\lg 12 \approx 21.58\,\mathrm{dB}$），唯一转折频率 $\omega=1\,\mathrm{rad/s}$。在 $\omega=1$ 之前斜率 $-20\,\mathrm{dB/dec}$，在 $\omega=1$ 处高度恰为 $20\lg 12$；过 $\omega=1$ 后斜率变为 $-40\,\mathrm{dB/dec}$ 穿过 $0\,\mathrm{dB}$ 轴。用折线斜率方程秒算未校正剪切频率 $\omega_{c1}$：</p>
          $$\frac{20\lg 12 - 0}{\lg 1 - \lg \omega_{c1}} = -40 \implies 40\lg\omega_{c1} = 20\lg 12 \implies \omega_{c1} = \sqrt{12} \approx 3.46\,\mathrm{rad/s}$$
          <p>计算未校正相位裕量：$\gamma_0 = 180^\circ - 90^\circ - \arctan(3.464) \approx 16.10^\circ$（讲义记 $16.2^\circ$）。</p>
          <p><strong>选型诊断</strong>：$\omega_{c1}=3.46 < 4\,\mathrm{rad/s}$（<strong>频带偏窄、需拓宽</strong>）且 $\gamma_0 \approx 16.1^\circ < 40^\circ$（<strong>相位裕量不足、需补偿</strong>）——两项短板恰好都对口<strong>相位超前校正</strong>！</p>`,
          teacher: [
            {
              time: "第23讲 22:10–30:00",
              text: R`例 6-1 演示了“先按稳态指标定 $K$ → 画未校正折线算 $\omega_{c1}, \gamma_0$ → 按两项不足选超前网络”的标准起手式。`
            }
          ]
        },
        {
          id: "ch6-s039",
          pageLabel: "p.39",
          pdfPage: 39,
          src: "assets/slides_hd/ch6_p039.jpg",
          title: "例 6-1（后半）：超前参数 α, ω1, ω2 求解与相角校验",
          level: "key",
          explainHtml: R`<p>紧接上一页，用“把 $\varphi_m$ 精准放在新剪切频率 $\omega_{c2}$ 处”的思路完成求解：</p>
          <ol>
            <li><strong>定所需最大超前角 $\varphi_m$</strong>：$\varphi_m = \gamma^* - \gamma_0 + \varepsilon = 40^\circ - 16.12^\circ + 6.12^\circ = 30^\circ$（加修正角 $\varepsilon$ 是为了预先补偿 $\omega_c$ 右移后原系统相角继续下降造成的额外损失；此处凑整取 $\varepsilon = 6.12^\circ$ 使 $\varphi_m=30^\circ$ 便于计算）。</li>
            <li><strong>反求 $\alpha$</strong>：$\alpha = \dfrac{1 - \sin 30^\circ}{1 + \sin 30^\circ} = \dfrac{1}{3} \approx 0.334$（$> 0.07$ 合理）。</li>
            <li><strong>找新剪切频率 $\omega_{c2} = \omega_m$</strong>：补偿低频衰减后，超前网络在 $\omega_m$ 处抬升幅值 $+10\lg(1/\alpha) = 10\lg 3 \approx +4.77\,\mathrm{dB}$；因此令原系统幅值等于 <strong>$-4.77\,\mathrm{dB}$</strong> 即可使叠加后过 $0\,\mathrm{dB}$。利用原系统在 $\omega_{c1}=3.46$ 处为 $0\,\mathrm{dB}$ 且斜率为 $-40\,\mathrm{dB/dec}$：
              $$\frac{0 - (-4.77)}{\lg\omega_{c2} - \lg 3.46} = 40 \implies \omega_{c2} = 3.46 \times 10^{4.77/40} \approx 4.55\,\mathrm{rad/s} = \omega_m$$</li>
            <li><strong>由几何中心算两转折频率</strong>：$\omega_1 = 1/\tau = \omega_m\sqrt{\alpha} \approx 2.63\,\mathrm{rad/s}$，$\omega_2 = 1/(\alpha\tau) = \omega_m/\sqrt{\alpha} \approx 7.9\,\mathrm{rad/s}$。</li>
            <li><strong>写出补偿增益后的校正传函并校验</strong>：$G_c(s) = \dfrac{s/2.63 + 1}{s/7.9 + 1}$（前端系数 $1$ 已含 $1/\alpha=3$ 倍增益补偿放大器），校正后开环传函 $G(s) = \dfrac{12(s/2.63+1)}{s(s+1)(s/7.9+1)}$。代入 $\omega_c = 4.55\,\mathrm{rad/s} > 4\,\mathrm{rad/s}$ 校验相角裕度：
              $$\gamma = 180^\circ - 90^\circ - \arctan 4.55 + \arctan\frac{4.55}{2.63} - \arctan\frac{4.55}{7.9} = 42.4^\circ > 40^\circ \quad \text{（合格！）}$$</li>
          </ol>`,
          noteHtml: R`<p><strong>【一题两解 · 第 24 讲 58:35 期望频率特性法复做例 6-1】</strong>戴老师在第 24 讲用综合法重做本题：直接要求新中频斜率 $-20\,\mathrm{dB/dec}$ 穿过 $\omega_c'=6\,\mathrm{rad/s}$（$>4$），与原系统 $-40\,\mathrm{dB/dec}$ 线交于 $\omega_1 = 1.965\,\mathrm{rad/s}$，高频取 $\omega_2 = 10\,\mathrm{rad/s}$，直接相减得 $G_c(s)=\frac{s/1.965+1}{s/10+1}$，校验 $\gamma' = 43.9^\circ > 40^\circ$，一步到位无需迭代！</p>`,
          quizIds: ["q-ch6-06"]
        },
        {
          id: "ch6-s040",
          pageLabel: "p.40",
          pdfPage: 40,
          src: "assets/slides_hd/ch6_p040.jpg",
          title: "串联相位超前校正分析法标准步骤、迭代逻辑与失效条件",
          level: "key",
          explainHtml: R`<p>把例 6-1 提炼成考场可机械执行的<strong>超前校正分析法八步模板</strong>：</p>
          <ol>
            <li>由稳态性能指标确定开环增益 $K$（<strong>务必先化尾一标准型再套 $K_p, K_v$！</strong>）；</li>
            <li>画未校正 Bode 图，计算原 $\omega_{c0}$ 与 $\gamma_0$；</li>
            <li>计算所需最大超前角 $\varphi_m = \gamma^* - \gamma_0 + \varepsilon$，其中 <strong>$\varepsilon \in (5^\circ, 20^\circ)$</strong>（用于预先抵消 $\omega_c$ 右移导致的原系统相角进一步跌落）；</li>
            <li>由 $\alpha = \dfrac{1 - \sin\varphi_m}{1 + \sin\varphi_m}$ 求 $\alpha$（检查 $\alpha > 0.07$）；</li>
            <li>算超前网络在 $\omega_m$ 处补偿后增益 $+10\lg(1/\alpha)$，在未校正幅频曲线上查 <strong>$-10\lg(1/\alpha)$</strong> 对应的频率作为新剪切频率 $\omega_c' = \omega_m$；</li>
            <li>由 $\omega_1 = \omega_m\sqrt{\alpha}$、$\omega_2 = \omega_m/\sqrt{\alpha}$ 定两拐点，写出补偿增益后的 $G_c(s) = \dfrac{\tau s + 1}{\alpha\tau s + 1}$；</li>
            <li>画出校正后 Bode 图，校验新 $\gamma'$：<strong>若 $\gamma' < \gamma^*$，回第 (3) 步加大 $\varepsilon$ 重新计算</strong>；</li>
            <li>检验 $\omega_c'$ 等其余指标是否全部达标。</li>
          </ol>
          <p><strong>单级超前校正的失效边界（第 23 讲 58:30 重点）</strong>：单级超前理论极限 $< 90^\circ$（工程 $\le 60^\circ$）。若未校正系统<strong>本身不稳定</strong>，或在 $\omega_c$ 附近<strong>相频曲线极陡</strong>（如存在两个以上转折频率接近的惯性环节或纯延迟环节），$\omega_c$ 右移带来的相角暴跌会超过超前网络能补回的角度，单级超前必然失效，此时须改用滞后、两级超前或滞后-超前校正。</p>`,
          teacher: [
            {
              time: "第23讲 40:50–62:10",
              tag: "课堂补充例 6-2（含迭代）",
              text: R`王老师在课上补充了<strong>例 6-2</strong>：$G_0(s)=\frac{K}{s(s+1)(s+5)}$（$K_v=2,\ \gamma \ge 45^\circ$）。先强调<strong>非尾一不能直接写 $K=2$</strong>，必须由 $K_v = K/5 = 2 \Rightarrow K=10$；随后演示了首次取 $\varepsilon=5^\circ$ 验算仅得 $\gamma'=35^\circ < 45^\circ$，加大至 $\varepsilon=19^\circ$ 迭代后得 $\gamma'=45.7^\circ,\ \omega_c'=1.817\,\mathrm{rad/s}$ 才达标（完整推导见下方例题卡）。`
            },
            {
              time: "第24讲 07:00–08:25",
              text: R`戴老师开场复盘分析法流程图：超前校正检验不达标时，迭代抓手就是<strong>增大 $\varepsilon$</strong>。`
            }
          ],
          quizIds: ["q-ch6-07"]
        },
        {
          id: "ch6-s041",
          pageLabel: "p.41",
          pdfPage: 41,
          src: "assets/slides_hd/ch6_p041.jpg",
          title: "例 6-2（课堂例 6-3，前半）：串联相位滞后校正的 ωc′ 反解",
          level: "key",
          explainHtml: R`<p><strong>题面</strong>：固有部分 $G_0(s)=\dfrac{K}{s(s+1)(0.25s+1)}$，要求 $K \ge 5$、$\gamma \ge 40^\circ$、$\omega_c \ge 0.5\,\mathrm{rad/s}$。（注：第 23 讲因补充了一道例题，课堂称本题为<strong>例 6-3</strong>。）</p>
          <ol>
            <li><strong>未校正系统分析</strong>：取 $K=5$，拐点为 $\omega=1$ 与 $\omega=4\,\mathrm{rad/s}$。在 $[1, 4]$ 内斜率为 $-40\,\mathrm{dB/dec}$，在 $\omega=1$ 处高度 $20\lg 5 \approx 13.98\,\mathrm{dB}$：
              $$\frac{20\lg 5 - 0}{\lg 1 - \lg \omega_{c1}} = -40 \implies \omega_{c1} = \sqrt{5} \approx 2.24\,\mathrm{rad/s} > 0.5\,\mathrm{rad/s}$$
              未校正相角裕量：$\gamma_0 = 180^\circ - 90^\circ - \arctan(2.24) - \arctan(0.25\times 2.24) = -5.1^\circ < 0^\circ$（<strong>原系统本身不稳定！</strong>）。由于 $\omega_{c1}$ 远大于下限 $0.5$、允许左移降带宽，且原系统不稳定不适合单级超前，故<strong>拟采用相位滞后校正</strong>。</li>
            <li><strong>由相频曲线反解新剪切频率 $\omega_{c2}$</strong>：期望 $\gamma^* = 40^\circ$，预留滞后网络在新 $\omega_{c2}$ 处的残留负相角 $\varepsilon = 15^\circ$，目标相角裕量设为 $\gamma_2 = 40^\circ + 15^\circ = 55^\circ$：
              $$180^\circ - 90^\circ - \arctan\omega_{c2} - \arctan(0.25\omega_{c2}) = 55^\circ \implies \arctan\omega_{c2} + \arctan(0.25\omega_{c2}) = 35^\circ$$
              解得 $\omega_{c2} = 0.52\,\mathrm{rad/s} > 0.5\,\mathrm{rad/s}$（刚好守住带宽下限！）。</li>
          </ol>`,
          noteHtml: R`<p><strong>快速解 $\arctan(\omega) + \arctan(0.25\omega) = 35^\circ$ 的考试技巧：</strong>两边同时取正切 $\tan(\alpha+\beta) = \dfrac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}$ 得 $\dfrac{1.25\omega}{1 - 0.25\omega^2} = \tan 35^\circ \approx 0.7002$，化为一元二次方程 $0.175\omega^2 + 1.25\omega - 0.7002 = 0$，取正根得 $\omega_{c2} = 0.522 \approx 0.52\,\mathrm{rad/s}$，比盲目试代快得多！</p>`
        },
        {
          id: "ch6-s042",
          pageLabel: "p.42",
          pdfPage: 42,
          src: "assets/slides_hd/ch6_p042.jpg",
          title: "例 6-2（课堂例 6-3，后半）：求 β、滞后拐点与相角校验",
          level: "key",
          explainHtml: R`<p>紧接上一页，用滞后网络的高频衰减把 $\omega_{c2}=0.52\,\mathrm{rad/s}$ 处压到 $0\,\mathrm{dB}$：</p>
          <ol start="3">
            <li><strong>求滞后衰减系数 $\beta$</strong>：因为 $\omega_{c2}=0.52 < 1$ 落在原系统最低频 $-20\,\mathrm{dB/dec}$ 段内，原系统在该处的高度为：
              $$L_0(0.52) = 20\lg 5 - 20\lg(0.52) = 20\lg\!\left(\frac{5}{0.52}\right) \approx 19.66\,\mathrm{dB}$$
              令 $20\lg\beta = L_0(0.52)$ 直接得 $\beta = \dfrac{5}{0.52} \approx 9.62 \approx \mathbf{10}$。</li>
            <li><strong>定两个滞后转折频率（牢记 $\omega_2 \ll \omega_{c2}$）</strong>：本题取 $\omega_2 = \omega_{c2}/4 = 0.52/4 = 0.13\,\mathrm{rad/s} \implies \tau = 1/0.13 \approx 7.7\,\mathrm{s}$；进而 $\omega_1 = \omega_2/\beta = 0.013\,\mathrm{rad/s} \implies \beta\tau = 77\,\mathrm{s}$。于是：
              $$G_c(s) = \frac{7.7s + 1}{77s + 1}$$</li>
            <li><strong>检验校正后相角裕度</strong>：校正后 $G(s) = \dfrac{5(7.7s+1)}{s(77s+1)(s+1)(0.25s+1)}$，在 $\omega_c = 0.52\,\mathrm{rad/s}$ 处：
              $$\gamma = 90^\circ - \arctan(77\times 0.52) - \arctan(0.52) - \arctan(0.25\times 0.52) + \arctan(7.7\times 0.52) = 42.53^\circ > 40^\circ \quad \text{（合格！）}$$</li>
          </ol>`,
          noteHtml: R`<p><strong>验算滞后残留负相角：</strong>在 $\omega_c = 0.52$ 处，滞后网络自身贡献相角 $\arctan(7.7\times 0.52) - \arctan(77\times 0.52) = 75.98^\circ - 88.57^\circ = -12.59^\circ$（确实落在预留的 $\varepsilon = 15^\circ$ 以内！）。如果取更远的 $\omega_2 = \omega_c/10$，残留滞后角将进一步缩到约 $-5^\circ$。</p>`,
          quizIds: ["q-ch6-08"]
        },
        {
          id: "ch6-s043",
          pageLabel: "p.43",
          pdfPage: 43,
          src: "assets/slides_hd/ch6_p043.jpg",
          title: "串联相位滞后校正分析法标准步骤与超前/滞后迭代对比",
          level: "key",
          explainHtml: R`<p>总结<strong>滞后校正分析法七步模板</strong>（注意与超前步骤的本质区别）：</p>
          <ol>
            <li>由稳态指标确定开环增益 $K$；</li>
            <li>画未校正 Bode 图并计算原 $\gamma_0$；</li>
            <li>设定目标相角裕量 $\gamma_2 = \gamma^* + \varepsilon$，其中 <strong>$\varepsilon \in (10^\circ, 15^\circ)$</strong>（或 $5^\circ\sim 15^\circ$，用于补偿滞后网络在新 $\omega_c'$ 处残留的负相角），在原相频曲线上反解 $\varphi_0(\omega_c') = -180^\circ + \gamma_2$ 得到新剪切频率 $\omega_c'$（检验是否满足带宽下限）；</li>
            <li>读取原幅频在 $\omega_c'$ 处的分贝值 $L_0(\omega_c')$，令 $20\lg\beta = L_0(\omega_c')$ 求得 $\beta$；</li>
            <li>按铁律取第二转折频率远小于 $\omega_c'$：$\omega_2 = 1/\tau = \omega_c'/4 \sim \omega_c'/10$，并算 $\omega_1 = \omega_2/\beta$，写出 $G_c(s) = \dfrac{s/\omega_2 + 1}{s/\omega_1 + 1}$；</li>
            <li>画校正后 Bode 图并校验 $\gamma'$；</li>
            <li><strong>若 $\gamma'$ 不达标</strong>，说明滞后残留负相角仍太大，回第 (5) 步<strong>把 $\omega_2$ 继续调小</strong>（再往左推离 $\omega_c'$，注意 $\tau$ 不宜过大以免物理实现困难）。</li>
          </ol>`,
          noteHtml: R`<p><strong>【必考辨析 · 两种分析法里 $\varepsilon$ 的物理含义与迭代抓手对比】</strong><br/>
          · <strong>超前校正</strong>：加 $\varepsilon$（$5^\circ\sim 20^\circ$）是为了补偿<strong>$\omega_c$ 右移</strong>后原系统相角继续掉下去的损失；不达标时<strong>加大 $\varepsilon$</strong>。<br/>
          · <strong>滞后校正</strong>：加 $\varepsilon$（$5^\circ\sim 15^\circ$）是为了抵消<strong>滞后网络自身在 $\omega_c'$ 处残留的微小负相角</strong>；不达标时<strong>减小 $\omega_2$</strong>（推离 $\omega_c'$）。</p>`,
          teacher: [
            {
              time: "第23讲 79:30–84:50",
              tag: "同题对比",
              text: R`王老师把课堂例 6-2（$G_0=\frac{10}{s(s+1)(s+5)}$）改用滞后校正重做：取 $\varepsilon=5^\circ$ 查得 $\omega_c'=0.65\,\mathrm{rad/s}$，同样能满足 $\gamma \ge 45^\circ$，但 $\omega_c'$ 比超前版的 $1.817\,\mathrm{rad/s}$ 掉了近三分之二，直观展示了滞后校正“降带宽换稳定”的代价。`
            },
            {
              time: "第24讲 08:30–20:10",
              text: R`戴老师用双流程图复盘两种分析法的迭代点，指出分析法需试凑迭代，从而自然引出“往往一次成功”的<strong>期望频率特性法（综合法）</strong>。`
            }
          ]
        },
        {
          id: "ch6-s044",
          pageLabel: "p.44",
          pdfPage: 44,
          src: "assets/slides_hd/ch6_p044.jpg",
          title: "例 6-3（课堂例 6-4，第 1 步）：滞后-超前校正题面与否决单级超前",
          level: "key",
          explainHtml: R`<p><strong>题面</strong>：固有部分 $G_0(s) = \dfrac{K}{s(0.5s+1)(0.167s+1)}$，要求 $K \ge 180$、$\gamma \ge 40^\circ$、$3\,\mathrm{rad/s} \le \omega_c < 5\,\mathrm{rad/s}$。（注：第 24 讲戴老师称本题为<strong>例 6-4</strong>。）</p>
          <p><strong>1. 未校正系统分析（取 $K=180$）</strong>：两个转折频率为 $1/0.5 = 2\,\mathrm{rad/s}$ 与 $1/0.167 \approx 6\,\mathrm{rad/s}$。逐段算高程：</p>
          <ul>
            <li>$\omega=1$：$20\lg 180 = 45.1\,\mathrm{dB}$；$\omega=2$：$45.1 - 20\lg 2 = 39.1\,\mathrm{dB}$；</li>
            <li>$\omega=6$：$39.1 - 40\lg(6/2) = 39.1 - 19.1 = 20.0\,\mathrm{dB}$；过 $\omega=6$ 后斜率 $-60\,\mathrm{dB/dec}$：</li>
          </ul>
          $$20\lg(2/1) + 40\lg(6/2) + 60\lg(\omega_{c0}/6) = 20\lg 180 \implies \omega_{c0} \approx 12.9\,\mathrm{rad/s}$$
          <p>代入相频得 $\gamma_0 = 90^\circ - \arctan(0.5\times 12.9) - \arctan(0.167\times 12.9) = -56.35^\circ$（<strong>严重不稳定！</strong>）。</p>
          <p><strong>2. 为什么不能单用超前校正？</strong>原 $\omega_{c0}=12.9$ 已远超上限 $5\,\mathrm{rad/s}$，若再用超前校正不仅会让 $\omega_c$ 进一步右移，而且需补偿超过 $40^\circ - (-56.35^\circ) + \varepsilon > 100^\circ$ 的相角，单级超前完全无能为力！</p>`,
          teacher: [
            {
              time: "第24讲 21:55–22:25",
              tag: "期末出题重要提醒",
              text: R`戴老师重点提醒：<strong>「考试的时候我们可能不会直接给 $K=180$，给定的可能是稳态误差要求（如斜坡输入 $e_{ss} \le 1/180$）」</strong>，拿到题必须先由稳态误差反求 $K$ 再动笔画未校正 Bode 图！`
            }
          ]
        },
        {
          id: "ch6-s045",
          pageLabel: "p.45",
          pdfPage: 45,
          src: "assets/slides_hd/ch6_p045.jpg",
          title: "例 6-3（第 2 步）：否决单级滞后，转用期望频率特性法",
          level: "normal",
          explainHtml: R`<p>接着检验能否单用<strong>滞后校正</strong>：令目标 $\gamma_2 = 40^\circ + 15^\circ = 55^\circ$，反解原系统相频方程：</p>
          $$180^\circ - 90^\circ - \arctan(0.5\omega_c) - \arctan(0.167\omega_c) = 55^\circ \implies \omega_c = 0.97\,\mathrm{rad/s}$$
          <p>结果 $\omega_c = 0.97 < 3\,\mathrm{rad/s}$，<strong>达不到题目要求的快速性下限</strong>，单用滞后也失败！</p>
          <p><strong>结论</strong>：单超前救不回稳定性、单滞后保不住带宽 $\implies$ 必须采用<strong>滞后-超前校正</strong>，并且工程上设计滞后-超前校正一般直接用<strong>期望频率特性法（综合法）</strong>，一步画出目标三频段再做减法。</p>`
        },
        {
          id: "ch6-s046",
          pageLabel: "p.46",
          pdfPage: 46,
          src: "assets/slides_hd/ch6_p046.jpg",
          title: "例 6-3（期望特性构造 1）：定中频段 −20 dB/dec 与 ωc = 3.5",
          level: "key",
          explainHtml: R`<p>用期望频率特性法构造理想开环 Bode 折线 $L_e(\omega)$，按<strong>中频 → 低频 → 高频</strong>三步画图：</p>
          <p><strong>步骤 (1) 定中频段</strong>：按理想三频段准则，中频段必取 <strong>$-20\,\mathrm{dB/dec}$</strong> 斜率穿过 $0\,\mathrm{dB}$ 轴。题目要求 $3 \le \omega_c < 5\,\mathrm{rad/s}$，选取原系统相位穿越频率 $\omega_c = \omega_g = \sqrt{2\times 6} \approx 3.46 \approx 3.5\,\mathrm{rad/s}$（刚好落在 $[3,5)$ 中间，也是原系统两个拐点 $\omega=2$ 与 $\omega=6$ 的几何中点）。于是先在图上过 $(\omega=3.5,\; 0\,\mathrm{dB})$ 画一条斜率为 $-20\,\mathrm{dB/dec}$ 的<strong>绿色期望中频母线 $G$</strong>！</p>`
        },
        {
          id: "ch6-s047",
          pageLabel: "p.47",
          pdfPage: 47,
          src: "assets/slides_hd/ch6_p047.jpg",
          title: "例 6-3（期望特性构造 2）：低中频 −40 过渡线与 ω2 = ωc/5",
          level: "key",
          explainHtml: R`<p><strong>步骤 (2) 接低频段</strong>：为严格满足稳态要求 $K=180$，绿色期望曲线 $G$ 的最低频段必须与蓝色原系统低频段完全重合（同样是过 $(1, 20\lg 180)$ 的 $-20\,\mathrm{dB/dec}$ 直线）。</p>
          <p>蓝线低频段在绿线中频母线的上方，两条平行 $-20$ 直线必须用一条更陡的 <strong>$-40\,\mathrm{dB/dec}$ 过渡斜线</strong>相连！连接点 $\omega_2$ 即为期望曲线中频段左端点（滞后段零点）：按滞后原则，为保证中频段有足够宽度且 $\omega_2$ 远离 $\omega_c$，一般取 $\omega_2 = \omega_c/4 \sim \omega_c/10$；此处取 <strong>$\omega_2 = \omega_c/5 = 3.5/5 = 0.7\,\mathrm{rad/s}$</strong>。过 $\omega_2=0.7$ 向左上画 $-40\,\mathrm{dB/dec}$ 斜线，与原低频 $-20\,\mathrm{dB/dec}$ 线的交点即为最低转折频率 $\omega_1$。</p>`
        },
        {
          id: "ch6-s048",
          pageLabel: "p.48",
          pdfPage: 48,
          src: "assets/slides_hd/ch6_p048.jpg",
          title: "例 6-3（期望特性构造 3）：高频段直接借用原系统拐点 ω3 = 6",
          level: "key",
          explainHtml: R`<p><strong>步骤 (3) 接高频段</strong>：期望高频段保持与原系统相同的 $-60\,\mathrm{dB/dec}$ 陡降抗噪斜率，中频段与高频段之间按 $-40\,\mathrm{dB/dec}$ 过渡，其转折点 $\omega_3$ 不宜离 $\omega_c$ 过近以免拉低相位裕量。</p>
          <p><strong>巧妙的工程技巧（戴老师第 24 讲 37:48 重点解释）</strong>：这里直接选 <strong>$\omega_3 = 6\,\mathrm{rad/s}$</strong>（正好借用原系统高频惯性环节 $0.167s+1$ 的转折频率！），这样做一举两得：① 中频 $-20\,\mathrm{dB/dec}$ 宽度达到 $6 / 0.7 \approx 8.6$ 倍频程（接近 10 倍频程，裕量充裕）；② 相减后 $6\,\mathrm{rad/s}$ 处斜率变化相互抵消，<strong>校正装置无需在高频段额外增加多余的极点</strong>，结构最干净利落！</p>`
        },
        {
          id: "ch6-s049",
          pageLabel: "p.49",
          pdfPage: 49,
          src: "assets/slides_hd/ch6_p049.jpg",
          title: "例 6-3（做减法求校正装置与 β = 51.3）",
          level: "key",
          explainHtml: R`<p>把画好的<strong>绿色期望折线 $G$</strong> 逐段<strong>减去</strong><strong>蓝色未校正折线 $G_0$</strong>（对数域除法变减法：$L_c = L - L_0$），立刻得到下方<strong>红色折线 $G_c$</strong>——一眼看出就是标准的带阻形<strong>滞后-超前校正网络</strong>！</p>
          <ol>
            <li><strong>读出两个零点时间常数</strong>：
              <ul>
                <li>在 $\omega_2 = 0.7\,\mathrm{rad/s}$ 处：绿线 $G$ 从 $-40$ 变 $-20$（$+20$），蓝线 $G_0$ 保持 $-20$（$0$），相减得 $+20 \implies$ 校正零点 $\tau_1 = 1/0.7 \approx \mathbf{1.43\,\mathrm{s}}$；</li>
                <li>在 $\omega = 2\,\mathrm{rad/s}$ 处：绿线 $G$ 保持 $-20$（$0$），蓝线 $G_0$ 从 $-20$ 变 $-40$（$-20$），相减得 $+20 \implies$ 校正零点 $\tau_2 = 1/2 = \mathbf{0.5\,\mathrm{s}}$（恰好用于抵消原系统的 $0.5s+1$ 极点！）。</li>
              </ul>
            </li>
            <li><strong>在 $\omega = 0.7\,\mathrm{rad/s}$ 处用幅值差精准求 $\beta$</strong>（此时红色曲线 $G_c$ 正好处于 $-20\lg\beta$ 的谷底平台）：
              <ul>
                <li>绿色期望特性高度：$L(0.7) = 20\lg\!\left(\dfrac{3.5}{0.7}\right) = 20\lg 5 \approx \mathbf{14.0\,\mathrm{dB}}$；</li>
                <li>蓝色未校正系统高度：$L_0(0.7) = 20\lg 180 + 20\lg\!\left(\dfrac{1}{0.7}\right) = 45.1 + 3.1 = \mathbf{48.2\,\mathrm{dB}}$；</li>
                <li>差值即红色滞后-超前网络谷底深度：$L_c(0.7) = 14.0 - 48.2 = \mathbf{-34.2\,\mathrm{dB}}$；</li>
                <li>由 $20\lg\beta = 34.2 \implies \beta = 10^{34.2/20} \approx \mathbf{51.3}$！</li>
              </ul>
            </li>
          </ol>`
        },
        {
          id: "ch6-s050",
          pageLabel: "p.50",
          pdfPage: 50,
          src: "assets/slides_hd/ch6_p050.jpg",
          title: "例 6-3（最终校正传函、零极点抵消与相角校验勘误）",
          level: "key",
          explainHtml: R`<p>将 $\tau_1 = 1.43\,\mathrm{s},\; \tau_2 = 0.5\,\mathrm{s},\; \beta = 51.3$ 代入滞后-超前标准式（$\beta\tau_1 = 73.3\,\mathrm{s},\; \tau_2/\beta = 0.0097\,\mathrm{s}$）：</p>
          $$G_c(s) = \frac{(\tau_1 s + 1)(\tau_2 s + 1)}{(\beta\tau_1 s + 1)(\frac{1}{\beta}\tau_2 s + 1)} = \frac{(1.43s + 1)(0.5s + 1)}{(73.3s + 1)(0.0097s + 1)}$$
          <p><strong>看透校正后的零极点抵消物理机理</strong>：串联入原系统后，校正零点 $(0.5s+1)$ 与原系统大惯性极点 $(0.5s+1)$ <strong>精确抵消</strong>，得到极其简洁的校正后开环传函：</p>
          $$G(s) = G_c(s)G_0(s) = \frac{180(1.43s + 1)}{s(73.3s + 1)(0.167s + 1)(0.0097s + 1)}$$
          <p><strong>代入 $\omega_c = 3.5\,\mathrm{rad/s}$ 校验相角裕度（补全正确算式）</strong>：</p>
          $$\gamma = 180^\circ - 90^\circ + \mathbf{\arctan(1.43\omega_c)} - \arctan(73.3\omega_c) - \arctan(0.167\omega_c) - \arctan(0.0097\omega_c)$$
          $$= 90^\circ + 78.70^\circ - 89.78^\circ - 30.31^\circ - 1.94^\circ = \mathbf{46.67^\circ \approx 46.7^\circ} > 40^\circ \quad \text{（一次合格！）}$$`,
          noteHtml: R`<p><strong>【课件公式漏项勘误 · p.50 底部】</strong>本页 PPT 校验公式写成 <code>γ = 180° - 90° - arctan 73.3ωc - arctan 0.167ωc - arctan 0.0097ωc = 46.7°</code>，<strong>漏印了分子零点贡献的正相角项 $+\arctan(1.43\omega_c)$</strong>（在 $\omega_c=3.5$ 处为 $+78.70^\circ$）！如果不补这一项，按式子算出来是 $-32.0^\circ$；补上后精确得 $46.67^\circ \approx 46.7^\circ$，与结论完全吻合。考试列式千万不要照抄漏项！</p>`,
          teacher: [
            {
              time: "第24讲 40:20–58:35",
              tag: "综合法复盘",
              text: R`老师在黑板逐项核对零极点抵消过程，强调期望频率特性法因先锁定理想三频段，往往能一次设计合格；并顺带演示了用同样减法思路一步解例 6-1（超前）与例 6-3（滞后）。`
            }
          ],
          quizIds: ["q-ch6-09"]
        },
        {
          id: "ch6-s051",
          pageLabel: "p.51",
          pdfPage: 51,
          src: "assets/slides_hd/ch6_p051.jpg",
          title: "三种串联校正装置的选型速查（什么时候选哪一种）",
          level: "key",
          explainHtml: R`<p>拿到一道串联校正设计题，看原系统症状直接按本页三行选型：</p>
          <ul>
            <li><strong>选超前（或 PD）</strong>：系统不稳定（但相频不极陡）或系统稳定但<strong>瞬态响应不满意</strong> $\longrightarrow$ 需要<strong>提高 $\omega_c$</strong> 且通过正相角补偿提高相对稳定性。</li>
            <li><strong>选滞后（或 PI）</strong>：系统已有<strong>满意的瞬态响应和频带宽度</strong>（允许降带宽）$\longrightarrow$ 旨在<strong>提高低频增益、减小稳态误差</strong>，并靠衰减降 $\omega_c$ 保相对稳定性。</li>
            <li><strong>选滞后-超前（或 PID）</strong>：<strong>稳态精度与瞬态响应都不满意</strong>（既要高 $K$、又要高 $\omega_c$ 与大 $\gamma$）$\longrightarrow$ 低频靠滞后增低频增益、中频靠超前提 $\omega_c$ 与 $\gamma$。</li>
          </ul>`
        },
        {
          id: "ch6-s052",
          pageLabel: "p.52",
          pdfPage: 52,
          src: "assets/slides_hd/ch6_p052.jpg",
          title: "三种串联校正对时域单位阶跃与单位斜坡响应的对比",
          level: "normal",
          explainHtml: R`<p>对照左右两张时域仿真曲线，把频域特性与时域表现彻底打通：</p>
          <ul>
            <li><strong>左图（单位阶跃响应，看动态快慢与超调）</strong>：<strong>超前校正响应最快</strong>（因 $\omega_c$ 最大、带宽最宽）；<strong>滞后校正响应最慢</strong>（因 $\omega_c$ 左移、带宽变窄），但超调同样被显著压低；<strong>滞后-超前居于二者折中</strong>。</li>
            <li><strong>右图（单位斜坡响应，看稳态跟踪误差）</strong>：<strong>滞后校正与滞后-超前校正</strong>能大幅提高低频速度误差系数 $K_v$，显著缩小斜坡稳态跟踪误差；而纯超前校正主要提动态，斜坡稳态误差改善不如前两者。</li>
          </ul>`,
          teacher: [
            {
              time: "第24讲 73:14–75:15",
              text: R`老师对照阶跃和斜坡两张图，让学生建立“超前最快、滞后最慢但稳态斜坡跟踪极佳、滞后-超前双兼顾”的直觉。`
            }
          ]
        },
        {
          id: "ch6-s053",
          pageLabel: "p.53",
          pdfPage: 53,
          src: "assets/slides_hd/ch6_p053.jpg",
          title: "超前 / 滞后 / 滞后-超前的工作机理与工作效应对比表",
          level: "normal",
          explainHtml: R`<p>高度凝练的辨析记忆页（选择题/简答题高频来源）：</p>
          <ul>
            <li><strong>工作机理</strong>：超前靠<strong>相位超前效应</strong>（需附加 $1/\alpha$ 增益补偿衰减）；滞后靠<strong>高频幅值衰减特性</strong>（不靠相角，靠压低中高频使 $\omega_c$ 左移）。</li>
            <li><strong>工作效应</strong>：超前增大 $\gamma$ 和带宽、缩短响应时间，但<strong>对高频噪声更敏感</strong>；滞后改善稳态精度、抑噪声，但<strong>带宽减小</strong>；滞后-超前同时获得快速响应与良好稳态精度。</li>
          </ul>`
        },
        {
          id: "ch6-s054",
          pageLabel: "p.54",
          pdfPage: 54,
          src: "assets/slides_hd/ch6_p054.jpg",
          title: "超前校正的工程权衡总结与第五章作业联动提醒",
          level: "normal",
          explainHtml: R`<p>汇总超前校正的工程代价：为了补偿自身衰减 $\alpha<1$，往往需附加更大增益的放大器，导致硬件体积、重量与成本高于滞后校正；同时若现场存在较强高频测量噪声，带宽不能盲目做大（避免噪声穿透）。</p>`,
          teacher: [
            {
              time: "第24讲 76:20–78:15",
              tag: "考试重要提醒",
              text: R`戴老师在讲完带宽与抗噪权衡后特别点名：<strong>「之前给你们布置的第五章作业最后那道题，大家无论如何一定要理解透彻！」</strong>（该题考查由三个最小相位系统开环 Bode 图比较稳态精度、快速性与抗噪性能，与本页结论完全呼应。）`
            }
          ]
        },
        {
          id: "ch6-s055",
          pageLabel: "p.55",
          pdfPage: 55,
          src: "assets/slides_hd/ch6_p055.jpg",
          title: "滞后校正工程总结及向复合校正过渡",
          level: "brief",
          explainHtml: R`<p>滞后校正通过降低高频增益（相对提高低频增益）改善稳态精度并衰减高频噪声，代价是带宽变窄、响应变慢。底部红字点出承上启下的过渡：对指标要求极高或存在大惯性/强低频扰动的复杂系统，仅靠单一反馈回路的串联校正难以满足要求，必须引入下一节的<strong>复合校正</strong>。</p>`
        }
      ]
    },
    {
      id: "u-ch6-5",
      chapter: "ch6",
      shortTitle: "6.5 复合校正与不变性原理（p.56–70）",
      title: "第六章（5）· 复合控制概念、顺馈/前馈不变性原理与综合例题 6-5",
      deck: "ch6",
      pptLabel: "第六章讲义.pdf（p.56–70，共 15 页）",
      replayLabel: "第 24 讲后半（12-23 79:45–94:40）+ 第 25 讲（12-28 00:00–37:00，p.59–70）",
      slides: [
        {
          id: "ch6-s056",
          pageLabel: "p.56",
          pdfPage: 56,
          src: "assets/slides_hd/ch6_p056.jpg",
          title: "为什么需要复合控制？常规偏差控制的三大先天缺陷",
          level: "key",
          explainHtml: R`<p>常规负反馈（含串联校正）全部属于<strong>按偏差控制</strong>，存在三条绕不过去的物理瓶颈：</p>
          <ol>
            <li><strong>滞后纠偏瓶颈</strong>：必须先产生误差 $e(t)$ 控制器才动作；若对象含大时间常数惯性环节而输入/扰动变化很快，系统永远来不及跟随而持续存在较大误差。</li>
            <li><strong>精度与稳定性矛盾</strong>：想减小稳态误差就要提开环增益 $K$ 或升系统型别 $\nu$，两者都会直接恶化系统稳定性。</li>
            <li><strong>低频扰动抑制无力</strong>：调整带宽只能滤除高频干扰，对处于通带内的<strong>低频强扰动</strong>几乎无能为力。</li>
          </ol>
          <p><strong>破局之道</strong>：在原有反馈闭环基础上，引入不依赖偏差的<strong>开环误差补偿通路</strong>，组成<strong>复合控制</strong>。</p>`,
          teacher: [
            {
              time: "第24讲 79:45–84:10",
              text: R`老师从偏差控制的本质出发，逐条点明引入复合控制的动机，衔接第三章 3.6 复合控制思想。`
            }
          ]
        },
        {
          id: "ch6-s057",
          pageLabel: "p.57",
          pdfPage: 57,
          src: "assets/slides_hd/ch6_p057.jpg",
          title: "复合控制的定义：顺馈通路与前馈通路（图 6-18）",
          level: "key",
          explainHtml: R`<p><strong>复合控制</strong> = 原有闭环反馈回路 + 开环误差补偿通路。按补偿信号来源严格区分两个术语（考试简答/识图常考）：</p>
          <ul>
            <li><strong>顺馈控制</strong>：针对<strong>给定参考输入 $R(s)$</strong> 引入的开环补偿通路 $G_{CL}(s)$（如图 6-18，直接取 $R(s)$ 经 $G_{CL}(s)$ 叠加到主通道中，提前驱动被控对象 $G_2(s)$ 跟踪输入）；</li>
            <li><strong>前馈控制</strong>：针对可测量的<strong>外部扰动 $N(s)$</strong> 引入的开环补偿通路，在扰动造成输出偏差前将其提前抵消。</li>
          </ul>
          <p>两者的共同本质：<strong>不依赖偏差信号 $E(s)$</strong>，直接根据输入或实测扰动进行开环前瞻补偿。</p>`,
          teacher: [
            {
              time: "第24讲 84:10–87:05",
              tag: "必记特征",
              text: R`老师提醒记下顺馈与前馈的核心特点：<strong>不依赖于偏差</strong>；正因它是开环控制，无法克服系统自身内部参数变化带来的误差，所以必须与闭环反馈联合组成“复合控制”。`
            }
          ]
        },
        {
          id: "ch6-s058",
          pageLabel: "p.58",
          pdfPage: 58,
          src: "assets/slides_hd/ch6_p058.jpg",
          title: "复合控制的三项核心工程特性",
          level: "normal",
          explainHtml: R`<p>牢记本页三条核心结论：</p>
          <ol>
            <li><strong>顺馈与前馈可同时采用</strong>（一个盯给定输入，一个盯外部扰动，互不冲突）；</li>
            <li><strong>减轻反馈控制负担，有利于稳定</strong>：主误差已由顺馈/前馈承担，反馈回路的开环增益就可以选得小一些，从而大幅改善闭环稳定性；</li>
            <li><strong>开环补偿元件必须具备高参数稳定性</strong>：因顺馈/前馈不受反馈闭环监督，一旦其自身参数漂移，不但削弱补偿效果，还会直接向系统注入新的误差。</li>
          </ol>`
        },
        {
          id: "ch6-s059",
          pageLabel: "p.59",
          pdfPage: 59,
          src: "assets/slides_hd/ch6_p059.jpg",
          title: "按输入（顺馈）补偿的误差传递函数推导与完全不变性原理",
          level: "key",
          explainHtml: R`<p><strong>【第 24 讲老师重点强调：必须会自己推导！】</strong>看图 6-18（主前向为 $G_1(s)$ 串 $G_2(s)$，单位负反馈，顺馈支路 $G_{CL}(s)$ 从 $R(s)$ 引出加在 $G_1(s)$ 与 $G_2(s)$ 之间）。用<strong>节点方程或叠加原理</strong>两行即可严谨推出：</p>
          <ul>
            <li><strong>叠加原理推导</strong>：把 $R(s)$ 进入主比较点与进入顺馈 $G_{CL}(s)$ 视为两路输入叠加——
              <ul>
                <li>仅主通路输入作用时，偏差 $E_1(s) = \dfrac{1}{1 + G_1(s)G_2(s)}R(s)$；</li>
                <li>仅顺馈支路输入 $G_{CL}(s)R(s)$ 作用时，它在输出端产生 $\dfrac{G_2(s)}{1+G_1(s)G_2(s)}G_{CL}(s)R(s)$，经单位负反馈回到比较点产生负偏差 $E_2(s) = -\dfrac{G_{CL}(s)G_2(s)}{1+G_1(s)G_2(s)}R(s)$；</li>
              </ul>
            </li>
            <li>两者相加即得<strong>误差传递函数</strong>：
              $$\Phi_e(s) = \frac{E(s)}{R(s)} = \frac{1 - G_{CL}(s)G_2(s)}{1 + G_1(s)G_2(s)}$$</li>
          </ul>
          <p><strong>完全不变性原理（全补偿条件）</strong>：令分子恒为零，即选</p>
          $$G_{CL}(s) = \frac{1}{G_2(s)} \implies E(s) \equiv 0$$
          <p>此时无论给定输入 $R(s)$ 是阶跃、斜坡还是任意时变函数，系统<strong>既无稳态误差、也无动态误差</strong>，输出在任意时刻严格复现输入，且完全不需要提高系统型别或增大开环增益！</p>`,
          teacher: [
            {
              time: "第24讲 88:10–94:00",
              tag: "期末必会推导",
              text: R`戴老师在 88:45 和 92:44 两度明确强调：<strong>「带顺馈补偿和带前馈补偿的系统误差传递函数、闭环传递函数推导，必须要会、一定要掌握！」</strong>并特别总结：顺馈全补偿实现了对系统型别和开环放大倍数不提任何要求的同时彻底消除跟踪误差。`
            }
          ],
          quizIds: ["q-ch6-10"]
        },
        {
          id: "ch6-s060",
          pageLabel: "p.60",
          pdfPage: 60,
          src: "assets/slides_hd/ch6_p060.jpg",
          title: "顺馈补偿的闭环传递函数：为何不改变系统稳定性",
          level: "key",
          explainHtml: R`<p>对比无顺馈与有顺馈的闭环传递函数：</p>
          <ul>
            <li>无顺馈补偿时：$\Phi(s) = \dfrac{C(s)}{R(s)} = \dfrac{G_1(s)G_2(s)}{1 + G_1(s)G_2(s)}$</li>
            <li>加入顺馈补偿后（利用 $C(s) = R(s) - E(s)$，或两路前向通道并联叠加）：
              $$\Phi(s) = \frac{C(s)}{R(s)} = \frac{[G_1(s) + G_{CL}(s)]\,G_2(s)}{1 + G_1(s)G_2(s)}$$</li>
          </ul>
          <p><strong>核心结论（简答题高分点）</strong>：对比两式分母可以一目了然——<strong>顺馈补偿仅改变闭环分子（增加闭环零点），完全不改变闭环特征多项式 $1 + G_1(s)G_2(s)$</strong>，因此<strong>不影响闭环稳定性</strong>（前提是 $G_{CL}(s)$ 本身稳定）。这就从根本上解开了反馈控制中“提高精度 vs 保持稳定”的死结！</p>`,
          teacher: [
            {
              time: "第24讲 92:00–94:40",
              tag: "第 24 讲收尾停点",
              text: R`第 24 讲（2026-12-23）讲完顺馈不变性后下课；第 25 讲（12-28）02:25–07:25 复习并讲解本页，07:25–37:00 讲完 p.61–70。`
            }
          ]
        },
        {
          id: "ch6-s061",
          pageLabel: "p.61",
          pdfPage: 61,
          src: "assets/slides_hd/ch6_p061.jpg",
          title: "顺馈部分补偿（I）：等效开环型别由 I 型直接升至 III 型",
          level: "key",
          explainHtml: R`<p>全补偿要求 $G_{CL}(s) = 1/G_2(s)$，当 $G_2(s)$ 阶次高时会出现高阶纯微分（物理难实现、放大噪声）。工程中通常只取 $1/G_2(s)$ 的低阶微分项做<strong>部分补偿</strong>，即可大幅提升系统等效型别！</p>
          <p>设 $G_1(s)=K_1$，$G_2(s)=\dfrac{K_2}{s(a_n s^n + \dots + a_1 s + 1)}$（原为 <strong>I 型</strong>），取二阶微分顺馈 $G_{CL}(s) = \lambda_2 s^2 + \lambda_1 s$：</p>
          <ol>
            <li><strong>闭环传函</strong>：$\Phi_d(s) = \dfrac{K_1 K_2 + K_2(\lambda_2 s^2 + \lambda_1 s)}{s(a_n s^n + \dots + a_1 s + 1) + K_1 K_2}$；</li>
            <li><strong>反算等效单位负反馈开环传函</strong> $G_d(s) = \dfrac{\Phi_d(s)}{1 - \Phi_d(s)}$（因为单位负反馈下 $\Phi_d = \frac{G_d}{1+G_d}$）：
              $$G_d(s) = \frac{K_1 K_2 + K_2(\lambda_2 s^2 + \lambda_1 s)}{s\big(a_n s^n + \dots + a_2 s^2 + (a_1 - K_2\lambda_2)s + (1 - K_2\lambda_1)\big)}$$</li>
            <li><strong>精准消去低次项</strong>：令 <strong>$\lambda_1 = \dfrac{1}{K_2}$</strong> 且 <strong>$\lambda_2 = \dfrac{a_1}{K_2}$</strong>，括号内常数项与一次项同时归零，分母公因子可再提 $s^2$，化为：
              $$G_d(s) = \frac{a_1 s^2 + s + K_1 K_2}{s^3(a_n s^{n-2} + \dots + a_3 s + a_2)}$$
              分母出现 $s^3$——<strong>等效系统型别由 I 型一举跃升为 III 型</strong>（对阶跃、斜坡、抛物线输入稳态误差全为 0），而且<strong>闭环极点纹丝不动，完全没有牺牲稳定性</strong>！</li>
          </ol>`,
          noteHtml: R`<p><strong>【讲义细节勘误 · p.61 底部】</strong>提取公因子 $s^2$ 后，括号内首项应为 $a_n s^{n-2}$（原 PPT 漏减了指数 2，仍写作 $a_n s^n$）。老师在第 25 讲 07:25–15:05 讲了部分补偿及实际微分近似。</p>`
        },
        {
          id: "ch6-s062",
          pageLabel: "p.62",
          pdfPage: 62,
          src: "assets/slides_hd/ch6_p062.jpg",
          title: "顺馈部分补偿（II）：升至 II 型与纯微分的工程近似实现",
          level: "normal",
          explainHtml: R`<p>若只需对斜坡输入无静差（升至 II 型），只需保留一阶微分顺馈（令 $\lambda_2 = 0,\; \lambda_1 = 1/K_2$），代入上一页等效开环传函即得：</p>
          $$G_d(s) = \frac{s + K_1 K_2}{s^2(a_n s^{n-1} + \dots + a_2 s + a_1)}$$
          <p>等效系统型别由 I 型升至 II 型，同时未改变闭环特征方程、<strong>提高精度的同时未牺牲系统稳定性</strong>。</p>
          <p><strong>纯微分的物理近似实现</strong>：理想纯微分 $\tau s$ 在高频增益趋于无穷、物理不可实现，工程上在分母串联一个小时间常数惯性环节构成<strong>实际微分环节</strong>：</p>
          $$\lim_{T \to 0}\frac{\tau s}{Ts + 1} = \tau s \qquad \text{（工程实现只需满足 }\tau \gg T\text{，即惯性时间常数 }T\text{ 远小于 }\tau\text{）}$$`
        },
        {
          id: "ch6-s063",
          pageLabel: "p.63",
          pdfPage: 63,
          src: "assets/slides_hd/ch6_p063.jpg",
          title: "按扰动（前馈）补偿的复合校正：全抗扰条件推导",
          level: "key",
          explainHtml: R`<p><strong>【期末高频推导（联动第三章 3.6 与第 24 讲强调）】</strong>观察框图：扰动 $N(s)$ 经通道 $G_n(s)$ 加在 $G_2(s)$ 之后、$G_3(s)$ 之前；若扰动可测量，引出前馈支路 $G_c(s)$ 加在 $G_1(s)$ 之后、$G_2(s)$ 之前。令给定输入 $X_i(s)=0$，按线性叠加看扰动进入 $G_3(s)$ 前的两条并联路径（一条经 $G_n$，一条经 $G_c G_2$）：</p>
          $$\Phi_n(s) = \frac{X_{on}(s)}{N(s)} = \frac{[G_2(s)G_c(s) + G_n(s)]\,G_3(s)}{1 + G_1(s)G_2(s)G_3(s)H(s)}$$
          <p>当为单位负反馈（$H=1$）时，扰动引起的误差 $E_n(s) = -X_{on}(s) = -\Phi_n(s)N(s)$。令分子为零即得<strong>按扰动全补偿（完全不变性）条件</strong>：</p>
          $$G_2(s)G_c(s) + G_n(s) = 0 \implies G_c(s) = -\frac{G_n(s)}{G_2(s)} \implies E_n(s) \equiv 0$$
          <p><strong>做题诀窍（绝不死背符号与下标！）</strong>：不同题目中 $G_1, G_2, G_n$ 编号及比较点正负号都可能变，考试一律<strong>现场看扰动两条并行到达汇聚点的通道之和 $= 0$</strong>（若汇聚点标负号则直接相减 $=0$），3 秒写出 $G_c(s)$，永不出错！</p>`,
          noteHtml: R`<p><strong>细节核对：</strong>第 25 讲 18:40–18:59，老师在现场指出比较点偏差少乘一个 $H(s)$。本页 $E_n(s) = -X_{on}(s)$ 隐含按输出端定义误差（或 $H(s)=1$）；若比较点处非单位反馈，偏差为 $\varepsilon_n(s) = -H(s)X_{on}(s)$，但无论是否单位反馈，全抗扰条件均是令分子 $G_2 G_c + G_n = 0 \Rightarrow G_c = -G_n/G_2$，不受 $H(s)$ 影响。</p>`
        },
        {
          id: "ch6-s064",
          pageLabel: "p.64",
          pdfPage: 64,
          src: "assets/slides_hd/ch6_p064.jpg",
          title: "按扰动前馈补偿的三项核心工程结论",
          level: "normal",
          explainHtml: R`<p>记住关于扰动前馈补偿的三句话（简答/判断常考）：</p>
          <ol>
            <li><strong>不改变系统闭环特征方程</strong>（分母仍为 $1+G_1 G_2 G_3 H$），对系统稳定性无影响；</li>
            <li><strong>分工明确</strong>：可测的<strong>主要扰动</strong>由前馈通道做全部或部分补偿，不可测的<strong>次要扰动</strong>及对象内部参数变化由反馈闭环加以抑制；</li>
            <li><strong>全补偿难，近似补偿可行</strong>：若 $-G_n(s)/G_2(s)$ 分子阶次高于分母（含高阶纯微分），物理上难以严格实现，可用低阶近似微分或仅抵消主要低频成分完成近似补偿。</li>
          </ol>`
        },
        {
          id: "ch6-s065",
          pageLabel: "p.65",
          pdfPage: 65,
          src: "assets/slides_hd/ch6_p065.jpg",
          title: "例 6-5（复合校正综合大题 · 题面）",
          level: "key",
          explainHtml: R`<p><strong>题面（图 6-20）</strong>：单位负反馈固有系统 $G_0(s) = \dfrac{K_v}{s(T_1 s + 1)(T_2 s + 1)}$，其中 $K_v = 100\,\mathrm{s^{-1}}$、$T_1 = 0.00315\,\mathrm{s}$、$T_2 = 0.262\,\mathrm{s}$。要求设计校正装置同时满足三项指标：</p>
          <ol>
            <li>穿越频率 $\omega_c \ge 44\,\mathrm{rad/s}$；</li>
            <li>相角裕度 $\gamma > 50^\circ$；</li>
            <li>跟踪给定输入信号的稳态误差为 0（无静差跟踪，针对阶跃与斜坡/加速度等给定输入）。</li>
          </ol>
          <p><strong>解题顶层策略（典型解耦设计）</strong>：先用<strong>串联超前校正</strong>把动态指标（$\omega_c \ge 44,\ \gamma > 50^\circ$）一次搞定；再加<strong>输入顺馈校正</strong>把跟踪稳态误差清零（且不破坏刚调好的闭环动态稳定性）！</p>`
        },
        {
          id: "ch6-s066",
          pageLabel: "p.66",
          pdfPage: 66,
          src: "assets/slides_hd/ch6_p066.jpg",
          title: "例 6-5（步骤 1）：未校正系统的 Bode 分析与诊断",
          level: "normal",
          explainHtml: R`<p>先算原系统两个转折频率：$\omega_{T2} = \dfrac{1}{0.262} \approx 3.85\,\mathrm{rad/s}$（精确 $3.82$），$\omega_{T1} = \dfrac{1}{0.00315} \approx 320\,\mathrm{rad/s}$（精确 $317.5$）。</p>
          <ul>
            <li>在 $\omega < 3.85$ 段斜率 $-20\,\mathrm{dB/dec}$，在 $\omega=3.85$ 处高度为 $20\lg\!\left(\dfrac{100}{3.85}\right)$；</li>
            <li>过 $3.85$ 后斜率变为 $-40\,\mathrm{dB/dec}$ 穿过 $0\,\mathrm{dB}$ 轴：
              $$20\lg\!\left(\frac{100}{3.85}\right) = 40\lg\!\left(\frac{\omega_c}{3.85}\right) \implies \omega_c = \sqrt{100 \times 3.85} = \sqrt{385} \approx 19.62 \approx 20\,\mathrm{rad/s}$$</li>
            <li>未校正相位裕量：$\gamma = 90^\circ - \arctan(20/3.85) - \arctan(20/320) \approx 7.4^\circ$。</li>
          </ul>
          <p><strong>诊断</strong>：$\omega_c \approx 20 < 44\,\mathrm{rad/s}$（太慢）且 $\gamma \approx 7.4^\circ < 50^\circ$（太振荡），快速性与相对稳定性均严重不达标！</p>`
        },
        {
          id: "ch6-s067",
          pageLabel: "p.67",
          pdfPage: 67,
          src: "assets/slides_hd/ch6_p067.jpg",
          title: "例 6-5（步骤 2）：用期望频率特性法设计串联超前校正",
          level: "key",
          explainHtml: R`<p>在图 6-21 上直接构造期望开环特性 $20\lg G$（解决动态指标 $\omega_c \ge 44,\ \gamma > 50^\circ$）：</p>
          <ol>
            <li><strong>定中频母线</strong>：直接取目标剪切频率 $\omega_c = 44\,\mathrm{rad/s}$，过 $(\omega=44,\; 0\,\mathrm{dB})$ 画斜率为 <strong>$-20\,\mathrm{dB/dec}$</strong> 的直线；</li>
            <li><strong>求左端交点 $\omega_1$</strong>：该 $-20\,\mathrm{dB/dec}$ 直线向左上延伸，与未校正系统的 $-40\,\mathrm{dB/dec}$ 段（过 $\omega=20, 0\,\mathrm{dB}$）交于：
              $$40\lg\!\left(\frac{20}{\omega_1}\right) = 20\lg\!\left(\frac{44}{\omega_1}\right) \implies \frac{400}{\omega_1^2} = \frac{44}{\omega_1} \implies \omega_1 = \frac{400}{44} \approx \mathbf{9\,\mathrm{rad/s}}$$</li>
            <li><strong>定右端拐点 $\omega_2$</strong>：为兼顾中频宽度（保 $\gamma > 50^\circ$）与高频衰减抗噪，取 $\omega_2 = 140\,\mathrm{rad/s}$（中频宽 $140/9 \approx 15.6$ 倍频程，远超 10 倍频程，且在原高频极点 $320$ 之前）。</li>
          </ol>
          <p>两曲线相减 $L_c = L_e - L_0$，立刻读出串联超前网络零点 $\tau = 1/9 \approx 0.11\,\mathrm{s}$、极点 $T = 1/140 \approx 0.0072\,\mathrm{s}$！</p>`,
          noteHtml: R`<p><strong>【课件符号勘误 · p.67 文字】</strong>PPT 写「过 $\omega_c$ 画 <code>20dB/dec</code> 的渐近线」<strong>漏印了负号</strong>，正确斜率为 <strong>$-20\,\mathrm{dB/dec}$</strong>（图中折线画的是正确的 $-20$）。</p>`
        },
        {
          id: "ch6-s068",
          pageLabel: "p.68",
          pdfPage: 68,
          src: "assets/slides_hd/ch6_p068.jpg",
          title: "例 6-5（步骤 3）：串联超前校正结果与相角裕度校验",
          level: "normal",
          explainHtml: R`<p>得到串联超前校正装置 $G_c(s) = \dfrac{0.11s + 1}{0.0072s + 1}$（此处已含增益补偿），校正后开环传函为：</p>
          $$G(s) = \frac{100(0.11s + 1)}{s(0.262s + 1)(0.0072s + 1)(0.00315s + 1)}$$
          <p>代入 $\omega_c = 44\,\mathrm{rad/s}$ 校验相角裕度：</p>
          $$\gamma = 180^\circ - 90^\circ - \arctan\!\left(\frac{44}{3.85}\right) + \arctan\!\left(\frac{44}{9}\right) - \arctan\!\left(\frac{44}{140}\right) - \arctan\!\left(\frac{44}{320}\right)$$
          <p>按计算器精确按键为 $90^\circ - 85.00^\circ + 78.44^\circ - 17.45^\circ - 7.83^\circ = 58.16^\circ$（若直接用时间常数乘 $44$ 为 $57.81^\circ$；PPT 估算记 $56^\circ$），均显著大于 $50^\circ$，<strong>动态指标完全合格！</strong></p>`
        },
        {
          id: "ch6-s069",
          pageLabel: "p.69",
          pdfPage: 69,
          src: "assets/slides_hd/ch6_p069.jpg",
          title: "例 6-5（步骤 4）：加入输入顺馈校正 λ1s + λ2s² 实现全跟踪",
          level: "key",
          explainHtml: R`<p>现在处理第 3 项指标（跟踪给定输入稳态误差为 0），且不能破坏刚刚调好的动态性能！对照图 6-22：把顺馈支路 $G_{CL}(s) = \lambda_1 s + \lambda_2 s^2$ 接在被控对象主功率环节 $G_2(s) = \dfrac{K_v}{s(T_2 s + 1)}$ 的前端，而把前向其余部分记为 $G_1(s) = \dfrac{\tau s + 1}{(Ts+1)(T_1 s+1)}$。</p>
          <p>直接套用 p.59 的顺馈误差传递函数公式 $\Phi_{de}(s) = \dfrac{1 - G_{CL}(s)G_2(s)}{1 + G_1(s)G_2(s)}$，分子分母同乘 $s(T_1 s+1)(T_2 s+1)(Ts+1)$ 整理得：</p>
          $$\Phi_{de}(s) = \frac{(T_1 s+1)(Ts+1)\big[(T_2 - K_v \lambda_2)s^2 + (1 - K_v \lambda_1)s\big]}{s(T_1 s+1)(T_2 s+1)(Ts+1) + K_v(\tau s+1)}$$
          <p>令分子方括号恒等于 0：</p>
          $$(T_2 - K_v \lambda_2)s^2 + (1 - K_v \lambda_1)s \equiv 0 \implies \mathbf{\lambda_1 = \frac{1}{K_v} = 0.01},\qquad \mathbf{\lambda_2 = \frac{T_2}{K_v} = 0.00262}$$
          <p>此时 $\Phi_{de}(s) \equiv 0$（本质恰好满足完全不变性条件 $G_{CL}(s) = \dfrac{1}{G_2(s)} = \dfrac{s(T_2 s+1)}{K_v} = \dfrac{1}{K_v}s + \dfrac{T_2}{K_v}s^2$！），且闭环特征方程完全不变，同时实现<strong>高带宽、大裕度与零跟踪误差</strong>。</p>`,
          noteHtml: R`<p><strong>秒杀视角：</strong>本题的 $G_2(s) = \dfrac{K_v}{s(T_2 s+1)}$ 恰好是纯二阶无零点分式，直接对其取倒数 $\dfrac{1}{G_2(s)} = \dfrac{T_2}{K_v}s^2 + \dfrac{1}{K_v}s$，1 秒就能看出为什么顺馈支路恰好选 $\lambda_1 s + \lambda_2 s^2$ 以及 $\lambda_1, \lambda_2$ 的精确值！</p>`
        },
        {
          id: "ch6-s070",
          pageLabel: "p.70",
          pdfPage: 70,
          src: "assets/slides_hd/ch6_p070.jpg",
          title: "第六章结束页 · 本章复习验收清单",
          level: "brief",
          explainHtml: R`<p>老师在 12 月 28 日 32:35–33:22 点名复合校正，往年一般是最后一道大题。<a href="../%E5%9B%9E%E6%94%BE%E7%AC%94%E8%AE%B0/2026-12-28_%E7%AC%AC25%E8%AE%B2_%E5%A4%8D%E5%90%88%E6%A0%A1%E6%AD%A3%E4%B8%8E%E6%9C%9F%E6%9C%AB%E5%88%92%E9%87%8D%E7%82%B9.html">查看本讲完整划重点与时间轴</a>。下面是第六章复习清单：</p>
          <ol>
            <li><strong>概念辨析</strong>：校正两实质、纯调 $K$ 矛盾、图 6-1 四种形式工程限制、理想三频段四准则、三类校正与 PD/PI/PID 对比（含纯 I/纯 D 禁用原因、PD 高频收不住、滞后铁律 $1/\tau \ll \omega_c'$）。</li>
            <li><strong>串联网络公式与电路</strong>：超前（$0<\alpha<1$，避开 p.18 错印 <code>arcsin</code>）、滞后（$\beta>1$，避开 p.23 错印 $\beta$）、无源/有源 RC 电路复阻抗与虚短虚断推导。</li>
            <li><strong>分析法设计大题</strong>：先化尾一由稳态误差反求 $K$ $\rightarrow$ 超前六步（不达标加大 $\varepsilon$）与滞后五步（不达标减小 $\omega_2$）完整演算。</li>
            <li><strong>期望频率特性法（综合法）大题</strong>：构造中频 $-20$、低中频 $-40$ 过渡、高频借用原系统极点 $\rightarrow$ $L_c = L_e - L_0$ 求滞后-超前 $\tau_1, \tau_2, \beta$ 并校验相角裕度（别漏分子零点项！）。</li>
            <li><strong>复合控制推导大题（第 24 讲老师重点强调）</strong>：现场推导出顺馈误差传函 $\Phi_e = \frac{1-G_{CL}G_2}{1+G_1 G_2}$ 与全补偿 $G_{CL}=1/G_2$、前馈全抗扰 $G_c=-G_n/G_2$，以及不改变闭环特征方程的证明。</li>
          </ol>`
        }
      ]
    }
  );
})();
