(function () {
  const R = String.raw;
  window.AI_PAGES = window.AI_PAGES || [];
  window.AI_PAGES.push(
    {
      id: "u-w10",
      chapter: "mod4",
      shortTitle: "第10–11周(上) 两阶段检测 R-CNN 系列（p.1–56）",
      title: "第十、十一周（上）· 两阶段目标检测：R-CNN / Fast / Faster / Mask R-CNN",
      deck: "w10_11",
      pptLabel: "第十十一周_深度学习目标检测_原版课件.pdf（p.1–56）",
      replayLabel: "2026-11-27 下半节（53:25–95:21）",
      slides: [
        {
          id: "w10_11-p001",
          pageLabel: "p.1",
          pdfPage: 1,
          src: "assets/slides_hd/w10_11_p001.jpg",
          title: "封面：基于深度学习的目标检测",
          level: "skip",
          explainHtml: R`<p>第十、十一周课程封面，主题为基于深度学习的目标检测（英文应为 Object Detection，原课件误拼为 Objection Detection）。正式进入目标检测核心模块。</p>`
        },
        {
          id: "w10_11-p002",
          pageLabel: "p.2",
          pdfPage: 2,
          src: "assets/slides_hd/w10_11_p002.jpg",
          title: "本专题提纲：R-CNN、YOLO 与 Transformer 三大阵营",
          level: "brief",
          explainHtml: R`<p>全章围绕深度学习目标检测的三条主干展开：</p>
          <ul>
            <li><strong>两阶段检测（本单元 p.1–56）</strong>：从传统滑窗过渡到 R-CNN → Fast R-CNN → Faster R-CNN → Mask R-CNN，一步步消灭重复卷积与外部候选瓶颈；</li>
            <li><strong>单阶段检测（下半单元 p.57–78）</strong>：YOLOv1–v3 追求“只看一次”的实时速度，再到 YOLO-World、YOLOE 打破固定类别词表限制；</li>
            <li><strong>集合预测检测（下半单元 p.80–85）</strong>：DETR 用 Transformer 与二分图一对一匹配彻底扔掉锚框和 NMS。</li>
          </ul>`
        },
        {
          id: "w10_11-p003",
          pageLabel: "p.3",
          pdfPage: 3,
          src: "assets/slides_hd/w10_11_p003.jpg",
          title: "回顾：图像分类 vs 目标检测",
          level: "normal",
          explainHtml: R`<p>对照下方两张图，一句话划清两类任务的界限：</p>
          <ul>
            <li><strong>图像分类（左图）</strong>：只给整张图打一个全局标签（<code>CAT</code>），不管目标有几个、躲在画面哪个角落；</li>
            <li><strong>目标检测（右图）</strong>：同一画面里同时出现猫、狗、鸭子，模型必须回答<strong>「有几个物体、各是什么类别、各自精准框在哪里」</strong>——即<strong>分类 + 定位</strong>的联合问题，且单图目标数量不固定。</li>
          </ul>`,
          teacher: [
            {
              time: "2026-11-27 53:25–56:00",
              text: R`老师用多动物同框图强调：分类只输出整图标签，检测要为画面中每个实例同时输出类别标签、边界框位置与置信分数。`
            }
          ]
        },
        {
          id: "w10_11-p004",
          pageLabel: "p.4",
          pdfPage: 4,
          src: "assets/slides_hd/w10_11_p004.jpg",
          title: "深度学习之前：滑动窗口与 DPM",
          level: "normal",
          explainHtml: R`<p>深度网络普及前，目标检测主要靠<strong>「暴力滑窗 + 手工特征」</strong>：</p>
          <ul>
            <li><strong>滑动窗口（左）</strong>：拿不同尺寸和长宽比的矩形窗扫遍整幅图像的每个位置，把每个子窗口送进分类器打分；</li>
            <li><strong>可变形部件模型 DPM（右）</strong>：基于 <strong>HOG（方向梯度直方图）</strong>特征，把人、瓶子等物体拆成“整体根模板 + 若干可微调相对位置的部件模板”，用来应对姿态变化和局部形变。</li>
          </ul>
          <p><strong>核心痛点</strong>：位置和尺度组合动辄几十万个窗口，逐窗打分慢得惊人；而且 HOG 等手工特征在复杂光照、遮挡和多类别场景下表达力捉襟见肘。</p>`
        },
        {
          id: "w10_11-p005",
          pageLabel: "p.5",
          pdfPage: 5,
          src: "assets/slides_hd/w10_11_p005.jpg",
          title: "回顾：Viola–Jones 人脸检测器四大绝招",
          level: "normal",
          explainHtml: R`<p>传统视觉里把滑窗做到实时速度的里程碑，靠四个环环相扣的设计省出算力：</p>
          <ol>
            <li><strong>Haar 矩形特征</strong>：用相邻黑白矩形块的像素和之差，刻画眉眼暗、鼻梁亮这类人脸固有明暗对比；</li>
            <li><strong>积分图（Integral Image）</strong>：预计算前缀和后，任意大小矩形区域的像素和只需常数次加减就能秒算；</li>
            <li><strong>Boosting（AdaBoost）特征选择</strong>：从十几万个 Haar 特征里只挑出最关键的弱分类器，加权组合成强分类器；</li>
            <li><strong>注意力级联（Cascade）</strong>：把分类器串成关卡，前几关极简计算就能瞬间淘汰绝大部分明显不是人脸的背景窗，把重计算留给极少数疑似区域。</li>
          </ol>
          <p>它对正面人脸效果极佳，但一旦推广到通用多类物体（角度、尺度、背景千变万化），手工模板就彻底不够用了。</p>`
        },
        {
          id: "w10_11-p006",
          pageLabel: "p.6",
          pdfPage: 6,
          src: "assets/slides_hd/w10_11_p006.jpg",
          title: "深度学习目标检测全景发展时间线",
          level: "normal",
          explainHtml: R`<p>这张全景路线图把近十余年深度目标检测清晰分成三条演进主线：</p>
          <ul>
            <li><strong>上路紫色 · 两阶段（Two-stage）</strong>：2014 R-CNN → SPP-Net → Fast R-CNN → Faster R-CNN → FPN → Mask R-CNN 等。核心逻辑是“先提候选区域，再精分与修框”，通常精度占优；</li>
            <li><strong>中路蓝绿 · 单阶段（One-stage）</strong>：2015 YOLO、SSD 起步，历经 YOLOv2/v3、RetinaNet、YOLOv4–v8，一直演化到 2024 YOLOv11 与 2025 YOLO-e。省去独立候选阶段一步回归，主打高速实时；</li>
            <li><strong>下路红线 · Transformer 与基础模型</strong>：2020 DETR 开启无锚框、无 NMS 的集合预测时代，2023 SAM 与视觉—语言基础模型把检测推向任意词表、通用感知。</li>
          </ul>`
        },
        {
          id: "w10_11-p007",
          pageLabel: "p.7",
          pdfPage: 7,
          src: "assets/slides_hd/w10_11_p007.jpg",
          title: "课堂演示视频占位页：YOLO 等检测效果对比",
          level: "skip",
          explainHtml: R`<p>课堂现场播放的检测效果视频截帧（对比 YOLO COCO、SSD MobileNet、Faster R-CNN 的实时框选速度与流畅度），无独立考点，快速略过即可。</p>`
        },
        {
          id: "w10_11-p008",
          pageLabel: "p.8",
          pdfPage: 8,
          src: "assets/slides_hd/w10_11_p008.jpg",
          title: "R-CNN 登场：把 CNN 引入目标检测的第一枪",
          level: "normal",
          explainHtml: R`<p>R-CNN（Regions with CNN features，2013 年 11 月提出）是深度目标检测的开山鼻祖。既然直接暴力滑窗太多太慢、拿整图喂 CNN 又不知道框在哪，它的破局办法很直白——拆成<strong>两阶段</strong>：</p>
          <ol>
            <li><strong>第一阶段（找可能位置）</strong>：用外部算法<strong>选择性搜索（Selective Search）</strong>先从图像中圈出约 2000 个可能含物体的感兴趣区域（RoI）；</li>
            <li><strong>第二阶段（判类别 + 修框）</strong>：用 CNN 提取每个 RoI 的深度特征，再交给 <strong>SVM 分类器</strong>判断里面到底是什么物体（还是纯背景）。</li>
          </ol>`
        },
        {
          id: "w10_11-p009",
          pageLabel: "p.9",
          pdfPage: 9,
          src: "assets/slides_hd/w10_11_p009.jpg",
          title: "R-CNN 四步完整流水线",
          level: "normal",
          explainHtml: R`<p>对着下方经典流程图把 R-CNN 的四个执行步骤串起来：</p>
          <ol>
            <li><strong>Input image</strong>：输入原始图像；</li>
            <li><strong>Extract region proposals (~2k)</strong>：用选择性搜索提取约 2000 个类别无关的候选区域；</li>
            <li><strong>Compute CNN features</strong>：把每个候选框裁出、强制缩放（warped region）成统一尺寸，<strong>逐个</strong>送进 CNN 提取特征向量；</li>
            <li><strong>Classify regions</strong>：用每类一个的二分类 SVM 打分（图中 <code>aeroplane? no</code>、<code>person? yes</code>、<code>tvmonitor? no</code>），并配套边界框回归器微调坐标。</li>
          </ol>`,
          noteHtml: R`<p>注意候选区域阶段只回答“这里像不像一个物体”，<strong>本身不给具体类别</strong>；正因为第 3 步要对约 2000 个互相大面积重叠的框各自从头跑一遍 CNN，为后面 R-CNN 极慢的推理速度埋下了伏笔。</p>`
        },
        {
          id: "w10_11-p010",
          pageLabel: "p.10",
          pdfPage: 10,
          src: "assets/slides_hd/w10_11_p010.jpg",
          title: "候选区域为什么要做多尺度层次聚类",
          level: "normal",
          explainHtml: R`<p>观察右图从左到右的变化：初始碎块在合并过程中越变越大——上排先聚出碗里的食物、再聚出整只碗、最后合并成整个桌面；下排先聚出单只羊、再聚成整群羊。</p>
          <p>真实图像中不仅物体有大有小、朝向各异，还经常存在<strong>层次嵌套关系</strong>（例如人拿着杯子、汽车停在道路上）。只在单一尺度上分割必然顾此失彼，因此必须采用<strong>自底向上的多尺度层次聚类</strong>，把不同合并阶段的区域全部保留下来，才能一网打尽大、中、小各类目标。</p>`
        },
        {
          id: "w10_11-p011",
          pageLabel: "p.11",
          pdfPage: 11,
          src: "assets/slides_hd/w10_11_p011.jpg",
          title: "选择性搜索（Selective Search）目标与高召回率要求",
          level: "normal",
          explainHtml: R`<p>选择性搜索是两阶段检测的第一道关卡，它用约 2000 个高质量候选框取代几十万个暴力滑窗，设计目标只有两个字：<strong>快</strong>和<strong>召回率高</strong>：</p>
          $$\text{Recall} = \frac{\text{TP}}{\text{TP} + \text{FN}}$$
          <p><strong>为什么候选生成阶段最看重召回率（宁可多提，绝少漏提）？</strong>因为后续的 CNN 和 SVM 只会在候选框内部做识别。哪怕分类器再强，<strong>只要某个真实物体在这一步没有任何一个高重合度的候选框盖住它，它在后面就彻底没机会被找回来了</strong>。</p>
          <p>为了保证覆盖多样物体，它综合<strong>颜色、纹理、大小、填充</strong>四种相似度对相似相邻区域进行层次分组。</p>`,
          teacher: [
            {
              time: "2026-11-27 69:35–72:25",
              text: R`老师强调候选阶段的评价核心是候选召回率：候选框允许混进大量背景（留给后段筛掉），但不能漏掉真实物体。`
            }
          ]
        },
        {
          id: "w10_11-p012",
          pageLabel: "p.12",
          pdfPage: 12,
          src: "assets/slides_hd/w10_11_p012.jpg",
          title: "选择性搜索步骤 1：初始细分割（为什么必须先分细？）",
          level: "key",
          reviewBasis: "11/27 72:25–94:49：选择性搜索、框回归、RoI 池化、RPN 及结构演变。",
          explainHtml: R`<p><strong>步骤 1</strong>：采用 Felzenszwalb 等人提出的基于图的分割算法，把原图过分割（over-segmentation）成密密麻麻的小区域（如图右花花绿绿的超像素块）。</p>
          <p><strong>核心思考（必懂）：为什么一开始非要切得这么碎，而不是直接切成几个大块？</strong></p>
          <p>因为选择性搜索的后续步骤<strong>只做“合并”、绝不做“拆分”</strong>！如果第一步就把人物衣服和身后的背景墙错误地划进了同一块，后面的所有合并迭代都永远无法再沿正确边缘把它们拆开，真实物体轮廓就彻底毁了。只有起点足够细碎，真实边界才会被保留在碎块缝隙里。</p>`,
          teacher: [
            {
              time: "2026-11-27 72:25–75:55",
              text: R`课堂重点提问“为什么最初要分得细”：后续只能不断合并相邻小块，初始若把前景与背景合在一块，后面永远拆不开。`
            }
          ]
        },
        {
          id: "w10_11-p013",
          pageLabel: "p.13",
          pdfPage: 13,
          src: "assets/slides_hd/w10_11_p013.jpg",
          title: "选择性搜索步骤 2：贪婪递归合并",
          level: "normal",
          explainHtml: R`<p><strong>步骤 2</strong>：以步骤 1 的细碎区域集合为起点，用<strong>贪婪算法（Greedy Algorithm）</strong>自底向上反复合并相邻区域：</p>
          <ol>
            <li>计算集合中所有<strong>相邻</strong>区域对的综合相似度，挑出<strong>最相似</strong>的一对 $(r_i, r_j)$；</li>
            <li>将 $r_i$ 与 $r_j$ 合并成一个更大的新区域 $r_t$，从相似度表里删去旧邻接项，只计算新区域 $r_t$ 与其新邻居的相似度；</li>
            <li>重复上述步骤不断迭代，直到整幅图像最终合成一个完整区域。</li>
          </ol>
          <p>看页底四张演进图：从最左侧原图和细碎的 Initial Segmentation，经若干轮合并后，电视机、人物躯干与背景墙的大块轮廓逐步浮现。</p>`
        },
        {
          id: "w10_11-p014",
          pageLabel: "p.14",
          pdfPage: 14,
          src: "assets/slides_hd/w10_11_p014.jpg",
          title: "选择性搜索步骤 3：全层次提取候选物体位置",
          level: "normal",
          explainHtml: R`<p><strong>步骤 3</strong>：把步骤 2 在<strong>每一轮合并过程中出现过的所有区域</strong>（而不仅仅是最后剩下的几个大块）全部取其最小外接矩形，汇总输出为候选物体边界框集合。</p>
          <p>对照上下两排示意图：左侧早期迭代产出大量局部小框，中间迭代框出电视机、人物主体，右侧后期迭代产出涵盖大片场景的大框——如此天然得到覆盖小、中、大多种尺度的约 2000 个候选框。</p>`
        },
        {
          id: "w10_11-p015",
          pageLabel: "p.15",
          pdfPage: 15,
          src: "assets/slides_hd/w10_11_p015.jpg",
          title: "相似性度量（1）：颜色相似度（75 维直方图交集）",
          level: "brief",
          explainHtml: R`<p>如何量化两个相邻区域“有多像”？第一个维度是<strong>颜色相似性</strong>：</p>
          <ul>
            <li>对每个区域分别在 R、G、B 三个颜色通道上统计直方图，每通道划分 <strong>25 个区间（bin）</strong>，拼接得到 $25 \times 3 = 75$ 维颜色特征向量（$n=75$）；</li>
            <li>对这 75 维直方图向量做 <strong>$L_1$ 归一化</strong>（使各分量非负且总和为 1，消除两个区域面积大小不同带来的计数差异）；</li>
            <li>用<strong>直方图交集</strong>计算相似度：</li>
          </ul>
          $$S_{\text{color}}(r_i, r_j) = \sum_{k=1}^{n} \min(c_i^k, c_j^k)$$
          <p><strong>直觉理解</strong>：逐个区间取两区域分布的较小值再求和，相当于求两张颜色直方图的“重叠面积”。颜色分布越接近，重叠越大，得分越接近 $1$；完全无交集则为 $0$。</p>`
        },
        {
          id: "w10_11-p016",
          pageLabel: "p.16",
          pdfPage: 16,
          src: "assets/slides_hd/w10_11_p016.jpg",
          title: "相似性度量（2）：纹理相似度（240 维高斯导数直方图）",
          level: "brief",
          explainHtml: R`<p>颜色相近未必是同一个物体（比如灰色水泥墙和灰色柏油路），因此引入第二个维度——<strong>纹理相似性</strong>：</p>
          <ul>
            <li>对图像在 <strong>8 个方向</strong>上计算高斯导数响应（捕捉边缘与局部纹路，类似右下角浮雕状梯度图）；</li>
            <li>对每个方向、每个颜色通道（R/G/B）提取含 <strong>10 个区间</strong>的直方图，拼成一个 $10 \times 8 \times 3 = 240$ 维的纹理特征向量，同样做 $L_1$ 归一化；</li>
            <li>沿用直方图交集公式度量相似度：</li>
          </ul>
          $$S_{\text{texture}}(r_i, r_j) = \sum_{k=1}^{n} \min(t_i^k, t_j^k)$$
          <p>两块区域的局部纹路统计越接近（例如同属猫毛区域），逐箱取小值后的求和得分越高。</p>`
        },
        {
          id: "w10_11-p017",
          pageLabel: "p.17",
          pdfPage: 17,
          src: "assets/slides_hd/w10_11_p017.jpg",
          title: "相似性度量（3）：大小相似度（防止大区域滚雪球吞并）",
          level: "brief",
          explainHtml: R`<p>第三个维度是<strong>大小相似性</strong>，公式定义为：</p>
          $$S_{\text{size}}(r_i, r_j) = 1 - \frac{\text{size}(r_i) + \text{size}(r_j)}{\text{size}(\text{Img})}$$
          <p>其中 $\text{size}(r_i)$、$\text{size}(r_j)$ 和 $\text{size}(\text{Img})$ 分别是两区域及整幅图像的像素面积。</p>
          <p><strong>为什么要专门加这一项？</strong>看公式一眼就懂：两块区域面积之和越小，减去的部分越小，得分就越接近 $1$——它<strong>强制让较小的区域优先合并</strong>。如果没有这个约束，某个较早变大的区域会像滚雪球一样不断吞并周边碎块，导致多尺度候选框全都扎堆在那一处局部，图像其余位置反而长不出中等尺度的候选框。</p>`
        },
        {
          id: "w10_11-p018",
          pageLabel: "p.18",
          pdfPage: 18,
          src: "assets/slides_hd/w10_11_p018.jpg",
          title: "相似性度量（4）：填充相似度（衡量两块拼得有多严实）",
          level: "brief",
          explainHtml: R`<p>第四个维度是<strong>填充相似性（契合度）</strong>，公式定义为：</p>
          $$\text{fill}(r_i, r_j) = 1 - \frac{\text{size}(\text{BB}_{ij}) - \text{size}(r_i) - \text{size}(r_j)}{\text{size}(\text{Img})}$$
          <p>其中 $\text{BB}_{ij}$ 是同时包住 $r_i$ 与 $r_j$ 的最小外接边界框。分子 $\text{size}(\text{BB}_{ij}) - \text{size}(r_i) - \text{size}(r_j)$ 正是<strong>共同外接矩形内未被两区域占满的“空隙面积”</strong>。</p>
          <p>对照右下两张图瞬间理解：左图 $r_1$ 和 $r_2$ 彼此分离，红色外框中间空出大片空白，分子大 → 得分低（不该合并）；右图蓝色弧形 $r_1$ 紧紧包住黄色 $r_2$，几乎把红框塞得严丝合缝，空隙极小 → 得分高（强烈鼓励合并）。</p>`,
          noteHtml: R`<p><strong>四大相似度速览（了解区分即可）：</strong></p>
          <table>
            <thead><tr><th>相似度</th><th>计算核心</th><th>直觉倾向</th></tr></thead>
            <tbody>
              <tr><td>颜色 $S_{\text{color}}$</td><td>RGB 各 25 箱共 75 维 $L_1$ 归一化直方图交集</td><td>色调分布重合越高越先合</td></tr>
              <tr><td>纹理 $S_{\text{texture}}$</td><td>8 高斯导数 × 10 箱 × 3 通道共 240 维直方图交集</td><td>局部纹路质感越接近越先合</td></tr>
              <tr><td>大小 $S_{\text{size}}$</td><td>$1-(\text{size}(r_i)+\text{size}(r_j))/\text{size}(\text{Img})$</td><td>优先合并小区域，防大区滚雪球吞并</td></tr>
              <tr><td>填充 $\text{fill}$</td><td>$1-(\text{size}(\text{BB}_{ij})-\text{size}(r_i)-\text{size}(r_j))/\text{size}(\text{Img})$</td><td>共同外接框里空隙越小越先合</td></tr>
            </tbody>
          </table>
          <p>注意区分「大小」与「填充」：两块很小的区域若相隔较远或拼出很大空隙，大小分虽高但填充分很低，四项加权后才能选出既像又紧密契合的相邻区域。</p>`
        },
        {
          id: "w10_11-p019",
          pageLabel: "p.19",
          pdfPage: 19,
          src: "assets/slides_hd/w10_11_p019.jpg",
          title: "R-CNN：候选区域裁剪与强制缩放（Warp）",
          level: "normal",
          explainHtml: R`<p>拿到选择性搜索给出的约 2000 个候选框后，R-CNN 把每个候选区域从原图里逐个裁剪成小图，再<strong>强制缩放（warp）</strong>到后端分类 CNN 要求的固定输入尺寸（如 AlexNet 的 $227\times 227$）。</p>
          <p>这一步暗藏两个缺陷：一是不同长宽比的框强行拉成正方形会产生几何形变；二是 2000 个框在原图上高度重叠，逐框单独裁图送进 CNN 意味着<strong>同一块像素要被重复卷积计算几十上百遍</strong>。</p>`
        },
        {
          id: "w10_11-p020",
          pageLabel: "p.20",
          pdfPage: 20,
          src: "assets/slides_hd/w10_11_p020.jpg",
          title: "R-CNN：CNN 特征提取与边界框定位提问",
          level: "normal",
          explainHtml: R`<p>裁剪缩放后的小图送入任意在 ImageNet 上预训练好的分类 CNN（如 AlexNet、VGGNet），用检测数据微调后抽取高维语义特征向量。</p>
          <p>页底顺势引出关键衔接问题：<strong>分类标签只能教会网络“框里是什么”，但选择性搜索粗略圈出来的候选框往往偏了几个像素或偏大偏小，怎么把边框调准？</strong>答案就是下一页的<strong>边界框回归</strong>。</p>`
        },
        {
          id: "w10_11-p021",
          pageLabel: "p.21",
          pdfPage: 21,
          src: "assets/slides_hd/w10_11_p021.jpg",
          title: "R-CNN：边界框回归编解码公式与回归损失",
          level: "key",
          reviewBasis: "11/27 72:25–94:49：选择性搜索、框回归、RoI 池化、RPN 及结构演变。",
          explainHtml: R`<p>为修正候选框的定位误差，把框统一写成<strong>「中心坐标 + 正宽高」</strong>形式：预测候选框 $p=(p_x,p_y,p_w,p_h)$，真实标注框 $g=(g_x,g_y,g_w,g_h)$。边界框回归并不直接拟合像素坐标，而是学习<strong>相对候选框的归一化偏移与对数缩放</strong>：</p>
          <p><strong>1. 编码（训练时的回归目标 $t$）：</strong></p>
          $$t_x = \frac{g_x - p_x}{p_w},\qquad t_y = \frac{g_y - p_y}{p_h},\qquad t_w = \log\!\left(\frac{g_w}{p_w}\right),\qquad t_h = \log\!\left(\frac{g_h}{p_h}\right)$$
          <p><strong>2. 解码（推理时用回归器输出 $d_i(P)$ 校正候选框得到 $\hat{G}$）：</strong></p>
          $$G_x = p_w d_x(P) + p_x,\qquad G_y = p_h d_y(P) + p_y,\qquad G_w = p_w \exp(d_w(P)),\qquad G_h = p_h \exp(d_h(P))$$
          <p><strong>3. 回归损失（带 $L_2$ 权重衰减的最小二乘损失）：</strong></p>
          $$\mathcal{L}_{\text{reg}} = \sum_{i\in\{x,y,w,h\}} \bigl(t_i - d_i(P)\bigr)^2 + \alpha \|w\|_2^2$$
          <p><strong>为什么非要这么编解码？记住两条底层原因：</strong></p>
          <ul>
            <li><strong>尺度不变性</strong>：中心平移量除以自身宽高 $p_w, p_h$，宽高取比值 $g_w/p_w$。大卡车偏 10 像素无关痛痒，远处小行人偏 10 像素就脱框了，归一化后大小目标落在同一数值尺度，网络更好收敛；</li>
            <li><strong>宽高恒正约束</strong>：对宽高比取自然对数后，模型输出的 $d_w(P), d_h(P)$ 可以取任意正负实数，解码时取 $\exp(\cdot)$ <strong>天然保证校正后的宽、高严格大于 0</strong>，不会冒出负宽高！</li>
          </ul>`,
          noteHtml: R`<p><strong>手算代入演算（坐标与计算步骤）：</strong>设候选框 $p=(50,40,20,10)$，真实框 $g=(54,38,30,10)$。编码目标为：$t_x=(54-50)/20=0.2$，$t_y=(38-40)/10=-0.2$，$t_w=\ln(30/20)=\ln 1.5$，$t_h=\ln(10/10)=0$。推理时若回归器准确输出 $d=t$，解码反解得 $G_x=20\times 0.2+50=54$，$G_y=10\times(-0.2)+40=38$，$G_w=20e^{\ln 1.5}=30$，$G_h=10e^0=10$，精准对齐真实框！<strong>提醒：</strong>做题前务必看清题目给的是「中心+宽高」还是「左上+右下」坐标，若是后者先转换再套公式。</p>`,
          teacher: [
            {
              time: "2026-11-27 82:00",
              text: R`老师板书并核对按候选框宽高归一化的平移项与宽高比对数项，提醒运算前先确认框坐标表示且宽高为正。`
            }
          ],
          quizIds: ["q-w10-bbox"]
        },
        {
          id: "w10_11-p022",
          pageLabel: "p.22",
          pdfPage: 22,
          src: "assets/slides_hd/w10_11_p022.jpg",
          title: "R-CNN：每类独立的线性 SVM 与 IoU 正负判定",
          level: "normal",
          explainHtml: R`<p>特征提取完成后，R-CNN 为数据集里的<strong>每一个类别单独训练一个二分类线性 SVM</strong>（例如 20 类物体就训 20 个 SVM）。训练时把该类真实标注框当作正样本，把与真实框重合度很低的候选框当作负样本。</p>
          <p>看右下角小猫示意图：检测任务用 <strong>IoU（交并比）阈值</strong>衡量框定得准不准。当阈值设为 $0.5$ 时，左侧绿/红框重合度仅 $\text{IoU}=0.3 &lt; 0.5$，判为假阳性（FP）；右侧 $\text{IoU}=0.7 \ge 0.5$，判为真阳性（TP）。</p>`
        },
        {
          id: "w10_11-p023",
          pageLabel: "p.23",
          pdfPage: 23,
          src: "assets/slides_hd/w10_11_p023.jpg",
          title: "R-CNN 完整流程小结",
          level: "normal",
          explainHtml: R`<p>用左图黑底结构把 R-CNN 全链条打包收尾：输入原图 → 选择性搜索产出约 2000 个候选区域（RoI）→ 裁剪缩放后<strong>逐一送入 ConvNet</strong> → 对每个候选框的特征分别执行 SVM 分类与边界框回归。</p>
          <p>盯住图中央那三个并列画出的 <code>ConvNet</code> 立方体——同一张图的 2000 个框要重复跑 2000 遍卷积，这就是它慢到怀疑人生的根源。</p>`
        },
        {
          id: "w10_11-p024",
          pageLabel: "p.24",
          pdfPage: 24,
          src: "assets/slides_hd/w10_11_p024.jpg",
          title: "R-CNN 性能与检测评价指标（精确率、IoU、mAP）",
          level: "brief",
          explainHtml: R`<p>在 ILSVRC2013 检测测试集上，R-CNN 以 <strong>$31.4\%$ mAP</strong> 显著甩开第二名 OverFeat（$24.3\%$），正式确立深度学习在目标检测中的霸主地位。</p>
          <p>理解右侧三项检测评价指标：</p>
          <ul>
            <li><strong>交并比</strong>：$\text{IoU} = \dfrac{\text{Area of Overlap}}{\text{Area of Union}}$，刻画预测框与真实框的重合程度；</li>
            <li><strong>精确率</strong>：$\text{Precision} = \dfrac{\text{TP}}{\text{TP}+\text{FP}}$，回答“检出来的框里有多少是真的”；</li>
            <li><strong>平均精度均值（mAP）</strong>：先综合单个类别在不同置信度阈值下的 PR 曲线求出该类平均精度 $\text{AP}_i$，再对 $N$ 个类别取平均：$\text{mAP} = \dfrac{1}{N}\sum_{i=1}^{N}\text{AP}_i$。</li>
          </ul>`,
          noteHtml: R`<p>注意：仅凭某一个固定置信度阈值下的精确率推不出 AP；AP 衡量的是扫过全部置信度阈值时 Precision–Recall 的综合表现。</p>`
        },
        {
          id: "w10_11-p025",
          pageLabel: "p.25",
          pdfPage: 25,
          src: "assets/slides_hd/w10_11_p025.jpg",
          title: "趋势过渡：PASCAL VOC 历年 mAP 跃升曲线",
          level: "skip",
          explainHtml: R`<p>展示 PASCAL VOC 2006–2016 年的 mAP 走势：2010–2012 年传统方法停滞不前，2013 年 R-CNNv1 落地后精度直线拉升。背景过渡图，略看即可。</p>`
        },
        {
          id: "w10_11-p026",
          pageLabel: "p.26",
          pdfPage: 26,
          src: "assets/slides_hd/w10_11_p026.jpg",
          title: "过渡提问：R-CNN 有哪些局限？",
          level: "skip",
          explainHtml: R`<p>课堂停顿提问页，引导先自己总结 R-CNN 的缺陷，再看下两页系统归纳。</p>`
        },
        {
          id: "w10_11-p027",
          pageLabel: "p.27",
          pdfPage: 27,
          src: "assets/slides_hd/w10_11_p027.jpg",
          title: "R-CNN 的三大硬伤：割裂训练、训练慢、推理慢",
          level: "normal",
          explainHtml: R`<p>R-CNN 虽然拉高了精度，但在工程和架构上存在三个致命硬伤，直接催生了下一代 Fast R-CNN：</p>
          <ol>
            <li><strong>多阶段割裂训练、损失各算各的</strong>：
              <ul>
                <li>阶段一：用 Softmax（对数损失）微调 CNN 特征提取器；</li>
                <li>阶段二：把所有候选框提取的特征全部存到硬盘，单独训练每类的线性 SVM（合页损失）；</li>
                <li>阶段三：单独训练边界框回归器（最小二乘损失）。</li>
              </ul>
              这样不仅流程繁琐，而且后两步的误差梯度<strong>无法反向传回 CNN</strong>，特征与检测任务没有真正协同优化；
            </li>
            <li><strong>训练缓慢且空间开销巨大</strong>：完整训练耗时约 <strong>84 小时</strong>，海量候选框特征落盘占用极大磁盘与内存空间；</li>
            <li><strong>推理检测极慢</strong>：以 VGG16 为骨干时，每张图要跑约 2000 遍卷积，测一张图竟需要 <strong>47 秒</strong>，完全不可能实时运行。</li>
          </ol>`
        },
        {
          id: "w10_11-p028",
          pageLabel: "p.28",
          pdfPage: 28,
          src: "assets/slides_hd/w10_11_p028.jpg",
          title: "R-CNN 局限定位图：死穴藏在哪两步",
          level: "normal",
          explainHtml: R`<p>把上一页的痛点直接标回 R-CNN 四步流程图上，进化方向一目了然：</p>
          <ul>
            <li><strong>卡点一（第 2–3 步逐框过 CNN）</strong>：约 2000 个重叠候选框重复做卷积 → <strong>难以实时运行、训练时间极长</strong>；</li>
            <li><strong>卡点二（第 4 步外挂独立 SVM）</strong>：分类器与骨干割裂 → <strong>无法进行端到端训练</strong>。</li>
          </ul>
          <p>牢记这两把手术刀：马上登场的 Fast R-CNN 先动刀干掉「重复卷积 + 独立 SVM」，紧接着 Faster R-CNN 再把「外部选择性搜索」彻底切掉！</p>`
        },
        {
          id: "w10_11-p029",
          pageLabel: "p.29",
          pdfPage: 29,
          src: "assets/slides_hd/w10_11_p029.jpg",
          title: "Fast R-CNN 总体架构：整图共享一次卷积",
          level: "normal",
          explainHtml: R`<p>Fast R-CNN 提出了一个极其聪明的翻转思路：<strong>既然 2000 个候选框都来自同一张原图，为什么要裁出来算 2000 遍卷积？直接把整张原图送进 Deep ConvNet 只算一遍！</strong></p>
          <p>对照右图数据流：原图一次通过卷积骨干产出整张<strong>共享卷积特征图（Conv feature map）</strong>；再把外部选择性搜索给的候选框坐标按比例投影到这张特征图上（RoI projection），经 <strong>RoI 池化层</strong>统一特征尺寸后送入全连接层，并行分出 <code>softmax</code> 分类头与 <code>bbox regressor</code> 回归头。</p>`
        },
        {
          id: "w10_11-p030",
          pageLabel: "p.30",
          pdfPage: 30,
          src: "assets/slides_hd/w10_11_p030.jpg",
          title: "Fast R-CNN 核心突破：共享特征图与 RoI 尺寸统一难题",
          level: "normal",
          explainHtml: R`<p>页底黑底对比图一针见血：左边 R-CNN 要跑 N 遍 ConvNet，右边 Fast R-CNN 标着醒目的红字 <strong><code>ConvNet (1 time)</code></strong>——整张图共享一次前向卷积，省掉了绝大部分重复计算！</p>
          <p><strong>随之而来的新挑战</strong>：投影到特征图上的不同 RoI 框大小各异、长宽比不一，但紧接其后的全连接层（FC）要求输入向量长度必须绝对固定，怎么办？</p>
          <p><strong>解法（RoI 池化）</strong>：不管投影进来的 RoI 有多大，一律按固定数量划分为 $H \times W$ 个子网格，在每个通道、每个子网格内分别做最大池化，统一输出 $C \times H \times W$ 的定长特征块，展平为 $CHW$ 维向量再喂给全连接层！</p>`
        },
        {
          id: "w10_11-p031",
          pageLabel: "p.31",
          pdfPage: 31,
          src: "assets/slides_hd/w10_11_p031.jpg",
          title: "Fast R-CNN：单阶段多任务联合训练（Softmax + 回归双头）",
          level: "normal",
          explainHtml: R`<p>除了共享卷积提速，Fast R-CNN 还顺手干掉了 R-CNN 烦人的外挂 SVM 与硬盘特征缓存：</p>
          <ul>
            <li>全连接层提炼出每个候选区域的定长表征后，直接并行接出两个可微输出头；</li>
            <li><strong>分类头</strong>：接线性层 + <strong>Softmax</strong>，直接预测 $K$ 个物体类别 + $1$ 个背景类的概率分布（对数损失 Log loss）；</li>
            <li><strong>回归头</strong>：接线性回归层，预测精修后的边界框偏移量（Smooth $L_1$ 损失）。</li>
          </ul>
          <p>两项损失相加构成<strong>多任务损失（Multi-task loss）</strong>，从 ConvNet 到双头全部包进图中的 <code>Trainable</code> 括号，一次反向传播联合更新全部参数！</p>`
        },
        {
          id: "w10_11-p032",
          pageLabel: "p.32",
          pdfPage: 32,
          src: "assets/slides_hd/w10_11_p032.jpg",
          title: "RoI 池化层：位置与定长输出机制",
          level: "normal",
          explainHtml: R`<p>结合示意图把 RoI 池化层放进网络拓扑里看清楚：</p>
          <ol>
            <li>高分辨率原图（如 $3\times 800\times 600$）连同候选框一起进来，原图先经过骨干的卷积与池化，输出整图特征图（$C\times H\times W$）；</li>
            <li>将原图上的候选框按网络总下采样比例（步幅）投影到特征图上，框出对应那一块局部特征；</li>
            <li><strong>把原本网络的最后一个最大池化层替换为 RoI 池化层</strong>：在投影区域内部划出固定 $h\times w$ 个网格（例如 $7\times 7$），每格、每通道独立做 Max Pooling，得到严格固定维度的 $C\times h\times w$ 特征送往全连接层。</li>
          </ol>
          <p><strong>一句话抓本质</strong>：常规池化固定的是“窗口大小”，输出尺寸随输入变；<strong>RoI 池化固定的是“输出格数 $h\times w$”</strong>，网格步长自适应伸缩，从而把任意尺寸的候选框统统压成同一长度！</p>`
        },
        {
          id: "w10_11-p033",
          pageLabel: "p.33",
          pdfPage: 33,
          src: "assets/slides_hd/w10_11_p033.jpg",
          title: "RoI 池化层手算图解：$8\times 8$ 特征图投影与分格取最大",
          level: "key",
          reviewBasis: "11/27 72:25–94:49：选择性搜索、框回归、RoI 池化、RPN 及结构演变。",
          explainHtml: R`<p>盯着图中 $8\times 8$ 单通道特征图，把 RoI 池化的具体操作走一遍：</p>
          <ol>
            <li><strong>坐标投影</strong>：把原图候选框坐标按卷积骨干步幅缩小并取整，映射到特征图上得到一块局部区域（图中右下角被黑框圈出的 $5\times 7$ 彩色子区域）；</li>
            <li><strong>划分为固定网格</strong>：若要求输出 $2\times 2$ 网格，就把 $5$ 行粗略划成 $2$ 行与 $3$ 行（$5/2$ 向下取整为 $2$，余数归后一块），把 $7$ 列划成 $3$ 列与 $4$ 列，得到图中四个不同颜色的子格；</li>
            <li><strong>逐格取最大值</strong>：每个颜色块内只取最大数值作为该格输出，最终输出一个 $2\times 2$ 矩阵。换任何一个更大或更小的 RoI，照样稳稳吐出 $2\times 2$！</li>
          </ol>`,
          noteHtml: R`<p><strong>给后面 Mask R-CNN 埋个伏笔：</strong>注意第 1 步投影坐标取整、第 2 步不整除强行向下取整，会引入<strong>两次量化错位误差</strong>。对画矩形检测框影响不大，但要做像素级精确抠图（实例分割）就会边缘偏移——后来 Mask R-CNN 正是用不做取整、改用双线性插值的 <strong>RoIAlign</strong> 解决了这个隐患。</p>`,
          teacher: [
            {
              time: "2026-11-27 88:20–91:00",
              text: R`老师强调 RoI 池化固定的是输出的网格数 $H\times W$，整图共享卷积省去了 2000 遍骨干计算，但仍要逐个候选框读取并池化其 RoI 特征。`
            }
          ]
        },
        {
          id: "w10_11-p034",
          pageLabel: "p.34",
          pdfPage: 34,
          src: "assets/slides_hd/w10_11_p034.jpg",
          title: "Softmax 层：将输出打分转为类别概率",
          level: "normal",
          explainHtml: R`<p>复习 Softmax 变换公式：</p>
          $$f_i(x) = \frac{\exp(x_i)}{\sum_j \exp(x_j)}$$
          <p>它将输出层任意实数得分（如图中 <code>5.0, 2.5, 0.5</code>）归一化为非负且总和为 $1$ 的概率分布（<code>0.9, 0.1, 0.0</code>）。Fast R-CNN 直接用可微的 Softmax 取代 R-CNN 外挂的多个独立 SVM，不仅支持端到端反向传播联合训练，而且各类之间存在竞争归一化，实测检测精度还略高于 SVM。</p>`
        },
        {
          id: "w10_11-p035",
          pageLabel: "p.35",
          pdfPage: 35,
          src: "assets/slides_hd/w10_11_p035.jpg",
          title: "Fast R-CNN 速度实测：快了近 10 倍，但暴露新瓶颈",
          level: "brief",
          explainHtml: R`<p>看两张柱状图里的关键数字对比：</p>
          <ul>
            <li><strong>训练时间（左图）</strong>：R-CNN 84 小时 → SPP-Net 25.5 小时 → Fast R-CNN 降至 <strong>8.75 小时</strong>（提速近 10 倍）；</li>
            <li><strong>测试时间（右图，重点看蓝条与红条的悬殊差距！）</strong>：不算候选框生成（红条）时，Fast R-CNN 神经网络本体只要 <strong>0.32 秒/图</strong>；但一旦算上外部候选框生成（蓝条），立刻反弹到 <strong>2.3 秒/图</strong>！</li>
          </ul>
          <p>神经网络已经跑得飞快，结果 <strong>85% 以上的时间全卡在了选择性搜索上</strong>。</p>`
        },
        {
          id: "w10_11-p036",
          pageLabel: "p.36",
          pdfPage: 36,
          src: "assets/slides_hd/w10_11_p036.jpg",
          title: "过渡提问：Fast R-CNN 还差哪一步？",
          level: "skip",
          explainHtml: R`<p>课堂停顿提问页，顺着上一页 0.32 秒 vs 2.3 秒的反差，引出 Fast R-CNN 最后一块速度短板。</p>`
        },
        {
          id: "w10_11-p037",
          pageLabel: "p.37",
          pdfPage: 37,
          src: "assets/slides_hd/w10_11_p037.jpg",
          title: "Fast R-CNN 的最后瓶颈：外部选择性搜索",
          level: "normal",
          explainHtml: R`<p>Fast R-CNN 通过整图共享卷积解决了「2000 遍 CNN」的大坑，但它的候选区域依然靠跑在 CPU 上的<strong>选择性搜索</strong>单独生成，每张图白白耗掉约 2 秒，成为测试阶段最显眼的木桶短板，而且网络依然没有实现从原图到结果的全链路端到端。</p>
          <p>页面底部红字直接抛出终极问题：<strong>如何彻底去除或替换掉选择性搜索？</strong>——答案就是让神经网络自己在共享特征图上长出候选框，即 Faster R-CNN 的 RPN！</p>`,
          teacher: [
            {
              time: "2026-11-27 92:10",
              text: R`老师停在这一页点明：Fast R-CNN 已经很快，但外部选择性搜索依旧耗时，下一步的核心就是把候选框生成也搬进神经网络里。`
            }
          ]
        },
        {
          id: "w10_11-p038",
          pageLabel: "p.38",
          pdfPage: 38,
          src: "assets/slides_hd/w10_11_p038.jpg",
          title: "Faster R-CNN 破局：用 RPN 取代外部选择性搜索",
          level: "normal",
          explainHtml: R`<p>左右对比两张架构图，Faster R-CNN 改动的部位精准到极点：</p>
          <ul>
            <li><strong>左图 Fast R-CNN</strong>：候选框（proposals）由图外独立的选择性搜索塞进来；</li>
            <li><strong>右图 Faster R-CNN</strong>：直接在骨干网络算出的 <code>feature maps</code> 上分支接出一个轻量全卷积子网——<strong>区域建议网络（Region Proposal Network, RPN）</strong>，直接由特征图预测候选框，再把这些候选框连同同一张特征图送入 RoI Pooling 与分类/回归头！</li>
          </ul>
          <p><strong>最妙的工程红利</strong>：RPN 与后续检测头<strong>共享整张骨干卷积特征图</strong>，生成候选框的额外计算开销几乎可以忽略不计！</p>`
        },
        {
          id: "w10_11-p039",
          pageLabel: "p.39",
          pdfPage: 39,
          src: "assets/slides_hd/w10_11_p039.jpg",
          title: "Faster R-CNN 数据流与锚框尺寸提问",
          level: "normal",
          explainHtml: R`<p>沿着流程图看透 Faster R-CNN 的完整两阶段协同：</p>
          <ol>
            <li><strong>共享特征提取</strong>：输入图像过 VGG 等骨干 CNN，产出共享特征图；</li>
            <li><strong>第一阶段（RPN 提候选）</strong>：用 $3\times 3$ 窗口滑过特征图，在每个位置预设多种尺寸和长宽比的默认参考矩形（<strong>锚框 Anchor</strong>），分别送入前景/背景分类器与偏移回归器，粗调出高质量候选区域；</li>
            <li><strong>第二阶段（检测头精判）</strong>：把 RPN 筛出的候选框投影回同一张特征图做 <strong>RoI Pooling</strong>，经全连接层输出具体物体类别（Cross-Entropy + Softmax）与二次精修的边界框坐标（Smooth $L_1$ 损失）。</li>
          </ol>
          <p>图中蓝框顺势提出设计关键：<strong>在每个特征图位置上，到底需要预设多少种不同尺寸和形状的矩形（锚框）？</strong></p>`
        },
        {
          id: "w10_11-p040",
          pageLabel: "p.40",
          pdfPage: 40,
          src: "assets/slides_hd/w10_11_p040.jpg",
          title: "重点练习：9 个锚框与 RPN 为什么输出 2k 和 4k",
          level: "key",
          reviewBasis: "11/27 72:25–94:49：选择性搜索、框回归、RoI 池化、RPN 及结构演变。",
          explainHtml: R`<p>这两个问题对应老师课堂上的 RPN 维度计算，先理解每个锚框要输出哪些数据：</p>
          <ul>
            <li><strong>为什么每个位置设 9 个锚框（$k=9$）？</strong>在特征图每个滑动窗口中心点，预设 <strong>3 种尺度</strong>（对应不同面积）× <strong>3 种宽高比</strong>（如 $1:1$、$1:2$、$2:1$），组合出 $k = 3 \times 3 = 9$ 个默认锚框，用最省事的模板覆盖高瘦行人、扁长汽车、方正标志等各类物体；</li>
            <li><strong>为什么分类支路（<code>cls layer</code>）输出 $2k$ 个分数？</strong>RPN 只做粗筛“框里有没有物体”，不细分猫狗人车——每个锚框只需要做<strong>前景（有物体）/ 背景（无物体）二分类</strong>，用 Softmax 输出 <strong>2 个得分</strong>，因此 $k$ 个锚框共输出 <strong>$2k$ 个得分</strong>（$k=9$ 时为 $2\times 9 = 18$）；</li>
            <li><strong>为什么回归支路（<code>reg layer</code>）输出 $4k$ 个坐标？</strong>每个锚框都要预测中心平移与宽高缩放共 <strong>4 个偏移量</strong> $(t_x, t_y, t_w, t_h)$ 来向真实物体微调贴合，因此 $k$ 个锚框共输出 <strong>$4k$ 个坐标回归量</strong>（$k=9$ 时为 $4\times 9 = 36$）。</li>
          </ul>`,
          noteHtml: R`<p><strong>极易踩坑点：</strong>千万别把 RPN 的分类输出当成“$C$ 个物体类别”！RPN 是<strong>类别无关（class-agnostic）</strong>的候选生成器，只判前景/背景（所以是 $2k$，不是 $Ck$）；具体是猫、狗还是汽车，留到第二阶段的 Fast R-CNN 检测头再细分。</p>`,
          teacher: [
            {
              time: "2026-11-27 94:30",
              text: R`老师指着红字当堂考大家“为什么是 2k 和 4k”：每锚框 2 个前景/背景得分、4 个框变换量，3 尺度 × 3 宽高比得 k=9，输出维数分别为 18 和 36。`
            }
          ],
          quizIds: ["q-w10-rpn"]
        },
        {
          id: "w10_11-p041",
          pageLabel: "p.41",
          pdfPage: 41,
          src: "assets/slides_hd/w10_11_p041.jpg",
          title: "Faster R-CNN 的四项联合损失",
          level: "normal",
          explainHtml: R`<p>把 RPN 插入共享骨干之后，整个 Faster R-CNN 可以用<strong>四项损失联合端到端训练</strong>，记忆逻辑非常对称——<strong>「两阶段 × 两任务 = 4 项损失」</strong>：</p>
          <ol>
            <li><strong>RPN 分类损失</strong>：监督 RPN 把每个锚框正确判为前景或背景（二分类）；</li>
            <li><strong>RPN 边界框回归损失</strong>：监督 RPN 把前景锚框粗修成更贴近目标的候选区域；</li>
            <li><strong>检测分类损失</strong>：监督第二阶段检测头把每个 RoI 准确分到具体物体类别（或背景）；</li>
            <li><strong>检测边界框回归损失</strong>：监督第二阶段检测头对候选框做第二轮坐标精修。</li>
          </ol>`,
          noteHtml: R`<p>对比三代训练方式：R-CNN 是三阶段独立训、三种损失互不相通；Fast R-CNN 合并成检测头的 2 项多任务损失；Faster R-CNN 进一步把 RPN 也纳入统一梯度回传，形成 4 项联合损失。</p>`
        },
        {
          id: "w10_11-p042",
          pageLabel: "p.42",
          pdfPage: 42,
          src: "assets/slides_hd/w10_11_p042.jpg",
          title: "区域建议网络（RPN）核心三步骤",
          level: "normal",
          explainHtml: R`<p>按这三个步骤理解 RPN 如何产生候选框：</p>
          <ol>
            <li><strong>生成锚框</strong>：在共享特征图的每个空间位置预设 $k$ 个不同尺度与宽高比的锚框；</li>
            <li><strong>前/背景二分类</strong>：预测每个锚框属于前景（含物体）还是背景（不含物体）的得分；</li>
            <li><strong>边界框偏移回归</strong>：学习每个锚框的位置和尺寸偏移量，把死板参考框微调适配到物体轮廓上（随后按前景分排序并用 NMS 筛掉重框，把 Top-N 候选送进 RoI Pooling）。</li>
          </ol>`
        },
        {
          id: "w10_11-p043",
          pageLabel: "p.43",
          pdfPage: 43,
          src: "assets/slides_hd/w10_11_p043.jpg",
          title: "RPN 锚框生成图示：3 尺度 × 3 宽高比",
          level: "normal",
          explainHtml: R`<p>直观展示特征图上单个锚点展开的 9 个锚框：左图红格是特征图上的 $3\times 3$ 滑窗中心，映射回原图坐标 $(x_a, y_a)$ 后，横向按 3 种尺度 $(S_1, S_2, S_3)$、纵向按 3 种宽高比 $(\text{AR}_1, \text{AR}_2, \text{AR}_3)$ 铺开 9 个同心默认框，每个框由 $(x_a, y_a, w_a, h_a)$ 唯一确定。</p>`
        },
        {
          id: "w10_11-p044",
          pageLabel: "p.44",
          pdfPage: 44,
          src: "assets/slides_hd/w10_11_p044.jpg",
          title: "不同步幅（Stride）在原图上对应的锚点密度",
          level: "normal",
          explainHtml: R`<p>骨干网络下采样总步幅 $S$ 决定了锚点在原图上的排布密度：特征图上每走 1 格，对应原图跨过 $S$ 个像素。对比左图 $S=16$ 与右图 $S=8$：步幅减半后，原图锚点数量翻成 4 倍、网格更密集，小目标更容易命中高 IoU 锚框，但相应计算量也会成倍增加。</p>`
        },
        {
          id: "w10_11-p045",
          pageLabel: "p.45",
          pdfPage: 45,
          src: "assets/slides_hd/w10_11_p045.jpg",
          title: "RPN 的全卷积实现：$3\times 3$ 卷积接双 $1\times 1$ 卷积",
          level: "normal",
          explainHtml: R`<p>RPN 之所以快到飞起，秘密在于它是一个<strong>纯全卷积子网</strong>（见左上立体张量图）：</p>
          <ul>
            <li>先用一个 <strong>$3\times 3$ 卷积</strong>（如 512 通道）滑过整张共享特征图，把每个位置周围局部上下文汇集成一个特征向量；</li>
            <li>再并行接出两个 <strong>$1\times 1$ 卷积</strong>，在所有锚点上权重共享、一步并行输出：
              <ul>
                <li>上路回归卷积：输出通道数为 <strong>$4 \times 9 = 36$</strong>，对应 9 个锚框各自的 $(x, y, w, h)$ 四个偏移量；</li>
                <li>下路分类卷积：输出通道数为 <strong>$2 \times 9 = 18$</strong>，对应 9 个锚框各自的前景/背景两个得分。</li>
              </ul>
            </li>
          </ul>
          <p>整张图所有锚点在一次 GPU 卷积里同时算完，而且全程无全连接层，支持任意尺寸输入图像！</p>`
        },
        {
          id: "w10_11-p046",
          pageLabel: "p.46",
          pdfPage: 46,
          src: "assets/slides_hd/w10_11_p046.jpg",
          title: "Faster R-CNN 测试速度飞跃：49 秒 → 0.2 秒",
          level: "brief",
          explainHtml: R`<p>一张柱状图见证两阶段检测三代提速史：单图测试耗时从初代 R-CNN 的 <strong>49 秒</strong> → SPP-Net 的 <strong>4.3 秒</strong> → Fast R-CNN 的 <strong>2.3 秒</strong> → Faster R-CNN 压到 <strong>0.2 秒</strong>（约 5 fps，比初代提速近 250 倍！）。</p>`
        },
        {
          id: "w10_11-p047",
          pageLabel: "p.47",
          pdfPage: 47,
          src: "assets/slides_hd/w10_11_p047.jpg",
          title: "Faster R-CNN 性能走势：又快又准",
          level: "brief",
          explainHtml: R`<p>在 PASCAL VOC 历年曲线上，RPN 不仅比手工选择性搜索快了 10 倍，而且与检测头共享深度特征联合训练，产出的候选框质量更高，让 Faster R-CNN 的 mAP 在提速的同时不降反升，登顶曲线最上方。</p>`
        },
        {
          id: "w10_11-p048",
          pageLabel: "p.48",
          pdfPage: 48,
          src: "assets/slides_hd/w10_11_p048.jpg",
          title: "三代两阶段检测架构同屏对比",
          level: "normal",
          explainHtml: R`<p>把三行架构图纵向对齐，只盯住「候选生成模块」和「CNN 位置」两次大搬家，就能彻底吃透进化逻辑：</p>
          <ol>
            <li><strong>R-CNN（上）</strong>：外部候选生成在前 → 裁出 2000 块小图各自跑 CNN → 独立 SVM 分类 + 独立回归；</li>
            <li><strong>Fast R-CNN（中）</strong>：整图先跑一次 CNN 出共享特征图 → 外部候选投影做 RoI Pooling → 联合分类与回归；</li>
            <li><strong>Faster R-CNN（下）</strong>：外部候选被踢出局，由共享特征图上的 <strong>RPN</strong> 直接生成候选框 → RoI Pooling → 联合分类与回归，全链路端到端！</li>
          </ol>`
        },
        {
          id: "w10_11-p049",
          pageLabel: "p.49",
          pdfPage: 49,
          src: "assets/slides_hd/w10_11_p049.jpg",
          title: "三代检测器核心对比总表（结构关系与作用）",
          level: "key",
          reviewBasis: "11/27 72:25–94:49：选择性搜索、框回归、RoI 池化、RPN 及结构演变。",
          explainHtml: R`<p>本页表格是 R-CNN 家族的终极考点浓缩，建议把前三大核心差异直接背熟：</p>
          <table>
            <thead>
              <tr><th>对比维度</th><th>R-CNN</th><th>Fast R-CNN</th><th>Faster R-CNN</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>候选区域生成</strong></td><td>选择性搜索（外部）</td><td>选择性搜索（外部）</td><td><strong>区域建议网络 RPN（内置）</strong></td></tr>
              <tr><td><strong>特征提取方法</strong></td><td>逐框独立 CNN（约 2000 次）</td><td><strong>整图共享 CNN + RoI 池化</strong></td><td><strong>整图共享 CNN + RoI 池化</strong></td></tr>
              <tr><td><strong>单图预测时间</strong></td><td>40～50 秒</td><td>2 秒</td><td><strong>0.2 秒</strong></td></tr>
              <tr><td><strong>VOC 2007 mAP</strong></td><td>58.5%</td><td>66.9%</td><td><strong>69.9%</strong></td></tr>
              <tr><td><strong>VOC 2012 mAP</strong></td><td>53.3%</td><td>65.7%</td><td><strong>67.0%</strong></td></tr>
            </tbody>
          </table>`,
          noteHtml: R`<p><strong>结构对比的答题思路：</strong>只要题目问“R-CNN、Fast R-CNN、Faster R-CNN 有何区别与演进关系”，按<strong>「① 候选框由谁给、② CNN 卷积算几次、③ 分类回归是否端到端联合训练」</strong>三条答下来，就能说明各代网络的主要变化。</p>`
        },
        {
          id: "w10_11-p050",
          pageLabel: "p.50",
          pdfPage: 50,
          src: "assets/slides_hd/w10_11_p050.jpg",
          title: "过渡提问：检测之后如何更进一步？",
          level: "skip",
          explainHtml: R`<p>课堂停顿页，引出在 Faster R-CNN 上只需加一条分支就能完成实例分割的 Mask R-CNN。</p>`
        },
        {
          id: "w10_11-p051",
          pageLabel: "p.51",
          pdfPage: 51,
          src: "assets/slides_hd/w10_11_p051.jpg",
          title: "Mask R-CNN：Faster R-CNN + RoI 全卷积掩码分支",
          level: "normal",
          explainHtml: R`<p>目标检测只能画粗糙矩形框，若想精确抠出每个目标的像素轮廓（<strong>实例分割</strong>，不仅分出类别，还把同类的不同个体分开），Mask R-CNN 给出了极其简洁优雅的升级方案：</p>
          <p><strong>核心公式：Mask R-CNN = Faster R-CNN + 并行作用于 RoI 的全卷积网络（FCN）</strong></p>
          <ul>
            <li><strong>第三条并行分支（Mask FCN）</strong>：在原有的 <code>class</code>（类别）和 <code>box</code>（框偏移）支路旁边，并行加出一条小型卷积分支（保留空间二维结构，不展平进全连接层），为每个 RoI 逐像素预测二值分割掩码；</li>
            <li><strong>RoIAlign 替代 RoI Pooling</strong>：仔细看图中间标注的 <code>RoIAlign</code>！前面说过 RoI Pooling 有两次坐标量化取整误差，画框还能忍，抠像素边缘就歪了；RoIAlign 彻底取消取整、改用双线性插值精确采样特征点，让掩码轮廓与物体边界精准对齐。</li>
          </ul>`
        },
        {
          id: "w10_11-p052",
          pageLabel: "p.52",
          pdfPage: 52,
          src: "assets/slides_hd/w10_11_p052.jpg",
          title: "Mask R-CNN 实例分割效果展示",
          level: "brief",
          explainHtml: R`<p>直观展示 Mask R-CNN 在拥挤人群、餐桌杂物、室外滑雪等复杂场景的实例分割效果：即使同类人物彼此大面积遮挡，模型仍能给每个个体同时标出类别、置信度、外接框以及独立配色的精细轮廓掩码。</p>`
        },
        {
          id: "w10_11-p053",
          pageLabel: "p.53",
          pdfPage: 53,
          src: "assets/slides_hd/w10_11_p053.jpg",
          title: "Mask R-CNN 自动驾驶道路场景效果",
          level: "brief",
          explainHtml: R`<p>城市多车道道路场景实测图，展示对每辆车与路边目标的同步框选与像素级实例分割，是智能网联汽车视觉感知的经典示范场景。</p>`
        },
        {
          id: "w10_11-p054",
          pageLabel: "p.54",
          pdfPage: 54,
          src: "assets/slides_hd/w10_11_p054.jpg",
          title: "Mask R-CNN 拓展应用：人体姿态估计与 DensePose",
          level: "brief",
          explainHtml: R`<p>Mask R-CNN 框架高度通用：把掩码分支的输出改造成人体关键点（头、肩、肘、膝等）的二维热图，就能直接做<strong>多人骨骼姿态估计</strong>；进一步扩展还可以预测人体 3D 表面 UV 坐标，实现如右图所示的 <strong>DensePose (2018)</strong> 密集人体姿态映射。</p>`
        },
        {
          id: "w10_11-p055",
          pageLabel: "p.55",
          pdfPage: 55,
          src: "assets/slides_hd/w10_11_p055.jpg",
          title: "R-CNN 全家族四代演进一图总览",
          level: "normal",
          explainHtml: R`<p>四张极简方框图横向排开，把整个上半单元（p.8–54）的进化痛点链一图封存：</p>
          <ol>
            <li><strong>R-CNN</strong>：独立候选框 → 逐框单独 CNN → 独立 SVM 与回归（慢、割裂）；</li>
            <li><strong>Fast R-CNN</strong>：共享 Deep CNN + RoI Pooling + 联合 Softmax/回归（省去重复卷积，但外部候选仍慢）；</li>
            <li><strong>Faster R-CNN</strong>：用共享特征的 <strong>RPN</strong> 替代外部候选，实现真正端到端提速至 0.2 秒；</li>
            <li><strong>Mask R-CNN</strong>：升级为 <strong>RoIAlign</strong> 并挂上并行 <strong>Mask FCN</strong> 分支，一步跨越到像素级实例分割。</li>
          </ol>`
        },
        {
          id: "w10_11-p056",
          pageLabel: "p.56",
          pdfPage: 56,
          src: "assets/slides_hd/w10_11_p056.jpg",
          title: "两阶段检测收官提问页",
          level: "skip",
          explainHtml: R`<p>两阶段 R-CNN 家族至此讲完。哪怕 Faster R-CNN 已经快到 0.2 秒（5 fps），离自动驾驶要求的 30+ fps 实时检测还有差距——下半单元立刻进入“只看一次”的单阶段 YOLO 阵营与 DETR！</p>`
        }
      ]
    },
    {
      id: "u-w11",
      chapter: "mod4",
      shortTitle: "第10–11周(下) YOLO、DETR与10分真题（p.57–87+1）",
      title: "第十、十一周（下）· 单阶段 YOLO 系列、开放词表、DETR 与 12/04 10 分真题",
      deck: "w10_11",
      pptLabel: "第十十一周_深度学习目标检测_原版课件.pdf（p.57–87）+ 12/04 课堂 10 分原题",
      replayLabel: "2026-12-04 全讲（95:12）",
      slides: [
        {
          id: "w10_11-p057",
          pageLabel: "p.57",
          pdfPage: 57,
          src: "assets/slides_hd/w10_11_p057.jpg",
          title: "YOLO 系列十年演进时间线",
          level: "normal",
          explainHtml: R`<p>这张时间线串起单阶段检测最庞大的家族——从 2015 年颠覆性的 <strong>YOLOv1</strong>，到 <strong>v2 (YOLO9000)</strong>、<strong>v3</strong> 奠定工程标杆，再到 v4–v11 不断打磨骨干与检测头，直至近年向<strong>开放词表与多模态提示</strong>跨越的 <strong>YOLO-World</strong>、<strong>YOLOE</strong> 与面向边缘端无 NMS 的 <strong>YOLOE-26</strong>。</p>
          <p>本单元重点抓四段主线：① 经典三代（YOLOv1–v3）的维度与小目标进化；② 开放词表（YOLO-World / YOLOE）的解耦与重参数化；③ DETR 集合预测如何彻底干掉锚框与 NMS；④ 文末 <strong>12/04 课堂 10 分真题</strong>！</p>`
        },
        {
          id: "w10_11-p058",
          pageLabel: "p.58",
          pdfPage: 58,
          src: "assets/slides_hd/w10_11_p058.jpg",
          title: "YOLOv1（You Only Look Once）：把检测变成一次回归",
          level: "key",
          reviewBasis: "12/04 07:45–34:15、55:25–60:20：YOLO 输出、锚框聚类与 DETR。",
          explainHtml: R`<p>Faster R-CNN 虽提速到 0.2 秒（5 fps），但因为仍保留“先提候选再逐框池化”的两阶段流水线，依旧跑不到实时视频帧率。YOLOv1 给出的破局方案极其果断——<strong>只看一次（You Only Look Once）</strong>：</p>
          <ul>
            <li><strong>核心范式</strong>：彻底删掉候选区域生成步骤，将整个目标检测直接建模为<strong>单一回归问题</strong>——整张图只跑一次神经网络，直接从像素一步输出全部边界框坐标与类别概率；</li>
            <li><strong>网格分工机制（看右图）</strong>：把输入图像划成 $S \times S$ 个网格，<strong>哪个物体的中心落在哪个格里，就由该网格单元负责预测它</strong>；每个格同时预测 $B$ 个边界框（含置信度）与 $C$ 个类别概率，上下两支相乘并过滤即可得出最终检测框；</li>
            <li><strong>性格特征</strong>：<strong>速度极快（45 fps，Fast YOLO 达 155 fps）</strong>，而且因为一眼看整张图拥有全局上下文，背景误检极低；但硬伤是<strong>难以处理小物体与同一格内密集扎堆的物体</strong>（粗网格且每格只能输出一套类别概率）。</li>
          </ul>`
        },
        {
          id: "w10_11-p059",
          pageLabel: "p.59",
          pdfPage: 59,
          src: "assets/slides_hd/w10_11_p059.jpg",
          title: "重点练习：YOLOv1 输入输出张量维度 S×S×(5B+C)",
          level: "key",
          reviewBasis: "12/04 07:45–34:15、55:25–60:20：YOLO 输出、锚框聚类与 DETR。",
          explainHtml: R`<p>对着右图蓝、橙、绿彩色向量块，逐维拆懂 YOLOv1 的输出张量公式：</p>
          $$S \times S \times (5B + C)$$
          <ul>
            <li><strong>空间网格 $S \times S$</strong>：输入图像均分为 $S \times S$ 个单元格；</li>
            <li><strong>每个网格预测 $B$ 个边界框（占 $5B$ 维）</strong>：每个框包含 <strong>5 个数值</strong>——中心坐标 $(x, y)$、宽与高 $(w, h)$ 以及<strong>置信度得分 $\text{Conf}$</strong>（衡量框内含物体的概率 × 预测框与真框的 IoU）。图中蓝色 Box 1 占 5 格，橙色 Box 2 占 5 格；</li>
            <li><strong>每个网格共享 $C$ 个条件类别概率（占 $C$ 维）</strong>：在“该格确实有物体”的条件下，预测属于各类的条件概率 $P(\text{Class}_i \mid \text{Object})$（图中绿色 20 格）。</li>
          </ul>
          <p><strong>经典数值代入（PASCAL VOC：$S=7,\ B=2,\ C=20$）</strong>：单个网格输出长度为 $5\times 2 + 20 = 30$，整图输出张量形状为 <strong>$7 \times 7 \times 30$</strong>，总计 <strong>$49 \times 30 = 1470$ 个数</strong>。</p>`,
          noteHtml: R`<p><strong>期末第一大扣分陷阱！</strong>千万不要把公式错记成 $S \times S \times B \times (5 + C)$！在 YOLOv1 中，<strong>同一网格的 $B$ 个边界框共享同一组 $C$ 个类别概率</strong>，而不是每个框各自带 $C$ 个概率。若把 $C$ 误乘以 $B$，会算出错误的 $7 \times 7 \times 2 \times 25 = 2450$！同时这也解释了为什么 YOLOv1 遇到两个不同类小物体中心落入同一个格时必然至少漏掉一个。</p>`,
          teacher: [
            {
              time: "2026-12-04 13:05–19:30",
              text: R`老师在投影上反复核对 S=7, B=2, C=20 得 7×7×30=1470，特别点名“把类别也乘 B 算出 2450 是典型错误”。`
            }
          ],
          quizIds: ["q-w11-yolo-dim"]
        },
        {
          id: "w10_11-p060",
          pageLabel: "p.60",
          pdfPage: 60,
          src: "assets/slides_hd/w10_11_p060.jpg",
          title: "YOLOv1 模型架构：24 层卷积 + 2 层全连接",
          level: "normal",
          explainHtml: R`<p>YOLOv1 网络设计受 GoogLeNet 启发，由 <strong>24 个卷积层</strong>（交替使用 $1\times 1$ 降维卷积与 $3\times 3$ 卷积提取整图特征）加 <strong>2 个全连接层</strong>组成：</p>
          <ul>
            <li>输入尺寸固定为 $448 \times 448 \times 3$；</li>
            <li>卷积骨干逐步下采样得到 $7 \times 7 \times 1024$ 特征图；</li>
            <li>经两层全连接后输出 $1470$ 维向量，重排（reshape）成 $7 \times 7 \times 30$ 的网格预测张量。</li>
          </ul>
          <p>注意末尾的两层全连接把输入图像分辨率死死锁在了 $448 \times 448$，这一限制将在 YOLOv2 中通过全卷积化彻底解除。</p>`
        },
        {
          id: "w10_11-p061",
          pageLabel: "p.61",
          pdfPage: 61,
          src: "assets/slides_hd/w10_11_p061.jpg",
          title: "YOLOv1 性能表：45 fps 实时碾压速度，精度略逊两阶段",
          level: "brief",
          explainHtml: R`<p>表中清晰对比了“实时（$\ge 30$ fps）”与“非实时”两大阵营（PASCAL VOC 2007+2012）：</p>
          <ul>
            <li><strong>实时阵营</strong>：YOLOv1 达到 <strong>45 fps / 63.4% mAP</strong>，精简版 Fast YOLO 更是飙到 <strong>155 fps / 52.7% mAP</strong>，完胜传统 100Hz DPM（16.0% mAP）；</li>
            <li><strong>非实时阵营</strong>：Faster R-CNN VGG-16 精度领先（<strong>73.2% mAP</strong>），但帧率仅有 <strong>7 fps</strong>。</li>
          </ul>
          <p>单阶段用约 10 个百分点的精度折中，换来了近 6 倍以上的速度跃升，让深度学习首次在通用检测上跑进实时时代。</p>`
        },
        {
          id: "w10_11-p062",
          pageLabel: "p.62",
          pdfPage: 62,
          src: "assets/slides_hd/w10_11_p062.jpg",
          title: "误差解剖饼图：Fast R-CNN vs YOLOv1 各自错在哪",
          level: "brief",
          explainHtml: R`<p>这张经典误差饼图（论文 Fig. 4）精准暴露了单阶段与两阶段的互补性格：</p>
          <ul>
            <li><strong>定位误差（Loc，蓝色扇区）</strong>：YOLOv1 高达 <strong>$19.0\%$</strong>，是 Fast R-CNN（$8.6\%$）的两倍多——因为粗网格直接硬回归宽高坐标、缺少锚框先验，导致框画歪了；</li>
            <li><strong>背景误检（Background，红棕扇区）</strong>：YOLOv1 只有 <strong>$4.75\%$</strong>，不到 Fast R-CNN（$13.6\%$）的三分之一！因为 YOLO 每次看到整张图的全局上下文，极少把一块背景纹理错看成物体，而 Fast R-CNN 只盯着局部 RoI 更容易“一叶障目”。</li>
          </ul>
          <p>既然 YOLOv1 的主要失分都在「定位不准」，接下来的 YOLOv2、v3 就精准朝着补齐定位与小目标短板发力！</p>`
        },
        {
          id: "w10_11-p063",
          pageLabel: "p.63",
          pdfPage: 63,
          src: "assets/slides_hd/w10_11_p063.jpg",
          title: "过渡提问：如何把 YOLO 改得更准、召回更高？",
          level: "skip",
          explainHtml: R`<p>课堂停顿提问页，准备从 YOLOv1 过渡到全面升级的 YOLOv2。</p>`
        },
        {
          id: "w10_11-p064",
          pageLabel: "p.64",
          pdfPage: 64,
          src: "assets/slides_hd/w10_11_p064.jpg",
          title: "YOLOv2 关键改进：BN、高分辨率预训练、去全连接加锚框",
          level: "normal",
          explainHtml: R`<p>针对 YOLOv1 定位误差大、召回率偏低的问题，YOLOv2 祭出三招立竿见影的组合拳：</p>
          <ol>
            <li><strong>全卷积层加批归一化（Batch Normalization）</strong>：给所有卷积层加上 BN，大幅加速收敛并自带正则化防过拟合，甚至直接移除了 Dropout，<strong>mAP +2%</strong>；</li>
            <li><strong>高分辨率分类器预训练</strong>：YOLOv1 先在 ImageNet 上用 $224\times 224$ 训分类骨干，转检测时突然跳到 $448\times 448$ 导致滤波器不适应；YOLOv2 在转检测前先在 ImageNet 上以 <strong>$448\times 448$ 高分辨率微调分类网络</strong>，让网络提前适应高分辨细节，<strong>mAP +4%</strong>；</li>
            <li><strong>移除全连接层 + 引入锚框（Anchor Boxes）</strong>：彻底删掉末尾 FC 层变成全卷积网络，不再从零硬猜坐标，而是学习<strong>相对预设锚框的偏移量</strong>（且类别概率改由每个锚框独立预测），输出特征图扩至 $13\times 13$，<strong>召回率从 $81\%$ 大幅跃升至 $88\%$</strong>！</li>
          </ol>`
        },
        {
          id: "w10_11-p065",
          pageLabel: "p.65",
          pdfPage: 65,
          src: "assets/slides_hd/w10_11_p065.jpg",
          title: "YOLOv2 尺寸聚类：用 1−IoU 做 K-Means 学出先验锚框",
          level: "key",
          reviewBasis: "12/04 07:45–34:15、55:25–60:20：YOLO 输出、锚框聚类与 DETR。",
          explainHtml: R`<p>Faster R-CNN 的 9 个锚框尺寸是人工拍脑袋设计的，未必契合当前数据集的真实长宽比分布。YOLOv2 改为<strong>数据驱动的锚框先验</strong>——直接对训练集的全部真实边界框宽高做 <strong>K-Means 聚类</strong>！</p>
          <p><strong>理解锚框形状聚类为何使用 $d(\text{box}, \text{centroid}) = 1 - \text{IoU}(\text{box}, \text{centroid})$，而不用普通的欧氏距离？</strong></p>
          <ul>
            <li>普通欧氏距离按像素差值平方算误差，大框随便差几十像素就会主导距离，导致聚类中心严重偏向大物体、冷落小物体；</li>
            <li>而 <strong>$1 - \text{IoU}$ 与边界框的绝对尺度无关</strong>，直接反映两个框形状的重叠契合度，确保大小物体都能聚出贴合数据分布的先验模板，让网络起步就更容易收敛出准确预测！</li>
          </ul>
          <p>实验权衡复杂度与召回率后，YOLOv2 选取 <strong>$k = 5$</strong>（每网格单元预测 5 个锚框），仅用 5 个数据驱动锚框就达到了超越 Faster R-CNN 9 个手工锚框的平均 IoU。</p>`,
          teacher: [
            {
              time: "2026-12-04 31:45–34:15",
              text: R`老师重点解释 1−IoU 距离的意义：消除绝对长宽误差对大框的偏好，让代表性框形状更贴合数据集真实分布。`
            }
          ]
        },
        {
          id: "w10_11-p066",
          pageLabel: "p.66",
          pdfPage: 66,
          src: "assets/slides_hd/w10_11_p066.jpg",
          title: "YOLOv2 细粒度特征：直通层（Passthrough Layer）救小物体",
          level: "normal",
          explainHtml: R`<p>YOLOv2 最终在 $13\times 13$ 的深层特征图上做预测：深层语义很强，但经过多次下采样，小物体的精细位置信息早已被抹得所剩无几。为此 YOLOv2 加入了一条跨层捷径——<strong>直通层（Passthrough Layer）</strong>（见图中橙色 <code>reorg</code> 与绿色 <code>route</code> 支路）：</p>
          <ol>
            <li>从较浅层截取高分辨率特征图（尺寸 <strong>$26 \times 26 \times 512$</strong>，保留了丰富边缘与小物体细节）；</li>
            <li>不做丢信息的池化，而是把相邻的 $2\times 2$ 空间网格<strong>无损重排（reorg）到通道维度</strong>——高宽各减半、通道数翻 4 倍，变成 <strong>$13 \times 13 \times 2048$</strong>；</li>
            <li>将其与深层 <strong>$13 \times 13 \times 1024$</strong> 语义特征沿通道拼接，得到 $13 \times 13 \times 3072$ 的融合特征送给检测层。</li>
          </ol>
          <p>既保留了深层语义、又无损注入了浅层细粒度定位特征，使小物体检测能力提升，<strong>mAP 再 +1%</strong>。</p>`
        },
        {
          id: "w10_11-p067",
          pageLabel: "p.67",
          pdfPage: 67,
          src: "assets/slides_hd/w10_11_p067.jpg",
          title: "YOLOv3 渐进式三大改进：Darknet-53、多尺度 FPN、逻辑回归",
          level: "normal",
          explainHtml: R`<p>YOLOv3 没有另起炉灶，而是精准吸纳当时视觉界最成熟的三大技术，把单阶段检测打磨成了经典工业基线：</p>
          <ol>
            <li><strong>Darknet-53 残差骨干网络</strong>：把 YOLOv2 的 Darknet-19 升级加深为 53 层卷积并引入 ResNet 风格的<strong>残差跳连</strong>，特征提取能力大幅跃升，同时计算效率远高于同档次 ResNet-101/152；</li>
            <li><strong>类似 FPN（特征金字塔）的 3 尺度预测</strong>：彻底打破 v1/v2 只在单一分辨率预测的局限，将深层语义上采样后与中、浅层特征融合，<strong>同时在 3 个不同尺度的特征图上独立检测</strong>（粗图检大物体、中图检中物体、最细的高分辨特征图专攻小物体），一举补齐 YOLO 家族历史最大的小物体短板；</li>
            <li><strong>独立逻辑回归替代 Softmax（支持多标签）</strong>：Softmax 强行要求所有类别概率之和为 $1$（假定类别两两互斥），但现实里存在嵌套类别（如一个目标既是 <code>Person</code> 又是 <code>Woman</code>）；改用每类独立的 <strong>Sigmoid 逻辑回归（二元交叉熵损失）</strong>后，完美支持<strong>多标签分类</strong>！</li>
          </ol>`
        },
        {
          id: "w10_11-p068",
          pageLabel: "p.68",
          pdfPage: 68,
          src: "assets/slides_hd/w10_11_p068.jpg",
          title: "YOLOv1 / v2 / v3 三代全面对比总表（结构关系与作用）",
          level: "normal",
          explainHtml: R`<p>一表看清经典三代 YOLO 的步步进化，简答对比题直接照此作答：</p>
          <table>
            <thead>
              <tr><th>对比维度</th><th>YOLOv1</th><th>YOLOv2</th><th>YOLOv3</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>骨干网络</strong></td><td>自定义 CNN（24 层卷积 + 2 FC）</td><td>Darknet-19（全卷积 + BN）</td><td><strong>Darknet-53（引入残差连接）</strong></td></tr>
              <tr><td><strong>分类方式</strong></td><td>线性输出（网格共享类别）</td><td>Softmax（每锚框单标签）</td><td><strong>独立逻辑回归（支持多标签）</strong></td></tr>
              <tr><td><strong>预测尺度</strong></td><td>1 个尺度（$7\times 7$）</td><td>1 个尺度（$13\times 13$ + 直通层）</td><td><strong>3 个尺度（类似 FPN 多尺度）</strong></td></tr>
              <tr><td><strong>小物体表现</strong></td><td>差</td><td>较好</td><td><strong>好</strong></td></tr>
            </tbody>
          </table>`,
          noteHtml: R`<p><strong>串联记忆：</strong>v1 解决「能不能一次前向实时检测」→ v2 用 BN + 高分辨率 + $1-\text{IoU}$ 聚类锚框 + 直通层解决「定位太歪、召回不够」→ v3 用 Darknet-53 + 3 尺度 FPN + 逻辑回归解决「小物体弱与多标签互斥」。</p>`
        },
        {
          id: "w10_11-p069",
          pageLabel: "p.69",
          pdfPage: 69,
          src: "assets/slides_hd/w10_11_p069.jpg",
          title: "过渡提问：固定 80 类之外的新物体怎么办？",
          level: "skip",
          explainHtml: R`<p>课堂停顿提问页。经典 YOLO 再快再准，依然被死锁在训练时写死的类别集合里——接下来迈入开放词表（Open-Vocabulary）目标检测！</p>`
        },
        {
          id: "w10_11-p070",
          pageLabel: "p.70",
          pdfPage: 70,
          src: "assets/slides_hd/w10_11_p070.jpg",
          title: "YOLO-World [CVPR24]：封闭词表痛点与实时开放词表目标",
          level: "normal",
          explainHtml: R`<p>看页底 (a)(b) 两张对比简图，瞬间抓准 YOLO-World 要解决的夹缝难题：</p>
          <ul>
            <li><strong>(a) 传统 YOLO（封闭词表）</strong>：类别维度在训练时就焊死在分类头里（如 COCO 的固定 80 类，图中用户和词表之间画着红叉）。一旦实际业务想多检一个新类别（比如“工程锥桶”“未戴安全帽”），就得重新采数据、标注并重训或微调；</li>
            <li><strong>(b) 以往开放词表检测器（OVD）</strong>：虽然能靠在线文本编码器泛化到训练之外的新类别，但检测器体积庞大、每次推理都要反复做耗时的图文编码与重交互，跑不动实时。</li>
          </ul>
          <p><strong>YOLO-World 的目标非常清晰</strong>：把两边优势合二为一，实现<strong>实时开放词表目标检测</strong>！</p>`
        },
        {
          id: "w10_11-p071",
          pageLabel: "p.71",
          pdfPage: 71,
          src: "assets/slides_hd/w10_11_p071.jpg",
          title: "YOLO-World 核心思想：将词表与检测器解耦",
          level: "normal",
          explainHtml: R`<p>怎么让轻量级 YOLO 也能认识训练时没见过的新词？YOLO-World 做了最关键的一次范式松绑——<strong>将词表（Vocabulary）与检测器彻底解耦</strong>：</p>
          <ul>
            <li><strong>传统分类头</strong>：把区域视觉特征映射到固定 $C$ 个预定义类别槽位；</li>
            <li><strong>YOLO-World 语义匹配</strong>：用户可以在<strong>推理时自定义任意文本提示词表</strong>，文本编码器将其转成一组<strong>文本嵌入向量</strong>，并与图像区域视觉特征融合，通过计算区域与文本嵌入的<strong>语义相似度</strong>来判断目标属于哪条提示！</li>
          </ul>
          <p>重点看右下角图 (c)：相比图 (b) 每次在线算文本，YOLO-World 在部署时可以把用户词表编成<strong>离线词表（Offline Vocabulary）</strong>，再通过蓝色箭头 <strong><code>Re-parameterize</code>（重参数化）</strong>直接塞进轻量级检测器里，换词表无需重训整套网络，推理还飞快！</p>`,
          teacher: [
            {
              time: "2026-12-04 39:10–46:00",
              text: R`老师强调比较两种代价：固定词表新增类别需要重新训练整套分类头；开放词表把文字提示映射到共同特征空间，只需更换候选词表即可检索新目标。`
            }
          ]
        },
        {
          id: "w10_11-p072",
          pageLabel: "p.72",
          pdfPage: 72,
          src: "assets/slides_hd/w10_11_p072.jpg",
          title: "YOLO-World 双模式架构图：在线词表训练 vs 离线词表部署",
          level: "brief",
          explainHtml: R`<p>顺着架构图从左到右，把训练与部署两条路径彻底看清：</p>
          <ol>
            <li><strong>训练阶段（左上绿框 Online Vocabulary）</strong>：从大规模图文对中抽取名词（如 <code>man / woman / dog</code>），送入冻结的文本编码器生成词表嵌入；同时输入图像经 YOLO Backbone 提取多尺度视觉特征；</li>
            <li><strong>跨模态融合（中间黄色 Vision-Language PAN）</strong>：把词表嵌入与多尺度图像特征双向交互融合，产出既有视觉定位、又听得懂提示词的语义感知特征；</li>
            <li><strong>双预测头（右侧）</strong>：由 <code>Text Contrastive Head</code> 计算物体区域嵌入与词表嵌入的相似度打分，由 <code>Box Head</code> 回归边界框；</li>
            <li><strong>部署阶段（左下虚线 Offline Vocabulary）</strong>：面对特定应用场景（如交通巡检固定找 20 种路障），<strong>提前离线算好词表嵌入并重参数化进检测器权重</strong>，实车跑视频流时彻底省去文本编码器开销！</li>
          </ol>`
        },
        {
          id: "w10_11-p073",
          pageLabel: "p.73",
          pdfPage: 73,
          src: "assets/slides_hd/w10_11_p073.jpg",
          title: "YOLO-World 核心技术：可重参数化 RepVL-PAN 与跨模态融合",
          level: "brief",
          explainHtml: R`<p>本页浓缩了 YOLO-World 跑得又快又准的四个关键模块（常考名词与原理简答）：</p>
          <ul>
            <li><strong>可重参数化技术（Re-parameterization）</strong>：将离线预计算好的词表文本嵌入直接等效转化为普通<strong>卷积层或线性层的静态权重</strong>，彻底简化推理计算图，实现近乎零额外开销的高速部署；</li>
            <li><strong>文本引导的跨阶段部分层（T-CSPLayer）</strong>：拆分视觉特征图，通过跨模态注意力把文本嵌入语义注入图像特征，让图像特征提前聚焦在提示词关心的区域；</li>
            <li><strong>图像池化注意力（Image-Pooling Attention）</strong>：反向把池化后的图像区域信息注入文本嵌入，让文字表示根据当前画面语境自适应微调，强化图文双向交互；</li>
            <li><strong>双编码器结构</strong>：视觉端采用高速轻量 Darknet 骨干，语言端复用预训练 <strong>CLIP 文本编码器</strong>，最终输出能按文本精准检索目标的“语义感知特征图”。</li>
          </ul>`
        },
        {
          id: "w10_11-p074",
          pageLabel: "p.74",
          pdfPage: 74,
          src: "assets/slides_hd/w10_11_p074.jpg",
          title: "过渡提问：能否同时支持文字、图像甚至无提示的统一检测分割？",
          level: "skip",
          explainHtml: R`<p>课堂停顿页，引出 2025 年更高效、全能的新一代模型 YOLOE。</p>`
        },
        {
          id: "w10_11-p075",
          pageLabel: "p.75",
          pdfPage: 75,
          src: "assets/slides_hd/w10_11_p075.jpg",
          title: "YOLOE [ICCV25]：实时看见万物（统一检测与分割）",
          level: "normal",
          explainHtml: R`<p>YOLOE（Efficient YOLO，ICCV 2025）在 YOLO-World 的基础上向“通用实时视觉感知”又迈了一大步：</p>
          <ul>
            <li><strong>任务统一</strong>：一套模型同时完成任意物体的<strong>目标检测 + 实例分割</strong>；</li>
            <li><strong>三种提示全覆盖</strong>：既支持<strong>文本提示</strong>（输入词名），也支持<strong>视觉提示</strong>（难以用语言形容的零件直接画框示例），还支持<strong>无提示（Prompt-free）“看见万物”</strong>；</li>
            <li><strong>极致效率（见右图三条曲线）</strong>：相比 YOLO-Worldv2-S，YOLOE-v8-S <strong>训练成本降至三分之一（3× Less Time）</strong>，在 T4 GPU（TensorRT）上推理快 <strong>1.4 倍</strong>，在 iPhone 12（CoreML）等移动端设备上也能流畅实时运行。</li>
          </ul>`
        },
        {
          id: "w10_11-p076",
          pageLabel: "p.76",
          pdfPage: 76,
          src: "assets/slides_hd/w10_11_p076.jpg",
          title: "YOLOE 架构：三种提示机制的专属高效设计",
          level: "normal",
          explainHtml: R`<p>对照架构图中的三个虚线框，记住 YOLOE 对三种开放提示分别开出的“省算力药方”：</p>
          <ol>
            <li><strong>文本提示 → 可重参数化区域—文本对齐（RepRTA，右下框）</strong>：训练时加轻量辅助网络强化对齐，推理迁移时直接重参数化合并为分类卷积权重，<strong>零额外推理与迁移开销</strong>；</li>
            <li><strong>视觉提示 → 语义激活视觉提示编码器（SAVPE，左下框）</strong>：将用户画出的参考框/掩码通过激活分支与语义分支聚合，以极低代价把视觉线索编码为提示嵌入；</li>
            <li><strong>无提示模式 → 惰性区域—提示对比（LRPC，右上框）</strong>：当用户不提供任何提示词时，模型先找出画中所有已识别物体的专属区域嵌入，再通过<strong>惰性检索</strong>去内置大词表里查出对应类名，避免了与几千个词逐像素全图匹配的巨大开销。</li>
          </ol>`
        },
        {
          id: "w10_11-p077",
          pageLabel: "p.77",
          pdfPage: 77,
          src: "assets/slides_hd/w10_11_p077.jpg",
          title: "YOLOE 零样本基准表（LVIS）：精度与边缘帧率双杀",
          level: "brief",
          explainHtml: R`<p>LVIS 零样本目标检测评测大表（Table 1）：传统重型开放检测器（GLIP、Grounding-DINO 等）参数动辄 150M–230M、训练耗时数百至上千小时且难以跑进实时；而 YOLOE-v8 / YOLOE-11 参数量仅 10M–32M、训练压缩至 12–23.5 小时，在 T4 GPU 跑出 102–305 FPS、iPhone 12 跑出 27–73 FPS，同时取得更优或相当的零样本 AP。</p>`
        },
        {
          id: "w10_11-p078",
          pageLabel: "p.78",
          pdfPage: 78,
          src: "assets/slides_hd/w10_11_p078.jpg",
          title: "YOLOE-26 (YOLO26)：无 NMS 的边缘端到端演进",
          level: "normal",
          explainHtml: R`<p>YOLOE-26 继承了 YOLOE 的开放词表能力，换用面向边缘受限硬件深度优化的 YOLO26 骨干网络。它最亮眼的架构进化是<strong>不需要 NMS（非极大值抑制）的端到端设计</strong>——既砍掉了后处理耗时，又让推理延迟不再随画面里目标个数剧烈波动，对车规级、嵌入式等要求强实时可预测性的边缘部署尤为关键。</p>
          <p>这也自然把话题衔接到最早用数学方法彻底干掉锚框与 NMS 的开山之作——<strong>DETR</strong>！</p>`
        },
        {
          id: "w10_11-p079",
          pageLabel: "p.79",
          pdfPage: 79,
          src: "assets/slides_hd/w10_11_p079.jpg",
          title: "过渡提问：能否彻底告别锚框与 NMS？",
          level: "skip",
          explainHtml: R`<p>课堂停顿页，正式切入本专题压轴篇章——基于 Transformer 的集合预测检测器 DETR。</p>`
        },
        {
          id: "w10_11-p080",
          pageLabel: "p.80",
          pdfPage: 80,
          src: "assets/slides_hd/w10_11_p080.jpg",
          title: "DETR [ECCV2020] 核心原理：集合预测与二分图一对一匹配",
          level: "key",
          reviewBasis: "12/04 07:45–34:15、55:25–60:20：YOLO 输出、锚框聚类与 DETR。",
          explainHtml: R`<p>无论是两阶段 Faster R-CNN 还是早期单阶段 YOLO，都离不开两块手工打补丁的“拐杖”：<strong>锚框（Anchor）</strong>（预设框）和 <strong>NMS（非极大值抑制）</strong>（把同一物体周围堆叠的几十个重复框删剩一个）。</p>
          <p><strong>DETR（DEtection TRansformer，ECCV 2020）</strong>把常规 CNN 特征提取与 Transformer 编解码器结合，直接把目标检测重塑为<strong>集合预测问题（Direct Set Prediction）</strong>——让模型一次吐出最终不重复的检测结果集合！</p>
          <p><strong>凭什么不用 NMS 也不会出重复框？靠二分图最小代价一对一匹配（Bipartite Matching）：</strong></p>
          <ul>
            <li>看右上角两只海鸥的配对图：网络固定并行输出一组预测槽位（如 $N=100$ 个，图里示意 6 个彩色方块）；</li>
            <li>训练算损失前，用匈牙利算法在“预测集合”与“真实框集合”之间求全局总代价（同时考虑类别概率和框位置误差）最小的<strong>一对一匹配</strong>（图中红框配左海鸥、黄框配右海鸥）；</li>
            <li>每个真实物体<strong>只允许分配给唯一 1 个</strong>预测槽位去认领，其余未匹配的槽位全部强制监督输出 <strong>“no object”（$\varnothing$，无物体）</strong>！</li>
          </ul>
          <p>模型在训练时就被强迫学会“一个萝卜一个坑、绝不抢着框同一个物体”，推理时自然不会扎堆吐重框，因此彻底省去了 NMS 后处理！</p>`
        },
        {
          id: "w10_11-p081",
          pageLabel: "p.81",
          pdfPage: 81,
          src: "assets/slides_hd/w10_11_p081.jpg",
          title: "DETR 编解码完整架构与目标查询（Object Queries）",
          level: "normal",
          explainHtml: R`<p>顺着架构图中的四个虚线模块，完整走一遍 DETR 的数据流：</p>
          <ol>
            <li><strong>Backbone（CNN + 位置编码）</strong>：先用传统 CNN 提取图像特征图并展平为序列，<strong>叠加上二维空间位置编码（Positional Encoding）</strong>（否则置换不变的自注意力会丢掉像素的上下左右方位信息）；</li>
            <li><strong>Transformer Encoder（编码器）</strong>：对全图特征序列做全局自注意力，直接建模整幅图的长距离空间与上下文关系（轻松区分彼此紧贴、部分遮挡的多个物体）；</li>
            <li><strong>Transformer Decoder（解码器 + Object Queries）</strong>：输入 $N$ 个可学习的<strong>目标查询（Object Queries，图底彩色方块）</strong>。解码器内既做查询之间的<strong>自注意力</strong>（让各槽位互相“通气协调”，避免两个人抢同一个物体），又对编码器图像特征做<strong>交叉注意力</strong>去精准抓取目标外观与边界；</li>
            <li><strong>Prediction Heads（并行 FFN）</strong>：每个解码输出并行经过共享前馈网络（FFN），一步同步吐出 <code>(class, box)</code> 或 <code>no object</code>！</li>
          </ol>`,
          teacher: [
            {
              time: "2026-12-04 55:25–60:20",
              text: R`老师强调 DETR 是用一组目标查询并行产出候选框与类别，靠全局二分图一对一匹配约束预测唯一性，未匹配查询输出“无目标”，从而从根源上消除重复框。`
            }
          ]
        },
        {
          id: "w10_11-p082",
          pageLabel: "p.82",
          pdfPage: 82,
          src: "assets/slides_hd/w10_11_p082.jpg",
          title: "DETR 在 COCO 上的对比表与 COCO AP/AR 指标速查",
          level: "brief",
          explainHtml: R`<p><strong>左侧成绩单看两个关键事实：</strong>总体上 DETR（$42.0$ AP / 28 FPS）与 DETR-DC5-R101（$44.9$ AP）追平甚至超过深度调优的 Faster R-CNN-FPN；但拆开看大小物体差异极其鲜明——受益于全局注意力视野，<strong>DETR 的大物体 $\text{AP}_L$ 高达 $61.1$（远超 Faster R-CNN-FPN 的 $52.0$）</strong>，但<strong>小物体 $\text{AP}_S$ 仅 $20.5$（低于 Faster R-CNN-FPN 的 $24.2$）</strong>！</p>
          <p><strong>右侧蓝框 COCO 指标定义速查（常在论文与考题出现）：</strong></p>
          <ul>
            <li><strong>$\text{AP}$</strong>：IoU 从 $0.50$ 到 $0.95$ 每隔 $0.05$（共 10 个阈值）取平均的主指标；$\text{AP}_{50}$ 为 PASCAL VOC 宽松指标；$\text{AP}_{75}$ 为严格定位指标；</li>
            <li><strong>尺度分档</strong>：小物体 $\text{面积} &lt; 32^2$、中物体 $32^2 &lt; \text{面积} &lt; 96^2$、大物体 $\text{面积} &gt; 96^2$（单位：像素面积）；</li>
            <li><strong>平均召回率（AR）</strong>：$\text{AR}_{\max=1/10/100}$ 表示每图最多保留 1/10/100 个检测结果时的召回率，同样分 small / medium / large 三档。</li>
          </ul>`
        },
        {
          id: "w10_11-p083",
          pageLabel: "p.83",
          pdfPage: 83,
          src: "assets/slides_hd/w10_11_p083.jpg",
          title: "DETR 编码器自注意力可视化与超量泛化效果",
          level: "brief",
          explainHtml: R`<p>两张论文经典可视化佐证了 Transformer 全局建模的威力：</p>
          <ul>
            <li><strong>左图（编码器最后一层自注意力图）</strong>：画面里两头牛紧挨遮挡，但当把参考点分别放在不同牛身上时，注意力高亮区域精准包裹在各自完整轮廓上，表明编码器已经把重叠实例分得清清楚楚；</li>
            <li><strong>右图（分布外数量泛化）</strong>：尽管训练集里没有任何一张图出现超过 13 只长颈鹿，测试时拼接出 24 只以上长颈鹿的密集画面，DETR 依然稳定检出全部个体。</li>
          </ul>`
        },
        {
          id: "w10_11-p084",
          pageLabel: "p.84",
          pdfPage: 84,
          src: "assets/slides_hd/w10_11_p084.jpg",
          title: "DETR 的三大核心优点（结构关系与作用）",
          level: "normal",
          explainHtml: R`<p>相比两阶段 R-CNN 和经典 YOLO，DETR 带来的范式红利浓缩为三条核心优点：</p>
          <ol>
            <li><strong>真正的端到端训练与推理</strong>：彻底摆脱锚框生成、手工正负样本分配以及推理期繁琐的 <strong>NMS 后处理</strong>，从图像输入一步直接得到最终检测集合；</li>
            <li><strong>数学表述高度简洁</strong>：用一个统一的全局集合匹配损失，替代了传统检测器中层层堆砌的启发式工程超参数（锚框尺度、宽高比、正负样本 IoU 阈值、NMS 阈值等）；</li>
            <li><strong>对目标数量的天然灵活性</strong>：虽然模型固定输出 $N$ 个槽位，但通过引入“无物体（$\varnothing$）”类别吸收多余槽位，能够自然适配画面中目标数量从 0 个到几十个的动态变化。</li>
          </ol>`
        },
        {
          id: "w10_11-p085",
          pageLabel: "p.85",
          pdfPage: 85,
          src: "assets/slides_hd/w10_11_p085.jpg",
          title: "DETR 的主要局限",
          level: "normal",
          explainHtml: R`<p>去掉锚框和 NMS 并非没有代价，原始 DETR 暴露出四条明显局限（也是后续 Deformable DETR、RT-DETR 等改进工作的出发点）：</p>
          <ol>
            <li><strong>计算复杂度高（训练与推理开销大、收敛极慢）</strong>：Transformer 自注意力复杂度随特征图像素数呈平方级增长 $O((HW)^2)$，且动态一对一匹配初期不稳定，训练周期极长；</li>
            <li><strong>原始预测槽位数固定</strong>：受限于预设的 Object Queries 数量 $N$（如 100），单图可检出的目标总数存在硬上限；</li>
            <li><strong>缺少锚框提供的显式空间先验</strong>：模型仍需依赖前置 CNN 与外加位置编码获取空间结构，从零学习目标定位效率偏低；</li>
            <li><strong>对小物体的检测表现不够好</strong>：受限于自注意力的平方计算开销，原始 DETR 难以直接在高分辨率浅层特征图上运行，导致小目标 $\text{AP}_S$ 明显偏弱。</li>
          </ol>`,
          noteHtml: R`<p><strong>检测架构的比较维度：</strong>把三大检测范式放一起问优缺点时——① <strong>Faster R-CNN</strong>：两阶段精度稳、小目标好，但速度慢且依赖锚框与 NMS；② <strong>YOLO 系列</strong>：单阶段极快实时、工程生态强（且已发展出开放词表 YOLO-World/YOLOE），早期小目标与定位偏弱靠多尺度 FPN 补齐；③ <strong>DETR</strong>：集合预测 + 二分图匹配彻底端到端去锚框去 NMS，大目标全局推理强，但注意力算力大、训练慢、原始小目标偏弱。</p>`
        },
        {
          id: "w10_11-p086",
          pageLabel: "p.86",
          pdfPage: 86,
          src: "assets/slides_hd/w10_11_p086.jpg",
          title: "开源目标检测工具箱：Detectron2 与 MMDetection",
          level: "skip",
          explainHtml: R`<p>工程实战常用开源代码库参考：Facebook 的 <strong>Detectron2</strong> 与香港中文大学 OpenMMLab 的 <strong>MMDetection</strong>。做项目或课程实验可直接复用，非考试内容，略过即可。</p>`
        },
        {
          id: "w10_11-p087",
          pageLabel: "p.87",
          pdfPage: 87,
          src: "assets/slides_hd/w10_11_p087.jpg",
          title: "原版课件结束页（下一页紧接 12/04 课堂 10 分真题！）",
          level: "skip",
          explainHtml: R`<p>第十、十一周原版 PDF 课件到此结束。<strong>别急着划走——下一页完整收录了 12 月 4 日课堂用了半个多小时精讲的 10 分综合应用原题与标准采分点！</strong></p>`
        },
        {
          id: "w10_11-extra-yolo10",
          pageLabel: "课堂10分题",
          pdfPage: null,
          src: "assets/slides_hd/w10_11_extra_yolo10.jpg",
          title: "12/04 课堂 10 分原题：城市路口 YOLO 候选阈值权衡与紧急制动判断",
          level: "key",
          reviewBasis: "12/04 61:58–95:12：老师说明期末考题风格并组织分组讨论。",
          explainHtml: R`<p><strong>原题场景还原：</strong>智能汽车接近城市路口，下表为 YOLO 尚未按阈值过滤的单帧候选结果。<strong>筛选规则：置信度 $\ge$ 阈值时保留</strong>（仅比较 $0.50$ 与 $0.30$，其余筛选条件不变）：</p>
          <table>
            <thead>
              <tr><th>编号</th><th>实际情况（人工核验）</th><th>预测类别</th><th>置信度</th><th>真/假目标判定</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>A</strong></td><td>前方正常行驶的汽车</td><td>汽车</td><td>$0.94$</td><td>真实目标</td></tr>
              <tr><td><strong>B</strong></td><td>人行道上的行人</td><td>行人</td><td>$0.78$</td><td>真实目标</td></tr>
              <tr><td><strong>C</strong></td><td>被车辆部分遮挡的行人</td><td>行人</td><td>$0.43$</td><td><strong>真实目标（易漏检！）</strong></td></tr>
              <tr><td><strong>D</strong></td><td>路边广告牌中的人物图案</td><td>行人</td><td>$0.36$</td><td><strong>非真实行人（背景误报源！）</strong></td></tr>
            </tbody>
          </table>
          <p><strong>三问参考解答（严格对标 4 分 + 3 分 + 3 分采分点）：</strong></p>
          <ol>
            <li><strong>比较检测结果（4 分）</strong>：先明确真实目标为 A、B、C，D 是虚假干扰图案。
              <ul>
                <li><strong>阈值 $= 0.50$</strong>：满足置信度 $\ge 0.50$ 的保留结果为 <strong>A、B</strong>；<strong>漏检（FN）为 C</strong>（被车辆部分遮挡的行人 $0.43 &lt; 0.50$ 被过滤掉），<strong>无误检（FP）</strong>；</li>
                <li><strong>阈值 $= 0.30$</strong>：满足置信度 $\ge 0.30$ 的保留结果为 <strong>A、B、C、D</strong>；<strong>无漏检（FN）</strong>，<strong>误检（FP）为 D</strong>（路边广告牌人物图案 $0.36 \ge 0.30$ 被误报为真实行人）。</li>
              </ul>
            </li>
            <li><strong>权衡阈值设置（3 分）</strong>：<strong>阈值并非越低越安全！</strong>结合本例说清收益与代价：
              <ul>
                <li><strong>降低阈值的收益</strong>：提高召回率（Recall），把原本被过滤掉的高危真实目标——<strong>被车部分遮挡的行人 C</strong> 找回来，减少漏检带来的碰撞安全隐患；</li>
                <li><strong>降低阈值的代价</strong>：降低精确率（Precision），引入<strong>路边广告牌人物图案 D</strong> 这类假阳性误检；实车中频繁误报会导致系统无故急刹（<strong>幽灵刹车</strong>），不仅严重破坏驾乘体验，更可能引发后车追尾事故；</li>
                <li><strong>工程原则</strong>：应根据具体场景中「漏检代价」与「误报代价」的权衡来设定合适阈值，而非盲目压低。</li>
              </ul>
            </li>
            <li><strong>判断制动依据（3 分）</strong>：<strong>仅凭单帧检测的类别与置信度，不能决定立即紧急制动！</strong>
              <ul>
                <li><strong>核心理由</strong>：2D 目标检测只能回答画面中“有什么、置信度多高”，无法说明目标是否位于本车碰撞风险区或是否会侵入行驶路径（例如 A 只是前方正常行驶车辆、B 在人行道上未必横穿、D 甚至只是广告牌平面图案）；</li>
                <li><strong>必须补充的决策信息（任答两项以上即可拿满）</strong>：① 目标与本车的<strong>相对距离 / 空间位置（3D 坐标与所处车道）</strong>；② 目标与本车的<strong>相对速度、运动方向及本车当前车速</strong>；③ 目标的<strong>预计运动轨迹 / 碰撞时间（TTC）</strong>，以及多帧连续跟踪或多传感器（激光雷达/毫米波雷达）融合确认。</li>
              </ul>
            </li>
          </ol>`,
          noteHtml: R`<p><strong>课堂场景题的答题顺序：</strong>遇到同类“表格 + 阈值 + 车辆决策” 10 分大题，务必按三步走：① 先在草稿纸逐行标清每个候选是「真实目标」还是「干扰误报」并盯紧不等号是 $\ge$ 还是 $&gt;$；② 第 2 问一定落回本例的 <strong>C（收益：找回遮挡行人）</strong>与 <strong>D（代价：引入广告误报引发幽灵刹车）</strong>双面作答；③ 第 3 问先给明确结论“不能”，再说清检测与规划决策的边界，并列出至少两项具体物理运动量（相对距离、相对速度、预计轨迹等）。</p>`,
          teacher: [
            {
              time: "2026-12-04 62:00–95:12",
              text: R`本页为张老师 12 月 4 日课堂现场用超半小时讲练的 10 分真题，直指自动驾驶感知—阈值—决策的工程核心，期末综合应用题极易出现同类型变式，务必闭卷过一遍完整采分点。`
            }
          ],
          quizIds: ["q-w11-yolo10"]
        }
      ]
    }
  );
})();
