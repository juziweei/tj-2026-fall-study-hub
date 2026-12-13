window.VEH_DATA.formulas = [
  /* ===================== 第一章 外力 ===================== */
  {
    chapter: "ch1",
    must: true,
    name: "滚动阻力矩、滚动阻力与滚动阻力系数",
    math: String.raw`$$T_f = F_z a \simeq W a, \qquad F_f = \frac{T_f}{r} = W f, \qquad f = \frac{a}{r}$$`,
    symbols: String.raw`$T_f$：滚动阻力矩（$\mathrm{N\cdot m}$）；$a$：法向合力前移距离（$\mathrm{m}$）；$r$：车轮半径（$\mathrm{m}$）；$f$：滚动阻力系数（无量纲）。`,
    condition: String.raw`水平路面稳态滚动，忽略车轮角加速度与垂向加速度；驱动轮真实地面纵向力 $F_{X2} = F_t - F_f$，从动轮 $F_{X1} = F_f$（向后）。`,
    trap: String.raw`$F_f$ 是把阻力偶 $T_f$ 等效到轮缘的记账量，受力图里画了法向力前移 $a$ 或纯力偶 $T_f$ 后，切忌再额外加一个独立摩擦力 $F_f$ 重复计算！`
  },
  {
    chapter: "ch1",
    must: false,
    name: "车速对滚动阻力系数的经验公式",
    math: String.raw`$$f_{\text{轿车}} = f_0\left(1 + \frac{u_a^2}{19400}\right), \qquad f_{\text{商用车}} = 0.0076 + 0.000056\,u_a$$`,
    symbols: String.raw`$u_a$：行驶车速（$\mathrm{km/h}$）；$f_0$：低速滚阻系数（良好沥青路典型 $0.010\sim 0.018$）。`,
    condition: String.raw`特定车型硬路面经验拟合式；低于 $100\,\mathrm{km/h}$ 变化平缓，超过 $200\,\mathrm{km/h}$ 易发生驻波导致滚阻骤增。`,
    trap: String.raw`$u_a$ 必须用 $\mathrm{km/h}$，不可代 $\mathrm{m/s}$；软路面上胎压升高反而增大沉陷与滚阻，不能照搬硬路面规律。`
  },
  {
    chapter: "ch1",
    must: true,
    name: "附着力、附着率与摩擦圆",
    math: String.raw`$$F_\varphi = \varphi F_z, \qquad C_\varphi = \frac{|F_x|}{F_z} \le \varphi, \qquad F_x^2 + F_y^2 \le (\varphi F_z)^2$$`,
    symbols: String.raw`$F_\varphi$：附着力上限（$\mathrm{N}$）；$\varphi$：路面附着系数；$F_z$：驱动轴/轮胎动态法向载荷（$\mathrm{N}$）；$C_\varphi$：附着率（需求）。`,
    condition: String.raw`轮胎不打滑的纵向与纵—横联合极限约束。`,
    trap: String.raw`附着系数 $\varphi$ 是路面“能力上限”，附着率 $C_\varphi$ 是工况“需求下限”，二者不可互换；$F_z$ 必须取驱动轴动态载荷而非整车重力。`
  },
  {
    chapter: "ch1",
    must: true,
    name: "驱动滑转率与制动滑移率（及统一式）",
    math: String.raw`$$S_a = \frac{\omega r_s - v_x}{\omega r_s}\times 100\%, \qquad S_b = \frac{v_x - \omega r_s}{v_x}\times 100\%, \qquad S = \left[1 - \left(\frac{v_x}{\omega r_s}\right)^n\right]\times 100\%$$`,
    symbols: String.raw`$\omega$：车轮角速度（$\mathrm{rad/s}$）；$r_s$：静力半径（$\mathrm{m}$）；$v_x$：轮心纵向速度（$\mathrm{m/s}$）；驱动 $n=1$，制动 $n=-1$。`,
    condition: String.raw`驱动滑转（$\omega r_s > v_x \neq 0$）；制动滑移（$v_x > \omega r_s$ 且 $v_x > 0$）。`,
    trap: String.raw`记住口诀“大的减小的，再除以大的”！驱动分母是 $\omega r_s$，制动分母是 $v_x$；纯滚 $S=0$，空转/抱死 $S=100\%$。`
  },
  {
    chapter: "ch1",
    must: true,
    name: "轮胎线性侧偏、外倾叠加与前束抵消条件",
    math: String.raw`$$F_Y = k_\alpha \alpha + k_\gamma \gamma, \qquad F_Y = 0 \implies \alpha_0 = -\frac{k_\gamma}{k_\alpha}\gamma, \qquad T_Z = F_Y\cdot e + F_X\cdot y$$`,
    symbols: String.raw`$k_\alpha, k_\gamma$：侧偏刚度、外倾刚度（本课约定均为负值，单位 $\mathrm{N/rad}$ 或 $\mathrm{N/^\circ}$）；$e$：轮胎拖距；$y$：印迹横向偏移距。`,
    condition: String.raw`小侧偏角（$\le 4^\circ\sim 5^\circ$，$a_y\le 0.4g$）与小外倾角（$<10^\circ$）线性区。`,
    trap: String.raw`$k_\alpha$ 与 $k_\gamma$ 角度单位必须一致（弧度与度差 57.3 倍）；切向驱动力增大 $T_Z$、制动力减小 $T_Z$；正外倾产生负外倾回正力矩！`
  },
  {
    chapter: "ch1",
    must: true,
    name: "空气阻力与克服风阻功率",
    math: String.raw`$$F_w = \frac{1}{2} C_D A \rho v_r^2, \qquad F_w = \frac{C_D A u_a^2}{21.15}\;(\text{无风}), \qquad P_w = \frac{F_w u_a}{3600} = \frac{C_D A u_a^3}{76140}\;(\mathrm{kW})$$`,
    symbols: String.raw`$C_D$：风阻系数；$A$：迎风面积（$\mathrm{m^2}$）；$\rho=1.2258\,\mathrm{kg/m^3}$；$v_r$：相对风速（$\mathrm{m/s}$）；$u_a$：车速（$\mathrm{km/h}$）。`,
    condition: String.raw`第二式与 $76140$ 式仅适用于标准空气密度、无风且 $u_a$ 单位为 $\mathrm{km/h}$。`,
    trap: String.raw`有风时 $F_w$ 必须用相对风速 $v_r$，但克服风阻所需轮端功率 $P_w = F_w v_{\text{地}}$ 必须乘以对地车速！`
  },

  /* ===================== 第二章 动力性 ===================== */
  {
    chapter: "ch2",
    must: true,
    name: "轮端驱动力、车速与功率—转矩换算",
    math: String.raw`$$F_t = \frac{T_{tq}\,i_g i_0 \eta_T}{r}, \qquad u_a = 0.377\,\frac{r n}{i_g i_0}, \qquad T_{tq} = \frac{9549\,P_e}{n}$$`,
    symbols: String.raw`$T_{tq}$：发动机转矩（$\mathrm{N\cdot m}$）；$P_e$：有效功率（$\mathrm{kW}$）；$n$：转速（$\mathrm{r/min}$）；$i_g, i_0$：变速器/主减传动比；$\eta_T$：传动效率；$r$：半径（$\mathrm{m}$）。`,
    condition: String.raw`刚性机械传动、忽略轮胎滑转。`,
    trap: String.raw`传动效率 $\eta_T$ 只乘在驱动力 $F_t$ 中，绝不乘在车速 $u_a$ 公式里！`
  },
  {
    chapter: "ch2",
    must: true,
    name: "汽车行驶方程式与旋转质量换算系数 δ",
    math: String.raw`$$F_t = G f \cos\alpha + \frac{C_D A u_a^2}{21.15} + G \sin\alpha + \delta m \frac{\mathrm{d}v}{\mathrm{d}t}, \qquad \delta = 1 + \frac{\sum I_w}{m r^2} + \frac{I_f i_g^2 i_0^2 \eta_T}{m r^2}$$`,
    symbols: String.raw`$G=mg$（$\mathrm{N}$）；$v=u_a/3.6$（$\mathrm{m/s}$）；$\sum I_w$：全车四轮转动惯量之和；$I_f$：飞轮转动惯量（$\mathrm{kg\cdot m^2}$）。`,
    condition: String.raw`固定挡位（$\mathrm{d}i_g/\mathrm{d}t=0$）直线行驶。`,
    trap: String.raw`不同挡位 $i_g$ 不同，$\delta$ 差异极大（1 挡常达 1.4–1.8，高挡约 1.05），比较换挡加速度时不能共用同一个 $\delta$！`
  },
  {
    chapter: "ch2",
    must: true,
    name: "动力因数 D、精确最大爬坡度与加速时间积分",
    math: String.raw`$$D = \frac{F_t - F_w}{G} = \psi + \frac{\delta}{g}a_x, \qquad \alpha_{\max} = \arcsin\!\left(\frac{D_{\max}}{\sqrt{1+f^2}}\right) - \arctan f, \qquad t = \frac{1}{3.6}\int_{u_1}^{u_2}\frac{\mathrm{d}u_a}{a(u_a)}$$`,
    symbols: String.raw`$\psi = f\cos\alpha + \sin\alpha$；$i_{\max} = \tan\alpha_{\max}$；$u_a$（$\mathrm{km/h}$）；$a$（$\mathrm{m/s^2}$）。`,
    condition: String.raw`精确爬坡式适用于任意大坡度（小坡度 $<15^\circ$ 可近似 $i\approx D-f$）。`,
    trap: String.raw`原课件 p.31 根号式内有 $+D^2$ 符号印错，务必用上式辅助角解法！横轴为 $\mathrm{km/h}$ 积分求时间千万别漏除以 $3.6$！`
  },
  {
    chapter: "ch2",
    must: true,
    name: "加速/上坡动态轴荷与附着利用率",
    math: String.raw`$$F_{z1} = G\left(\frac{b}{L}\cos\alpha - \frac{h_g}{L}\sin\alpha\right) - m a_x\frac{h_g}{L} - F_{zw1}, \qquad \lambda_{\varphi,\mathrm{FWD}} = \frac{b + f h_g}{L + (\varphi + f)h_g}, \qquad \lambda_{\varphi,\mathrm{RWD}} = \frac{a - f h_g}{L - (\varphi + f)h_g}$$`,
    symbols: String.raw`$a$：质心至前轴距离；$b$：质心至后轴距离；$L=a+b$；$h_g$：质心高度；$F_{zw1}$：前轴气动升力。`,
    condition: String.raw`利用率完整式适用于平路、忽略风阻与滚阻力偶、保留从动轴滚阻（若忽略滚阻则令 $f=0$）。`,
    trap: String.raw`前轴静载占比是 $b/L$（不是 $a/L$！）；后驱分母减号 $L-(\varphi+f)h_g$ 正确无误；算附着极限纵向平衡时绝不可重复扣除驱动轮滚阻！`
  },
  {
    chapter: "ch2",
    must: true,
    name: "低挡附着率、等效坡度 q 与四驱转矩分配",
    math: String.raw`$$q = i + \frac{a_x}{g\cos\alpha}, \qquad C_{\varphi 1} = \frac{(1-\Phi)q}{b/L - (h_g/L)q}, \qquad C_{\varphi 2} = \frac{\Phi q}{a/L + (h_g/L)q}$$`,
    symbols: String.raw`$\Phi = T_{t2}/(T_{t1}+T_{t2})$ 为后轴转矩分配系数（前驱 $\Phi=0$，后驱 $\Phi=1$）。`,
    condition: String.raw`低速忽略风阻与滚阻、取 $\delta=1$。`,
    trap: String.raw`固定分配四驱的两轴 $C_{\varphi 1}, C_{\varphi 2}$ 一般不等，谁大谁先打滑并限制整车 $q_{\max}$，只有理想可变分配四驱才有 $q_{\max}=\varphi$！`
  },
  {
    chapter: "ch2",
    must: true,
    name: "液力变矩器无因次特性与透过度",
    math: String.raw`$$i = \frac{n_T}{n_P}, \qquad K = \frac{T_T}{T_P}, \qquad \eta = K i, \qquad p = \frac{T_{P0}}{T_{Pc}} = \frac{\lambda_{P0}}{\lambda_{Pc}}$$`,
    symbols: String.raw`$n_P, T_P$：泵轮（输入）转速/转矩；$n_T, T_T$：涡轮（输出）转速/转矩；$p$：透过度（$1\sim 1.2$ 非透过性，$>1.2$ 透过性，轿车通常 $p\ge 2$）。`,
    condition: String.raw`正向牵引工况；进入偶合工况后 $K=1\Rightarrow \eta=i<1$。`,
    trap: String.raw`变矩器速比 $i=n_T/n_P$（输出/输入）与齿轮传动比恰相反！失速时 $i=0$、效率为 $0$；偶合工况（导轮自由转）≠ 锁止离合器机械硬连！`
  },

  /* ===================== 第三章 经济性与参数匹配 ===================== */
  {
    chapter: "ch3",
    must: true,
    name: "燃油消耗量、经济性换算与混合加权平均",
    math: String.raw`$$Q_{100} = \frac{235.2}{E_{\mathrm{mpg,US}}}, \qquad Q_{\mathrm{eq}} = \frac{E_{100\,(\mathrm{kWh/100km})}}{9.5}, \qquad \frac{1}{E_{\text{混}}} = \frac{w_c}{E_c} + \frac{w_h}{E_h}$$`,
    symbols: String.raw`$Q_{100}$：百公里油耗（$\mathrm{L/100\,km}$）；$E_{\mathrm{mpg,US}}$：美制英里/加仑；$w_c, w_h$：城市/公路里程占比。`,
    condition: String.raw`汽油低热值 $34.2\,\mathrm{MJ/L} = 9.5\,\mathrm{kWh/L}$ 仅作终端能量等值。`,
    trap: String.raw`mpg/km·L 必须用调和平均（不能算术平均！）；mpg 提高 20% 对应油耗下降 $16.7\%$ 而非 20%；p.6 等效油耗是除以 $9.5$ 不是乘以 $9.5$！`
  },
  {
    chapter: "ch3",
    must: true,
    name: "等速百公里油耗与循环工况分段总油耗",
    math: String.raw`$$Q_{100} = \frac{P_e b}{10\,\rho_f\,u_a} = \frac{P_e b}{1.02\,u_a\,\rho g}, \qquad \Delta t = \frac{|u_2-u_1|}{3.6|a|}, \quad \Delta s = \frac{|u_2^2-u_1^2|}{25.92|a|}, \quad Q_{100} = 100\,\frac{\sum Q_{\mathrm{mL}}}{\sum s_{\mathrm{m}}}$$`,
    symbols: String.raw`$P_e$（$\mathrm{kW}$）；$b$：比油耗（$\mathrm{g/(kW\cdot h)}$）；$\rho_f$：密度（$\mathrm{kg/L}$）；$\rho g$：重度（$\mathrm{N/L}$）；$u_a$（$\mathrm{km/h}$）。`,
    condition: String.raw`稳态点查万有特性图得 $b$；循环减速段本课简化按怠速流量 $q_i\Delta t$ 计算。`,
    trap: String.raw`千万别把密度 $\rho_f \approx 0.74\,\mathrm{kg/L}$ 代入含 $1.02$ 的重度 $\rho g \approx 7.0\,\mathrm{N/L}$ 公式（差 10 倍！）！循环式里分子 $\mathrm{mL}$、分母 $\mathrm{m}$ 必须配对！`
  },
  {
    chapter: "ch3",
    must: true,
    name: "动力源功率选择（发动机与电动车三约束）",
    math: String.raw`$$P_{e,\mathrm{req}} = \frac{1}{\eta_T}\left(\frac{G f u_{a\max}}{3600} + \frac{C_D A u_{a\max}^3}{76140}\right), \qquad P_{M\max} \ge \max\{P_{M\max 1}, P_{M\max 2}, P_{M\max 3}\}, \qquad P_M' = \frac{P_{M\max}}{\lambda_M}$$`,
    symbols: String.raw`$P_{M\max 1,2,3}$ 分别为满足极速、爬坡、两段加速积分的电机峰值功率；$\lambda_M$ 为过载系数（约 $2\sim 3$）。`,
    condition: String.raw`水平无风极速与基速分界 $u_b = 0.377 r n_b/i$ 加速模型。`,
    trap: String.raw`p.35 爬坡项应为 $G\sin\alpha_{\max}$（不含 $f$！）；电机额定功率仍需满足持续高速与长坡热平衡。`
  },
  {
    chapter: "ch3",
    must: true,
    name: "最小/最大传动比约束与等比级数各挡分配",
    math: String.raw`$$\frac{F_{u\max}r_r}{\eta_T T_M} \le i_{\mathrm{EV}} \le \frac{0.377 r_r n_{M\max}}{u_{a\max}}, \qquad i_{g1} \ge \max\!\left(\frac{G(f\cos\alpha_{\max}+\sin\alpha_{\max})r}{T_{tq\max}i_0\eta_T},\; \frac{0.377 r n_{\min}}{i_0 u_{a\min}}\right), \qquad q = \left(\frac{i_{g1}}{i_{gN}}\right)^{\frac{1}{N-1}}$$`,
    symbols: String.raw`$i_{\mathrm{EV}}$：电动车固定传动比；$i_{g1}$：变速器一挡传动比；$q$：相邻挡速比公比（通常 $\le 1.7\sim 1.8$）。`,
    condition: String.raw`一挡比还必须校验驱动轴附着极限 $F_{X\max}\le F_\varphi$；等比升挡后转速降至 $n_{\text{后}} = n_{\text{前}}/q$。`,
    trap: String.raw`求一挡传动比 $i_{g1}$ 时最低稳定车速约束右侧必须除以 $i_0$；实车常用“高挡更密”（$i_{g1}/i_{g2}\ge i_{g2}/i_{g3}\ge\cdots$）；p.45 C 曲线两处“较大”后一处应为“较小”！`
  },

  /* ===================== 第四章 制动性 ===================== */
  {
    chapter: "ch4",
    must: true,
    name: "制动距离、总停车距离与 MFDD",
    math: String.raw`$$S \approx \frac{u_{a0}}{3.6}\left(\tau_2' + \frac{\tau_2''}{2}\right) + \frac{u_{a0}^2}{25.92\,a_{b\max}}, \qquad S_{\text{总}} = \frac{u_{a0}}{3.6}\tau_1 + S, \qquad \mathrm{MFDD} = \frac{u_b^2 - u_e^2}{25.92\,(s_e - s_b)}$$`,
    symbols: String.raw`$u_{a0}$：初速（$\mathrm{km/h}$）；$\tau_1$：驾驶员反应时间；$\tau_2'$：制动系纯迟滞；$\tau_2''$：制动力增长时间；$u_b=0.8u_{a0},\; u_e=0.1u_{a0}$。`,
    condition: String.raw`忽略风阻与滚阻，增长段结束前尚未停车（精确式另有 $-\frac{1}{24}a_{b\max}\tau_2''^2$）。`,
    trap: String.raw`课件定义的“制动距离”从踩下踏板开始计量（不含 $\tau_1$），审题务必分清问的是制动距离还是总停车距离！`
  },
  {
    chapter: "ch4",
    must: true,
    name: "制动载荷转移、理想 I 曲线与同步附着系数 φ0",
    math: String.raw`$$F_{z1} = \frac{G}{L}(b + z h_g), \quad F_{z2} = \frac{G}{L}(a - z h_g), \qquad F_{\mu 1}(\varphi) = \frac{\varphi G}{L}(b+\varphi h_g), \quad F_{\mu 2}(\varphi) = \frac{\varphi G}{L}(a-\varphi h_g), \qquad \varphi_0 = \frac{L\beta - b}{h_g}$$`,
    symbols: String.raw`$z = a_b/g$：制动强度；$\beta = F_{\mu 1}/(F_{\mu 1}+F_{\mu 2})$：前轴制动力分配系数；$\varphi_0$：同步附着系数。`,
    condition: String.raw`水平路面直线制动，忽略风阻、滚阻与车轮惯性，两轴均接地（$a - z h_g > 0$）。`,
    trap: String.raw`刹车前增后减（$b+zh_g$、$a-zh_g$），符号与加速相反！$\varphi_0$ 取决于车自身参数且空满载不同，不是路面附着系数！`
  },
  {
    chapter: "ch4",
    must: true,
    name: "f 线组与 r 线组（固定 β 制动过程核心方程）",
    math: String.raw`$$f\text{ 线（仅前抱死）：} F_{xb2} = \frac{L - \varphi h_g}{\varphi h_g}F_{xb1} - \frac{G b}{h_g}, \qquad r\text{ 线（仅后抱死）：} F_{xb2} = -\frac{\varphi h_g}{L + \varphi h_g}F_{xb1} + \frac{\varphi G a}{L + \varphi h_g}$$`,
    symbols: String.raw`$f$ 线过定点 $(0, -Gb/h_g)$、斜率正；$r$ 线过定点 $(Ga/h_g, 0)$、斜率负。`,
    condition: String.raw`$\varphi < \varphi_0$ 前轮先抱死（沿 $\beta \to f \to I$）；$\varphi > \varphi_0$ 后轮先抱死（沿 $\beta \to r \to I$）。`,
    trap: String.raw`抱死顺序绝对不可记反！低附着 $\varphi < \varphi_0$ 前先抱，高附着 $\varphi > \varphi_0$ 后先抱；两线分别只在 I 曲线下方（$f$）和上方（$r$）有效！`
  },
  {
    chapter: "ch4",
    must: true,
    name: "利用附着系数、不抱死最大制动强度与制动效率",
    math: String.raw`$$\varphi_f = \frac{\beta z L}{b + z h_g}, \quad \varphi_r = \frac{(1-\beta)z L}{a - z h_g}, \qquad z_f = \frac{b\varphi}{L\beta - \varphi h_g}\;(\varphi<\varphi_0), \quad z_r = \frac{a\varphi}{L(1-\beta) + \varphi h_g}\;(\varphi>\varphi_0), \qquad E = \frac{z_{\max}}{\varphi}$$`,
    symbols: String.raw`$z_{\max}$：无车轮抱死最大制动强度（$a_{b\max} = z_{\max}g$）；$E$：制动效率（$\le 100\%$）。`,
    condition: String.raw`前管路失效令 $\beta=0$，后管路失效令 $\beta=1$；对角/同侧双回路单回路失效每工作轮仅承半轴载荷，分母中 $\beta, (1-\beta)$ 均乘以 2！`,
    trap: String.raw`制动效率 $E$ 是附着利用效率而非机械效率，仅在 $\varphi=\varphi_0$ 时达 100%！空载与满载须分别重算 $\varphi_0$ 与 $z_{\max}$。`
  },

  /* ===================== 第五章 操纵稳定性 ===================== */
  {
    chapter: "ch5",
    must: true,
    name: "线性二自由度汽车微分方程与侧偏角几何",
    math: String.raw`$$\alpha_1 = \beta + \frac{a\omega_r}{u} - \delta, \quad \alpha_2 = \beta - \frac{b\omega_r}{u}, \qquad \begin{cases} m(\dot v + u\omega_r) = k_1\alpha_1 + k_2\alpha_2 \\ I_z\dot\omega_r = a k_1\alpha_1 - b k_2\alpha_2 \end{cases}$$`,
    symbols: String.raw`$u$：前进车速（$\mathrm{m/s}$）；$v$：侧向速度；$\beta=v/u$：质心侧偏角；$\omega_r$：横摆角速度；$\delta$：前轮转角（$\mathrm{rad}$）；$k_1, k_2 < 0$ 为前后整轴侧偏刚度。`,
    condition: String.raw`等速、小角度、$a_y < 0.4g$ 线性轮胎、忽略悬架侧倾与风阻。`,
    trap: String.raw`千万区分负刚度 $k_1, k_2 < 0$ 与正刚度幅值 $C_f=-k_1, C_r=-k_2$，且单轮刚度必须乘 2 得整轴刚度！`
  },
  {
    chapter: "ch5",
    must: true,
    name: "稳态横摆角速度增益、稳定性因数 K 与特征/临界车速",
    math: String.raw`$$\left(\frac{\omega_r}{\delta}\right)_s = \frac{u/L}{1 + K u^2}, \qquad K = \frac{m}{L^2}\left(\frac{a}{k_2} - \frac{b}{k_1}\right) = \frac{m}{L^2}\left(\frac{b}{C_f} - \frac{a}{C_r}\right), \qquad u_{ch} = \frac{1}{\sqrt{K}}, \quad u_{cr} = \sqrt{-\frac{1}{K}}$$`,
    symbols: String.raw`$K$：稳定性因数（$\mathrm{s^2/m^2}$）；$u_{ch}$：不足转向特征车速（增益峰值点，等于中性转向一半）；$u_{cr}$：过多转向临界车速。`,
    condition: String.raw`稳态等速圆周（$\dot v = 0, \dot\omega_r = 0$）；$K>0$ 不足，$K=0$ 中性，$K<0$ 过多。`,
    trap: String.raw`两套刚度公式括号内减项顺序正好相反！用“质心靠前 $b>a$ 且 $C_f=C_r$ 必为不足转向 $K>0$”一秒校验！`
  },
  {
    chapter: "ch5",
    must: true,
    name: "侧偏角差、定转角/定圆比值与静态储备系数 SM",
    math: String.raw`$$|\alpha_1| - |\alpha_2| = K L a_y, \qquad \frac{R}{R_0} = \frac{\delta}{\delta_0} = 1 + K u^2, \qquad a' = \frac{k_2}{k_1+k_2}L = \frac{C_r}{C_f+C_r}L, \qquad SM = \frac{a' - a}{L}$$`,
    symbols: String.raw`$a'$：中性转向点距前轴距离；$SM$：静态储备系数（$>0$ 质心在中性点前，为不足转向）。`,
    condition: String.raw`线性二自由度稳态工况；非线性区看 $\mathrm{d}(|\alpha_1|-|\alpha_2|)/\mathrm{d}a_y$ 斜率。`,
    trap: String.raw`原课件 p.28 蓝框将定圆转角比误印成 $\delta_0/\delta=1+Ku^2$，正确必为 $\delta/\delta_0 = 1+Ku^2$！`
  },
  {
    chapter: "ch5",
    must: true,
    name: "瞬态固有频率、阻尼比与线性稳定充要条件",
    math: String.raw`$$\omega_0^2 = \frac{C_f C_r L^2}{m I_z u^2}(1 + K u^2), \qquad 2\zeta\omega_0 = \frac{C_f+C_r}{m u} + \frac{a^2 C_f + b^2 C_r}{I_z u}, \qquad \text{渐近稳定} \iff 1 + K u^2 > 0$$`,
    symbols: String.raw`$\omega_0$：无阻尼固有圆频率；$\zeta$：阻尼比（一般 $0.5\sim 0.8$）。`,
    condition: String.raw`线性二自由度小扰动渐近稳定条件。`,
    trap: String.raw`随车速 $u\uparrow$，$\omega_0$ 和 $\zeta$ 均下降（高速操稳变差！）；$u=u_{cr}$ 是临界边界而非渐近稳定！`
  },
  {
    chapter: "ch5",
    must: true,
    name: "悬架侧倾角刚度与稳态圆周三种侧倾力矩（送分题！）",
    math: String.raw`$$K_{\phi r} = \frac{1}{4}K_l B^2 = \frac{1}{2}k_s\left(\frac{\delta s_s}{\delta s_t}\right)^2 B^2, \qquad M_{\phi r} = \underbrace{F_{sy} h}_{M_{\phi r\text{I}}} + \underbrace{G_s h \phi_r}_{M_{\phi r\text{II}}} \underbrace{- F_{uy}(h_0 - r)}_{M_{\phi r\text{III}}}, \qquad \phi_r = \frac{M_{\phi r}}{\sum K_{\phi r}}$$`,
    symbols: String.raw`$B$：轮距；$\delta s_s/\delta s_t$：弹簧位移传动比；$F_{sy}=m_s u^2/R$；$F_{uy}=m_u u^2/R$；$h$：簧上质心到侧倾轴线距离；$h_0$：独立悬架侧倾中心高。`,
    condition: String.raw`稳态圆周行驶，对称独立/非独立悬架，小侧倾角。`,
    trap: String.raw`三项力矩名称、公式、力臂与第三项负号缺一不可！精解 $\phi_r$ 时须将 $G_s h\phi_r$ 移至同侧得 $\phi_r = [F_{sy}h - F_{uy}(h_0-r)]/(\sum K_{\phi r} - G_s h)$！`
  },
  {
    chapter: "ch5",
    must: true,
    name: "刚性汽车与带悬架汽车的准静态侧翻阈值",
    math: String.raw`$$\text{刚体：}\frac{a_y}{g} = \frac{B}{2 h_g} + \beta, \qquad \text{弯道匀载横坡：}\beta = \frac{a_y}{g}, \qquad \text{带悬架平路：}\frac{a_y}{g} = \frac{B}{2 h_g}\cdot\frac{1}{1 + R_\phi\left(1 - \dfrac{h_r}{h_g}\right)}$$`,
    symbols: String.raw`$B$：轮距；$h_g$：质心高；$\beta$：向弯心倾斜的小侧向坡道角（$\mathrm{rad}$）；$R_\phi = \phi/(a_y/g)$：侧倾率；$h_r$：侧倾中心高。`,
    condition: String.raw`内侧车轮法向反力 $F_{zi}=0$ 时的准静态曲线侧翻临界值。`,
    trap: String.raw`此处 $\beta$ 是横坡角而非质心侧偏角；比较侧翻阈值与附着系数 $\varphi$ 判“先滑还是先翻”，但先侧滑撞路缘仍可引发绊倒侧翻！`
  },

  /* ===================== 第六章 NVH 与平顺性 ===================== */
  {
    chapter: "ch6",
    must: true,
    name: "声压级、声功率级、声强级与不相干声源叠加",
    math: String.raw`$$L_P = 20\lg\frac{P}{P_0}, \quad L_{\bar W} = 10\lg\frac{\bar W}{\bar W_0}, \quad L_I = 10\lg\frac{I}{I_0}, \qquad L_{P\text{总}} = 10\lg\!\left(\sum 10^{L_{Pk}/10}\right), \qquad N = 2^{0.1(L_N - 40)}$$`,
    symbols: String.raw`$P_0=2\times 10^{-5}\,\mathrm{Pa}$；$\bar W_0=10^{-12}\,\mathrm{W}$；$I_0=10^{-12}\,\mathrm{W/m^2}$；空气声阻抗 $\rho c\approx 412.3\,\mathrm{kg/(m^2\cdot s)}$。`,
    condition: String.raw`听阈均 0 dB、痛阈均 120 dB；自由平面波 $I = P_e^2/(\rho c)$。`,
    trap: String.raw`声压翻倍 $+6\,\mathrm{dB}$，两同级不相干声源叠加 $+3\,\mathrm{dB}$（绝不可直接相加分贝！）；声功率 $\bar W$ 与距离无关，声压/声强随距离衰减。`
  },
  {
    chapter: "ch6",
    must: true,
    name: "振动加权加速度均方根值 aw、总加权 aw0 与振级 Law",
    math: String.raw`$$a_w = \left[\int_{0.45}^{90} W^2(f)\,G_a(f)\,\mathrm{d}f\right]^{1/2}, \qquad a_{w0} = \left[(1.4\,a_{wx})^2 + (1.4\,a_{wy})^2 + a_{wz}^2\right]^{1/2}, \qquad L_{aw} = 20\lg\frac{a_w}{a_0}$$`,
    symbols: String.raw`$W(f)$：频率加权函数（垂向 $w_k$ 在 $4\sim 12.5\,\mathrm{Hz}$ 为 1，水平 $w_d$ 在 $0.5\sim 2\,\mathrm{Hz}$ 为 1）；$a_0 = 10^{-6}\,\mathrm{m/s^2}$。`,
    condition: String.raw`GB/T 4970-1996 座椅三轴平顺性随机输入评价（$a_{w0} < 0.315\,\mathrm{m/s^2}$ 为舒适）。`,
    trap: String.raw`水平轴 $x, y$ 加权系数 $1.4$ 在平方内，垂向系数为 $1$；不要把振级基准 $10^{-6}$ 和声压基准 $2\times 10^{-5}$ 搞混。`
  },
  {
    chapter: "ch6",
    must: true,
    name: "路面空间功率谱密度与时间功率谱密度（速度白噪声！）",
    math: String.raw`$$G_q(n) = G_q(n_0)\left(\frac{n}{n_0}\right)^{-W}, \quad f = v n, \quad G_q(f) = \frac{1}{v}G_q(n) \;\xrightarrow{W=2}\; \begin{cases} G_q(f) = E f^{-2} \\ G_{\dot q}(f) = 4\pi^2 E\;\text{（白噪声）} \\ G_{\ddot q}(f) = 16\pi^4 E f^2 \end{cases}$$`,
    symbols: String.raw`$n_0=0.1\,\mathrm{m^{-1}}$；$E = G_q(n_0) n_0^2 v$；$v$：车速（$\mathrm{m/s}$）；A 级路 $G_q(n_0)=16\times 10^{-6}\,\mathrm{m^3}$，每升一级乘 4。`,
    condition: String.raw`平稳各态历经随机路面，等速行驶，$W=2$。`,
    trap: String.raw`车速 $v$ 最终在分子上（正比于 $v$，且单位必用 $\mathrm{m/s}$！）；$W=2$ 时速度谱 $G_{\dot q}(f)$ 与频率 $f$ 无关，是水平白噪声！`
  },
  {
    chapter: "ch6",
    must: true,
    name: "悬挂质量分配系数 ε 与单质量系统幅频特性",
    math: String.raw`$$\varepsilon = \frac{\rho_y^2}{a b} \approx 1, \qquad \left|\frac{z}{q}\right| = \sqrt{\frac{1+(2\zeta\lambda)^2}{(1-\lambda^2)^2+(2\zeta\lambda)^2}}, \qquad \left|\frac{f_d}{q}\right| = \frac{\lambda^2}{\sqrt{(1-\lambda^2)^2+(2\zeta\lambda)^2}}, \qquad \zeta = \frac{1}{\sqrt{1 + 4\pi^2/\ln^2 d}}$$`,
    symbols: String.raw`$\rho_y$：车身绕横轴回转半径；$\lambda = \omega/\omega_n$；$\zeta = c/(2\sqrt{m_2 k})$；$d = A_1/A_2$ 为减幅系数。`,
    condition: String.raw`$\varepsilon\approx 1$ 前后解耦，激振频率 $<5\,\mathrm{Hz}$ 时成立。`,
    trap: String.raw`$\lambda=\sqrt{2}$ 时 $|z/q|\equiv 1$ 与 $\zeta$ 无关；高频 $\lambda>\sqrt{2}$ 减小 $\zeta$ 更利隔振；悬架对位移是低通、对动挠度 $f_d$ 是高通！`
  },
  {
    chapter: "ch6",
    must: false,
    name: "随机输入响应谱、方差与二自由度偏频/主频",
    math: String.raw`$$G_x(f) = |H(f)|^2_{x\sim q}\,G_q(f), \quad \sigma_x^2 = \int_0^\infty G_x(f)\,\mathrm{d}f, \qquad \omega_n = \sqrt{\frac{k}{m_2}}, \quad \omega_t = \sqrt{\frac{k+k_t}{m_1}}, \quad \omega_1 < \omega_n < \omega_t < \omega_2$$`,
    symbols: String.raw`$m_2, m_1$：簧上/簧下质量；$k, k_t$：悬架/轮胎刚度；$\omega_1, \omega_2$：一阶（车身型同相）、二阶（车轮型反相）主频。`,
    condition: String.raw`线性 1/4 车二自由度无阻尼自由振动与平稳随机路面激励。`,
    trap: String.raw`车轮偏频分子是 $k + k_t$（两弹簧并联！），不可漏加 $k$；p.55 根号中 $\xi_t$ 实为悬架阻尼比 $\zeta$！`
  }
];
