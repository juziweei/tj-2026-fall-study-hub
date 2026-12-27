(function () {
  window.CTRL_PAGES = window.CTRL_PAGES || [];
  const HW_UNITS = [
  {
    "id": "u-class-13",
    "chapter": "class_ex",
    "isPractice": true,
    "shortTitle": "第 1–3 章课堂板书例题（8 题）",
    "title": "第 1–3 章课堂板书与补充例题精解（8 组母题）",
    "pptLabel": "覆盖第 02、03、06、08、11、12、13、14 讲全部黑板手推例题与补充作业",
    "replayLabel": "配原始黑板/投影实拍图，全题经 SymPy 符号校验",
    "slides": [
      {
        "id": "cex-01",
        "pageLabel": "例 1 · 第02讲",
        "title": "系统分类判别 4 坑题（常数偏置、自然常数 e、固定外源）",
        "level": "key",
        "levelText": "课堂板书母题",
        "images": [
          {
            "src": "../配图/第02讲_线性判据.jpg",
            "cap": "第02讲板书：线性判据"
          },
          {
            "src": "../配图/第02讲_时不变性.jpg",
            "cap": "第02讲板书：定常（时不变）判据"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>输入均为 $r(t)$、输出均为 $c(t)$，分别判断下列 4 个系统属于线性/非线性、定常/时变、动态/静态：<br/>① $c(t)=2r(t)+3$；② $\\dot c(t)+e\\cdot c(t)=4r(t)$；③ $\\dot c(t)+5c(t)=e^{-t}+r(t)$；④ $\\ddot c(t)+3t\\dot c(t)+2c(t)=r(t)$。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>① 非线性、定常、静态；② 线性、定常、动态；③ <strong>非线性、时变</strong>、动态；④ 线性、时变、动态。</div><ol>\n        <li><strong>① $c(t)=2r(t)+3$</strong>：无导数故静态；系数不含 $t$ 故定常；因含常数偏置 <code>+3</code>，令 $r\\to 2r$ 得 $4r+3\\neq 2(2r+3)$（零输入仍有非零输出），不满足齐次性，判<strong>非线性</strong>。</li>\n        <li><strong>② $\\dot c(t)+e\\cdot c(t)=4r(t)$</strong>：含一阶导数故动态；$e\\approx 2.718$ 为常数而非时间变量 $t$，故为<strong>线性、定常</strong>动态系统（第 02 讲 31:10 课堂易错点）。</li>\n        <li><strong>③ $\\dot c(t)+5c(t)=e^{-t}+r(t)$</strong>：唯一输入为 $r(t)$，外加项 $e^{-t}$ 使 $r=0$ 时仍有输出（非线性）；输入延迟为 $r(t-t_0)$ 时 $e^{-t}$ 起点不随之平移（<strong>时变</strong>）。</li>\n        <li><strong>④ $\\ddot c(t)+3t\\dot c(t)+2c(t)=r(t)$</strong>：对 $c,r$ 及其导数均为一次项（线性），但 $\\dot c$ 系数含时间 $t$（时变）。</li>\n        </ol></div></details>",
        "noteHtml": "<strong>审题硬规则：</strong>进入闭环比较点的所有信号必须同量纲（如电压对电压，角位移需先经电位器 $k_c$ 转为电压 $e_c=k_c\\theta_c$）。"
      },
      {
        "id": "cex-02",
        "pageLabel": "例 2 · 第03讲",
        "title": "电子节气门完整机电耦合建模（齿轮折算 + 反电动势 + 闭环微分方程）",
        "level": "key",
        "levelText": "戴老师点名难度底线",
        "images": [
          {
            "src": "../配图/第02章_建模_课件p4.png",
            "cap": "第03讲：两级齿轮等效惯量与阻尼折算"
          },
          {
            "src": "../配图/第02章_建模_课件p7.png",
            "cap": "第03讲：电子节气门电枢控制直流电机与闭环链路"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>给定电压 $e_r(t)$，电位器反馈 $e_c=k_c\\theta_c$，放大器 $e_a=k_1(e_r-e_c)$ 驱动直流电机（$R_a,L_a,K_T,K_e,J_m,f_m$），经两级齿轮（齿数 $Z_1/Z_2,\\; Z_3/Z_4$，三轴惯量阻尼 $J_1,f_1;\\,J_2,f_2;\\,J_3,f_3$，外负载 $T_L=0$）带动活瓣转角 $\\theta_c=\\theta_3$。求闭环传递函数与闭环微分方程。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>$$\\frac{\\Theta_c(s)}{E_r(s)} = \\frac{k_m K_T k_1}{L_a J s^3 + (L_a f + R_a J)s^2 + (R_a f + K_T K_e)s + k_m K_T k_1 k_c}$$</div><ol>\n        <li><strong>两级齿轮折算到电机轴 $\\theta_0=\\theta_1$</strong>：记一级传动比 $q=\\frac{Z_1}{Z_2}$、总传动比 $k_m=\\frac{\\theta_c}{\\theta_0}=\\frac{Z_1 Z_3}{Z_2 Z_4}$。惯量与阻尼按传动比<strong>平方</strong>折算（外负载转矩按一次比折算），切忌漏加电机转子自身 $J_m,f_m$：\n        $$J = J_m + J_1 + q^2 J_2 + k_m^2 J_3,\\qquad f = f_m + f_1 + q^2 f_2 + k_m^2 f_3$$</li>\n        <li><strong>先转 $s$ 域再消元（零初始条件）</strong>：\n        $$\\begin{cases} E_a(s) = (R_a + L_a s)I_a(s) + K_e s\\Theta_0(s) \\\\ K_T I_a(s) = (J s^2 + f s)\\Theta_0(s) \\end{cases}$$</li>\n        <li><strong>代数消去 $I_a(s)$ 与 $\\Theta_0(s)=\\Theta_c(s)/k_m$</strong>：\n        $$k_m K_T E_a(s) = \\big[L_a J s^3 + (L_a f + R_a J)s^2 + (R_a f + K_T K_e)s\\big]\\Theta_c(s)$$</li>\n        <li><strong>接入闭环 $E_a(s)=k_1[E_r(s)-k_c\\Theta_c(s)]$ 并回译微分方程</strong>：整理得闭环传递函数，将 $s^k \\to \\frac{d^k}{dt^k}$ 即得三阶闭环微分方程：\n        $$L_a J\\theta_c^{(3)} + (L_a f + R_a J)\\ddot\\theta_c + (R_a f + K_T K_e)\\dot\\theta_c + k_m K_T k_1 k_c\\theta_c = k_m K_T k_1 e_r(t)$$</li>\n        </ol></div></details>",
        "noteHtml": "<strong>扣分红线（第 03/08 讲）：</strong>① 绝不可漏写运动反电动势 $e_m=K_e\\dot\\theta_0$；② 切忌在时域硬求导消中间变量，务必先零初值拉氏变换成代数式再消元。"
      },
      {
        "id": "cex-03",
        "pageLabel": "例 3 · 第06讲",
        "title": "含输入导数与非零初值的拉氏变换解微分方程（0+ 约定校验）",
        "level": "key",
        "levelText": "课堂板书母题",
        "images": [],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>已知微分方程 $\\ddot y(t)+5\\dot y(t)+6y(t)=\\dot x(t)+x(t)$，输入 $x(t)=e^{-4t}u(t)$，按 $0^+$ 初始约定给定 $y(0^+)=2,\\; \\dot y(0^+)=1,\\; x(0^+)=1$。用拉氏变换求 $y(t)\\ (t \\gt 0)$ 并验算初值。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>$$y(t) = \\frac{11}{2}e^{-2t} - 2e^{-3t} - \\frac{3}{2}e^{-4t}\\qquad (t \\gt 0)$$</div><ol>\n        <li><strong>两边取单边拉氏变换（勿漏右端输入导数的初值项 $-x(0^+)$）</strong>：\n        $$(s^2 Y - 2s - 1) + 5(sY - 2) + 6Y = \\big[sX(s) - x(0^+)\\big] + X(s),\\qquad X(s)=\\frac{1}{s+4},\\; x(0^+)=1$$</li>\n        <li><strong>整理合并</strong>：\n        $$(s^2+5s+6)Y(s) = 2s + 10 + \\frac{s+1}{s+4} = \\frac{2s^2+19s+41}{s+4} \\implies Y(s)=\\frac{2s^2+19s+41}{(s+2)(s+3)(s+4)}$$</li>\n        <li><strong>手盖留数法部分分式展开</strong>：\n        $$K_1=\\left.\\frac{2s^2+19s+41}{(s+3)(s+4)}\\right|_{s=-2}=\\frac{11}{2},\\quad K_2=\\left.\\frac{2s^2+19s+41}{(s+2)(s+4)}\\right|_{s=-3}=-2,\\quad K_3=\\left.\\frac{2s^2+19s+41}{(s+2)(s+3)}\\right|_{s=-4}=-\\frac{3}{2}$$</li>\n        <li><strong>10 秒初值自检</strong>：$y(0^+)=\\frac{11}{2}-2-\\frac{3}{2}=2$，$\\dot y(0^+)=-11+6+6=1$，与题设严格吻合。</li>\n        </ol></div></details>",
        "noteHtml": "<strong>板书差异说明：</strong>若按 $0^-$ 约定（计入 $x(t)$ 在 $t=0$ 处跳变产生的冲激 $\\delta(t)$），$\\dot y$ 在 $0^-$ 到 $0^+$ 会跳变 $+1$（$\\dot y(0^+)=2$），对应系数为 $\\frac{13}{2}, -3, -\\frac{3}{2}$。解题时必须明确标注采用 $0^+$ 还是 $0^-$ 约定。"
      },
      {
        "id": "cex-04",
        "pageLabel": "例 4 · 第08讲",
        "title": "复杂建模三连板书：无质量连接点机械 + 整段分压电路 + 含反电动势机电耦合",
        "level": "key",
        "levelText": "第08讲现场手推",
        "images": [
          {
            "src": "../配图/回放_1951794_00-12-00.jpg",
            "cap": "第08讲 12:00 板书：含无质量连接点的三阶机械系统"
          },
          {
            "src": "../配图/回放_1951794_00-18-00.jpg",
            "cap": "第08讲 18:00 板书：并联 RC 串联分压电路"
          },
          {
            "src": "../配图/回放_1951794_00-30-30.jpg",
            "cap": "第08讲 30:30 板书：含运动反电动势的机电耦合系统"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>写出第 08 讲黑板三道建模例题的传递函数：<br/>（1）质量 $m$ 受外力 $F_i$（位移 $x_1$），经弹簧 $k_2$ 接无质量连接点（输出位移 $x_o$），该点经 $k_1\\parallel f$ 接地，求 $X_o/F_i$；<br/>（2）输入 $u_i$ 经 $(R_1\\parallel C_1)$ 到输出节点 $u_o$，输出节点经 $(R_2\\text{ 串 }C_2)$ 接地，求 $U_o/U_i$；<br/>（3）机电耦合：输入电压 $e$ 经 $R_1$ 到电容 $C$ 节点（电压 $u_c$），线圈 $L$（电流 $i_2$）驱动质量—弹簧—阻尼 $(m,f,k_s)$，电磁力 $F=K_f i_2$、反电动势 $e_b=K_b\\dot x$，求 $X/E$。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>（1）$\\dfrac{k_2}{mfs^3+m(k_1+k_2)s^2+k_2 fs+k_1 k_2}$；（2）$\\dfrac{(1+sR_1C_1)(1+sR_2C_2)}{(1+sR_1C_1)(1+sR_2C_2)+sR_1C_2}$；（3）$\\dfrac{K_f}{(R_1CLs^2+Ls+R_1)(ms^2+fs+k_s)+K_f K_b s(1+R_1Cs)}$。</div><ol>\n        <li><strong>无质量连接点机械（三阶）</strong>：隔离 $m$ 得 $F_i=ms^2 X_1+F$；弹簧 $F=k_2(X_1-X_o)$；无质量点受力平衡 $F=(k_1+fs)X_o$。代入 $X_1=X_o+\\frac{k_1+fs}{k_2}X_o$ 整理即得。<em>静力验算</em>：$s=0\\Rightarrow X_o/F_i=1/k_1$，正确。</li>\n        <li><strong>复阻抗分压电路</strong>：$Z_a=\\frac{R_1}{1+sR_1C_1}$，$Z_b=R_2+\\frac{1}{sC_2}=\\frac{1+sR_2C_2}{sC_2}$，分压 $\\frac{U_o}{U_i}=\\frac{Z_b}{Z_a+Z_b}$ 通分即得。<em>极限验算</em>：$s=0$（电容断路）与 $s\\to\\infty$（电容短路）比值均为 $1$，正确。</li>\n        <li><strong>机电耦合（含反电动势）</strong>：令 $D_m(s)=ms^2+fs+k_s$，由机械式 $I_2=\\frac{D_m}{K_f}X$；由电感回路 $U_c=LsI_2+K_b sX$；由输入节点 KCL $E=(1+R_1Cs)U_c+R_1I_2$，三式联立直接消去 $U_c, I_2$。</li>\n        </ol></div></details>",
        "noteHtml": "<strong>戴老师 23:10 原话：</strong>机电耦合题体现期末建模难度上限；写完传函后务必代 $s=0$（静力/直流）做 5 秒量纲与极限验算。"
      },
      {
        "id": "cex-05",
        "pageLabel": "例 5 · 第08讲补充",
        "title": "右侧黑板补充作业：两级 RC 梯形电路与双质量阻尼机械系统（框图 + 传函）",
        "level": "key",
        "levelText": "课堂黑板补充题",
        "images": [
          {
            "src": "../配图/回放_1951794_01-25-50.jpg",
            "cap": "第08讲 85:50 右侧黑板补充作业原图"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>针对第 08 讲右侧黑板布置的两道补充题，写出各环节方程、函数框图连接关系并求传递函数：<br/>（1）两级无源 RC 电路：$u_i\\xrightarrow{R_1} u_1$（节点 $u_1$ 接对地 $C_1$）$\\xrightarrow{R_2} u_o$（节点 $u_o$ 接对地 $C_2$），求 $U_o(s)/U_i(s)$；<br/>（2）两质量机械系统：输入力 $f_i(t)$ 作用于上方质量块 $m_1$（位移 $x_1$），$m_1$ 与 $m_2$ 间并联弹簧 $k_1$ 和阻尼器 $f$，$m_2$ 经弹簧 $k_2$ 接地，取 $m_2$ 位移 $x_o(t)$ 为输出，求 $X_o(s)/F_i(s)$。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>（1）$\\dfrac{U_o(s)}{U_i(s)} = \\dfrac{1}{R_1 C_1 R_2 C_2 s^2 + (R_1 C_1 + R_2 C_2 + R_1 C_2)s + 1}$；<br/>（2）$\\dfrac{X_o(s)}{F_i(s)} = \\dfrac{fs+k_1}{m_1 m_2 s^4 + (m_1+m_2)fs^3 + [m_1(k_1+k_2)+m_2 k_1]s^2 + k_2 f s + k_1 k_2}$。</div><ol>\n        <li><strong>两级 RC 电路（负载效应经典题）</strong>：\n        写节点电流：$I_2=C_2 s U_o$，$U_1 = U_o + R_2 I_2 = (1+R_2 C_2 s)U_o$；$I_1 = C_1 s U_1 + I_2$，$U_i = U_1 + R_1 I_1 = (1+R_1 C_1 s)U_1 + R_1 C_2 s U_o$。代入 $U_1$ 得：\n        $$\\frac{U_o(s)}{U_i(s)} = \\frac{1}{R_1 C_1 R_2 C_2 s^2 + (R_1 C_1 + R_2 C_2 + \\mathbf{R_1 C_2})s + 1}$$\n        注意多出的交叉项 $R_1 C_2 s$ 即第二级对第一级的<strong>负载效应</strong>，不可把两段 $\\frac{1}{R_1C_1s+1}$ 与 $\\frac{1}{R_2C_2s+1}$ 直接相乘。</li>\n        <li><strong>双质量块机械系统（四阶）</strong>：\n        隔离 $m_1$：$(m_1 s^2 + fs + k_1)X_1 - (fs + k_1)X_o = F_i$；<br/>\n        隔离 $m_2$：$(fs + k_1)(X_1 - X_o) - k_2 X_o = m_2 s^2 X_o \\implies X_1 = \\dfrac{m_2 s^2 + fs + k_1 + k_2}{fs + k_1}X_o$。<br/>\n        将 $X_1$ 回代第一式整理，分母消去 $(fs+k_1)^2$ 即得四阶传函。<em>静力验算</em>：$s=0\\Rightarrow X_o/F_i = \\frac{k_1}{k_1 k_2} = \\frac{1}{k_2}$（静力全由底部弹簧 $k_2$ 承受），完全正确。</li>\n        </ol></div></details>",
        "noteHtml": "<strong>画框图要点：</strong>由下往上把力/电流作为中间信号，形成「$m_1 \\to X_1 \\to (fs+k_1) \\to m_2 \\to X_o$」前向通道与 $X_o$ 反馈回 $X_1$ 比较点的内环反馈，再用梅森外的逐步移点/化简法即可得到同一结果。"
      },
      {
        "id": "cex-06",
        "pageLabel": "例 6 · 第11–12讲",
        "title": "时域三大母题：二阶极点反求 + 主导极点尾一降阶 + 四/五阶劳斯全零行",
        "level": "key",
        "levelText": "第三章计算母题",
        "images": [
          {
            "src": "../配图/第03章_课件p42.png",
            "cap": "第11讲 p.42：三阶系统主导极点降阶保静态增益"
          },
          {
            "src": "../配图/第03章_课件p65.png",
            "cap": "第12讲 p.65：五阶劳斯表全零行与辅助多项式"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>（1）单位负反馈 $G(s)=\\frac{K}{s(Ts+1)}$，测得阶跃超调量 $\\sigma\\%=20\\%$、峰值时间 $t_p=1\\,\\mathrm{s}$，求 $K,T$；<br/>（2）三阶闭环 $\\Phi(s)=\\frac{5}{(s+5)(s^2+s+1)}$，写二阶近似传函并求 $\\sigma\\%, t_s(5\\%)$；<br/>（3）四阶 $s^4+3s^3+3s^2+2s+K=0$ 求稳定 $K$ 范围与临界振荡频率；五阶 $s^5+2s^4+24s^3+48s^2-25s-50=0$ 判左右虚轴根分布。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>（1）$K\\approx 3.88,\\; T\\approx 0.311$；（2）$\\Phi_{\\text{approx}}=\\dfrac{1}{s^2+s+1}$，$\\sigma\\%\\approx 16.3\\%,\\; t_s(5\\%)\\approx 6\\,\\mathrm{s}$；（3）$0\\lt K\\lt\\dfrac{14}{9}$（开区间），$\\omega=\\sqrt{\\dfrac{2}{3}}$；五阶右 1、虚轴 2（$\\pm j5$）、左 2。</div><ol>\n        <li><strong>二阶参数快捷反求（免开根号）</strong>：$\\Phi(s)=\\frac{K/T}{s^2+\\frac{1}{T}s+\\frac{K}{T}}$，对比 $s^2+2\\alpha s+(\\alpha^2+\\omega_d^2)$。由 $t_p=\\frac{\\pi}{\\omega_d}=1\\Rightarrow \\omega_d=\\pi\\approx 3.1416$；由 $e^{-\\alpha t_p}=0.2\\Rightarrow \\alpha=\\ln 5\\approx 1.6094$。故 $T=\\frac{1}{2\\alpha}\\approx 0.311$，$K=T(\\alpha^2+\\omega_d^2)\\approx 3.88$。</li>\n        <li><strong>主导极点尾一化降阶</strong>：极点 $-5$ 与 $-0.5\\pm j\\frac{\\sqrt3}{2}$ 实部比 $10\\ge 5$ 且无近邻零点，必须先提 $5$ 化尾一：\n        $$\\Phi(s)=\\frac{5}{5(1+0.2s)(s^2+s+1)}\\approx\\frac{1}{s^2+s+1}$$\n        核对降阶前后直流增益 $\\Phi(0)=1$ 严格不变；读出 $\\omega_n=1,\\zeta=0.5\\Rightarrow \\sigma\\%=16.3\\%, t_s(5\\%)=3/0.5=6\\,\\mathrm{s}$。</li>\n        <li><strong>劳斯判据与辅助方程</strong>：\n        <ul>\n          <li>四阶首列 $[1,\\; 3,\\; \\frac{7}{3},\\; 2-\\frac{9}{7}K,\\; K]$ 全正 $\\Rightarrow 0\\lt K\\lt \\frac{14}{9}$；临界 $K=\\frac{14}{9}$ 时由 $s^2$ 行 $\\frac{7}{3}s^2+\\frac{14}{9}=0\\Rightarrow \\omega=\\sqrt{2/3}\\,\\mathrm{rad/s}$。</li>\n          <li>五阶 $s^3$ 行全零，取 $s^4$ 行 $A(s)=2s^4+48s^2-50=2(s^2+25)(s^2-1)=0$ 得 4 个对称根 $\\pm j5,\\;\\pm 1$；用 $A'(s)=8s^3+96s$ 填 $s^3$ 行续表，首列 $[1,2,8,24,112.7,-50]$ 变号 1 次 $\\Rightarrow$ 右半平面 1 根、虚轴 2 根、左半平面 2 根。</li>\n        </ul></li>\n        </ol></div></details>",
        "noteHtml": "<strong>硬性口径：</strong>经典控制中临界稳定（虚轴根）一律判不稳定，$K$ 范围不带等号；降阶时直接划掉 $(s+5)$ 会使终值错 5 倍。"
      },
      {
        "id": "cex-07",
        "pageLabel": "例 7 · 第13讲",
        "title": "板书两题：斜坡+负阶跃混合误差 & 内外反馈双路扰动完全抵消",
        "level": "key",
        "levelText": "第13讲实际板书",
        "images": [
          {
            "src": "../配图/回放_1951797_板书14-05.png",
            "cap": "第13讲 14:05 板书：斜坡给定与负阶跃扰动同时作用"
          },
          {
            "src": "../配图/回放_1951797_板书23-05.png",
            "cap": "第13讲 23:05 板书：内外双反馈 + 双路扰动完全抵消"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>（1）单位负反馈中 $G_1=\\frac{0.5}{0.25s+1}$、$G_2=\\frac{2}{s(s+1)}$，扰动 $F(s)$ 以<strong>负号</strong>进入 $G_1, G_2$ 之间。输入 $r(t)=t$、扰动 $f(t)=-1(t)$，求总稳态误差 $e_{ss}$；<br/>（2）外环单位负反馈，内环 $H$ 从 $G_2$ 输出端引出回到 $G_1$ 前；同一扰动 $N$ 一路经 $G_3$ 正号加在 $G_2$ 前，另一路在输出端以负号相减。求 $C/R$、$C/N$ 及使 $E_N(s)\\equiv 0$ 的 $G_3$。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>（1）$e_{ssR}=+1,\\; e_{ssF}=-2 \\implies e_{ss}=\\mathbf{-1}$；（2）$\\dfrac{C}{R}=\\dfrac{G_1G_2}{1+G_1G_2(1+H)}$，$\\dfrac{C}{N}=\\dfrac{G_2G_3-1-G_1G_2H}{1+G_1G_2(1+H)}$，全抵消条件 $G_3=\\mathbf{\\dfrac{1}{G_2}+G_1 H}$。</div><ol>\n        <li><strong>板书题一（双重负号极易错）</strong>：\n        由 $C=G_2(G_1 E - F)$ 与 $E=R-C$ 得 $E(s)=\\dfrac{R(s)+G_2(s)F(s)}{1+G_1(s)G_2(s)}$。<br/>\n        先判稳：闭环分母 $(0.25s+1)s(s+1)+1=0.25s^3+1.25s^2+s+1=0$，系数全正且 $1.25\\times 1\\gt 0.25\\times 1$，闭环稳定。<br/>\n        由终值定理分别算两路：$K_v=\\lim_{s\\to 0}s G_1 G_2 = 0.5\\times 2 = 1 \\Rightarrow e_{ssR}=1/K_v = +1$；<br/>\n        $F(s)=-1/s$，故 $e_{ssF}=\\lim_{s\\to 0} s\\cdot\\dfrac{G_2(-1/s)}{1+G_1G_2} = -\\dfrac{1}{G_1(0)} = -\\dfrac{1}{0.5} = -2$。<br/>\n        叠加得总稳态误差 $e_{ss}=1+(-2)=\\mathbf{-1}$。</li>\n        <li><strong>板书题二（节点方程 3 行直出）</strong>：\n        设 $G_2$ 输出为 $X$，则 $C = X - N$，$X = G_2\\big[G_1(R - C - HX) + G_3 N\\big]$。<br/>\n        把 $X = C + N$ 代入整理，记 $D = 1 + G_1 G_2(1+H)$：\n        $$D\\cdot C = G_1 G_2 R + (G_2 G_3 - 1 - G_1 G_2 H)N$$\n        令 $C/N$ 分子 $G_2 G_3 - 1 - G_1 G_2 H = 0 \\implies G_3 = \\dfrac{1}{G_2} + G_1 H$。</li>\n        </ol></div></details>",
        "noteHtml": "<strong>常见失分点：</strong>第（1）题中扰动输入 $f(t)=-1(t)$ 自带负号、比较点又取负号，写成 $E=(R+G_2F)/(1+G_1G_2)$ 后切勿漏掉 $F(s)=-1/s$ 的负号。"
      },
      {
        "id": "cex-08",
        "pageLabel": "例 8 · 第14讲",
        "title": "板书三题：扰动前馈抵消 + 混合输入删 PI 零点失稳陷阱 + 抗扰二阶综合设计",
        "level": "key",
        "levelText": "第14讲压轴板书",
        "images": [
          {
            "src": "../配图/回放_1951798_板书13-50.png",
            "cap": "第14讲 13:50 板书：扰动前馈补偿 Gc = 1/G1"
          },
          {
            "src": "../配图/回放_1951798_板书22-50.png",
            "cap": "第14讲 22:50 板书：混合给定 4+6t+3t² 与两套系统对比"
          },
          {
            "src": "../配图/回放_1951798_板书41-50.png",
            "cap": "第14讲 41:50 板书：抗扰前馈 + 超调 25% 与 tp=2s 综合设计"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>（1）单位负反馈中扰动 $N$ 正号加在 $G_1,G_2$ 之间，同时测得 $N$ 经 $G_c$ 以负号加在 $G_1$ 之前，求全抗扰条件；<br/>（2）$L_1=\\frac{10}{s(s+4)}$、$L_2=\\frac{10(s+1)}{s^2(s+4)}$，输入 $r(t)=4+6t+3t^2$，求两系统 $e_{ss}$；若删去 $L_2$ 分子的 $(s+1)$ 变为 $L_3=\\frac{10}{s^2(s+4)}$，$e_{ss}$ 还是原值吗？<br/>（3）同课后题 6-12（图见板书 41:50）：$G_1=K_1,\\; G_2=1/s^2,\\; G_f=K_f s$，求前馈 $G_N$ 及满足 $\\sigma\\%=25\\%,\\; t_p=2\\,\\mathrm{s}$ 的 $K_1, K_f$。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>（1）$G_c=\\dfrac{1}{G_1}$；（2）$e_{ss1}=\\infty,\\; e_{ss2}=\\mathbf{2.4}$；删零点后 $L_3$ 闭环<strong>失稳</strong>，稳态误差不存在；（3）$G_N=-s^2,\\; K_1\\approx 2.948,\\; K_f\\approx 0.470$。</div><ol>\n        <li><strong>扰动前馈（板书 13:50）</strong>：令 $R=0$，$C=G_2[G_1(-C-G_c N)+N]\\implies \\dfrac{C}{N}=\\dfrac{G_2(1-G_1 G_c)}{1+G_1 G_2}$，令分子为 0 得 $G_c = \\dfrac{1}{G_1}$。</li>\n        <li><strong>混合输入与失稳陷阱（板书 22:50）</strong>：\n        <ul>\n          <li>先判稳：$D_1=s^2+4s+10=0$ 稳；$D_2=s^3+4s^2+10s+10=0$（$4\\times 10\\gt 1\\times 10$）稳。</li>\n          <li>拆输入：$r(t)=4\\cdot 1 + 6\\cdot t + \\mathbf{6}\\cdot(\\frac{1}{2}t^2)$（切勿把 $3t^2$ 系数当成 3）。</li>\n          <li>$L_1$ 为 I 型，$K_a=0\\Rightarrow e_{ss1}=\\infty$；$L_2$ 为 II 型，$K_a=\\frac{10}{4}=2.5\\Rightarrow e_{ss2}=\\frac{6}{2.5}=2.4$。</li>\n          <li>删去 $(s+1)$ 后特征方程为 $s^3+4s^2+0\\cdot s+10=0$，缺一次项必不稳定（劳斯首列 $[1,4,-2.5,10]$ 含 2 个右半平面根），此时套用 $K_a$ 得 2.4 直接零分。</li>\n        </ul></li>\n        <li><strong>抗扰 + 二阶指标（板书 41:50）</strong>：\n        扰动通道 $1+G_N G_2=0\\Rightarrow G_N=-1/G_2=-s^2$；闭环 $\\Phi(s)=\\frac{K_1}{s^2+K_1K_f s+K_1}$。由 $\\omega_d=\\frac{\\pi}{2}\\approx 1.5708$、$\\alpha=\\frac{-\\ln 0.25}{2}=\\ln 2\\approx 0.6931$ 得 $K_1=\\alpha^2+\\omega_d^2\\approx 2.948$、$K_f=\\frac{2\\alpha}{K_1}\\approx 0.470$。</li>\n        </ol></div></details>",
        "noteHtml": "<strong>核心规律：</strong>加积分提高型别时必须附带零点（PI）并用劳斯表重验稳定；前馈/顺馈不改闭环特征方程，不影响闭环稳定性。"
      }
    ]
  },
  {
    "id": "u-class-56",
    "chapter": "class_ex",
    "isPractice": true,
    "shortTitle": "第 5–6 章课堂板书例题（7 题）",
    "title": "第 5–6 章课堂板书与补充例题精解（7 组母题）",
    "pptLabel": "覆盖第 15、17、18、19、20、23、24 讲全部高频板书题与讲义外补充例 6-2",
    "replayLabel": "配原始板书/投影实拍图，含全部课件勘误修正",
    "slides": [
      {
        "id": "cex-09",
        "pageLabel": "例 9 · 第15讲",
        "title": "正弦稳态 + Nyquist 起止角/实轴交点 + II 型看图反判 T1 与 T2",
        "level": "key",
        "levelText": "戴老师点名必考",
        "images": [
          {
            "src": "../配图/第五章_p07.png",
            "cap": "第15讲 p.7：正弦稳态响应例题"
          },
          {
            "src": "../配图/回放_1951786_板书80-00.jpg",
            "cap": "第15讲板书：Nyquist 起止角与零极点矢量相角分析"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>（1）稳定系统 $G(s)=\\frac{7}{3s+2}$，输入 $r(t)=\\frac{1}{7}\\sin(\\frac{2}{3}t+45^\\circ)$，求稳态输出 $c_{ss}(t)$；<br/>（2）开环 $L(s)=\\frac{10}{s(1+0.5s)(1+0.2s)}$，求正频 Nyquist 曲线起止角、渐近实部与负实轴交点坐标；<br/>（3）II 型系统 $L(s)=\\frac{K(1+T_1 s)}{s^2(1+T_2 s)}\\ (K,T_1,T_2 \\gt 0)$，若正频 Nyquist 曲线全程在<strong>负实轴下方（第三象限）</strong>趋向原点，反判 $T_1$ 与 $T_2$ 大小并判闭环稳定性。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>（1）$c_{ss}(t)=\\dfrac{\\sqrt{2}}{4}\\sin\\!\\left(\\dfrac{2}{3}t\\right)$；（2）起点 $-90^\\circ$、渐近实部 $-7$、终点 $-270^\\circ$，负实轴交点 $\\omega_g=\\sqrt{10}$、坐标 $\\left(-\\dfrac{10}{7},\\; j0\\right)$；（3）$T_1\\gt T_2$，补顺时针 $180^\\circ$ 大圆弧后不包围 $(-1,j0)$，闭环稳定。</div><ol>\n        <li><strong>正弦稳态（严禁终值定理）</strong>：极点 $s=-2/3\\lt 0$ 稳定，代 $s=j\\frac{2}{3}$ 得 $G(j\\frac{2}{3})=\\frac{7}{2+j2}$，模 $\\frac{7}{2\\sqrt{2}}$、相角 $-45^\\circ$，故 $c_{ss}(t)=\\frac{1}{7}\\cdot\\frac{7}{2\\sqrt{2}}\\sin(\\frac{2}{3}t+45^\\circ-45^\\circ)=\\frac{\\sqrt2}{4}\\sin(\\frac{2}{3}t)$。</li>\n        <li><strong>Nyquist 关键特征值</strong>：I 型（$\\nu=1, n=3, m=0$），起点角 $-90^\\circ$，实部极限 $U(0^+)=-K(T_1+T_2)=-10(0.5+0.2)=-7$，终点切入角 $-90^\\circ(3-0)=-270^\\circ$。令分母 $D(j\\omega)=-0.7\\omega^2+j\\omega(1-0.1\\omega^2)$ 虚部为 0 得 $\\omega_g=\\sqrt{10}$，交点 $\\frac{10}{-0.7\\times 10}=-\\frac{10}{7}$。</li>\n        <li><strong>第 15 讲 89:48 点名反判题</strong>：$\\varphi(\\omega)=-180^\\circ+\\arctan(T_1\\omega)-\\arctan(T_2\\omega)$。曲线位于负实轴下方（第三象限）即 $\\varphi(\\omega)\\gt -180^\\circ \\iff \\arctan(T_1\\omega)\\gt\\arctan(T_2\\omega) \\iff \\mathbf{T_1\\gt T_2}$；若在负实轴上方（第二象限）则 $T_1\\lt T_2$ 且闭环失稳。</li>\n        </ol></div></details>",
        "noteHtml": "<strong>卷面给分项：</strong>手绘 Nyquist 必须标明：① 起点角与渐近线、② 终点切入角、③ 增频箭头、④ 与实轴交点坐标、⑤ 含积分判稳时卷面内顺时针无穷远大圆弧。"
      },
      {
        "id": "cex-10",
        "pageLabel": "例 10 · 第17讲",
        "title": "开环 Bode 图正向作图（合成法）与实验曲线系统辨识（含纯延迟）",
        "level": "key",
        "levelText": "第五章核心大题",
        "images": [
          {
            "src": "../配图/第17讲_合成Bode图.jpg",
            "cap": "第17讲 p.33–34：开环 Bode 折线合成例题"
          },
          {
            "src": "../配图/第17讲_系统辨识.jpg",
            "cap": "第17讲 p.38–39：实验 Bode 曲线四步系统辨识"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>（1）画 $G(s)=\\frac{24(0.25s+0.5)}{(5s+2)(0.05s+2)}$ 的对数幅频渐近线并求各拐点高度与相频式；<br/>（2）实测 Bode 幅频折线低频 $-20\\,\\mathrm{dB/dec}$ 延长线交 $0\\,\\mathrm{dB}$ 于 $\\omega=10$，在 $\\omega=1,2,8\\,\\mathrm{rad/s}$ 依次折为 $-40,-20,-60\\,\\mathrm{dB/dec}$ 且 $\\omega=8$ 处有谐振峰（讲义取 $2\\zeta\\approx 1$）；实测相频在 $\\omega=10$ 处比最小相位理论角多滞后 $115^\\circ$ 且随 $\\omega$ 线性增大。辨识 $G(s)$。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>（1）尾一型 $G(s)=3\\dfrac{1+0.5s}{(1+2.5s)(1+0.025s)}$，拐点 $0.4, 2, 40\\,\\mathrm{rad/s}$，平台高度 $9.54\\to -4.44\\,\\mathrm{dB}$；<br/>（2）$G(s)=\\dfrac{10(1+0.5s)e^{-0.2s}}{s(1+s)\\big(1+\\frac{s}{8}+\\frac{s^2}{64}\\big)}$。</div><ol>\n        <li><strong>正向作图 3 步</strong>：先化尾一提 $0.5/(2\\times 2)$ 得 $K=3$（$20\\lg 3\\approx 9.54\\,\\mathrm{dB}$），拐点排队 $0.4$（极点，$-20$）、$2$（零点，$+20$）、$40$（极点，$-20$）。从 $0.4$ 到 $2$ 跨度 5 倍、斜率 $-20$，高度降 $20\\lg 5\\approx 13.98\\,\\mathrm{dB}$，故 $[2,40]$ 水平平台为 $9.54-13.98=-4.44\\,\\mathrm{dB}$。</li>\n        <li><strong>实验辨识 4 步给分法（第 17 讲 86:51）</strong>：\n        <ul>\n          <li><strong>定结构式</strong>：初斜 $-20\\Rightarrow 1/s$；拐点 1 降 20（极点）、2 升 20（零点）、8 骤降 40 有峰（二阶振荡）。</li>\n          <li><strong>定 $K$ 与时间常数</strong>：I 型首段延长线交 $0\\,\\mathrm{dB}$ 于 $10\\Rightarrow K=10$；$T_1=1,\\;\\tau=0.5,\\;\\omega_n=8$；由 $\\omega_r\\approx 6$ 得 $\\zeta=\\sqrt{[1-(6/8)^2]/2}\\approx 0.468$（讲义近似 $2\\zeta\\approx 1$）。</li>\n          <li><strong>相频校验纯延迟（必换弧度）</strong>：$\\tau_d = \\dfrac{115^\\circ\\times\\pi/180^\\circ}{10} \\approx \\mathbf{0.20\\,\\mathrm{s}}$。</li>\n        </ul></li>\n        </ol></div></details>",
        "noteHtml": "<strong>辨识避坑：</strong>忘化尾一会直接错 $K$；算纯延迟 $\\tau_d = |\\Delta\\varphi|/\\omega$ 漏把角度换算成弧度会错 $57.3$ 倍。"
      },
      {
        "id": "cex-11",
        "pageLabel": "例 11 · 第18讲",
        "title": "Nyquist 教材四图穿越计数 + 非最小相位辅助线与开环不稳定反例",
        "level": "key",
        "levelText": "第18讲实际板书",
        "images": [
          {
            "src": "../配图/第18讲_教材四图板书.png",
            "cap": "第18讲板书：教材四图正频半图穿越计数 Z = P - 2N+"
          },
          {
            "src": "../配图/第18讲_非最小相位辅助线板书.png",
            "cap": "第18讲板书：含原点极点与右半平面极点的辅助线补弧判稳"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>（1）用 Nyquist 判据求三惯性系统 $L(s)=\\frac{K}{(1+0.1s)(1+0.05s)(1+0.01s)}\\ (K \\gt 0)$ 的闭环稳定 $K$ 范围；<br/>（2）讨论开环不稳定系统 $L(s)=\\frac{K}{Ts-1}\\ (K \\gt 0,T \\gt 0)$ 的闭环稳定性；<br/>（3）板书右图 $L(s)=\\frac{K(s+3)}{s(s-1)}\\ (K \\gt 1)$（$P=1$）：写出补弧方向、穿越次数 $N_+$ 与闭环稳定性。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>（1）$0\\lt K\\lt 19.8$（$\\omega_g=\\sqrt{3200}\\approx 56.57$）；（2）$K\\gt 1$ 闭环稳定（$N_+=+\\frac{1}{2}, Z=1-1=0$）；（3）$K\\gt 1$ 时由 $s=0^+$ 顺时针转 $90^\\circ$ 大圆弧无额外负实轴穿越，且正频段自上而下穿 $(-\\infty,-1)$ 形成 $N_+=+\\frac{1}{2}$（需核对起点在 $+j\\infty$），总计 $Z=P-2N_+=0$，闭环稳定。</div><ol>\n        <li><strong>三惯性系统（$P=0$）</strong>：$D(j\\omega)=(1-0.0065\\omega^2)+j(0.16\\omega-0.00005\\omega^3)$。令虚部为 0 得 $\\omega_g^2=3200$，代回实部得 $-19.8$，交点 $-\\frac{K}{19.8}\\gt -1 \\implies \\mathbf{0\\lt K\\lt 19.8}$。</li>\n        <li><strong>开环不稳定 $L(s)=\\frac{K}{Ts-1}$（$P=1$）</strong>：$L(j\\omega)=\\frac{-K-jKT\\omega}{1+T^2\\omega^2}$，正频轨迹从 $(-K,0)$ 向第三象限出发回原点。当 $K\\gt 1$ 时，起点落在 $(-\\infty,-1)$ 上且向下离开，记正半次穿越 $N_+=+\\frac{1}{2} \\implies Z=1-2(\\frac{1}{2})=0$ 稳定；$0\\lt K\\lt 1$ 时 $N_+=0 \\implies Z=1$ 不稳定。</li>\n        <li><strong>板书右图 $L(s)=\\frac{K(s+3)}{s(s-1)}$（$P=1$）</strong>：闭环特征多项式 $s^2+(K-1)s+3K=0$，系数全正即稳定 $\\iff K\\gt 1$。Nyquist 面上：$\\omega=0^+$ 时 $L(j0^+)\\approx \\frac{3K}{-j0^+}=+j\\infty$，从正虚轴顺时针补 $90^\\circ$ 大圆弧到正实轴不穿 $(-\\infty,-1)$；正频轨线实部 $U(\\omega)=\\frac{K(\\omega^2-3)}{\\omega^2+1}$ 在 $\\omega\\to 0^+$ 时渐近 $x=-3K$，若 $K\\gt 1$ 则实轴交点 $-K$ 在 $(-1,0)$ 左侧且自上而下穿 $(-\\infty,-1)$ 记 $N_+=+\\frac{1}{2}$ 或由全图闭合包围 $(-1,j0)$ 逆时针 1 圈，得 $Z=1-1=0$ 稳定。</li>\n        </ol></div></details>",
        "noteHtml": "<strong>方向对照防反：</strong>Nyquist 面上<strong>从上往下</strong>穿 $(-\\infty,-1)$ 为 $+1$；Bode 图在 $L(\\omega)\\gt 0\\,\\mathrm{dB}$ 区间<strong>从下往上</strong>穿 $-180^\\circ$ 为 $+1$。"
      },
      {
        "id": "cex-12",
        "pageLabel": "例 12 · 第19–20讲",
        "title": "例 5-10（a=10 与 a=100 双裕度 + p.58 双勘误）& 中频宽度与 γ 证明",
        "level": "key",
        "levelText": "第五章裕度母题",
        "images": [
          {
            "src": "../配图/第五章_p58.png",
            "cap": "第五章 p.58 原图（注意右侧漏负号与左侧紫线拐点对齐勘误）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>（1）单位负反馈 $L(s)=\\frac{a}{s(s+1)(s+5)}$，分别在 $a=10$ 与 $a=100$ 时求 $\\omega_g, K_{g,\\mathrm{dB}}, \\gamma$ 并判稳；<br/>（2）最小相位单位负反馈 $L(s)=\\frac{K(1+T_1 s)}{s^2}$（低频 $-40$ 在 $\\omega_1=1/T_1$ 折为 $-20\\,\\mathrm{dB/dec}$ 穿 $0\\,\\mathrm{dB}$），证明 $\\gamma=\\arctan(\\omega_c/\\omega_1)$ 并求 $\\gamma\\ge 60^\\circ$ 时的 $\\omega_c/\\omega_1$ 下限。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>（1）共用 $\\omega_g=\\sqrt{5}\\approx 2.236$：$a=10$ 稳定（精确 $K_g=+9.54\\,\\mathrm{dB},\\gamma=+25.4^\\circ$；折线 $+7.95\\,\\mathrm{dB},+19.5^\\circ$）；$a=100$ 不稳定（精确 $-10.46\\,\\mathrm{dB},-23.7^\\circ$；折线 $\\mathbf{-12.05\\,\\mathrm{dB}}$）；<br/>（2）$\\gamma=\\arctan(\\omega_c/\\omega_1)$，$\\gamma\\ge 60^\\circ\\iff \\omega_c/\\omega_1\\ge\\sqrt{3}\\approx 1.732$。</div><ol>\n        <li><strong>例 5-10 速算</strong>：先化尾一 $L(s)=\\frac{a/5}{s(1+s)(1+0.2s)}$。由反三角互余 $\\arctan\\omega_g+\\arctan(0.2\\omega_g)=90^\\circ \\iff 0.2\\omega_g^2=1 \\implies \\omega_g=\\sqrt{5}$，此处 $|L(j\\omega_g)|=\\frac{a}{30}$。\n        <ul>\n          <li>$a=10$（$K=2$）：精确 $K_g=30/10=3\\Rightarrow +9.54\\,\\mathrm{dB}$；折线在 $\\omega=1$ 高度 $6.02\\,\\mathrm{dB}$ 后按 $-40\\,\\mathrm{dB/dec}$ 下降，得 $\\omega_c\\approx 1.414\\Rightarrow \\gamma\\approx +19.5^\\circ$（精确 $\\omega_c=1.227\\Rightarrow +25.4^\\circ$）。</li>\n          <li>$a=100$：增益放大 10 倍，幅频整体上移 $+20\\,\\mathrm{dB}$，$\\omega_g$ 不变，幅值裕度直接减 $20\\,\\mathrm{dB}$ 得 $-10.46\\,\\mathrm{dB}$（折线 $\\mathbf{-12.05\\,\\mathrm{dB}}$），闭环不稳定（劳斯判据 $0\\lt a\\lt 30$ 吻合）。</li>\n        </ul></li>\n        <li><strong>中频段宽度证明（第 20 讲课堂补充）</strong>：$\\varphi(\\omega)=-180^\\circ+\\arctan(\\omega/\\omega_1)\\implies \\gamma=180^\\circ+\\varphi(\\omega_c)=\\arctan(\\omega_c/\\omega_1)$。当 $\\gamma\\ge 60^\\circ$ 时 $\\omega_c/\\omega_1\\ge\\tan 60^\\circ=\\sqrt{3}$。若系统升到 III 型（$1/s^3$），初相角 $-270^\\circ$，单靠一阶微分（至多 $+90^\\circ$）无法将相角拉过 $-180^\\circ$，故工程系统型别一般不超过 II 型。</li>\n        </ol></div></details>",
        "noteHtml": "<strong>课件 p.58 双勘误：</strong>① 右侧 $a=100$ 失稳时幅值裕度漏写负号，应为 $-12.05\\,\\mathrm{dB}$；② 左侧紫线拐点画歪，应严格垂直对齐 $\\omega=1,5$。"
      },
      {
        "id": "cex-13",
        "pageLabel": "例 13 · 第23讲补充",
        "title": "讲义外补充例 6-2：尾一求 K=10 + 超前 ε 迭代 + 同题滞后降带宽对比",
        "level": "key",
        "levelText": "讲义无、仅课堂板书",
        "images": [
          {
            "src": "../配图/1951804_03135.jpg",
            "cap": "第23讲 52:15 课堂板书：先化尾一求 Kv=K/5=2 ⇒ K=10"
          },
          {
            "src": "../配图/1951804_03595.jpg",
            "cap": "第23讲 59:55 课堂说明：单级超前在相频陡降时的局限性"
          },
          {
            "src": "../配图/1951804_04845.jpg",
            "cap": "第23讲 80:45 课堂对比：同题改滞后校正 ωc 降至 0.65 rad/s"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>（第 23 讲 40:50–84:50 补充例题，原 PDF 讲义中未收录）单位负反馈系统 $G_0(s)=\\frac{K}{s(s+1)(s+5)}$，要求满足静态速度误差系数 $K_v=2\\,\\mathrm{s}^{-1}$ 且相位裕量 $\\gamma\\ge 45^\\circ$。<br/>（1）求 $K$（勿直接写 $K=2$）；<br/>（2）说明用串联超前校正时为何首次取 $\\varepsilon=5^\\circ$ 不达标，以及迭代增大 $\\varepsilon$ 后的最终结果；<br/>（3）同题改用串联滞后校正后，$\\omega_c'$ 与超前版有何差异？</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>（1）$K_v=K/5=2\\implies \\mathbf{K=10}$；（2）未校正 $\\omega_c=1.2,\\;\\gamma_0=27^\\circ$；首轮 $\\varepsilon=5^\\circ$ 仅得 $\\gamma'=35^\\circ\\lt 45^\\circ$；加大至 $\\varepsilon=19^\\circ$（$\\varphi_m=37^\\circ$）二轮得 $\\omega_c'=\\mathbf{1.817\\,\\mathrm{rad/s}},\\;\\gamma'=\\mathbf{45.7^\\circ}$ 达标；（3）改用滞后校正同样达标，但 $\\omega_c'$ 降至 $\\mathbf{0.65\\,\\mathrm{rad/s}}$，响应显著变慢。</div><ol>\n        <li><strong>尾一化防错（42:40 老师重点圈红）</strong>：$G_0(s)=\\dfrac{K/5}{s(s+1)(0.2s+1)}$，故 $K_v=\\lim_{s\\to 0}sG_0(s)=K/5=2\\implies \\mathbf{K=10}$。</li>\n        <li><strong>超前校正为何必须迭代加大 $\\varepsilon$</strong>：原系统在 $\\omega_c=1.2$ 附近有 $(s+1)$ 与 $(0.2s+1)$ 两个惯性拐点，相频曲线下降陡峭。首轮只留 $\\varepsilon=5^\\circ$（$\\varphi_m=45^\\circ-27^\\circ+5^\\circ=23^\\circ$），$\\omega_c$ 右移后原系统相角跌幅远超 $5^\\circ$，验算仅 $\\gamma'=35^\\circ\\lt 45^\\circ$；回退加大 $\\varepsilon=19^\\circ$（$\\varphi_m=37^\\circ$）重算才使 $\\omega_c'=1.817\\,\\mathrm{rad/s},\\;\\gamma'=45.7^\\circ\\ge 45^\\circ$。</li>\n        <li><strong>同题改用滞后校正（80:45）</strong>：取 $\\varepsilon=5^\\circ$，令 $\\varphi_0(\\omega_c')=-180^\\circ+45^\\circ+5^\\circ=-130^\\circ$，反解得 $\\omega_c'=\\mathbf{0.65\\,\\mathrm{rad/s}}$。滞后版无需额外增益放大器，但剪切频率仅为超前版的 $36\\%$，带宽与快速性大幅降低。</li>\n        </ol></div></details>",
        "noteHtml": "<strong>迭代方向速记：</strong>超前校验 $\\gamma'\\lt\\gamma^*$ 时<strong>加大 $\\varepsilon$（减小 $\\alpha$）</strong>；滞后校验 $\\gamma'\\lt\\gamma^*$ 时<strong>减小 $\\omega_2$</strong>（把滞后拐点推向更低频，无需重算 $\\beta$）。"
      },
      {
        "id": "cex-14",
        "pageLabel": "例 14 · 第23–24讲",
        "title": "第六章三大经典例题全对照：例 6-1（超前）、例 6-2（滞后）、例 6-3（期望法滞后-超前）",
        "level": "key",
        "levelText": "第六章设计总纲",
        "images": [
          {
            "src": "../配图/1951804_01360.jpg",
            "cap": "第23讲：例 6-1 串联相位超前校正（分析法）"
          },
          {
            "src": "../配图/1951804_04465.jpg",
            "cap": "第23讲：例 6-2（课堂例 6-3）串联相位滞后校正"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>对照掌握第六章三种串联校正大题的选型边界与完整结果：<br/>（1）<strong>例 6-1</strong>：$G_0=\\frac{12}{s(s+1)}$，要求 $\\gamma\\ge 40^\\circ,\\;\\omega_c\\ge 4$；<br/>（2）<strong>例 6-2</strong>：$G_0=\\frac{5}{s(s+1)(0.25s+1)}$，要求 $\\gamma\\ge 40^\\circ,\\;\\omega_c\\ge 0.5$；<br/>（3）<strong>例 6-3</strong>：$G_0=\\frac{180}{s(0.5s+1)(0.167s+1)}$，要求 $\\gamma\\ge 40^\\circ,\\; 3\\le\\omega_c\\lt 5$。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>（1）超前 $G_c=\\dfrac{s/2.63+1}{s/7.9+1}$（$\\alpha=1/3$，补 3 倍增益），$\\omega_c'=4.55,\\;\\gamma'=42.4^\\circ$；<br/>（2）滞后 $G_c=\\dfrac{7.7s+1}{77s+1}$（$\\beta=10$），$\\omega_c'=0.52,\\;\\gamma'=42.53^\\circ$；<br/>（3）滞后-超前 $G_c=\\dfrac{(1.43s+1)(0.5s+1)}{(73.3s+1)(0.0097s+1)}$（$\\beta=51.3$），$\\omega_c'=3.5,\\;\\gamma'=\\mathbf{46.7^\\circ}$。</div><table>\n        <thead><tr><th>题型</th><th>未校正状态</th><th>选型依据</th><th>核心算式与最终校验</th></tr></thead>\n        <tbody>\n          <tr><td><strong>例 6-1（超前）</strong></td><td>$\\omega_{c0}=3.46\\lt 4$<br/>$\\gamma_0=16.12^\\circ$</td><td>原系统稳定但带宽偏低，需右移 $\\omega_c$ 并补相角</td><td>$\\varepsilon=6.12^\\circ\\Rightarrow\\varphi_m=30^\\circ\\Rightarrow\\alpha=\\frac{1}{3}$；令 $L_0(\\omega_c')=-10\\lg 3=-4.77\\,\\mathrm{dB}\\Rightarrow\\omega_c'=4.55$；$\\omega_1=2.63,\\omega_2=7.9$；$\\gamma'=42.4^\\circ$。</td></tr>\n          <tr><td><strong>例 6-2（滞后）</strong></td><td>$\\omega_{c0}=2.24\\gg 0.5$<br/>$\\gamma_0=-5.1^\\circ$</td><td>原系统失稳但带宽裕余很大，允许左移 $\\omega_c$</td><td>$\\varepsilon=15^\\circ\\Rightarrow\\gamma_2=55^\\circ$，用 $\\frac{1.25\\omega}{1-0.25\\omega^2}=\\tan 35^\\circ$ 解 $\\omega_c'=0.52$；$20\\lg\\beta=L_0(0.52)=19.66\\,\\mathrm{dB}\\Rightarrow\\beta=10$；取 $\\omega_2=0.13$；$\\gamma'=42.53^\\circ$。</td></tr>\n          <tr><td><strong>例 6-3（滞后-超前）</strong></td><td>$\\omega_{c0}=12.9\\gt 5$<br/>$\\gamma_0=-56.35^\\circ$</td><td>单超前补不回且 $\\omega_c$ 更大；单滞后得 $\\omega_c'=0.97\\lt 3$ 带宽不够</td><td>取期望中频 $\\omega_c=3.5$、左拐点 $\\omega_4=0.7$、高频借用原拐点 $6$；由 $L_c=L_e-L_0$ 得 $\\tau_1=1.43,\\tau_2=0.5,\\beta=51.3$；校验必带分子 $+\\arctan(1.43\\times 3.5)$ 得 $\\gamma'=46.67^\\circ\\approx 46.7^\\circ$。</td></tr>\n        </tbody>\n        </table></div></details>",
        "noteHtml": "<strong>课件 p.50 勘误：</strong>例 6-3 最后相角校验式漏写了分子零点正相角 $+\\arctan(1.43\\times 3.5)=+78.70^\\circ$，补上后精确等于 $46.67^\\circ$。"
      },
      {
        "id": "cex-15",
        "pageLabel": "例 15 · 第24讲压轴",
        "title": "复合控制现场推导：按输入顺馈（例 6-5）与按扰动前馈不变性原理",
        "level": "key",
        "levelText": "第24讲点名必会推导",
        "images": [
          {
            "src": "../配图/输入量前馈补偿_框图.png",
            "cap": "按参考输入顺馈补偿框图（图 6-18）"
          },
          {
            "src": "../配图/干扰量前馈补偿_框图.png",
            "cap": "按可测扰动前馈补偿框图（第六章 p.63）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong>（1）单位负反馈前向 $G_1(s)G_2(s)$，从参考输入 $R(s)$ 引出顺馈支路 $G_{CL}(s)$ 正号加在 $G_1,G_2$ 之间。现场推导误差传递函数 $\\Phi_e(s)=E(s)/R(s)$，写出完全补偿条件并证明为何不影响闭环稳定性；<br/>（2）代入例 6-5 中 $G_2(s)=\\frac{100}{s(0.262s+1)}$，求顺馈装置 $G_{CL}(s)=\\lambda_1 s+\\lambda_2 s^2$ 的系数 $\\lambda_1,\\lambda_2$。</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整推导与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>（1）$\\Phi_e(s)=\\dfrac{1-G_{CL}(s)G_2(s)}{1+G_1(s)G_2(s)}$，全补偿 $G_{CL}(s)=\\dfrac{1}{G_2(s)}$；因闭环特征多项式 $1+G_1G_2$ 未变，稳定性完全解耦；<br/>（2）$\\lambda_1=\\mathbf{0.01},\\;\\lambda_2=\\mathbf{0.00262}$。</div><ol>\n        <li><strong>节点方程 3 行直出（第 24 讲 88:34 要求不背结论、现场推导）</strong>：\n        $$E(s)=R(s)-C(s),\\qquad C(s)=G_2(s)\\big[G_1(s)E(s)+G_{CL}(s)R(s)\\big]$$\n        消去 $C(s)$ 得 $(1+G_1 G_2)E(s)=(1-G_{CL}G_2)R(s)$，即：\n        $$\\Phi_e(s)=\\frac{E(s)}{R(s)}=\\frac{1-G_{CL}(s)G_2(s)}{1+G_1(s)G_2(s)},\\qquad \\Phi(s)=\\frac{[G_1(s)+G_{CL}(s)]G_2(s)}{1+G_1(s)G_2(s)}$$</li>\n        <li><strong>解耦机理</strong>：令分子 $1-G_{CL}G_2=0\\implies G_{CL}=1/G_2$ 时 $E(s)\\equiv 0$；而分母 $1+G_1 G_2$ 与无顺馈时完全一致，说明顺馈/前馈只引入闭环零点、不移动闭环极点，彻底解耦稳态精度与稳定性矛盾。</li>\n        <li><strong>例 6-5 参数代入</strong>：$G_{CL}(s)=\\frac{1}{G_2(s)}=\\frac{s(0.262s+1)}{100}=0.01s+0.00262s^2\\implies \\lambda_1=0.01,\\;\\lambda_2=0.00262$。</li>\n        </ol></div></details>",
        "noteHtml": "<strong>物理可实现性：</strong>高阶纯微分 $s^2$ 工程上只能用 $\\frac{\\tau s}{Ts+1}\\ (\\tau\\gg T)$ 近似，且前馈抗扰前提是外部扰动必须可测、开环通道元件参数需高稳定。"
      }
    ]
  },
  {
    "id": "u-hw-ch1",
    "chapter": "hw",
    "isPractice": true,
    "shortTitle": "第一章作业（1-2 ～ 1-8）",
    "title": "第一章 绪论 · 全部作业精解（7 题）",
    "pptLabel": "1-2(1–14)、1-3、1-4、1-5、1-6、1-7、1-8 · 含官方答案 PDF 2 处勘误",
    "replayLabel": "全题 SymPy 独立复核 + 官方参考答案勘误标注",
    "slides": [
      {
        "id": "hw-1-2",
        "pageLabel": "题 1-2",
        "title": "1-2（1–14）由数学方程判别系统类型",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/1-2_原题图.png",
            "cap": "题 1-2 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>试判别以下方程所描述的系统的类型（线性或非线性，定常或时变，动态或静态），其中 $r(t)$ 为系统输入，$c(t)$ 为系统输出：</p><ol><li>$c(t) = r^2(t)$</li><li>$\\dot{c}(t) + 5c(t) = e^{-t} + r(t)$</li><li>$\\ddot{c}(t) + 2\\dot{c}(t) + 5c(t) = 3\\dot{r}(t)$</li><li>$\\ddot{c}(t) + e^{-t}\\ddot{c}(t) + 2\\dot{c}(t)c(t) = t\\dot{r}(t) + r(t)$</li><li>$\\ddot{c}(t) + c(t)\\cos\\omega t = r(t)$</li><li>$\\ddot{c}(t) + 4c(t) = \\begin{cases} 4r(t), & 0 \\le c(t) \\lt 1 \\\\ r(t), & c(t) \\ge 1 \\end{cases}$</li><li>$c(t) = r(t)\\cos\\omega t + 5$</li><li>$5\\dot{c}(t) + c(t) = 3\\dot{r}(t) + 2r(t) + 3\\int_0^t r(\\tau)\\,\\mathrm{d}\\tau$</li><li>$c(t) = 3r(t)$</li><li>$\\ddot{c}(t) + \\dot{c}(t) + 5c(t) + 10 = 3r(t)$</li><li>$c(t) = r(t)\\sin t$</li><li>$t\\dot{c}(t) + 2c(t) = t\\dot{r}(t) + 2r(t)$</li><li>$\\ddot{c}(t) + 2\\dot{c}(t) + c^2(t) = r(t)$</li><li>$\\ddot{c}(t) + \\dot{c}(t) + 5c(t) + \\int_0^t c(\\tau)\\,\\mathrm{d}\\tau = 8\\dot{r}(t)\\quad (c(t) = 0,\\ t \\le 0)$</li></ol></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><table><thead><tr><th>小题</th><th>分类结论</th><th>小题</th><th>分类结论</th></tr></thead><tbody><tr><td>(1)</td><td>非线性、定常、静态</td><td>(8)</td><td>线性、定常、动态</td></tr><tr><td>(2)</td><td><strong>非线性、时变、动态</strong>（勘误）</td><td>(9)</td><td>线性、定常、静态</td></tr><tr><td>(3)</td><td>线性、定常、动态</td><td>(10)</td><td>非线性、定常、动态</td></tr><tr><td>(4)</td><td>非线性、时变、动态</td><td>(11)</td><td>线性、时变、静态</td></tr><tr><td>(5)</td><td>线性、时变、动态</td><td>(12)</td><td>线性、时变、动态</td></tr><tr><td>(6)</td><td>非线性、定常、动态</td><td>(13)</td><td>非线性、定常、动态</td></tr><tr><td>(7)</td><td>非线性、时变、静态</td><td>(14)</td><td>线性、定常、动态</td></tr></tbody></table></div><p><strong>三条判别准则（针对单输入 $r(t)$ 到单输出 $c(t)$ 的零初始状态映射 $\\mathcal{T}: r \\mapsto c$）：</strong></p><ul><li><strong>线性 / 非线性</strong>：方程对 $r, c$ 及其各阶导数/积分必须是一次齐次线性组合，满足叠加原理 $\\mathcal{T}[a_1 r_1 + a_2 r_2] = a_1\\mathcal{T}[r_1] + a_2\\mathcal{T}[r_2]$。凡含幂次（如 $r^2, c^2$）、变量乘积（如 $\\dot{c}c$）、依赖状态的分段切换（如 (6)）或<strong>独立于输入的常数/固定函数偏置项</strong>（如 (2) 中 $e^{-t}$、(7) 中 $+5$、(10) 中 $+10$，导致零输入零初态下输出非零，破坏齐次性），均为<strong>非线性</strong>。</li><li><strong>定常 / 时变</strong>：将输入平移 $r(t - \\tau)$ 后，输出是否严格同步平移为 $c(t - \\tau)$。凡方程系数显含时间 $t$（如 $e^{-t}, t, \\cos\\omega t, \\sin t$）或含时间原点固定的外加源（如 (2) 中 $e^{-t}$），均为<strong>时变</strong>；常系数且无固定时变源则为<strong>定常</strong>。</li><li><strong>动态 / 静态</strong>：方程不含 $c(t)$ 或 $r(t)$ 的任何微分、积分或时延算子（输出仅取决于同一时刻的瞬时输入，如 (1)(7)(9)(11)）为<strong>静态（无记忆）系统</strong>；含导数或积分算子（存在储能/记忆）为<strong>动态系统</strong>。</li></ul><p><strong>重点小题逐项解析：</strong></p><ul><li><strong>(2) $\\dot{c} + 5c = e^{-t} + r(t)$</strong>：若视 $r(t)$ 为唯一输入，则 $e^{-t}$ 为固定外部激励项。零输入且零初态时 $\\dot{c}+5c=e^{-t}$ 解得 $c(t) = \\frac{1}{4}(e^{-t}-e^{-5t}) \\neq 0$，违反齐次性，故为<strong>非线性</strong>；将 $r(t)$ 延迟为 $r(t - \\tau)$ 时，右侧固定源 $e^{-t}$ 未变为 $e^{-(t-\\tau)}$，响应不满足平移不变性，故为<strong>时变</strong>；含 $\\dot{c}$ 故为<strong>动态</strong>。</li><li><strong>(6) 分段方程</strong>：切换条件 $0 \\le c(t) \\lt 1$ 与 $c(t) \\ge 1$ 取决于输出幅值，输入放大后跨越阈值导致增益突变，不满足齐次性（非线性）；切换规则与系数均不显含 $t$（定常）；含 $\\ddot{c}$（动态）。</li><li><strong>(8) 与 (14) 含积分项</strong>：在因果输入/零初态约定（$t \\le 0$ 时信号为零）下，$\\int_0^t (\\cdot)\\,\\mathrm{d}\\tau$ 等价于线性时不变积分算子 $\\int_{-\\infty}^t (\\cdot)\\,\\mathrm{d}\\tau$，满足叠加性与平移不变性，均为<strong>线性、定常、动态</strong>。</li><li><strong>(12) $t\\dot{c} + 2c = t\\dot{r} + 2r$</strong>：按方程结构含时变系数 $t$ 与导数项，归类为<strong>线性、时变、动态</strong>。注：令 $z(t) = c(t) - r(t)$ 得 $t\\dot{z} + 2z = 0 \\implies z(t) = C/t^2$；若额外限定解在 $t = 0$ 附近有界则 $C = 0$，输入输出映射退化为 $c(t) = r(t)$。答题按原微分方程本身结构写“线性、时变、动态”。</li></ul></div></details>",
        "noteHtml": "<p><strong>官方 PDF 勘误（第 2 页）</strong>：官方参考答案将 <strong>1-2(2)</strong> 误写为“非线性、<strong>定常</strong>、动态”。按严格系统理论定义，$e^{-t}$ 显含时间变量 $t$，其时间原点不随输入 $r(t)$ 的平移而改变，故应为<strong>时变</strong>而非定常。此外，(7) 中的 $+5$ 与 (10) 中的 $+10$ 极易被误判为“线性”，务必牢记：在控制理论中，<strong>仿射系统（含非零常数偏置）不满足齐次性，属于非线性系统</strong>。</p>"
      },
      {
        "id": "hw-1-3",
        "pageLabel": "题 1-3",
        "title": "1-3（1–3）控制系统基本概念选择题判别准则",
        "level": "key",
        "levelText": "老师布置",
        "images": [],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p><strong>题头（据本地原题裁图确认）</strong>：在以下的几种说法里，选择出正确的答案（含第 (1)、(2)、(3) 小题）。</p><p><em>说明：官方第一章参考答案 PDF（共 6 页）未收录 1-3，且本地留存的书页照片仅裁到 1-3 题头；请直接对照教材纸质页各选项，用下方三大核心判定准则逐项锁定唯一正确选项。</em></p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><p>需对照教材第 1 章 1-3 原题各小题选项，严格依据以下三条标准结论判定：</p><ol><li><strong>开环与闭环的本质区别</strong>：是否存在<strong>输出量到输入端的反馈回路</strong>（检测偏差、纠正偏差）；开环一般无稳定性问题但抗扰能力差，闭环抗扰与精度高但存在稳定性问题。</li><li><strong>线性系统与叠加原理</strong>：线性系统<strong>充要特征是满足叠加原理（可加性 + 齐次性）</strong>，其时间响应的定性特性（稳定性、固有频率等）与输入幅值及初始状态无关；非线性系统不满足叠加原理。</li><li><strong>“稳、准、快”三者关系</strong>：稳定性是系统正常工作的必要前提；同一系统中稳定性、准确性、快速性<strong>相互制约</strong>（提高开环增益常改善稳态精度但削弱稳定性）。</li></ol></div><p><strong>本章概念选择题高频排错清单：</strong></p><ul><li><strong>排除“开环系统精度高/能自动抑制内部参数变化或外部干扰”</strong>：无反馈回路无法感知输出偏离，误差直接传递到输出端。</li><li><strong>排除“闭环系统一定稳定 / 一定优于开环系统”</strong>：负反馈引入环路增益与相位滞后，参数不当会引起等幅振荡或发散失稳。</li><li><strong>区分“反馈控制（按偏差控制）”与“前馈/开环补偿（按干扰/给定控制）”</strong>：反馈必须等偏差出现后才纠正，且仅需知道被控量；前馈无需等误差出现但依赖干扰可测与模型精确。</li><li><strong>区分系统分类维度</strong>：恒值调节（给定为常值）、程序控制（给定为已知时间函数）、随动/伺服控制（给定为未知变化规律，要求输出快速跟踪）。</li></ul></div></details>",
        "noteHtml": "<p><strong>资料核对提示</strong>：官方第一章 PDF 跳过了 1-3（从 1-2 直接到 1-4）。作答时务必逐字核对纸质教材 1-3(1)–(3) 的否定词（如“不正确的是”“唯一正确的是”）以及“稳定性”与“稳态精度”的混淆表述。</p>"
      },
      {
        "id": "hw-1-4",
        "pageLabel": "题 1-4",
        "title": "1-4（1–2）瓦特蒸汽机离心调速系统分析与框图",
        "level": "key",
        "levelText": "老师布置",
        "images": [],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>针对瓦特蒸汽机离心飞锤调速系统：</p><ol><li>指出系统的控制对象、被控量与给定量，并画出系统的工作原理框图；</li><li>说明当外部负载变化引起转速波动时，该调速系统的闭环工作原理。</li></ol></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>(1) 组成要素</strong>：<strong>控制对象</strong>为<strong>蒸汽机</strong>；<strong>被控量（输出量）</strong>为<strong>蒸汽机实际转速</strong>；<strong>给定量（输入量）</strong>为<strong>给定转速（设定机构位置）</strong>；<strong>扰动量</strong>为外部负载转矩变化；反馈测量元件为离心飞锤机构，执行元件为蒸汽控制阀。</li><li><strong>工作原理框图（文本等效结构）</strong>：<br><code>给定转速 &rarr; [&otimes;(&minus;)] &rarr; 位置偏差 &rarr; [杠杆放大] &rarr; [控制阀] &rarr; 蒸汽流量 &rarr; [蒸汽机（控制对象）] &rarr; 实际转速</code><br><code>反馈支路：实际转速 &rarr; [离心飞锤机构] &rarr; 飞锤离心力/位移 &rarr; [杠杆左端连杆] &rarr; 回到 &otimes;(&minus;)</code></li><li><strong>(2) 稳速结论</strong>：该系统为机械式负反馈恒值调速系统，通过“转速偏差 $\\to$ 飞锤外张/合拢 $\\to$ 调节进汽阀门开度 $\\to$ 抑制转速偏离”实现稳速。</li></ul></div><ol><li><strong>划分物理元件与信号流</strong>：区分“实体对象”与“物理量”——被操控的设备实体是<strong>蒸汽机</strong>（控制对象），被调节的物理量是<strong>蒸汽机输出转速</strong>（被控量），直接操纵的中间量为进汽流量。</li><li><strong>正向偏离（负载减小 $\\to$ 转速升高）</strong>：当实际转速高于设定值时，随主轴旋转的离心飞锤离心力增大并向外张开，通过套筒与连杆带动杠杆左端上升，杠杆反向推动蒸汽控制阀关小，减少进入蒸汽机的蒸汽流量，使输出转矩下降、转速回落至设定值附近。</li><li><strong>负向偏离（负载增大 $\\to$ 转速降低）</strong>：当实际转速低于设定值时，离心力减小、飞锤合拢，经连杆和杠杆带动控制阀开大，增大进汽流量，使蒸汽机转矩上升、转速回升。</li></ol></div></details>",
        "noteHtml": "<p><strong>官方 PDF 勘误（第 3 页）</strong>：官方参考答案将 1-4(1) 的控制对象误写为“蒸汽机的转速”，与被控量混为一谈。考试中必须严格区分：<strong>控制对象 = 蒸汽机（物理实体）</strong>，<strong>被控量 = 蒸汽机转速（物理量）</strong>；同时框图中别漏画“蒸汽机”方框（官方 PDF 框图把“蒸汽流量”直接画进了方框内部）。</p>"
      },
      {
        "id": "hw-1-5",
        "pageLabel": "题 1-5",
        "title": "1-5 卷带张力自动控制系统原理分析与框图（图 1-10）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/1-5_原题图.png",
            "cap": "题 1-5 原图（1-5_原题图）"
          },
          {
            "src": "../作业/配图/1-5_系统框图.png",
            "cap": "题 1-5 原图（1-5_系统框图）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>图 1-10 为卷带（输送带）张力自动控制系统原理示意图。说明该系统的工作原理，指出各功能环节，并画出系统原理框图。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>系统类型</strong>：闭环负反馈恒值张力控制系统。</li><li><strong>核心量</strong>：被控量（输出量）为<strong>卷带张力</strong>；给定量为对应标准张力的<strong>给定角位移（电信号）</strong>；控制对象为<strong>输送带（及卷绕滚轮）</strong>；扰动量为左端送料电机速度波动。</li><li><strong>系统框图</strong>：见配图 <code>1-5_系统框图.png</code>：<br><code>给定值 &rarr; [&otimes;(&minus;)] &rarr; 角位移误差 &rarr; [电放大器] &rarr; 电压 &rarr; [右端电动机] &rarr; 转速 &rarr; [收卷滚轮] &rarr; [输送带] &rarr; 张力</code><br><code>反馈支路：张力 &rarr; [张紧轮] &rarr; 线位移 &rarr; [测量轮] &rarr; 角位移 &rarr; [测量元件] &rarr; 反馈信号 &rarr; &otimes;(&minus;)</code></li></ul></div><ol><li><strong>张力传感链条（反馈通道）</strong>：张紧轮下方挂有重块/配重。当带材张力变化时，张紧轮上下移动（张力 $\\to$ 线位移），通过绳索带动测量轮转动（线位移 $\\to$ 角位移），再由测量元件输出与实际角位移对应的电信号。</li><li><strong>偏差比较与纠偏（前向通道）</strong>：测量元件输出与标准张力对应的给定值在比较放大器处相减得到角位移误差，经电放大器放大为驱动电压，控制右侧收卷电动机的转速。</li><li><strong>闭环动态平衡</strong>：若左侧送料速度减慢导致带材张力增大，张紧轮上移、测量轮角位移偏离给定值，反馈信号使放大器输出减小、右侧收卷电动机降速，从而放松带材、减小张力偏差；张力减小时则反向加速收卷，最终维持张力恒定。</li></ol></div></details>",
        "noteHtml": "<p><strong>作图与识图易错点</strong>：图 1-10 中有两台电动机——<strong>左端电动机</strong>属于送料驱动（其转速波动是系统的扰动源），<strong>右端电动机</strong>才是接受放大器控制的<strong>执行元件</strong>；框图连线必须清晰区分机械量（张力、位移、角位移、转速）与电信号（电压）的转换环节。</p>"
      },
      {
        "id": "hw-1-6",
        "pageLabel": "题 1-6",
        "title": "1-6 古代水钟（浮子液位控制）系统作用原理分析（图 1-11）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/1-6_原题图.png",
            "cap": "题 1-6 原图（1-6_原题图）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>图 1-11 为古代发明的水钟（浮子稳液位滴漏装置）原理示意图，主要原理是通过液面和流量控制来实现自动计时。试说明该控制系统的作用情况。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><p>该装置中间容器构成一个<strong>机械负反馈闭环恒值液位控制系统</strong>：利用<strong>浮子</strong>同时作为液位检测元件与进水阀门执行元件，将中间容器液面高度稳定在设定值，从而保证其底部侧孔向下方水钟滴水的静压头与流量恒定，使下方水钟液面高度随时间严格线性上升，实现均匀刻度自动计时。</p></div><ol><li><strong>计时物理前提</strong>：根据流体力学托里拆利定律，孔口出流速度 $v = \\sqrt{2gh}$。只有保持中间容器（记为 $V_2$）的液面高度 $h$ 恒定，流入最下方计时容器（水钟 $V_3$）的体积流量 $Q$ 才恒定，水钟液面高度 $H(t) = \\frac{Q}{A_3}t$ 才与时间 $t$ 成正比。</li><li><strong>闭环负反馈稳液位机制</strong>：<ul><li><strong>被控量</strong>：中间容器 $V_2$ 的实际液面高度；<strong>给定量</strong>：浮子恰好封堵上方蓄水箱（$V_1$）出口时的设计液位高度。</li><li>当 $V_2$ 液面因向 $V_3$ 流出而略下降时，浮子随液面下落，使 $V_1$ 下端进水口开度增大，进水流量增加，促使 $V_2$ 液面回升；</li><li>当 $V_2$ 液面高于设定值时，浮子受浮力上浮，顶紧并关小 $V_1$ 进水口，减小进水流量，使 $V_2$ 液面回落。</li></ul></li><li><strong>系统结论</strong>：浮子持续检测液面高度并自动调节进水量，使 $V_1 \\to V_2$ 进水流量与 $V_2 \\to V_3$ 出水流量达到动态平衡，因此是一个典型的<strong>自带反馈的闭环控制系统</strong>。</li></ol></div></details>",
        "noteHtml": "<p><strong>答题得分关键</strong>：必须点明<strong>双层因果</strong>——① 中间容器通过浮子反馈实现<strong>恒液位闭环控制</strong>；② 恒液位保证<strong>恒压头恒流量</strong>，从而令最下方水钟液位线性计时。不可误把整个水钟写成开环系统，也不可把最下方水钟容器 $V_3$ 误当成液位恒定控制对象（$V_3$ 液位是单调上升的积分量，真正被闭环稳住液位的是中间容器 $V_2$）。</p>"
      },
      {
        "id": "hw-1-7",
        "pageLabel": "题 1-7",
        "title": "1-7 仿形铣床自动控制系统作用原理分析（图 1-12）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/1-7_原题图.png",
            "cap": "题 1-7 原图（1-7_原题图）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>图 1-12 是一个仿形铣床原理示意图（工作时支架带动模型与工件同步水平移动，要求铣刀按模型表面轮廓切削工件）。试说明该自动控制系统的工作原理及闭环反馈机制。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><p>该系统是一个典型的<strong>位置随动（程序跟踪）闭环负反馈控制系统</strong>。以<strong>模型表面轮廓高度</strong>作为输入给定，以<strong>铣刀（图印“镜刀”）竖直高度</strong>作为被控输出；<strong>差动轮</strong>起机械比较元件作用，将触指位置与刀架位置之差转为滑动电位器位移并产生误差电压，经放大器与伺服电动机驱动刀架升降，最终消除误差，使铣刀切削轨迹精确跟踪模型表面轮廓。</p></div><ol><li><strong>信号输入与误差检测</strong>：支架带动模型与工件同步向左匀速进给时，触指紧贴模型表面随之上下移动，拉动差动轮左侧牵引端上下位移，使差动轮产生顺时针（或逆时针）转动与中心升降。</li><li><strong>误差转换与功率放大</strong>：差动轮中心连杆带动控制器内的滑动变阻器（电位器）触头上下移动，偏离电源中点零位，输出与位置偏差成比例、且带正负符号的误差电压，送入放大器进行放大。</li><li><strong>执行动作与机械负反馈</strong>：放大后的电压驱动下方伺服电动机正向（或反向）旋转，经齿轮齿条机构带动刀架及旋转铣刀上升（或下降）以切削工件。同时，刀架通过刚性斜臂带动差动轮右侧端同步移动，使差动轮向相反方向回转，直至滑动变阻器触头回到零电位平衡点（误差为零）。</li><li><strong>结果</strong>：持续“检测高度差 $\\to$ 驱动刀架升降 $\\to$ 机械回零”，使工件加工出的轮廓与模型表面轮廓一致。</li></ol></div></details>",
        "noteHtml": "<p><strong>识图注意</strong>：图 1-12 右上方还有一台小电动机，它仅负责驱动铣刀主轴高速旋转以实现切削，属于<strong>主运动动力源</strong>，而非位置伺服回路的执行元件；真正参与闭环位置跟踪的是控制器虚线框内经齿轮啮合刀架齿条的<strong>下方伺服电动机</strong>。</p>"
      },
      {
        "id": "hw-1-8",
        "pageLabel": "题 1-8",
        "title": "1-8 雷达跟踪与高射炮自动瞄准系统分析（图 1-13）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/1-8_原题图.png",
            "cap": "题 1-8 原图（1-8_原题图）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>图 1-13 为高射炮雷达自动跟踪与瞄准系统的结构示意图及原理框图。试说明该控制系统的组成结构及作用情况。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><p>该系统由<strong>跟踪控制系统（前级闭环）</strong>、<strong>计算机（弹道指挥仪）</strong>与<strong>瞄准控制系统（后级闭环）</strong>串联组成，属于双级串联位置随动系统。前级跟踪环路使雷达视线自动对准运动目标并测得目标方位角与仰角；计算机解算弹道提前量并输出火炮瞄准命令；后级瞄准环路由方位角与仰角两套并联伺服机构组成，驱动火炮消除瞄准误差，实现自动瞄准。</p></div><ol><li><strong>第一级：自动跟踪环路（随动闭环）</strong>：<ul><li>输入量：目标实时方向（方位角与仰角）；输出量：雷达天线视线方向。</li><li>作用机制：敏感元件（雷达接收天线）检测目标方向与当前视线之间的<strong>跟踪误差</strong>，经内部伺服驱动调整天线/指挥仪指向，保持敏感元件对准目标中心（跟踪误差趋零），连续输出目标精确角度信息。</li></ul></li><li><strong>中间环节：计算机（指挥仪）</strong>：接收跟踪环路输出的视线方位角与仰角（及变化率），结合目标速度、弹丸飞行时间等进行弹道提前量计算，给出火炮应指向的<strong>火炮瞄准命令</strong>。</li><li><strong>第二级：火炮瞄准环路（两通道并联位置伺服闭环）</strong>：<ul><li>由<strong>水平方向角伺服系统</strong>（控制绕垂直轴转动）和<strong>仰角伺服系统</strong>并联组成。</li><li>将火炮瞄准命令与火炮实际方位角/仰角反馈值比较得出<strong>瞄准误差</strong>，驱动定位伺服机构转动炮塔与炮管，使瞄准误差减小至零，完成自动瞄准。</li></ul></li></ol></div></details>",
        "noteHtml": "<p><strong>答题结构提醒</strong>：本题原图已直接给出两级串联闭环框图，回答时必须同时说清<strong>① 串联两级的关系</strong>（前级输出经计算机解算成为后级给定）、<strong>② 两个独立闭环各自的反馈变量</strong>（视线方向反馈 vs 火炮实际方向反馈）以及<strong>③ 瞄准系统由水平方位与仰角两套并联伺服通道构成</strong>。</p>"
      }
    ]
  },
  {
    "id": "u-hw-ch2",
    "chapter": "hw",
    "isPractice": true,
    "shortTitle": "第二章作业（2-2 ～ 2-22）",
    "title": "第二章 数学模型与框图 · 全部作业精解（9 题）",
    "pptLabel": "2-2、2-4、2-5、2-8、2-13、2-18、2-19、2-20、2-22 · 含官方答案 PDF 4 处勘误",
    "replayLabel": "全题 SymPy 独立复核 + 官方参考答案勘误标注",
    "slides": [
      {
        "id": "hw-2-2",
        "pageLabel": "题 2-2",
        "title": "2-2（5–8）求时间函数的拉普拉斯变换",
        "level": "key",
        "levelText": "老师布置",
        "images": [],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>利用拉普拉斯变换的性质与常用变换表，求下列各函数（$t \\ge 0$）的拉普拉斯变换：</p><ol start='5'><li>$f(t) = \\sin\\left(5t + \\dfrac{\\pi}{3}\\right)$</li><li>$f(t) = t^5 e^{at} - t\\sin t + \\dfrac{\\cos 2t}{t}$</li><li>$f(t) = \\sin 3t\\,\\sin 2t$</li><li>$f(t) = 1 - \\dfrac{\\sqrt{3}}{2}e^{-\\frac{1}{2}t}\\cos\\left(\\dfrac{\\sqrt{3}}{2}t + \\dfrac{\\pi}{6}\\right) = 1 - \\dfrac{3}{4}e^{-\\frac{1}{2}t}\\left(\\cos\\dfrac{\\sqrt{3}}{2}t - \\dfrac{1}{\\sqrt{3}}\\sin\\dfrac{\\sqrt{3}}{2}t\\right)$</li></ol></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ol start='5'><li>$F(s) = \\dfrac{5 + \\sqrt{3}\\,s}{2(s^2 + 25)}$（<strong>纠错：官方 PDF 误将首项写为 $\\frac{5}{2}\\cdot\\frac{5}{s^2+25}$</strong>）</li><li><strong>普通单边拉普拉斯变换不存在</strong>（前两项为 $\\dfrac{120}{(s - a)^6} - \\dfrac{2s}{(s^2 + 1)^2}$，但第 3 项 $\\dfrac{\\cos 2t}{t}$ 在 $t \\to 0^+$ 时不可积，积分发散）</li><li>$F(s) = \\dfrac{1}{2}\\left(\\dfrac{s}{s^2 + 1} - \\dfrac{s}{s^2 + 25}\\right) = \\dfrac{12s}{(s^2 + 1)(s^2 + 25)}$</li><li>$F(s) = \\dfrac{1}{s} - \\dfrac{3s}{4(s^2 + s + 1)} = \\dfrac{(s + 2)^2}{4s(s^2 + s + 1)}$</li></ol></div><p><strong>(5) 三角和角展开：</strong></p>$$f(t) = \\sin 5t\\cos\\frac{\\pi}{3} + \\cos 5t\\sin\\frac{\\pi}{3} = \\frac{1}{2}\\sin 5t + \\frac{\\sqrt{3}}{2}\\cos 5t$$\n$$F(s) = \\frac{1}{2}\\cdot\\frac{5}{s^2 + 25} + \\frac{\\sqrt{3}}{2}\\cdot\\frac{s}{s^2 + 25} = \\frac{5 + \\sqrt{3}\\,s}{2(s^2 + 25)}$$<p><strong>(6) 逐项分析与收敛性检验：</strong></p><ul><li>第 1 项（复频移 + 幂函数）：$\\mathcal{L}[t^5 e^{at}] = \\dfrac{5!}{(s - a)^6} = \\dfrac{120}{(s - a)^6}\\ (\\operatorname{Re} s \\gt a)$；</li><li>第 2 项（频域微分）：$\\mathcal{L}[-t\\sin t] = \\dfrac{\\mathrm{d}}{\\mathrm{d}s}\\mathcal{L}[\\sin t] = \\dfrac{\\mathrm{d}}{\\mathrm{d}s}\\left(\\dfrac{1}{s^2 + 1}\\right) = -\\dfrac{2s}{(s^2 + 1)^2}$；</li><li>第 3 项（端点可积性检验）：当 $t \\to 0^+$ 时 $\\dfrac{\\cos 2t}{t} \\sim \\dfrac{1}{t}$，而 $e^{-st} \\to 1$，故单边拉氏积分 $\\int_0^\\infty \\dfrac{\\cos 2t}{t}e^{-st}\\,\\mathrm{d}t$ 在 $0^+$ 处发散；若形式套用频域积分定理，$\\int_s^\\infty \\dfrac{u}{u^2 + 4}\\,\\mathrm{d}u = \\left.\\dfrac{1}{2}\\ln(u^2 + 4)\\right|_s^\\infty = +\\infty$ 同样发散。因此原函数在普通单边拉氏变换意义下<strong>不存在</strong>。</li></ul><p><strong>(7) 积化和差：</strong></p>$$\\sin 3t\\sin 2t = \\frac{1}{2}\\big[\\cos(3t - 2t) - \\cos(3t + 2t)\\big] = \\frac{1}{2}(\\cos t - \\cos 5t)$$\n$$F(s) = \\frac{1}{2}\\left(\\frac{s}{s^2 + 1} - \\frac{s}{s^2 + 25}\\right) = \\frac{12s}{(s^2 + 1)(s^2 + 25)}$$<p><strong>(8) 复频移定理（频域平移 $\\mathcal{L}[e^{-at}g(t)] = G(s + a)$）：</strong></p>令 $g(t) = \\dfrac{\\sqrt{3}}{2}\\cos\\left(\\dfrac{\\sqrt{3}}{2}t + \\dfrac{\\pi}{6}\\right) = \\dfrac{3}{4}\\cos\\dfrac{\\sqrt{3}}{2}t - \\dfrac{\\sqrt{3}}{4}\\sin\\dfrac{\\sqrt{3}}{2}t$，先求其拉氏变换：$$G(s) = \\frac{3}{4}\\cdot\\frac{s}{s^2 + \\frac{3}{4}} - \\frac{\\sqrt{3}}{4}\\cdot\\frac{\\frac{\\sqrt{3}}{2}}{s^2 + \\frac{3}{4}} = \\frac{3}{4}\\cdot\\frac{s - \\frac{1}{2}}{s^2 + \\frac{3}{4}}$$乘以 $e^{-\\frac{1}{2}t}$ 等价于将 $s$ 替换为 $s + \\dfrac{1}{2}$：$$G\\left(s + \\frac{1}{2}\\right) = \\frac{3}{4}\\cdot\\frac{\\left(s + \\frac{1}{2}\\right) - \\frac{1}{2}}{\\left(s + \\frac{1}{2}\\right)^2 + \\frac{3}{4}} = \\frac{3s}{4(s^2 + s + 1)}$$再与 $\\mathcal{L}[1] = \\dfrac{1}{s}$ 相减即得：$F(s) = \\dfrac{1}{s} - \\dfrac{3s}{4(s^2 + s + 1)}$。</div></details>",
        "noteHtml": "<p><strong>官方 PDF 两处勘误（第 1 页）</strong>：① <strong>2-2(5)</strong> 官方答案首项误写为 $\\frac{5}{2}\\times\\frac{5}{s^2+25}$，把系数 $\\cos(\\pi/3)=\\frac{1}{2}$ 多乘了一个 $5$；② <strong>2-2(6)</strong> 官方答案未检验 $\\lim_{t\\to 0^+}\\frac{f(t)}{t}$ 是否存在，直接写出形式发散积分 $\\int_s^\\infty \\frac{s}{s^2+4}\\,\\mathrm{d}s$。考试遇 $\\frac{f(t)}{t}$ 必须先验 $t\\to 0^+$ 可积性（如 $\\frac{\\sin 2t}{t}$ 与 $\\frac{1 - \\cos 2t}{t}$ 均收敛，而 $\\frac{\\cos 2t}{t}$ 发散）。</p>"
      },
      {
        "id": "hw-2-4",
        "pageLabel": "题 2-4",
        "title": "2-4（b, d）分段信号波形的拉普拉斯变换",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/2-4_bd_原题图.png",
            "cap": "题 2-4 原图（2-4_bd_原题图）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>求图 2-4(b) 与图 2-4(d) 所示分段信号 $f(t)$ 的拉普拉斯变换：</p><ul><li><strong>(b)</strong> 区间 $[0, T)$ 内幅值为 $A$、其余时刻为 $0$ 的矩形脉冲；</li><li><strong>(d)</strong> 区间 $[0, T)$ 内由 $1$ 线性上升至 $2$，$t = T$ 处跳变至 $0$，区间 $[T, 2T)$ 内由 $0$ 线性下降至 $-1$，$t = 2T$ 处跳回 $0$ 并保持为 $0$。</li></ul></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>(b)</strong> $F(s) = \\dfrac{A(1 - e^{-Ts})}{s}$</li><li><strong>(d)</strong> $F(s) = \\dfrac{1}{s} + \\dfrac{1}{Ts^2} - \\left(\\dfrac{2}{s} + \\dfrac{2}{Ts^2}\\right)e^{-Ts} + \\left(\\dfrac{1}{s} + \\dfrac{1}{Ts^2}\\right)e^{-2Ts} = \\dfrac{(Ts + 1)(1 - e^{-Ts})^2}{Ts^2}$</li></ul></div><p><strong>(b) 阶跃叠加法：</strong></p>将矩形脉冲拆为 $t = 0$ 起跳的 $+A$ 阶跃与 $t = T$ 起跳的 $-A$ 阶跃之和：$$f(t) = A\\cdot 1(t) - A\\cdot 1(t - T) \\implies F(s) = \\frac{A}{s} - \\frac{A}{s}e^{-Ts} = \\frac{A(1 - e^{-Ts})}{s}$$<p><strong>(d) 拐点跳变与斜率增量叠加法（6 项叠加）：</strong></p><ol><li>写出各段解析式：$f(t) = \\begin{cases} 1 + \\frac{1}{T}t, & 0 \\le t \\lt T \\\\ -\\frac{1}{T}(t - T), & T \\le t \\lt 2T \\\\ 0, & t \\ge 2T \\end{cases}$</li><li>逐拐点统计“函数值跳变 $\\Delta f$”与“斜率跳变 $\\Delta k$”：<ul><li>$t = 0$：值由 $0 \\to 1$（$+1\\cdot 1(t)$），斜率由 $0 \\to +\\frac{1}{T}$（$+\\frac{1}{T}t\\cdot 1(t)$）；</li><li>$t = T$：值由 $2 \\to 0$（$-2\\cdot 1(t - T)$），斜率由 $+\\frac{1}{T} \\to -\\frac{1}{T}$（$-\\frac{2}{T}(t - T)\\cdot 1(t - T)$）；</li><li>$t = 2T$：值由 $-1 \\to 0$（$+1\\cdot 1(t - 2T)$），斜率由 $-\\frac{1}{T} \\to 0$（$+\\frac{1}{T}(t - 2T)\\cdot 1(t - 2T)$）。</li></ul></li><li>逐项套用时移定理 $\\mathcal{L}[g(t - \\tau)1(t - \\tau)] = e^{-\\tau s}G(s)$ 并提取公因式：$$F(s) = \\left(\\frac{1}{s} + \\frac{1}{Ts^2}\\right)\\big(1 - 2e^{-Ts} + e^{-2Ts}\\big) = \\frac{(Ts + 1)(1 - e^{-Ts})^2}{Ts^2}$$</li></ol></div></details>",
        "noteHtml": "<p><strong>高频扣分坑</strong>：在 (d) 中 $t = T$ 处的斜率变化是从 $+\\frac{1}{T}$ 变为 $-\\frac{1}{T}$，增量是 $-\\frac{2}{T}$ 而非 $-\\frac{1}{T}$！用“值跳变 + 斜率跳变”核对终点（$t \\ge 2T$ 时常数项和斜率项系数之和均须清零：$1 - 2 + 1 = 0$、$\\frac{1}{T} - \\frac{2}{T} + \\frac{1}{T} = 0$），可 5 秒自检是否漏项。</p>"
      },
      {
        "id": "hw-2-5",
        "pageLabel": "题 2-5",
        "title": "2-5（1–4）时延与相移正弦信号的拉普拉斯变换（图 2-27）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/2-5_原题图.png",
            "cap": "题 2-5 原图（2-5_原题图）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>求图 2-27 中四个正弦类信号 $f_1(t), f_2(t), f_3(t), f_4(t)$ 的拉普拉斯变换：</p><ol><li>$f_1(t) = \\sin(\\omega t)\\cdot 1(t)$（图 a）</li><li>$f_2(t) = \\sin[\\omega(t - t_0)]\\cdot 1(t - t_0)$（图 b）</li><li>$f_3(t) = \\sin[\\omega(t + t_0)]\\cdot 1(t)$（图 c）</li><li>$f_4(t) = \\sin(\\omega t)\\cdot 1(t - t_0)$（图 d）</li></ol></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ol><li>$F_1(s) = \\dfrac{\\omega}{s^2 + \\omega^2}$</li><li>$F_2(s) = e^{-t_0 s}\\dfrac{\\omega}{s^2 + \\omega^2}$</li><li>$F_3(s) = \\dfrac{\\omega\\cos(\\omega t_0) + s\\sin(\\omega t_0)}{s^2 + \\omega^2}$</li><li>$F_4(s) = e^{-t_0 s}\\dfrac{\\omega\\cos(\\omega t_0) + s\\sin(\\omega t_0)}{s^2 + \\omega^2}$</li></ol></div><ol><li><strong>$f_1(t)$</strong>：基本正弦信号，$F_1(s) = \\dfrac{\\omega}{s^2 + \\omega^2}$。</li><li><strong>$f_2(t) = f_1(t - t_0)$</strong>：整个因果波形连同自变量整体右移 $t_0$，直接套用时移定理得 $F_2(s) = e^{-t_0 s}F_1(s) = e^{-t_0 s}\\dfrac{\\omega}{s^2 + \\omega^2}$。</li><li><strong>$f_3(t)$</strong>：在 $t = 0$ 处截断的超前相移正弦（注意不可套用 $e^{+t_0 s}$！），用和角公式展开：$$f_3(t) = \\big[\\sin(\\omega t)\\cos(\\omega t_0) + \\cos(\\omega t)\\sin(\\omega t_0)\\big]\\cdot 1(t)$$\n$$F_3(s) = \\frac{\\omega\\cos(\\omega t_0) + s\\sin(\\omega t_0)}{s^2 + \\omega^2}$$</li><li><strong>$f_4(t)$</strong>：正弦波在 $t = t_0$ 时刻才接通，接通瞬间幅值已跳变至 $\\sin(\\omega t_0)$，故并非 $f_1(t - t_0)$，而是 $f_3(t - t_0)$！将自变量凑成 $(t - t_0)$：$$f_4(t) = \\sin\\big[\\omega(t - t_0) + \\omega t_0\\big]\\cdot 1(t - t_0) = f_3(t - t_0)$$对其应用时移定理，得 $F_4(s) = e^{-t_0 s}F_3(s) = e^{-t_0 s}\\dfrac{\\omega\\cos(\\omega t_0) + s\\sin(\\omega t_0)}{s^2 + \\omega^2}$。</li></ol></div></details>",
        "noteHtml": "<p><strong>必考双坑</strong>：① 对 $f_3(t)$ <strong>严禁</strong>写成 $e^{+t_0 s}F_1(s)$——单边拉氏变换截掉了 $t \\lt 0$ 区间（图 c 虚线部分），左移截断不满足时移定理；② 对 $f_4(t) = \\sin(\\omega t)1(t - t_0)$，<strong>必须先凑出 $(t - t_0)$</strong> 再套 $e^{-t_0 s}$，绝不能直接套成 $e^{-t_0 s}F_1(s)$。</p>"
      },
      {
        "id": "hw-2-8",
        "pageLabel": "题 2-8",
        "title": "2-8 证明周期函数的拉普拉斯变换公式",
        "level": "key",
        "levelText": "老师布置",
        "images": [],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>设函数 $f(t)$ 在 $t \\ge 0$ 上是以 $T \\gt 0$ 为周期的周期函数，即对一切 $t \\ge 0$ 有 $f(t + T) = f(t)$，且在一个周期 $[0, T]$ 内分段连续。试证明其拉普拉斯变换为：</p>$$F(s) = \\mathcal{L}[f(t)] = \\frac{1}{1 - e^{-sT}}\\int_0^T f(t)e^{-st}\\,\\mathrm{d}t \\qquad (\\operatorname{Re} s \\gt 0)$$</div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><p>由拉普拉斯变换定义将 $[0, \\infty)$ 分拆为 $[0, T]$ 与 $[T, \\infty)$，对后一积分作代换 $t = \\tau + T$ 并利用周期性 $f(\\tau + T) = f(\\tau)$ 得 $F(s) = \\int_0^T f(t)e^{-st}\\,\\mathrm{d}t + e^{-sT}F(s)$，在 $\\operatorname{Re} s \\gt 0$ 下移项整理即证毕。</p></div><p><strong>证法一（首周期分拆 + 变量代换法，最简洁）：</strong></p><ol><li>由单边拉氏变换定义（设 $\\operatorname{Re} s \\gt 0$ 以保证积分绝对收敛）：$$F(s) = \\int_0^\\infty f(t)e^{-st}\\,\\mathrm{d}t = \\int_0^T f(t)e^{-st}\\,\\mathrm{d}t + \\int_T^\\infty f(t)e^{-st}\\,\\mathrm{d}t$$</li><li>在第二项积分中令 $\\tau = t - T$（即 $t = \\tau + T,\\ \\mathrm{d}t = \\mathrm{d}\\tau$，积分限变为 $0 \\to \\infty$），利用周期性 $f(\\tau + T) = f(\\tau)$：$$\\int_T^\\infty f(t)e^{-st}\\,\\mathrm{d}t = \\int_0^\\infty f(\\tau + T)e^{-s(\\tau + T)}\\,\\mathrm{d}\\tau = e^{-sT}\\int_0^\\infty f(\\tau)e^{-s\\tau}\\,\\mathrm{d}\\tau = e^{-sT}F(s)$$</li><li>代回原式得 $F(s) = \\int_0^T f(t)e^{-st}\\,\\mathrm{d}t + e^{-sT}F(s)$，因 $\\operatorname{Re} s \\gt 0 \\implies |e^{-sT}| \\lt 1 \\implies 1 - e^{-sT} \\neq 0$，移项即得：$$F(s) = \\frac{1}{1 - e^{-sT}}\\int_0^T f(t)e^{-st}\\,\\mathrm{d}t \\qquad \\text{（证毕）}$$</li></ol><p><strong>证法二（无穷几何级数法）：</strong> 将积分拆为 $\\sum_{n=0}^\\infty \\int_{nT}^{(n+1)T} f(t)e^{-st}\\,\\mathrm{d}t = \\left(\\sum_{n=0}^\\infty e^{-nsT}\\right)\\int_0^T f(\\tau)e^{-s\\tau}\\,\\mathrm{d}\\tau$，在 $\\operatorname{Re} s \\gt 0$ 时公比 $|e^{-sT}| \\lt 1$，级数求和即为 $\\dfrac{1}{1 - e^{-sT}}$。</p></div></details>",
        "noteHtml": "<p><strong>严谨性提示</strong>：证明时务必注明收敛条件 $\\operatorname{Re} s \\gt 0$（确保 $|e^{-sT}| \\lt 1$ 且 $F(s)$ 有限，才可以移项消去 $e^{-sT}F(s)$）。</p>"
      },
      {
        "id": "hw-2-13",
        "pageLabel": "题 2-13",
        "title": "2-13（a, c, e）无源 RLC 电路的传递函数（图 2-28）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/2-13_ace_原题图.png",
            "cap": "题 2-13 原图（2-13_ace_原题图）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>求图 2-28 中 (a)、(c)、(e) 三个无源网络在零初始条件下的传递函数 $G(s) = \\dfrac{U_o(s)}{U_i(s)}$（输出端空载）。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>(a)</strong> $\\dfrac{U_o(s)}{U_i(s)} = \\dfrac{1}{LCs^2 + RCs + 1}$</li><li><strong>(c)</strong> $\\dfrac{U_o(s)}{U_i(s)} = \\dfrac{R_1 R_2 C_1 C_2 s^2 + C_1(R_1 + R_2)s + 1}{R_1 R_2 C_1 C_2 s^2 + \\big[C_1(R_1 + R_2) + R_1 C_2\\big]s + 1}$</li><li><strong>(e)</strong> $\\dfrac{U_o(s)}{U_i(s)} = \\dfrac{1 + LC_3 s^2}{LR(C_1 C_2 + C_1 C_3 + C_2 C_3)s^3 + L(C_2 + C_3)s^2 + R(C_1 + C_2)s + 1}$（<strong>纠错：官方 PDF 分子误为中间节点传函分子</strong>）</li></ul></div><p>统一采用 $s$ 域复阻抗法：$Z_R = R,\\ Z_L = Ls,\\ Z_C = \\dfrac{1}{Cs}$（导纳 $Y_C = Cs,\\ Y_L = \\dfrac{1}{Ls}$）。</p><p><strong>(a) 串联 RLC 分压：</strong></p>$$\\frac{U_o(s)}{U_i(s)} = \\frac{\\frac{1}{Cs}}{Ls + R + \\frac{1}{Cs}} = \\frac{1}{LCs^2 + RCs + 1}$$<p><strong>(c) 桥 T 型 RC 网络（节点电压法）：</strong></p>设 $R_1, R_2, C_2$ 的公共中间节点电压为 $U_m(s)$，分别对输出节点 $U_o$ 与中间节点 $U_m$ 列 KCL：$$\\begin{cases} \\dfrac{U_m - U_o}{R_2} + C_1 s(U_i - U_o) = 0 \\\\[6pt] \\dfrac{U_i - U_m}{R_1} = C_2 s U_m + \\dfrac{U_m - U_o}{R_2} \\end{cases}$$由第 1 式解出 $U_m = (1 + R_2 C_1 s)U_o - R_2 C_1 s U_i$，代入第 2 式 $(R_1 R_2 C_2 s + R_1 + R_2)U_m = R_2 U_i + R_1 U_o$，整理合并 $U_o$ 与 $U_i$ 系数得：$$\\frac{U_o(s)}{U_i(s)} = \\frac{R_1 R_2 C_1 C_2 s^2 + C_1(R_1 + R_2)s + 1}{R_1 R_2 C_1 C_2 s^2 + \\big[C_1(R_1 + R_2) + R_1 C_2\\big]s + 1}$$<p><strong>(e) 三阶无源网络（从输出反推法）：</strong></p><ol><li>设电阻 $R$ 右侧、对地电容 $C_1$ 上端中间节点为 $U_m(s)$。$L$ 与 $C_3$ 并联支路的导纳与阻抗为：$$Y_{LC} = \\frac{1}{Ls} + C_3 s = \\frac{1 + LC_3 s^2}{Ls}, \\qquad Z_{LC} = \\frac{Ls}{1 + LC_3 s^2}$$</li><li>对输出节点 $U_o$ 列 KCL（流过 $L\\parallel C_3$ 的电流全部流经 $C_2$）：$$\\frac{U_m - U_o}{Z_{LC}} = C_2 s U_o \\implies U_m = \\left(1 + \\frac{LC_2 s^2}{1 + LC_3 s^2}\\right)U_o = \\frac{1 + L(C_2 + C_3)s^2}{1 + LC_3 s^2}U_o$$</li><li>对中间节点 $U_m$ 列 KCL（来自 $R$ 的电流等于流经 $C_1$ 与 $C_2$ 电流之和）：$$\\frac{U_i - U_m}{R} = C_1 s U_m + C_2 s U_o \\implies U_i = (1 + RC_1 s)U_m + RC_2 s U_o$$</li><li>将 $U_m$ 代入并两边同乘 $(1 + LC_3 s^2)$ 整理即得：$$\\frac{U_o(s)}{U_i(s)} = \\frac{1 + LC_3 s^2}{LR(C_1 C_2 + C_1 C_3 + C_2 C_3)s^3 + L(C_2 + C_3)s^2 + R(C_1 + C_2)s + 1}$$</li></ol></div></details>",
        "noteHtml": "<p><strong>官方 PDF 重大勘误（第 4 页 2-13e）</strong>：官方参考答案将 2-13(e) 的分子误写为 $L(C_2 + C_3)s^2 + 1$——那实际上是<strong>中间节点电压</strong>传递函数 $\\frac{U_m(s)}{U_i(s)}$ 的分子！由物理陷波特性检验：当 $s = j/\\sqrt{LC_3}$ 时并联 $L\\parallel C_3$ 谐振呈开路，输出 $U_o$ 必为零，因此分子必须含因子 $(1 + LC_3 s^2)$；另令 $s = 0$（电感短路、电容开路），三题直流增益均为 $1$，快速自检全部通过。</p>"
      },
      {
        "id": "hw-2-18",
        "pageLabel": "题 2-18",
        "title": "2-18 汽车 1/4 悬架两自由度力学模型（图 2-32）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/2-18_原题图.png",
            "cap": "题 2-18 原图（2-18_原题图）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>图 2-32 为汽车在凹凸不平路面上行驶时承载系统的简化力学模型，路面高低起伏 $x_i(t)$ 为输入激励。图中 $m_1$ 为汽车车身（簧载）质量，向上位移 $x_o(t)$；$m_2$ 为车轮（非簧载）质量；$f$ 为减振器阻尼系数；$k_1$ 为悬架弹簧刚度；$k_2$ 为轮胎刚度；$F_2(t)$ 为路面经轮胎作用于车轮的弹性力。试建立系统微分方程，并求传递函数 $\\dfrac{X_o(s)}{X_i(s)}$ 与 $\\dfrac{F_2(s)}{X_i(s)}$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><p>记公共四阶分母 $D(s) = m_1 m_2 s^4 + (m_1 + m_2)f s^3 + \\big[(m_1 + m_2)k_1 + m_1 k_2\\big]s^2 + k_2 f s + k_1 k_2$，则：</p>$$\\frac{X_o(s)}{X_i(s)} = \\frac{k_2(fs + k_1)}{D(s)}, \\qquad \\frac{F_2(s)}{X_i(s)} = \\frac{k_2 s^2\\big[m_1 m_2 s^2 + (m_1 + m_2)fs + (m_1 + m_2)k_1\\big]}{D(s)}$$</div><ol><li><strong>选坐标系与列动力学微分方程</strong>：以静平衡位置为位移零点（重力与静变形抵消），统一取竖直向上为正，设车轮 $m_2$ 的向上位移为 $x_1(t)$：$$\\begin{cases} m_1\\ddot{x}_o + f(\\dot{x}_o - \\dot{x}_1) + k_1(x_o - x_1) = 0 \\\\ m_2\\ddot{x}_1 + f(\\dot{x}_1 - \\dot{x}_o) + k_1(x_1 - x_o) + k_2(x_1 - x_i) = 0 \\\\ F_2(t) = k_2\\big[x_i(t) - x_1(t)\\big] \\end{cases}$$</li><li><strong>零初始条件取拉氏变换</strong>：$$\\begin{cases} (m_1 s^2 + fs + k_1)X_o(s) - (fs + k_1)X_1(s) = 0 \\\\ -(fs + k_1)X_o(s) + (m_2 s^2 + fs + k_1 + k_2)X_1(s) = k_2 X_i(s) \\\\ F_2(s) = k_2\\big[X_i(s) - X_1(s)\\big] \\end{cases}$$</li><li><strong>消元求 $\\dfrac{X_o(s)}{X_i(s)}$</strong>：由第 1 式得 $X_1 = \\dfrac{m_1 s^2 + fs + k_1}{fs + k_1}X_o$，代入第 2 式并展开（注意 $(fs + k_1)^2$ 正负抵消）：$$\\big[(m_2 s^2 + k_2)(m_1 s^2 + fs + k_1) + m_1 s^2(fs + k_1)\\big]X_o = k_2(fs + k_1)X_i$$整理分母得 $D(s) = m_1 m_2 s^4 + (m_1 + m_2)fs^3 + \\big[(m_1 + m_2)k_1 + m_1 k_2\\big]s^2 + k_2 fs + k_1 k_2$，从而 $\\dfrac{X_o(s)}{X_i(s)} = \\dfrac{k_2(fs + k_1)}{D(s)}$。</li><li><strong>求轮胎动载荷传函 $\\dfrac{F_2(s)}{X_i(s)}$</strong>：将 $X_1 = \\dfrac{k_2(m_1 s^2 + fs + k_1)}{D(s)}X_i$ 代入 $F_2 = k_2(X_i - X_1)$：$$\\frac{F_2(s)}{X_i(s)} = k_2\\cdot\\frac{D(s) - k_2(m_1 s^2 + fs + k_1)}{D(s)} = \\frac{k_2 s^2\\big[m_1 m_2 s^2 + (m_1 + m_2)fs + (m_1 + m_2)k_1\\big]}{D(s)}$$</li></ol></div></details>",
        "noteHtml": "<p><strong>5 秒物理检验</strong>：① 令 $s = 0$，路面缓慢抬升单位高度时车身同步抬升，$\\frac{X_o}{X_i}\\big|_{s=0} = \\frac{k_1 k_2}{k_1 k_2} = 1$；② 静态位移增量下整车无加速度，轮胎动载荷增量必为零，$\\frac{F_2}{X_i}\\big|_{s=0} = 0$（分子含因子 $s^2$，因为 $F_2 = m_1\\ddot{x}_o + m_2\\ddot{x}_1$ 是两质量总惯性力之和！用此恒等式 $F_2(s) = s^2(m_1 X_o + m_2 X_1)$ 可极速验算分子）。</p>"
      },
      {
        "id": "hw-2-19",
        "pageLabel": "题 2-19",
        "title": "2-19 冷连轧机三自由度动力学模型（图 2-33）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/2-19_原题图.png",
            "cap": "题 2-19 原图（2-19_原题图）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>冷连轧机机座及辊系可简化为图 2-33 所示的三自由度质量—弹簧—阻尼系统。其中 $m_0, m_1, m_2$ 分别为机架上部（含上部立柱、横梁、液压活塞等）、上支撑辊和上工作辊、整个机架下辊系的等效质量；$x_0, x_1, x_2$ 分别为三者质心向上位移；$f_0, f_1$ 为上、下机架等效阻尼；$k_0, k_1$ 为上、下机架等效刚度；液压缸有效面积为 $A$，轧制力为 $F_w$，出口带材厚度为 $h$（入口为 $H$）。试求以液压压力 $p_L$ 为输入，分别以 $x_0, x_1, x_2$ 为输出的动力学模型。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>$$\\begin{cases} m_0\\ddot{x}_0 + f_0\\dot{x}_0 + k_0 x_0 = A p_L \\\\ m_1\\ddot{x}_1 = -A p_L + F_w \\\\ m_2\\ddot{x}_2 + f_1\\dot{x}_2 + k_1 x_2 = -F_w \\\\ h = h_0 + x_1 - x_2 \\quad (\\text{增量形式：}\\Delta h = x_1 - x_2) \\end{cases}$$<p>零初始条件 $s$ 域输入—输出模型：</p>$$X_0(s) = \\frac{A}{m_0 s^2 + f_0 s + k_0}P_L(s), \\quad X_1(s) = \\frac{-A P_L(s) + F_w(s)}{m_1 s^2}, \\quad X_2(s) = \\frac{-F_w(s)}{m_2 s^2 + f_1 s + k_1}$$</div><ol><li><strong>坐标系约定</strong>：以静平衡工作点为位移零点，三质心位移 $x_0, x_1, x_2$ 均取<strong>竖直向上为正</strong>，对应出口带材初始厚度为 $h_0$。</li><li><strong>隔离机架上部 $m_0$（含液压活塞）</strong>：受液压缸油压向上的推力 $+A p_L$，以及顶部等效弹簧恢复力 $-k_0 x_0$ 与阻尼力 $-f_0\\dot{x}_0$：$$m_0\\ddot{x}_0 + f_0\\dot{x}_0 + k_0 x_0 = A p_L$$</li><li><strong>隔离上辊系 $m_1$（含液压缸筒下端）</strong>：油压向下压上辊系产生力 $-A p_L$，轧件反作用轧制力向上顶起上辊系产生力 $+F_w$：$$m_1\\ddot{x}_1 = -A p_L + F_w$$</li><li><strong>隔离下辊系 $m_2$</strong>：轧制力向下压下辊系产生力 $-F_w$，底部等效弹簧与阻尼产生恢复力 $-k_1 x_2 - f_1\\dot{x}_2$：$$m_2\\ddot{x}_2 + f_1\\dot{x}_2 + k_1 x_2 = -F_w$$</li><li><strong>辊缝几何关系</strong>：上辊上移 $x_1$ 使出口增厚，下辊上移 $x_2$ 使出口减薄，故带材出口厚度 $h = h_0 + x_1 - x_2$（增量关系 $\\Delta h = x_1 - x_2$）。</li></ol></div></details>",
        "noteHtml": "<p><strong>官方 PDF 两处勘误（第 4 页）</strong>：① 原答案第 1 行把阻尼力误印为 $f_0\\ddot{x}_0$（二阶导数笔误），正确必须是一阶导数 <strong>$f_0\\dot{x}_0$</strong>；② 原答案末行直接写 $x_1 - x_2 = h$ 混淆了绝对厚度与增量，由于 $x_1, x_2$ 为相对静平衡位置的位移增量，绝对厚度应为 $h = h_0 + x_1 - x_2$，或注明 $\\Delta h = x_1 - x_2$。</p>"
      },
      {
        "id": "hw-2-20",
        "pageLabel": "题 2-20",
        "title": "2-20 电磁执行器机电控制系统传递函数（图 2-34）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/2-20_原题图.png",
            "cap": "题 2-20 原图（2-20_原题图）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>图 2-34 为一机电控制系统，$u_i$ 为输入电压，$x_0$ 为质量块 $m$ 向左的输出位移，$R$ 和 $L$ 为铁心线圈的电阻与电感。功率放大器为理想放大器（放大倍数 $k$，即 $u_1 = k u_i$），线圈在磁场中产生电磁力 $F_e = k_3 i$，同时铁心运动在线圈中产生反电动势 $e_b = k_2 \\dot{x}_0$；质量块连接刚度 $k_1$ 的弹簧与阻尼系数 $f$ 的阻尼器。试求系统传递函数 $\\dfrac{X_0(s)}{U_i(s)}$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>$$\\frac{X_0(s)}{U_i(s)} = \\frac{k k_3}{L m s^3 + (mR + Lf)s^2 + (L k_1 + fR + k_2 k_3)s + R k_1}$$</div><ol><li><strong>列写三个机电耦合原始方程</strong>：<ul><li>功率放大器：$u_1(t) = k u_i(t)$；</li><li>电磁线圈电压回路（基尔霍夫电压定律，含运动反电动势）：$L\\dfrac{\\mathrm{d}i}{\\mathrm{d}t} + R i + k_2\\dot{x}_0 = u_1(t)$；</li><li>机械质量—弹簧—阻尼动力学方程（向左为正）：$m\\ddot{x}_0 + f\\dot{x}_0 + k_1 x_0 = k_3 i(t)$。</li></ul></li><li><strong>零初始条件拉普拉斯变换</strong>：$$\\begin{cases} U_1(s) = k U_i(s) \\\\ (Ls + R)I(s) + k_2 s X_0(s) = U_1(s) \\\\ (ms^2 + fs + k_1)X_0(s) = k_3 I(s) \\end{cases}$$</li><li><strong>消去中间变量 $I(s)$ 与 $U_1(s)$</strong>：由第 3 式得 $I(s) = \\dfrac{ms^2 + fs + k_1}{k_3}X_0(s)$，代入第 2 式：$$\\left[\\frac{(Ls + R)(ms^2 + fs + k_1)}{k_3} + k_2 s\\right]X_0(s) = k U_i(s)$$通分展开即得三阶传递函数：$$\\frac{X_0(s)}{U_i(s)} = \\frac{k k_3}{L m s^3 + (mR + Lf)s^2 + (L k_1 + fR + k_2 k_3)s + R k_1}$$</li></ol></div></details>",
        "noteHtml": "<p><strong>最致命丢分点</strong>：漏写反电动势 $k_2\\dot{x}_0$！反电动势构成天然的<strong>速度负反馈</strong>，其物理效果是在分母一次项中增加机电等效阻尼项 $+k_2 k_3$。另可用 $s = 0$ 静态检验：直流输入时电感短路、速度为零，$i = k u_i / R$，电磁力 $k_3 i$ 全部由弹簧 $k_1$ 平衡，得 $x_0 / u_i = k k_3 / (R k_1)$，与结果完全吻合。</p>"
      },
      {
        "id": "hw-2-22",
        "pageLabel": "题 2-22",
        "title": "2-22 画图 2-31 与图 2-35(b) 的函数框图并求传递函数（对照图 2-36）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/2-22_两幅原题图.png",
            "cap": "题 2-22 原图（2-22_两幅原题图）"
          },
          {
            "src": "../作业/配图/2-22_教材等效框图.png",
            "cap": "题 2-22 原图（2-22_教材等效框图）"
          },
          {
            "src": "../作业/配图/2-22_a_解答框图.png",
            "cap": "题 2-22 原图（2-22_a_解答框图）"
          },
          {
            "src": "../作业/配图/2-22_b_解答框图.png",
            "cap": "题 2-22 原图（2-22_b_解答框图）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>画出图 2-31（单质量块经弹簧 $k_2$ 接无质量输出节点 $x_o$ 再经 $k_1\\parallel f$ 接地，输入外力 $F_i$）与图 2-35(b)（输入位移 $x_i$ 经 $f_1\\parallel k_1$ 到输出端 $x_o$，再经串联 $f_2$ 与 $k_2$ 接地）的函数框图，分别与图 2-36(a)、图 2-36(b) 进行比较，并求出传递函数。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>图 2-31（对照图 2-36a，两者框图与传函完全一致）</strong>：$$\\frac{X_o(s)}{F_i(s)} = \\frac{k_2}{mfs^3 + m(k_1 + k_2)s^2 + k_2 fs + k_1 k_2}$$<em>（重大纠错：官方 PDF 第 5 页框图与传函均错误！）</em></li><li><strong>图 2-35(b)（对照图 2-36b，两者框图与传函完全一致）</strong>：$$\\frac{X_o(s)}{X_i(s)} = \\frac{f_1 f_2 s^2 + (k_2 f_1 + k_1 f_2)s + k_1 k_2}{f_1 f_2 s^2 + (k_2 f_1 + k_1 f_2 + k_2 f_2)s + k_1 k_2}$$</li></ul></div><p><strong>一、图 2-31（单质量 + 无质量节点）：</strong></p><ol><li>统一向左为正，设质量块 $m$ 位移为 $x(t)$，弹簧 $k_2$ 内部传力为 $F(t)$。分别隔离质量块 $m$、弹簧 $k_2$ 与无质量连接点 $x_o$，转 $s$ 域得三条因果方程：$$X(s) = \\frac{1}{ms^2}\\big[F_i(s) - F(s)\\big], \\qquad F(s) = k_2\\big[X(s) - X_o(s)\\big], \\qquad X_o(s) = \\frac{1}{k_1 + fs}F(s)$$</li><li>按三条因果方程顺次连线即得配图 <code>2-22_a_解答框图.png</code>，与教材<strong>图 2-36(a) 完全一致</strong>（含内环 $X_o$ 反馈到 $k_2$ 前端、外环 $F$ 反馈到 $1/(ms^2)$ 前端）。</li><li>化简求传递函数：先求内闭环 $\\dfrac{F(s)}{X(s)} = \\dfrac{k_2}{1 + \\frac{k_2}{k_1 + fs}} = \\dfrac{k_2(k_1 + fs)}{k_1 + k_2 + fs}$，再闭合外环得：$$\\frac{F(s)}{F_i(s)} = \\frac{\\frac{1}{ms^2}\\cdot\\frac{k_2(k_1 + fs)}{k_1 + k_2 + fs}}{1 + \\frac{1}{ms^2}\\cdot\\frac{k_2(k_1 + fs)}{k_1 + k_2 + fs}} = \\frac{k_2(k_1 + fs)}{mfs^3 + m(k_1 + k_2)s^2 + k_2 fs + k_1 k_2}$$最后乘 $\\dfrac{1}{k_1 + fs}$ 即得 $\\dfrac{X_o(s)}{F_i(s)} = \\dfrac{k_2}{mfs^3 + m(k_1 + k_2)s^2 + k_2 fs + k_1 k_2}$。</li></ol><p><strong>二、图 2-35(b)（纯弹簧—阻尼串联多无质量节点）：</strong></p><ol><li>统一向下为正，设下方 $f_2$ 与 $k_2$ 之间的无质量连接点位移为 $x_1(t)$，串联传递力为 $F(t)$：$$F(s) = (k_1 + f_1 s)\\big[X_i(s) - X_o(s)\\big], \\qquad F(s) = f_2 s\\big[X_o(s) - X_1(s)\\big], \\qquad F(s) = k_2 X_1(s)$$</li><li>由后两式消去 $X_1 = F/k_2$ 得柔度关系：$$X_o(s) = \\left(\\frac{1}{k_2} + \\frac{1}{f_2 s}\\right)F(s) = \\frac{k_2 + f_2 s}{k_2 f_2 s}F(s)$$</li><li>按两条因果方程画框图即得配图 <code>2-22_b_解答框图.png</code>，与教材<strong>图 2-36(b) 完全一致</strong>（单位负反馈，开环传函 $G(s) = (k_1 + f_1 s)\\dfrac{k_2 + f_2 s}{k_2 f_2 s}$）。</li><li>直接套单位负反馈闭环公式 $\\dfrac{G(s)}{1 + G(s)}$：$$\\frac{X_o(s)}{X_i(s)} = \\frac{(k_1 + f_1 s)(k_2 + f_2 s)}{(k_1 + f_1 s)(k_2 + f_2 s) + k_2 f_2 s} = \\frac{f_1 f_2 s^2 + (k_2 f_1 + k_1 f_2)s + k_1 k_2}{f_1 f_2 s^2 + (k_2 f_1 + k_1 f_2 + k_2 f_2)s + k_1 k_2}$$</li></ol></div></details>",
        "noteHtml": "<p><strong>官方 PDF 重大勘误（第 5 页 2-22 图 2-31）</strong>：原参考答案把输出 $x_o$ 与质量块位移混在一起，绘出错误框图并给出错误传递函数 $\\frac{K_2+fs}{mfs^3+(K_1+K_2)s^2+2K_2fs+K_1K_2+2K_2^2}$（分母 $s^2$ 项甚至漏了质量 $m$，且 $s=0$ 静态增益变成 $\\frac{1}{k_1+2k_2}$ 违背物理事实！）。用 $s = 0$ 物理验算：图 2-31 静止时阻尼 $f$ 不受力，外力 $F_i$ 经 $k_2$ 全额传到 $k_1$ 上，故 $x_o/F_i = 1/k_1$；图 2-35(b) 极慢加载时下方阻尼 $f_2$ 阻力为零，上段不受力，故 $x_o/x_i = 1$。两式均与教材图 2-36(a)(b) 严丝合缝。</p>"
      }
    ]
  },
  {
    "id": "u-hw-ch3",
    "chapter": "hw",
    "isPractice": true,
    "shortTitle": "第三章作业（3-2 ～ 3-7）",
    "title": "第三章 时域分析 · 全部作业精解（6 题）",
    "pptLabel": "3-2、3-3、3-4、3-5(1–10)、3-6(1–4)、3-7(1–3) · 配教材原题图与非单位反馈/零超调深解",
    "replayLabel": "全题 SymPy 独立复核 + 官方参考答案勘误标注",
    "slides": [
      {
        "id": "hw-3-2",
        "pageLabel": "题 3-2",
        "title": "3-2 一阶温度计的动态上升时间与斜坡稳态误差",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/3-2_原题.png",
            "cap": "题 3-2 原图（3-2_原题）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>假设温度计可用传递函数 $G(s) = \\dfrac{1}{Ts + 1}$ 描述其特性。现用该温度计测量某容器中的水温，发现经 $1\\,\\text{min}$ 后才能指示出实际水温的 $96\\%$，问：</p><ol><li>该温度计的指示从实际水温的 $10\\%$ 变化到 $90\\%$ 所需的时间是多少？</li><li>如果给该容器加热，使容器内水温以 $0.1\\,{}^\\circ\\text{C/s}$ 的速度均匀上升，当定义误差 $e(t) = r(t) - c(t)$ 时，温度计的稳态指示误差有多大？</li></ol></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li>时间常数：$T = \\dfrac{60}{\\ln 25} \\approx 18.64\\,\\text{s}$（约 $0.3107\\,\\text{min}$）</li><li><strong>(1)</strong> 上升时间 $t_r = t_{90} - t_{10} = T\\ln 9 = 60\\cdot\\dfrac{\\ln 9}{\\ln 25} \\approx 40.96\\,\\text{s}$（约 $0.6826\\,\\text{min}$）</li><li><strong>(2)</strong> 稳态指示误差 $e_{ss} = 0.1\\,T \\approx 1.864\\,{}^\\circ\\text{C}$</li></ul></div><ol><li><strong>求一阶惯性时间常数 $T$（先统一时间单位为秒：$1\\,\\text{min} = 60\\,\\text{s}$）</strong>：<br>将温度计浸入恒定水温等效于施加阶跃输入，归一化单位阶跃响应为 $c(t) = 1 - e^{-t/T}$。由 $c(60) = 0.96$ 得：$$1 - e^{-60/T} = 0.96 \\implies e^{-60/T} = 0.04 = \\frac{1}{25} \\implies T = \\frac{60}{\\ln 25} \\approx 18.640\\,\\text{s}$$</li><li><strong>(1) 求 $10\\% \\to 90\\%$ 上升时间 $t_r$</strong>：<br>由 $1 - e^{-t_{10}/T} = 0.10 \\implies t_{10} = -T\\ln 0.9 \\approx 1.964\\,\\text{s}$；<br>由 $1 - e^{-t_{90}/T} = 0.90 \\implies t_{90} = -T\\ln 0.1 \\approx 42.920\\,\\text{s}$；<br>故所需时间为：$$t_r = t_{90} - t_{10} = T\\ln\\frac{0.9}{0.1} = T\\ln 9 \\approx 2.1972\\,T \\approx 40.96\\,\\text{s}\\ (\\approx 0.683\\,\\text{min})$$</li><li><strong>(2) 求斜坡输入下的稳态指示误差</strong>：<br>均匀升温输入 $r(t) = 0.1t\\ (t \\ge 0)$，其拉氏变换 $R(s) = \\dfrac{0.1}{s^2}$。误差传递函数：$$\\Phi_e(s) = \\frac{E(s)}{R(s)} = 1 - G(s) = 1 - \\frac{1}{Ts + 1} = \\frac{Ts}{Ts + 1}$$于是 $E(s) = \\dfrac{Ts}{Ts + 1}\\cdot\\dfrac{0.1}{s^2} = \\dfrac{0.1T}{s(Ts + 1)}$。因 $sE(s) = \\dfrac{0.1T}{Ts + 1}$ 的唯一极点 $s = -1/T \\lt 0$ 位于开左半平面，满足终值定理条件：$$e_{ss} = \\lim_{s\\to 0} sE(s) = \\lim_{s\\to 0} \\frac{0.1T}{Ts + 1} = 0.1\\,T \\approx 1.864\\,{}^\\circ\\text{C}$$</li></ol></div></details>",
        "noteHtml": "<p><strong>必防单位陷阱</strong>：题干给的响应时间是 $1\\,\\text{min}$，第 (2) 问升温速率给的是 $0.1\\,{}^\\circ\\text{C/s}$。若忘记把 $1\\,\\text{min}$ 换算为 $60\\,\\text{s}$ 而直接把 $T = 0.3107\\,\\text{min}$ 乘以 $0.1\\,{}^\\circ\\text{C/s}$，结果会小 60 倍！物理含义：一阶惯性系统跟踪斜坡信号时，稳态输出在时间上恒滞后输入一个时间常数 $T$，故滞后温差恰为 $v\\cdot T$。</p>"
      },
      {
        "id": "hw-3-3",
        "pageLabel": "题 3-3",
        "title": "3-3 由阶跃响应曲线求惯性环节传函及次切距证明（图 3-22）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/3-3_原题.png",
            "cap": "题 3-3 原图（3-3_原题）"
          },
          {
            "src": "../作业/配图/3-3_图3-22.png",
            "cap": "题 3-3 原图（3-3_图3-22）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>某惯性环节的单位阶跃响应如图 3-22 所示，已知响应曲线在 $t = 0$ 时的斜率 $\\dot{c}(0) = 0.5$，试确定该惯性环节的传递函数。若响应曲线上任取一点 $A$，通过 $A$ 点作切线 $AC$，试证明次切距等于惯性环节的时间常数，即 $BC = T$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li>惯性环节传递函数：$G(s) = \\dfrac{2}{4s + 1}$</li><li>次切距结论：对任意 $t_A \\ge 0$，$BC = t_C - t_A = \\dfrac{K - c(t_A)}{\\dot{c}(t_A)} = \\dfrac{Ke^{-t_A/T}}{\\frac{K}{T}e^{-t_A/T}} = T$，恒等于时间常数 $T$。</li></ul></div><ol><li><strong>求传递函数 $G(s)$</strong>：<br>设惯性环节传递函数为 $G(s) = \\dfrac{K}{Ts + 1}$，其单位阶跃响应及导数为：$$c(t) = K\\big(1 - e^{-t/T}\\big), \\qquad \\dot{c}(t) = \\frac{K}{T}e^{-t/T} \\quad (t \\ge 0)$$<ul><li>由图 3-22 读出稳态渐近值：$c(\\infty) = K = 2$；</li><li>由初始斜率条件：$\\dot{c}(0) = \\dfrac{K}{T} = 0.5 \\implies T = \\dfrac{2}{0.5} = 4\\,\\text{s}$。</li></ul>故传递函数为 $G(s) = \\dfrac{2}{4s + 1}$。</li><li><strong>证明任意点次切距 $BC = T$</strong>：<br>在响应曲线上任取一点 $A\\big(t_A,\\ c(t_A)\\big)$，其中 $c(t_A) = K(1 - e^{-t_A/T})$。过 $A$ 点作铅垂线交水平渐近线 $c = K$ 于点 $B(t_A, K)$；过 $A$ 点作曲线切线，斜率为：$$k_A = \\dot{c}(t_A) = \\frac{K}{T}e^{-t_A/T}$$切线方程为 $c - c(t_A) = \\dfrac{K}{T}e^{-t_A/T}(t - t_A)$。令切线与渐近线 $c = K$ 交于点 $C(t_C, K)$，代入 $c = K$：$$K - K\\big(1 - e^{-t_A/T}\\big) = \\frac{K}{T}e^{-t_A/T}(t_C - t_A) \\implies Ke^{-t_A/T} = \\frac{K}{T}e^{-t_A/T}(t_C - t_A)$$两边约去非零因子 $Ke^{-t_A/T}$ 即得：$$BC = t_C - t_A = T \\qquad \\text{（证毕）}$$</li></ol></div></details>",
        "noteHtml": "<p><strong>几何辨识要点</strong>：次切距恒为 $T$ 是实验辨识一阶惯性时间常数的核心性质——不仅在 $t = 0$ 处切线与稳态线交点的横坐标为 $T$，在曲线<strong>任意点 $A$</strong> 作切线截得稳态线的水平投影 $BC$ 均等于 $T$（且与静态增益 $K$ 无关）。注意图 3-22 稳态值是 $2$ 而非 $1$，计算 $T$ 时切勿误写成 $1 / 0.5 = 2$。</p>"
      },
      {
        "id": "hw-3-4",
        "pageLabel": "题 3-4",
        "title": "3-4 负反馈压缩一阶系统调整时间并保持总增益不变（图 3-23）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/3-4_原题.png",
            "cap": "题 3-4 原图（3-4_原题）"
          },
          {
            "src": "../作业/配图/3-4_图3-23.png",
            "cap": "题 3-4 原图（3-4_图3-23）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>系统传递函数 $G(s) = \\dfrac{10}{0.2s + 1}$，今欲采用如图 3-23 所示加负反馈（反馈系数 $K_h$）并在环外前端串联比例环节 $K_0$ 的办法，将调整时间 $t_s$ 减小为原来的 $0.1$ 倍，并保证总的放大倍数不变。试确定参数 $K_h$ 和 $K_0$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong>$$K_h = 0.9, \\qquad K_0 = 10$$</div><ol><li><strong>提取原开环系统参数</strong>：对于 $G(s) = \\dfrac{10}{0.2s + 1}$，原静态放大倍数 $K_{\\text{原}} = 10$，原时间常数 $T_{\\text{原}} = 0.2\\,\\text{s}$。</li><li><strong>求加负反馈与前级比例后的闭环传递函数</strong>（按图 3-23 结构）：$$\\Phi(s) = \\frac{C(s)}{R(s)} = K_0\\cdot\\frac{G(s)}{1 + K_h G(s)} = \\frac{10 K_0}{0.2s + 1 + 10 K_h} = \\frac{\\dfrac{10 K_0}{1 + 10 K_h}}{\\dfrac{0.2}{1 + 10 K_h}s + 1}$$</li><li><strong>由调整时间要求求 $K_h$</strong>：一阶系统调整时间 $t_s = -T\\ln\\Delta$（无论是 $\\Delta = 5\\%$ 的 $3T$ 还是 $\\Delta = 2\\%$ 的 $4T$）严格正比于时间常数 $T$，故要求 $t_{s,\\text{新}} = 0.1\\,t_{s,\\text{原}}$ 等价于 $T_{\\text{新}} = 0.1\\,T_{\\text{原}}$：$$\\frac{0.2}{1 + 10 K_h} = 0.1 \\times 0.2 \\implies 1 + 10 K_h = 10 \\implies K_h = 0.9$$</li><li><strong>由总放大倍数不变求 $K_0$</strong>：$$K_{\\text{新}} = \\frac{10 K_0}{1 + 10 K_h} = 10 \\implies \\frac{10 K_0}{10} = 10 \\implies K_0 = 10$$</li></ol></div></details>",
        "noteHtml": "<p><strong>核心物理结论</strong>：对一阶惯性环节施加纯比例负反馈，可将其时间常数压缩为原来的 $\\dfrac{1}{1 + K_h G(0)}$（响应加快 10 倍、带宽拓宽 10 倍），但闭环静态增益也会按相同比例衰减，必须用环外增益 $K_0 = 1 + K_h G(0) = 10$ 补回。注意<strong>$K_0$ 在反馈环之外</strong>，不改变闭环特征方程与时间常数！</p>"
      },
      {
        "id": "hw-3-5",
        "pageLabel": "题 3-5",
        "title": "3-5（1–10）非单位反馈二阶系统综合分析（图 3-24）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/3-5_原题_第76页.png",
            "cap": "题 3-5 原图（3-5_原题_第76页）"
          },
          {
            "src": "../作业/配图/3-5_原题_第77页.png",
            "cap": "题 3-5 原图（3-5_原题_第77页）"
          },
          {
            "src": "../作业/配图/3-5_图3-24.png",
            "cap": "题 3-5 原图（3-5_图3-24）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>某控制系统如图 3-24 所示（前向通道 $G(s) = \\dfrac{K}{4s(s + 4)}$，负反馈通道 $H(s) = 0.2$，比较点输出标为误差信号 $E(s) = R(s) - 0.2\\,C(s)$），已知 $K = 125$，试求：</p><ol><li>系统阶次，类型。</li><li>开环传递函数，开环放大倍数。</li><li>闭环传递函数，闭环零点、极点。</li><li>自然振荡频率 $\\omega_n$，阻尼比 $\\zeta$，阻尼振荡频率 $\\omega_d$。</li><li>调整时间 $t_s\\ (\\Delta = 2\\%)$，最大超调量 $\\sigma_p\\%$。</li><li>输入信号 $r(t) = 5$ 时，系统的输出终值 $c(\\infty)$、输出最大值 $c_{\\max}$。</li><li>系统的单位阶跃响应。</li><li>讨论系统单位阶跃响应出现超调、衰减振荡、无超调三种情况下的 $K$ 值。</li><li>静态误差系数 $K_p$、$K_v$、$K_a$。</li><li>系统对输入为 $r(t) = 5 + 2t + t^2$ 时的稳态误差。</li></ol></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ol><li><strong>阶次与类型</strong>：<strong>二阶系统</strong>，<strong>I 型系统</strong>。</li><li><strong>开环传函与开环增益</strong>：$G(s)H(s) = \\dfrac{25}{4s(s + 4)} = \\dfrac{25/16}{s(0.25s + 1)}$；开环放大倍数 $K_k = \\dfrac{25}{16} = 1.5625$。</li><li><strong>闭环传函与零极点</strong>：$\\Phi(s) = \\dfrac{125}{4s^2 + 16s + 25} = \\dfrac{31.25}{s^2 + 4s + 6.25}$；闭环<strong>无有限零点</strong>，闭环极点 $s_{1,2} = -2 \\pm j1.5$。</li><li><strong>二阶特征参数</strong>：$\\omega_n = 2.5\\,\\text{rad/s}$，$\\zeta = 0.8$，$\\omega_d = 1.5\\,\\text{rad/s}$。</li><li><strong>动态指标</strong>：$t_s(\\Delta = 2\\%) \\approx \\dfrac{4}{\\zeta\\omega_n} = 2\\,\\text{s}$；$\\sigma_p\\% = e^{-4\\pi/3}\\times 100\\% \\approx 1.52\\%$（约 $1.5\\%$）。</li><li><strong>$r(t) = 5$ 输出极值（非单位反馈！）</strong>：$c(\\infty) = 25$，$c_{\\max} = 25(1 + e^{-4\\pi/3}) \\approx 25.38$（若按 $\\sigma_p \\approx 1.5\\%$ 算得 $25.375$）。</li><li><strong>单位阶跃响应（稳态终值为 $5$！）</strong>：$c(t) = 5\\left[1 - e^{-2t}\\left(\\cos 1.5t + \\dfrac{4}{3}\\sin 1.5t\\right)\\right] = 5\\left[1 - \\dfrac{5}{3}e^{-2t}\\sin(1.5t + 36.87^\\circ)\\right]\\ (t \\ge 0)$。</li><li><strong>参数 $K$ 讨论</strong>：出现超调：$K \\gt 80$；出现衰减振荡：$K \\gt 80$；无超调：$0 \\lt K \\le 80$（$K = 80$ 临界阻尼，$0 \\lt K \\lt 80$ 过阻尼；$K \\le 0$ 不稳定/退化）。</li><li><strong>静态误差系数</strong>：$K_p = \\infty$，$K_v = \\dfrac{25}{16} = 1.5625\\,\\text{s}^{-1}$，$K_a = 0$。</li><li><strong>组合输入稳态误差</strong>：按图 3-24 比较点误差 $E(s) = R(s) - 0.2C(s)$，三项分量贡献分别为 $0$、$1.28$、$\\infty$，故总稳态误差 $e_{ss} = \\infty$。</li></ol></div><ol><li><strong>(1)(2) 开环模型、阶次与型别</strong>：<br>将 $K = 125$ 代入环路传递函数（<strong>必须包含反馈系数 $H = 0.2$！</strong>）：$$G_k(s) = G(s)H(s) = \\frac{125 \\times 0.2}{4s(s + 4)} = \\frac{25}{4s(s + 4)} = \\frac{\\frac{25}{16}}{s(0.25s + 1)}$$分母最高次幂为 $2$ $\\implies$ <strong>二阶系统</strong>；开环在原点有 $\\nu = 1$ 个积分极点 $\\implies$ <strong>I 型系统</strong>；化为时间常数（尾 1）标准型后分子常数即为开环放大倍数 $K_k = \\dfrac{25}{16} = 1.5625$。</li><li><strong>(3) 闭环传函与零极点</strong>：$$\\Phi(s) = \\frac{C(s)}{R(s)} = \\frac{G(s)}{1 + G(s)H(s)} = \\frac{\\frac{125}{4s(s + 4)}}{1 + \\frac{25}{4s(s + 4)}} = \\frac{125}{4s^2 + 16s + 25} = \\frac{31.25}{s^2 + 4s + 6.25} = 5\\cdot\\frac{6.25}{s^2 + 4s + 6.25}$$分子为常数，故<strong>无有限零点</strong>；解特征方程 $s^2 + 4s + 6.25 = 0$，得共轭复极点 $s_{1,2} = -2 \\pm j1.5$（均在开左半平面，闭环渐近稳定）。</li><li><strong>(4) 二阶参数</strong>：对照标准特征多项式 $s^2 + 2\\zeta\\omega_n s + \\omega_n^2$：$$\\omega_n = \\sqrt{6.25} = 2.5\\,\\text{rad/s}, \\qquad \\zeta = \\frac{4}{2\\omega_n} = 0.8, \\qquad \\omega_d = \\omega_n\\sqrt{1 - \\zeta^2} = 2.5 \\times 0.6 = 1.5\\,\\text{rad/s}$$</li><li><strong>(5) 动态指标</strong>：因闭环无零点且静态增益常数倍 $5$ 同时等比缩放 $c_{\\max}$ 与 $c(\\infty)$，相对超调量与调整时间公式仍直接适用：$$t_s(\\Delta = 2\\%) \\approx \\frac{4}{\\zeta\\omega_n} = \\frac{4}{0.8 \\times 2.5} = 2\\,\\text{s}$$\n$$\\sigma_p\\% = e^{-\\pi\\zeta / \\sqrt{1 - \\zeta^2}}\\times 100\\% = e^{-4\\pi / 3}\\times 100\\% \\approx 1.5165\\% \\approx 1.52\\%$$</li><li><strong>(6) $r(t) = 5\\cdot 1(t)$ 的终值与峰值</strong>：<br>系统闭环稳定，$sC(s) = s\\Phi(s)\\frac{5}{s} = 5\\Phi(s)$ 极点全在左半平面，由终值定理：$$c(\\infty) = \\lim_{s\\to 0} 5\\Phi(s) = 5 \\times \\frac{125}{25} = 25 \\quad \\Big(\\text{等价于 }0.2\\,c(\\infty) = r(\\infty) = 5 \\implies c(\\infty) = \\frac{5}{0.2} = 25\\Big)$$\n$$c_{\\max} = c(\\infty)(1 + \\sigma_p) = 25 \\times (1 + e^{-4\\pi/3}) \\approx 25.379 \\approx 25.38$$</li><li><strong>(7) 单位阶跃响应（$R(s) = 1/s$）</strong>：$$C(s) = \\frac{5 \\times 6.25}{s(s^2 + 4s + 6.25)} = 5\\left[\\frac{1}{s} - \\frac{s + 2}{(s + 2)^2 + 1.5^2} - \\frac{4}{3}\\cdot\\frac{1.5}{(s + 2)^2 + 1.5^2}\\right]$$取拉氏反变换（$t \\ge 0$）：$$c(t) = 5\\left[1 - e^{-2t}\\left(\\cos 1.5t + \\frac{4}{3}\\sin 1.5t\\right)\\right] = 5\\left[1 - \\frac{5}{3}e^{-2t}\\sin(1.5t + \\theta)\\right], \\quad \\theta = \\arccos 0.8 \\approx 36.87^\\circ$$</li><li><strong>(8) 一般 $K$ 下的阻尼形态</strong>：特征方程 $4s(s + 4) + 0.2K = 0 \\iff s^2 + 4s + \\dfrac{K}{20} = 0$，得 $\\omega_n = \\sqrt{K/20}$、$\\zeta = \\dfrac{2}{\\omega_n} = \\sqrt{\\dfrac{80}{K}}$（要求 $K \\gt 0$ 闭环才稳定）。<ul><li>$K \\gt 80 \\iff 0 \\lt \\zeta \\lt 1$（欠阻尼）：极点为 $-2 \\pm j\\sqrt{K/20 - 4}$，实部恒负且无闭环零点，响应<strong>既出现超调又呈衰减振荡</strong>（二者条件完全等价）；</li><li>$0 \\lt K \\le 80 \\iff \\zeta \\ge 1$（$K = 80$ 临界阻尼重实根 $-2$，$0 \\lt K \\lt 80$ 过阻尼两不等负实根）：响应单调递增趋于 $5$，<strong>无超调、无振荡</strong>；</li><li>因实部恒为 $-2$，有限正 $K$ 无法使 $\\zeta = 0$（不会等幅振荡）；若 $K \\le 0$ 则特征方程系数非正，系统不稳定或无输出。</li></ul></li><li><strong>(9)(10) 静态误差系数与组合输入稳态误差</strong>：<br>按图 3-24 比较点误差定义 $E(s) = R(s) - 0.2C(s) = \\dfrac{R(s)}{1 + G(s)H(s)}$：$$K_p = \\lim_{s\\to 0} G(s)H(s) = \\infty, \\qquad K_v = \\lim_{s\\to 0} sG(s)H(s) = \\frac{25}{16} = 1.5625\\,\\text{s}^{-1}, \\qquad K_a = \\lim_{s\\to 0} s^2 G(s)H(s) = 0$$对输入 $r(t) = 5 + 2t + t^2 = 5 + 2t + 2\\cdot\\left(\\dfrac{1}{2}t^2\\right)$（$R(s) = \\dfrac{5}{s} + \\dfrac{2}{s^2} + \\dfrac{2}{s^3}$），由叠加原理分别求稳态误差分量：$$e_{ss1} = \\frac{5}{1 + K_p} = 0, \\qquad e_{ss2} = \\frac{2}{K_v} = \\frac{2}{25/16} = \\frac{32}{25} = 1.28, \\qquad e_{ss3} = \\frac{2}{K_a} = \\infty$$总稳态误差 $e_{ss} = e_{ss1} + e_{ss2} + e_{ss3} = \\infty$（I 型系统无法跟踪加速度输入 $t^2$）。</li></ol></div></details>",
        "noteHtml": "<p><strong>非单位反馈四大致命坑（必背！）</strong>：① <strong>开环放大倍数 $K_k$</strong>：必须先乘 $H = 0.2$ 再化尾 1 标准型得 $25/16 = 1.5625$，切忌直接抄 $K = 125$ 或 $25/4 = 6.25$；② <strong>稳态终值放大 $1/H = 5$ 倍</strong>：第 (6) 问 $c(\\infty) = 5 / 0.2 = 25$（不是 $5$！），第 (7) 问单位阶跃终值是 $5$（不是 $1$！）；③ <strong>误差定义辨析</strong>：图 3-24 明确在比较点后标注 $E(s) = R(s) - 0.2C(s)$，故直接用 $1/[1+G(s)H(s)]$ 计算（若另求输出端相对希望输出 $C_r = R/0.2 = 5R$ 的误差 $e_{\\text{out}} = e/0.2 = 5e$，斜坡分量将变为 $5 \\times 1.28 = 6.4$，总误差含 $t^2$ 项仍为 $\\infty$）；④ <strong>抛物线系数</strong>：$t^2 = 2\\cdot(\\frac{1}{2}t^2)$ 对应 $R_3(s) = 2/s^3$，加速度幅值是 $2$ 而非 $1$。</p>"
      },
      {
        "id": "hw-3-6",
        "pageLabel": "题 3-6",
        "title": "3-6（1–4）二阶系统性能指标对应的 s 平面极点区域",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/3-6_原题.png",
            "cap": "题 3-6 原图（3-6_原题）"
          },
          {
            "src": "../作业/配图/3-6_极点区域.png",
            "cap": "题 3-6 原图（3-6_极点区域）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>试画出对应于下列每一个技术要求的二阶系统极点在 $s$ 平面上的区域（注：原题纸面勾选了 (2)(4)，此处完整给出全部 4 小题）：</p><ol><li>$\\zeta \\gt 0.707,\\quad \\omega_n \\gt 2\\,\\text{rad/s}$</li><li>$\\zeta \\le 0.5,\\quad 2\\,\\text{rad/s} \\le \\omega_n \\le 4\\,\\text{rad/s}$（原题重点勾）</li><li>$0 \\le \\zeta \\le 0.707,\\quad \\omega_n \\le 2\\,\\text{rad/s}$</li><li>$0.5 \\le \\zeta \\le 0.707,\\quad \\omega_n \\le 2\\,\\text{rad/s}$（原题重点勾）</li></ol></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><p>设欠阻尼/临界阻尼极点 $s_{1,2} = -\\zeta\\omega_n \\pm j\\omega_n\\sqrt{1 - \\zeta^2}$ 到原点距离为 $r = |s| = \\omega_n$，与<strong>负实轴</strong>夹角为 $\\theta = \\arccos\\zeta$（对应关系：$\\zeta = 0 \\leftrightarrow 90^\\circ$、$\\zeta = 0.5 \\leftrightarrow 60^\\circ$、$\\zeta = 0.707 \\approx \\frac{\\sqrt{2}}{2} \\leftrightarrow 45^\\circ$、$\\zeta = 1 \\leftrightarrow 0^\\circ$）：</p><ol><li><strong>(1)</strong> 左半平面内半径 $r = 2$ 圆<strong>外部</strong>、与负实轴夹角 $|\\theta| \\lt 45^\\circ$ 的<strong>开扇形无界区域</strong>（虚线边界，不含圆弧和 $\\pm 45^\\circ$ 射线；含负实轴 $(-\\infty, -2)$ 对应 $\\zeta = 1$；若含过阻尼 $\\zeta \\gt 1$，则两实极点分布在负实轴 $(-\\infty, 0)$ 上且满足 $\\sqrt{s_1 s_2} = \\omega_n \\gt 2$）。</li><li><strong>(2)</strong> 工程稳定前提下取 $0 \\le \\zeta \\le 0.5$，为左半平面内圆 $r = 2$ 与 $r = 4$ 之间、与负实轴夹角 $60^\\circ \\le \\theta \\le 90^\\circ$（距虚轴 $0^\\circ \\sim 30^\\circ$）的<strong>上下对称闭扇环</strong>（实线边界，含虚轴线段 $[\\pm 2j, \\pm 4j]$，见配图左）。</li><li><strong>(3)</strong> 左半平面内圆 $r \\le 2$ 内部、与负实轴夹角 $45^\\circ \\le \\theta \\le 90^\\circ$（距虚轴 $0^\\circ \\sim 45^\\circ$）的<strong>上下对称闭扇形</strong>（实线边界，含虚轴线段 $[-2j, 2j]$）。</li><li><strong>(4)</strong> 左半平面内圆 $r \\le 2$ 内部、与负实轴夹角 $45^\\circ \\le \\theta \\le 60^\\circ$ 的<strong>上下对称闭扇形</strong>（实线边界，原点处为空心点以保证 $\\omega_n \\gt 0$，见配图右）。</li></ol></div><ol><li><strong>建立极点极坐标几何映射</strong>：对 $0 \\le \\zeta \\le 1$ 的二阶特征根 $s_{1,2} = -\\sigma \\pm j\\omega_d = -\\zeta\\omega_n \\pm j\\omega_n\\sqrt{1 - \\zeta^2}$：<ul><li><strong>等 $\\omega_n$ 线</strong>：$|s| = \\sqrt{\\sigma^2 + \\omega_d^2} = \\omega_n$，即以原点为圆心、半径为 $\\omega_n$ 的左半圆弧；</li><li><strong>等 $\\zeta$ 线</strong>：$\\cos\\theta = \\dfrac{\\sigma}{|s|} = \\zeta$，即过原点且与<strong>负实轴</strong>夹角为 $\\theta = \\arccos\\zeta$ 的上下对称射线。$\\zeta$ 越大，射线越贴近负实轴（$\\theta$ 越小）。</li></ul></li><li><strong>逐题确定角度区间、半径区间与边界虚实</strong>：<ul><li>(1) 严格不等号 $\\gt$ 用<strong>虚线边界</strong>：$0.707 \\lt \\zeta \\le 1 \\iff 0^\\circ \\le \\theta \\lt 45^\\circ$，$r \\gt 2$；</li><li>(2) 非严格不等号 $\\le$ 用<strong>实线边界</strong>：$0 \\le \\zeta \\le 0.5 \\iff 60^\\circ \\le \\theta \\le 90^\\circ$，$2 \\le r \\le 4$；</li><li>(3) 全实线边界：$0 \\le \\zeta \\le 0.707 \\iff 45^\\circ \\le \\theta \\le 90^\\circ$，$r \\le 2$；</li><li>(4) 全实线边界（原点空心）：$0.5 \\le \\zeta \\le 0.707 \\iff 45^\\circ \\le \\theta \\le 60^\\circ$，$0 \\lt r \\le 2$。</li></ul></li></ol></div></details>",
        "noteHtml": "<p><strong>三个作图易扣分细节</strong>：① <strong>夹角基准轴</strong>：$\\theta = \\arccos\\zeta$ 是极点射线与<strong>负实轴</strong>的夹角（不是与虚轴的夹角！$\\zeta = 0.5$ 时距负实轴 $60^\\circ$、距虚轴 $30^\\circ$）；② <strong>边界虚实</strong>：严格不等号（$\\gt, \\lt$）必须画虚线，含等号（$\\ge, \\le$）画实线；③ <strong>(2) 中的负阻尼边界</strong>：工程题默认系统不发散即 $\\zeta \\ge 0$（仅画闭左半平面）；若数学上放开 $\\zeta \\lt 0$，则会越过虚轴覆盖右半平面 $2 \\le |s| \\le 4$。答题时注明“稳定/临界稳定前提下取 $\\zeta \\ge 0$”最严谨。</p>"
      },
      {
        "id": "hw-3-7",
        "pageLabel": "题 3-7",
        "title": "3-7（1–3）双积分无阻尼系统响应、PD 整定与两步阶跃零超调（图 3-25）",
        "level": "key",
        "levelText": "老师布置",
        "images": [
          {
            "src": "../作业/配图/3-7_原题.png",
            "cap": "题 3-7 原图（3-7_原题）"
          },
          {
            "src": "../作业/配图/3-7_图3-25.png",
            "cap": "题 3-7 原图（3-7_图3-25）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>设一单位负反馈系统如图 3-25a 所示（控制器 $G_c(s)$ 与被控对象 $\\dfrac{L}{Js^2}$ 串联）：</p><ol><li>当控制器 $G_c(s) = 1$ 时，求单位阶跃输入时系统的响应（初始条件为零），讨论 $L$ 和 $J$ 对响应的影响。</li><li>设 $G_c(s) = 1 + T_d s$，$L = 10$，$J = 1000$，为使系统为临界阻尼，求 $T_d$ 值。</li><li>现在要求得到一个没有超调的响应，输入函数形式如图 3-25b 所示（$t = 0$ 时阶跃至 $K$，$t = t_1$ 时再阶跃至 $1$），设 $G_c(s) = 1$，$L$ 和 $J$ 参数同前，求 $K$ 和 $t_1$。</li></ol></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ol><li><strong>(1)</strong> $c(t) = 1 - \\cos\\left(\\sqrt{\\dfrac{L}{J}}\\,t\\right)\\ (t \\ge 0)$；无阻尼等幅持续振荡，角频率 $\\omega_n = \\sqrt{L/J}$。增大 $L$ 或减小 $J$ 使振荡频率升高、周期缩短；减小 $L$ 或增大 $J$ 使频率降低、周期变长；二者均不改变振幅（恒在 $[0, 2]$ 间振荡）与 $\\zeta = 0$ 的性质。</li><li><strong>(2)</strong> $T_d = 2\\sqrt{\\dfrac{J}{L}} = 20\\,\\text{s}$。</li><li><strong>(3)</strong> $K = 0.5$，$t_1 = \\pi\\sqrt{\\dfrac{J}{L}} = 10\\pi \\approx 31.42\\,\\text{s}$（最短单调无超调解；通解 $t_1 = (2n + 1)\\cdot 10\\pi,\\ n = 0, 1, 2, \\dots$）。</li></ol></div><ol><li><strong>(1) 无阻尼单位阶跃响应与参数影响</strong>：<br>当 $G_c(s) = 1$ 时，闭环传递函数：$$\\Phi(s) = \\frac{\\frac{L}{Js^2}}{1 + \\frac{L}{Js^2}} = \\frac{L/J}{s^2 + L/J}$$输入 $R(s) = \\dfrac{1}{s}$，则 $C(s) = \\dfrac{L/J}{s(s^2 + L/J)} = \\dfrac{1}{s} - \\dfrac{s}{s^2 + L/J}$，取拉氏反变换得：$$c(t) = 1 - \\cos\\left(\\sqrt{\\frac{L}{J}}\\,t\\right) \\qquad (t \\ge 0)$$系统为无阻尼二阶系统（$\\zeta = 0$，极点 $s_{1,2} = \\pm j\\sqrt{L/J}$ 位于虚轴），响应以 $\\omega_n = \\sqrt{L/J}$、周期 $T_{\\text{osc}} = 2\\pi\\sqrt{J/L}$ 在 $[0, 2]$ 之间作等幅振荡。增大 $L$ 或减小 $J$ 提高 $\\omega_n$、加快响应；反之减慢；但无法消除振荡。</li><li><strong>(2) PD 控制器实现特征方程临界阻尼</strong>：<br>代入 $G_c(s) = 1 + T_d s,\\ L = 10,\\ J = 1000$，得闭环传递函数：$$\\Phi(s) = \\frac{L(1 + T_d s)}{Js^2 + L T_d s + L} = \\frac{0.01 T_d s + 0.01}{s^2 + 0.01 T_d s + 0.01}$$对照 $s^2 + 2\\zeta\\omega_n s + \\omega_n^2$：$\\omega_n = \\sqrt{0.01} = 0.1\\,\\text{rad/s}$，$2\\zeta\\omega_n = 0.01 T_d \\implies \\zeta = \\dfrac{T_d}{20}$。<br>令临界阻尼 $\\zeta = 1$（或令判别式 $\\Delta = (0.01 T_d)^2 - 0.04 = 0$），解得：$$T_d = 20\\,\\text{s}$$</li><li><strong>(3) 两步阶跃输入整形（Posicast 消振原理）</strong>：<br>当 $G_c(s) = 1,\\ L = 10,\\ J = 1000$ 时，$\\omega_n = \\sqrt{L/J} = 0.1\\,\\text{rad/s}$。图 3-25b 所示分步输入可写作：$$r(t) = K\\cdot 1(t) + (1 - K)\\cdot 1(t - t_1) \\qquad (0 \\lt K \\lt 1)$$由线性定常系统的叠加原理与时移不变性：<ul><li>当 $0 \\le t \\lt t_1$ 时：$c(t) = K\\big(1 - \\cos(\\omega_n t)\\big)$；</li><li>当 $t \\ge t_1$ 时：$$c(t) = K\\big(1 - \\cos(\\omega_n t)\\big) + (1 - K)\\big(1 - \\cos(\\omega_n(t - t_1))\\big) = 1 - \\Big[K\\cos(\\omega_n t) + (1 - K)\\cos(\\omega_n t - \\omega_n t_1)\\Big]$$</li></ul>为使 $t \\ge t_1$ 后振荡完全相互抵消且无超调（即 $c(t) \\equiv 1$ 对一切 $t \\ge t_1$ 恒成立），展开括号内余弦项并令 $\\cos(\\omega_n t)$ 与 $\\sin(\\omega_n t)$ 的系数同为零：$$\\begin{cases} K + (1 - K)\\cos(\\omega_n t_1) = 0 \\\\ (1 - K)\\sin(\\omega_n t_1) = 0 \\end{cases}$$因 $0 \\lt K \\lt 1$，由第 2 式得 $\\sin(\\omega_n t_1) = 0 \\implies \\omega_n t_1 = n\\pi\\ (n = 1, 2, 3, \\dots)$。若 $n$ 为偶数则 $\\cos(n\\pi) = 1$ 导致 $1 = 0$ 矛盾；故 $n$ 必为奇数（$\\cos(n\\pi) = -1$），代入第 1 式解得：$$K - (1 - K) = 0 \\implies K = 0.5$$检验 $0 \\le t \\le t_1$ 区间：$c(t) = 0.5(1 - \\cos(0.1t))$ 在 $t = 10\\pi$ 处首次单调到达峰值 $c(10\\pi^-) = 1$ 且速度 $\\dot{c}(10\\pi^-) = 0$，此时恰施加后半阶跃 $+0.5$，系统立刻静止于平衡态 $c(t) \\equiv 1$（若取 $n \\ge 3$ 则 $t \\lt t_1$ 内会出现先回落再振荡）。故最短单调无超调解为：$$K = 0.5, \\qquad t_1 = \\frac{\\pi}{\\omega_n} = \\pi\\sqrt{\\frac{J}{L}} = 10\\pi \\approx 31.42\\,\\text{s}$$</li></ol></div></details>",
        "noteHtml": "<p><strong>两个深度洞察（直击出题逻辑！）</strong>：① <strong>为什么 (2) 已临界阻尼，(3) 还要求“无超调”？</strong>——因为 (2) 中 PD 控制器 $G_c(s) = 1 + 20s$ 引入了闭环零点 $s = -0.05$（比二重极点 $s_{1,2} = -0.1$ 更靠近虚轴！），其单位阶跃响应实为 $c(t) = 1 - (1 - 0.1t)e^{-0.1t}$，在 $t = 20\\,\\text{s}$ 处仍有 $c_{\\max} = 1 + e^{-2} \\approx 1.1353$（<strong>$13.53\\%$ 超调</strong>）！临界阻尼仅对“无零点”二阶系统保证无超调。② <strong>防混淆参数</strong>：第 (3) 问的 $K$ 是两步阶跃的幅值比（$K = 0.5$，满足 $0 \\lt K \\lt 1$），切勿与第 (2) 问的 $T_d = 20$ 混淆；此外图 3-25b 所注“输出曲线无限逼近于 1”为示意图，理想无阻尼系统在 $t = 10\\pi$ 时刻即精确到达 $1$ 并保持恒定。</p>"
      }
    ]
  },
  {
    "id": "u-hw-ch5",
    "chapter": "hw",
    "isPractice": true,
    "shortTitle": "第五章作业（5-2 ～ 5-19）",
    "title": "第五章 控制系统的频域分析 · 全部作业精解（7 必做 + 7 拓展）",
    "pptLabel": "教材 p.133–136 · 点上方「仅看必做 / 必考」可只看老师黑笔打勾的 7 组题（含 5-19）",
    "replayLabel": "每题配教材原题裁图 + SciPy 仿真验算 + 旧书铅笔纠错",
    "slides": [
      {
        "id": "hw-5-2",
        "pageLabel": "题 5-2",
        "title": "(3)(4)｜求频率特性 $A(\\omega)$、$\\varphi(\\omega)$、$U(\\omega)$、$V(\\omega)$（含非最小相位极点）",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_5-2.png",
            "cap": "第五章作业 · 题 5-2 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>试求下列函数的幅频特性 $A(\\omega)$、相频特性 $\\varphi(\\omega)$、实频特性 $U(\\omega)$ 和虚频特性 $V(\\omega)$：</p><p>（3）$G_3(s)=\\dfrac{5}{Ts-1}$（$T \\gt 0$）；　　（4）$G_4(s)=\\dfrac{1}{s^2(s+1)(2s+1)}$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><p><strong>（3）$G_3(s)=\\dfrac{5}{Ts-1}$：</strong></p><ul><li>实频：$U(\\omega)=-\\dfrac{5}{1+\\omega^2 T^2}$，虚频：$V(\\omega)=-\\dfrac{5\\omega T}{1+\\omega^2 T^2}$；</li><li>幅频：$A(\\omega)=\\dfrac{5}{\\sqrt{1+\\omega^2 T^2}}$；</li><li>相频：$\\varphi(\\omega)=-180^\\circ+\\arctan(\\omega T)$（等价写成 $-\\pi+\\arctan(\\omega T)$；$\\omega:0\\to+\\infty$ 时由 $-180^\\circ$ 单调增至 $-90^\\circ$）。</li></ul><p><strong>（4）$G_4(s)=\\dfrac{1}{s^2(s+1)(2s+1)}$：</strong></p><ul><li>实频：$U(\\omega)=\\dfrac{2\\omega^2-1}{\\omega^2(1+\\omega^2)(1+4\\omega^2)}$，虚频：$V(\\omega)=\\dfrac{3}{\\omega(1+\\omega^2)(1+4\\omega^2)}$；</li><li>幅频：$A(\\omega)=\\dfrac{1}{\\omega^2\\sqrt{1+\\omega^2}\\sqrt{1+4\\omega^2}}$；</li><li>相频：$\\varphi(\\omega)=-180^\\circ-\\arctan\\omega-\\arctan(2\\omega)$（$\\omega:0^+\\to+\\infty$ 时由 $-180^\\circ$ 单调降至 $-360^\\circ$）。</li></ul></div><h4>（3）$G_3(s)=\\dfrac{5}{Ts-1}$ 详细推导</h4><ol><li><strong>代入 $s=j\\omega$ 并分母实数化：</strong>$$G_3(j\\omega)=\\frac{5}{-1+j\\omega T}=\\frac{5(-1-j\\omega T)}{(-1)^2+(\\omega T)^2}=-\\frac{5}{1+\\omega^2 T^2}-j\\frac{5\\omega T}{1+\\omega^2 T^2}$$</li><li><strong>直接读出实频与虚频：</strong>$$U(\\omega)=-\\frac{5}{1+\\omega^2 T^2},\\qquad V(\\omega)=-\\frac{5\\omega T}{1+\\omega^2 T^2}$$</li><li><strong>求幅频特性：</strong>$$A(\\omega)=\\sqrt{U^2(\\omega)+V^2(\\omega)}=\\frac{5\\sqrt{1+\\omega^2 T^2}}{1+\\omega^2 T^2}=\\frac{5}{\\sqrt{1+\\omega^2 T^2}}$$</li><li><strong>严格定象限求相频特性：</strong>对任意 $\\omega \\gt 0, T \\gt 0$，分母 $-1+j\\omega T$ 位于复平面<strong>第二象限</strong>，其幅角为 $180^\\circ-\\arctan(\\omega T)$。因此：$$\\varphi(\\omega)=0^\\circ-\\big(180^\\circ-\\arctan(\\omega T)\\big)=-180^\\circ+\\arctan(\\omega T)$$复核象限：$U(\\omega) \\lt 0$ 且 $V(\\omega) \\lt 0$，$G_3(j\\omega)$ 恒在<strong>第三象限</strong>；$\\omega=0$ 时为 $-5$（$-180^\\circ$），$\\omega\\to+\\infty$ 时趋近 $-j\\frac{5}{\\omega T}$（$-90^\\circ$），相角在第三象限逆时针从 $-180^\\circ$ 增大到 $-90^\\circ$，完全自洽。</li></ol><h4>（4）$G_4(s)=\\dfrac{1}{s^2(s+1)(2s+1)}$ 详细推导</h4><ol><li><strong>代入 $s=j\\omega$ 并展开分母：</strong>$$G_4(j\\omega)=\\frac{1}{(j\\omega)^2(1+j\\omega)(1+j2\\omega)}=\\frac{-1}{\\omega^2\\big[(1-2\\omega^2)+j3\\omega\\big]}$$</li><li><strong>共轭有理化分离实部与虚部：</strong>注意 $(1-2\\omega^2)^2+(3\\omega)^2=1+5\\omega^2+4\\omega^4=(1+\\omega^2)(1+4\\omega^2)$，故$$G_4(j\\omega)=\\frac{-(1-2\\omega^2)+j3\\omega}{\\omega^2(1+\\omega^2)(1+4\\omega^2)}=\\frac{2\\omega^2-1}{\\omega^2(1+\\omega^2)(1+4\\omega^2)}+j\\frac{3}{\\omega(1+\\omega^2)(1+4\\omega^2)}$$由此得 $U(\\omega)=\\dfrac{2\\omega^2-1}{\\omega^2(1+\\omega^2)(1+4\\omega^2)}$，$V(\\omega)=\\dfrac{3}{\\omega(1+\\omega^2)(1+4\\omega^2)}$。</li><li><strong>求幅频与相频：</strong>直接按串联环节模相乘、角相加：$$A(\\omega)=\\frac{1}{\\omega^2\\sqrt{1+\\omega^2}\\sqrt{1+4\\omega^2}},\\qquad \\varphi(\\omega)=-180^\\circ-\\arctan\\omega-\\arctan(2\\omega)$$检验：$U(\\omega)=0$ 时 $\\omega=1/\\sqrt{2}$，此时 $\\arctan(1/\\sqrt{2})+\\arctan(\\sqrt{2})=90^\\circ$，故 $\\varphi=-270^\\circ$（正虚轴），与 $V(\\omega) \\gt 0$ 完全吻合。</li></ol></div></details>",
        "noteHtml": "<ul><li><strong>5-2(3) 高频失分点</strong>：不可直接套用 $\\arctan(V/U)=\\arctan(\\omega T)$ 而忽略象限！$G_3(s)=\\frac{5}{Ts-1}$ 含右半平面极点 $s=1/T$（非最小相位惯性环节），$U \\lt 0, V \\lt 0$ 在第三象限，正确相角是 <strong>$-180^\\circ+\\arctan(\\omega T)$</strong>，绝不能写成 $-\\arctan(\\omega T)$ 或 $-180^\\circ-\\arctan(\\omega T)$。</li><li><strong>5-2(4) 符号检查</strong>：$(j\\omega)^2=-\\omega^2$ 带负号，导致低频时 $V(\\omega) \\gt 0$（落在第二象限，对应 $-180^\\circ$ 以下的 $-197^\\circ \\equiv +163^\\circ$），切勿漏掉共轭相乘时分子上的双负号变正号。</li></ul>"
      },
      {
        "id": "hw-5-4",
        "pageLabel": "题 5-4",
        "title": "单位负反馈系统正弦输入下的闭环稳态输出与稳态误差",
        "level": "normal",
        "levelText": "红圈高频拓展",
        "images": [
          {
            "src": "../作业/配图/hw_5-4.png",
            "cap": "第五章作业 · 题 5-4 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>某单位负反馈系统的开环传递函数 $G(s)=\\dfrac{9}{5s+1}$，当输入 $r(t)=5\\cos(2t-30^\\circ)$ 时，试求系统的稳态输出和稳态误差；若 $r(t)=5\\cos(2t-30^\\circ)-\\sin(t+45^\\circ)$ 时，求系统的稳态输出。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li>当 $r(t)=5\\cos(2t-30^\\circ)$ 时：<ul><li>稳态输出：$c_{ss}(t)=\\dfrac{9\\sqrt{2}}{4}\\cos(2t-75^\\circ)\\approx 3.182\\cos(2t-75^\\circ)$；</li><li>稳态误差：$e_{ss}(t)=\\dfrac{\\sqrt{202}}{4}\\cos(2t+9.29^\\circ)\\approx 3.553\\cos(2t+9.29^\\circ)$。</li></ul></li><li>当 $r(t)=5\\cos(2t-30^\\circ)-\\sin(t+45^\\circ)$ 时：$$c_{ss}(t)=3.182\\cos(2t-75^\\circ)-0.805\\sin(t+18.43^\\circ)$$</li></ul></div><ol><li><strong>先求闭环传递函数与误差传递函数（单位负反馈 $H(s)=1$）：</strong>$$\\Phi(s)=\\frac{G(s)}{1+G(s)}=\\frac{9}{5s+10}=\\frac{0.9}{0.5s+1}$$\n$$\\Phi_e(s)=\\frac{E(s)}{R(s)}=\\frac{1}{1+G(s)}=\\frac{5s+1}{5s+10}=\\frac{0.1(5s+1)}{0.5s+1}$$（自检：闭环特征根 $s=-2 \\lt 0$，系统闭环稳定，故可直接使用频率特性法求正弦稳态响应。）</li><li><strong>第一问（$\\omega_1=2\\,\\mathrm{rad/s}$）：</strong>$$\\Phi(j2)=\\frac{0.9}{1+j1}\\implies |\\Phi(j2)|=\\frac{0.9}{\\sqrt{2}}\\approx 0.6364,\\quad \\angle\\Phi(j2)=-45^\\circ$$\n$$c_{1,ss}(t)=5\\times\\frac{0.9}{\\sqrt{2}}\\cos(2t-30^\\circ-45^\\circ)=\\frac{9\\sqrt{2}}{4}\\cos(2t-75^\\circ)\\approx 3.182\\cos(2t-75^\\circ)$$\n$$\\Phi_e(j2)=\\frac{1+j10}{10+j10}\\implies |\\Phi_e(j2)|=\\frac{\\sqrt{101}}{10\\sqrt{2}}\\approx 0.7106,\\quad \\angle\\Phi_e(j2)=\\arctan(10)-45^\\circ\\approx 84.29^\\circ-45^\\circ=+39.29^\\circ$$\n$$e_{1,ss}(t)=5\\times\\frac{\\sqrt{101}}{10\\sqrt{2}}\\cos(2t-30^\\circ+39.29^\\circ)=\\frac{\\sqrt{202}}{4}\\cos(2t+9.29^\\circ)\\approx 3.553\\cos(2t+9.29^\\circ)$$（验算：$c_{1,ss}(t)+e_{1,ss}(t)\\equiv 5\\cos(2t-30^\\circ)=r_1(t)$，误差量级 $10^{-15}$。）</li><li><strong>第二问（叠加原理，增加分量 $r_2(t)=-\\sin(t+45^\\circ)$，$\\omega_2=1\\,\\mathrm{rad/s}$）：</strong>$$\\Phi(j1)=\\frac{0.9}{1+j0.5}\\implies |\\Phi(j1)|=\\frac{0.9}{\\sqrt{1.25}}=\\frac{1.8}{\\sqrt{5}}\\approx 0.8050,\\quad \\angle\\Phi(j1)=-\\arctan(0.5)\\approx -26.57^\\circ$$\n$$c_{2,ss}(t)=-0.805\\sin(t+45^\\circ-26.57^\\circ)=-0.805\\sin(t+18.43^\\circ)$$叠加得总稳态输出：$c_{ss}(t)=3.182\\cos(2t-75^\\circ)-0.805\\sin(t+18.43^\\circ)$。</li></ol></div></details>",
        "noteHtml": "<ul><li><strong>切忌拿开环 $G(j\\omega)$ 直接算闭环响应！</strong>题给的是开环传递函数 $G(s)$，必须先求出闭环传函 $\\Phi(s)=\\frac{G}{1+G}$ 和误差传函 $\\Phi_e(s)=\\frac{1}{1+G}$。</li><li><strong>不能直接用实数减法求误差幅值</strong>（$5-3.182$ 是错的！），必须用复数/相量法求 $\\Phi_e(j\\omega)$ 的模与相角，因为输出与输入之间存在相位差。</li></ul>"
      },
      {
        "id": "hw-5-7",
        "pageLabel": "题 5-7",
        "title": "判断 6 个传递函数能否在图 5-40 中找到对应的奈氏曲线",
        "level": "normal",
        "levelText": "红圈高频拓展",
        "images": [
          {
            "src": "../作业/配图/hw_5-7_a.png",
            "cap": "第五章作业 · 题 5-7 教材原题"
          },
          {
            "src": "../作业/配图/hw_5-7_b.png",
            "cap": "第五章作业 · 题 5-7 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>下面的各传递函数能否在图 5-40 中找到相应的奈氏曲线？</p><p>（1）$G_1(s)=\\dfrac{0.2(4s+1)}{s^2(0.4s+1)}$；　（2）$G_2(s)=\\dfrac{0.14(9s^2+5s+1)}{s^3(0.3s+1)}$；　（3）$G_3(s)=\\dfrac{K(0.1s+1)}{s(s+1)}$；</p><p>（4）$G_4(s)=\\dfrac{K}{(s+1)(s+2)(s+3)}$；　（5）$G_5(s)=\\dfrac{K}{s(s+1)(0.5s+1)}$；　（6）$G_6(s)=\\dfrac{K}{(s+1)(s+2)}$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>（1）$G_1(s)$ $\\rightarrow$ 能，对应图 c）</strong>；</li><li><strong>（2）$G_2(s)$ $\\rightarrow$ 能，对应图 d）</strong>；</li><li><strong>（3）$G_3(s)$ $\\rightarrow$ 能，对应图 e）</strong>；</li><li><strong>（4）$G_4(s)$ $\\rightarrow$ 能，对应图 a）</strong>；</li><li><strong>（5）$G_5(s)$ $\\rightarrow$ 不能</strong>（在图 5-40 中无对应曲线）；</li><li><strong>（6）$G_6(s)$ $\\rightarrow$ 不能</strong>（在图 5-40 中无对应曲线）。</li></ul></div><p>按最小相位系统的“<strong>三要素定位法</strong>”（起点型别 $\\nu$ 与起始相角 $-90^\\circ\\nu$、终点相对阶次 $n-m$ 与终止相角 $-90^\\circ(n-m)$、经过象限与实/虚轴渐近线）逐一核对：</p><ol><li><strong>$G_1(s)=\\dfrac{0.2(4s+1)}{s^2(0.4s+1)}$：</strong>$\\nu=2$，$m=1, n=3 \\implies n-m=2$。相角 $\\varphi(\\omega)=-180^\\circ+\\arctan(4\\omega)-\\arctan(0.4\\omega)$。由于对所有 $\\omega \\gt 0$ 恒有 $4\\omega \\gt 0.4\\omega$，故 $\\varphi(\\omega)\\in(-180^\\circ, -90^\\circ)$，整条曲线恒在<strong>第三象限</strong>：$\\omega\\to 0^+$ 时从负实轴下方无穷远出发，经第三象限凹弧后沿负实轴下方相切趋于原点 $\\implies$ <strong>对应图 c）</strong>。</li><li><strong>$G_2(s)=\\dfrac{0.14(9s^2+5s+1)}{s^3(0.3s+1)}$：</strong>$\\nu=3$，$m=2, n=4 \\implies n-m=2$。$\\omega\\to 0^+$ 时 $G_2(j\\omega)\\approx \\frac{0.14(1+j4.7\\omega)}{-j\\omega^3}=\\frac{-0.658}{\\omega^2}+j\\frac{0.14}{\\omega^3}$，从<strong>第二象限</strong>正虚轴左侧无穷远出发；随 $\\omega$ 增大，相角由 $-270^\\circ$（$+90^\\circ$）先增后越过负实轴进入<strong>第三象限</strong>，最后 $\\omega\\to\\infty$ 时相角趋于 $-180^\\circ$，从第三象限沿负实轴下方趋于原点 $\\implies$ <strong>对应图 d）</strong>。</li><li><strong>$G_3(s)=\\dfrac{K(0.1s+1)}{s(s+1)}$：</strong>$\\nu=1$，$m=1, n=2 \\implies n-m=1$。实部 $U(\\omega)=\\frac{-0.9K}{1+\\omega^2} \\lt 0$，相角 $\\varphi(\\omega)=-90^\\circ+\\arctan(0.1\\omega)-\\arctan\\omega\\in(-180^\\circ, -90^\\circ)$。整条曲线恒在<strong>第三象限</strong>：$\\omega\\to 0^+$ 时沿渐近线 $x=-0.9K$ 趋于 $-j\\infty$，$\\omega\\to\\infty$ 时从第三象限沿负虚轴相切趋于原点 $\\implies$ <strong>对应图 e）</strong>。</li><li><strong>$G_4(s)=\\dfrac{K}{(s+1)(s+2)(s+3)}$：</strong>$\\nu=0$，$m=0, n=3$。$\\omega=0$ 始于正实轴 $(K/6,0)$，相角由 $0^\\circ$ 单调减至 $-270^\\circ$，依次经过第四、第三、第二象限，沿正虚轴左侧进入原点 $\\implies$ <strong>对应图 a）</strong>。</li><li><strong>$G_5(s)=\\dfrac{K}{s(s+1)(0.5s+1)}$：</strong>$\\nu=1$，$m=0, n=3$。起点沿渐近线 $x=-1.5K$ 在第三象限 $-j\\infty$，相角由 $-90^\\circ$ 单调减至 $-270^\\circ$，仅经过第三、第二象限，沿正虚轴左侧进入原点。而图 f）穿越正虚轴进入<strong>第一象限</strong>并沿正实轴趋于原点（要求终止相角 $-360^\\circ$，即 $n-m=4$），故<strong>无对应曲线</strong>。</li><li><strong>$G_6(s)=\\dfrac{K}{(s+1)(s+2)}$：</strong>$\\nu=0$，$m=0, n=2$。始于正实轴 $(K/2,0)$，相角由 $0^\\circ$ 单调减至 $-180^\\circ$，仅过第四、第三象限并沿负实轴下方进入原点。图 5-40 中无此图形，故<strong>无对应曲线</strong>。（附：图 b）起点在第二象限负实轴上方无穷远、终点沿正虚轴进入原点，对应 $\\nu=2, n-m=3$ 型系统如 $\\frac{K}{s^2(Ts+1)}$，在 6 题中亦无匹配。）</li></ol></div></details>",
        "noteHtml": "<ul><li><strong>最易误选陷阱：$G_5(s)$ 误配图 f）</strong>！很多同学只看“I 型从 $-j\\infty$ 出发且穿过负实轴”就选了图 f），忽略了图 f）还穿过了正虚轴进入第一象限（$n-m=4$），而 $G_5$ 的相对阶次仅为 $n-m=3$。</li><li><strong>象限直觉核对</strong>：对 $G_1(s)$，分子时间常数 $4 \\gt$ 分母时间常数 $0.4$，相当于超前环节抬升相位，使 $-180^\\circ$ 以上（第三象限）而非 $-180^\\circ$ 以下（第二象限），由此立刻区分图 c）与图 b）。</li></ul>"
      },
      {
        "id": "hw-5-8(6)",
        "pageLabel": "题 5-8(6)",
        "title": "含纯延迟环节与双积分的 Bode 图绘制",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_5-8.png",
            "cap": "第五章作业 · 题 5-8(6) 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>试画出下列传递函数的 Bode 图：</p><p>（6）$G(s)=\\dfrac{200e^{-0.5s}}{s^2(s+2)(s+10)}$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>尾 1 标准型：</strong>$G(s)=\\dfrac{10e^{-0.5s}}{s^2(0.5s+1)(0.1s+1)}$，其中 $K=10$（$20\\lg K=20\\,\\mathrm{dB}$），$\\nu=2$，转折频率 $\\omega_1=2\\,\\mathrm{rad/s}$、$\\omega_2=10\\,\\mathrm{rad/s}$，纯延迟 $\\tau=0.5\\,\\mathrm{s}$。</li><li><strong>对数幅频渐近线（纯延迟不影响幅值）：</strong><ul><li>$\\omega \\lt 2$：斜率 $-40\\,\\mathrm{dB/dec}$，过 $(1,\\,20\\,\\mathrm{dB})$，延长线交 $0\\,\\mathrm{dB}$ 轴于 $\\omega_0=\\sqrt{10}\\approx 3.16\\,\\mathrm{rad/s}$；</li><li>$2 \\lt \\omega \\lt 10$：在 $\\omega_1=2$ 处 $L(2)=+7.96\\,\\mathrm{dB}$，斜率变为 $-60\\,\\mathrm{dB/dec}$，在渐近截止频率 $\\omega_{c,\\text{渐}}=\\sqrt[3]{20}\\approx 2.714\\,\\mathrm{rad/s}$ 处穿过 $0\\,\\mathrm{dB}$；</li><li>$\\omega \\gt 10$：在 $\\omega_2=10$ 处 $L(10)=-33.98\\,\\mathrm{dB}$，斜率变为 $-80\\,\\mathrm{dB/dec}$。</li></ul></li><li><strong>对数相频特性：</strong>$$\\varphi(\\omega)=-180^\\circ-\\arctan(0.5\\omega)-\\arctan(0.1\\omega)-28.65^\\circ\\omega$$$\\omega\\to 0^+$ 时趋于 $-180^\\circ$，随 $\\omega$ 增大受纯延迟项 $-28.65^\\circ\\omega$ 支配迅速无界下降趋于 $-\\infty$。</li></ul></div><ol><li><strong>化为尾 1 时间常数标准型：</strong>提取各因子常数项 $2$ 与 $10$：$$G(s)=\\frac{200e^{-0.5s}}{s^2\\cdot 2(0.5s+1)\\cdot 10(0.1s+1)}=\\frac{10e^{-0.5s}}{s^2(0.5s+1)(0.1s+1)}$$分解为 5 个基本环节：比例 $K=10$、两个积分 $1/s^2$、两个一阶惯性（$\\omega_1=2,\\,\\omega_2=10\\,\\mathrm{rad/s}$）、纯延迟 $e^{-0.5s}$（$\\tau=0.5\\,\\mathrm{s}$）。</li><li><strong>绘制对数幅频渐近线 $L(\\omega)$：</strong>因 $|e^{-j0.5\\omega}|\\equiv 1$，纯延迟对幅频贡献为 $20\\lg 1=0\\,\\mathrm{dB}$：<ul><li>低频段（$\\omega\\le 2$）：$L(\\omega)=20\\lg 10-40\\lg\\omega=20-40\\lg\\omega$，斜率 $-40\\,\\mathrm{dB/dec}$。取 $\\omega=1$ 得 $L(1)=20\\,\\mathrm{dB}$；取 $\\omega=2$ 得 $L(2)=20-40\\lg 2\\approx 7.96\\,\\mathrm{dB}$。</li><li>中频段（$2\\le\\omega\\le 10$）：过 $\\omega_1=2$ 斜率降 $20$ 至 $-60\\,\\mathrm{dB/dec}$。令 $7.96-60\\lg(\\omega_c/2)=0$，得 $\\omega_{c,\\text{渐}}=2\\times 10^{7.9588/60}=20^{1/3}\\approx 2.714\\,\\mathrm{rad/s}$；在 $\\omega_2=10$ 处 $L(10)=7.96-60\\lg(10/2)\\approx -33.98\\,\\mathrm{dB}$。</li><li>高频段（$\\omega\\ge 10$）：过 $\\omega_2=10$ 斜率再降 $20$ 至 $-80\\,\\mathrm{dB/dec}$。</li></ul></li><li><strong>计算并描点绘制对数相频曲线 $\\varphi(\\omega)$：</strong>将延迟相角 $-0.5\\omega\\,\\mathrm{rad}$ 换算为角度 $-0.5\\omega\\times\\frac{180^\\circ}{\\pi}\\approx -28.65^\\circ\\omega$：<table><thead><tr><th>$\\omega\\,(\\mathrm{rad/s})$</th><th>$0.2$</th><th>$0.5$</th><th>$1.0$</th><th>$2.0$</th><th>$2.714$</th><th>$5.0$</th><th>$10.0$</th></tr></thead><tbody><tr><td>$L_{\\text{精确}}(\\mathrm{dB})$</td><td>$+47.91$</td><td>$+31.77$</td><td>$+18.99$</td><td>$+4.78$</td><td>$-2.19$</td><td>$-17.53$</td><td>$-37.16$</td></tr><tr><td>$\\varphi(\\omega)$</td><td>$-192.6^\\circ$</td><td>$-211.2^\\circ$</td><td>$-240.9^\\circ$</td><td>$-293.6^\\circ$</td><td>$-326.6^\\circ$</td><td>$-418.0^\\circ$</td><td>$-590.2^\\circ$</td></tr></tbody></table></li></ol></div></details>",
        "noteHtml": "<ul><li><strong>弧度转角度必踩坑</strong>：纯延迟相角为 $-\\tau\\omega$（弧度），与 $-180^\\circ$、$-\\arctan(\\cdot)$（角度）叠加时，<strong>必须乘以 $\\frac{180^\\circ}{\\pi}\\approx 57.3^\\circ/\\mathrm{rad}$</strong>，即 $-0.5\\omega\\times 57.3^\\circ=-28.65^\\circ\\omega$。</li><li><strong>未化尾 1 就读 $K$</strong>：不可把分子的 $200$ 直接当成 $K$！必须提出分母常数 $2\\times 10=20$ 后得 $K=200/20=10$。</li></ul>"
      },
      {
        "id": "hw-5-8(拓展)",
        "pageLabel": "题 5-8(拓展)",
        "title": "题 5-8(2)(4)(7)(8)(9)(10)｜典型 Bode 图全套变式（含二阶、双右极点与倒数对称）",
        "level": "normal",
        "levelText": "红圈高频拓展",
        "images": [
          {
            "src": "../作业/配图/hw_5-8.png",
            "cap": "第五章作业 · 题 5-8(拓展) 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>试画出下列传递函数的 Bode 图：</p><p>（2）$G(s)=\\dfrac{200}{(s+2)(s+10)}$；　（4）$G(s)=\\dfrac{200}{s^2(s^2+12s+20)}$；　（7）$G(s)=\\dfrac{10s^2}{(0.5s+1)(0.1s+1)}$；</p><p>（8）$G(s)=\\dfrac{7.5(0.2s+1)(s+1)}{s(s^2+16s+100)}$；　（9）$G(s)=\\dfrac{10}{(0.5s-1)(0.1s-1)}$；　（10）$G(s)=\\dfrac{s(s^2+16s+100)}{7.5(0.2s+1)(s+1)}$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>（2）</strong>$G(s)=\\dfrac{10}{(0.5s+1)(0.1s+1)}$：$K=10\\,(20\\,\\mathrm{dB})$，转折 $2,\\,10$，斜率 $0\\to -20\\to -40\\,\\mathrm{dB/dec}$；$\\varphi=-\\arctan(0.5\\omega)-\\arctan(0.1\\omega)$（$0^\\circ\\to -180^\\circ$）。</li><li><strong>（4）</strong>$G(s)=\\dfrac{10}{s^2(0.5s+1)(0.1s+1)}$（注意 $s^2+12s+20=(s+2)(s+10)$）：幅频与 5-8(6) 完全相同（$-40\\to -60\\to -80$）；$\\varphi=-180^\\circ-\\arctan(0.5\\omega)-\\arctan(0.1\\omega)$（$-180^\\circ\\to -360^\\circ$）。</li><li><strong>（7）</strong>$G(s)=\\dfrac{10s^2}{(0.5s+1)(0.1s+1)}$：低频 $+40\\,\\mathrm{dB/dec}$ 过 $(1,20\\,\\mathrm{dB})$，在 $\\omega_1=2\\,(32.04\\,\\mathrm{dB})$ 折为 $+20$，在 $\\omega_2=10\\,(46.02\\,\\mathrm{dB})$ 折为 $0$；$\\varphi=+180^\\circ-\\arctan(0.5\\omega)-\\arctan(0.1\\omega)$（$+180^\\circ\\to 0^\\circ$）。</li><li><strong>（8）</strong>$G(s)=\\dfrac{0.075(s+1)(0.2s+1)}{s(0.01s^2+0.16s+1)}$：$K=0.075\\,(-22.50\\,\\mathrm{dB})$，$\\omega_1=1,\\,\\omega_2=5,\\,\\omega_n=10\\,(\\zeta=0.8)$，斜率 $-20\\to 0\\to +20\\to -20\\,\\mathrm{dB/dec}$；$\\varphi$ 从 $-90^\\circ$ 升至峰值约 $-13.2^\\circ$（$\\omega=5$ 附近）再回落至 $-90^\\circ$。</li><li><strong>（9）</strong>$G(s)=\\dfrac{10}{(0.5s-1)(0.1s-1)}$：幅频与（2）<strong>完全相同</strong>；但两个右半平面极点使相频变为 $\\varphi(\\omega)=+\\arctan(0.5\\omega)+\\arctan(0.1\\omega)$（由 $0^\\circ$ 单调<strong>上升</strong>至 $+180^\\circ$）！</li><li><strong>（10）</strong>$G_{(10)}(s)=\\dfrac{1}{G_{(8)}(s)}$：幅频与相频均与（8）关于横轴（$0\\,\\mathrm{dB}$ / $0^\\circ$）<strong>严格上下对称</strong>，$K=\\frac{40}{3}\\approx 13.33\\,(+22.50\\,\\mathrm{dB})$，斜率 $+20\\to 0\\to -20\\to +20\\,\\mathrm{dB/dec}$。</li></ul></div><ol><li><strong>（2）与（4）对照：</strong>将分母化尾 1。对于（4），先检查判别式 $\\Delta=12^2-80=64 \\gt 0$，可实分解为 $s^2+12s+20=(s+2)(s+10)=20(0.5s+1)(0.1s+1)$，因此是两个一阶惯性环节串联而非欠阻尼二阶振荡环节。</li><li><strong>（7）二阶纯微分：</strong>低频 $L(\\omega)=20+40\\lg\\omega$，与 $0\\,\\mathrm{dB}$ 交于 $\\omega=1/\\sqrt{10}\\approx 0.316\\,\\mathrm{rad/s}$；在 $\\omega=2$ 处 $L(2)=20+40\\lg 2=32.04\\,\\mathrm{dB}$；在 $\\omega=10$ 处 $L(10)=32.04+20\\lg 5=46.02\\,\\mathrm{dB}$（验算高频极限 $G\\to \\frac{10}{0.05}=200$，$20\\lg 200=46.02\\,\\mathrm{dB}$）。</li><li><strong>（8）含二阶分母环节：</strong>$s^2+16s+100=100\\big[(s/10)^2+2(0.8)(s/10)+1\\big]$，故 $\\omega_n=10\\,\\mathrm{rad/s}$，$\\zeta=0.8 \\gt 0.707$（无谐振峰）。关键渐近点：$L(1)=-22.50\\,\\mathrm{dB}$；$L(5)=-22.50\\,\\mathrm{dB}$（水平段）；$L(10)=-22.50+20\\lg 2=-16.48\\,\\mathrm{dB}$；$\\omega \\gt 10$ 斜率 $-20\\,\\mathrm{dB/dec}$。相角公式：$$\\varphi(\\omega)=-90^\\circ+\\arctan\\omega+\\arctan(0.2\\omega)-\\varphi_2(\\omega),\\quad \\varphi_2(\\omega)=\\operatorname{atan2}(16\\omega,\\,100-\\omega^2)\\in(0^\\circ,180^\\circ)$$典型点：$\\omega=1\\to -42.9^\\circ$，$\\omega=5\\to -13.2^\\circ$，$\\omega=10\\to -32.3^\\circ$，$\\omega=20\\to -60.1^\\circ$，$\\omega\\to\\infty\\to -90^\\circ$。</li><li><strong>（9）双非最小相位极点推导：</strong>$|0.5j\\omega-1|=|0.5j\\omega+1|$，故幅频与（2）一致。相角方面，每个因子 $(j\\omega T-1)$ 位于第二象限，幅角为 $180^\\circ-\\arctan(\\omega T)$，两项分母总幅角为 $360^\\circ-\\arctan(0.5\\omega)-\\arctan(0.1\\omega)$；在 $\\omega=0$ 处 $G(j0)=\\frac{10}{(-1)(-1)}=+10 \\gt 0$（相角 $0^\\circ$），故取倒数并去 $360^\\circ$ 周期得：$$\\varphi(\\omega)=+\\arctan(0.5\\omega)+\\arctan(0.1\\omega)$$验证：$\\omega=2\\to +56.3^\\circ$，$\\omega=10\\to +123.7^\\circ$，$\\omega\\to\\infty\\to +180^\\circ$。</li><li><strong>（10）倒数对称性：</strong>由 $L(1/G)=-L(G)$、$\\varphi(1/G)=-\\varphi(G)$，直接将（8）的幅频、相频曲线分别沿 $0\\,\\mathrm{dB}$ 轴和 $0^\\circ$ 轴上下翻折即得。</li></ol></div></details>",
        "noteHtml": "<ul><li><strong>5-8(4) 勿把可分解二次式当成振荡环节</strong>：遇到 $s^2+as+b$ 必先算 $\\zeta=\\frac{a}{2\\sqrt{b}}$；当 $\\zeta \\ge 1$（本题 $\\zeta=12/(2\\sqrt{20})\\approx 1.34 \\gt 1$）时应拆成两个实转折频率。</li><li><strong>5-8(9) 两个负常数相乘得正！</strong>单个 $\\frac{1}{Ts-1}$ 起始角为 $-180^\\circ$，两个串联在 $\\omega=0$ 处相乘为正（$0^\\circ$），且随 $\\omega$ 增大相角<strong>正增长</strong>到 $+180^\\circ$，与最小相位系统（$0^\\circ\\to -180^\\circ$）截然相反！</li></ul>"
      },
      {
        "id": "hw-5-9",
        "pageLabel": "题 5-9",
        "title": "用劳斯判据判定高阶传递函数是否为最小相位系统（含虚轴极点辨析）",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_5-9.png",
            "cap": "第五章作业 · 题 5-9 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>传递函数 $G(s)=\\dfrac{s^3+2s^2+3s+1}{s^4+2s^3+4s^2+8s}$ 是否为最小相位的？</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><p><strong>结论（按经典控制工程通行定义——开右半平面无零极点）：是最小相位传递函数。</strong></p><ul><li>分子零点多项式 $N(s)=s^3+2s^2+3s+1$：劳斯表第一列为 $1,\\,2,\\,2.5,\\,1$，全部为正，3 个零点均严格位于 $s$ 左半平面（数值为 $-0.4302$ 与 $-0.7849\\pm j1.3071$）。</li><li>分母极点多项式 $D(s)=s(s^3+2s^2+4s+8)=s(s+2)(s^2+4)$：存在虚轴极点 $s=0$ 与 $s=\\pm j2$ 及左半平面极点 $s=-2$，<strong>在开右半平面（$\\operatorname{Re}(s) \\gt 0$）内无任何极点</strong>。</li><li><em>严谨边界说明：</em>若按严格闭右半平面排除口径（课件 p.35“所有极点和零点实部严格为负”），因分母存在位于虚轴上的极点 $s=0$ 及 $s=\\pm j2$（实部为 $0$），不满足严格实部为负；但工程与本教材通行定义允许虚轴极点（如 $1/s,\\,1/s^2,\\,1/(s^2+\\omega_n^2)$），只要求<strong>开右半平面 $\\operatorname{Re}(s) \\gt 0$ 无零极点</strong>，故教材标准答案为<strong>“是最小相位系统”</strong>。</li></ul></div><ol><li><strong>检验分子零点 $N(s)=s^3+2s^2+3s+1=0$（劳斯表）：</strong><table><thead><tr><th>幂次</th><th>第 1 列</th><th>第 2 列</th></tr></thead><tbody><tr><td>$s^3$</td><td>$1$</td><td>$3$</td></tr><tr><td>$s^2$</td><td>$2$</td><td>$1$</td></tr><tr><td>$s^1$</td><td>$\\dfrac{2\\times 3-1\\times 1}{2}=2.5$</td><td>$0$</td></tr><tr><td>$s^0$</td><td>$1$</td><td>$0$</td></tr></tbody></table>第一列元素全为正且无变号 $\\implies$ 3 个零点全部严格位于左半平面（实部均小于 $0$）。</li><li><strong>检验分母极点 $D(s)=s^4+2s^3+4s^2+8s=s(s^3+2s^2+4s+8)=0$：</strong>先提出一个原点极点 $s_1=0$，再对 $s^3+2s^2+4s+8=0$ 列劳斯表：<table><thead><tr><th>幂次</th><th>第 1 列</th><th>第 2 列</th></tr></thead><tbody><tr><td>$s^3$</td><td>$1$</td><td>$4$</td></tr><tr><td>$s^2$</td><td>$2$</td><td>$8$</td></tr><tr><td>$s^1$</td><td>$\\dfrac{2\\times 4-1\\times 8}{2}=0$（全零行）$\\xrightarrow{A'(s)=4s}\\mathbf{4}$</td><td>$0$</td></tr><tr><td>$s^0$</td><td>$8$</td><td>$0$</td></tr></tbody></table>由全零行上一行构造辅助方程 $A(s)=2s^2+8=0\\implies s_{3,4}=\\pm j2$（纯虚轴共轭极点）；直接因式分解亦可验证 $s^3+2s^2+4s+8=(s+2)(s^2+4)$，余下极点为 $s_2=-2$。替换后劳斯表第一列 $[1,\\,2,\\,4,\\,8]$ 无变号 $\\implies$ <strong>无右半平面极点（$P_R=0$）</strong>。</li><li><strong>综合判定：</strong>传递函数在 $s$ 右半平面（$\\operatorname{Re}(s) \\gt 0$）内既无零点又无极点（亦无纯延迟），按经典控制理论通行定义属于<strong>最小相位系统</strong>（同时明确写出虚轴极点 $s=0,\\,\\pm j2$ 以体现严谨性）。</li></ol></div></details>",
        "noteHtml": "<ul><li><strong>分母缺常数项不要直接把 $D(s)$ 整式塞进劳斯表就判“不稳定/非最小相位”！</strong>必须先提取公因子 $s$（积分环节极点 $s=0$），再对余下三次多项式列劳斯表。</li><li><strong>出现全零行并不等于有右半平面根！</strong>全零行只表明存在关于原点对称的根（可能是纯虚根 $\\pm j\\omega$，也可能是对称左右实根 $\\pm\\sigma$）。本题必须解辅助方程 $2s^2+8=0$ 证明其为纯虚根 $\\pm j2$，且替换后第一列无变号，才能断定无右半平面根。</li><li><strong>考场满分写法</strong>：完整列出分子/分母劳斯表、算出精确极点 $0,-2,\\pm j2$，写出“无开右半平面零极点，按教材通行定义为最小相位系统；若按严格左半平面定义则因存在虚轴极点 $0,\\pm j2$ 而非严格最小相位”——两种口径全覆盖，零扣分风险！</li></ul>"
      },
      {
        "id": "hw-5-11",
        "pageLabel": "题 5-11",
        "title": "绘制奈氏图与 Bode 图、求稳定裕度并判稳（精确临界稳定大陷阱！）",
        "level": "normal",
        "levelText": "红圈高频拓展",
        "images": [
          {
            "src": "../作业/配图/hw_5-11.png",
            "cap": "第五章作业 · 题 5-11 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>某单位负反馈系统的开环传递函数 $G(s)=\\dfrac{250}{s(0.02s+1)(0.005s+1)}$，试绘制其奈氏图和 Bode 图，求相角裕度和幅值裕度，并判断闭环系统的稳定性。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>相位交界频率与剪切频率：</strong>精确 $\\omega_g=\\omega_c=100\\,\\mathrm{rad/s}$；</li><li><strong>精确稳定裕度：</strong>相角裕度 $\\gamma=0^\\circ$，幅值裕度 $K_g=1$（即 $K_g(\\mathrm{dB})=0\\,\\mathrm{dB}$）；</li><li><strong>闭环稳定性：</strong>开环奈氏曲线<strong>恰好穿过 $(-1,j0)$ 点</strong>，闭环特征极点为 $s_1=-250,\\,s_{2,3}=\\pm j100$，<strong>闭环系统处于临界稳定状态</strong>（工程上属于不稳定边界，产生等幅持续振荡）。</li></ul></div><ol><li><strong>提取开环参数：</strong>$K=250$，$\\nu=1$（I 型），转折频率 $\\omega_1=1/0.02=50\\,\\mathrm{rad/s}$、$\\omega_2=1/0.005=200\\,\\mathrm{rad/s}$，开环右极点数 $P_R=0$。</li><li><strong>奈氏图关键特征：</strong><ul><li>$\\omega\\to 0^+$：实部渐近线 $x=-K(T_1+T_2)=-250(0.02+0.005)=-6.25$，从第三象限沿 $x=-6.25$ 趋于 $-j\\infty$（须补从 $+\\mathrm{Re}$ 无穷远顺时针转 $90^\\circ$ 至 $-j\\infty$ 的辅助大圆弧）；</li><li>与负实轴交点（相位交界频率 $\\omega_g$）：令 $\\varphi(\\omega_g)=-90^\\circ-\\arctan(0.02\\omega_g)-\\arctan(0.005\\omega_g)=-180^\\circ$，即 $0.02\\omega_g\\cdot 0.005\\omega_g=1\\implies \\omega_g=100\\,\\mathrm{rad/s}$；</li><li>求交点坐标：$G(j100)=\\dfrac{250}{j100(1+j2)(1+j0.5)}=\\dfrac{250}{j100\\cdot(j2.5)}=\\dfrac{250}{-250}=-1$！曲线<strong>精确穿过 $(-1,j0)$</strong>；</li><li>$\\omega\\to+\\infty$：相对阶次 $n-m=3$，相角趋于 $-270^\\circ$，从第二象限沿正虚轴左侧趋于原点 $O$。</li></ul></li><li><strong>Bode 图绘制：</strong><ul><li>低频段（$\\omega \\lt 50$）：斜率 $-20\\,\\mathrm{dB/dec}$，延长线过 $(1,\\,20\\lg 250=47.96\\,\\mathrm{dB})$ 与 $(250,\\,0\\,\\mathrm{dB})$；在 $\\omega_1=50$ 处 $L_{\\text{渐}}(50)=20\\lg(250/50)=20\\lg 5\\approx +13.98\\,\\mathrm{dB}$；</li><li>中频段（$50 \\lt \\omega \\lt 200$）：斜率 $-40\\,\\mathrm{dB/dec}$，在 $\\omega_2=200$ 处 $L_{\\text{渐}}(200)=13.98-40\\lg 4\\approx -10.10\\,\\mathrm{dB}$；</li><li>高频段（$\\omega \\gt 200$）：斜率 $-60\\,\\mathrm{dB/dec}$；</li><li>相频曲线：$\\varphi(\\omega)=-90^\\circ-\\arctan(0.02\\omega)-\\arctan(0.005\\omega)$，由 $-90^\\circ$ 单调降至 $-270^\\circ$，在 $\\omega_g=100\\,\\mathrm{rad/s}$ 处精确穿过 $-180^\\circ$。</li></ul></li><li><strong>精确稳定裕度与劳斯复核：</strong>$$K_g=\\frac{1}{|G(j100)|}=1\\;(0\\,\\mathrm{dB}),\\qquad \\omega_c=100\\,\\mathrm{rad/s},\\qquad \\gamma=180^\\circ+\\varphi(100)=0^\\circ$$闭环特征方程 $0.0001s^3+0.025s^2+s+250=0$ 满足 $a_2 a_1-a_3 a_0=0.025\\times 1-0.0001\\times 250=0$，可分解为 $0.0001(s+250)(s^2+100^2)=0$，证实<strong>闭环临界稳定</strong>。</li></ol></div></details>",
        "noteHtml": "<ul><li><strong>超高危考试陷阱——Bode 渐近线误判失稳！</strong>若仅用渐近折线求 $\\omega_c$，会算出 $\\omega_{c,\\text{渐}}=50\\sqrt{5}\\approx 111.8\\,\\mathrm{rad/s} \\gt 100$，且 $L_{\\text{渐}}(100)=+1.94\\,\\mathrm{dB} \\gt 0$，从而<strong>错误得出“$K_g=-1.94\\,\\mathrm{dB}$、$\\gamma=-6.4^\\circ$、闭环不稳定”</strong>！原因是在 $\\omega=100$ 处，距离两个转折点 $50$ 与 $200$ 均仅差 1 倍频程，两项精确修正值各为 $-10\\lg(1+0.5^2)=-0.97\\,\\mathrm{dB}$，合计 $-1.94\\,\\mathrm{dB}$，恰好把幅值拉回精确 $0\\,\\mathrm{dB}$！<strong>凡渐近线交点紧邻 $\\omega_g$ 时，必须用精确表达式复核 $|G(j\\omega_g)|$！</strong></li></ul>"
      },
      {
        "id": "hw-5-13",
        "pageLabel": "题 5-13",
        "title": "由图 5-41 四幅开环奈氏图判断闭环稳定性（含半次穿越、完整曲线与辅助圆弧）",
        "level": "normal",
        "levelText": "红圈高频拓展",
        "images": [
          {
            "src": "../作业/配图/hw_5-13.png",
            "cap": "第五章作业 · 题 5-13 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>已知系统开环频率特性的奈氏图如图 5-41 所示，试判断闭环系统的稳定性。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>图 a）</strong>：$P_R=0,\\,N=1-1=0\\implies Z_R=0$，<strong>闭环系统稳定</strong>；</li><li><strong>图 b）</strong>：$P_R=0,\\,N=\\frac{1}{2}-1=-\\frac{1}{2}\\implies Z_R=0-2(-\\frac{1}{2})=1$，<strong>闭环系统不稳定</strong>（有 1 个闭环右极点）；</li><li><strong>图 c）</strong>：完整曲线（$\\omega\\in(-\\infty,+\\infty)$），$P_R=1,\\,N_{\\text{全}}=+1$（或仅正频段 $N=1-\\frac{1}{2}=+\\frac{1}{2}$）$\\implies Z_R=1-1=0$，<strong>闭环系统稳定</strong>；</li><li><strong>图 d）</strong>：最小相位 II 型系统，$P_R=0$，补无穷大顺时针 $180^\\circ$ 辅助圆弧产生 1 次负穿越（$N=-1$）$\\implies Z_R=0-2(-1)=2$，<strong>闭环系统不稳定</strong>（有 2 个闭环右极点）。</li></ul></div><p>统一采用穿越法判据：仅统计 $\\omega:0^+\\to+\\infty$ 正频段（含必要的无穷远辅助圆弧）对 $(-1,j0)$ 左侧负实轴 $(-\\infty,-1)$ 的穿越，<strong>由上向下为正穿越（$+1$），由下向上为负穿越（$-1$），起点/终点落在该区间上按方向计 $\\pm\\frac{1}{2}$</strong>，再由 $Z_R=P_R-2N$ 算闭环右极点数（若给出完整曲线 $\\omega:-\\infty\\to+\\infty$，则用 $Z_R=P_R-N_{\\text{全}}$）：</p><ol><li><strong>图 a）：</strong>已知开环稳定 $\\implies P_R=0$。$\\omega=0^+$ 从第三象限 $-j\\infty$ 出发（I 型，补 $+\\mathrm{Re}$ 无穷远顺时针 $90^\\circ$ 大圆弧至 $-j\\infty$，不穿越负实轴）。沿箭头在 $(-\\infty,-1)$ 上先由下向上穿 1 次（$-1$），再在 $(-1,j0)$ 左侧由上向下穿回 1 次（$+1$）；最右侧穿越位于 $(-1,0)$ 内不计。故 $N=1-1=0$，$Z_R=0-0=0\\implies$ <strong>闭环稳定</strong>。</li><li><strong>图 b）：</strong>已知开环稳定 $\\implies P_R=0$。$\\omega=0$ 为有限值起点（<strong>0 型系统，无积分环节，不可补无穷大圆弧！</strong>），位于 $(-\\infty,-1)$ 上且沿箭头<strong>向下</strong>离开负实轴，记<strong>正半次穿越 $+\\frac{1}{2}$</strong>；随后绕回并从下方<strong>向上</strong>穿过 $(-\\infty,-1)$ 一次（位于 $(-1,j0)$ 左侧），记<strong>负穿越 $-1$</strong>；后续穿过实轴均在 $(-1,j0)$ 右侧，不计入。故净穿越 $N=+\\frac{1}{2}-1=-\\frac{1}{2}$，代入得 $Z_R=0-2(-\\frac{1}{2})=1\\implies$ <strong>闭环不稳定</strong>（镜像补全后可直观看出完整曲线顺时针包围 $(-1,j0)$ 整整 1 圈，$N_{\\text{全}}=-1$）。</li><li><strong>图 c）：</strong>已知 $P_R=1$，且原点旁同时标出 $\\omega\\to -\\infty$ 与 $\\omega\\to+\\infty$，说明图中画的是<strong>完整奈氏曲线（$\\omega:-\\infty\\to+\\infty$）</strong>！沿箭头追踪：正频段 $\\omega:0\\to+\\infty$ 从最左端 $(-\\infty,-1)$ 向上离开（$-\\frac{1}{2}$），经上方大环后在 $(-1,j0)$ 左侧的交叉点<strong>由上向下</strong>穿过负实轴（$+1$），沿小环底部回原点 $\\implies$ 正频段净穿越 $N=1-\\frac{1}{2}=+\\frac{1}{2}$（等价于完整曲线逆时针包围 $(-1,j0)$ 1 圈，$N_{\\text{全}}=+1$）。因此 $Z_R=P_R-2N=1-2(\\frac{1}{2})=0$（或 $Z_R=P_R-N_{\\text{全}}=1-1=0$）$\\implies$ <strong>闭环稳定</strong>。</li><li><strong>图 d）：</strong>已知开环最小相位 $\\implies P_R=0$。$\\omega=0^+$ 在第二象限负实轴上方无穷远（且右侧标出 $\\omega=0$ 在 $+\\mathrm{Re}$ 无穷远），属 <strong>II 型系统（$\\nu=2$）</strong>。按约定从 $+\\mathrm{Re}$ 无穷远沿<strong>顺时针</strong>画 $180^\\circ$ 辅助大圆弧绕经第四、三象限连向第二象限 $\\omega=0^+$，该圆弧必然<strong>由下向上</strong>穿过 $(-\\infty,-1)$ 一次（$N_-=1$）；有限频段全在第二象限无穿越。故 $N=-1$，$Z_R=0-2(-1)=2\\implies$ <strong>闭环不稳定</strong>。</li></ol></div></details>",
        "noteHtml": "<ul><li><strong>纠正图 b）旧书铅笔错误</strong>：书页上方曾错误算出 $N=\\frac{1}{2},\\,Z_R=-1$（$Z_R$ 为右极点个数，<strong>绝不可能为负数</strong>！）并误画了虚线大圆弧。记住：起点 $\\omega=0$ 在有限点时绝不补大圆弧，离开负实轴向下为 $+\\frac{1}{2}$、再向上穿回为 $-1$，合得 $N=-\\frac{1}{2}\\implies Z_R=1$。</li><li><strong>区分图 c）完整曲线 vs 半曲线</strong>：看到同时标注 $\\omega\\to -\\infty$ 与 $\\omega\\to+\\infty$ 时，直接用完整围线公式 $Z_R=P_R-N_{\\text{全}}$，切勿把整圈绕数再乘以 $2$！</li></ul>"
      },
      {
        "id": "hw-5-14",
        "pageLabel": "题 5-14",
        "title": "开环右极点 $P_R=2$ 下的 Nyquist 与 Bode 判稳及稳定裕度标注",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_5-14.png",
            "cap": "第五章作业 · 题 5-14 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>图 5-42 为某一系统的开环幅相频率特性曲线和另一系统的开环对数幅相频率特性曲线，$P_R$ 为开环右极点数。试判断两系统的闭环稳定性，并分别在两图中标注相角裕度和幅值裕度。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>图 a）（Nyquist 图，$P_R=2$）：</strong><ul><li>正频段在 $(-\\infty,-1)$ 上共有 <strong>2 次负穿越</strong>（$N_+=0,\\,N_-=2\\implies N=-2$），闭环右极点数 $Z_R=P_R-2N=2-2(-2)=6$，<strong>闭环系统不稳定</strong>（有 6 个闭环右极点）；</li><li>稳定裕度标注：与负实轴交点 $\\omega_{g1}$（外圈）、$\\omega_{g2}$（内圈）均在 $(-1,j0)$ 左侧，故 $|G(j\\omega_g)| \\gt 1$，对应幅值裕度 $K_g=\\frac{1}{|G(j\\omega_g)|} \\lt 1$（负 $\\mathrm{dB}$）；与单位圆交点 $\\omega_c$（外圈上方、内圈下方及内圈上方趋近原点处）处相角裕度 $\\gamma=180^\\circ+\\varphi(\\omega_c)$（位于负实轴上方第二象限的交点为负相角裕度 $\\gamma \\lt 0$）。</li></ul></li><li><strong>图 b）（Bode 图，$P_R=2$）：</strong><ul><li>在 $L(\\omega) \\gt 0$ 频段内，相频曲线对 $-\\pi$ 线共发生 <strong>2 次正穿越、1 次负穿越</strong>（$N=2-1=+1$），闭环右极点数 $Z_R=P_R-2N=2-2(1)=0$，<strong>闭环系统稳定</strong>（属于<strong>条件稳定系统</strong>）；</li><li>稳定裕度标注：最右侧常规交界频率处，$\\omega_{c3}$（第三个 $L=0$ 交点）对应正相角裕度 $\\gamma_3=\\pi+\\varphi(\\omega_{c3}) \\gt 0$，$\\omega_{g5}$（最右侧 $\\varphi=-\\pi$ 交点）对应正幅值裕度 $K_{g5}(\\mathrm{dB})=-L(\\omega_{g5}) \\gt 0$；同时作为条件稳定系统，中低频还存在增益下限（$\\omega_{g2},\\,\\omega_{g4}$ 处 $L \\gt 0$，增益降过多将失稳）与中间增益上限（$\\omega_{g3}$ 处 $L \\lt 0$）。</li></ul></li></ul></div><h4>图 a）Nyquist 图判稳与裕度分析（$P_R=2$）</h4><ol><li><strong>追踪 $\\omega:0\\to+\\infty$ 轨迹与穿越计数：</strong>曲线始于正实轴（单位圆外）的 $\\omega=0$，向下顺时针绕经第四、第三象限，在远左侧<strong>由下向上</strong>穿过 $(-\\infty,-1)$（<strong>第 1 次负穿越，$N_-=1$</strong>）；经第二象限外顶弧穿过单位圆并沿内环右侧向下绕经第三象限，在内环左侧（$(-1,j0)$ 左侧）再次<strong>由下向上</strong>穿过 $(-\\infty,-1)$（<strong>第 2 次负穿越，$N_-=2$</strong>）；随后沿内环顶弧（箭头顺时针向右）再次穿过单位圆并从第二象限进入原点 $O$。</li><li><strong>代入奈氏判据：</strong>$N=N_+-N_-=0-2=-2$，故 $Z_R=P_R-2N=2-2(-2)=6 \\neq 0\\implies$ <strong>闭环不稳定</strong>（书上“$N=-2,\\,Z_R=6$”旁打的 ✗ 即表示闭环不稳定）。</li><li><strong>裕度标注要点（并纠正书页手写误区）：</strong><ul><li>幅值裕度 $K_g=\\dfrac{1}{|G(j\\omega_g)|}$：原点 $O$ 到负实轴交点 $\\omega_g$ 的水平线段长度是 <strong>$|G(j\\omega_g)|$</strong>（而非 $K_g$ 本身！书页下方双箭头量的是 $|G(j\\omega_{g2})| \\gt 1$，取倒数后 $K_g \\lt 1$ 即负分贝）；</li><li>相角裕度 $\\gamma$：自原点引射线过单位圆交点 $\\omega_c$，该射线与<strong>负实轴</strong>之间的有向夹角即为 $\\gamma$（交点在负实轴下方第三象限为正，在负实轴上方第二象限为负）。由于系统已不稳定（$Z_R=6$），该图不具备正的稳定裕度。</li></ul></li></ol><h4>图 b）Bode 图判稳与裕度分析（$P_R=2$）</h4><ol><li><strong>划定 $L(\\omega) \\gt 0$ 有效区间：</strong>由图上三条竖直对齐线可见，$L(\\omega)$ 与 $0\\,\\mathrm{dB}$ 轴有 3 个交点 $\\omega_{c1} \\lt \\omega_{c2} \\lt \\omega_{c3}$，使 $L(\\omega) \\gt 0$ 的有效区间为 $[0,\\,\\omega_{c1})$ 与 $(\\omega_{c2},\\,\\omega_{c3})$；其余区间（$(\\omega_{c1},\\,\\omega_{c2})$ 及 $(\\omega_{c3},\\,+\\infty)$）因 $L(\\omega) \\lt 0$，<strong>相频穿越一律不计</strong>！</li><li><strong>在有效区间内数 $\\varphi(\\omega)$ 对 $-\\pi$ 线的穿越：</strong>（Bode 图上由下向上穿过 $-\\pi$ 为正穿越 $+1$，由上向下为负穿越 $-1$）<ul><li>区间 $[0,\\,\\omega_{c1})$：先由上向下穿 $-\\pi$ 一次（$-1$），再由下向上穿 $-\\pi$ 一次（$+1$）；</li><li>区间 $(\\omega_{c1},\\,\\omega_{c2})$：$L \\lt 0$，忽略其中向下的穿越；</li><li>区间 $(\\omega_{c2},\\,\\omega_{c3})$：由下向上穿 $-\\pi$ 一次（$+1$）；</li><li>区间 $(\\omega_{c3},\\,+\\infty)$：$L \\lt 0$，忽略最右侧向下的穿越。</li></ul>合计 $N_+=2,\\,N_-=1\\implies N=N_+-N_-=+1$。代入判据得 $Z_R=P_R-2N=2-2(1)=0\\implies$ <strong>闭环系统稳定</strong>！</li><li><strong>稳定裕度标注：</strong><ul><li><strong>相角裕度 $\\gamma_i=\\pi+\\varphi(\\omega_{ci})$</strong>（在 $L(\\omega)=0$ 处量 $\\varphi(\\omega)$ 相对 $-\\pi$ 线的高度）：$\\omega_{c1}$ 处 $\\gamma_1 \\gt 0$；$\\omega_{c2}$ 处 $\\gamma_2 \\lt 0$（上升穿越）；最右侧常规剪切频率 $\\omega_{c3}$ 处 $\\gamma_3 \\gt 0$；</li><li><strong>幅值裕度 $K_{gi}(\\mathrm{dB})=-L(\\omega_{gi})$</strong>（在 $\\varphi(\\omega)=-\\pi$ 处量 $0\\,\\mathrm{dB}$ 线到 $L(\\omega)$ 的有向距离）：$\\omega_{g5}$（最右）与 $\\omega_{g3}$ 处 $L \\lt 0$，提供<strong>正幅值裕度</strong>（允许增益增大的上限）；$\\omega_{g2}$ 与 $\\omega_{g4}$ 处 $L \\gt 0$（$K_g \\lt 0\\,\\mathrm{dB}$），标定<strong>增益减小的下限</strong>（增益过小会导致正穿越丢失而失稳）。</li></ul></li></ol></div></details>",
        "noteHtml": "<ul><li><strong>Bode 图与 Nyquist 图穿越方向相反！</strong>Nyquist 图负实轴“上穿下”为正穿越；Bode 图相频线“下穿上（相角增大越过 $-\\pi$）”为正穿越，切勿混淆！</li><li><strong>纠错图 a）书上手写标注</strong>：原点到 $\\omega_g$ 的距离是 $|G(j\\omega_g)|$ 不是 $K_g$；相角裕度 $\\gamma$ 应从负实轴量到 $O\\text{–}\\omega_c$ 射线，而不是从正实轴绕一整圈量 $\\varphi(\\omega_c)$。</li><li><strong>图 b）条件稳定系统不可只凭“有 $\\gamma_2 \\lt 0$ 或 $K_{g4} \\lt 0$”就判失稳</strong>：对于 $P_R \\gt 0$ 或多交界频率系统，必须先用完整奈氏/Bode 穿越判据求 $Z_R$，不能套用最小相位单交界系统“$\\gamma \\gt 0, K_g \\gt 0\\,\\mathrm{dB}$ 才稳定”的简化结论！</li></ul>"
      },
      {
        "id": "hw-5-17(c)(g)",
        "pageLabel": "题 5-17(c)(g)",
        "title": "由对数幅频渐近线直接反求开环增益 $K$",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_5-17.png",
            "cap": "第五章作业 · 题 5-17(c)(g) 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>已知 Bode 图中对数幅频渐近线的形状与相应的分贝值及频率值（图 5-43），试确定开环增益 $K$ 值（老师打勾必做：<strong>c）、g）</strong>）。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>图 c）</strong>：$K=10^{L/20}$；</li><li><strong>图 g）</strong>：$K=\\dfrac{\\omega_c^3}{\\omega_1\\omega_2}$。</li></ul></div><h4>图 c）推导</h4><ol><li>最低频段斜率为 $0\\,\\mathrm{dB/dec}$，说明系统为 <strong>0 型系统（$\\nu=0$）</strong>。</li><li>对 0 型系统，低频渐近线方程恒为 $L_{\\text{低}}(\\omega)=20\\lg K$。由图直接读出低频平台高度为 $L$，故：$$20\\lg K=L\\implies K=10^{L/20}$$（后面的 $-20$、$-40\\,\\mathrm{dB/dec}$ 折线及 $\\omega_c$ 仅决定转折频率位置，不影响低频静态增益 $K$！）</li></ol><h4>图 g）推导（两种方法互验）</h4><p><strong>方法一（分段斜率递推法）：</strong></p><ol><li>由图知：$\\omega \\lt \\omega_1$ 斜率 $-20\\,\\mathrm{dB/dec}$（I 型，$\\nu=1$）；$\\omega_1 \\lt \\omega \\lt \\omega_2$ 斜率 $-40\\,\\mathrm{dB/dec}$；$\\omega \\gt \\omega_2$ 斜率 $-60\\,\\mathrm{dB/dec}$，并在 $\\omega_c$ 处穿过 $0\\,\\mathrm{dB}$ 轴。</li><li>从 $L(\\omega_c)=0$ 向左逐段反推各转折点高度：$$L(\\omega_2)=0+60\\lg\\frac{\\omega_c}{\\omega_2},\\qquad L(\\omega_1)=L(\\omega_2)+40\\lg\\frac{\\omega_2}{\\omega_1}=60\\lg\\frac{\\omega_c}{\\omega_2}+40\\lg\\frac{\\omega_2}{\\omega_1}$$</li><li>另一方面，最低频段（I 型）满足 $L(\\omega_1)=20\\lg K-20\\lg\\omega_1=20\\lg\\dfrac{K}{\\omega_1}$。联立并同除以 $20$：$$\\lg\\frac{K}{\\omega_1}=3\\lg\\frac{\\omega_c}{\\omega_2}+2\\lg\\frac{\\omega_2}{\\omega_1}=\\lg\\left(\\frac{\\omega_c^3}{\\omega_2^3}\\cdot\\frac{\\omega_2^2}{\\omega_1^2}\\right)=\\lg\\frac{\\omega_c^3}{\\omega_1^2\\omega_2}\\implies K=\\frac{\\omega_c^3}{\\omega_1\\omega_2}$$</li></ol><p><strong>方法二（高频渐近幅值秒杀验算）：</strong></p><p>该渐近线对应最小相位系统 $G(s)=\\dfrac{K}{s(s/\\omega_1+1)(s/\\omega_2+1)}$。在 $\\omega \\gt \\omega_2$ 段，渐近幅值为 $|G(j\\omega)|_{\\text{渐}}=\\dfrac{K}{\\omega\\cdot(\\omega/\\omega_1)\\cdot(\\omega/\\omega_2)}=\\dfrac{K\\omega_1\\omega_2}{\\omega^3}$。令 $|G(j\\omega_c)|_{\\text{渐}}=1$，一步得 $K=\\dfrac{\\omega_c^3}{\\omega_1\\omega_2}$！</p></div></details>",
        "noteHtml": "<ul><li><strong>图 c）心理陷阱</strong>：看到图上标了 $\\omega_c$ 就硬想把 $\\omega_c$ 凑进答案——其实 0 型系统只要给了低频高度 $L$，立刻就是 $K=10^{L/20}$，与后面折几次完全无关！</li><li><strong>图 g）通式速记</strong>：利用“每跨过一个极点 $\\omega_i$ 乘一次 $(\\omega/\\omega_i)$、跨过一个零点 $\\omega_j$ 除一次 $(\\omega/\\omega_j)$”的高频渐近幅值法，3 秒就能同时验算所有同类型题，绝不会算错指数！</li></ul>"
      },
      {
        "id": "hw-5-17(a)(e)",
        "pageLabel": "题 5-17(a)(e)",
        "title": "由对数幅频渐近线反求开环增益 $K$（附其余子图速查总表）",
        "level": "normal",
        "levelText": "红圈高频拓展",
        "images": [
          {
            "src": "../作业/配图/hw_5-17.png",
            "cap": "第五章作业 · 题 5-17(a)(e) 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>已知 Bode 图中对数幅频渐近线的形状与相应的分贝值及频率值（图 5-43），试确定红圈题 <strong>a）、e）</strong> 的开环增益 $K$ 值（并附 b, d, f, h 速查核对）。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>图 a）</strong>：$K=10^{L/20}$；</li><li><strong>图 e）</strong>：$K=\\omega_c^2$。</li><li><em>图 5-43 其余子图速查：</em>b）$K=10^{L/20}$；d）$K=\\omega_c$；f）$K=\\dfrac{\\omega_c^2}{\\omega_1}$；h）$K=\\dfrac{\\omega_2\\omega_c}{\\omega_1}$。</li></ul></div><ol><li><strong>图 a）：</strong>最低频段水平（0 型，$\\nu=0$），纵坐标为 $L$，故 $20\\lg K=L\\implies K=10^{L/20}$。</li><li><strong>图 e）：</strong>单一直线斜率为 $-40\\,\\mathrm{dB/dec}$（II 型，$\\nu=2$），方程 $L(\\omega)=20\\lg K-40\\lg\\omega$。代入 $L(\\omega_c)=0$ 得 $20\\lg K=40\\lg\\omega_c=20\\lg(\\omega_c^2)\\implies K=\\omega_c^2$。</li><li><strong>附 f）、h）高频渐近幅值速推：</strong><ul><li>f）：$G(s)=\\dfrac{K}{s(s/\\omega_1+1)}$，在 $\\omega_c \\gt \\omega_1$ 处 $\\dfrac{K}{\\omega_c(\\omega_c/\\omega_1)}=1\\implies K=\\dfrac{\\omega_c^2}{\\omega_1}$；</li><li>h）：$G(s)=\\dfrac{K(s/\\omega_2+1)}{s(s/\\omega_1+1)}$，在 $\\omega_c \\gt \\omega_2$ 处 $\\dfrac{K(\\omega_c/\\omega_2)}{\\omega_c(\\omega_c/\\omega_1)}=1\\implies K=\\dfrac{\\omega_2\\omega_c}{\\omega_1}$。</li></ul></li></ol></div></details>",
        "noteHtml": "<ul><li><strong>$\\nu$ 型系统低频延长线公式</strong>：$K=\\omega_0^\\nu$ 仅当 $\\omega_0$ 是<strong>最低频直线（或其延长线）</strong>与 $0\\,\\mathrm{dB}$ 轴的交点时才成立！若 $\\omega_c$ 落在折转之后的高频段（如 f、g、h），必须折算回低频段或用渐近幅值 $|G(j\\omega_c)|_{\\text{渐}}=1$ 求解。</li></ul>"
      },
      {
        "id": "hw-5-18(a)(e)(h)",
        "pageLabel": "题 5-18(a)(e)(h)",
        "title": "由最小相位系统对数幅频图反求传递函数并绘相频草图",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_5-18a.png",
            "cap": "第五章作业 · 题 5-18(a)(e)(h) 教材原题"
          },
          {
            "src": "../作业/配图/hw_5-18b.png",
            "cap": "第五章作业 · 题 5-18(a)(e)(h) 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>对于图 5-44 所示的最小相位系统，试写出其传递函数，并绘出相应的对数相频特性的大致图形（老师打勾必做：<strong>a）、e）、h）</strong>）。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>图 a）</strong>：$G(s)=\\dfrac{10(s^2+0.2s+1)}{100s^2+4s+1}=\\dfrac{0.1(s^2+0.2s+1)}{s^2+0.04s+0.01}$；相频从 $0^\\circ$ 经 $\\omega=0.1$ 陡降至谷底约 $-168.5^\\circ$（$\\omega\\approx 0.39$），再经 $\\omega=1$ 陡升回 $0^\\circ$（倒 U 形深谷）。</li><li><strong>图 e）</strong>：$G(s)=\\dfrac{0.25(4s+1)}{s^2(0.25s+1)}=\\dfrac{4(s+0.25)}{s^2(s+4)}$；相频从 $-180^\\circ$ 先抬升，在 $\\omega=1\\,\\mathrm{rad/s}$ 达对称极大值 $-118.1^\\circ$，随后回落至 $-180^\\circ$（拱形）。</li><li><strong>图 h）</strong>：$G(s)=\\dfrac{10\\sqrt{10}\\,s}{(100s+1)(10s+1)}\\approx\\dfrac{31.62\\,s}{(100s+1)(10s+1)}$；相频从 $+90^\\circ$ 单调下降，在 $\\omega=\\sqrt{0.01\\times 0.1}\\approx 0.0316\\,\\mathrm{rad/s}$ 处穿过 $0^\\circ$，高频趋于 $-90^\\circ$。</li></ul></div><h4>图 a）详细步骤</h4><ol><li><strong>低频定型别与 $K$：</strong>$\\omega \\lt 0.1$ 水平（0 型），$L=20\\,\\mathrm{dB}\\implies 20\\lg K=20\\implies K=10$。</li><li><strong>逐点读转折频率与斜率变化：</strong><ul><li>$\\omega_1=0.1\\,\\mathrm{rad/s}$：斜率 $0\\to -40\\,\\mathrm{dB/dec}$（$\\Delta=-40$），且标注 $\\zeta_1=0.2\\implies$ 分母二阶振荡环节 $\\dfrac{1}{(s/0.1)^2+2(0.2)(s/0.1)+1}=\\dfrac{1}{100s^2+4s+1}$；</li><li>$\\omega_2=1\\,\\mathrm{rad/s}$：斜率 $-40\\to 0\\,\\mathrm{dB/dec}$（$\\Delta=+40$），且标注 $\\zeta_2=0.1\\implies$ 分子二阶微分环节 $(s/1)^2+2(0.1)(s/1)+1=s^2+0.2s+1$。</li></ul></li><li><strong>合成传函并绘相频：</strong>$G(s)=\\dfrac{10(s^2+0.2s+1)}{100s^2+4s+1}$。相频 $\\varphi(\\omega)=\\operatorname{atan2}(0.2\\omega,1-\\omega^2)-\\operatorname{atan2}(4\\omega,1-100\\omega^2)$。关键点：$\\omega\\to 0\\Rightarrow 0^\\circ$；$\\omega=0.1\\Rightarrow -88.8^\\circ$；$\\omega\\approx 0.39$ 处达极小值 $-168.5^\\circ$；$\\omega=1\\Rightarrow -87.7^\\circ$；$\\omega\\to\\infty\\Rightarrow 0^\\circ$（注意因 $\\zeta_2=0.1 \\lt \\zeta_1=0.2$，右侧回升比左侧下降更陡峭）。</li></ol><h4>图 e）详细步骤</h4><ol><li><strong>定结构：</strong>低频斜率 $-40\\,\\mathrm{dB/dec}$ 为 II 型（$K/s^2$）；$\\omega_1=0.25$ 处 $-40\\to -20$（$+20$）引入分子 $(4s+1)$；$\\omega_2=4$ 处 $-20\\to -40$（$-20$）引入分母 $(0.25s+1)$。故 $G(s)=\\dfrac{K(4s+1)}{s^2(0.25s+1)}$。</li><li><strong>求增益 $K$：</strong>在 $0.25 \\lt \\omega \\lt 4$ 段渐近幅值为 $|G(j\\omega)|_{\\text{渐}}=\\dfrac{K\\cdot 4\\omega}{\\omega^2}=\\dfrac{4K}{\\omega}$。由图知该段在 $\\omega_c=1$ 处穿过 $0\\,\\mathrm{dB}$ 轴，令 $\\dfrac{4K}{1}=1\\implies K=0.25$。（验算：$L(0.25)=0+20\\lg 4=20\\lg K-40\\lg 0.25\\implies K=1/4$。）</li><li><strong>绘相频：</strong>$\\varphi(\\omega)=-180^\\circ+\\arctan(4\\omega)-\\arctan(0.25\\omega)$。$\\omega\\to 0$ 与 $\\omega\\to\\infty$ 均趋于 $-180^\\circ$；在几何中心 $\\omega=\\sqrt{0.25\\times 4}=1\\,\\mathrm{rad/s}$ 处取得对称极大值 $\\varphi_{\\max}=-180^\\circ+\\arctan 4-\\arctan 0.25\\approx -118.1^\\circ$。</li></ol><h4>图 h）详细步骤</h4><ol><li><strong>定结构：</strong>低频斜率 $+20\\,\\mathrm{dB/dec}$ 为纯微分环节 $Ks$；$\\omega_1=0.01$ 处 $+20\\to 0$（$-20$）引入分母 $(100s+1)$；$\\omega_2=0.1$ 处 $0\\to -20$（$-20$）引入分母 $(10s+1)$。故 $G(s)=\\dfrac{Ks}{(100s+1)(10s+1)}$。</li><li><strong>求增益 $K$：</strong>在低频段（$\\omega\\le 0.01$）有 $L(\\omega)=20\\lg K+20\\lg\\omega$。代入已知拐点 $(0.01,\\,-10\\,\\mathrm{dB})$：$$20\\lg K+20\\lg(0.01)=-10\\implies 20\\lg K-40=-10\\implies 20\\lg K=30\\implies K=10^{1.5}=10\\sqrt{10}\\approx 31.62$$（验算水平平台段 $0.01 \\lt \\omega \\lt 0.1$：$|G|_{\\text{渐}}=\\frac{K\\omega}{100\\omega}=\\frac{10^{1.5}}{100}=10^{-0.5}\\implies -10\\,\\mathrm{dB}$，完全精确！）</li><li><strong>绘相频：</strong>$\\varphi(\\omega)=+90^\\circ-\\arctan(100\\omega)-\\arctan(10\\omega)$。从 $+90^\\circ$ 单调降至 $-90^\\circ$：$\\omega=0.01\\Rightarrow +39.3^\\circ$；在 $\\omega=\\sqrt{0.01\\times 0.1}\\approx 0.0316$ 处精确过 $0^\\circ$；$\\omega=0.1\\Rightarrow -39.3^\\circ$。</li></ol></div></details>",
        "noteHtml": "<ul><li><strong>抓出 5-18(a) 书页手写致命错误！</strong>书上铅笔把传函写成 $\\frac{K(s^2+2\\zeta_2\\omega_{n2}s+\\omega_{n2}^2)}{s^2+2\\zeta_1\\omega_{n1}s+\\omega_{n1}^2}$ 且直接代 $K=10$，这样在 $s\\to 0$ 时直流增益变成了 $10\\times\\frac{1^2}{0.1^2}=1000\\,(60\\,\\mathrm{dB})$，整整错了 <strong>100 倍</strong>！辨识传函<strong>必须一律先写尾 1 标准型</strong> $(s/\\omega_n)^2+2\\zeta(s/\\omega_n)+1$，化首 1 时再乘以 $\\omega_{n1}^2/\\omega_{n2}^2$！</li><li><strong>5-18(e) 勿忘把 $K$ 算到底</strong>：书页仅写了带字母 $K$ 的结构式，考试必须代入 $\\omega_c=1$ 算出 $K=0.25$ 才算完成。</li><li><strong>5-18(h) 切忌直接把 $-10\\,\\mathrm{dB}$ 当 $20\\lg K$</strong>！$-10\\,\\mathrm{dB}$ 是中频水平平台高度（不是低频段在 $\\omega=1$ 的值），必须沿 $+20\\,\\mathrm{dB/dec}$ 延伸 2 个十倍频程到 $\\omega=1$，加上 $+40\\,\\mathrm{dB}$ 得 $20\\lg K=+30\\,\\mathrm{dB}$！</li></ul>"
      },
      {
        "id": "hw-5-18(b)(c)(d)(f)",
        "pageLabel": "题 5-18(b)(c)(d)(f)",
        "title": "最小相位系统 Bode 辨识全套红圈变式（含 (e)(f) 双标注对比）",
        "level": "normal",
        "levelText": "红圈高频拓展",
        "images": [
          {
            "src": "../作业/配图/hw_5-18a.png",
            "cap": "第五章作业 · 题 5-18(b)(c)(d)(f) 教材原题"
          },
          {
            "src": "../作业/配图/hw_5-18b.png",
            "cap": "第五章作业 · 题 5-18(b)(c)(d)(f) 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>对于图 5-44 所示的最小相位系统，试写出红圈题 <strong>b）、c）、d）、f）</strong> 的传递函数，并绘出相应的对数相频特性的大致图形。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><ul><li><strong>图 b）</strong>：$G(s)=\\dfrac{0.25s^2}{(0.2s+1)(0.05s+1)}=\\dfrac{25s^2}{(s+5)(s+20)}$；相频 $+180^\\circ\\to 0^\\circ$ 单调下降。</li><li><strong>图 c）</strong>：$G(s)=\\dfrac{4(2s+1)}{s(0.2s+1)(0.1s+1)}=\\dfrac{400(s+0.5)}{s(s+5)(s+10)}$；相频从 $-90^\\circ$ 先抬升至约 $-43.0^\\circ$（$\\omega\\approx 1.22$），再降至 $-180^\\circ$。</li><li><strong>图 d）</strong>：$G(s)=\\dfrac{16s}{(2s+1)(0.2s+1)(0.1s+1)}=\\dfrac{400s}{(s+0.5)(s+5)(s+10)}$；相频 $+90^\\circ\\to -180^\\circ$ 单调下降。</li><li><strong>图 f）</strong>：$G(s)=\\dfrac{0.25(4s+1)}{s^2(0.25s+1)}$（与图 e）完全相同！）；相频从 $-180^\\circ$ 拱升至 $\\omega=1$ 处 $-118.1^\\circ$ 再回落至 $-180^\\circ$。</li></ul></div><ol><li><strong>图 b）：</strong>低频斜率 $+40\\,\\mathrm{dB/dec}$（$Ks^2$），在 $\\omega_1=5$ 折为 $+20$（分母 $0.2s+1$），在 $\\omega_2=20$ 折为 $0$（分母 $0.05s+1$）。低频段过 $(2,\\,0\\,\\mathrm{dB})\\implies 20\\lg K+40\\lg 2=0\\implies K=2^{-2}=0.25$。相频 $\\varphi(\\omega)=+180^\\circ-\\arctan(0.2\\omega)-\\arctan(0.05\\omega)$，在 $\\omega=\\sqrt{5\\times 20}=10$ 处穿过 $+90^\\circ$。</li><li><strong>图 c）：</strong>低频 $-20$（$K/s$），$\\omega_1=0.5$ 折为 $0$（分子 $2s+1$），$\\omega_2=5$ 折为 $-20$（分母 $0.2s+1$），$\\omega_3=10$ 折为 $-40$（分母 $0.1s+1$）。高频段（$\\omega \\gt 10$）渐近幅值 $|G|_{\\text{渐}}=\\dfrac{K(2\\omega)}{\\omega(0.2\\omega)(0.1\\omega)}=\\dfrac{100K}{\\omega^2}$，在 $\\omega_c=20$ 处等于 $1\\implies \\dfrac{100K}{400}=1\\implies K=4$。相频 $\\varphi(\\omega)=-90^\\circ+\\arctan(2\\omega)-\\arctan(0.2\\omega)-\\arctan(0.1\\omega)$，在 $\\omega\\approx 1.22$ 处达极大值 $-43.0^\\circ$，高频趋于 $-180^\\circ$。</li><li><strong>图 d）：</strong>低频 $+20$（$Ks$），在 $0.5,\\,5,\\,10$ 处连续三次 $-20$ 转折，对应三个分母因子 $(2s+1)(0.2s+1)(0.1s+1)$。高频段（$\\omega \\gt 10$）$|G|_{\\text{渐}}=\\dfrac{K\\omega}{(2\\omega)(0.2\\omega)(0.1\\omega)}=\\dfrac{25K}{\\omega^2}$，在 $\\omega_c=20$ 处等于 $1\\implies \\dfrac{25K}{400}=1\\implies K=16$。相频 $\\varphi(\\omega)=+90^\\circ-\\arctan(2\\omega)-\\arctan(0.2\\omega)-\\arctan(0.1\\omega)$，单调从 $+90^\\circ$ 降至 $-180^\\circ$。</li><li><strong>图 f）：</strong>结构与图 e）完全相同：$G(s)=\\dfrac{K(4s+1)}{s^2(0.25s+1)}$。区别仅在于标注方式：图 f）直接标出了低频 $-40\\,\\mathrm{dB/dec}$ 渐近线的延长线与 $0\\,\\mathrm{dB}$ 轴交点 $\\omega_0=0.5$！由 II 型系统公式立刻得 $K=\\omega_0^2=0.5^2=0.25$（反推中频段穿 $0\\,\\mathrm{dB}$ 交点为 $\\omega_c=4K=1$，与图 e）严丝合缝！）。</li></ol></div></details>",
        "noteHtml": "<ul><li><strong>图 c）与图 d）对比</strong>：两图在 $\\omega \\gt 0.5$ 之后的所有拐点（$5, 10, 20$）和高度完全重合，唯一差异是 $\\omega \\lt 0.5$ 的斜率（c 为 $-20$，d 为 $+20$），导致 $K$ 差 $0.5^{-2}=4$ 倍（$4$ vs $16$），且相频起始角相差 $180^\\circ$（$-90^\\circ$ vs $+90^\\circ$）。</li><li><strong>图 e）与图 f）对比</strong>：同一系统的两种考法——给中频 $\\omega_c$ 时用渐近幅值求 $K$；给低频延长线交点 $\\omega_0$ 时直接用 $K=\\omega_0^\\nu$ 一步出数！</li></ul>"
      },
      {
        "id": "hw-5-19",
        "pageLabel": "题 5-19",
        "title": "戴老师第24讲点名必懂核心题：由三个最小相位系统开环 Bode 图比较 $t_s$ 与 $M_p$",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_5-19.png",
            "cap": "第五章作业 · 题 5-19 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>已知三个最小相位系统 I、II、III，开环系统的对数幅频特性的渐近线如图 5-45 所示，关于系统对单位阶跃输入响应的调整时间和超调量下列说法正确的是：</p><p>（A）$t_{s1} \\gt t_{s2} \\gt t_{s3}$　（B）$t_{s1} \\lt t_{s2} \\lt t_{s3}$　（C）$M_{p2} \\lt M_{p1} \\lt M_{p3}$　（D）$M_{p1} \\lt M_{p2} \\lt M_{p3}$　（E）$M_{p3} \\lt M_{p2} \\lt M_{p1}$</p><p><em>（注：戴老师第 24 讲 77:48 特别强调：“第五章作业最后那道题，大家无论如何一定要理解透彻！”）</em></p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class='hw-ans-lead'><strong>核心结论：</strong><p><strong>正确选项为：（B）和（D）</strong>，即：</p><ul><li><strong>调整时间：$t_{s1} \\lt t_{s2} \\lt t_{s3}$【选（B）】</strong>；</li><li><strong>超调量：$M_{p1} \\lt M_{p2} \\lt M_{p3}$【选（D）】</strong>。</li></ul></div><h4>第一步：写出三个最小相位系统的开环结构与剪切频率</h4><ul><li><strong>系统 I：</strong>低频 $-20\\,\\mathrm{dB/dec}$，$\\omega_1$ 折为 $-40$，$\\omega_3$ 折回 $-20$ 并于 <strong>$\\omega_{c1}=\\omega_5$</strong> 穿 $0\\,\\mathrm{dB}$：$$G_1(s)=\\frac{K_1(s/\\omega_3+1)}{s(s/\\omega_1+1)},\\qquad K_1=\\frac{\\omega_3\\omega_5}{\\omega_1}$$</li><li><strong>系统 II：</strong>与系统 I 折线完全平行（零极点位置 $\\omega_1,\\,\\omega_3$ 完全相同，仅开环增益 $K_2 \\lt K_1$ 整体下移），于 <strong>$\\omega_{c2}=\\omega_4$</strong> 穿 $0\\,\\mathrm{dB}$：$$G_2(s)=\\frac{K_2(s/\\omega_3+1)}{s(s/\\omega_1+1)},\\qquad K_2=\\frac{\\omega_3\\omega_4}{\\omega_1} \\lt K_1$$</li><li><strong>系统 III：</strong>低频 $-40\\,\\mathrm{dB/dec}$（II 型），$\\omega_1$ 折为 $-20$ 并于 <strong>$\\omega_{c3}=\\omega_2$</strong> 穿 $0\\,\\mathrm{dB}$，$\\omega_3$ 再折回 $-40$：$$G_3(s)=\\frac{K_3(s/\\omega_1+1)}{s^2(s/\\omega_3+1)},\\qquad K_3=\\omega_1\\omega_2$$</li></ul><h4>第二步：比较调整时间 $t_s$（看剪切频率 $\\omega_c$ 与中频带宽）</h4><p>由图 5-45 直接读出三个系统的剪切频率大小关系为：</p>$$\\omega_{c1}=\\omega_5 \\gt \\omega_{c2}=\\omega_4 \\gt \\omega_{c3}=\\omega_2$$<p>开环剪切频率 $\\omega_c$ 越高，对应闭环频带越宽、系统响应越快，调整时间 $t_s$（近似与 $1/\\omega_c$ 成正比，且相角裕度大时振荡衰减也更快）越短。因此必有：</p>$$t_{s1} \\lt t_{s2} \\lt t_{s3}\\quad\\Longrightarrow\\quad\\textbf{选（B）}$$<h4>第三步：严密证明超调量排序 $M_{p1} \\lt M_{p2} \\lt M_{p3}$（看相角裕度 $\\gamma$ 与中频 $-20\\,\\mathrm{dB/dec}$ 宽度）</h4><ol><li><strong>比较系统 I 与系统 II（核心考点！）：</strong>两者共有相同的相频函数 $\\varphi_{1,2}(\\omega)=-90^\\circ-\\arctan\\frac{\\omega}{\\omega_1}+\\arctan\\frac{\\omega}{\\omega_3}$，故相角裕度函数为：$$\\gamma(\\omega)=90^\\circ+\\arctan\\frac{\\omega}{\\omega_3}-\\arctan\\frac{\\omega}{\\omega_1}=90^\\circ+\\arctan\\frac{\\omega_1}{\\omega}-\\arctan\\frac{\\omega_3}{\\omega}$$对其求导得：$$\\gamma'(\\omega)=\\frac{(\\omega_3-\\omega_1)(\\omega^2-\\omega_1\\omega_3)}{(\\omega_3^2+\\omega^2)(\\omega_1^2+\\omega^2)}$$因 $\\omega_5 \\gt \\omega_4 \\gt \\omega_3 \\gt \\sqrt{\\omega_1\\omega_3}$，在 $(\\omega_3,+\\infty)$ 上恒有 <strong>$\\gamma'(\\omega) \\gt 0$</strong>！这意味着 $\\omega_c$ 离左侧 $-40\\to -20$ 拐点 $\\omega_3$ <strong>越远</strong>（中频 $-20\\,\\mathrm{dB/dec}$ 段越宽），相角裕度越大：$$\\gamma_1=\\gamma(\\omega_5) \\gt \\gamma_2=\\gamma(\\omega_4)=\\arctan\\frac{\\omega_4}{\\omega_3}+\\arctan\\frac{\\omega_1}{\\omega_4} \\gt 45^\\circ$$因此<strong>系统 I 的相角裕度大于系统 II</strong>，超调量 <strong>$M_{p1} \\lt M_{p2}$</strong>！</li><li><strong>比较系统 II 与系统 III：</strong>系统 III 的相角裕度为：$$\\gamma_3=\\arctan\\frac{\\omega_2}{\\omega_1}-\\arctan\\frac{\\omega_2}{\\omega_3}$$与系统 I、II 相比，系统 III 不仅中频 $-20\\,\\mathrm{dB/dec}$ 段<strong>最窄</strong>（左右两侧在 $\\omega_1,\\,\\omega_3$ 均受 $-40\\,\\mathrm{dB/dec}$ 段夹击，导致 $\\gamma_3$ 显著小于 $\\gamma_2$），而且还是含低频零点的 <strong>II 型系统</strong>（稳态速度误差为零要求阶跃响应超调面积与下冲面积平衡，天然带来大超调）。因此 $\\gamma_1 \\gt \\gamma_2 \\gt \\gamma_3$，对应超调量：$$M_{p1} \\lt M_{p2} \\lt M_{p3}\\quad\\Longrightarrow\\quad\\textbf{选（D）}$$</li><li><strong>数值阶跃仿真独立验算（取典型几何比例 $\\omega_1=1,\\,\\omega_2=2,\\,\\omega_3=4,\\,\\omega_4=8,\\,\\omega_5=16$）：</strong><ul><li>系统 I：$\\gamma_1=79.8^\\circ$，$M_{p1}=9.3\\%$，$t_{s1}(2\\%)=0.645\\,\\mathrm{s}$；</li><li>系统 II：$\\gamma_2=71.9^\\circ$，$M_{p2}=13.3\\%$，$t_{s2}(2\\%)=0.888\\,\\mathrm{s}$；</li><li>系统 III：$\\gamma_3=36.9^\\circ$，$M_{p3}=43.4\\%$，$t_{s3}(2\\%)=4.137\\,\\mathrm{s}$。</li></ul>精确阶跃响应完美验证 $t_{s1} \\lt t_{s2} \\lt t_{s3}$ 且 $M_{p1} \\lt M_{p2} \\lt M_{p3}$！</li></ol></div></details>",
        "noteHtml": "<ul><li><strong>第一大坑：漏选成单选！</strong>本题同时问“调整时间和超调量”，选项（A）（B）比 $t_s$、（C）（D）（E）比 $M_p$，是<strong>双选（B）（D）</strong>！书页原铅笔只勾了（B）而漏掉了（D）！</li><li><strong>第二大坑：误用“增益越高超调越大”而错选（C）！</strong>这是戴老师专门点名本题的根本原因！“提高 $K$ 使超调增大”只在 $\\omega_c$ 右侧存在惯性极点（斜率变陡）时成立；本题 $\\omega_3$ 是位于 $\\omega_c$ <strong>左侧的超前零点</strong>（$-40\\to -20$），曲线上移反而把 $\\omega_c$ 推离滞后区、<strong>拉宽了中频 $-20\\,\\mathrm{dB/dec}$ 段</strong>，使 $\\gamma$ 变大、$M_p$ 变小！</li></ul>"
      }
    ]
  },
  {
    "id": "u-hw-ch6",
    "chapter": "hw",
    "isPractice": true,
    "shortTitle": "第六章作业（6-3 ～ 6-13）",
    "title": "第六章 控制系统的综合与校正 · 全部作业精解（9 题全勾）",
    "pptLabel": "教材 p.156–157（黑笔打勾 + 红圈：6-3、6-4、6-5、6-7、6-8、6-9、6-10、6-12、6-13）",
    "replayLabel": "每题配教材原题裁图与 SymPy/NumPy 闭环极点独立验算",
    "slides": [
      {
        "id": "hw-6-3",
        "pageLabel": "题 6-3",
        "title": "由校正前后开环对数幅频特性曲线判别串联校正方式与性能变化",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_6-3.png",
            "cap": "第六章作业 · 题 6-3 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>图 6-24 中，实线分别为两个最小相位系统的开环对数幅频特性曲线，采用串联校正后，曲线由实线变为虚线。请说明应分别采用何种校正方法，系统性能有何改进？</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class=\"hw-ans-lead\"><strong>核心结论 / 最终答案：</strong><p>图 (a)：<strong>串联相位滞后校正</strong>（配合低频增益放大 $\\beta \\gt 1$，$G_c(s) = \\beta\\dfrac{\\tau s+1}{\\beta\\tau s+1}$）——提高低频增益 $K$，<strong>显著减小稳态误差（提高稳态精度）</strong>，同时保持中频剪切频率 $\\omega_c$ 与高频特性基本不变，动态响应速度与高频抗噪能力基本不变、相对稳定性基本维持（相角裕度仅因滞后网络残留负相角而略微减小）。</p><p>图 (b)：<strong>串联相位超前校正</strong>（配合 $1/\\alpha$ 增益补偿，$G_c(s) = \\dfrac{\\tau s+1}{\\alpha\\tau s+1},\\; 0 \\lt \\alpha \\lt 1$）——低频增益不变（稳态精度保持不变），中频段由 $-40\\,\\mathrm{dB/dec}$ 改善为以 $-20\\,\\mathrm{dB/dec}$ 穿越 $0\\,\\mathrm{dB}$ 线且剪切频率右移（$\\omega_c' \\gt \\omega_c$），<strong>显著增大相角裕度 $\\gamma$、减小超调量、增强相对稳定性，并展宽频带、加快动态响应速度（缩短调节时间 $t_s$）</strong>；代价是高频幅值抬高，高频抗干扰能力略有减弱。</p></div><h4>1. 分析图 6-24 (a)（实线 → 虚线）</h4><p>将校正后（虚线）对数幅频特性 $L(\\omega)$ 减去校正前（实线）$L_0(\\omega)$，得校正装置 $L_c(\\omega) = L(\\omega) - L_0(\\omega)$：</p><ul><li><strong>低频段</strong>（$\\omega \\lt \\omega_1$）：虚线与实线斜率均为 $-20\\,\\mathrm{dB/dec}$，但虚线平行上移了 $+20\\lg\\beta\\,\\mathrm{dB}$（$\\beta \\gt 1$），即 $L_c(\\omega) = +20\\lg\\beta$（常数）；</li><li><strong>过渡频段</strong>（$\\omega_1 \\lt \\omega \\lt \\omega_2$，且 $\\omega_2 \\lt \\omega_c$）：虚线斜率变为 $-40\\,\\mathrm{dB/dec}$，与实线 $-20\\,\\mathrm{dB/dec}$ 相差 $-20\\,\\mathrm{dB/dec}$；</li><li><strong>中、高频段</strong>（$\\omega \\ge \\omega_2$）：虚线与实线完全重合，$L_c(\\omega) = 0\\,\\mathrm{dB}$。</li></ul><p>由此对应的校正装置传递函数为：</p>$$G_c(s) = \\beta\\frac{\\tau s + 1}{\\beta\\tau s + 1} \\quad (\\beta \\gt 1,\\; \\omega_1 = \\frac{1}{\\beta\\tau},\\; \\omega_2 = \\frac{1}{\\tau} \\lt \\omega_c)$$<p>这等价于“先将开环增益提高 $\\beta$ 倍，再串联无源相位滞后网络”，即<strong>串联相位滞后校正</strong>。</p><p><strong>性能改进</strong>：</p><ol><li>低频段开环增益 $K_v$ 增大 $\\beta$ 倍 $\\implies$ <strong>稳态精度显著提高</strong>（稳态误差降至原来的 $1/\\beta$）；</li><li>剪切频率 $\\omega_c$ 与中频斜率（$-20\\,\\mathrm{dB/dec}$）以及高频段曲线保持不变 $\\implies$ <strong>闭环带宽、动态响应速度及高频噪声抑制能力基本不变</strong>；由于 $\\omega_2 \\lt \\omega_c$，滞后网络在 $\\omega_c$ 处仅产生较小附加滞后相角，系统<strong>相对稳定性基本保持</strong>。</li></ol><h4>2. 分析图 6-24 (b)（实线 → 虚线）</h4><p>同样作差 $L_c(\\omega) = L(\\omega) - L_0(\\omega)$：</p><ul><li><strong>低频段</strong>（$\\omega \\lt \\omega_1$）：虚线与实线完全重合，$L_c(\\omega) = 0\\,\\mathrm{dB}$；</li><li><strong>中频段</strong>（$\\omega_1 \\lt \\omega \\lt \\omega_2$，跨过新的 $0\\,\\mathrm{dB}$ 穿越点）：实线斜率为 $-40\\,\\mathrm{dB/dec}$，虚线斜率抬升为 $-20\\,\\mathrm{dB/dec}$，故 $L_c(\\omega)$ 斜率为 $+20\\,\\mathrm{dB/dec}$；</li><li><strong>高频段</strong>（$\\omega \\ge \\omega_2$）：实线与虚线斜率均为 $-40\\,\\mathrm{dB/dec}$，虚线高于实线 $+20\\lg(1/\\alpha)\\,\\mathrm{dB}$（$0 \\lt \\alpha \\lt 1$）。</li></ul><p>由此对应的校正装置传递函数为：</p>$$G_c(s) = \\frac{\\tau s + 1}{\\alpha\\tau s + 1} \\quad (0 \\lt \\alpha \\lt 1,\\; \\omega_1 = \\frac{1}{\\tau},\\; \\omega_2 = \\frac{1}{\\alpha\\tau})$$<p>即为<strong>串联相位超前校正</strong>（无源超前网络配 $1/\\alpha$ 增益放大器以补偿低频衰减）。</p><p><strong>性能改进</strong>：</p><ol><li>低频段不变 $\\implies$ <strong>稳态误差（稳态精度）保持不变</strong>；</li><li>原系统以 $-40\\,\\mathrm{dB/dec}$ 穿越 $0\\,\\mathrm{dB}$ 线，相角裕度很小（甚至接近失稳）；校正后改为以 $-20\\,\\mathrm{dB/dec}$ 穿越且中频引入正向超前相角 $\\implies$ <strong>相角裕度 $\\gamma$ 大幅增大，超调量 $\\sigma_p\\%$ 减小，相对稳定性显著改善</strong>；</li><li>剪切频率明显右移（$\\omega_c' \\gt \\omega_c$） $\\implies$ <strong>闭环频带展宽，过渡过程加快（调节时间 $t_s$ 缩短）</strong>；</li><li>副作用：高频段幅值抬高 $20\\lg(1/\\alpha)\\,\\mathrm{dB}$，对高频干扰的抑制能力有所下降。</li></ol><div class=\"hw-pitfall\"><strong>易错点与审图/验算提醒：</strong><ul><li>务必看清题目方向：“由实线变为虚线”（实线是校正前，虚线是校正后），与 6-13 题的虚实定义恰好相反！</li><li>图 (a) 容易误答“带宽减小、变慢”：由于低频上移而中高频重合，本图属于“提高低频增益型滞后校正”，其 $\\omega_c$ 不变，因而响应速度基本不变，改善的是稳态精度。</li></ul></div></div></details>",
        "noteHtml": ""
      },
      {
        "id": "hw-6-4",
        "pageLabel": "题 6-4",
        "title": "已知原系统与期望对数幅频特性求串联校正环节传递函数",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_6-4.png",
            "cap": "第六章作业 · 题 6-4 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>已知单位负反馈系统的开环传递函数 $G(s) = \\dfrac{0.5}{s^2(0.5s+1)}$，期望的对数幅频特性曲线如图 6-25 所示。试写出串联校正环节的传递函数 $G_c(s)$，并指出该校正环节为何种校正装置，起何校正作用。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class=\"hw-ans-lead\"><strong>核心结论 / 最终答案：</strong>$$G_c(s) = \\frac{2s + 1}{0.25s + 1} = \\frac{1 + 2s}{1 + 0.25s}$$<p>（对应 $\\tau = 2\\,\\mathrm{s},\\; \\alpha = 0.125 = \\tfrac{1}{8}$，需配 $1/\\alpha = 8$ 倍增益补偿放大器）。</p><ul><li><strong>装置类型</strong>：<strong>串联相位超前校正装置</strong>（有源超前校正 / 无源超前网络配 8 倍放大器）。</li><li><strong>校正作用</strong>：原 II 型系统全频段相角小于 $-180^\\circ$，<strong>未校正前闭环不稳定</strong>；串联该超前校正环节后，在保持 II 型加速度误差系数 $K_a = 0.5$ 不变的前提下，在中频段提供正超前相角（最大超前角 $\\varphi_m = 51.06^\\circ$），使系统以 $-20\\,\\mathrm{dB/dec}$ 穿越 $0\\,\\mathrm{dB}$ 线（$\\omega_c \\approx 0.98\\,\\mathrm{rad/s},\\; \\gamma \\approx 23.11^\\circ$），<strong>使原不稳定系统变为闭环稳定</strong>并获得适当的动态性能。</li></ul></div><h4>1. 由图 6-25 写出期望开环传递函数 $G_e(s)$</h4><p>读取图 6-25 的分段斜率与转折频率（最小相位系统）：</p><ul><li>$\\omega \\le 0.5\\,\\mathrm{rad/s}$：斜率为 $-40\\,\\mathrm{dB/dec}$ $\\implies$ 含两个积分环节 $\\dfrac{1}{s^2}$（II 型系统）；</li><li>$\\omega = 0.5\\,\\mathrm{rad/s}$：斜率由 $-40\\,\\mathrm{dB/dec}$ 变为 $-20\\,\\mathrm{dB/dec}$（变化 $+20\\,\\mathrm{dB/dec}$）$\\implies$ 分子有一阶微分因子 $(2s + 1)$；</li><li>$\\omega = 2\\,\\mathrm{rad/s}$：斜率由 $-20\\,\\mathrm{dB/dec}$ 变为 $-40\\,\\mathrm{dB/dec}$（变化 $-20\\,\\mathrm{dB/dec}$）$\\implies$ 分母有一阶惯性因子 $(0.5s + 1)$；</li><li>$\\omega = 4\\,\\mathrm{rad/s}$：斜率由 $-40\\,\\mathrm{dB/dec}$ 变为 $-60\\,\\mathrm{dB/dec}$（变化 $-20\\,\\mathrm{dB/dec}$）$\\implies$ 分母有一阶惯性因子 $(0.25s + 1)$。</li></ul><p><strong>核算期望低频增益 $K_e$</strong>：<br/>图中 $-20\\,\\mathrm{dB/dec}$ 中频段在 $\\omega = 1\\,\\mathrm{rad/s}$ 处穿越 $0\\,\\mathrm{dB}$ 线，故在 $\\omega = 0.5\\,\\mathrm{rad/s}$ 处的渐近对数幅值为：</p>$$L_e(0.5) = 0 - (-20)\\lg\\frac{1}{0.5} = 20\\lg 2 \\approx +6.02\\,\\mathrm{dB}$$<p>而低频段满足 $L_e(\\omega) = 20\\lg\\dfrac{K_e}{\\omega^2}$，代入 $\\omega = 0.5$：</p>$$20\\lg\\frac{K_e}{0.5^2} = 20\\lg 2 \\implies \\frac{K_e}{0.25} = 2 \\implies K_e = 0.5$$<p>因此期望开环传递函数为：</p>$$G_e(s) = \\frac{0.5(2s + 1)}{s^2(0.5s + 1)(0.25s + 1)}$$<h4>2. 求串联校正环节传递函数 $G_c(s)$</h4><p>原系统开环传递函数为 $G_0(s) = \\dfrac{0.5}{s^2(0.5s + 1)}$（低频增益 $K_0 = 0.5 = K_e$，且在 $\\omega = 2\\,\\mathrm{rad/s}$ 处本就有惯性因子 $0.5s + 1$）。故：</p>$$G_c(s) = \\frac{G_e(s)}{G_0(s)} = \\frac{\\dfrac{0.5(2s + 1)}{s^2(0.5s + 1)(0.25s + 1)}}{\\dfrac{0.5}{s^2(0.5s + 1)}} = \\frac{2s + 1}{0.25s + 1}$$<p>亦可由对数幅频相减 $L_c(\\omega) = L_e(\\omega) - L_0(\\omega)$ 验证：</p><ul><li>$\\omega \\lt 0.5$：$L_c = 0\\,\\mathrm{dB}$（斜率 $0$）；</li><li>$\\omega = 0.5$：斜率由 $0$ 变 $+20\\,\\mathrm{dB/dec}$（零点 $2s+1$）；</li><li>$\\omega = 2$：$L_e$ 与 $L_0$ 斜率均减小 $20\\,\\mathrm{dB/dec}$，差值斜率保持 $+20\\,\\mathrm{dB/dec}$ 不变；</li><li>$\\omega = 4$：$L_e$ 斜率再减 $20\\,\\mathrm{dB/dec}$，差值斜率由 $+20$ 变回 $0\\,\\mathrm{dB/dec}$（极点 $0.25s+1$）。</li></ul><h4>3. 判定校正装置类型并分析其作用（含稳定性数值验算）</h4><p>对照标准相位超前网络形式 $G_c(s) = \\dfrac{\\tau s + 1}{\\alpha\\tau s + 1}$，得 $\\tau = 2\\,\\mathrm{s}$，分度系数 $\\alpha = \\dfrac{0.25}{2} = 0.125 = \\dfrac{1}{8} \\lt 1$，为<strong>串联相位超前校正装置</strong>（若用无源 RC 网络实现，需配套 $1/\\alpha = 8$ 倍增益补偿放大器以保持低频增益 $0\\,\\mathrm{dB}$）。</p><ul><li><strong>校正前</strong>：$G_0(s) = \\dfrac{0.5}{s^2(0.5s+1)}$，相角 $\\varphi_0(\\omega) = -180^\\circ - \\arctan(0.5\\omega) \\lt -180^\\circ$，闭环特征方程 $0.5s^3 + s^2 + 0.5 = 0$ 缺 $s$ 项，有右半平面极点 $0.1028 \\pm j0.6655$，<strong>闭环不稳定</strong>。</li><li><strong>校正后</strong>：超前网络最大超前角 $\\varphi_m = \\arcsin\\dfrac{1-0.125}{1+0.125} = \\arcsin\\dfrac{7}{9} \\approx 51.06^\\circ$（位于 $\\omega_m = \\sqrt{0.5 \\times 4} = \\sqrt{2} \\approx 1.414\\,\\mathrm{rad/s}$）；精确剪切频率 $\\omega_c' = 0.9794\\,\\mathrm{rad/s}$（渐近 $1\\,\\mathrm{rad/s}$），精确相角裕度：</li></ul>$$\\gamma' = 180^\\circ - 180^\\circ + \\arctan(2\\omega_c') - \\arctan(0.5\\omega_c') - \\arctan(0.25\\omega_c') = 62.95^\\circ - 26.09^\\circ - 13.76^\\circ = 23.11^\\circ \\gt 0$$<p>闭环极点全部位于左半平面（$-4.597,\\; -0.812,\\; -0.295 \\pm j0.992$），<strong>系统变为稳定</strong>且保持原 II 型系统无位置、无速度静差（$K_a = 0.5$）的高稳态精度。</p><div class=\"hw-pitfall\"><strong>易错点与审图/验算提醒：</strong><ul><li>切勿漏核低频增益 $K_e$！一定要利用 $-20\\,\\mathrm{dB/dec}$ 过 $(1,\\,0\\,\\mathrm{dB})$ 推回 $\\omega = 0.5$ 的高度 $20\\lg 2$，再与 $20\\lg(0.5/0.5^2) = 20\\lg 2$ 核对，确认 $K_c = 1$（无额外增益系数）。</li><li>在 $\\omega = 2\\,\\mathrm{rad/s}$ 处原系统与期望特性都有 $-20\\,\\mathrm{dB/dec}$ 的转折，相减恰好抵消，因此 $G_c(s)$ 中不含 $0.5s+1$ 因子。</li></ul></div></div></details>",
        "noteHtml": ""
      },
      {
        "id": "hw-6-5",
        "pageLabel": "题 6-5",
        "title": "含纯延迟环节系统的串联校正装置选型与指标量化",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_6-5.png",
            "cap": "第六章作业 · 题 6-5 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>设单位负反馈系统的开环传递函数为 $G(s) = \\dfrac{100 e^{-0.01s}}{s(0.1s+1)}$，现有如图 6-26 所示的四种串联校正装置，均为最小相位的，试问：<br/>（1）若要使系统的稳态误差不变，而减小超调量，加快系统的动态响应速度，应选取哪种校正装置？为什么？系统的相角裕度最大可能增加多少？<br/>（2）若要减小系统的稳态误差，并保持系统的超调量和动态响应速度不变，应选取哪种校正装置？为什么？系统的稳态误差能减小多少？</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class=\"hw-ans-lead\"><strong>核心结论 / 最终答案：</strong><ul><li><strong>（1）选图 (a)</strong>（相位超前校正，$G_{ca}(s) = \\dfrac{s/23.8 + 1}{s/142.8 + 1}$）。</li><li>装置本身最大可提供的超前相角（相角裕度理论最大增量上限）：<strong>$\\varphi_m = \\arcsin\\dfrac{5}{7} \\approx 45.58^\\circ$</strong>（发生在 $\\omega_m = 58.30\\,\\mathrm{rad/s}$）。</li><li><em>精确核算注记</em>：若计及校正后剪切频率由 $\\omega_{c0}=30.84\\,\\mathrm{rad/s}$ 右移至 $\\omega_c'=44.41\\,\\mathrm{rad/s}$ 导致的惯性滞后增加与纯延迟 $-0.01\\omega$ 附加滞后（多滞后 $7.77^\\circ$），实际相角裕度由 $\\gamma_0 = 0.29^\\circ$ 增至 $\\gamma' = 31.78^\\circ$，实际净增量 $\\Delta\\gamma = 31.49^\\circ \\lt 45.58^\\circ$。</li><li><strong>（2）选图 (d)</strong>（低频增益提升型相位滞后校正，$G_{cd}(s) = 5\\cdot\\dfrac{0.5s+1}{2.5s+1}$）。</li><li>低频增益提高 $+14\\,\\mathrm{dB}$（按转折频率比 $\\beta = 2/0.4 = 5$，精确对应 $20\\lg 5 = 13.98\\,\\mathrm{dB}$；按 $14\\,\\mathrm{dB}$ 直接换算为 $10^{14/20} \\approx 5.012$ 倍），故<strong>稳态误差减小到原来的 $\\dfrac{1}{5}$（即减小了 $80\\%$）</strong>。</li></ul></div><h4>1. 核算未校正系统与四种候选装置的频域特性</h4><p>未校正系统 $G(s) = \\dfrac{100 e^{-0.01s}}{s(0.1s+1)}$ 为 I 型系统，$K_v = 100$，转折频率 $\\omega_p = 10\\,\\mathrm{rad/s}$：</p><ul><li>渐近剪切频率：$\\omega_{c0,\\text{渐近}} = \\sqrt{100 \\times 10} = 31.62\\,\\mathrm{rad/s}$；</li><li>精确剪切频率：由 $\\dfrac{100}{\\omega\\sqrt{1+(0.1\\omega)^2}} = 1$ 解得 $\\omega_{c0} = 30.84\\,\\mathrm{rad/s}$；</li><li>未校正相角裕度（计及纯延迟 $-0.01\\omega\\,\\mathrm{rad}$）：</li></ul>$$\\gamma_0 = 180^\\circ - 90^\\circ - \\arctan(0.1 \\times 30.84) - 0.01 \\times 30.84 \\times \\frac{180^\\circ}{\\pi} = 90^\\circ - 72.04^\\circ - 17.67^\\circ = 0.29^\\circ$$<p>（可见原系统已处于临界稳定边缘）。</p><p>四种候选最小相位装置的传递函数与特征：</p><ul><li><strong>图 (a)</strong>：低频 $0\\,\\mathrm{dB}$，转折频率 $23.8\\,\\mathrm{rad/s}$ 与 $142.8\\,\\mathrm{rad/s}$，高频 $+15.56\\,\\mathrm{dB}$（$20\\lg 6 = 15.563\\,\\mathrm{dB}$），为<strong>相位超前校正</strong> $G_{ca}(s) = \\dfrac{s/23.8 + 1}{s/142.8 + 1}$（$\\alpha = 1/6$），最大超前频率 $\\omega_m = \\sqrt{23.8 \\times 142.8} = 58.30\\,\\mathrm{rad/s}$ 位于 $\\omega_{c0}$ 右侧附近。</li><li><strong>图 (b)</strong>：低频 $0\\,\\mathrm{dB}$，高频 $-14\\,\\mathrm{dB}$，转折频率 $0.4$ 与 $2\\,\\mathrm{rad/s}$，为<strong>常规无源滞后校正</strong> $G_{cb}(s) = \\dfrac{0.5s+1}{2.5s+1}$，不改变低频增益（稳态误差不变）但大幅压低 $\\omega_c$ 使动态变慢。</li><li><strong>图 (c)</strong>：低频 $0\\,\\mathrm{dB}$，高频 $+14\\,\\mathrm{dB}$，转折频率 $0.4$ 与 $2\\,\\mathrm{rad/s}$，为<strong>低频段超前校正</strong> $G_{cc}(s) = \\dfrac{2.5s+1}{0.5s+1}$；其超前角峰值在 $\\omega_m = 0.89\\,\\mathrm{rad/s} \\ll \\omega_{c0}$，在 $\\omega_{c0} \\approx 31\\,\\mathrm{rad/s}$ 处几乎无超前相角却徒增 $+14\\,\\mathrm{dB}$ 增益，会把 $\\omega_c$ 推向更高频导致纯延迟大滞后失稳。</li><li><strong>图 (d)</strong>：低频 $+14\\,\\mathrm{dB}$，高频 $0\\,\\mathrm{dB}$，转折频率 $0.4$ 与 $2\\,\\mathrm{rad/s}$，为<strong>低频增益提升型滞后校正</strong> $G_{cd}(s) = 5\\cdot\\dfrac{0.5s+1}{2.5s+1}$。</li></ul><h4>2. 解答第（1）问：稳态误差不变、减小超调、加快响应</h4><ul><li><strong>选型与理由</strong>：应选 <strong>图 (a)</strong>。</li></ul><ol><li>图 (a) 在低频段为 $0\\,\\mathrm{dB}$，保持开环增益 $K_v = 100$ 不变，故<strong>稳态误差不变</strong>；</li><li>其有效超前频段 $[23.8,\\,142.8]\\,\\mathrm{rad/s}$ 恰好覆盖原系统剪切频率 $\\omega_{c0} \\approx 30.84\\,\\mathrm{rad/s}$ 及校正后新剪切频率区域，既能<strong>提高剪切频率 $\\omega_c$（展宽频带、加快动态响应速度）</strong>，又能提供显著的<strong>正相角超前（增大相角裕度 $\\gamma$、减小超调量）</strong>；</li><li>不能选图 (c)，因图 (c) 的转折频率远低于 $\\omega_{c0}$，在中高频段不提供有效超前角，反而使超调增大甚至失稳。</li></ol><ul><li><strong>相角裕度最大可能增加量</strong>：</li></ul><p>由图 (a) 知 $\\alpha = \\dfrac{23.8}{142.8} = \\dfrac{1}{6}$（或由 $20\\lg\\dfrac{1}{\\alpha} = 15.56\\,\\mathrm{dB} \\implies \\alpha = 10^{-15.56/20} \\approx 0.1667 = \\dfrac{1}{6}$），故该超前装置能提供的最大超前相角（即相角裕度理论最大可能增量）为：</p>$$\\varphi_m = \\arcsin\\frac{1 - \\alpha}{1 + \\alpha} = \\arcsin\\frac{1 - 1/6}{1 + 1/6} = \\arcsin\\frac{5}{7} \\approx 45.58^\\circ$$<ul><li><strong>计及 $\\omega_c$ 右移与纯延迟 $-0.01\\omega$ 的精确验算</strong>：</li></ul><p>串联图 (a) 后，精确新剪切频率 $\\omega_c' = 44.41\\,\\mathrm{rad/s}$，此处：</p><ul><li>原系统惯性环节与延迟总相角：$\\varphi_0(44.41) = -90^\\circ - \\arctan(4.441) - 0.4441\\times\\dfrac{180^\\circ}{\\pi} = -90^\\circ - 77.32^\\circ - 25.44^\\circ = -192.76^\\circ$；</li><li>装置 (a) 提供的超前相角：$\\varphi_c(44.41) = \\arctan(44.41/23.8) - \\arctan(44.41/142.8) = 61.81^\\circ - 17.27^\\circ = +44.54^\\circ$；</li><li>实际校正后相角裕度 $\\gamma' = 180^\\circ - 192.76^\\circ + 44.54^\\circ = 31.78^\\circ$，实际净增 $\\Delta\\gamma = 31.78^\\circ - 0.29^\\circ = 31.49^\\circ \\lt 45.58^\\circ$。</li></ul><h4>3. 解答第（2）问：减小稳态误差、保持超调量和动态响应速度不变</h4><ul><li><strong>选型与理由</strong>：应选 <strong>图 (d)</strong>。</li></ul><ol><li>图 (d) 低频段幅值为 $+14\\,\\mathrm{dB}$，能显著提高开环增益 $K_v$，从而<strong>减小系统稳态误差</strong>；</li><li>图 (d) 高频转折频率 $\\omega_2 = 2\\,\\mathrm{rad/s} \\ll \\omega_{c0} \\approx 30.84\\,\\mathrm{rad/s}$（约 $\\omega_{c0}/15$），在 $\\omega \\ge 2\\,\\mathrm{rad/s}$ 后对数幅频为 $0\\,\\mathrm{dB}$、滞后相角残留很小（在 $\\omega_c$ 处仅约 $-2.96^\\circ$），故中高频段幅频与剪切频率（$\\omega_c' = 30.87\\,\\mathrm{rad/s}$）几乎不变，<strong>保持动态响应速度与超调量基本不变</strong>；</li><li>不能选图 (b)，因图 (b) 低频为 $0\\,\\mathrm{dB}$ 无法减小稳态误差，且高频衰减 $-14\\,\\mathrm{dB}$ 会大幅降低 $\\omega_c$ 使动态响应变慢。</li></ol><ul><li><strong>稳态误差减小量</strong>：</li></ul><p>由斜率 $-20\\,\\mathrm{dB/dec}$ 与转折频率比得低频增益放大倍数为：</p>$$\\beta = \\frac{2}{0.4} = 5 \\quad (\\text{对应 } 20\\lg 5 = 13.98 \\approx 14\\,\\mathrm{dB}；\\text{若直接按 } 14\\,\\mathrm{dB} \\text{ 计算为 } 10^{14/20} \\approx 5.012)$$<p>I 型系统单位斜坡稳态误差 $e_{ss} = \\dfrac{1}{K_v}$，校正后 $K_v' = 5 K_v$，故：</p>$$e_{ss}' = \\frac{1}{5} e_{ss} = 0.2 e_{ss}$$<p>即<strong>稳态误差减小到原来的 $\\dfrac{1}{5}$（减小了 $80\\%$，按 $14\\,\\mathrm{dB}$ 精确算为减小 $80.05\\%$）</strong>。</p><div class=\"hw-pitfall\"><strong>易错点与审图/验算提醒：</strong><ul><li>第（1）问一定要把“理论最大可能增加量 $\\varphi_m = 45.58^\\circ$”写明确，同时补充说明由于 $\\omega_c$ 右移及纯延迟 $e^{-0.01s}$ 带来额外 $-7.77^\\circ$ 滞后，实际净增量仅为 $31.49^\\circ$（教材页面旁有手写提示注意 $-0.01\\omega$）。</li><li>第（2）问切忌误选图 (b)：图 (b) 是常规无源滞后网络（低频 $0\\,\\mathrm{dB}$、高频 $-14\\,\\mathrm{dB}$），不放大 $K_v$ 且会降低带宽；只有图 (d) 低频 $+14\\,\\mathrm{dB}$、高频 $0\\,\\mathrm{dB}$ 才能同时满足“减小稳态误差 + 保持 $\\omega_c$ 不变”。</li></ul></div></div></details>",
        "noteHtml": ""
      },
      {
        "id": "hw-6-7",
        "pageLabel": "题 6-7",
        "title": "串联超前校正装置设计（同时满足 Kv、γ 与 ωc 下限约束）",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_6-7.png",
            "cap": "第六章作业 · 题 6-7 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>设单位反馈系统的开环传递函数为 $G_o(s) = \\dfrac{K}{s(s+1)}$，试采用超前校正装置，使系统满足：$\\gamma \\ge 45^\\circ$；$K_v = 15$；$\\omega_c \\ge 7.5\\,\\mathrm{rad\\cdot s^{-1}}$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class=\"hw-ans-lead\"><strong>核心结论 / 最终答案：</strong><p>推荐工程设计（满足 $\\alpha = 0.1 \\ge 0.1$ 的实用下限）：</p>$$G_c(s) = \\frac{0.6s + 1}{0.06s + 1} \\quad (\\text{无源超前网络 } 0.1\\frac{0.6s+1}{0.06s+1} \\text{ 配 } 10 \\text{ 倍增益补偿放大器})$$<p>校正后开环传递函数 $G(s) = \\dfrac{15(0.6s+1)}{s(s+1)(0.06s+1)}$。</p><ul><li><strong>全项精确验算</strong>：$K_v = 15$，<strong>$\\omega_c' = 8.18\\,\\mathrm{rad/s} \\ge 7.5\\,\\mathrm{rad/s}$</strong>，<strong>$\\gamma' = 59.30^\\circ \\ge 45^\\circ$</strong>，闭环稳定，全部指标留有充足裕度！</li></ul><p><em>（注：若严格按 $\\omega_m = \\omega_c'$ 取值，需 $\\alpha = 0.065$，得备选方案 $G_c(s) = \\dfrac{0.513s+1}{0.0333s+1}$，精确验算 $\\omega_c' = 7.63\\,\\mathrm{rad/s},\\; \\gamma' = 68.86^\\circ$，但 $\\alpha \\lt 0.07$ 噪声敏感度略高。）</em></p></div><h4>1. 由稳态指标确定开环增益 $K$ 并验算未校正系统</h4><p>系统为 I 型单位反馈系统，静态速度误差系数 $K_v = \\lim_{s\\to 0} s G_o(s) = K$。由 $K_v = 15$ 得 $K = 15$，未校正系统为：</p>$$G_o(s) = \\frac{15}{s(s+1)}$$<p>求未校正系统的剪切频率 $\\omega_{c0}$ 与相角裕度 $\\gamma_0$：</p><ul><li>渐近线估测：$\\omega_{c0,\\text{渐近}} = \\sqrt{15} \\approx 3.87\\,\\mathrm{rad/s}$；</li><li>精确值：由 $\\dfrac{15}{\\omega\\sqrt{1+\\omega^2}} = 1 \\implies \\omega^4 + \\omega^2 - 225 = 0$，解得 $\\omega_{c0} = 3.809\\,\\mathrm{rad/s}$；</li><li>未校正相角裕度：$\\gamma_0 = 180^\\circ - 90^\\circ - \\arctan(3.809) = 90^\\circ - 75.29^\\circ = 14.71^\\circ \\lt 45^\\circ$，且 $\\omega_{c0} = 3.809 \\lt 7.5\\,\\mathrm{rad/s}$，两项动态指标均不满足。</li></ul><h4>2. 首次按常规相角裕度公式试算（发现 $\\omega_c \\ge 7.5$ 为紧约束！）</h4><p>按常规串联超前校正分析法，先取修正角 $\\varepsilon = 12^\\circ$：</p>$$\\varphi_m = \\gamma^* - \\gamma_0 + \\varepsilon = 45^\\circ - 14.71^\\circ + 12^\\circ = 42.29^\\circ$$\n$$\\alpha = \\frac{1 - \\sin 42.29^\\circ}{1 + \\sin 42.29^\\circ} = 0.1955$$<p>令 $20\\lg|G_o(j\\omega_m)| = -10\\lg(1/\\alpha) = -7.09\\,\\mathrm{dB}$，求得 $\\omega_m = 5.78\\,\\mathrm{rad/s}$。此时虽有 $\\gamma' = 52.10^\\circ \\ge 45^\\circ$，但 <strong>$\\omega_c' = 5.78 \\lt 7.5\\,\\mathrm{rad/s}$，不满足剪切频率指标！</strong></p><p>这说明本题中 $\\omega_c \\ge 7.5\\,\\mathrm{rad/s}$ 比 $\\gamma \\ge 45^\\circ$ 更紧，必须进一步增大超前网络的幅频抬升能力（减小 $\\alpha$ 并合理放置 $\\omega_1$）。</p><h4>3. 迭代调整参数以满足 $\\omega_c \\ge 7.5\\,\\mathrm{rad/s}$ 且兼顾工程约束 $\\alpha \\ge 0.1$</h4><p>按讲义要求，为避免高频噪声过度放大及增益补偿过大，实际工程宜取 $\\alpha \\ge 0.1$。取 $\\alpha = 0.1$（最大超前角 $\\varphi_m = \\arcsin\\dfrac{0.9}{1.1} = 54.90^\\circ$，高频增益抬升 $+20\\,\\mathrm{dB}$）。</p><p>若直接令 $\\omega_m = \\omega_c'$，则 $|G_o(j\\omega_m)| = \\sqrt{0.1} = 0.3162 \\implies \\omega_m = 6.85\\,\\mathrm{rad/s}$，仍略小于 $7.5$。因此将超前零点 $\\omega_1 = 1/\\tau$ 适当左移，使在 $\\omega_c' \\ge 7.5\\,\\mathrm{rad/s}$ 处网络幅值抬升高于 $10\\lg(1/\\alpha) = 10\\,\\mathrm{dB}$：<br/>取 $\\tau = 0.6\\,\\mathrm{s}$（即 $\\omega_1 = 1/0.6 = 1.667\\,\\mathrm{rad/s}$，极点 $\\omega_2 = 1/(\\alpha\\tau) = 16.667\\,\\mathrm{rad/s}$，最大超前点 $\\omega_m = 5.27\\,\\mathrm{rad/s}$），得串联超前校正装置：</p>$$G_c(s) = \\frac{0.6s + 1}{0.06s + 1}$$<p>校正后系统开环传递函数：</p>$$G(s) = G_c(s)G_o(s) = \\frac{15(0.6s + 1)}{s(s + 1)(0.06s + 1)}$$<h4>4. 精确验算全部性能指标</h4><ol><li><strong>静态速度误差系数</strong>：$K_v = \\lim_{s\\to 0} sG(s) = 15$（精确满足）；</li><li><strong>剪切频率 $\\omega_c'$</strong>：由 $|G(j\\omega_c')| = \\dfrac{15\\sqrt{1 + (0.6\\omega_c')^2}}{\\omega_c'\\sqrt{1+\\omega_c'^2}\\sqrt{1+(0.06\\omega_c')^2}} = 1$ 数值求得：</li></ol>$$\\omega_c' = 8.184\\,\\mathrm{rad/s} \\ge 7.5\\,\\mathrm{rad/s} \\quad (\\text{合格！})$$<ol start=\"3\"><li><strong>相角裕度 $\\gamma'$</strong>：</li></ol>$$\\gamma' = 180^\\circ - 90^\\circ - \\arctan(8.184) + \\arctan(0.6\\times 8.184) - \\arctan(0.06\\times 8.184) = 90^\\circ - 83.03^\\circ + 78.49^\\circ - 26.15^\\circ = 59.30^\\circ \\ge 45^\\circ \\quad (\\text{合格！})$$<ol start=\"4\"><li><strong>闭环极点验证</strong>：特征方程 $0.06s^3 + 1.06s^2 + 10s + 15 = 0$ 的根为 $-1.8125,\\; -7.9271 \\pm j8.6656$，全在左半平面，闭环稳定。</li></ol><div class=\"hw-pitfall\"><strong>易错点与审图/验算提醒：</strong><ul><li>高频致命坑：许多同学算完 $\\varphi_m = 45^\\circ - 14.7^\\circ + 12^\\circ = 42.3^\\circ$、$\\omega_c' = 5.78\\,\\mathrm{rad/s}$ 就收笔，完全漏掉了第 8 步“校验其他指标”——$\\omega_c' = 5.78 \\lt 7.5$ 是不合格的！</li><li>若坚持令 $\\omega_m = \\omega_c' \\ge 7.5$，由于 $|G_o(j7.5)| = 0.2643$，必须压到 $\\alpha \\le 0.0699$（略低于讲义 $\\alpha \\ge 0.07\\text{--}0.1$ 建议值）；通过取 $\\alpha = 0.1$ 并将零点略左移至 $\\tau = 0.6$，既保持 $\\alpha \\ge 0.1$ 又能同时达成 $\\omega_c' = 8.18 \\ge 7.5$ 与 $\\gamma' = 59.3^\\circ \\ge 45^\\circ$。</li></ul></div></div></details>",
        "noteHtml": ""
      },
      {
        "id": "hw-6-8",
        "pageLabel": "题 6-8",
        "title": "三阶 I 型系统的串联相位滞后校正设计",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_6-8.png",
            "cap": "第六章作业 · 题 6-8 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>单位反馈系统的开环传递函数为 $G_o(s) = \\dfrac{K}{s(s+1)(0.2s+1)}$，试设计滞后校正装置以满足：（1）系统开环增益 $K = 8$；（2）$\\gamma \\ge 40^\\circ$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class=\"hw-ans-lead\"><strong>核心结论 / 最终答案：</strong>$$G_c(s) = \\frac{10s + 1}{125s + 1} \\quad (\\tau = 10\\,\\mathrm{s},\\; \\beta = 12.5)$$<p>校正后开环传递函数 $G(s) = \\dfrac{8(10s + 1)}{s(s + 1)(0.2s + 1)(125s + 1)}$。</p><ul><li><strong>精确验算</strong>：$K = 8$，<strong>$\\omega_c' = 0.563\\,\\mathrm{rad/s}$</strong>，<strong>$\\gamma' = 44.94^\\circ \\ge 40^\\circ$</strong>，幅值裕度 <strong>$K_g = 18.42\\,\\mathrm{dB}$</strong>，闭环稳定，全部指标合格！</li></ul></div><h4>1. 确定开环增益并验算未校正系统性能</h4><p>按指标（1）取 $K = 8$，未校正开环传递函数为：</p>$$G_o(s) = \\frac{8}{s(s+1)(0.2s+1)}$$<p>转折频率为 $\\omega_a = 1\\,\\mathrm{rad/s}$ 与 $\\omega_b = 5\\,\\mathrm{rad/s}$。</p><ul><li>渐近剪切频率：$\\omega_{c0,\\text{渐近}} = \\sqrt{8} = 2.828\\,\\mathrm{rad/s}$；</li><li>精确剪切频率：由 $|G_o(j\\omega_{c0})| = \\dfrac{8}{\\omega_{c0}\\sqrt{1+\\omega_{c0}^2}\\sqrt{1+0.04\\omega_{c0}^2}} = 1$ 解得 $\\omega_{c0} = 2.575\\,\\mathrm{rad/s}$；</li><li>未校正相角裕度：</li></ul>$$\\gamma_0 = 180^\\circ - 90^\\circ - \\arctan(2.575) - \\arctan(0.2 \\times 2.575) = 90^\\circ - 68.78^\\circ - 27.25^\\circ = -6.02^\\circ \\lt 0$$<p>未校正系统<strong>闭环不稳定</strong>（存在右半平面极点 $0.1142 \\pm j2.5316$），需用滞后校正压低剪切频率以获得足够相角裕度。</p><h4>2. 确定期望剪切频率 $\\omega_c'$</h4><p>考虑滞后校正网络在 $\\omega_c'$ 处会残留一定负相角，取修正角 $\\varepsilon = 10^\\circ$（位于讲义推荐范围 $5^\\circ\\text{--}15^\\circ$），令未校正系统在 $\\omega_c'$ 处的相角裕度等于 $\\gamma'' = \\gamma^* + \\varepsilon = 40^\\circ + 10^\\circ = 50^\\circ$：</p>$$180^\\circ - 90^\\circ - \\arctan(\\omega_c') - \\arctan(0.2\\omega_c') = 50^\\circ \\implies \\arctan(\\omega_c') + \\arctan(0.2\\omega_c') = 40^\\circ$$<p>利用两角和正切公式 $\\tan 40^\\circ = \\dfrac{\\omega_c' + 0.2\\omega_c'}{1 - 0.2\\omega_c'^2} = 0.8391$，整理得：</p>$$0.1678\\omega_c'^2 + 1.2\\omega_c' - 0.8391 = 0 \\implies \\omega_c' = 0.642\\,\\mathrm{rad/s}$$<h4>3. 确定衰减系数 $\\beta$ 与转折频率 $\\omega_2,\\; \\omega_1$</h4><p>令滞后网络的高频衰减量 $20\\lg\\beta$ 等于未校正系统在 $\\omega_c' = 0.642\\,\\mathrm{rad/s}$ 处的对数幅值 $L_o(\\omega_c')$：</p><ul><li>按讲义例 6-2 渐近线法（因 $\\omega_c' = 0.642 \\lt 1$，处于 $-20\\,\\mathrm{dB/dec}$ 段）：</li></ul>$$L_o(0.642) \\approx 20\\lg\\frac{8}{0.642} = 21.91\\,\\mathrm{dB} \\implies \\beta = \\frac{8}{0.642} = 12.46 \\approx 12.5$$<p><em>（注：若按精确幅值 $|G_o(j0.642)| = 10.41$ 取 $\\beta = 11$ 亦可，取 $\\beta = 12.5$ 会使实际 $\\omega_c'$ 略低于 $0.642$，相角裕度更充裕。）</em></p><p>按讲义原则选取高频转折频率 $\\omega_2 = \\dfrac{1}{\\tau} \\in [\\omega_c'/10,\\; \\omega_c'/4] = [0.064,\\; 0.160]\\,\\mathrm{rad/s}$，取整洁数值 <strong>$\\omega_2 = 0.1\\,\\mathrm{rad/s}$</strong>（约 $\\omega_c'/6.4$）：</p>$$\\tau = \\frac{1}{\\omega_2} = 10\\,\\mathrm{s}, \\qquad \\beta\\tau = 12.5 \\times 10 = 125\\,\\mathrm{s} \\quad (\\omega_1 = \\frac{1}{\\beta\\tau} = 0.008\\,\\mathrm{rad/s})$$<p>得滞后校正装置传递函数：</p>$$G_c(s) = \\frac{10s + 1}{125s + 1}$$<h4>4. 精确验算校正后系统性能</h4><p>校正后开环传递函数：</p>$$G(s) = G_c(s)G_o(s) = \\frac{8(10s + 1)}{s(s + 1)(0.2s + 1)(125s + 1)}$$<ol><li><strong>精确剪切频率</strong>：数值求解 $|G(j\\omega_c')| = 1$ 得 $\\omega_c' = 0.5628\\,\\mathrm{rad/s}$；</li><li><strong>精确相角裕度</strong>：</li></ol>$$\\gamma' = 180^\\circ - 90^\\circ + \\arctan(10\\omega_c') - \\arctan(125\\omega_c') - \\arctan(\\omega_c') - \\arctan(0.2\\omega_c')$$\n$$= 90^\\circ + 79.92^\\circ - 89.19^\\circ - 29.37^\\circ - 6.42^\\circ = 44.94^\\circ \\ge 40^\\circ \\quad (\\text{合格！})$$<ol start=\"3\"><li><strong>幅值裕度与闭环稳定性</strong>：$K_g = 18.42\\,\\mathrm{dB} \\gt 0$，闭环极点为 $-5.147,\\; -0.117,\\; -0.372 \\pm j0.626$，全在左半平面，闭环稳定。</li></ol><div class=\"hw-pitfall\"><strong>易错点与审图/验算提醒：</strong><ul><li>滞后校正的 $\\varepsilon$ 物理来源是滞后网络在 $\\omega_c'$ 处的残留负相角（本设计中为 $79.92^\\circ - 89.19^\\circ = -9.27^\\circ$，恰好与所取 $\\varepsilon = 10^\\circ$ 匹配）。</li><li>本题若直接按精确 $|G_o(j0.642)| = 10.41$ 取 $\\beta = 11,\\; \\tau = 12.5$（$G_c = \\frac{12.5s+1}{137.5s+1}$），验算得 $\\omega_c' = 0.619,\\; \\gamma' = 44.50^\\circ \\ge 40^\\circ$，同样完全合格。</li></ul></div></div></details>",
        "noteHtml": ""
      },
      {
        "id": "hw-6-9",
        "pageLabel": "题 6-9",
        "title": "高增益三阶系统的串联滞后-超前校正设计（期望频率特性法）",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_6-9.png",
            "cap": "第六章作业 · 题 6-9 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>已知控制系统的开环传递函数是 $G_o(s) = \\dfrac{K}{s(0.1s+1)(0.2s+1)}$，试设计滞后-超前校正装置，以满足：（1）$\\gamma \\ge 40^\\circ$；（2）单位斜坡输入时，系统的稳态误差 $e_{ss} = 0.01$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class=\"hw-ans-lead\"><strong>核心结论 / 最终答案：</strong><p>采用期望频率特性法设计的对称无源滞后-超前校正装置（$\\tau_1 = 1\\,\\mathrm{s},\\; \\tau_2 = 0.2\\,\\mathrm{s},\\; \\beta = 20$）：</p>$$G_c(s) = \\frac{(s + 1)(0.2s + 1)}{(20s + 1)(0.01s + 1)}$$<p>校正后开环传递函数 $G(s) = \\dfrac{100(s + 1)}{s(20s + 1)(0.1s + 1)(0.01s + 1)}$。</p><ul><li><strong>精确验算</strong>：$K_v = 100 \\implies e_{ss} = 0.01$，<strong>$\\omega_c' = 4.64\\,\\mathrm{rad/s}$</strong>，<strong>$\\gamma' = 50.92^\\circ \\ge 40^\\circ$</strong>，幅值裕度 <strong>$K_g = 25.89\\,\\mathrm{dB}$</strong>，且满足无源 RC 网络物理可实现条件（$20.01 \\gt 1.2$），全项合格！</li></ul></div><h4>1. 由稳态误差确定开环增益 $K$ 并分析未校正系统</h4><p>原系统为 I 型单位反馈系统，单位斜坡输入下的稳态误差为 $e_{ss} = \\dfrac{1}{K_v} = \\dfrac{1}{K}$。由 $e_{ss} = 0.01$ 得：</p>$$K = 100 \\implies G_o(s) = \\frac{100}{s(0.1s+1)(0.2s+1)}$$<p>转折频率为 $\\omega_a = 5\\,\\mathrm{rad/s}$ 与 $\\omega_b = 10\\,\\mathrm{rad/s}$。</p><ul><li>未校正系统精确剪切频率 $\\omega_{c0} = 15.93\\,\\mathrm{rad/s}$，相角裕度：</li></ul>$$\\gamma_0 = 180^\\circ - 90^\\circ - \\arctan(1.593) - \\arctan(3.185) = -40.45^\\circ \\lt 0$$<p>未校正系统<strong>严重不稳定</strong>（右半平面极点 $3.79 \\pm j14.39$）。若单用超前校正需补偿超过 $90^\\circ$ 无法用单级网络实现，故采用<strong>滞后-超前校正</strong>。</p><ul><li>未校正系统相位交界频率：$\\omega_{g0} = \\dfrac{1}{\\sqrt{0.1 \\times 0.2}} = \\sqrt{50} \\approx 7.07\\,\\mathrm{rad/s}$。</li></ul><h4>2. 用期望频率特性法构造期望对数幅频特性 $L_e(\\omega)$</h4><p>按讲义例 6-3 的三频段期望特性设计流程：</p><ol><li><strong>中频段</strong>：取斜率 $-20\\,\\mathrm{dB/dec}$；为保证足够的 $-20\\,\\mathrm{dB/dec}$ 频带宽度并使参数整洁，选定期望剪切频率 <strong>$\\omega_c' = 5\\,\\mathrm{rad/s}$</strong>（小于 $\\omega_{g0} = 7.07\\,\\mathrm{rad/s}$）。利用校正装置超前段的零点直接抵消原系统的低频极点 $0.2s+1$（即 $\\tau_2 = 0.2\\,\\mathrm{s},\\; \\omega_3 = 5\\,\\mathrm{rad/s}$），使中频 $-20\\,\\mathrm{dB/dec}$ 段一直延续到原系统第二转折频率 $\\omega_b = 10\\,\\mathrm{rad/s}$；</li><li><strong>低频段</strong>：为保持 $K = 100$，在低频 $-20\\,\\mathrm{dB/dec}$ 段与中频 $-20\\,\\mathrm{dB/dec}$ 段之间用 $-40\\,\\mathrm{dB/dec}$ 段衔接。取中频段左端点（滞后网络零点）$\\omega_2 = \\omega_c'/5 = 1\\,\\mathrm{rad/s}$，故 <strong>$\\tau_1 = 1/\\omega_2 = 1\\,\\mathrm{s}$</strong>。</li></ol><p>在 $\\omega_2 = 1\\,\\mathrm{rad/s}$ 处比较未校正与期望对数幅值：</p>$$L_o(1) = 20\\lg 100 = 40\\,\\mathrm{dB}, \\qquad L_e(1) = 20\\lg\\frac{5}{1} = 13.98\\,\\mathrm{dB}$$<p>差值即为滞后段最大衰减量：</p>$$20\\lg\\beta = 40 - 13.98 = 26.02\\,\\mathrm{dB} \\implies \\beta = \\frac{100}{5} = 20$$<p>故滞后段极点为 $\\omega_1 = \\omega_2 / \\beta = 0.05\\,\\mathrm{rad/s}$，对应 <strong>$\\beta\\tau_1 = 20\\,\\mathrm{s}$</strong>；</p><ol start=\"3\"><li><strong>高频段</strong>：对应对称滞后-超前网络，超前段高频极点为 $\\omega_4 = \\beta\\omega_3 = 20 \\times 5 = 100\\,\\mathrm{rad/s}$，对应 <strong>$\\tau_2/\\beta = 0.2/20 = 0.01\\,\\mathrm{s}$</strong>，高频段最终以 $-60\\,\\mathrm{dB/dec}$ 衰减（与原系统高频斜率一致，保证良好抗噪能力）。</li></ol><h4>3. 写出滞后-超前校正装置传函并校核物理可实现性</h4>$$G_c(s) = \\frac{(\\tau_1 s + 1)(\\tau_2 s + 1)}{(\\beta\\tau_1 s + 1)(\\tfrac{\\tau_2}{\\beta} s + 1)} = \\frac{(s + 1)(0.2s + 1)}{(20s + 1)(0.01s + 1)}$$<p>检查无源 RC 滞后-超前网络可实现条件（讲义 p.25）：</p><ul><li>乘积相等：$\\tau_1\\tau_2 = 1 \\times 0.2 = 0.2 = 20 \\times 0.01 = (\\beta\\tau_1)(\\tau_2/\\beta)$；</li><li>极点时间常数之和大于零点之和：$20 + 0.01 = 20.01 \\gt 1 + 0.2 = 1.2$。</li></ul><p>完全满足无源 RC 网络实现条件！</p><h4>4. 精确验算校正后系统性能</h4><p>校正后开环传递函数：</p>$$G(s) = G_c(s)G_o(s) = \\frac{100(s + 1)}{s(20s + 1)(0.1s + 1)(0.01s + 1)}$$<ol><li><strong>稳态误差</strong>：$K_v = \\lim_{s\\to 0} sG(s) = 100 \\implies e_{ss} = \\dfrac{1}{100} = 0.01$（精确满足）；</li><li><strong>精确剪切频率</strong>：求解 $|G(j\\omega_c')| = 1$ 得 $\\omega_c' = 4.635\\,\\mathrm{rad/s}$；</li><li><strong>精确相角裕度</strong>：</li></ol>$$\\gamma' = 180^\\circ - 90^\\circ + \\arctan(4.635) - \\arctan(20\\times 4.635) - \\arctan(0.1\\times 4.635) - \\arctan(0.01\\times 4.635)$$\n$$= 90^\\circ + 77.82^\\circ - 89.38^\\circ - 24.87^\\circ - 2.65^\\circ = 50.92^\\circ \\ge 40^\\circ \\quad (\\text{合格！})$$<ol start=\"4\"><li><strong>幅值裕度与闭环稳定性</strong>：$K_g = 25.89\\,\\mathrm{dB}$，闭环极点为 $-100.54,\\; -1.27,\\; -4.12 \\pm j4.73$，闭环稳定。</li></ol><div class=\"hw-pitfall\"><strong>易错点与审图/验算提醒：</strong><ul><li>切勿直接把 $e_{ss} = 0.01$ 误代成 $K = 0.01$！单位斜坡输入下 $e_{ss} = 1/K_v \\implies K = 100$。</li><li>若按例 6-3 直接取 $\\omega_c' = \\omega_{g0} = 7.07\\,\\mathrm{rad/s}$（$\\beta = 14.3,\\; \\tau_1 = 0.7,\\; \\tau_2 = 0.2$），精确验算得 $\\omega_c' = 6.11,\\; \\gamma' = 41.48^\\circ \\ge 40^\\circ$ 也合格；但取 $\\omega_c' = 5\\,\\mathrm{rad/s}$ 不仅 $\\gamma' = 50.92^\\circ$ 裕度更足，而且全部时间常数（$1,\\; 0.2,\\; 20,\\; 0.01$）都是精确有限小数，手算最不易出错。</li></ul></div></div></details>",
        "noteHtml": ""
      },
      {
        "id": "hw-6-10",
        "pageLabel": "题 6-10",
        "title": "按期望闭环极点配置确定 PID 控制器参数 Kp、Ki、Kd",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_6-10.png",
            "cap": "第六章作业 · 题 6-10 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>已知某一控制系统如图 6-27 所示，其中 $G_c(s)$ 为 PID 控制器，它的传递函数为 $G_c(s) = K_p + \\dfrac{K_i}{s} + K_d s$，要求校正后的系统的闭环极点为 $-10 \\pm j10$ 和 $-100$，确定 PID 控制器的参数 $K_p$、$K_i$ 和 $K_d$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class=\"hw-ans-lead\"><strong>核心结论 / 最终答案：</strong>$$K_p = 43.8 \\;\\left(\\frac{219}{5}\\right), \\qquad K_i = 400, \\qquad K_d = 2.18 \\;\\left(\\frac{109}{50}\\right)$$</div><h4>1. 写出闭环特征方程</h4><p>由图 6-27，前向通道为 PID 控制器 $G_c(s) = K_p + \\dfrac{K_i}{s} + K_d s = \\dfrac{K_d s^2 + K_p s + K_i}{s}$ 与被控对象 $G_o(s) = \\dfrac{50}{(s+1)(s+10)}$ 串联，单位负反馈。开环传递函数为：</p>$$G(s) = G_c(s)G_o(s) = \\frac{50(K_d s^2 + K_p s + K_i)}{s(s+1)(s+10)}$$<p>闭环特征方程 $1 + G(s) = 0$ 整理为首一三次多项式：</p>$$s(s+1)(s+10) + 50(K_d s^2 + K_p s + K_i) = 0$$<p>展开 $s(s^2 + 11s + 10) = s^3 + 11s^2 + 10s$，合并同类项得：</p>$$s^3 + (11 + 50 K_d)s^2 + (10 + 50 K_p)s + 50 K_i = 0$$<h4>2. 构造期望闭环特征多项式</h4><p>期望闭环极点为 $s_{1,2} = -10 \\pm j10$ 和 $s_3 = -100$，对应的期望首一特征多项式为：</p>$$D^*(s) = (s + 100)\\big[(s + 10)^2 + 10^2\\big] = (s + 100)(s^2 + 20s + 200)$$<p>展开得：</p>$$D^*(s) = s^3 + 120 s^2 + 2200 s + 20000$$<h4>3. 对比同次幂系数求解 $K_p,\\; K_i,\\; K_d$</h4><p>令两个首一多项式同次幂系数逐项相等：</p>$$\\begin{cases} 11 + 50 K_d = 120 \\\\ 10 + 50 K_p = 2200 \\\\ 50 K_i = 20000 \\end{cases}$$<p>依次解得：</p>$$K_d = \\frac{120 - 11}{50} = \\frac{109}{50} = 2.18$$\n$$K_p = \\frac{2200 - 10}{50} = \\frac{2190}{50} = 43.8$$\n$$K_i = \\frac{20000}{50} = 400$$<p>代入验算，特征方程 $s^3 + 120s^2 + 2200s + 20000 = 0$ 的根精确为 $-100$ 与 $-10 \\pm j10$。</p><div class=\"hw-pitfall\"><strong>易错点与审图/验算提醒：</strong><ul><li>展开 $(s+1)(s+10) = s^2 + 11s + 10$ 后别忘乘上 PID 积分项通分带来的 $s$，即 $s^3 + 11s^2 + 10s$，常数项仅来自 $50 K_i$。</li><li>复数共轭极点展开：$(s+10-j10)(s+10+j10) = (s+10)^2 + 10^2 = s^2 + 20s + 200$，切勿错算成 $s^2 + 20s + 100$。</li></ul></div></div></details>",
        "noteHtml": ""
      },
      {
        "id": "hw-6-12",
        "pageLabel": "题 6-12",
        "title": "按扰动前馈补偿 + 速度反馈复合控制系统参数设计",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_6-12.png",
            "cap": "第六章作业 · 题 6-12 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>设复合控制系统如图 6-29 所示。图中，$G_n(s)$ 为前馈装置传递函数，$G_e(s) = K_f s$ 为测速发电机及分压器的传递函数；$G_1(s) = K_1$，$G_2(s) = 1/s^2$。试确定 $K_1$、$G_n(s)$、$G_e(s)$，使系统输出量完全不受扰动 $n(t)$ 的影响，且单位阶跃响应最大超调量 $\\sigma_p\\% = 25\\%$，峰值时间 $t_p = 2\\,\\mathrm{s}$。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class=\"hw-ans-lead\"><strong>核心结论 / 最终答案：</strong>$$G_n(s) = -s^2, \\qquad K_1 = \\left(\\frac{\\pi}{2}\\right)^2 + (\\ln 2)^2 \\approx 2.948, \\qquad G_e(s) = K_f s \\approx 0.470 s \\;\\;\\left(K_f = \\frac{2\\ln 2}{K_1} \\approx 0.4703\\right)$$</div><h4>1. 由完全抗扰不变性条件确定前馈传递函数 $G_n(s)$</h4><p>仔细核对图 6-29 四个比较点的符号：外环单位反馈与内环测速反馈 $G_e(s)$ 均标有负号（$-$），而 $G_n(s)$ 接入 $G_2(s)$ 前的比较点以及扰动 $N(s)$ 接入输出端的比较点均无负号，均为正号（$+$）。</p><p>令给定输入 $R(s) = 0$，由图列写输出端代数方程：</p>$$C(s) = G_2(s)\\Big[ G_1(s)\\big(-C(s) - G_e(s)C(s)\\big) + G_n(s)N(s) \\Big] + N(s)$$<p>整理得扰动作用下的闭环传递函数：</p>$$\\Phi_n(s) = \\frac{C(s)}{N(s)} = \\frac{1 + G_n(s)G_2(s)}{1 + G_1(s)G_2(s)\\big(1 + G_e(s)\\big)}$$<p>要使系统输出量完全不受扰动 $n(t)$ 的影响，须使 $\\Phi_n(s) \\equiv 0$，即分子恒为零：</p>$$1 + G_n(s)G_2(s) = 0 \\implies G_n(s) = -\\frac{1}{G_2(s)} = -s^2$$<p><em>（说明：$-s^2$ 为理想二阶微分环节，理论上可实现完全不变性；实际工程中通常附加高频惯性滤波近似实现，且前馈不改变闭环特征方程。）</em></p><h4>2. 推导给定输入下的闭环传递函数（标准二阶形式）</h4><p>令 $N(s) = 0$，由图 6-29 得：</p>$$C(s) = G_1(s)G_2(s)\\Big[ R(s) - C(s) - G_e(s)C(s) \\Big]$$<p>整理得主通道闭环传递函数：</p>$$\\Phi(s) = \\frac{C(s)}{R(s)} = \\frac{G_1(s)G_2(s)}{1 + G_1(s)G_2(s)\\big(1 + G_e(s)\\big)}$$<p>代入 $G_1(s) = K_1,\\; G_2(s) = \\dfrac{1}{s^2},\\; G_e(s) = K_f s$：</p>$$\\Phi(s) = \\frac{K_1 / s^2}{1 + (K_1 / s^2)(1 + K_f s)} = \\frac{K_1}{s^2 + K_1 K_f s + K_1}$$<p>与标准欠阻尼二阶系统 $\\Phi(s) = \\dfrac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}$ 逐项对比，得：</p>$$\\omega_n^2 = K_1, \\qquad 2\\zeta\\omega_n = K_1 K_f$$<h4>3. 由超调量 $\\sigma_p\\% = 25\\%$ 与峰值时间 $t_p = 2\\,\\mathrm{s}$ 求 $K_1$ 与 $K_f$</h4><p>利用欠阻尼标准二阶系统时域性能指标公式：</p><ol><li>由最大超调量 $\\sigma_p\\% = e^{-\\pi\\zeta / \\sqrt{1-\\zeta^2}} = 0.25$：</li></ol>$$\\frac{\\pi\\zeta}{\\sqrt{1-\\zeta^2}} = -\\ln(0.25) = \\ln 4 = 2\\ln 2 \\approx 1.3863$$<p>解得阻尼比：</p>$$\\zeta = \\frac{\\ln 4}{\\sqrt{\\pi^2 + (\\ln 4)^2}} \\approx 0.4037$$<ol start=\"2\"><li>由峰值时间 $t_p = \\dfrac{\\pi}{\\omega_d} = \\dfrac{\\pi}{\\omega_n\\sqrt{1-\\zeta^2}} = 2\\,\\mathrm{s}$：</li></ol>$$\\omega_d = \\omega_n\\sqrt{1-\\zeta^2} = \\frac{\\pi}{2} \\approx 1.5708\\,\\mathrm{rad/s}$$<p>衰减系数 $\\alpha = \\zeta\\omega_n = \\omega_d \\cdot \\dfrac{\\zeta}{\\sqrt{1-\\zeta^2}} = \\dfrac{\\pi}{2} \\cdot \\dfrac{\\ln 4}{\\pi} = \\ln 2 \\approx 0.6931\\,\\mathrm{s^{-1}}$（从而 $\\omega_n = \\sqrt{\\omega_d^2 + \\alpha^2} \\approx 1.7169\\,\\mathrm{rad/s}$）。</p><p>因此精确解为：</p>$$K_1 = \\omega_n^2 = \\omega_d^2 + \\alpha^2 = \\left(\\frac{\\pi}{2}\\right)^2 + (\\ln 2)^2 = 2.4674 + 0.4805 = 2.9479 \\approx 2.95$$\n$$K_f = \\frac{2\\zeta\\omega_n}{K_1} = \\frac{2\\alpha}{K_1} = \\frac{2\\ln 2}{2.9479} = 0.4703 \\approx 0.470 \\implies G_e(s) = 0.470 s$$<p>反代复核：$e^{-\\alpha t_p} = e^{-(\\ln 2)\\times 2} = e^{-\\ln 4} = 0.25 = 25\\%$，$t_p = \\pi/\\omega_d = 2\\,\\mathrm{s}$，与第 14 讲老师课堂板书完全一致！</p><div class=\"hw-pitfall\"><strong>易错点与审图/验算提醒：</strong><ul><li>教材印的是 $G_e(s) = K_f s$（下标为 $f$），且图 6-29 中前馈通道接入点是正号，因此 $G_n(s) = -s^2$ 带负号！某些旧版习题解答漏了负号或将 $K_1, K_f$ 算错（所以原书上有“答案错了”手写批注）。</li><li>巧算技巧：直接用 $\\omega_d = \\pi/t_p = \\pi/2$ 与 $\\alpha = -\\ln(\\sigma_p)/t_p = \\ln 2$，一步可得 $K_1 = \\omega_d^2 + \\alpha^2$ 与 $K_f = 2\\alpha/K_1$，可完全避免中间四舍五入误差！</li></ul></div></div></details>",
        "noteHtml": ""
      },
      {
        "id": "hw-6-13",
        "pageLabel": "题 6-13",
        "title": "由校正前后对数幅频图反求串联校正传函、稳定增益范围与稳定裕度",
        "level": "key",
        "levelText": "老师打勾必做",
        "images": [
          {
            "src": "../作业/配图/hw_6-13.png",
            "cap": "第六章作业 · 题 6-13 教材原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>某系统的开环对数幅频特性曲线如图 6-30 所示，其中虚线表示校正前的，实线表示校正后的（均为最小相位系统）。试求：<br/>（1）确定所用串联校正装置的性质，并写出校正装置的传递函数 $G_c(s)$。<br/>（2）确定校正后系统稳定时的开环增益的取值范围。<br/>（3）当开环增益 $K = 1$ 时，求校正后系统的相角裕度和幅值裕度。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class=\"hw-ans-lead\"><strong>核心结论 / 最终答案：</strong><ul><li><strong>（1）校正装置性质与传函</strong>：</li></ul>$$G_c(s) = \\frac{0.1(s + 1)^2}{s(0.1s + 1)} = \\frac{s + 1}{10s} \\cdot \\frac{s + 1}{0.1s + 1}$$<p>为 <strong>PI + 相位超前（带高频滤波的实际 PID）串联校正装置</strong>（低频含积分将原 0 型系统提升为 I 型以消除阶跃稳态误差，中频在 $[1,\\,10]\\,\\mathrm{rad/s}$ 提供最高 $+40.83^\\circ$ 的相角超前以拓宽 $-20\\,\\mathrm{dB/dec}$ 中频段、增大稳定裕度）。</p><ul><li><strong>（2）校正后系统稳定的开环增益范围</strong>：</li></ul>$$0 \\lt K \\lt 110$$<ul><li><strong>（3）当 $K = 1$ 时的稳定裕度</strong>：</li><li><strong>相角裕度</strong>：精确 <strong>$\\gamma = 83.75^\\circ$</strong>（精确 $\\omega_c = 0.995\\,\\mathrm{rad/s}$；按渐近 $\\omega_c = 1\\,\\mathrm{rad/s}$ 算得 $83.72^\\circ$）；</li><li><strong>幅值裕度</strong>：$\\omega_g = 10\\sqrt{10} \\approx 31.62\\,\\mathrm{rad/s}$，<strong>$K_g = 110$</strong>（即 <strong>$h = 20\\lg 110 \\approx 40.83\\,\\mathrm{dB}$</strong>）。</li></ul><p><em>（附：见下方易错审图辨析——若把纵轴位置 $\\omega = 0.1$ 误读为实线转折频率 $10s+1$，会得到 0 型滞后-超前 $G_c = \\frac{(s+1)^2}{(10s+1)(0.1s+1)}$ 及 $0 \\lt K \\lt 1112.11$，且 $K=1$ 时全频段 $|G(j\\omega)| \\le 1$ 无正剪切频率，故唯一自洽且符合标准答案 <code>0 < K < 110</code> 的是上述 I 型主解。）</em></p></div><h4>1. 仔细读图 6-30，区分印刷线与手写笔迹，写出校正前后开环传函</h4><p>放大核对图 6-30 原始印刷线（注意 $\\omega \\in [10,\\,100]$ 间斜率较缓的弯曲铅笔虚线是旧书主手画，并非印刷图形）：</p><ul><li><strong>校正前（印刷虚线）</strong>：</li><li>$\\omega \\le 1\\,\\mathrm{rad/s}$：水平线 $0\\,\\mathrm{dB/dec}$（0 型系统，设低频增益为 $K_0$）；</li><li>$\\omega = 1\\,\\mathrm{rad/s}$：斜率由 $0$ 变为 $-40\\,\\mathrm{dB/dec}$ $\\implies$ 含二重极点 $\\dfrac{1}{(s+1)^2}$；</li><li>$\\omega \\in [1,\\,100]$：沿 $-40\\,\\mathrm{dB/dec}$ 直线下降（在 $\\omega = 10$ 处与实线相交并重合至 $\\omega = 100$）；</li><li>$\\omega = 100\\,\\mathrm{rad/s}$：斜率由 $-40$ 变为 $-60\\,\\mathrm{dB/dec}$ $\\implies$ 含极点 $\\dfrac{1}{0.01s + 1}$。</li></ul><p>故校正前开环传递函数为：</p>$$G_0(s) = \\frac{K_0}{(s+1)^2(0.01s+1)}$$<ul><li><strong>校正后（印刷实线）</strong>：</li><li>纵轴画在 $\\omega = 0.1\\,\\mathrm{rad/s}$ 处，实线以 $-20\\,\\mathrm{dB/dec}$ 一直延伸至 $\\omega = 10\\,\\mathrm{rad/s}$（I 型系统，含积分环节 $\\dfrac{1}{s}$，设开环增益为 $K$）；</li><li>$\\omega = 10\\,\\mathrm{rad/s}$：斜率由 $-20$ 变为 $-40\\,\\mathrm{dB/dec}$ $\\implies$ 极点 $\\dfrac{1}{0.1s + 1}$；</li><li>$\\omega = 100\\,\\mathrm{rad/s}$：斜率由 $-40$ 变为 $-60\\,\\mathrm{dB/dec}$ $\\implies$ 极点 $\\dfrac{1}{0.01s + 1}$。</li></ul><p>故校正后开环传递函数为：</p>$$G(s) = \\frac{K}{s(0.1s+1)(0.01s+1)}$$<ul><li><strong>确定 $K_0$ 与 $K$ 的关系</strong>：两曲线在 $\\omega = 0.1\\,\\mathrm{rad/s}$（以及 $\\omega = 10\\,\\mathrm{rad/s}$）处交汇，故在 $\\omega = 0.1$ 处渐近幅值相等：</li></ul>$$20\\lg K_0 = 20\\lg\\frac{K}{0.1} = 20\\lg(10 K) \\implies K_0 = 10 K$$<h4>2. 解答第（1）问：确定串联校正装置性质及 $G_c(s)$</h4>$$G_c(s) = \\frac{G(s)}{G_0(s)} = \\frac{\\dfrac{K}{s(0.1s+1)(0.01s+1)}}{\\dfrac{10 K}{(s+1)^2(0.01s+1)}} = \\frac{0.1(s+1)^2}{s(0.1s+1)} = \\underbrace{\\frac{s+1}{10s}}_{\\text{PI 环节}} \\cdot \\underbrace{\\frac{s+1}{0.1s+1}}_{\\text{超前环节}}$$<p><strong>性质</strong>：该装置为 <strong>PI + 相位超前（即带高频滤波的实际 PID）串联校正装置</strong>。</p><ul><li>低频段（$\\omega \\lt 1$）呈 $-20\\,\\mathrm{dB/dec}$ 积分特性，将原 0 型系统提升为 I 型系统，提高低频精度；</li><li>中频段（$1 \\lt \\omega \\lt 10$）呈 $+20\\,\\mathrm{dB/dec}$ 超前特性（在 $\\omega = 4.89\\,\\mathrm{rad/s}$ 处达到最大正相角 $+40.83^\\circ$），将原系统 $\\omega \\in [1,\\,10]$ 的 $-40\\,\\mathrm{dB/dec}$ 陡坡改善为宽阔的 $-20\\,\\mathrm{dB/dec}$ 中频带，显著改善相对稳定性；</li><li>高频段（$\\omega \\gt 10$）为 $0\\,\\mathrm{dB}$ 平直特性，不放大高频噪声。</li></ul><h4>3. 解答第（2）问：用劳斯判据求校正后系统稳定的开环增益范围</h4><p>校正后系统的闭环特征方程为 $1 + G(s) = 0$：</p>$$s(0.1s + 1)(0.01s + 1) + K = 0 \\implies 0.001 s^3 + 0.11 s^2 + s + K = 0$$<p>列写劳斯表：</p><ul><li>$s^3$ 行：$0.001, \\quad 1$</li><li>$s^2$ 行：$0.11, \\quad K$</li><li>$s^1$ 行：$\\dfrac{0.11 \\times 1 - 0.001 K}{0.11}, \\quad 0$</li><li>$s^0$ 行：$K$</li></ul><p>由劳斯稳定判据，首列各项全为正：</p>$$\\begin{cases} K \\gt 0 \\\\ 0.11 - 0.001 K \\gt 0 \\end{cases} \\implies 0 \\lt K \\lt 110$$<p><em>（亦可用频域法交叉验证：相位交界频率 $\\omega_g = \\dfrac{1}{\\sqrt{0.1\\times 0.01}} = \\sqrt{1000} \\approx 31.62\\,\\mathrm{rad/s}$，令 $|G(j\\omega_g)| = \\dfrac{K}{\\sqrt{1000}\\sqrt{11}\\sqrt{1.1}} = \\dfrac{K}{110} \\lt 1 \\implies 0 \\lt K \\lt 110$，完全一致！）</em></p><h4>4. 解答第（3）问：当 $K = 1$ 时求校正后系统的相角裕度 $\\gamma$ 与幅值裕度 $K_g$</h4><p>当 $K = 1$ 时，$G(s) = \\dfrac{1}{s(0.1s+1)(0.01s+1)}$：</p><ol><li><strong>相角裕度 $\\gamma$</strong>：</li></ol><ul><li>渐近剪切频率：因低频 $-20\\,\\mathrm{dB/dec}$ 段 $L(\\omega) = 20\\lg(1/\\omega) = 0$，得 $\\omega_{c,\\text{渐近}} = 1\\,\\mathrm{rad/s}$；</li><li>精确剪切频率：求解 $\\omega_c\\sqrt{1+(0.1\\omega_c)^2}\\sqrt{1+(0.01\\omega_c)^2} = 1$，得 $\\omega_c = 0.9950\\,\\mathrm{rad/s}$；</li><li>精确相角裕度：</li></ul>$$\\gamma = 180^\\circ - 90^\\circ - \\arctan(0.1 \\times 0.9950) - \\arctan(0.01 \\times 0.9950) = 90^\\circ - 5.68^\\circ - 0.57^\\circ = 83.75^\\circ$$<p><em>（若用渐近 $\\omega_c = 1\\,\\mathrm{rad/s}$ 计算，得 $\\gamma = 90^\\circ - 5.71^\\circ - 0.57^\\circ = 83.72^\\circ$，两者仅差 $0.03^\\circ$。）</em></p><ol start=\"2\"><li><strong>幅值裕度 $K_g$（及分贝值 $h$）</strong>：</li></ol><ul><li>令相角 $\\varphi(\\omega_g) = -90^\\circ - \\arctan(0.1\\omega_g) - \\arctan(0.01\\omega_g) = -180^\\circ$，即 $\\arctan(0.1\\omega_g) + \\arctan(0.01\\omega_g) = 90^\\circ$，由 $(0.1\\omega_g)(0.01\\omega_g) = 1$ 得：</li></ul>$$\\omega_g = \\frac{1}{\\sqrt{0.001}} = 10\\sqrt{10} \\approx 31.62\\,\\mathrm{rad/s}$$<ul><li>在 $\\omega_g$ 处计算开环幅值：</li></ul>$$|G(j\\omega_g)| = \\frac{1}{\\sqrt{1000}\\sqrt{1 + 10}\\sqrt{1 + 0.1}} = \\frac{1}{\\sqrt{1000 \\times 11 \\times 1.1}} = \\frac{1}{\\sqrt{12100}} = \\frac{1}{110}$$<ul><li>因此幅值裕度为：</li></ul>$$K_g = \\frac{1}{|G(j\\omega_g)|} = 110, \\qquad h = 20\\lg 110 \\approx 40.83\\,\\mathrm{dB}$$<div class=\"hw-pitfall\"><strong>易错点与审图/验算提醒：</strong><ul><li>审图关键辨析：很多同学初看图 6-30 会把纵轴位置 $\\omega = 0.1$ 误认为实线的低频转折点（即认为 $\\omega \\lt 0.1$ 实线也变平为 $0\\,\\mathrm{dB/dec}$，写出 0 型滞后-超前 $G_c(s) = \\frac{(s+1)^2}{(10s+1)(0.1s+1)}$）。但验算第 (2)、(3) 问即可立即排错：0 型模型稳定范围为 $0 \\lt K \\lt 1112.11$（不等于标准答案 $110$），且在 $K=1$ 时全频段 $|G(j\\omega)| \\le 1$ 根本没有正剪切频率 $\\omega_c$！因此 $\\omega = 0.1$ 只是对数坐标纵轴的起始刻度，实线为 I 型系统 $G(s) = \\frac{K}{s(0.1s+1)(0.01s+1)}$。</li><li>图 6-30 上注意虚实定义与 6-3 题相反：本题<strong>虚线是校正前，实线是校正后</strong>！</li></ul></div></div></details>",
        "noteHtml": ""
      }
    ]
  },
  {
    "id": "u-exam",
    "chapter": "exam",
    "isPractice": true,
    "shortTitle": "往年期末真题全 5 题（含纠错）",
    "title": "往年期末真题（5 大题 · 100 分）逐题精解与学长手写卷纠错",
    "pptLabel": "题一～题四（86 分）100% 命中戴海峰老师考纲；题五（14 分，离散 Z 变换）本班不考可跳过",
    "replayLabel": "全题经 SymPy/NumPy 独立复算，逐行审校赵老师班 5 页手写答案",
    "slides": [
      {
        "id": "exam-q1",
        "pageLabel": "一（20分）",
        "title": "RC 无源网络与弹簧-阻尼器系统的框图建模、传递函数与相似性证明",
        "level": "key",
        "levelText": "本班核心必考",
        "images": [
          {
            "src": "../作业/配图/exam_q1.png",
            "cap": "往年期末真题 · 一（20分）原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>一、（20 分）实际物理系统如图 1 所示，试求：</p><ol><li>画出图 1(a) RC 无源电路网络传递函数框图或列写出微分方程，计算 $u_o(s)/u_i(s)$；（9 分）</li><li>画出图 1(b) 所示弹簧-阻尼器系统的传递函数框图，计算 $x_o(s)/x_i(s)$；（9 分）</li><li>说明图 1(a) 和图 1(b) 是相似系统。（2 分）</li></ol></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><h4>1) 图 1(a) RC 无源电路网络：框图与传递函数（9 分）</h4><p>设输入、输出电压拉氏变换分别为 $U_i(s), U_o(s)$，流经串联支路（$R_1 \\parallel C_1$）与并联输出支路（$R_2 + C_2$）的总电流为 $I(s)$（输出端开路无负载）。在零初始条件下：</p><ul><li><strong>前级并联支路（$R_1 \\parallel C_1$）导纳关系：</strong>$$I(s) = \\left(\\frac{1}{R_1} + C_1 s\\right)\\big[U_i(s) - U_o(s)\\big] = \\frac{1 + R_1 C_1 s}{R_1}\\big[U_i(s) - U_o(s)\\big]$$</li><li><strong>后级串联支路（$R_2 + C_2$）阻抗关系：</strong>$$U_o(s) = \\left(R_2 + \\frac{1}{C_2 s}\\right)I(s) = \\frac{1 + R_2 C_2 s}{C_2 s}I(s)$$</li></ul><svg viewBox=\"0 0 680 155\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs><marker id=\"arr1a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#182c3c\"/></marker></defs>\n  <text x=\"16\" y=\"54\" font-size=\"14\" fill=\"#182c3c\" font-family=\"serif\" font-style=\"italic\">U<tspan dy=\"3\" font-size=\"10\">i</tspan><tspan dy=\"-3\">(s)</tspan></text>\n  <line x1=\"58\" y1=\"50\" x2=\"108\" y2=\"50\" stroke=\"#182c3c\" stroke-width=\"1.6\" marker-end=\"url(#arr1a)\"/>\n  <circle cx=\"122\" cy=\"50\" r=\"12\" fill=\"#fff\" stroke=\"#182c3c\" stroke-width=\"1.6\"/>\n  <line x1=\"114\" y1=\"42\" x2=\"130\" y2=\"58\" stroke=\"#182c3c\" stroke-width=\"1.1\"/>\n  <line x1=\"130\" y1=\"42\" x2=\"114\" y2=\"58\" stroke=\"#182c3c\" stroke-width=\"1.1\"/>\n  <text x=\"98\" y=\"42\" font-size=\"13\" fill=\"#0f766e\" font-weight=\"bold\">+</text>\n  <text x=\"130\" y=\"76\" font-size=\"15\" fill=\"#dc2626\" font-weight=\"bold\">−</text>\n  <line x1=\"134\" y1=\"50\" x2=\"188\" y2=\"50\" stroke=\"#182c3c\" stroke-width=\"1.6\" marker-end=\"url(#arr1a)\"/>\n  <rect x=\"190\" y=\"24\" width=\"140\" height=\"52\" rx=\"5\" fill=\"#eef6f7\" stroke=\"#116b78\" stroke-width=\"1.6\"/>\n  <text x=\"260\" y=\"46\" text-anchor=\"middle\" font-size=\"13\" fill=\"#182c3c\" font-family=\"serif\">1 + R<tspan dy=\"3\" font-size=\"9\">1</tspan><tspan dy=\"-3\">C</tspan><tspan dy=\"3\" font-size=\"9\">1</tspan><tspan dy=\"-3\">s</tspan></text>\n  <line x1=\"210\" y1=\"52\" x2=\"310\" y2=\"52\" stroke=\"#182c3c\" stroke-width=\"1.1\"/>\n  <text x=\"260\" y=\"67\" text-anchor=\"middle\" font-size=\"13\" fill=\"#182c3c\" font-family=\"serif\">R<tspan dy=\"3\" font-size=\"9\">1</tspan></text>\n  <line x1=\"330\" y1=\"50\" x2=\"395\" y2=\"50\" stroke=\"#182c3c\" stroke-width=\"1.6\" marker-end=\"url(#arr1a)\"/>\n  <text x=\"362\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"#116b78\" font-family=\"serif\" font-style=\"italic\">I(s)</text>\n  <rect x=\"397\" y=\"24\" width=\"145\" height=\"52\" rx=\"5\" fill=\"#eef6f7\" stroke=\"#116b78\" stroke-width=\"1.6\"/>\n  <text x=\"469\" y=\"46\" text-anchor=\"middle\" font-size=\"13\" fill=\"#182c3c\" font-family=\"serif\">1 + R<tspan dy=\"3\" font-size=\"9\">2</tspan><tspan dy=\"-3\">C</tspan><tspan dy=\"3\" font-size=\"9\">2</tspan><tspan dy=\"-3\">s</tspan></text>\n  <line x1=\"418\" y1=\"52\" x2=\"520\" y2=\"52\" stroke=\"#182c3c\" stroke-width=\"1.1\"/>\n  <text x=\"469\" y=\"67\" text-anchor=\"middle\" font-size=\"13\" fill=\"#182c3c\" font-family=\"serif\">C<tspan dy=\"3\" font-size=\"9\">2</tspan><tspan dy=\"-3\">s</tspan></text>\n  <line x1=\"542\" y1=\"50\" x2=\"622\" y2=\"50\" stroke=\"#182c3c\" stroke-width=\"1.6\" marker-end=\"url(#arr1a)\"/>\n  <text x=\"630\" y=\"54\" font-size=\"14\" fill=\"#182c3c\" font-family=\"serif\" font-style=\"italic\">U<tspan dy=\"3\" font-size=\"10\">o</tspan><tspan dy=\"-3\">(s)</tspan></text>\n  <circle cx=\"585\" cy=\"50\" r=\"3.2\" fill=\"#182c3c\"/>\n  <polyline points=\"585,50 585,124 122,124 122,64\" fill=\"none\" stroke=\"#182c3c\" stroke-width=\"1.6\" marker-end=\"url(#arr1a)\"/>\n  <text x=\"355\" y=\"143\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5d6f7a\">图 1(a) RC 无源网络传递函数框图（单位负反馈）</text>\n</svg><p>由单位负反馈框图得前向通道传递函数：</p>$$G_a(s) = \\frac{(1 + R_1 C_1 s)(1 + R_2 C_2 s)}{R_1 C_2 s}$$<p>故闭环（网络总）传递函数为：</p>$$\\frac{U_o(s)}{U_i(s)} = \\frac{G_a(s)}{1 + G_a(s)} = \\frac{(1 + R_1 C_1 s)(1 + R_2 C_2 s)}{R_1 C_2 s + (1 + R_1 C_1 s)(1 + R_2 C_2 s)} = \\frac{R_1 R_2 C_1 C_2 s^2 + (R_1 C_1 + R_2 C_2)s + 1}{R_1 R_2 C_1 C_2 s^2 + (R_1 C_1 + R_2 C_2 + R_1 C_2)s + 1}$$<p><em>快速自检：</em>低频直流（$s\\to 0$）电容开路，无电流通过 $R_1$，故 $U_o/U_i \\to 1$；高频（$s\\to\\infty$）电容短路，$U_o/U_i \\to 1$，与公式吻合（该网络为典型无源滞后-超前校正网络）。</p><h4>2) 图 1(b) 弹簧-阻尼器系统：框图与传递函数（9 分）</h4><p>设输入位移 $x_i$、输出位移 $x_o$ 均向下为正，下方阻尼器 $f_1$ 与弹簧 $k_1$ 连接处的中间位移为 $x_m$，上下两级之间传递的作用力为 $F(t)$（元件均无质量，串联支路受力相等）。零初始条件下取拉氏变换：</p><ul><li><strong>上级并联支路（$f_2 \\parallel k_2$）力平衡：</strong>$$F(s) = (f_2 s + k_2)\\big[X_i(s) - X_o(s)\\big]$$</li><li><strong>下级串联支路（$f_1$ 串联 $k_1$）位移叠加：</strong>由 $F(s) = f_1 s\\big[X_o(s) - X_m(s)\\big]$ 与 $F(s) = k_1 X_m(s)$ 消去 $X_m(s)$ 得$$X_o(s) = \\big[X_o(s) - X_m(s)\\big] + X_m(s) = \\left(\\frac{1}{f_1 s} + \\frac{1}{k_1}\\right)F(s) = \\frac{f_1 s + k_1}{f_1 k_1 s}F(s)$$</li></ul><svg viewBox=\"0 0 680 155\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs><marker id=\"arr1b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#182c3c\"/></marker></defs>\n  <text x=\"16\" y=\"54\" font-size=\"14\" fill=\"#182c3c\" font-family=\"serif\" font-style=\"italic\">X<tspan dy=\"3\" font-size=\"10\">i</tspan><tspan dy=\"-3\">(s)</tspan></text>\n  <line x1=\"58\" y1=\"50\" x2=\"108\" y2=\"50\" stroke=\"#182c3c\" stroke-width=\"1.6\" marker-end=\"url(#arr1b)\"/>\n  <circle cx=\"122\" cy=\"50\" r=\"12\" fill=\"#fff\" stroke=\"#182c3c\" stroke-width=\"1.6\"/>\n  <line x1=\"114\" y1=\"42\" x2=\"130\" y2=\"58\" stroke=\"#182c3c\" stroke-width=\"1.1\"/>\n  <line x1=\"130\" y1=\"42\" x2=\"114\" y2=\"58\" stroke=\"#182c3c\" stroke-width=\"1.1\"/>\n  <text x=\"98\" y=\"42\" font-size=\"13\" fill=\"#0f766e\" font-weight=\"bold\">+</text>\n  <text x=\"130\" y=\"76\" font-size=\"15\" fill=\"#dc2626\" font-weight=\"bold\">−</text>\n  <line x1=\"134\" y1=\"50\" x2=\"188\" y2=\"50\" stroke=\"#182c3c\" stroke-width=\"1.6\" marker-end=\"url(#arr1b)\"/>\n  <rect x=\"190\" y=\"24\" width=\"140\" height=\"52\" rx=\"5\" fill=\"#eef6f7\" stroke=\"#116b78\" stroke-width=\"1.6\"/>\n  <text x=\"260\" y=\"55\" text-anchor=\"middle\" font-size=\"14\" fill=\"#182c3c\" font-family=\"serif\">f<tspan dy=\"3\" font-size=\"10\">2</tspan><tspan dy=\"-3\">s + k</tspan><tspan dy=\"3\" font-size=\"10\">2</tspan></text>\n  <line x1=\"330\" y1=\"50\" x2=\"395\" y2=\"50\" stroke=\"#182c3c\" stroke-width=\"1.6\" marker-end=\"url(#arr1b)\"/>\n  <text x=\"362\" y=\"40\" text-anchor=\"middle\" font-size=\"13\" fill=\"#116b78\" font-family=\"serif\" font-style=\"italic\">F(s)</text>\n  <rect x=\"397\" y=\"24\" width=\"145\" height=\"52\" rx=\"5\" fill=\"#eef6f7\" stroke=\"#116b78\" stroke-width=\"1.6\"/>\n  <text x=\"469\" y=\"46\" text-anchor=\"middle\" font-size=\"13\" fill=\"#182c3c\" font-family=\"serif\">f<tspan dy=\"3\" font-size=\"9\">1</tspan><tspan dy=\"-3\">s + k</tspan><tspan dy=\"3\" font-size=\"9\">1</tspan></text>\n  <line x1=\"420\" y1=\"52\" x2=\"518\" y2=\"52\" stroke=\"#182c3c\" stroke-width=\"1.1\"/>\n  <text x=\"469\" y=\"67\" text-anchor=\"middle\" font-size=\"13\" fill=\"#182c3c\" font-family=\"serif\">f<tspan dy=\"3\" font-size=\"9\">1</tspan><tspan dy=\"-3\">k</tspan><tspan dy=\"3\" font-size=\"9\">1</tspan><tspan dy=\"-3\">s</tspan></text>\n  <line x1=\"542\" y1=\"50\" x2=\"622\" y2=\"50\" stroke=\"#182c3c\" stroke-width=\"1.6\" marker-end=\"url(#arr1b)\"/>\n  <text x=\"630\" y=\"54\" font-size=\"14\" fill=\"#182c3c\" font-family=\"serif\" font-style=\"italic\">X<tspan dy=\"3\" font-size=\"10\">o</tspan><tspan dy=\"-3\">(s)</tspan></text>\n  <circle cx=\"585\" cy=\"50\" r=\"3.2\" fill=\"#182c3c\"/>\n  <polyline points=\"585,50 585,124 122,124 122,64\" fill=\"none\" stroke=\"#182c3c\" stroke-width=\"1.6\" marker-end=\"url(#arr1b)\"/>\n  <text x=\"355\" y=\"143\" text-anchor=\"middle\" font-size=\"12\" fill=\"#5d6f7a\">图 1(b) 弹簧-阻尼器系统传递函数框图（单位负反馈）</text>\n</svg><p>前向通道传递函数为 $G_b(s) = \\dfrac{(f_2 s + k_2)(f_1 s + k_1)}{f_1 k_1 s}$，因此总传递函数为：</p>$$\\frac{X_o(s)}{X_i(s)} = \\frac{G_b(s)}{1 + G_b(s)} = \\frac{(f_2 s + k_2)(f_1 s + k_1)}{f_1 k_1 s + (f_2 s + k_2)(f_1 s + k_1)} = \\frac{f_1 f_2 s^2 + (f_2 k_1 + f_1 k_2)s + k_1 k_2}{f_1 f_2 s^2 + (f_2 k_1 + f_1 k_2 + f_1 k_1)s + k_1 k_2}$$<p>分子分母同除以 $k_1 k_2$ 化为标准时间常数形式：</p>$$\\frac{X_o(s)}{X_i(s)} = \\frac{\\dfrac{f_1 f_2}{k_1 k_2}s^2 + \\left(\\dfrac{f_2}{k_2} + \\dfrac{f_1}{k_1}\\right)s + 1}{\\dfrac{f_1 f_2}{k_1 k_2}s^2 + \\left(\\dfrac{f_2}{k_2} + \\dfrac{f_1}{k_1} + \\dfrac{f_1}{k_2}\\right)s + 1}$$<h4>3) 说明图 1(a) 与图 1(b) 是相似系统（2 分）</h4><p>将上述两式对照，可见两个不同物理域（电路域 vs 机械域）的系统在归一化后具有<strong>完全相同的数学模型（微分方程与传递函数形式完全一致）</strong>，均为：$$G(s) = \\frac{T_1 T_2 s^2 + (T_1 + T_2)s + 1}{T_1 T_2 s^2 + (T_1 + T_2 + T_{12})s + 1}$$且二者在力-流类比（位移-电压类比）下的严格参数对应关系如下：</p><div class='table-scroll'><table><thead><tr><th>物理量 / 参数</th><th>图 1(a) RC 无源网络</th><th>图 1(b) 弹簧-阻尼器系统</th></tr></thead><tbody><tr><td>输入 / 输出变量</td><td>$U_i(s),\\ U_o(s)$</td><td>$X_i(s),\\ X_o(s)$</td></tr><tr><td>流通变量（中间信号）</td><td>电流 $I(s)$</td><td>作用力 $F(s)$</td></tr><tr><td>元件参数类比</td><td>$R_1,\\ C_1,\\ R_2,\\ C_2$</td><td>$\\dfrac{1}{k_2},\\ f_2,\\ \\dfrac{1}{k_1},\\ f_1$</td></tr><tr><td>特征时间常数</td><td>$T_1=R_1 C_1,\\ T_2=R_2 C_2,\\ T_{12}=R_1 C_2$</td><td>$T_1=\\dfrac{f_2}{k_2},\\ T_2=\\dfrac{f_1}{k_1},\\ T_{12}=\\dfrac{f_1}{k_2}$</td></tr></tbody></table></div><p>因此，图 1(a) 与图 1(b) 属于<strong>相似系统</strong>。</p><p><strong>考场得分要点：</strong></p><ul><li>无质量串联弹簧-阻尼支路受力相等、位移相加：$X_o = (1/k_1 + 1/(f_1 s))F = \\frac{f_1 s + k_1}{f_1 k_1 s}F$。</li><li>证明相似系统必做两步：① 分子分母同除常数项归一化；② 显式列出物理量与元件参数一一对应表。</li></ul></div></details>",
        "noteHtml": "<div class=\"hw-audit-ok\"><strong>学长手写卷核查结论：核心传递函数全部正确（含 1(b) 分母交叉项），仅存 3 处规范性小瑕疵</strong><ul><li><strong>【已核对正确】</strong>1(a) 传递函数 $\\frac{1+(R_1C_1+R_2C_2)s+R_1R_2C_1C_2s^2}{1+(R_1C_1+R_2C_2+R_1C_2)s+R_1R_2C_1C_2s^2}$ 与 1(b) 传递函数 $\\frac{f_1f_2s^2+(f_2k_1+f_1k_2)s+k_1k_2}{f_1f_2s^2+(k_1f_2+k_2f_1+k_1f_1)s+k_1k_2}$ 经 SymPy 符号求解 100% 正确！特别提醒：1(b) 分母多出的交叉项确为 $+k_1 f_1 s$（同除以 $k_1 k_2$ 后正是 $+\\frac{f_1}{k_2}s$，与 1(a) 的 $+R_1 C_2 s$ 严格对应）。</li><li><strong>【细节瑕疵 1·框图符号】</strong>1(a) 框图比较点漏标 <code>+</code> / <code>−</code> 极性符号；1(b) 框图比较点漏标输入端 <code>+</code> 号，且两方框之间漏标中间变量 $F(s)$（考试画框图建议标齐极性与中间物理量，避免被扣 1 分规范分）。</li><li><strong>【细节瑕疵 2·第 (3) 问说理偏泛】</strong>学长仅定性写“开环均由两个一阶微分环节和一个积分环节构成且均为单位负反馈”，未把 1(b) 除以 $k_1 k_2$ 归一化，也未写出显式参数对应关系（$R_1\\leftrightarrow 1/k_2,\\ C_1\\leftrightarrow f_2,\\ R_2\\leftrightarrow 1/k_1,\\ C_2\\leftrightarrow f_1$）。补上归一化对照表可稳拿满分。</li></ul></div>"
      },
      {
        "id": "exam-q2",
        "pageLabel": "二（28分）",
        "title": "典型二阶系统由阶跃响应反求参数、调整时间与扰动稳态误差对比",
        "level": "key",
        "levelText": "本班核心必考",
        "images": [
          {
            "src": "../作业/配图/exam_q2.png",
            "cap": "往年期末真题 · 二（28分）原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>二、（28 分）存在单位负反馈系统如图 2(a) 所示，$R(s)$ 为设定输入信号，$D(s)$ 为扰动输入信号。</p><ol><li>当设定输入信号 $R(s)=1/s$ 单独作用时，响应曲线如图 2(b) 所示，其中 $c(\\infty)=1$，根据图 2(a) 推导出该系统开环和闭环传递函数，判断出系统阶次，根据图 2(b) 确定 $G_1(s)$ 和 $G_2(s)$ 中各项系数，并确定其调整时间 $t_s$（5% 允许误差范围）；（13 分）</li><li>当设定输入信号 $R(s)=1/s$ 和 $D(s)=-1/s$ 共同作用时，确定系统稳态误差；（9 分）</li><li>如果图 2(a)（注：原卷印刷误作图 1(a)）中 $G_1(s)$ 和 $G_2(s)$ 的位置互换，在设定输入信号 $R(s)=1/s$ 和 $D(s)=-1/s$ 共同作用时，系统稳态误差又如何？（6 分）</li></ol></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><h4>1) 开/闭环传函、系统阶次、参数辨识与调整时间 $t_s$（13 分）</h4><p><strong>① 开环与闭环传递函数：</strong>$D(s)=0$ 时，前向（开环）传递函数为</p>$$G(s) = G_1(s)G_2(s) = \\frac{\\omega_n^2}{s(s + 2\\zeta\\omega_n)}$$<p>单位负反馈闭环传递函数为</p>$$\\Phi(s) = \\frac{C(s)}{R(s)} = \\frac{G(s)}{1 + G(s)} = \\frac{\\omega_n^2}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}$$<p>闭环特征方程最高阶次为 2，故该系统为<strong>典型（标准）二阶系统</strong>。</p><p><strong>② 由图 2(b) 反求 $\\zeta,\\ \\omega_n$ 与各环节系数：</strong>由阶跃响应曲线读得 $c(\\infty)=1$，$c_{\\max}=1.3$，峰值时间 $t_p = 0.1\\text{ s}$，故超调量</p>$$M_p = \\frac{c_{\\max} - c(\\infty)}{c(\\infty)} = \\frac{1.3 - 1}{1} = 0.30 = 30\\%$$<p>由 $M_p = e^{-\\frac{\\pi\\zeta}{\\sqrt{1-\\zeta^2}}} = 0.30$ 反解阻尼比：</p>$$\\zeta = \\frac{-\\ln 0.3}{\\sqrt{\\pi^2 + (\\ln 0.3)^2}} = \\frac{1.20397}{\\sqrt{9.86960 + 1.44955}} \\approx 0.3579\\ (\\text{约 } 0.358)$$<p>由峰值时间 $t_p = \\dfrac{\\pi}{\\omega_d} = \\dfrac{\\pi}{\\omega_n\\sqrt{1-\\zeta^2}} = 0.1\\text{ s}$，得阻尼振荡频率 $\\omega_d = 10\\pi \\approx 31.416\\text{ rad/s}$，无阻尼固有频率：</p>$$\\omega_n = \\frac{\\pi}{0.1\\sqrt{1-\\zeta^2}} \\approx 33.644\\text{ rad/s}\\quad (\\text{若代 } \\zeta=0.358\\text{ 则 } \\omega_n \\approx 33.646\\text{ rad/s})$$<p>计算传函各项系数（<strong>注意利用恒等式 $\\zeta\\omega_n = \\dfrac{-\\ln M_p}{t_p} = 10\\ln(10/3) \\approx 12.040\\text{ s}^{-1}$ 可免受中间取整误差影响</strong>）：</p>$$\\omega_n^2 \\approx 1131.92\\ (\\text{按 } \\omega_n=33.646\\text{ 为 } 1132.05),\\qquad 2\\zeta\\omega_n = 2 \\times 12.0397 \\approx \\mathbf{24.08}\\ (\\text{按取整中间值为 } \\mathbf{24.09})$$<p>因此，两个环节的具体传递函数为：</p>$$G_1(s) = \\frac{1131.92}{s},\\qquad G_2(s) = \\frac{1}{s + 24.08}\\qquad \\left(\\text{若沿用 } \\zeta=0.358,\\ \\omega_n=33.646\\text{：} G_1(s)=\\frac{1132.05}{s},\\ G_2(s)=\\frac{1}{s+24.09}\\right)$$<p><strong>③ 调整时间 $t_s$（$\\Delta = 5\\%$ 误差带）：</strong>按戴老师课程标准公式 $t_s \\approx \\dfrac{3}{\\zeta\\omega_n}$：</p>$$t_s \\approx \\frac{3}{\\zeta\\omega_n} = \\frac{3}{12.0397} \\approx 0.249\\text{ s}$$<h4>2) $R(s)=1/s$ 与 $D(s)=-1/s$ 共同作用时的稳态误差（9 分）</h4><p><strong>前提核验：</strong>闭环特征方程 $s^2 + 2\\zeta\\omega_n s + \\omega_n^2 = 0$ 中 $\\zeta \\gt 0,\\ \\omega_n \\gt 0$，所有闭环极点位于开左半 $s$ 平面，闭环系统稳定，满足拉氏终值定理适用条件。</p><ul><li><strong>设定输入 $R(s)=1/s$ 引起的稳态误差 $e_{ssr}$：</strong>$$\\Phi_{eR}(s) = \\frac{E_R(s)}{R(s)} = \\frac{1}{1 + G_1(s)G_2(s)} = \\frac{s(s + 2\\zeta\\omega_n)}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}$$\n$$e_{ssr} = \\lim_{s\\to 0} s\\cdot \\Phi_{eR}(s)R(s) = \\lim_{s\\to 0} s\\cdot \\frac{s(s + 2\\zeta\\omega_n)}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}\\cdot \\frac{1}{s} = 0$$</li><li><strong>扰动输入 $D(s)=-1/s$ 引起的稳态误差 $e_{ssd}$：</strong>单位负反馈下 $E_D(s) = -C_D(s)$，扰动以正号加于 $G_1$ 与 $G_2$ 之间，故$$\\Phi_{eD}(s) = \\frac{E_D(s)}{D(s)} = \\frac{-G_2(s)}{1 + G_1(s)G_2(s)} = \\frac{-\\frac{1}{s+2\\zeta\\omega_n}}{1 + \\frac{\\omega_n^2}{s(s+2\\zeta\\omega_n)}} = \\frac{-s}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}$$\n$$e_{ssd} = \\lim_{s\\to 0} s\\cdot \\frac{-s}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}\\cdot\\left(-\\frac{1}{s}\\right) = \\lim_{s\\to 0}\\frac{s}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2} = 0$$</li><li><strong>叠加求总稳态误差：</strong>$$e_{ss} = e_{ssr} + e_{ssd} = 0 + 0 = 0$$<em>物理解释：</em>积分环节 $G_1(s)=\\omega_n^2/s$ 位于扰动注入点<strong>之前</strong>，故对常值阶跃设定与常值阶跃扰动均能实现完全无差。</li></ul><h4>3) $G_1(s)$ 与 $G_2(s)$ 位置互换后的稳态误差（6 分）</h4><p>互换后 $G_2(s)$ 位于扰动点之前、$G_1(s)$ 位于扰动点之后，总开环传函 $G_2(s)G_1(s)$ 不变，闭环依然稳定，且给定误差不变：$e_{ssr} = 0$。</p><p>扰动误差传递函数变为（分子改为 $-G_1(s)$）：</p>$$\\Phi'_{eD}(s) = \\frac{E_D(s)}{D(s)} = \\frac{-G_1(s)}{1 + G_1(s)G_2(s)} = \\frac{-\\frac{\\omega_n^2}{s}}{1 + \\frac{\\omega_n^2}{s(s+2\\zeta\\omega_n)}} = \\frac{-\\omega_n^2(s + 2\\zeta\\omega_n)}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}$$<p>代入 $D(s) = -1/s$（负负得正！）：</p>$$E_D(s) = \\frac{-\\omega_n^2(s + 2\\zeta\\omega_n)}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2}\\cdot\\left(-\\frac{1}{s}\\right) = +\\frac{\\omega_n^2(s + 2\\zeta\\omega_n)}{s(s^2 + 2\\zeta\\omega_n s + \\omega_n^2)}$$<p>由终值定理得：</p>$$e_{ssd} = \\lim_{s\\to 0} s E_D(s) = \\lim_{s\\to 0}\\frac{\\omega_n^2(s + 2\\zeta\\omega_n)}{s^2 + 2\\zeta\\omega_n s + \\omega_n^2} = +2\\zeta\\omega_n \\approx \\mathbf{+24.08}\\quad (\\text{按取整中间值为 } \\mathbf{+24.09})$$<p>故总稳态误差为：</p>$$e_{ss} = e_{ssr} + e_{ssd} = 0 + 2\\zeta\\omega_n \\approx \\mathbf{+24.08}$$<p><em>直流平衡速验：</em>稳态时积分环节 $G_1$ 的输入必须为 0，即 $G_2(0)(-c_D(\\infty)) + d(\\infty) = \\frac{-c_D(\\infty)}{2\\zeta\\omega_n} - 1 = 0 \\Rightarrow c_D(\\infty) = -2\\zeta\\omega_n \\Rightarrow e_{ssd} = 0 - c_D(\\infty) = +2\\zeta\\omega_n \\approx +24.08$，符号与数值双重确认！</p><p><strong>考场得分要点：</strong></p><ul><li>看到 $M_p$ 与 $t_p$，立刻用快捷恒等式 $\\zeta\\omega_n = -\\ln(M_p)/t_p$ 验算，千万不要把 $\\zeta\\omega_n$ 当成 $2\\zeta\\omega_n$！</li><li>积分环节放在扰动点之前可完全消除常值阶跃扰动误差（$e_{ssd}=0$）；移到扰动点之后将失去抗常值扰动无差能力（$e_{ssd} = -A/G_{\\text{前}}(0)$）。</li></ul></div></details>",
        "noteHtml": "<div class=\"hw-audit-err\"><strong>学长手写卷核查结论：抓出 1 处重大漏乘 2 算术错误（连带错两问！）+ 3 处书写小疵</strong><ul><li><strong>【重大错误 1·第 (1) 问 $G_2(s)$ 漏乘 2】</strong>学长由 $t_s = \\frac{3}{\\zeta\\omega_n}$ 算出 $\\zeta\\omega_n = 0.358 \\times 33.646 \\approx 12.045$ 后，在写 $G_2(s) = \\frac{1}{s + 2\\zeta\\omega_n}$ 时<strong>直接漏掉了系数 2</strong>，错写成 $G_2(s) = \\frac{1}{s + 12.045}$！正确值应为 $2\\zeta\\omega_n \\approx \\mathbf{24.08}$（若按学长四舍五入值 $2\\times 0.358\\times 33.646$ 为 $\\mathbf{24.09}$）。</li><li><strong>【重大错误 2·第 (3) 问稳态误差沿用错数】</strong>学长第 (3) 问推导出 $e_{ssd} = 2\\zeta\\omega_n$ 的符号和解析式都对，但最后代入数值时直接抄了 $12.045$，得出 $e_{ss} = 12.045$（只有真值的一半！正确应为 $+24.08$ / $+24.09$）。</li><li><strong>【书写瑕疵】</strong>① 第 (2)(3) 问套用终值定理前均未写前提“闭环系统稳定”；② 第 (2) 问 $e_{ssr}$ 等号后漏写 $\\lim_{s\\to 0}$；③ 第 (3) 问写 $E_D(s)$ 时先多写了一个负号后涂改，好在取极限时符号回到正号。</li><li><strong>【已核对正确】</strong>开/闭环传函、二阶系统判定、$\\zeta\\approx 0.358$、$\\omega_n\\approx 33.646$、$G_1(s)=1132.053/s$、$t_s=0.249\\text{ s}$、第 (2) 问 $e_{ss}=0$ 以及第 (3) 问解析推导 $e_{ssd}=2\\zeta\\omega_n$ 均正确。</li></ul></div>"
      },
      {
        "id": "exam-q3",
        "pageLabel": "三（18分）",
        "title": "非最小相位 I 型系统的精确开环奈奎斯特图与闭环稳定性判据",
        "level": "key",
        "levelText": "本班核心必考",
        "images": [
          {
            "src": "../作业/配图/exam_q3.png",
            "cap": "往年期末真题 · 三（18分）原题"
          },
          {
            "src": "../作业/配图/exam_q3_nyquist.png",
            "cap": "题三精确开环奈奎斯特图（实部随 ω 单调右移，标出渐近线 Re = -k(T+τ)、穿越点 (-kτ, j0) 与两种稳定区间）"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>三、（18 分）已知系统的开环传递函数为 $G(s)H(s) = \\dfrac{k(1 - \\tau s)}{s(Ts + 1)}$，其中 $k,\\ \\tau,\\ T$ 均大于 0，请画出系统的开环奈奎斯特图，并利用奈奎斯特稳定判据判断闭环系统稳定性。</p></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><h4>第一步：确定开环右半平面极点数 $P$（最易踩坑！）</h4><p>开环极点为 $s_1 = 0$（原点 1 重积分，$v = 1$）与 $s_2 = -1/T  \\lt  0$（位于左半平面）；开环零点 $s_z = 1/\\tau  \\gt  0$ 虽在右半平面（说明系统为非最小相位系统），但<strong>奈奎斯特判据中的 $P$ 仅统计开环右半平面极点数，不计零点</strong>！因此：</p>$$P = 0$$<h4>第二步：实虚部分离与特征点精确计算</h4><p>令 $s = j\\omega$（$\\omega \\in (0^+, +\\infty)$），对 $G(j\\omega)H(j\\omega)$ 分母实数化：</p>$$G(j\\omega)H(j\\omega) = \\frac{k(1 - j\\tau\\omega)}{j\\omega(1 + jT\\omega)} = \\frac{k(1 - j\\tau\\omega)(-j)(1 - jT\\omega)}{\\omega(1 + T^2\\omega^2)} = -\\frac{k(T + \\tau)}{1 + T^2\\omega^2} + j\\frac{k(\\tau T\\omega^2 - 1)}{\\omega(1 + T^2\\omega^2)}$$<p>对应幅频与相频表达式为：</p>$$|G(j\\omega)H(j\\omega)| = \\frac{k\\sqrt{1 + (\\tau\\omega)^2}}{\\omega\\sqrt{1 + (T\\omega)^2}},\\qquad \\angle G(j\\omega)H(j\\omega) = -90^\\circ - \\arctan(\\tau\\omega) - \\arctan(T\\omega)$$<p>逐项计算关键几何特征：</p><ol><li><strong>低频起点（$\\omega \\to 0^+$）：</strong>$$\\lim_{\\omega\\to 0^+}\\mathrm{Re}[G(j\\omega)H(j\\omega)] = -k(T + \\tau)  \\lt  0,\\qquad \\lim_{\\omega\\to 0^+}\\mathrm{Im}[G(j\\omega)H(j\\omega)] = -\\infty$$曲线沿竖直渐近线 $\\mathrm{Re} = -k(T+\\tau)$ 从第三象限负无穷远处向上出发（相角 $\\to -90^\\circ$）。</li><li><strong>实部单调性：</strong>随着 $\\omega$ 从 $0^+$ 单调增至 $+\\infty$，$|\\mathrm{Re}| = \\dfrac{k(T+\\tau)}{1+T^2\\omega^2}$ <strong>严格单调递减</strong>，即整条正频曲线从 $\\mathrm{Re}=-k(T+\\tau)$ <strong>一路单调右移</strong>至原点（绝不会在穿越负实轴后向左鼓包！）。</li><li><strong>负实轴穿越点（$\\omega = \\omega_g$）：</strong>令虚部为 0（或 $\\angle = -180^\\circ \\Rightarrow \\arctan(\\tau\\omega_g)+\\arctan(T\\omega_g)=90^\\circ \\Rightarrow 1 - \\tau T\\omega_g^2 = 0$）：$$\\tau T\\omega_g^2 - 1 = 0 \\implies \\omega_g = \\frac{1}{\\sqrt{\\tau T}}$$代入实部（或幅值公式）得穿越点精确坐标：$$\\mathrm{Re}[G(j\\omega_g)H(j\\omega_g)] = -\\frac{k(T+\\tau)}{1 + T^2\\cdot\\frac{1}{\\tau T}} = -\\frac{k(T+\\tau)}{1 + \\frac{T}{\\tau}} = -k\\tau \\implies \\text{穿越点 } (-k\\tau,\\ j0)$$在 $\\omega  \\lt  \\omega_g$ 时 $\\mathrm{Im}  \\lt  0$，在 $\\omega  \\gt  \\omega_g$ 时 $\\mathrm{Im}  \\gt  0$，故曲线在 $(-k\\tau, j0)$ 处<strong>自下向上穿越负实轴</strong>。</li><li><strong>高频终点（$\\omega \\to +\\infty$）：</strong>$\\mathrm{Re}\\to 0^-$，$\\mathrm{Im}\\to 0^+$，$|G(j\\omega)H(j\\omega)|\\to 0$，$\\angle \\to -270^\\circ$（即 $+90^\\circ$），从第二象限沿正虚轴相切进入原点。</li><li><strong>完整奈氏图补弧：</strong>因开环含 1 重原点极点（$v = 1$），当 $s$ 沿原点右侧无穷小半圆逆时针绕行 $180^\\circ$（从 $0^-$ 经 $0^+$）时，映射轨迹在无穷远处沿半径 $R\\to\\infty$ 的大圆弧<strong>顺时针旋转 $180^\\circ$</strong>（从 $+90^\\circ$ 经 $0^\\circ$ 到 $-90^\\circ$），与 $\\omega\\in(-\\infty,0^-)$ 的镜像曲线共同构成封闭曲线（如上图所示）。</li></ol><h4>第三步：应用奈奎斯特稳定判据分情况判稳</h4><p>采用正频段负实轴 $(-\\infty, -1)$ 穿越计数法：$Z = P - 2N = P - 2(N_+ - N_-)$，其中 $P = 0$，自上向下为正穿越 $N_+$，自下向上为负穿越 $N_-$。根据临界点 $(-1, j0)$ 与穿越点 $(-k\\tau, j0)$ 的相对位置分三种情况讨论：</p><ul><li><strong>情况① $0  \\lt  k\\tau  \\lt  1$（即 $0  \\lt  k  \\lt  \\dfrac{1}{\\tau}$）：</strong>穿越点 $(-k\\tau, j0)$ 位于 $(-1, j0)$ 的<strong>右侧</strong>，正频曲线不穿越 $(-\\infty, -1)$ 区间，故 $N_+ = N_- = 0 \\Rightarrow N = 0$。从而$$Z = P - 2N = 0 - 0 = 0 \\implies \\textbf{闭环系统稳定！}$$</li><li><strong>情况② $k\\tau = 1$（即 $k = \\dfrac{1}{\\tau}$）：</strong>奈氏曲线恰好经过临界点 $(-1, j0)$，闭环系统有一对纯虚极点 $s = \\pm j/\\sqrt{\\tau T}$，故<strong>闭环系统临界稳定</strong>。</li><li><strong>情况③ $k\\tau  \\gt  1$（即 $k  \\gt  \\dfrac{1}{\\tau}$）：</strong>穿越点 $(-k\\tau, j0)$ 位于 $(-1, j0)$ 的<strong>左侧</strong>，正频曲线在 $(-\\infty, -1)$ 区间上<strong>自下向上负穿越 1 次</strong>（$N_+ = 0,\\ N_- = 1 \\Rightarrow N = -1$）。从而$$Z = P - 2N = 0 - 2(-1) = 2  \\gt  0 \\implies \\textbf{闭环系统不稳定（存在 2 个右半平面闭环极点）！}$$</li></ul><p><strong>结论：</strong>该闭环系统为<strong>条件稳定系统</strong>，闭环稳定的充要条件为 $0  \\lt  k  \\lt  \\dfrac{1}{\\tau}$。</p><h4>第四步：劳斯判据交叉验算（考场零失误保险）</h4><p>闭环特征方程为 $1 + G(s)H(s) = 0 \\implies s(Ts+1) + k(1-\\tau s) = 0$，整理得：</p>$$T s^2 + (1 - k\\tau) s + k = 0$$<p>因 $T \\gt 0,\\ k \\gt 0$，二阶多项式稳定的充要条件为系数全正，即 $1 - k\\tau  \\gt  0 \\iff 0  \\lt  k  \\lt  \\dfrac{1}{\\tau}$；当 $k  \\gt  1/\\tau$ 时首列符号为 $(+, -, +)$，变号 2 次对应 2 个右半平面极点（$Z=2$），与奈氏判据 100% 吻合！</p><p><strong>考场得分要点：</strong></p><ul><li>铁律：Nyquist 公式 $Z = P - 2N$ 中的 $P$ 永远只数开环右半平面极点，右半平面零点只体现在相角滞后里，绝不计入 $P$！</li><li>遇到低阶参数题（2～3 阶），务必用 10 秒列闭环特征方程跑一遍劳斯判据交叉验算，能 100% 拦住 $P$、$\\omega_g$、穿越方向等一切低级错误。</li></ul></div></details>",
        "noteHtml": "<div class=\"hw-audit-err\"><strong>学长手写卷核查结论：全卷重灾区！共查出 5 处致命/严重错误，整题结论完全反向</strong><ol><li><strong>【致命错误 #1 · $P_R$ 概念彻底混淆】</strong>学长写“系统的开环零点为 $s_1=1/\\tau \\gt 0$，则 $P_R=1$”。这是频域判稳最致命的概念错误：$P$（或 $P_R$）只计<strong>开环右半平面极点</strong>，绝不计零点！本题开环极点为 $0$ 和 $-1/T$，故 <strong>$P = P_R = 0$</strong>。</li><li><strong>【致命错误 #2 · 相位穿越频率 $\\omega_g$ 漏开平方根】</strong>由 $\\arctan(\\tau\\omega_g)+\\arctan(T\\omega_g)=90^\\circ$ 应解得 $\\omega_g = \\dfrac{1}{\\sqrt{\\tau T}}$，学长漏开根号误写成 $\\omega_g = \\dfrac{1}{\\tau T}$。</li><li><strong>【致命错误 #3 · 穿越点幅值代错且未化简】</strong>将错的 $\\omega_g$ 代入幅值式得到未化简的错误分式 $\\frac{k\\sqrt{1+1/T^2}}{\\frac{1}{\\tau T}\\sqrt{1+1/\\tau^2}}$，错失了极其简洁的精确值 $|G(j\\omega_g)H(j\\omega_g)| = k\\tau$（即穿越点 $(-k\\tau, j0)$）。</li><li><strong>【绘图错误 #4 · 奈氏图失真且要素不全】</strong>学长画的曲线穿过负实轴后又向左侧鼓出（违背 $\\mathrm{Re}=-\\frac{k(T+\\tau)}{1+T^2\\omega^2}$ 随 $\\omega$ 单调右移的性质），且未标竖直渐近线 $\\mathrm{Re}=-k(T+\\tau)$、未标穿越点坐标 $(-k\\tau, j0)$、未补绘 $v=1$ 对应的无穷大圆弧。</li><li><strong>【致命错误 #5 · 稳定性结论全错】</strong>受 $P_R=1$ 拖累，学长由 $Z_R = 1 - 2N$ 且 $N\\in\\{0, -1\\}$ 错判“$Z_R$ 恒大于 0，因此系统不稳定”。实际上当 $0  \\lt  k  \\lt  1/\\tau$ 时 $Z = 0 - 0 = 0$ <strong>闭环完全稳定</strong>，仅当 $k  \\gt  1/\\tau$ 时才不稳定（$Z=2$）。</li></ol></div>"
      },
      {
        "id": "exam-q4",
        "pageLabel": "四（20分）",
        "title": "由 Bode 图辨识系统、串联滞后校正、纯延迟临界稳定与给定量顺馈复合校正",
        "level": "key",
        "levelText": "本班核心必考",
        "images": [
          {
            "src": "../作业/配图/exam_q4.png",
            "cap": "往年期末真题 · 四（20分）原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><p>四、（20 分）已知最小相位系统开环对数幅频特性 $G_0$ 和串联校正装置对数幅频特性 $G_c(s)$ 如图 3 所示。</p><ol><li>写出原系统开环传递函数 $G_0(s)$，求其幅值穿越频率及相角裕度 $\\gamma_0$，判断未校正闭环系统的稳定性；（6 分）</li><li>写出校正装置的传递函数 $G_c(s)$，说明其校正作用并计算最大相位滞后角；（4 分）</li><li>写出校正后系统开环传递函数 $G_0(s)G_c(s)$，求其幅值穿越频率及相角裕度；（4 分）</li><li>若给校正后系统再串联延迟环节 $e^{-\\tau s}$，请问 $\\tau$ 取何值时闭环系统临界稳定？（3 分）</li><li>若在串联校正的基础上，引入给定量顺馈补偿控制器 $G_{CL}(s) = \\lambda s$ 构成复合校正装置，请问 $\\lambda$ 取何值时可提升系统的无差度？并给出提升后无差度值。（3 分）</li></ol></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><p><em>说明：以下同时给出考试手算标准的<strong>折线渐近法</strong>（同济戴老师课堂允许并通用）与 <strong>NumPy 精确幅值方程解</strong>，方便核对。</em></p><h4>1) 原系统 $G_0(s)$、幅值穿越频率 $\\omega_{c0}$、相角裕度 $\\gamma_0$ 与稳定性（6 分）</h4><p>由图 3 的 $G_0$ 渐近线（最小相位系统）：</p><ul><li>低频段斜率为 $-20\\text{ dB/dec}$（含 1 个积分环节 $1/s$），其延长线交 $0\\text{ dB}$ 轴于 $\\omega = 100\\text{ rad/s}$（且 $\\omega=1$ 处 $L=40\\text{ dB}$），故开环增益 $K = 100$；</li><li>在 $\\omega_1 = 10\\text{ rad/s}$ 处斜率由 $-20$ 变为 $-40\\text{ dB/dec}$，对应惯性环节 $\\dfrac{1}{0.1s+1}$；</li><li>在 $\\omega_2 = 20\\text{ rad/s}$ 处斜率由 $-40$ 变为 $-60\\text{ dB/dec}$，对应惯性环节 $\\dfrac{1}{0.05s+1}$。</li></ul><p>故原系统开环传递函数为：</p>$$G_0(s) = \\frac{100}{s\\left(\\dfrac{s}{10}+1\\right)\\left(\\dfrac{s}{20}+1\\right)} = \\frac{100}{s(0.1s+1)(0.05s+1)}$$<p><strong>分段渐近法求 $\\omega_{c0}$ 与 $\\gamma_0$（考试标准手算法）：</strong></p><ul><li>$0  \\lt  \\omega  \\lt  10$：$L_0(\\omega) = 20\\lg\\dfrac{100}{\\omega}$；在 $\\omega=10$ 处为 $+20\\text{ dB}$。</li><li>$10  \\lt  \\omega  \\lt  20$：$L_0(\\omega) = 20\\lg\\dfrac{1000}{\\omega^2}$；在 $\\omega=20$ 处为 $20\\lg 2.5 \\approx +7.96\\text{ dB}  \\gt  0$。</li><li>$\\omega  \\gt  20$：$L_0(\\omega) = 20\\lg\\dfrac{20000}{\\omega^3}$；令 $L_0(\\omega_{c0})=0$ 得$$\\omega_{c0} = \\sqrt[3]{20000} \\approx 27.144\\text{ rad/s}$$</li><li>代入相角公式求相角裕度：$$\\gamma_0 = 180^\\circ - 90^\\circ - \\arctan\\frac{27.144}{10} - \\arctan\\frac{27.144}{20} = 90^\\circ - 69.775^\\circ - 53.618^\\circ \\approx \\mathbf{-33.39^\\circ}  \\lt  0$$</li></ul><p><strong>精确解参考：</strong>由 $|G_0(j\\omega_{c0})|=1$ 解得 $\\omega_{c0,\\text{exact}} \\approx 24.253\\text{ rad/s}$，$\\gamma_{0,\\text{exact}} \\approx -28.08^\\circ  \\lt  0$（另相位穿越频率 $\\omega_{g0} = \\sqrt{10\\times 20} \\approx 14.142\\text{ rad/s}$，幅值裕度 $h_0 = -20\\lg(10/3) \\approx -10.46\\text{ dB}  \\lt  0$）。</p><p><strong>稳定性判断：</strong>原系统为最小相位系统（$P=0$）且相角单调递减，而 $\\gamma_0  \\lt  0$，故<strong>未校正闭环系统不稳定</strong>。（劳斯验证：$0.005s^3+0.15s^2+s+100=0$ 中 $0.15\\times 1 - 0.005\\times 100 = -0.35  \\lt  0$，确实不稳定。）</p><h4>2) 校正装置 $G_c(s)$、校正作用与最大相位滞后角（4 分）</h4><p>由图 3 的 $G_c$ 渐近线：低频段为 $0\\text{ dB}$，在 $\\omega = 0.01\\text{ rad/s}$ 处斜率变为 $-20\\text{ dB/dec}$，在 $\\omega = 0.32\\text{ rad/s}$ 处恢复 $0\\text{ dB/dec}$，故：</p>$$G_c(s) = \\frac{\\dfrac{s}{0.32} + 1}{\\dfrac{s}{0.01} + 1} = \\frac{3.125s + 1}{100s + 1}$$<p>标准滞后网络参数 $T = \\dfrac{1}{0.32} = 3.125\\text{ s}$，$\\beta T = \\dfrac{1}{0.01} = 100\\text{ s}$，衰减系数 $\\beta = \\dfrac{0.32}{0.01} = 32  \\gt  1$。</p><ul><li><strong>校正装置类型与校正作用：</strong>该装置为<strong>串联相位滞后校正装置</strong>。其核心作用是<strong>利用自身中高频段的幅值衰减特性（高频衰减 $-20\\lg 32 \\approx -30.10\\text{ dB}$），大幅压低校正后系统的幅值穿越频率 $\\omega_c'$</strong>，使其远离原系统高频惯性极点（$10,\\ 20\\text{ rad/s}$）的大相位滞后区，从而<strong>显著提高相角裕度、使不稳定系统变为稳定并获得良好相对稳定性</strong>；同时其低频段增益为 $1$（$0\\text{ dB}$），<strong>不降低开环增益 $K$，保持原系统较高的低频稳态精度</strong>（代价是系统响应带宽变窄、动态速度变慢）。</li><li><strong>最大相位滞后角：</strong>$$\\varphi_m = -\\arcsin\\frac{\\beta - 1}{\\beta + 1} = -\\arcsin\\frac{31}{33} \\approx \\mathbf{-69.95^\\circ}\\quad (\\text{滞后幅值 } 69.95^\\circ\\text{，发生于 } \\omega_m = \\sqrt{0.01\\times 0.32} \\approx 0.0566\\text{ rad/s})$$</li></ul><h4>3) 校正后开环传函 $G_0(s)G_c(s)$、幅值穿越频率 $\\omega_c'$ 与相角裕度 $\\gamma'$（4 分）</h4>$$G_0(s)G_c(s) = \\frac{100\\left(\\dfrac{s}{0.32}+1\\right)}{s\\left(\\dfrac{s}{10}+1\\right)\\left(\\dfrac{s}{20}+1\\right)\\left(\\dfrac{s}{0.01}+1\\right)} = \\frac{100(3.125s+1)}{s(0.1s+1)(0.05s+1)(100s+1)}$$<p><strong>折线渐近法求 $\\omega_c'$ 与 $\\gamma'$：</strong></p><ul><li>$0  \\lt  \\omega  \\lt  0.01$：$L'(\\omega) = 20\\lg\\dfrac{100}{\\omega}$；$\\omega=0.01$ 处为 $+80\\text{ dB}$。</li><li>$0.01  \\lt  \\omega  \\lt  0.32$：斜率 $-40\\text{ dB/dec}$，$L'(\\omega) = 20\\lg\\dfrac{1}{\\omega^2}$；$\\omega=0.32$ 处为 $20\\lg(1/0.32^2) \\approx +19.79\\text{ dB}  \\gt  0$。</li><li>$0.32  \\lt  \\omega  \\lt  10$：斜率恢复为 $-20\\text{ dB/dec}$，$L'(\\omega) = 20\\lg\\dfrac{100/32}{\\omega} = 20\\lg\\dfrac{3.125}{\\omega}$。令 $L'(\\omega_c') = 0$ 得：$$\\omega_c' = 3.125\\text{ rad/s}\\ \\in (0.32,\\ 10)$$</li><li>校正后相角裕度：$$\\gamma' = 180^\\circ - 90^\\circ + \\arctan\\frac{3.125}{0.32} - \\arctan\\frac{3.125}{0.01} - \\arctan\\frac{3.125}{10} - \\arctan\\frac{3.125}{20}$$\n$$= 90^\\circ + 84.153^\\circ - 89.817^\\circ - 17.354^\\circ - 8.881^\\circ \\approx \\mathbf{58.10^\\circ}\\ (58.102^\\circ)$$（校正后相角裕度由 $-33.39^\\circ$ 大幅提升至 $+58.10^\\circ$，系统稳定且动态品质优良。）</li></ul><p><strong>精确解参考：</strong>由 $|G_0(j\\omega_c')G_c(j\\omega_c')|=1$ 解得 $\\omega'_{c,\\text{exact}} \\approx 2.979\\text{ rad/s}$，$\\gamma'_{\\text{exact}} \\approx 59.00^\\circ$。</p><h4>4) 串联纯延迟环节 $e^{-\\tau s}$ 的临界稳定延迟 $\\tau$（3 分）</h4><p>纯延迟环节 $e^{-j\\tau\\omega}$ 满足 $|e^{-j\\tau\\omega}| \\equiv 1$，<strong>不改变开环幅频特性及截止频率 $\\omega_c'$</strong>，仅附加相角滞后 $-\\tau\\omega$（rad）。系统处于临界稳定状态时，新相角裕度恰为 $0$：</p>$$\\gamma' - \\tau\\omega_c'\\cdot\\frac{180^\\circ}{\\pi} = 0 \\implies \\tau = \\frac{\\gamma'\\text{ (rad)}}{\\omega_c'}$$<ul><li><strong>按渐近法（$\\omega_c'=3.125\\text{ rad/s},\\ \\gamma'=58.102^\\circ$）：</strong>$$\\tau = \\frac{58.102^\\circ \\times \\pi / 180^\\circ}{3.125} \\approx \\mathbf{0.3245\\text{ s}}\\ (\\approx 0.325\\text{ s})$$</li><li><strong>按精确法（$\\omega'_{c,\\text{exact}}=2.979\\text{ rad/s},\\ \\gamma'_{\\text{exact}}=59.00^\\circ$）：</strong>$$\\tau_{\\text{exact}} = \\frac{58.999^\\circ \\times \\pi / 180^\\circ}{2.97925} \\approx 0.3456\\text{ s}$$</li></ul><h4>5) 给定量顺馈复合校正 $G_{CL}(s) = \\lambda s$ 提升无差度（3 分）</h4><p>在标准给定量顺馈复合控制结构中（$G_{CL}(s)$ 与串联校正器 $G_c(s)$ 并联后共同驱动被控对象 $G_0(s)$），闭环传递函数与误差传递函数分别为：</p>$$\\Phi(s) = \\frac{G_c(s)G_0(s) + G_{CL}(s)G_0(s)}{1 + G_c(s)G_0(s)},\\qquad \\Phi_e(s) = \\frac{E(s)}{R(s)} = 1 - \\Phi(s) = \\frac{1 - G_{CL}(s)G_0(s)}{1 + G_c(s)G_0(s)}$$<p>将 $G_{CL}(s) = \\lambda s$ 与 $G_0(s) = \\dfrac{100}{s(0.1s+1)(0.05s+1)}$ 代入分子 $1 - G_{CL}(s)G_0(s)$：</p>$$1 - G_{CL}(s)G_0(s) = 1 - \\frac{100\\lambda}{(0.1s+1)(0.05s+1)} = \\frac{0.005s^2 + 0.15s + (1 - 100\\lambda)}{(0.1s+1)(0.05s+1)}$$<p>整理完整误差传递函数：</p>$$\\Phi_e(s) = \\frac{s(100s+1)\\big[0.005s^2 + 0.15s + (1 - 100\\lambda)\\big]}{s(0.1s+1)(0.05s+1)(100s+1) + 100(3.125s+1)}$$<p>当 $\\lambda = 0$ 时，$\\Phi_e(s)$ 分子含因子 $s^1$，系统为 <strong>I 型系统（1 阶无差度）</strong>。令括号内常数项为零：</p>$$1 - 100\\lambda = 0 \\implies \\lambda = \\frac{1}{K_v} = \\frac{1}{100} = \\mathbf{0.01}$$<p>此时分子可再提出一个因子 $s$，变为 $s^2(100s+1)(0.005s + 0.15)$，等价单位反馈开环传函 $G_{\\text{eq}}(s) = \\dfrac{\\Phi(s)}{1-\\Phi(s)}$ 在 $s\\to 0$ 处呈现 $\\dfrac{1}{s^2}$ 特性（对称斜坡输入稳态误差 $e_{ssv}=0$），因此<strong>系统无差度由 1 阶（I 型）提升至 2 阶（II 型），提升后无差度值为 2</strong>。</p><p><em>补充核验：</em>即使顺馈支路引至 $G_c(s)$ 之前（分子变为 $1 - G_{CL}G_c G_0$），因 $G_c(0)=1$，消去常数项的条件仍为 $1 - 100\\lambda = 0 \\Rightarrow \\lambda = 0.01$，无差度同样升至 2。</p><p><strong>考场得分要点：</strong></p><ul><li>纯延迟 $e^{-\\tau s}$ 不变幅值只减相角：临界稳定延迟永远套秒杀公式 $\\tau_{\\max} = \\gamma'(\\text{rad})/\\omega_c'$（一定先换弧度制！）。</li><li>I 型系统用微分顺馈 $G_{CL}(s)=\\lambda s$ 升为 II 型系统，条件恒为 $\\lambda = 1/K_v$（即抵消原系统速度误差系数 $K_v$）。</li><li>读题防漏答：凡题目出现“说明作用”“并给出提升后……”，务必分条标粗作答。</li></ul></div></details>",
        "noteHtml": "<div class=\"hw-pitfall\"><strong>学长手写卷核查结论：主要数值计算正确（均按折线渐近法），但抓出 2 处直接漏答得分点 + 2 处书写笔误</strong><ul><li><strong>【漏答得分点 #1 · 第 (2) 问】</strong>原题明确要求“说明其校正作用并计算最大相位滞后角”，学长<strong>完全漏写了“说明其校正作用”</strong>（连“相位滞后校正”名称及“压低 $\\omega_c$ 提升相角裕度、保持低频精度”的机理都未写，必扣 1～2 分）。另外，最大相位滞后角误用了相角裕度符号 $\\gamma_m$（规范记作 $\\varphi_m = -69.95^\\circ$）。</li><li><strong>【漏答得分点 #2 · 第 (5) 问】</strong>原题明确要求“并给出提升后无差度值”，学长算出 $\\lambda = 0.01$ 后就收笔，<strong>漏写了“提升后无差度为 2（II 型系统）”</strong>，且跳过 $1 - G_{CL}G_0$ 常数项消去推导。</li><li><strong>【书写笔误 · 第 (4) 问】</strong>列式写成了 $-\\tau\\cdot 3.125\\cdot\\frac{180}{\\pi} = -\\gamma = 58.102^\\circ$（最右侧漏写负号，应为 $-58.102^\\circ$），且最终答案 $\\tau = 0.325$ 漏写单位 $\\text{s}$。</li><li><strong>【已核对正确】</strong>第 (1) 问 $G_0(s)$、渐近 $\\omega_{c0}=27.144\\text{ rad/s}$、$\\gamma_0=-33.39^\\circ$ 及不稳定判定；第 (2) 问 $G_c(s)$、$\\beta=32$、$69.95^\\circ$；第 (3) 问 $G_0 G_c$、$\\omega_c'=3.125\\text{ rad/s}$、$\\gamma'=58.102^\\circ$；第 (4) 问 $\\tau\\approx 0.325\\text{ s}$；第 (5) 问 $\\lambda=0.01$ 均与渐近法复算一致。</li></ul></div>"
      },
      {
        "id": "exam-q5",
        "pageLabel": "五（14分）",
        "title": "离散采样系统的开/闭环脉冲传递函数与稳定性判定【戴海峰老师本班不考】",
        "level": "brief",
        "levelText": "本班不考（第七章）",
        "images": [
          {
            "src": "../作业/配图/exam_q5.png",
            "cap": "往年期末真题 · 五（14分）原题"
          }
        ],
        "explainHtml": "<div class='hw-stem-box'><strong>题干：</strong><div class=\"hw-pitfall\"><strong>戴海峰老师本班考试范围说明：</strong>本学期明确<strong>不讲不考第七章（采样/离散系统与 Z 变换）</strong>，本题为往年赵老师班/旧大纲真题，仅作完整收录与核错参考，<strong>本学期复习可直接跳过！</strong></div><p>五、（14 分）离散系统结构图如图 4 所示，采样周期 $T = 0.5\\text{ s}$。</p><ol><li>写出系统的开环脉冲传递函数 $G(z)$；（4 分）</li><li>计算闭环系统脉冲传递函数 $\\Phi(z)$（注：原卷印刷亦记作 $G(z)$）；（4 分）</li><li>判断 $K = 4$ 时闭环系统的稳定性。（6 分）</li></ol></div><details class='example-details hw-sol-details' open><summary>展开 / 折叠完整解析与校验</summary><div class='example-sol'><div class=\"hw-pitfall\"><strong>考试范围提示：</strong>本题属于第七章离散控制内容，<strong>戴海峰老师本班期末不考，可跳过</strong>；以下提供完整 SymPy 复算解答以供参考。</div><h4>1) 开环脉冲传递函数 $G(z)$（4 分）</h4><p>观察图 4 前向通道：环节 $\\dfrac{K}{s+1}$ 与后级“零阶保持器 + 积分环节”之间<strong>存在同步采样开关</strong>，而零阶保持器 $\\dfrac{1-e^{-Ts}}{s}$ 与 $\\dfrac{1}{s}$ 之间<strong>无采样开关</strong>，故开环脉冲传递函数为两段各自 $Z$ 变换的乘积：</p>$$G(z) = \\mathcal{Z}\\left[\\frac{K}{s+1}\\right]\\cdot \\mathcal{Z}\\left[\\frac{1 - e^{-Ts}}{s}\\cdot\\frac{1}{s}\\right] = K\\cdot\\frac{z}{z - e^{-T}}\\cdot (1 - z^{-1})\\mathcal{Z}\\left[\\frac{1}{s^2}\\right]$$\n$$= K\\cdot\\frac{z}{z - e^{-T}}\\cdot\\frac{z - 1}{z}\\cdot\\frac{Tz}{(z - 1)^2} = \\frac{KTz}{(z - e^{-T})(z - 1)}$$<p>代入采样周期 $T = 0.5\\text{ s}$：</p>$$G(z) = \\frac{0.5Kz}{(z - e^{-0.5})(z - 1)} = \\frac{0.5Kz}{z^2 - (1 + e^{-0.5})z + e^{-0.5}}$$<h4>2) 闭环脉冲传递函数 $\\Phi(z) = C(z)/R(z)$（4 分）</h4><p>因误差端 $E(s)$ 后紧接采样开关且为单位负反馈（$H=1$），有 $C(z) = G(z)E(z) = G(z)\\big[R(z) - C(z)\\big]$，故：</p>$$\\Phi(z) = \\frac{C(z)}{R(z)} = \\frac{G(z)}{1 + G(z)} = \\frac{0.5Kz}{(z - e^{-0.5})(z - 1) + 0.5Kz} = \\frac{0.5Kz}{z^2 - (1 + e^{-0.5} - 0.5K)z + e^{-0.5}}$$<h4>3) 判断 $K = 4$ 时闭环系统的稳定性（6 分）</h4><p>代入 $K = 4$，闭环特征多项式为：</p>$$D(z) = z^2 - (e^{-0.5} - 1)z + e^{-0.5} = z^2 + (1 - e^{-0.5})z + e^{-0.5} \\approx z^2 + 0.3935z + 0.6065 = 0$$<p><strong>方法一：朱里判据（Jury 判据，二阶最简）</strong></p><p>对二阶特征多项式 $D(z) = a_2 z^2 + a_1 z + a_0$（$a_2 = 1  \\gt  0$），稳定的充要条件为三条不等式同时成立：</p><ol><li>$D(1) = 1 + (1 - e^{-0.5}) + e^{-0.5} = 2  \\gt  0$（满足）；</li><li>$D(-1) = 1 - (1 - e^{-0.5}) + e^{-0.5} = 2e^{-0.5} \\approx 1.2131  \\gt  0$（满足）；</li><li>$|a_0| = e^{-0.5} \\approx 0.6065  \\lt  a_2 = 1$（满足）。</li></ol><p>三条判据全部严格满足，故 <strong>$K = 4$ 时闭环系统稳定</strong>。</p><p><strong>方法二：双线性变换 + 劳斯判据（核对学长解法）</strong></p><p>作双线性变换 $z = \\dfrac{w + 1}{w - 1}$（将单位圆内 $|z| \\lt 1$ 映射到开左半 $w$ 平面 $\\mathrm{Re}(w) \\lt 0$），代入 $D(z)=0$ 并同乘 $(w-1)^2$：</p>$$(w+1)^2 + (1 - e^{-0.5})(w^2 - 1) + e^{-0.5}(w-1)^2 = 0 \\implies 2w^2 + (2 - 2e^{-0.5})w + 2e^{-0.5} = 0$$<p>系数分别为 $2  \\gt  0$、$2 - 2e^{-0.5} \\approx 0.7869  \\gt  0$、$2e^{-0.5} \\approx 1.2131  \\gt  0$，二阶多项式系数全正（劳斯表第一列全正无变号），故<strong>闭环系统稳定</strong>。</p><p><em>精确特征根与稳定边界补充：</em>$K=4$ 时闭环极点为 $z_{1,2} \\approx -0.1967 \\pm j0.7535$，模长 $|z_{1,2}| = e^{-0.25} \\approx 0.7788  \\lt  1$（完全在单位圆内）；一般地，系统稳定的精确增益范围为 $0  \\lt  K  \\lt  4(1 + e^{-0.5}) \\approx 6.426$。</p><p><strong>考场得分要点：</strong></p><ul><li>【范围提醒】戴海峰老师本班明确不讲不考第七章（采样/Z 变换），期末复习跳过即可。</li><li>有采样开关隔开的环节分别取 $Z$ 变换再相乘，无采样开关隔开的串联环节必须先相乘再整体取 $Z$ 变换。</li></ul></div></details>",
        "noteHtml": "<div class=\"hw-pitfall\"><strong>学长手写卷核查结论：核心计算与稳定性结论（稳定）正确，但抓出 1 处符号漏写 + 2 处小疵</strong><ul><li><strong>【符号漏写 · 第 (2) 问】</strong>最终闭环分母写成了 $z^2 (e^{-0.5}+1-0.5K)z + e^{-0.5}$，<strong>漏写了 $z^2$ 后面的减号 <code>−</code></strong>（写成了乘积！）。幸运的是第 (3) 问代入 $K=4$ 时学长自己把减号补回来了，写成了正确的 $z^2 - (e^{-0.5}-1)z + e^{-0.5}$，因此未带偏后续双线性变换与稳定性结论。</li><li><strong>【变量名笔误 · 第 (3) 问】</strong>双线性变换已将特征方程换元为 $w$ 多项式 $2w^2+(2-2e^{-0.5})w+2e^{-0.5}=0$，但劳斯表左列行标仍习惯性写成了 $s^2,\\ s^1,\\ s^0$（规范应写 $w^2,\\ w^1,\\ w^0$）。</li><li><strong>【论证偏简 · 第 (3) 问】</strong>未算出 $2-2e^{-0.5}\\approx 0.787 \\gt 0$ 与 $2e^{-0.5}\\approx 1.213 \\gt 0$ 的正负判断，直接写“显然系统稳定”。</li><li><strong>【已核对正确】</strong>第 (1) 问分段 $Z$ 变换及化简、第 (3) 问 $K=4$ 的特征方程与双线性变换多项式、以及最终“系统稳定”结论均正确！</li></ul></div>"
      }
    ]
  }
];
  HW_UNITS.forEach((u) => window.CTRL_PAGES.push(u));
})();
