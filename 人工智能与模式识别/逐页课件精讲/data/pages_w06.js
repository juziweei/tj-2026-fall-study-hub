(function () {
  const R = String.raw;
  window.AI_PAGES = window.AI_PAGES || [];
  window.AI_PAGES.push({
    id: "u-w06",
    chapter: "mod2",
    shortTitle: "第6周 滤波边缘分割与检测（65页）",
    title: "第六周 · 空间滤波、边缘检测、传统分割与目标检测",
    deck: "w06",
    pptLabel: "第六周_滤波边缘分割与检测_原版课件.pdf（65页）",
    replayLabel: "2026-10-23 录播回放（99:52）",
    slides: [
      {
        id: "w06-p001",
        pageLabel: "p.1",
        pdfPage: 1,
        src: "assets/slides_hd/w06_p001.jpg",
        title: "第六周封面：分割与目标检测（传统方法）",
        level: "skip",
        explainHtml: R`<p>课程封面页，可直接略过。这一周在深度学习方法之前，系统建立计算机视觉的传统底层链条：<strong>空间滤波去噪 → 差分/Canny 找边缘 → 阈值/区域/边界/K-means 做图像分割 → Viola-Jones 与 HOG 做目标检测</strong>。</p>`
      },
      {
        id: "w06-p002",
        pageLabel: "p.2",
        pdfPage: 2,
        src: "assets/slides_hd/w06_p002.jpg",
        title: "任务辨析：目标检测、语义分割与实例分割",
        level: "normal",
        explainHtml: R`<p>先立住全章的大坐标：同一张街景或动物照片，视觉任务按精细程度分成三个层级，对照图里的大象与行人一眼就能分清：</p>
        <ul>
          <li><strong>目标检测（Object Detection）</strong>：只画<strong>矩形框（Bounding Box）</strong>并标类别，回答“哪里有什么”，但不关心框里哪些像素属于物体、哪些是背景。</li>
          <li><strong>语义分割（Semantic Segmentation）</strong>：细到<strong>逐像素分类</strong>，每个像素都贴上类别标签；但同类物体挤在一起时（比如并排的两头大象、成群的行人）全部涂成同一种颜色，<strong>不区分彼此个体</strong>。</li>
          <li><strong>实例分割（Instance Segmentation）</strong>：在逐像素轮廓的基础上再把同类个体分开编号（大象 1、大象 2、行人 1、行人 2），相当于“目标检测的个体区分 + 语义分割的像素轮廓”。</li>
        </ul>
        <p>为什么这节课要先从看似基础的“滤波和边缘”讲起？因为真值标注（Ground Truth）没法靠拉一个粗矩形框得到像素级轮廓，传统视觉正是靠先滤波去噪、再提边缘和区域相似性，一步步把物体从背景里抠出来的。</p>`,
        teacher: [
          {
            time: "10/23 00:30–06:56",
            text: R`老师从熟悉的目标检测框切入对比三种输出：语义分割里两头大象同属“大象”类，实例分割则要分别编号；随后追问只拉矩形框能否拿到物体轮廓，由此引出边缘线索与图像滤波。`
          }
        ]
      },
      {
        id: "w06-p003",
        pageLabel: "p.3",
        pdfPage: 3,
        src: "assets/slides_hd/w06_p003.jpg",
        title: "实例分割效果示意：城市场景与道路目标",
        level: "brief",
        explainHtml: R`<p>视觉效果展示页，快速浏览即可。左侧是室内与街景的实例级彩色掩码，右侧是自动驾驶道路场景中 Input、Ground Truth 与 Prediction 的逐像素对比，让你直观感受后续自动驾驶感知希望达到的分割粒度。</p>`
      },
      {
        id: "w06-p004",
        pageLabel: "p.4",
        pdfPage: 4,
        src: "assets/slides_hd/w06_p004.jpg",
        title: "图像滤波的直觉：从空气滤网到边缘滤波器",
        level: "normal",
        explainHtml: R`<p>进入本讲第一大块——<strong>图像滤波（Image Filtering）</strong>。滤波在生活里就像空气净化器的 HEPA 滤网：混着灰尘的受污染空气穿过滤网，杂质被拦下，只留下需要的新鲜空气。</p>
        <p>放到图像里，每个像素的灰度都可能混着传感器噪声或无关细节。滤波就是设计一张“数学滤网”，让图像穿过去之后<strong>保留我们关心的成分、压制不关心的成分</strong>：想要平滑干净的底图，就用<strong>低通/平滑滤波器</strong>滤掉高频噪点；像图下方脑部 MRI 那样只想保留解剖轮廓，就用<strong>边缘滤波器</strong>把平坦区域滤掉、只留下明暗剧烈跳变的边界。</p>`
      },
      {
        id: "w06-p005",
        pageLabel: "p.5",
        pdfPage: 5,
        src: "assets/slides_hd/w06_p005.jpg",
        title: "滤波器实现：掩模处理与局部乘积求和",
        level: "key",
        explainHtml: R`<p>上面说的“图像滤网”在计算机里到底怎么算？答案就是<strong>掩模处理（Mask Processing）</strong>——拿一个小矩阵（掩模/滤波核 $h$）盖在原图 $f$ 的每一个像素位置上，把重合位置的像素值与核权重<strong>逐项相乘再求和</strong>，算出来的单个数字就填进输出图 $g$ 对应的中心位置。</p>
        <p>设窗口尺寸为奇数 $k \times k$（选奇数就是为了有唯一的正中心像素），令半径 $a = (k-1)/2$，二维离散卷积的数学写法为：</p>
        $$g(i,j) = \sum_{m=-a}^{a}\sum_{n=-a}^{a} f(i-m,\, j-n)\times h(m,n)$$
        <p>对照页面右侧的 $3\times 3$ 浮雕（emboss）掩模图手算一遍，立刻彻底明白怎么操作：把核 $\begin{bmatrix}4 &amp; 0 &amp; 0\\ 0 &amp; 0 &amp; 0\\ 0 &amp; 0 &amp; -4\end{bmatrix}$ 的中心对准红框像素，盖住的 $3\times 3$ 邻域左上角是 $0$、右下角是 $2$，对应相乘再相加：</p>
        $$(4\times 0) + 0 + \dots + (-4\times 2) = -8$$
        <p>于是输出图像 $g(i,j)$ 对应红框处就填上 $-8$。然后把掩模向右挪一格，对整幅图的每个像素重复这一套“乘积求和”，就得到了滤波后的新图像。</p>`,
        noteHtml: R`<p><strong>卷积 vs 互相关（易混细节）：</strong>严格数学卷积是 $f(i-m, j-n)h(m,n)$，等价于先把掩模旋转 $180^\circ$ 再对应相乘；如果直接按位置对应相乘 $f(i+m, j+n)h(m,n)$ 不翻转核，严格叫<strong>互相关（Cross-correlation）</strong>。对上下左右都对称的均值核、高斯核，两种算法结果完全相同；但对后面的非对称差分核（如 Sobel），翻转核会让梯度正负号反过来，做题时务必看清约定。</p>`,
        teacher: [
          {
            time: "10/23 14:35–21:35",
            text: R`老师强调课堂上“掩模/掩码/滤波核”的核心本质都是<strong>局部加权乘积求和</strong>，选奇数尺寸 $k$ 就是为了方便对准中心像素。`
          }
        ]
      },
      {
        id: "w06-p006",
        pageLabel: "p.6",
        pdfPage: 6,
        src: "assets/slides_hd/w06_p006.jpg",
        title: "恒等掩模示例：理解“逐像素加权替代”",
        level: "normal",
        explainHtml: R`<p>用最简单的热身核检验一下刚才的公式：当 $3\times 3$ 掩模取成中心为 $1$、周围八个位置全为 $0$ 时：</p>
        $$h = \begin{bmatrix}0 &amp; 0 &amp; 0\\ 0 &amp; 1 &amp; 0\\ 0 &amp; 0 &amp; 0\end{bmatrix}$$
        <p>盖在任意像素 $(i,j)$ 上做乘积求和，周围 8 个邻居全被乘 $0$ 丢弃，只剩中心自己 $1\times f(i,j)$，所以输出图像与原图一模一样——这就是<strong>恒等滤波器（Identity Filter）</strong>。反过来想，只要我们开始把周围的 $0$ 改成非零权重，就是在决定“邻居对中心有多大发言权”：周围给正权重是拉近邻居（平滑），一正一负相减就是放大差异（边缘）。</p>`
      },
      {
        id: "w06-p007",
        pageLabel: "p.7",
        pdfPage: 7,
        src: "assets/slides_hd/w06_p007.jpg",
        title: "掩模实现的三个工程问题：尺寸、边界与复杂度",
        level: "normal",
        explainHtml: R`<p>真正把掩模写进代码跑在图像上，绕不开这三个实际问题：</p>
        <ol>
          <li><strong>掩模尺寸 $k\times k$ 怎么选？</strong>$k$ 越大，参考的邻域越广，去噪越强但细节越模糊、计算越慢；通常取奇数（$3\times 3$、$5\times 5$ 等）以保证核有明确中心。</li>
          <li><strong>图像边界怎么处理？</strong>当掩模中心挪到第一行或第一列时，核会有一半悬空在图像外面。必须显式选一种边界策略：<strong>补零填充（Zero Padding）</strong>、<strong>边界像素复制（Replicate）</strong>、<strong>镜像反射（Reflect）</strong>，或者干脆只算核完全落在图内的<strong>有效区域（Valid，输出变小）</strong>。不同策略会让图像四周边缘出现不同结果（例如补零常在黑框外产生伪边缘）。</li>
          <li><strong>$k$ 较大时计算复杂度如何？</strong>对 $H\times W$ 的图像用 $k\times k$ 掩模直接滑窗，每个像素要做 $k^2$ 次乘加，总复杂度为 $O(HWk^2)$。当 $k$ 变大时开销按平方暴涨（这也是后续二维高斯核可拆成两次一维滤波 $O(HW\cdot 2k)$、以及 Haar 特征需要积分图加速的根本原因）。</li>
        </ol>
        <p>右侧示意图还顺便展示了一个 $3\times 3$ 锐化核（中心 $9$、周围全 $-1$，权重和为 $1$），直观演示了 Mask 与 Image 逐项得 Product 再求和出 Output pixel 的完整流程。</p>`
      },
      {
        id: "w06-p008",
        pageLabel: "p.8",
        pdfPage: 8,
        src: "assets/slides_hd/w06_p008.jpg",
        title: "均值掩模与加权均值掩模：平滑去噪与模糊代价",
        level: "key",
        explainHtml: R`<p>为什么图像经常一上来就要先做<strong>平滑（Smoothing）</strong>？因为相机采集的像素里混着随机高频噪声——孤立的亮噪点或暗噪点与周围邻居差得很远。最直接的压噪办法就是<strong>邻域平均</strong>：把中心像素替换成它与周围邻居的均值，孤立噪点被周围正常像素“拉回均值”，随机波动就被抹平了。</p>
        <p>图中 Figure 6.18 给出了三种经典平滑掩模（未写前端归一化系数前）：</p>
        <ul>
          <li><strong>(i) $3\times 3$ 均值掩模</strong>：9 个位置全为 $1$，所有邻居话语权相同，归一化系数为 $\frac{1}{9}$。</li>
          <li><strong>(ii) $5\times 5$ 均值掩模</strong>：25 个位置全为 $1$，归一化系数为 $\frac{1}{25}$；视野更大，压噪更狠，但模糊也更重。</li>
          <li><strong>(iii) $3\times 3$ 加权均值掩模</strong>：$\begin{bmatrix}1 &amp; 2 &amp; 1\\ 2 &amp; 4 &amp; 2\\ 1 &amp; 2 &amp; 1\end{bmatrix}$，距离中心越近权重越大（中心 $4$、四邻域 $2$、四角 $1$），权重总和为 $16$，因此归一化系数必须是 $\frac{1}{16}$。</li>
        </ul>
        <p><strong>为什么平滑一定会带来模糊？</strong>因为均值滤波分不清“尖锐噪点”和“物体真实边缘”。当窗口跨在黑白边界上时，把亮的像素和暗的像素揉在一起取平均，原本干脆利落的台阶边缘就被抹成了灰蒙蒙的斜坡——<strong>去噪与保边天然存在矛盾</strong>。</p>`
      },
      {
        id: "w06-p009",
        pageLabel: "p.9",
        pdfPage: 9,
        src: "assets/slides_hd/w06_p009.jpg",
        title: "平滑滤波的归一化常数与直方图变化",
        level: "key",
        explainHtml: R`<p>这一页只有两条短句，却是考试最爱挖坑的两个细节：</p>
        <ol>
          <li><strong>为什么必须乘归一化常数？并且到底除以什么？</strong>
            假如原图有一大片灰度全为 $100$ 的均匀天空，直接拿全 $1$ 的 $3\times 3$ 核去乘积求和而不除以 $9$，输出就会变成 $900$（直接溢出截断成纯白 $255$）！为了让<strong>常量区域的平均亮度保持不变</strong>，平滑核所有元素的总和必须归一化为 $1$。对于全 $1$ 的 $k\times k$ 均匀均值核，权重和恰好是 $k^2$，所以归一化常数为 $\dfrac{1}{k^2}$；<strong>但一旦换成加权均值核，归一化常数必须是“所有权重之和的倒数”</strong>，绝对不能死背 $\frac{1}{k^2}$！</li>
          <li><strong>为什么会改变图像的直方图？</strong>
            直方图统计的是每个灰度值出现了多少个像素。平滑把原本极亮、极暗的孤立像素和边缘像素拉向邻域平均灰度，极端灰度像素变少、中间灰度像素变多，整张图的灰度分布（直方图）自然随之改变，对比度通常会略微收窄。</li>
        </ol>`,
        noteHtml: R`<p><strong>【配套演算】均值核 vs 加权均值核手算对比：</strong><br>
        设 $3\times 3$ 邻域为 $\begin{bmatrix}10 &amp; 10 &amp; 10\\ 10 &amp; 100 &amp; 10\\ 10 &amp; 10 &amp; 10\end{bmatrix}$（中心有一个高亮像素 $100$，四周都是 $10$）：</p>
        <ul>
          <li>用 $3\times 3$ 均匀均值核 $\dfrac{1}{9}\begin{bmatrix}1 &amp; 1 &amp; 1\\ 1 &amp; 1 &amp; 1\\ 1 &amp; 1 &amp; 1\end{bmatrix}$：输出 $= \dfrac{8\times 10 + 100}{9} = \dfrac{180}{9} = \mathbf{20}$。</li>
          <li>用 $3\times 3$ 加权均值核 $\dfrac{1}{16}\begin{bmatrix}1 &amp; 2 &amp; 1\\ 2 &amp; 4 &amp; 2\\ 1 &amp; 2 &amp; 1\end{bmatrix}$：注意分母是 $16$ 不是 $9$！输出 $= \dfrac{12\times 10 + 4\times 100}{16} = \dfrac{520}{16} = \mathbf{32.5}$。</li>
        </ul>
        <p>可见加权核因为给中心分配了更大权重，对中心局部特征保留更明显（更不容易把真实细结构糊掉），但对中心单点噪点的压制也比纯均值核略温和，二者是权衡关系。</p>`,
        teacher: [
          {
            time: "10/23 21:55–25:30",
            text: R`老师对照均值核与 $\frac{1}{16}$ 加权均值核强调：权重和为 1 才能保持常量区域亮度不变，归一化因子要按权重总和取倒数，第二个核总和是 16 就绝不能还除以 9。`
          }
        ],
        quizIds: ["q-w06-filter"]
      },
      {
        id: "w06-p010",
        pageLabel: "p.10",
        pdfPage: 10,
        src: "assets/slides_hd/w06_p010.jpg",
        title: "一维高斯掩模：钟形权重分布与课件公式勘误",
        level: "key",
        explainHtml: R`<p>上一页看到“离中心越近权重越大”能缓解均值滤波生硬的模糊感。那权重按什么数学规律向外衰减最自然、最平滑？标准答案就是<strong>高斯函数（正态分布钟形曲线）</strong>——中心最高，向两侧对称、平滑地单调衰减到趋近于 $0$。</p>
        <p>以零均值（中心在 $0$ 处）为例，正确的<strong>一维标准高斯函数</strong>应当写为：</p>
        $$h(x) = \frac{1}{\sqrt{2\pi}\,\sigma}\exp\!\left(-\frac{x^2}{2\sigma^2}\right)$$
        <p>如果中心在位置 $\mu$、记像素到中心的距离为 $d = |x - \mu|$，那么指数分子就是 $-d^2$（正好和本页右侧小图里印着的 $y = A\exp[(-1/2)(d/\sigma)^2]$ 完全吻合）：</p>
        <ul>
          <li><strong>$d$（或 $x$）</strong>：像素到掩模中心的距离，因为带了平方 $d^2$，所以无论偏左还是偏右权重完全对称，且距离越远衰减越快；</li>
          <li><strong>$\sigma$（标准差）</strong>：控制钟形曲线的“胖瘦”。右侧图中 $\pm 1\sigma$ 区间覆盖约 $68\%$ 面积，$\pm 2\sigma$ 覆盖约 $95\%$ 面积（$\pm 3\sigma$ 约 $99.7\%$）。$\sigma$ 越大，钟形越扁宽，周围邻居分到的权重越高，平滑越强也越模糊；$\sigma$ 越小，权重越集中在中心，越接近恒等滤波。</li>
        </ul>`,
        noteHtml: R`<p><strong>【重要勘误｜务必避坑】本页 PPT 存在两处排印错误，千万别照抄去算题：</strong></p>
        <ol>
          <li><strong>指数项漏了平方且多了 $x+$</strong>：PPT 蓝字误印成了 $\exp\left[\dfrac{-(x+d)}{2\sigma^2}\right]$。如果真的不带平方，当 $x+d &lt; 0$ 时指数会变成正数导致发散，完全不是对称钟形曲线！正确分子应为 $-x^2$ 或 $-d^2$（同页右侧插图与下一页二维公式都是带平方的）。</li>
          <li><strong>术语混淆</strong>：PPT 底部文字把 $\sigma$ 写成了“方差”。准确定义是：<strong>$\sigma$ 表示标准差（Standard Deviation），$\sigma^2$ 才表示方差（Variance）</strong>。</li>
        </ol>`,
        teacher: [
          {
            time: "10/23 23:45–30:35",
            text: R`结合核对记录复核：本页一维公式排印有误，复习计算一律按标准式 $h(x)=\frac{1}{\sqrt{2\pi}\sigma}\exp\!\left(-\frac{x^2}{2\sigma^2}\right)$ 并牢记 $\sigma$ 是标准差、$\sigma^2$ 是方差。`
          }
        ]
      },
      {
        id: "w06-p011",
        pageLabel: "p.11",
        pdfPage: 11,
        src: "assets/slides_hd/w06_p011.jpg",
        title: "二维高斯掩模：参数 σ 的影响与 5×5 离散核",
        level: "key",
        explainHtml: R`<p>图像是二维的，把一维高斯函数推广到水平 $x$、竖直 $y$ 两个方向（各向同性、零均值），就得到本页核心的<strong>二维高斯函数</strong>（这页公式印得完全正确）：</p>
        $$h(x,y) = \frac{1}{2\pi\sigma^2}\exp\!\left[\frac{-(x^2 + y^2)}{2\sigma^2}\right] = \left[\frac{1}{\sqrt{2\pi}\sigma}\exp\!\left(-\frac{x^2}{2\sigma^2}\right)\right]\cdot\left[\frac{1}{\sqrt{2\pi}\sigma}\exp\!\left(-\frac{y^2}{2\sigma^2}\right)\right]$$
        <p>它在空间里是一座<strong>圆对称的山峰</strong>（见上方两张 3D 曲面图）：只要到中心的欧氏距离 $r=\sqrt{x^2+y^2}$ 相等，权重就完全相等，因此高斯平滑具有<strong>各向同性（旋转不变）</strong>，不会像方形均值核那样容易在横竖方向产生“方块伪影”。</p>
        <p><strong>怎么把连续公式变成离散掩模？</strong>以图中右下角 $\sigma = 1$ 的 $5\times 5$ 离散高斯核为例：把中心定为 $(0,0)$，对 $x,y\in\{-2,-1,0,1,2\}$ 逐格代入公式采样并近似成整数，再<strong>重新除以所有元素总和</strong>保证归一化：</p>
        $$h_{5\times 5} = \frac{1}{273}\begin{bmatrix}1 &amp; 4 &amp; 7 &amp; 4 &amp; 1\\ 4 &amp; 16 &amp; 26 &amp; 16 &amp; 4\\ 7 &amp; 26 &amp; 41 &amp; 26 &amp; 7\\ 4 &amp; 16 &amp; 26 &amp; 16 &amp; 4\\ 1 &amp; 4 &amp; 7 &amp; 4 &amp; 1\end{bmatrix}$$
        <p>验算一下权重和：$4\times 1 + 8\times 4 + 4\times 7 + 4\times 16 + 4\times 26 + 41 = 4+32+28+64+104+41 = 273$，正好严丝合缝！</p>`,
        noteHtml: R`<p><strong>两个高频考点提醒：</strong><br>
        1. <strong>有限离散核必须重新归一化</strong>：连续高斯函数是在 $(-\infty,+\infty)$ 上积分才等于 $1$；截断成 $3\times 3$ 或 $5\times 5$ 有限窗口后，丢掉了尾巴部分，直接用公式算出的权重和小于 $1$，必须再除以离散元素总和，否则滤波后图像会整体变暗。<br>
        2. <strong>二维高斯的可分离性（工程加速）</strong>：因为 $h(x,y)=h(x)h(y)$，一次 $k\times k$ 二维高斯滤波等价于先做一次 $1\times k$ 水平一维高斯滤波、再做一次 $k\times 1$ 竖直一维高斯滤波，每个像素的乘加次数从 $k^2$ 直接降到 $2k$！</p>`
      },
      {
        id: "w06-p012",
        pageLabel: "p.12",
        pdfPage: 12,
        src: "assets/slides_hd/w06_p012.jpg",
        title: "一维信号平滑前后对比示意",
        level: "brief",
        explainHtml: R`<p>直观效果对比页，快速看懂结论即可。左图输入信号里有一个突兀的尖峰（噪声）和一处台阶跳变（边缘）；经过平滑滤波后，右图里的尖峰虽然被压低了一半，但右边那段陡峭的阶跃边缘也被磨成了平缓的斜坡——再次印证“线性平滑能压噪，但代价是拉宽并模糊边缘”。</p>`
      },
      {
        id: "w06-p013",
        pageLabel: "p.13",
        pdfPage: 13,
        src: "assets/slides_hd/w06_p013.jpg",
        title: "边缘检测与平滑的互逆关系：一阶极值与二阶过零",
        level: "normal",
        explainHtml: R`<p>做完平滑去噪后，现在正式切入第二大块——<strong>边缘检测（Edge Detection）</strong>。这一页把“平滑”和“边缘”的数学本质点破成一句话：<strong>两者正好是互逆运算</strong>。</p>
        <ul>
          <li><strong>平滑处理 = 局部平均（离散积分）</strong>：把邻居加起来，消除突变、保留平坦背景；</li>
          <li><strong>边缘检测 = 局部差分（离散微分）</strong>：把邻居相减，平坦区域像素相近所以相减变 $0$（全黑），只有亮度剧烈跳变的边缘相减才会留下高响应（见左下图实心白字 “DI” 反复做减法后只剩空心白色轮廓）。</li>
        </ul>
        <p>再看右图 Figure 6.31 的一维阶跃边缘剖面，记住微分找边缘的两大判据：</p>
        <ul>
          <li><strong>一阶导数 $f'(x)$</strong>：在边缘中心 $x_0$（斜率最陡处）出现<strong>局部极大值（峰）</strong>——后面的 Roberts、Prewitt、Sobel、Canny 全都是找一阶导数（梯度）的峰值；</li>
          <li><strong>二阶导数 $f''(x)$</strong>：在边缘中心 $x_0$ 处由正变负<strong>穿过零点（过零点 Zero-crossing）</strong>——这是拉普拉斯等二阶边缘算子的依据。</li>
        </ul>`,
        noteHtml: R`<p><strong>为什么实际做边缘检测前必须先平滑？</strong>微分不仅放大真实边缘，更会疯狂放大高频随机噪声（噪点的跳变斜率比真边缘还陡！）。直接把“导数非零”都当成目标边缘会满屏雪花，所以后面 Canny 的第一步就是高斯平滑。</p>`,
        teacher: [
          {
            time: "10/23 31:45–37:30",
            text: R`老师用一维亮度曲线说明边缘处一阶导数取极值、二阶导数过零，同时提醒真实噪声也会产生高频大导数，不能把所有导数非零处都直接当成物体边缘。`
          }
        ]
      },
      {
        id: "w06-p014",
        pageLabel: "p.14",
        pdfPage: 14,
        src: "assets/slides_hd/w06_p014.jpg",
        title: "离散一阶差分与最基础的 x、y 方向边缘掩模",
        level: "normal",
        explainHtml: R`<p>图像像素坐标是离散整数，没法取 $\Delta x \to 0$ 的极限，因此把偏导数直接近似为相邻像素的<strong>前向一阶差分</strong>：</p>
        $$\frac{\partial f}{\partial x} \approx f(x+1,\,y) - f(x,\,y),\qquad \frac{\partial f}{\partial y} \approx f(x,\,y+1) - f(x,\,y)$$
        <p>用掩模逐项乘积求和来写（以左上角对应 $(x,y)$ 位置为例），就得到最原始的两个 $2\times 2$ 差分掩模：</p>
        $$h_x = \begin{bmatrix}-1 &amp; 1\\ 0 &amp; 0\end{bmatrix},\qquad h_y = \begin{bmatrix}-1 &amp; 0\\ 1 &amp; 0\end{bmatrix}$$
        <p>注意它们有一个共同特征：<strong>所有权重之和等于 $0$</strong>！这正好保证了在灰度恒定的平坦区域，输出响应一定为 $0$（全黑），只有灰度有变化的地方才非零。</p>`
      },
      {
        id: "w06-p015",
        pageLabel: "p.15",
        pdfPage: 15,
        src: "assets/slides_hd/w06_p015.jpg",
        title: "Roberts 交叉梯度算子：旋转 45° 的对角差分",
        level: "normal",
        explainHtml: R`<p>把上一页的两个 $2\times 2$ 掩模各旋转 $45^\circ$，变成沿两条主副对角线相减，就得到了经典的 <strong>Roberts 交叉梯度算子（Roberts Cross Operator）</strong>：</p>
        $$G_1 = \begin{bmatrix}-1 &amp; 0\\ 0 &amp; 1\end{bmatrix},\qquad G_2 = \begin{bmatrix}0 &amp; -1\\ 1 &amp; 0\end{bmatrix}$$
        <p>它只需两次像素相减，计算极快且对 $45^\circ$ 斜向边缘响应灵敏；但硬伤和上一页一样明显：第一，<strong>$2\times 2$ 偶数窗口没有正中心像素</strong>，定位会偏移半个像素；第二，只用到两个像素做减法，<strong>没有任何平滑缓冲，抗噪能力极差</strong>。</p>`
      },
      {
        id: "w06-p016",
        pageLabel: "p.16",
        pdfPage: 16,
        src: "assets/slides_hd/w06_p016.jpg",
        title: "从 2×2 组合核到 Prewitt 3×3 算子",
        level: "normal",
        explainHtml: R`<p>为了改善 $2\times 2$ 单行相减对噪声太敏感的问题，可以先在同一侧把相邻两个像素并起来相减（图上方 $\begin{bmatrix}-1 &amp; -1\\ 1 &amp; 1\end{bmatrix}$），但仍然存在偶数核没中心的毛病。于是 <strong>Prewitt 算子</strong>顺理成章地把窗口扩大到了奇数尺寸 $3\times 3$：</p>
        $$G_x = \begin{bmatrix}-1 &amp; 0 &amp; 1\\ -1 &amp; 0 &amp; 1\\ -1 &amp; 0 &amp; 1\end{bmatrix},\qquad G_y = \begin{bmatrix}-1 &amp; -1 &amp; -1\\ 0 &amp; 0 &amp; 0\\ 1 &amp; 1 &amp; 1\end{bmatrix}$$
        <p>拆开看它的数学结构就一下子懂了：$G_x = \begin{bmatrix}1\\ 1\\ 1\end{bmatrix}\begin{bmatrix}-1 &amp; 0 &amp; 1\end{bmatrix}$！也就是说，Prewitt 的 $G_x$ 本质上是<strong>先在竖直方向做 3 像素均匀平滑，再在水平方向做中心差分</strong>（右列减去左列）；$G_y$ 则反过来，先水平平滑再竖直差分。因为自带了一点局部平均，抗噪比 Roberts 明显强，而且 $3\times 3$ 有了明确的中心像素。</p>`
      },
      {
        id: "w06-p017",
        pageLabel: "p.17",
        pdfPage: 17,
        src: "assets/slides_hd/w06_p017.jpg",
        title: "Sobel 算子：中心加权抗噪与梯度—边界垂直关系",
        level: "key",
        explainHtml: R`<p>Prewitt 在平滑方向上给上、中、下三行的权重一样都是 $[1,1,1]$，既然前面学高斯滤波时已经知道“离中心越近应该权重越大”，把平滑向量从 $[1,1,1]$ 升级成类似高斯的中心加权 $[1,2,1]$，就得到了全章最必考的 <strong>Sobel 算子</strong>：</p>
        $$K_x = \begin{bmatrix}-1 &amp; 0 &amp; 1\\ -2 &amp; 0 &amp; 2\\ -1 &amp; 0 &amp; 1\end{bmatrix} = \begin{bmatrix}1\\ 2\\ 1\end{bmatrix}\begin{bmatrix}-1 &amp; 0 &amp; 1\end{bmatrix},\qquad K_y = \begin{bmatrix}-1 &amp; -2 &amp; -1\\ 0 &amp; 0 &amp; 0\\ 1 &amp; 2 &amp; 1\end{bmatrix} = \begin{bmatrix}-1\\ 0\\ 1\end{bmatrix}\begin{bmatrix}1 &amp; 2 &amp; 1\end{bmatrix}$$
        <p>用 $K_x, K_y$ 分别对邻域做乘积求和得到两个方向梯度响应 $G_x, G_y$ 后，立刻算出该像素处的<strong>梯度幅值</strong>（边缘有多强）和<strong>梯度方向</strong>（亮度增长最快的方向）：</p>
        $$G = \sqrt{G_x^2 + G_y^2} \quad(\text{工程近似常用 } |G_x|+|G_y|),\qquad \theta = \operatorname{atan2}(G_y,\, G_x)$$
        <p><strong>核心高频考点：梯度方向永远垂直于边缘（边界）方向！</strong><br>
        千万不要望文生义把“$x$ 方向梯度 $G_x$”当成“检测水平边缘”！想清楚物理含义：</p>
        <ul>
          <li><strong>$K_x$（右列减左列）</strong>：检测的是灰度沿<strong>水平 $x$ 方向</strong>的跳变（左暗右亮或左亮右暗），而左右分界的那条线是<strong>竖直边缘</strong>！</li>
          <li><strong>$K_y$（下行减上行）</strong>：检测的是灰度沿<strong>竖直 $y$ 方向</strong>的跳变（上暗下亮或上亮下暗），而上下分界的那条线是<strong>水平边缘</strong>！</li>
        </ul>`,
        noteHtml: R`<p><strong>【配套演算】亲手算一次 Sobel 响应：</strong><br>
        设 $3\times 3$ 图像块为 $\begin{bmatrix}0 &amp; 0 &amp; 1\\ 0 &amp; 0 &amp; 1\\ 0 &amp; 0 &amp; 1\end{bmatrix}$（左侧两列全黑 $0$，最右列全白 $1$，显然是一条<strong>竖直边界</strong>）。直接按掩模对应相乘求和：</p>
        <ul>
          <li>$G_x = (-1\cdot 0 + 0\cdot 0 + 1\cdot 1) + (-2\cdot 0 + 0\cdot 0 + 2\cdot 1) + (-1\cdot 0 + 0\cdot 0 + 1\cdot 1) = 1 + 2 + 1 = \mathbf{4}$</li>
          <li>$G_y = (-1\cdot 0 - 2\cdot 0 - 1\cdot 1) + 0 + (1\cdot 0 + 2\cdot 0 + 1\cdot 1) = -1 + 1 = \mathbf{0}$</li>
          <li>梯度幅值 $G = \sqrt{4^2+0^2} = 4$，梯度方向 $\theta = \operatorname{atan2}(0, 4) = 0^\circ$（水平向右，因为亮度沿右方骤增），而对应的边界走向正是垂直于它的<strong>竖直方向（$90^\circ$）</strong>。</li>
        </ul>
        <p>顺带记一句实现细节：课堂上常简写为 $\arctan(G_y/G_x)$，编程时统一用 $\operatorname{atan2}(G_y, G_x)$，既不会在 $G_x=0$ 时除零报错，又能区分四个象限。如果把两个核同时取反号，幅值 $G$ 不变，梯度方向翻转 $180^\circ$。</p>`,
        teacher: [
          {
            time: "10/23 40:40–44:45",
            text: R`老师重点对比了 Prewitt 与 Sobel 的中心加权抗噪优势，并提醒梯度方向垂直于局部等灰度线（边界切线），绝对不要把 $x$ 方向梯度误当成水平边缘。`
          }
        ],
        quizIds: ["q-w06-sobel"]
      },
      {
        id: "w06-p018",
        pageLabel: "p.18",
        pdfPage: 18,
        src: "assets/slides_hd/w06_p018.jpg",
        title: "Kirsch 8 方向边缘检测算子（拓展了解）",
        level: "brief",
        explainHtml: R`<p>拓展了解页，<strong>不需要背这 8 个矩阵</strong>，只需记住它的思路：把同一个 $3\times 3$ 模板（一侧三个正权 $1$、另一侧三个负权 $-1$，或者标准版 $+5$ 与 $-3$）按北 N、西北 NW、西 W、西南 SW、南 S、东南 SE、东 E、东北 NE 顺时针转 8 个方向去卷积，每个像素取 8 个响应里的<strong>最大值</strong>作为边缘强度，并把取到最大值的模板编号记为边缘方向。</p>`
      },
      {
        id: "w06-p019",
        pageLabel: "p.19",
        pdfPage: 19,
        src: "assets/slides_hd/w06_p019.jpg",
        title: "Canny 边缘检测器：三大最优准则与四步完整流程",
        level: "key",
        explainHtml: R`<p>单纯用 Sobel 算完梯度再设一个死阈值，往往会遇到三大毛病：噪点混成假边缘、一条边粗得像宽带（多个像素宽）、阈值定高了边缘断裂而定低了满屏杂讯。John Canny 在 1986 年把“好边缘检测器”形式化为<strong>三大最优准则</strong>（页内重点）：</p>
        <ol>
          <li><strong>良好的检测能力（低错误率）</strong>：真边缘尽量别漏，假边缘（噪声）尽量别报；</li>
          <li><strong>良好的定位能力</strong>：算出来的边缘像素位置要尽量紧贴真实边缘中心；</li>
          <li><strong>最小响应（单边缘单响应）</strong>：同一条真实边缘只输出<strong>单像素宽</strong>的一条细线，不能重复响应成一条粗带。</li>
        </ol>
        <p>为了同时满足这三条标准，Canny 把前面学过的工具串成了一套经典的<strong>四步工程流水线（必考流程，一步都不能漏）</strong>：</p>
        <ol>
          <li><strong>第一步：高斯平滑滤波</strong>——先滤掉高频随机噪声，防止后面求导产生满屏伪梯度（尺度 $\sigma$ 不能太大，否则细边缘会被抹平）。</li>
          <li><strong>第二步：计算梯度幅值与方向</strong>——通常用 Sobel 算子算出每个像素的 $G$ 和 $\theta$，得到候选边缘强度与法向。</li>
          <li><strong>第三步：非极大值抑制（NMS, Non-Maximum Suppression）</strong>——这是把“粗边缘变细线”的关键！沿着每个像素的<strong>梯度方向</strong>（垂直于边缘走向），比较当前像素与前后两个邻居的梯度幅值：只有自己是局部最大值才保留，否则直接置 $0$。这样就把宽带边缘精准削成单像素脊线，直接对应“最小响应 + 精准定位”。</li>
          <li><strong>第四步：双阈值检测与滞后边缘连接（Hysteresis Thresholding）</strong>——设一个高阈值 $T_{\text{high}}$ 和一个低阈值 $T_{\text{low}}$：
            <ul>
              <li>$G &gt; T_{\text{high}}$：确认为<strong>强边缘</strong>，直接保留；</li>
              <li>$G &lt; T_{\text{low}}$：直接判为噪声丢弃；</li>
              <li>$T_{\text{low}} \le G \le T_{\text{high}}$：判为<strong>弱边缘</strong>——<strong>只有当它与强边缘相连通时才保留，孤立的弱边缘全部剔除</strong>。这一步同时解决了“高阈值断边”和“低阈值进噪”的两难！</li>
            </ul>
          </li>
        </ol>`,
        noteHtml: R`<p><strong>常见误区：</strong>千万别把“双阈值”理解成“只要大于低阈值就全留下来”！中间档的弱边缘是靠“能不能顺着连到强边缘上”决定去留的。另外，工程中常把高低阈值比例设在约 $2:1$ 到 $3:1$ 作为起步经验，但没有放之四海皆准的唯一固定阈值，必须随图像对比度调整。</p>`,
        teacher: [
          {
            time: "10/23 44:45、49:00–50:30",
            text: R`老师在课间后系统梳理了 Canny 的四步处理链，特别指出高低阈值常按一定比例设置（只是经验示例，不存在适用所有图像的唯一固定值）。`
          }
        ]
      },
      {
        id: "w06-p020",
        pageLabel: "p.20",
        pdfPage: 20,
        src: "assets/slides_hd/w06_p020.jpg",
        title: "阶段停顿与课堂提问（Question）",
        level: "skip",
        explainHtml: R`<p>课堂问答与中场切换停顿页，可直接跳过。前面 19 页完成了底层特征准备（滤波与边缘），下面 p.21–36 正式进入第二大模块：<strong>传统图像分割</strong>。</p>`
      },
      {
        id: "w06-p021",
        pageLabel: "p.21",
        pdfPage: 21,
        src: "assets/slides_hd/w06_p021.jpg",
        title: "图像分割方法总览：四大传统路线",
        level: "brief",
        explainHtml: R`<p>小节目录页，建立传统分割的知识地图：接下来依次展开<strong>阈值分割（按亮度切）</strong>、<strong>基于区域的方法（按内部相似性长出来）</strong>、<strong>基于边界的方法（按像素差异围起来）</strong>、<strong>K-means 聚类（在特征空间按距离分堆）</strong>，以及简要了解主动轮廓等其他方法。</p>`
      },
      {
        id: "w06-p022",
        pageLabel: "p.22",
        pdfPage: 22,
        src: "assets/slides_hd/w06_p022.jpg",
        title: "全局阈值分割：二值化公式与直方图谷底选阈值",
        level: "key",
        explainHtml: R`<p>如果目标物体和背景的明暗反差非常清晰（比如白纸黑字、黑底白米粒），最省事的分割就是<strong>全局阈值分割（Global Thresholding）</strong>——给整张图定一个统一门槛 $T$，逐像素切分成前景 $1$ 和背景 $0$：</p>
        $$g(x,y) = \begin{cases} 1, &amp; f(x,y) &gt; T \\ 0, &amp; f(x,y) \le T \end{cases}$$
        <p><strong>怎么选最优阈值 $T$？</strong>看页右侧的灰度直方图：当背景暗、目标亮且光照均匀时，直方图会清晰呈现<strong>双峰（Bimodal）</strong>形态——左边高耸的峰是背景像素，右边标注 $A$ 的峰是目标像素。把阈值选在两座峰之间的<strong>谷底区间（$T_1$ 到 $T_2$ 之间）</strong>，就能以最少误分把前景和背景一刀切开（经典自动求谷底的算法如 Otsu 大津法，就是找让类间方差最大的那个 $T$）。</p>`,
        noteHtml: R`<p><strong>两个细节注意：</strong><br>
        1. PPT 左侧公式条件处简写成了 <code>if (x,y) &gt; Threshold</code>，实际比较的是该坐标处的像素灰度值 $f(x,y)$，而不是坐标本身。<br>
        2. <strong>直方图不保留空间位置信息！</strong>两张空间结构完全不同的图（比如左黑右白 vs 黑白棋盘格），直方图可以一模一样。因此全局阈值只看单个像素的“亮度”，完全不看它周围的邻居。</p>`
      },
      {
        id: "w06-p023",
        pageLabel: "p.23",
        pdfPage: 23,
        src: "assets/slides_hd/w06_p023.jpg",
        title: "全局阈值的失效场景与多阈值分割思路",
        level: "normal",
        explainHtml: R`<p>上一页看起来那么简单，为什么现实中经常失效？看本页左下角这张经典米粒图就明白了：灯光从画面上方照下来，导致<strong>背景亮度上面亮、下面暗（光照不均）</strong>。</p>
        <p>右边那条沿图像某一行切出来的灰度剖面曲线戳破了痛点：底部背景灰度低，底部米粒的峰值可能还没顶部纯背景亮！这时无论你怎么调单个全局阈值 $T$，都会陷入两头顾不上的窘境——调低了，上方亮背景被误判成米粒；调高了，下方暗处的米粒被当背景吞掉。既然不同区域的背景基准线不一样，自然就要引出<strong>多阈值 / 分区域定阈值</strong>的思路（对应图中对不同区间设 $T_1, T_2$）。</p>`
      },
      {
        id: "w06-p024",
        pageLabel: "p.24",
        pdfPage: 24,
        src: "assets/slides_hd/w06_p024.jpg",
        title: "局部自适应阈值分割：基于邻域均值/中值动态定阈",
        level: "key",
        explainHtml: R`<p>把“不同区域用不同阈值”推到极致，就是每个像素自己算自己的专属阈值——<strong>局部自适应阈值分割（Local Adaptive Thresholding）</strong>。</p>
        <p>做法非常干净：对于图像里的每一个像素 $(x,y)$，以它为中心框出一个 $n\times n$ 的局部邻域，计算这个小窗口内的亮度基准（<strong>均值</strong>或抗噪更好的<strong>中值</strong>），再减去一个微调常数 $C$，作为该像素的专属局部阈值 $T_L(x,y)$：</p>
        $$T_L(x,y) = \{\text{局部 } n\times n \text{ 邻域的均值或中值}\} - C$$
        <p><strong>为什么这一招专治光照不均？</strong>只要邻域尺寸 $n$ 选得合适（比目标米粒略大、同时又比光照缓慢变化的尺度小），在同一个 $n\times n$ 小窗口内光照几乎是均匀的，局部均值/中值会自动跟踪当前位置的背景亮度！亮处背景高，$T_L$ 自动跟着升高；暗处背景低，$T_L$ 自动跟着降低。而减去常数 $C$ 则是留出一道安全缓冲带，防止纯背景区域里微小噪点略高于局部均值就被误判成前景（若目标是暗前景亮背景，则公式对应调整符号或判定方向）。</p>`
      },
      {
        id: "w06-p025",
        pageLabel: "p.25",
        pdfPage: 25,
        src: "assets/slides_hd/w06_p025.jpg",
        title: "自适应阈值实例：光照不均下的米粒分割对比",
        level: "normal",
        explainHtml: R`<p>把上一页的公式直接跑在 $256\times 256$ 米粒图上看真实效果：</p>
        <ul>
          <li><strong>图 (i) 与图 (ii)</strong>：原图顶部亮、底部暗，反映在中间的全局直方图上，前景和背景灰度严重混叠，根本找不到清晰的双峰谷底，全局阈值彻底失效。</li>
          <li><strong>图 (iii)</strong>：改用局部自适应阈值（取窗口 $n = 45$、偏置常数 $C = 3$），无论是在顶部的亮区还是底部的阴影区，每一颗米粒都被干脆利落地分割成独立白块，背景几乎一尘不染。</li>
        </ul>
        <p>选参直觉也要顺带记住：窗口 $n$ 如果太小（比米粒本身还窄），米粒内部中心的邻域全是亮米粒，会把米粒掏成空心；$n$ 如果太大接近整图尺寸，就又退化成全局阈值了。</p>`,
        teacher: [
          {
            time: "10/23 50:55–55:25",
            text: R`老师结合米粒图强调，光照不均时单个全局阈值会同时漏掉暗处目标和误收亮背景；$n=45, C=3$ 是针对这张 $256\times 256$ 图像的参数示例，换图需按目标尺度调整。`
          }
        ]
      },
      {
        id: "w06-p026",
        pageLabel: "p.26",
        pdfPage: 26,
        src: "assets/slides_hd/w06_p026.jpg",
        title: "基于区域的分割思路：区域内相似性与连通性",
        level: "normal",
        explainHtml: R`<p>阈值分割不管像素在哪儿、只看亮度高低，容易把四散的噪点也拼进前景。如果反过来，把<strong>“空间连通”</strong>和<strong>“区域内部像素彼此相似”</strong>当成硬条件，就进入了第二大类——<strong>基于区域的方法（Region-based Segmentation）</strong>。</p>
        <p>它的核心目标很朴素：在保证同一个区域内部像素满足相似性准则的前提下，把相邻的同类像素合并起来，尽可能形成完整、连贯的大区域（不会像单像素阈值那样碎片化）。</p>`
      },
      {
        id: "w06-p027",
        pageLabel: "p.27",
        pdfPage: 27,
        src: "assets/slides_hd/w06_p027.jpg",
        title: "区域生长（Region Growing）：种子、相似准则与 4/8 邻域",
        level: "key",
        explainHtml: R`<p>基于区域的最经典算法叫<strong>区域生长（Region Growing）</strong>，过程就像滴在宣纸上的一滴墨水顺着纤维向外晕开，拆成三个核心要素：</p>
        <ol>
          <li><strong>选定种子（Seed）像素</strong>：在目标区域内部人工点选或自动定位一个（或多个）起始像素作为“火种”。</li>
          <li><strong>制定相似性准则与停止规则</strong>：检查当前区域边缘外侧的相邻像素，只要它在<strong>亮度（灰度差 $|I(p)-I_{\text{seed}}| \le T$ 或与当前区域均值之差 $\le T$）、颜色、纹理或梯度</strong>上满足相似条件，就把它吸纳进区域；直到边界外再也没有满足条件的邻居为止。</li>
          <li><strong>确定空间连通方式（4 邻域 vs 8 邻域）</strong>：
            <ul>
              <li><strong>4 邻域（4-connectivity）</strong>：只看上、下、左、右 4 个正相邻像素；</li>
              <li><strong>8 邻域（8-connectivity）</strong>：除了上下左右，还把 4 个斜对角像素算作相邻。</li>
            </ul>
            8 邻域能穿过细长的斜线结构，但也更容易通过单个对角像素“漏”到外部区域，因此两种连通方式在同一张图上可能长出不同形状的区域。</li>
        </ol>`,
        noteHtml: R`<p><strong>算法优缺点一句话总结：</strong>区域生长天然保证输出是<strong>空间连通的完整区域</strong>，非常适合医学影像（血管、肿瘤、器官）这类连续解剖结构；但它高度依赖<strong>初始种子选得准不准</strong>以及<strong>相似性阈值设得紧不紧</strong>（见下一页血管实例）。</p>`
      },
      {
        id: "w06-p028",
        pageLabel: "p.28",
        pdfPage: 28,
        src: "assets/slides_hd/w06_p028.jpg",
        title: "区域生长血管实例：阈值过窄断裂与过宽泄漏",
        level: "normal",
        explainHtml: R`<p>这组 Figure 10.11 主动脉造影图把区域生长对阈值的敏感度展示得淋漓尽致：种子点放在画面中上方的主动脉弓内，从左到右把允许的灰度差阈值依次放宽为 $50、100、150、200$：</p>
        <ul>
          <li><strong>(ii) 阈值 50 / (iii) 阈值 100（过窄 → 欠分割/断裂）</strong>：只长出了主动脉弓上方一小段，下方变细变暗的腹主动脉与肾动脉全部漏掉；</li>
          <li><strong>(iv) 阈值 150（适中）</strong>：整条主干和主要分支完整长出，轮廓清晰；</li>
          <li><strong>(v) 阈值 200（过宽 → 过分割/泄漏 Leakage）</strong>：生长越过血管壁边界，瞬间涌入周围灰度接近的肾脏和软组织，整个前景糊成一大坨。</li>
        </ul>`,
        teacher: [
          {
            time: "10/23 56:00–60:15",
            text: R`老师指着血管示例总结：区域生长里阈值放宽会让区域扩得更远，但过宽会泄漏到周围组织、过窄则会漏掉细血管，种子位置、相似性准则和停止条件共同决定成败。`
          }
        ]
      },
      {
        id: "w06-p029",
        pageLabel: "p.29",
        pdfPage: 29,
        src: "assets/slides_hd/w06_p029.jpg",
        title: "基于边界的分割思路：从像素差异到闭合轮廓",
        level: "normal",
        explainHtml: R`<p>和“找区域内部相似性”恰好站在硬币的另一面，<strong>基于边界的方法（Boundary-based Segmentation）</strong>盯住的是<strong>像素之间的差异（不连续性）</strong>：只要把目标外圈那条<strong>闭合边界</strong>准确勾勒出来，线里面自动就是前景目标，线外面自动就是背景。</p>
        <p>这里要顺手打破一个极常见的概念混淆：<strong>边缘图 $\neq$ 图像分割结果！</strong>前面用 Sobel 或 Canny 算出来的边缘往往是一堆零散、断开的线段；只有把边缘连成<strong>封闭轮廓</strong>并区分内外，才算真正完成了分割。</p>`
      },
      {
        id: "w06-p030",
        pageLabel: "p.30",
        pdfPage: 30,
        src: "assets/slides_hd/w06_p030.jpg",
        title: "边缘检测与边缘连接：强弱边缘与相似特征拼接",
        level: "normal",
        explainHtml: R`<p>既然原始边缘图经常断断续续，怎么把它补成闭合边界？分两步走：</p>
        <ol>
          <li><strong>提取候选边缘</strong>：先用 Sobel、梯度法或 Canny 提取边缘，必要时配合阈值筛选。其中<strong>强边缘</strong>对比鲜明，容易连贯；<strong>弱边缘</strong>受阴影或低对比度影响，最容易出现缺口和断裂。</li>
          <li><strong>局部边缘连接（Edge Linking）</strong>：检查相邻的边缘像素，如果它们同时满足两个相似条件，就把它们焊成同一条边界：
            <ul>
              <li><strong>梯度幅值相近</strong>：$|G(x,y) - G(x',y')| \le E$；</li>
              <li><strong>梯度/边缘方向相近</strong>：$|\theta(x,y) - \theta(x',y')| \le A$（保证轮廓平滑延续，不乱拐弯去连旁边的杂线）。</li>
            </ul>
          </li>
        </ol>`
      },
      {
        id: "w06-p031",
        pageLabel: "p.31",
        pdfPage: 31,
        src: "assets/slides_hd/w06_p031.jpg",
        title: "视网膜血管案例：噪声如何摧毁纯差分边缘分割",
        level: "normal",
        explainHtml: R`<p>这一页的上下两组图（Figure 10.13 vs Figure 10.14）给前面讲过的“平滑 vs 微分”打了一个响亮的回旋镖：</p>
        <ul>
          <li><strong>上排（干净原图）</strong>：视网膜血管经 Sobel 算子再阈值化后，血管轮廓清清楚楚；</li>
          <li><strong>下排（加噪原图）</strong>：仅仅多了一层细微颗粒噪声，原图肉眼还能勉强看清血管，但一过 Sobel 差分再阈值化，整张图立刻爆成密密麻麻的雪花白点，血管彻底被噪声淹没——根本不可能做边缘连接！</li>
        </ul>
        <p>这也再次印证了基于边界分割的最大弱点：对噪声和弱对比度极其敏感，工程上必须做好前置去噪（或直接上带高斯平滑与滞后连接的 Canny）。</p>`
      },
      {
        id: "w06-p032",
        pageLabel: "p.32",
        pdfPage: 32,
        src: "assets/slides_hd/w06_p032.jpg",
        title: "K-means 聚类：基本思想与二维散点收敛示意",
        level: "key",
        explainHtml: R`<p>前面三种分割要么靠人工选阈值、要么靠点种子、要么靠连边缘。有没有一种不需要任何标注标签、让数据自己按相似度分成 $K$ 堆的<strong>无监督方法</strong>？这就是第三大传统分割路线——<strong>K-means 聚类（K 均值聚类）</strong>。</p>
        <p>它的核心思想只有两句话：先定好要分几类（超参数 $K$），用 <strong>$K$ 个聚类中心（质心 Centroid）</strong>代表这 $K$ 个簇；每个数据点只认<strong>离自己最近的那个聚类中心</strong>，归入对应类别。</p>
        <p>对照右侧 (a)–(f) 六格漫画看 $K=2$ 怎么自己收敛的：</p>
        <ul>
          <li><strong>(a) 输入无标签样本</strong>：全是绿色点，肉眼能看出大概分成左下、右上两团；</li>
          <li><strong>(b) 随机扔两个初始中心</strong>：一个红叉、一个蓝叉，最初位置放得并不好；</li>
          <li><strong>(c) 按最近距离归队</strong>：每个点算到红叉和蓝叉的欧氏距离，离谁近就染成谁的颜色；</li>
          <li><strong>(d) 重新算中心</strong>：把所有红点坐标求平均，红叉搬去红点群的重心；蓝叉搬去蓝点群的重心；</li>
          <li><strong>(e)–(f) 交替迭代直到稳住</strong>：中心搬家后部分边界点重新归队，再重新算均值，短短两三轮红蓝两叉就稳稳停在了两团数据的正中心。</li>
        </ul>`
      },
      {
        id: "w06-p033",
        pageLabel: "p.33",
        pdfPage: 33,
        src: "assets/slides_hd/w06_p033.jpg",
        title: "K-means 算法流程：分配与更新的交替优化",
        level: "key",
        explainHtml: R`<p>把上一页的直观动画写成标准数学迭代步骤（本页伪代码是必考计算模板，必须会手算一轮完整迭代）：</p>
        <ol>
          <li><strong>初始化</strong>：随机选取 $K$ 个聚类中心 $\mu_1, \mu_2, \dots, \mu_K \in \mathbb{R}^n$。</li>
          <li><strong>循环直到收敛（簇分配不再变化或中心位移小于阈值）</strong>：
            <ul>
              <li><strong>分配步（Assign）</strong>：对每个样本 $i=1,\dots,m$，计算它到所有中心的平方欧氏距离，把它分给最近的那个簇：
                $$c^{(i)} := \arg\min_{j} \|x^{(i)} - \mu_j\|^2$$</li>
              <li><strong>更新步（Update）</strong>：对每个簇 $j=1,\dots,K$，把当前分进该簇的所有样本求算术平均，作为新的聚类中心（其中指示函数 $\mathbf{1}\{c^{(i)}=j\}$ 在属于第 $j$ 类时取 $1$，否则取 $0$）：
                $$\mu_j := \frac{\sum_{i=1}^{m} \mathbf{1}\{c^{(i)} = j\}\,x^{(i)}}{\sum_{i=1}^{m} \mathbf{1}\{c^{(i)} = j\}}$$</li>
            </ul>
          </li>
        </ol>
        <p><strong>为什么这两步交替跑一定能收敛？</strong>因为 K-means 实际上是在最小化所有点到所属中心的<strong>簇内平方误差和（SSE）</strong>：</p>
        $$J = \sum_{i=1}^{m} \|x^{(i)} - \mu_{c^{(i)}}\|^2$$
        <p>固定中心 $\mu_j$ 时，把每个点分给最近中心必然让 $J$ 下降或不变；固定分配 $c^{(i)}$ 时，微积分求导可知取簇内样本均值正是让平方和最小的唯一解，所以 $J$ 也必然下降或不变。因为有限样本的划分方案是有限的，目标函数单调非增且有下界 $0$，所以算法<strong>必然在有限步内停止</strong>。</p>`,
        noteHtml: R`<p><strong>三个考试常考的局限性：</strong><br>
        1. <strong>不保证全局最优</strong>：$J$ 是非凸函数，只能保证收敛到<strong>局部最优</strong>，结果对初始中心很敏感（工程上常跑多次随机初始化取 $J$ 最小者，或用 K-means++ 初始化）。<br>
        2. <strong>必须预先指定 $K$</strong>：算法本身不知道数据本来有几类。<br>
        3. <strong>特征量纲（尺度）敏感</strong>：如果特征向量里既有 $[0,255]$ 的 RGB 又有 $[0,1]$ 的坐标，欧氏距离会被大数值维度完全支配，聚类前通常需要先做归一化。</p>`,
        teacher: [
          {
            time: "10/23 61:00–68:00",
            text: R`老师顺着分配与更新两步解释了目标函数 $J$ 的交替下降机理，并提醒初始化、$K$ 值以及特征各维度的量级差异都会直接影响聚类结果。`
          }
        ],
        quizIds: ["q-w06-kmeans"]
      },
      {
        id: "w06-p034",
        pageLabel: "p.34",
        pdfPage: 34,
        src: "assets/slides_hd/w06_p034.jpg",
        title: "K-means 用于图像分割：灰度/RGB 特征、K 值粒度与局限",
        level: "key",
        explainHtml: R`<p>把 K-means 搬到图像分割上非常直接：把图像里的<strong>每一个像素</strong>都看成一个数据点，提取它的特征向量扔进 K-means 聚类即可：</p>
        <ul>
          <li><strong>用灰度值做特征（1 维）</strong>：像左下中间图，只能按亮暗把像素分成几档，红色番茄和同亮度的绿色蔬菜容易混进同一簇；</li>
          <li><strong>用 RGB 三通道做特征（3 维）</strong>：像左下最右图，颜色差异被充分利用，红椒、绿菜、黄椒立刻分得清清楚楚；</li>
          <li><strong>调节 $K$ 值控制分割粒度</strong>：看右侧湖景图，$K=4$ 时只粗略分出天空、湖水、树林和草地四个大色块；$K=6$ 开始出现云层与阴影层次；$K=12$ 保留了极其丰富的色彩细节。</li>
        </ul>`,
        noteHtml: R`<p><strong>【必记辨析】纯颜色 K-means 分割的两个本质局限：</strong><br>
        1. <strong>$K$ 越大不等于分割越准确</strong>：$K$ 过大只会把同一个物体（如带阴影的车身或人脸）切碎成好几块（过分割）。<br>
        2. <strong>没有空间约束，也没有“语义”</strong>：如果只拿 RGB 做特征，画面左上角和右下角两块隔得很远的蓝色区域会被塞进同一个簇（想加空间连贯性需把 $(R,G,B,x,y)$ 归一化后拼进特征）；更重要的是，K-means 输出的只是无意义的“簇 0 / 簇 1 / 簇 2”，它根本不知道哪个簇叫“树”还是“车”。</p>`,
        teacher: [
          {
            time: "10/23 68:00–70:40",
            text: R`老师强调 K-means 的输出只是特征空间里的簇编号，没有天然语义，也不自动区分空间分离的同色区域。`
          }
        ]
      },
      {
        id: "w06-p035",
        pageLabel: "p.35",
        pdfPage: 35,
        src: "assets/slides_hd/w06_p035.jpg",
        title: "工程案例：K-means 结合 SAM 的车道线标注与点云聚类",
        level: "brief",
        explainHtml: R`<p>汽车与自动驾驶场景的应用拓展页，快速看懂工程链条即可。左侧展示了一套自动车道线标注流水线：先用图像处理与 <strong>K-means 聚类</strong>按路面/标线颜色差异找出车道线候选点，再把这些点作为提示送进大模型 <strong>SAM（Segment Anything Model）</strong>提取精细二值掩码，最后经轮廓检测与多边形拟合输出标注框；右侧展示道路语义分割与激光雷达点云的聚类效果，体现传统聚类在现代感知流程中依然扮演实用的前后处理角色。</p>`
      },
      {
        id: "w06-p036",
        pageLabel: "p.36",
        pdfPage: 36,
        src: "assets/slides_hd/w06_p036.jpg",
        title: "其他传统分割方法（了解）：Snake 与主动形状模型",
        level: "brief",
        explainHtml: R`<p>课件明确标注了<strong>“（了解）”</strong>，不必深挖推导，记住两个名字和核心直觉省下时间：</p>
        <ul>
          <li><strong>主动轮廓模型（Snake 模型）</strong>：把一条可弯曲的弹性闭合曲线放到目标附近，定义一个由“曲线自身光滑弹力（内部能量）+ 图像强边缘吸引力（外部能量）”组成的总能量函数，让曲线像橡皮筋一样自动收缩、贴合到物体真实轮廓上，使总能量最小。</li>
          <li><strong>主动形状模型（ASM）与主动外观模型（AAM）</strong>：纯 Snake 遇到边缘断裂或遮挡容易跑偏；ASM 在其基础上先从训练样本里学习目标的先验几何形状统计模型（如人脸五官的相对约束），保证轮廓变形不离谱；AAM 则进一步把内部纹理/外观统计也纳入约束。</li>
        </ul>`
      },
      {
        id: "w06-p037",
        pageLabel: "p.37",
        pdfPage: 37,
        src: "assets/slides_hd/w06_p037.jpg",
        title: "传统目标检测总览：Viola-Jones 与 HOG",
        level: "brief",
        explainHtml: R`<p>小节过渡页，以下进入第六周后半程的压轴大戏——<strong>传统目标检测（Object Detection）</strong>。深度学习兴起之前，目标检测有两座里程碑式的经典框架，代表了两种最成功的手工特征 + 分类器范式：一个是专攻实时人脸检测的 <strong>Viola-Jones（Haar + 积分图 + Boosting + 级联）</strong>，另一个是专攻行人检测的 <strong>HOG（方向梯度直方图）</strong>。</p>`
      },
      {
        id: "w06-p038",
        pageLabel: "p.38",
        pdfPage: 38,
        src: "assets/slides_hd/w06_p038.jpg",
        title: "Viola-Jones 人脸检测器总框架：四大核心支柱",
        level: "key",
        explainHtml: R`<p>2001 年提出的 <strong>Viola-Jones 检测器</strong>是计算机视觉史上第一个能在普通 CPU 上实现实时人脸检测的经典算法（注意它解决的是<strong>“图里哪块区域是人脸”的定位问题，不是识别这是谁</strong>）。面对全图成千上万个不同位置、不同大小的<strong>滑动窗口</strong>，它是靠环环相扣的<strong>四大支柱</strong>把“准”和“快”同时做到的：</p>
        <ol>
          <li><strong>Haar 矩形特征（页内拼作 Harr，标准拼写 Haar）</strong>：用简单黑白矩形的像素差刻画人脸的明暗结构特征；</li>
          <li><strong>积分图（Integral Image）</strong>：用前缀和技巧把任意大小矩形区域的求和从 $O(N^2)$ 压缩到常数时间 $O(1)$；</li>
          <li><strong>Boosting（AdaBoost）特征选择</strong>：从 $24\times 24$ 窗口里多达 16 万个候选 Haar 特征中，自动挑出最有区分力的几百个弱分类器并加权组合；</li>
          <li><strong>注意力级联（Attention Cascade）</strong>：把分类器串成“前松后严”的安检关卡，用极少特征一秒踢掉 99% 明显不是人脸的背景窗口，把算力全留给疑似人脸。</li>
        </ol>
        <p>接下来 p.39–56 就像剥洋葱一样，一层层把这四大支柱彻底讲透——先记死这张 4 步路线图，后面每页都能对号入座。</p>`
      },
      {
        id: "w06-p039",
        pageLabel: "p.39",
        pdfPage: 39,
        src: "assets/slides_hd/w06_p039.jpg",
        title: "Haar 矩形特征：用局部明暗差刻画人脸结构",
        level: "key",
        explainHtml: R`<p>第一大支柱：<strong>Haar 特征</strong>，本质就是一组由相邻白色矩形和黑色矩形拼成的“矩形滤波器”。它的特征值计算极其直观：</p>
        $$\text{特征值} = \sum_{\text{白色区域}} I(x,y) - \sum_{\text{黑色区域}} I(x,y)$$
        <p><strong>为什么这么粗糙的黑白块居然能抓住人脸？</strong>因为人类正脸在自然光下有非常稳定的局部明暗先验规律（对照右下角人脸图一眼看懂）：</p>
        <ul>
          <li><strong>两矩形边缘特征（Edge Features）</strong>：比如额头/眉骨亮、眼窝/眉毛暗，拿一个“上白下黑”的水平边缘模板盖上去，白减黑就会蹦出很大的正响应；</li>
          <li><strong>三矩形线特征（Line Features）</strong>：比如鼻梁比两侧眼眶和鼻翼更亮，拿一个“左黑中白右黑”的竖直线特征盖在鼻梁上，同样能触发强响应；嘴唇与上下皮肤对比也能用水平线特征捕捉。</li>
        </ul>
        <p>相比逐像素存灰度，Haar 特征刻画的是<strong>相邻区域的相对明暗差</strong>，对整体亮度平移有一定鲁棒性，计算也只需要加减法。</p>`
      },
      {
        id: "w06-p040",
        pageLabel: "p.40",
        pdfPage: 40,
        src: "assets/slides_hd/w06_p040.jpg",
        title: "Haar 特征计算、符号约定与 O(N²) 复杂度瓶颈",
        level: "key",
        explainHtml: R`<p>这一页顺着演示了一个 $4\times 4$ 垂直两矩形 Haar 特征的数值计算，并直接引出第一个致命痛点——<strong>速度太慢</strong>。</p>
        <p>看右上两张 $4\times 4$ 网格：左侧是理想黑白阶跃（白区全 $0$、黑区全 $1$，均值差 $\Delta = 1 - 0 = 1$）；右侧是真实图像像素值，黑区 8 个像素平均值为 $(0.6+0.8+0.8+0.6+0.6+0.8+0.8+0.9)/8 = 5.9/8 \approx 0.74$，白区 8 个像素平均值为 $(0.1+0.2+0.2+0.3+0.2+0.1+0.2+0.1)/8 = 1.4/8 \approx 0.18$，二者相减得 $\Delta = 0.74 - 0.18 = 0.56$。</p>
        <p><strong>痛点在哪？</strong>为了在整张图上找到不同大小、不同位置的五官，需要把右下角展示的各种形状（两矩形边缘、三矩形线、四矩形对角、中心环绕等）缩放到不同尺寸滑遍全图。如果每次算一个 $N\times N$ 矩形里的像素和都老老实实地逐个像素相加，单次计算时间复杂度就是 $O(N^2)$；更糟的是，相邻滑窗大量重叠，<strong>同一块区域的像素和会被重复算成千上万遍</strong>，在实时检测里根本跑不动！</p>`,
        noteHtml: R`<p><strong>【两处细节辨析】</strong><br>
        1. <strong>白减黑 vs 黑减白</strong>：你会发现本页文字写“白减黑”，底下公式 $\Delta = \frac{1}{n}\sum_{\text{dark}} I(x) - \frac{1}{n}\sum_{\text{white}} I(x)$ 却写成了“黑减白”。这只是符号约定差异（正负号互反），实际分类时只要特征定义与分类阈值方向保持一致，结果完全等价。另外，当白区与黑区面积不相等时（例如三矩形特征白黑像素数不同），需要用<strong>平均值之差</strong>或按面积加权归一化，不能把不等面积的像素和直接混作平均亮度差。<br>
        2. 右下方排印小 typo：<code>0.74 - 018 = 0.56</code> 中 <code>018</code> 漏印了小数点，应为 <code>0.18</code>。</p>`,
        teacher: [
          {
            time: "10/23 71:00–75:10",
            text: R`老师讲完 Haar 特征后顺带提醒：人脸检测只定位人脸位置、不识别身份；前后两页白减黑与黑减白的符号差异只要工程上统一约定和阈值即可。`
          }
        ]
      },
      {
        id: "w06-p041",
        pageLabel: "p.41",
        pdfPage: 41,
        src: "assets/slides_hd/w06_p041.jpg",
        title: "过渡思考：如何消除重复求和的计算开销？",
        level: "brief",
        explainHtml: R`<p>课堂设问过渡页。既然反复对重叠矩形求和浪费时间，算法课里最经典的“空间换时间”武器立刻派上用场——<strong>二维前缀和</strong>，在视觉里就叫<strong>积分图（Integral Image）</strong>。</p>`
      },
      {
        id: "w06-p042",
        pageLabel: "p.42",
        pdfPage: 42,
        src: "assets/slides_hd/w06_p042.jpg",
        title: "积分图（Integral Image）：左上累加和与建表规则",
        level: "key",
        explainHtml: R`<p>第二大支柱：<strong>积分图（Integral Image / Summed-Area Table）</strong>。定义简单到只需一句话——积分图上任意位置 $(x,y)$ 存的数值 $S(x,y)$，等于原图里<strong>该位置本身及其正上方、正左侧围成的整个矩形内所有像素值之和</strong>：</p>
        $$S(x,y) = \sum_{u \le x,\, v \le y} I(u,v)$$
        <p>对照右侧 $5\times 6$ 表格验算红框里的 $1.2$（第 3 行、第 2 列）：对应原图左上角被涂成黄色的 $3\times 2$ 区域，六个数字加起来正好是：</p>
        $$(0.1 + 0.1) + (0.2 + 0.3) + (0.1 + 0.4) = \mathbf{1.2}$$
        <p><strong>建表也要一个一个从头加吗？当然不用！</strong>只需按从上到下、从左到右扫描一遍原图，用一行二维递推式就能在 $O(WH)$ 时间内把整张积分图一次性建完（越界处视为 $0$）：</p>
        $$S(x,y) = I(x,y) + S(x-1,\,y) + S(x,\,y-1) - S(x-1,\,y-1)$$
        <p>拿红框 $1.2$ 验算一下递推式：$0.4 + 0.7 + 0.4 - 0.3 = 1.2$（左邻 $0.4$ 加正上 $0.7$，减去重叠算了两次的左上 $0.3$，再加上当前像素 $0.4$），快得飞起！</p>`
      },
      {
        id: "w06-p043",
        pageLabel: "p.43",
        pdfPage: 43,
        src: "assets/slides_hd/w06_p043.jpg",
        title: "积分图 O(1) 容斥求和：区域求和表公式与手算验算",
        level: "key",
        explainHtml: R`<p>积分图建好之后，神奇的事情发生了：不管你想算图像里<strong>多大的任意矩形区域</strong>的像素和（哪怕是 $500\times 500$ 的超大块），都<strong>再也不用遍历里面的像素</strong>，只需要查积分图上的 <strong>4 个角点</strong>做一次加减法（容斥原理）！</p>
        <p>看左下角示意图，假设我们要算黄色目标矩形 <strong>区域 1</strong> 的像素和，标出四个关键角点（其中 $A$ 是目标区右下角，$D$ 是目标区左上角再往外退一行一列的角点，$B, C$ 分别是正上方与正左侧外沿角点）：</p>
        <ul>
          <li>$I(A)$ 覆盖 <strong>区域 $1+2+3+4$</strong>（太大了，多包了上面 2、左边 3 和左上 4）；</li>
          <li>减去 $I(B)$（覆盖 <strong>区域 $2+4$</strong>），扣掉上面多出来的部分；</li>
          <li>减去 $I(C)$（覆盖 <strong>区域 $3+4$</strong>），扣掉左边多出来的部分；</li>
          <li>此时 <strong>区域 4</strong> 被减了两次，所以最后加回一个 $I(D)$（覆盖 <strong>区域 4</strong>）！</li>
        </ul>
        $$\text{SUM}(1) = I(A) - I(B) - I(C) + I(D)$$
        <p>若用像素坐标写（目标矩形左上角 $(x_1,y_1)$、右下角 $(x_2,y_2)$，含边界），公式等价写作：</p>
        $$R = S(x_2,y_2) - S(x_1-1,\,y_2) - S(x_2,\,y_1-1) + S(x_1-1,\,y_1-1)$$
        <p><strong>对照右上角 $5\times 6$ 实例验证一次：</strong>黄色目标区（第 2–4 行、第 3–4 列）六个元素直接相加为 $0.2+0.7+0.3+0.3+0.1+0.1 = \mathbf{1.7}$；去右侧积分图直接查四个红框角点：$I(A)=3.7,\; I(B)=0.5,\; I(C)=1.7,\; I(D)=0.2$，套容斥公式得 $3.7 - 0.5 - 1.7 + 0.2 = \mathbf{1.7}$，完全一致！因此<strong>单次任意矩形求和的时间复杂度彻底降到了 $O(1)$</strong>（算一个两矩形 Haar 特征也只需查 6 个点、三矩形只需查 8 个点，全是常数次操作）。</p>`,
        noteHtml: R`<p><strong>【高频概念陷阱】别把 $O(1)$ 理解歪了！</strong><br>
        1. $O(1)$ 指的是<strong>积分图建好之后，计算单个矩形和或单个 Haar 特征的查询时间</strong>与矩形面积大小无关；<br>
        2. 建积分图本身仍需要扫描整张图一次，预处理开销是 $O(WH)$，而且整幅图滑窗检测还要遍历所有窗口和特征，所以<strong>整个图像的目标检测复杂度并不是 $O(1)$</strong>！<br>
        3. <strong>下标别错位</strong>：算包含第 $x_1$ 行到第 $x_2$ 行的矩形和时，减去的 $B, C, D$ 坐标都在目标矩形的<strong>外侧紧邻一行/一列</strong>（即 $x_1-1$ 和 $y_1-1$），不是目标矩形自己的左上角像素！手算题最容易在这里差一格算错。</p>`,
        teacher: [
          {
            time: "10/23 75:10–78:00",
            text: R`老师用容斥原理一步步推完四点加减公式，同时点明：先花 $O(WH)$ 建好积分图，之后每次矩形求和才变成 4 次查表的 $O(1)$，不能误说整图检测是 $O(1)$。`
          }
        ],
        quizIds: ["q-w06-ii"]
      },
      {
        id: "w06-p044",
        pageLabel: "p.44",
        pdfPage: 44,
        src: "assets/slides_hd/w06_p044.jpg",
        title: "特征维度爆炸挑战：24×24 窗口内的 16 万个候选特征",
        level: "normal",
        explainHtml: R`<p>积分图把单个 Haar 特征算得飞快，可紧接着第二个麻烦就冒出来了：即便把检测子窗口定得很小——仅仅 <strong>$24\times 24$ 像素</strong>——把各种长宽比例、各种位置、各种黑白组合的 Haar 矩形塞进去，穷举出来的候选特征竟然高达约 <strong>$160{,}000$（16 万）个</strong>！</p>
        <p>全算一遍显然既慢又浪费，而且绝大多数矩形落在了脸颊空白处，根本分不出是不是人脸。我们必须自动从这 16 万个候选特征里<strong>挑出最管用的极少数精华特征，再把它们组合成精准分类器</strong>——这就自然引出了第三大支柱：<strong>Boosting（AdaBoost）</strong>。</p>`
      },
      {
        id: "w06-p045",
        pageLabel: "p.45",
        pdfPage: 45,
        src: "assets/slides_hd/w06_p045.jpg",
        title: "Boosting 集成核心：弱分类器加权投票与 α 权重公式",
        level: "key",
        explainHtml: R`<p>第三大支柱：<strong>Boosting（提升法，Viola-Jones 具体采用 AdaBoost）</strong>。它的哲学就像“三个臭皮匠顶个诸葛亮”：找一个能一步到位识别所有复杂人脸的“完美单一特征”几乎不可能，但如果只要求每个 Haar 特征做成的<strong>弱分类器 $h_i(x)\in\{-1,+1\}$ 只要比瞎猜强一点点</strong>（二分类错误率 $\epsilon_i &lt; 0.5$），再把大量各有特长的弱分类器按本事大小<strong>加权投票</strong>，就能攒出一个错误率极低的<strong>强分类器 $H(x)$</strong>：</p>
        $$H(x) = \operatorname{sgn}\!\left(\sum_{i=1}^{n} \alpha_i\, h_i(x)\right),\qquad \alpha_i = \frac{1}{2}\ln\!\left(\frac{1-\epsilon_i}{\epsilon_i}\right)$$
        <p>盯着页右下角那条 $\alpha$ 关于错误率 $\epsilon$ 的曲线，把权重公式的物理直觉刻进脑子里（这是高频必考式）：</p>
        <ul>
          <li><strong>当 $\epsilon_i \to 0$（极其靠谱）</strong>：$\dfrac{1-\epsilon_i}{\epsilon_i} \to +\infty$，于是 $\alpha_i &gt; 0$ 且数值很大——<strong>越准的弱分类器，投票话语权越重</strong>；</li>
          <li><strong>当 $\epsilon_i = 0.5$（和抛硬币瞎猜一样）</strong>：$\ln(1) = 0 \implies \alpha_i = 0$——<strong>完全废话的分类器直接给 $0$ 票，彻底踢出局</strong>；</li>
          <li><strong>当 $\epsilon_i &gt; 0.5$（比瞎猜还差，专挑错的答）</strong>：$\dfrac{1-\epsilon_i}{\epsilon_i} &lt; 1 \implies \alpha_i &lt; 0$——<strong>赋予负权重，相当于把它每次投票反着听</strong>，坏向导倒过来看反而成了好向导！</li>
        </ul>`,
        noteHtml: R`<p><strong>【数值手感与适用前提】</strong><br>
        代两个数感受一下：若 $\epsilon_i = 0.2$，则 $\alpha_i = \frac{1}{2}\ln(4) = \ln 2 \approx 0.693$；若 $\epsilon_i = 0.1$，则 $\alpha_i = \frac{1}{2}\ln 9 = \ln 3 \approx 1.099$。<br>
        同时注意前提：这是<strong>二分类 $h_i(x)\in\{-1,+1\}$</strong> 下的标准 AdaBoost 权重形式，不能直接原封不动套到多分类场景里（多分类随机猜测错误率不是 $0.5$）。</p>`,
        teacher: [
          {
            time: "10/23 79:20–84:00",
            text: R`老师用二分类曲线重点讲解了 $\alpha_t = \frac{1}{2}\ln\frac{1-\epsilon_t}{\epsilon_t}$ 的单调性与符号含义：误差接近 $0.5$ 权重趋近 $0$，误差越小权重越大，大于 $0.5$ 赋予负权重。`
          }
        ]
      },
      {
        id: "w06-p046",
        pageLabel: "p.46",
        pdfPage: 46,
        src: "assets/slides_hd/w06_p046.jpg",
        title: "Boosting 样本加权迭代（1/6）：均等初始化与弱分类器 1",
        level: "normal",
        explainHtml: R`<p>接下来的 <strong>p.46–51 是同一套 6 帧步进动画</strong>，完整演示 Boosting 如何“查漏补缺”地挑出互补的弱分类器。在这里先看懂全流程的核心规则，中间 4 帧（p.47–50）就可以快速滑过：</p>
        <ul>
          <li>给第 $j$ 个训练样本 $(x_j, y_j)$ 配一个<strong>关注权重 $W_j$</strong>；第 1 轮开始时一视同仁，所有样本权重相等（$W_j = 1/N$，右图所有红蓝圆点一样大）；</li>
          <li>每一轮遍历所有候选弱分类器（在 Viola-Jones 里就是遍历 16 万个 Haar 特征），选出当前<strong>加权训练误差 $\epsilon_t = \sum_{\text{错分}} W_j$ 最小</strong>的那个弱分类器；</li>
          <li><strong>第 1 帧画面</strong>：弱分类器 1 画了一条近乎水平的虚线（上红下蓝），分对了大多数点，但错分了右上角两个蓝点和左下角一个红点。</li>
        </ul>
        <p>如果下一轮还用同样权重去选，只会一遍遍重复选出差不多的直线——于是下一帧的关键操作登场：<strong>把错分样本的权重放大</strong>！</p>`
      },
      {
        id: "w06-p047",
        pageLabel: "p.47",
        pdfPage: 47,
        src: "assets/slides_hd/w06_p047.jpg",
        title: "Boosting 样本加权迭代（2/6）：放大第 1 轮错分样本权重",
        level: "brief",
        explainHtml: R`<p>动画步进第 2 帧，扫一眼图即可：刚被弱分类器 1 错分的 3 个样本（右上 2 个蓝点、左下 1 个红点）被大幅<strong>调高权重</strong>（圆圈瞬间变大），被分对的样本权重相对缩小——强迫下一轮算法必须优先搞定这几个“错题”。</p>`
      },
      {
        id: "w06-p048",
        pageLabel: "p.48",
        pdfPage: 48,
        src: "assets/slides_hd/w06_p048.jpg",
        title: "Boosting 样本加权迭代（3/6）：弱分类器 2 聚焦难例",
        level: "brief",
        explainHtml: R`<p>动画步进第 3 帧，扫一眼即可：面对变大的 3 个高权重难例，弱分类器 2 选了一条偏右的斜竖虚线，成功把右上角两个大蓝点和左下角大红点都分对了（因为错分大圆点的加权代价太高），代价是把下方中间两个小蓝点划错到了左边。</p>`
      },
      {
        id: "w06-p049",
        pageLabel: "p.49",
        pdfPage: 49,
        src: "assets/slides_hd/w06_p049.jpg",
        title: "Boosting 样本加权迭代（4/6）：放大第 2 轮错分样本权重",
        level: "brief",
        explainHtml: R`<p>动画步进第 4 帧，扫一眼即可：同样套路再跑一轮——刚才被弱分类器 2 错分的下方中间 2 个蓝点权重增大（圆圈变大），成为下一轮重点攻坚对象。</p>`
      },
      {
        id: "w06-p050",
        pageLabel: "p.50",
        pdfPage: 50,
        src: "assets/slides_hd/w06_p050.jpg",
        title: "Boosting 样本加权迭代（5/6）：弱分类器 3 继续补位",
        level: "brief",
        explainHtml: R`<p>动画步进第 5 帧，扫一眼即可：弱分类器 3 画了一条偏左的竖直虚线，把那两个刚变大的蓝点全部归到右侧蓝色阵营，同时把左下角那颗大红点留在左侧红色阵营。</p>`
      },
      {
        id: "w06-p051",
        pageLabel: "p.51",
        pdfPage: 51,
        src: "assets/slides_hd/w06_p051.jpg",
        title: "Boosting 样本加权迭代（6/6）：多弱分类器组合成强边界",
        level: "normal",
        explainHtml: R`<p>动画收尾帧，看清最终成果：单看刚才三条虚线中的任何一条，都只是极简的线性分割，根本没法把这批红蓝点完全切开；但把它们按各自可靠性权重 $\alpha_1, \alpha_2, \alpha_3$ 叠在一起做加权投票后，组合出来的<strong>分段非线性决策边界</strong>把所有红蓝点完美分开！</p>
        <p>放到 Viola-Jones 人脸检测里，Boosting 一举完成了两件事：<strong>既做了特征选择</strong>（每轮只挑 1 个最顶用的 Haar 特征，从 16 万里筛出几百个），<strong>又完成了强分类器训练</strong>（算出每个入选特征的阈值和投票权重 $\alpha_i$）。</p>`
      },
      {
        id: "w06-p052",
        pageLabel: "p.52",
        pdfPage: 52,
        src: "assets/slides_hd/w06_p052.jpg",
        title: "Viola-Jones 实测数据：为何单靠 200 特征强分类器还不够",
        level: "normal",
        explainHtml: R`<p>把 Boosting 放到真实人脸数据上跑一跑（Viola &amp; Jones 2004 原论文数据），看懂右下角那两张著名的人脸特征图和两个数字：</p>
        <ul>
          <li><strong>Boosting 挑出的前 2 个最强特征</strong>（右下角正对着眼睛—脸颊的水平边缘特征、以及眼睛—鼻梁的竖直线特征）：仅仅用这 2 个特征，就能做到 <strong>$100\%$ 检测率（真脸全放行）</strong>，同时就已经能干掉 <strong>$50\%$ 的非人脸</strong>（误检率 $50\%$）；</li>
          <li><strong>用 200 个特征拼成单个强分类器</strong>：能做到 $95\%$ 检测率、误检率降到约 $1/14084 \approx 7.1\times 10^{-5}$。</li>
        </ul>
        <p><strong>为什么红字说“还是不够完美”？</strong>算一笔工程账就懂了：一张普通照片滑窗扫遍不同位置和尺度，轻松产生几万甚至几十万个窗口——按 $1/14084$ 的误检率，每张图还是会凭空多出好几个假人脸框；更要命的是，如果对<strong>每一个</strong>空荡荡的墙壁窗口都要老老实实算满 200 个甚至上千个特征，实时视频帧率直接崩盘！</p>`
      },
      {
        id: "w06-p053",
        pageLabel: "p.53",
        pdfPage: 53,
        src: "assets/slides_hd/w06_p053.jpg",
        title: "滑动窗口的两难：海量背景窗口的效率与误检率",
        level: "normal",
        explainHtml: R`<p>把上一页的工程痛点提炼成两句直击要害的问题：在滑动窗口检测里，需要评估成千上万种位置与尺度的组合，而画面里<strong>真正的人脸往往只占极小比例（比如不到 $0.1\%$），超过 $99.9\%$ 全是背景</strong>。</p>
        <p>怎么同时实现“<strong>极高的计算效率</strong>”和“<strong>极低的误检率</strong>”？答案就是别对所有窗口一视同仁，把算力花在刀刃上——第四大支柱<strong>注意力级联</strong>立刻登场。</p>`
      },
      {
        id: "w06-p054",
        pageLabel: "p.54",
        pdfPage: 54,
        src: "assets/slides_hd/w06_p054.jpg",
        title: "注意力级联（Attention Cascade）：逐级加严与早停拒绝",
        level: "key",
        explainHtml: R`<p>第四大支柱：<strong>注意力级联分类器（Attention Cascade）</strong>，思路跟简历海选或机场多级安检完全一样——把多个复杂度递增的强分类器串成一条流水线：</p>
        <ul>
          <li><strong>第一关（极便宜，例如仅用 2 个特征）</strong>：门槛调得很宽容，只要求<strong>几乎 $100\%$ 放行真脸</strong>，顺手把一半明显长歪了的背景（蓝天、白墙）一秒踢掉；</li>
          <li><strong>第二关（10 个特征）、第三关（20 个特征）……越来越复杂</strong>：只有通过前面所有关卡的“高度疑似人脸”窗口，才有资格进入下一关接受更细致的盘查；</li>
          <li><strong>一票否决（早停机制）</strong>：在<strong>任意一级</strong>只要被判为“非人脸”，立刻终止后续所有特征计算并丢弃该窗口；只有一路通关全部关卡的窗口，才最终输出“检测到人脸”。</li>
        </ul>
        <p><strong>为什么速度能暴涨十几倍？</strong>因为绝大多数背景窗口在第一、二关（仅算了 2～10 个特征）就被淘汰了，平均每个窗口消耗的特征计算量极小，只有极少数真正像人脸的区域才会走到最后几百个特征的终审关！</p>`,
        noteHtml: R`<p><strong>级联的脆弱点也要记住：</strong>由于每一级都是“一票否决”，<strong>早期关卡一旦把一张真实人脸误拒（漏检），后面再精妙的关卡也救不回来了</strong>！因此训练前期关卡时，必须把单级检测率（召回率）死守在极高水平（如 $99\%\sim 99.5\%$），宁可前期多放进一些假人脸留给后面筛，也绝不能在开头错杀真脸。</p>`,
        teacher: [
          {
            time: "10/23 84:10–87:00",
            text: R`老师强调级联的核心价值是大幅压低“平均计算成本”，并指出早期误拒无法挽回，设计时必须同时权衡检测速度与召回率。`
          }
        ]
      },
      {
        id: "w06-p055",
        pageLabel: "p.55",
        pdfPage: 55,
        src: "assets/slides_hd/w06_p055.jpg",
        title: "级联中的 ROC 权衡：特征数与误检率的关系",
        level: "normal",
        explainHtml: R`<p>看页右侧的三条 ROC 曲线（纵轴检测率 Detection Rate，横轴误检率 False Positive Rate），曲线越往左上角鼓，说明分类器越厉害：</p>
        <ul>
          <li><strong>蓝色点划线（分类器 1，特征很少）</strong>：为了保住接近 $100\%$ 的检测率，不得不容忍很高的误检率（约 $30\%\sim 50\%$），对应中间同心圆最外圈那个大范围粗筛；</li>
          <li><strong>绿色虚线（分类器 2，特征增多）</strong>：同等高检测率下，误检率明显收窄；</li>
          <li><strong>红色实线（分类器 3 及后续复杂级）</strong>：特征最多，在几乎不掉检测率的情况下就能把误检率压得很低，把候选集合收紧到最里面那个小红圈。</li>
        </ul>
        <p>这解释了为什么级联一定要按“特征由少到多”排列：前期求快粗筛，后期求准精筛。</p>`
      },
      {
        id: "w06-p056",
        pageLabel: "p.56",
        pdfPage: 56,
        src: "assets/slides_hd/w06_p056.jpg",
        title: "级联分类器性能连乘公式：用 10 级实现极低误检率",
        level: "key",
        explainHtml: R`<p>为什么把一群看似不怎么厉害（单级误检率高达 $30\%$！）的分类器串在一起，最终竟能变成误检率百万分之几的“超级分类器”？因为只有<strong>同时通过全部 $n$ 级</strong>才算正样本，在各阶段近似独立假设下，整条级联的<strong>总检测率 $\text{DR}(H)$</strong> 和<strong>总误检率 $\text{FPR}(H)$</strong> 都是各单级指标的<strong>连乘</strong>：</p>
        $$\text{DR}(H) = \prod_{i=1}^{n} \text{DR}(h_i),\qquad \text{FPR}(H) = \prod_{i=1}^{n} \text{FPR}(h_i)$$
        <p>代进本页经典数值算一遍，感受指数衰减的威力：假设串起一个 <strong>$n = 10$ 级</strong>的级联分类器，每一级只需做到比较宽松的指标——检测率 $\text{DR}(h_i) = 99\%$、误检率 $\text{FPR}(h_i) = 30\%$，那么 10 级连乘之后：</p>
        <ul>
          <li><strong>总检测率</strong>：$\text{DR}(H) = 0.99^{10} \approx \mathbf{0.90}$（依然稳稳保住 $90\%$ 的真脸检出）；</li>
          <li><strong>总误检率</strong>：$\text{FPR}(H) = 0.30^{10} \approx \mathbf{5.9\times 10^{-6} \approx 6\times 10^{-6}}$（百万分之六！每筛选一百万个非人脸背景窗口，平均只误报约 6 个）。</li>
        </ul>`,
        noteHtml: R`<p><strong>【算账直觉】</strong>这就是为什么单级检测率一定要贴近 $100\%$：要是每级检测率只做到 $90\%$，10 级连乘后总检测率就暴跌成 $0.9^{10} \approx 34.9\%$，大半真脸全丢了；相反，单级误检率放宽到 $30\%$ 甚至 $50\%$ 根本不慌，靠级数一多，$0.3^{10}$ 瞬间把误检率砸到 $10^{-6}$ 量级！</p>`
      },
      {
        id: "w06-p057",
        pageLabel: "p.57",
        pdfPage: 57,
        src: "assets/slides_hd/w06_p057.jpg",
        title: "Viola-Jones 检测结果展示（一）：密集合照人脸检测",
        level: "brief",
        explainHtml: R`<p>效果展示页，快速浏览即可。在黑白大合照里，绝大部分正面清晰人脸都被黄色方框准确框出，直观展现传统 Haar+级联检测器在正脸场景下的惊人实用性。</p>`
      },
      {
        id: "w06-p058",
        pageLabel: "p.58",
        pdfPage: 58,
        src: "assets/slides_hd/w06_p058.jpg",
        title: "Viola-Jones 检测结果展示（二）：多场景合照检测",
        level: "brief",
        explainHtml: R`<p>延续上一页的多人群照检测效果展示，快速扫过即可。只要是近似正立、光照不太极端的人脸，无论黑白照片还是多人会议合影都能保持较高的召回率。</p>`
      },
      {
        id: "w06-p059",
        pageLabel: "p.59",
        pdfPage: 59,
        src: "assets/slides_hd/w06_p059.jpg",
        title: "Viola-Jones 失败案例：大偏转、遮挡、非正脸与误检",
        level: "brief",
        explainHtml: R`<p>经典失败图集页，看清失败原因即可，能帮你深刻理解传统手工特征的边界：</p>
        <ul>
          <li><strong>漏检（左图、中图）</strong>：大幅度歪头/倒立、大侧脸、运动模糊、遮挡或强逆光会彻底打破“眉暗额亮、鼻梁亮眼窝暗”的刚性矩形排列假设；</li>
          <li><strong>误检（右图袜子上的图案）</strong>：只要非人脸物体上恰好出现符合人脸明暗布局的纹理（比如印着人脸图案或类似眼鼻暗块的袜子），纯靠局部明暗差判断的 Haar 分类器就会把它当成人脸框出来。</li>
        </ul>`
      },
      {
        id: "w06-p060",
        pageLabel: "p.60",
        pdfPage: 60,
        src: "assets/slides_hd/w06_p060.jpg",
        title: "方向梯度直方图（HOG）：思想与一维差分梯度计算",
        level: "key",
        explainHtml: R`<p>如果检测的对象不再是明暗布局很固定的人脸，而是穿着五颜六色衣服、背景千变万化的<strong>行人或车辆</strong>，Haar 这种明暗块特征就不够稳了——衣服颜色变了，明暗关系全乱了，但<strong>人体的外轮廓形状（梯度的方向分布）是不变的</strong>！于是本讲最后一个核心方法登场：<strong>方向梯度直方图（HOG, Histogram of Oriented Gradients）</strong>。</p>
        <p>它的本质是一种<strong>特征描述子（Feature Descriptor）</strong>，核心思想是：<strong>统计图像局部小区域内，各个方向上的梯度出现了多少（按梯度强度加权）</strong>，以此精准刻画物体的局部形状与轮廓（见右侧公交车、货车、轿车原图与下方轮廓分明的 HOG 梯度图）。</p>
        <p><strong>第一步：计算每个像素的梯度</strong>——使用最简洁的一维中心差分模板 $[-1,\; 0,\; 1]$ 与 $[-1,\; 0,\; 1]^T$ 算出水平与竖直梯度 $g_x, g_y$，再用前半节课熟悉的公式算出梯度幅值与方向：</p>
        $$g = \sqrt{g_x^2 + g_y^2},\qquad \theta = \arctan\!\left(\frac{g_y}{g_x}\right)$$
        <p>细心对比就能发现：第六周从头到尾其实是彻底闭环的——前半节的差分与梯度，在后半节摇身一变成了目标检测特征的基石！</p>`
      },
      {
        id: "w06-p061",
        pageLabel: "p.61",
        pdfPage: 61,
        src: "assets/slides_hd/w06_p061.jpg",
        title: "HOG 的 Cell 网格划分与像素梯度幅值/方向表示",
        level: "normal",
        explainHtml: R`<p>算出整张图的梯度后，直接把每个像素的梯度拼成特征维度太高，而且人稍微挪动一两个像素数值就全变了。所以 HOG 的第二步是<strong>空间分块统计</strong>：</p>
        <ul>
          <li>把检测窗口（经典行人窗口为 $64\times 128$）划分成若干个互不重叠的小网格 <strong>Cell（图像块）</strong>，经典尺寸为 <strong>$8\times 8$ 像素</strong>（见图中运动员身上的绿色网格）；</li>
          <li>在每个 $8\times 8$ 的 Cell 里，原本的 64 个 RGB 像素被转换成了两张 $8\times 8$ 矩阵：一张记录每个像素的<strong>梯度幅值（Gradient Magnitude）</strong>，一张记录<strong>梯度方向（Gradient Direction）</strong>（见右侧放大到头顶红框内的蓝色梯度小箭头与数值表）。</li>
        </ul>`,
        noteHtml: R`<p><strong>【细节勘误】</strong>本页左下角三张梯度可视化的第三张被标成了“Z 方向梯度”。二维图像只有 $X、Y$ 两个空间维度，并无 $Z$ 轴；该图实际对应的是<strong>总梯度幅值图 $g = \sqrt{g_x^2 + g_y^2}$</strong>。</p>`
      },
      {
        id: "w06-p062",
        pageLabel: "p.62",
        pdfPage: 62,
        src: "assets/slides_hd/w06_p062.jpg",
        title: "HOG 的 9-bin 方向投票与 L2 归一化抗光照变化",
        level: "key",
        explainHtml: R`<p>拿到每个 $8\times 8$ Cell 里的 64 对（幅值、方向）之后，HOG 用两步完成特征压缩与抗光照处理：</p>
        <ol>
          <li><strong>统计 9 维方向直方图（9-bin Histogram）</strong>：将无符号梯度方向 $[0^\circ, 180^\circ)$ 每隔 $20^\circ$ 均分为 <strong>9 个桶</strong>（中心角度 $0^\circ, 20^\circ, 40^\circ, \dots, 160^\circ$）。Cell 内每个像素按自身方向往桶里投票，<strong>票数权重等于它的梯度幅值</strong>（轮廓越强说话越响，平坦处幅值小几乎不干扰）：
            <ul>
              <li>看图左上<strong>蓝色圆圈</strong>像素：方向正好是 $80^\circ$、幅值为 $2$，直接把 $2$ 投进 $80^\circ$ 桶；</li>
              <li>看图上方<strong>红色圆圈</strong>像素：方向是 $10^\circ$（正好夹在 $0^\circ$ 和 $20^\circ$ 正中间）、幅值为 $4$，为了避免角度微抖导致票数跳变，采用<strong>双线性按距离分摊</strong>——往 $0^\circ$ 桶和 $20^\circ$ 桶各投 $2$！</li>
            </ul>
            这样 64 个像素（原本 $64\times 2 = 128$ 个数）就被紧凑压缩成了 <strong>1 个 9 维特征向量</strong>，同时能容忍小幅局部形变。</li>
          <li><strong>向量长度归一化（L2 归一化）抵消光照变化</strong>：如果环境灯光整体变亮 2 倍，所有像素值乘 2，梯度幅值与直方图向量 $V$ 也会跟着变成 $2V$——这说明原始梯度直方图<strong>对光照/对比度变化很敏感</strong>。解决方法是用向量的欧氏范数 $\|V\|$ 做归一化：
            $$\hat{V} = \frac{V}{\|V\|}$$
            对照页右侧例子：$V = [1, 2, 3]$，长度 $\|V\| = \sqrt{1^2+2^2+3^2} = \sqrt{14} \approx 3.74$，归一化后为 $[0.27,\, 0.53,\, 0.80]$。哪怕光照翻倍变成 $2V = [2, 4, 6]$，除以 $\|2V\| = 2\|V\|$ 后结果<strong>一模一样</strong>！这就极大削弱了光照明暗缩放对特征的影响。</li>
        </ol>`,
        teacher: [
          {
            time: "10/23 87:00–88:20",
            text: R`课堂范围说明：老师重点展示了 HOG 的梯度方向直方图思想与归一化抗光照原理；更细的 $2\times 2$ Block 滑动重叠归一化及完整 SVM 行人分类器训练未在本讲回放中展开，掌握本页核心原理即可。`
          }
        ]
      },
      {
        id: "w06-p063",
        pageLabel: "p.63",
        pdfPage: 63,
        src: "assets/slides_hd/w06_p063.jpg",
        title: "HOG 特征拼接与行人检测流程收束",
        level: "normal",
        explainHtml: R`<p>最后一步水到渠成：把整张检测窗口内各个局部区域归一化后的特征向量首尾<strong>拼接（Concatenate）</strong>起来，就形成了一条描述整个人体轮廓的长特征向量（HOG 描述子）；再把它送进分类器（经典论文 Dalal &amp; Triggs 2005 搭配线性 SVM）做滑动窗口判别，就能画出右侧图里精准的行人检测框。</p>
        <p><strong>回看整节第六周的完整逻辑闭环：</strong><br>
        滤波先帮图像去噪（均值/高斯）→ 差分与 Canny 把边缘和梯度提取出来 → 基于灰度、区域、边界和 K-means 聚类做出传统图像分割 → 到了更高一层的目标检测，Viola-Jones 用 <strong>Haar + 积分图 + Boosting + 级联</strong>搞定实时人脸，HOG 用<strong>局部梯度方向直方图 + 归一化</strong>搞定行人轮廓。到下一周，我们再看看如何用机器学习/深度学习让特征提取彻底摆脱手工设计。</p>`
      },
      {
        id: "w06-p064",
        pageLabel: "p.64",
        pdfPage: 64,
        src: "assets/slides_hd/w06_p064.jpg",
        title: "其他经典手工特征描述子（了解）：SIFT / SURF / GLOH / LESH",
        level: "brief",
        explainHtml: R`<p>知识视野扩展页，只需认得这四个传统视觉里最常听到的特征描述子缩写，不要求背细节：</p>
        <ul>
          <li><strong>SIFT（尺度不变特征变换）</strong>：既能抵抗尺度缩放又能抵抗旋转的经典局部关键点描述子；</li>
          <li><strong>SURF（加速鲁棒特征）</strong>：利用积分图和 Haar 小波近似，把 SIFT 速度大幅提快的改进版；</li>
          <li><strong>GLOH（梯度位置与方向直方图）</strong>：SIFT 的扩展，改用对数极坐标网格统计梯度；</li>
          <li><strong>LESH（基于局部能量的形状直方图）</strong>：用局部能量相位信息刻画形状，对光照和噪声更有韧性。</li>
        </ul>`
      },
      {
        id: "w06-p065",
        pageLabel: "p.65",
        pdfPage: 65,
        src: "assets/slides_hd/w06_p065.jpg",
        title: "本讲结束页（Thank you!）与大作业提醒",
        level: "skip",
        explainHtml: R`<p>本讲课件结束致谢页，可直接略过。第六周录播尾段（88:20–99:52）老师集中补充了课程小组大作业要求，整理在下方供随时回查。</p>`,
        teacher: [
          {
            time: "10/23 88:20–94:30",
            tag: "大作业补充",
            text: R`<strong>指定数据集：</strong>CelebA-HQ、FER-2013、Pins Face Recognition。<br>
            <strong>提交要求：</strong>计划书 PDF $\le 10$ 页、终期报告 PDF $\le 15$ 页（须含图表与参考文献），另交 PPTX 与源码 ZIP；须附分工说明、第三方资源与 GenAI 使用声明。<br>
            <strong>评价与考核：</strong>关注原图身份准确率、匿名图身份准确率与表情一致率；项目内部三阶段占比 20%/40%/40%（具体截止日期待通知），每逾期 1 天扣 10%，汇报缺席记 0 分，每人需实际参与并能回答负责部分。`
          }
        ]
      }
    ]
  });
})();
