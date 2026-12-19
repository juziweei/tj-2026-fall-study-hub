(function () {
  const R = String.raw;
  window.AI_PAGES = window.AI_PAGES || [];
  window.AI_PAGES.push(
    {
      id: "u-w07",
      chapter: "mod2",
      shortTitle: "第7周 特征提取与降维（49页）",
      title: "第七周 · 特征提取（LBP / BoW）与子空间降维（PCA / LDA）",
      deck: "w07",
      pptLabel: "第七周_特征提取与降维_原版课件.pdf（49页）",
      replayLabel: "2026-10-30 录播回放（95:02）",
      slides: [
        {
          id: "w07-p001",
          pageLabel: "p.1",
          pdfPage: 1,
          src: "assets/slides_hd/w07_p001.jpg",
          title: "课程封面：特征提取",
          level: "skip",
          explainHtml: R`<p>第七周课件封面页，主题为传统视觉与模式识别中的<strong>特征提取与子空间降维</strong>，可直接跳过进入正文。</p>`
        },
        {
          id: "w07-p002",
          pageLabel: "p.2",
          pdfPage: 2,
          src: "assets/slides_hd/w07_p002.jpg",
          title: "什么是特征提取？手工特征在识别系统中的位置",
          level: "normal",
          explainHtml: R`<p>一张普通照片动辄几万甚至上百万个像素，里面混杂了大量背景、光照变化和无关噪声，直接把原始像素扔给传统分类器不仅算不动，还极易被干扰。<strong>特征提取</strong>做的事，就是把原始测量数据（如抠出来的人脸区域）浓缩成一组<strong>信息量高、冗余少</strong>的派生数值——也就是右边蓝色括号里的<strong>特征向量</strong>。</p>
          <p>看下面的流程图：原始图像先经过<strong>目标检测</strong>定位并裁出人脸，再经过<strong>特征提取</strong>变成一列数字，最后才能交给下周要学的分类器判断身份。在深度学习兴起之前，这套特征基本都靠人根据先验知识手工设计（Hand-crafted Features）。</p>`,
          noteHtml: R`<p><strong>建立正确认知：</strong>特征不一定非得是人嘴里说得出的“大眼睛、高鼻梁”，它可以是纹理编码直方图（LBP）、视觉词频统计（BoW），也可以是数学投影坐标（PCA / LDA）。</p>`,
          teacher: [
            {
              time: "10/30 回放 09:32–16:20",
              text: R`老师从这张流程图切入整讲：先框出目标区域，再把它编码成可比较的特征向量；特征提取和降维紧密相关，目的都是让后续学习和泛化更轻松。`
            }
          ]
        },
        {
          id: "w07-p003",
          pageLabel: "p.3",
          pdfPage: 3,
          src: "assets/slides_hd/w07_p003.jpg",
          title: "特征提取三大技术路线与四种代表方法",
          level: "normal",
          explainHtml: R`<p>这一页给出本周的全部内容地图，按思路来源分为三大类、共四种经典方法：</p>
          <ul>
            <li><strong>图像处理方法</strong>：<strong>局部二值模式（LBP）</strong>，靠比较像素与周围邻居的明暗次序来刻画局部纹理。</li>
            <li><strong>借鉴自然语言处理的方法</strong>：<strong>视觉词袋模型（BoW）</strong>，把局部图像块聚成“视觉词”，用词频直方图表示整幅图。</li>
            <li><strong>子空间降维方法</strong>：<strong>主成分分析（PCA）</strong>与<strong>线性判别分析（LDA）</strong>，用线性矩阵投影把高维像素向量压缩到低维子空间。</li>
          </ul>`,
          noteHtml: R`<p><strong>别把它们当成四个分类器！</strong>这四种方法输出的都是“特征向量”（即数据的更好表示），本身并不直接输出“这是张三还是李四”，真正做决策还要靠下周的 kNN、贝叶斯、SVM 等分类器或距离匹配规则。</p>`
        },
        {
          id: "w07-p004",
          pageLabel: "p.4",
          pdfPage: 4,
          src: "assets/slides_hd/w07_p004.jpg",
          title: "1. 局部二值模式（LBP）：基本定义与编码公式",
          level: "normal",
          explainHtml: R`<p><strong>LBP（Local Binary Pattern，1994 年提出）</strong>是一种极其轻巧高效的局部纹理算子，核心想法简单到用口算就能完成：<strong>不管像素绝对亮度是多少，只看周围邻居比中心亮还是暗</strong>。</p>
          <p>看图中的四步演示（以中心像素 $g_c = 65$ 为例）：</p>
          <ol>
            <li><strong>采样（Sample）</strong>：取中心像素周围 $P=8$ 个邻域像素 $g_p$。</li>
            <li><strong>作差（Difference）</strong>：逐个计算邻域减中心 $g_p - g_c$。</li>
            <li><strong>阈值二值化（Threshold）</strong>：按阶跃函数 $s(x)$ 把差值变成 0 或 1——只要邻居不小于中心（$g_p - g_c \ge 0$）就记 <code>1</code>，否则（中心严格大于邻居）记 <code>0</code>。</li>
            <li><strong>加权求和（Multiply by powers of two and sum）</strong>：按约定顺序给这 8 个二进制位分配权值 $2^0, 2^1, \dots, 2^7$ 并相加，得到该中心像素的 LBP 编码值：</li>
          </ol>
          <p>$$\operatorname{LBP}_{P,R} = \sum_{p=0}^{P-1} s(g_p - g_c)\,2^p,\qquad s(x)=\begin{cases}1, &amp; x \ge 0 \\ 0, &amp; x &lt; 0\end{cases}$$</p>
          <p>原图例子里前 4 位为 <code>1</code>、后 4 位为 <code>0</code>，算得 $1\times 1 + 1\times 2 + 1\times 4 + 1\times 8 = 15$。</p>`,
          noteHtml: R`<p><strong>为什么 LBP 抗光照变化？</strong>因为当整张图整体变亮或变暗（只要灰度满足严格单调递增变换）时，邻居与中心谁大谁小的次序根本不会变，二值比较结果保持不变！但普通 LBP <strong>不具备</strong>旋转不变性，且当邻居与中心灰度极其接近时，微小噪声就可能把 0 和 1 翻过来。</p>`
        },
        {
          id: "w07-p005",
          pageLabel: "p.5",
          pdfPage: 5,
          src: "assets/slides_hd/w07_p005.jpg",
          title: "LBP 五步完整编码流程与圆形邻域 (P,R) 扩展",
          level: "key",
          reviewBasis: "10/30 19:45–54:15：LBP 与词袋公共词典、频数统计。",
          explainHtml: R`<p>上一页只算出了<strong>单个像素</strong>的一个数字，那整张图或一个目标窗口怎么变成特征向量？按这五步走：</p>
          <ol>
            <li><strong>划分单元格（Cell）</strong>：把待分析窗口切成若干小格子（比如每个单元格 $16\times 16$ 像素）。</li>
            <li><strong>邻域逐一比较</strong>：对格内每个像素，沿固定起点与方向（顺时针或逆时针）与周围 8 个邻居逐一比较。</li>
            <li><strong>二值化并转十进制</strong>：中心大于邻居记 <code>0</code>，否则（邻居 $\ge$ 中心）记 <code>1</code>，拼成 8 位二进制并转成 0–255 的十进制数。</li>
            <li><strong>统计单元格直方图</strong>：数一数这个单元格里 0 到 255 每个 LBP 值各出现了多少次，形成一个 <strong>256 维直方图向量</strong>。</li>
            <li><strong>归一化并拼接</strong>：将每个单元格的直方图归一化后首尾串联起来，得到整个窗口的最终特征向量。</li>
          </ol>
          <p><strong>圆形邻域扩展 $(P,R)$</strong>：原始 $3\times 3$ 邻域太局促，因此推广为在半径为 $R$ 的圆周上均匀采样 $P$ 个点（右下角图展示了 $\operatorname{LBP}_{8,1}$、$\operatorname{LBP}_{16,2}$、$\operatorname{LBP}_{8,2}$），从而捕捉不同粗细尺度的纹理。</p>`,
          noteHtml: R`<p><strong>LBP 手算步骤：</strong>① 遍历起点、顺/逆时针方向以及 $2^0$ 对应哪一位必须提前固定（例如约定左上起顺时针为 $p=0,\dots,7$，中心 10、邻居 <code>[12, 8, 11, 9, 15, 10, 7, 13]</code>，得比较位 <code>[1, 0, 1, 0, 1, 1, 0, 1]</code>，对应 $1+4+16+32+128 = 181$，注意等于中心的 <code>10</code> 记 <code>1</code>！）；② 单个像素的 LBP 数只是纹理编码，<strong>各单元格直方图拼接起来</strong>才是最终特征向量。</p>`,
          teacher: [
            {
              time: "10/30 回放 19:45–31:45",
              text: R`老师强调 LBP 编码一定要写清遍历起点、方向和等号规则，否则同一个 $3\times 3$ 像素块会算出完全不同的十进制整数。`
            }
          ],
          quizIds: ["q-w07-lbp"]
        },
        {
          id: "w07-p006",
          pageLabel: "p.6",
          pdfPage: 6,
          src: "assets/slides_hd/w07_p006.jpg",
          title: "LBP 可视化效果：原始人脸与 LBP 纹理图",
          level: "normal",
          explainHtml: R`<p>把图上每个像素替换成它算出来的 LBP 数值（0–255），就得到了右边的 <strong>LBP 纹理图</strong>。对比左右两张图可以直观感受到：原来受光照影响的肤色明暗被大幅削弱了，而镜框、眉毛、眼睛、鼻孔、嘴唇边缘这些强局部纹理结构被清清楚楚地勾勒了出来。</p>`
        },
        {
          id: "w07-p007",
          pageLabel: "p.7",
          pdfPage: 7,
          src: "assets/slides_hd/w07_p007.jpg",
          title: "基于 LBP 的分块人脸描述：为什么要先切格子？",
          level: "normal",
          explainHtml: R`<p>如果把整张人脸直接统计成一张 256 维直方图，那么把眼睛和嘴巴上下颠倒，直方图结果居然一模一样——因为全局统计彻底扔掉了位置信息！</p>
          <p>这张图展示了人脸识别中的经典做法：先把人脸划分成规整的网格子块（例如 $7\times 7$ 块），每一块单独算一条局部 LBP 直方图，最后把所有块的直方图按顺序拼成长向量。这样既保留了每块内部的<strong>微观纹理</strong>，又保留了五官相对位置的<strong>宏观空间布局</strong>。</p>`
        },
        {
          id: "w07-p008",
          pageLabel: "p.8",
          pdfPage: 8,
          src: "assets/slides_hd/w07_p008.jpg",
          title: "LBP 完整提取流水线：从原图到特征向量",
          level: "normal",
          explainHtml: R`<p>这一页把前面四步串成一条清晰的工程流水线：<strong>输入灰度人脸图 → 逐像素编码生成 LBP 图像 → 统计各编码出现频率画出归一化 LBP 直方图 → 把直方图各柱高度排成一列，构成最终的 LBP 特征向量</strong>。拿到这列数字后，就能算两张图的距离或交给分类器训练。</p>`
        },
        {
          id: "w07-p009",
          pageLabel: "p.9",
          pdfPage: 9,
          src: "assets/slides_hd/w07_p009.jpg",
          title: "LBP 跨对象直方图对比示例",
          level: "brief",
          explainHtml: R`<p>展示三张不同人脸与一张埃菲尔铁塔建筑图的 LBP 纹理图及直方图对比。不同人、不同物体的局部纹理统计分布（直方图高低峰的位置和比例）差异明显，说明 LBP 直方图具备区分不同视觉内容的能力。快速看图建立直觉即可。</p>`
        },
        {
          id: "w07-p010",
          pageLabel: "p.10",
          pdfPage: 10,
          src: "assets/slides_hd/w07_p010.jpg",
          title: "2. 视觉词袋模型（BoW）：把一幅图像当作一篇文档",
          level: "normal",
          explainHtml: R`<p><strong>BoW（Bag of Words，视觉词袋）</strong>直接借用了自然语言处理里判断文章主题的绝妙点子：判断一篇文章讲的是体育还是财经，根本不需要分析复杂语法，只要把所有词语倒进一个“袋子”里，数一数“进球、裁判”和“股票、利率”各出现了多少次就八九不离十。</p>
          <p>搬到计算机视觉里：<strong>把图像局部块（特征）看作“视觉词”，把一整幅图像看作一篇“文档”</strong>。就像图中把蒙娜丽莎的眼睛、鼻子、嘴唇、脸颊一块块剪下来装进纸袋里，只要数袋子里各种视觉局部块出现的频率，就能表征这张图是什么物体。</p>`,
          noteHtml: R`<p><strong>顺手记住优缺点：</strong>丢掉词序（不计较局部块在图里的绝对位置），让表示对物体平移、轻微形变和遮挡更稳健；但代价是<strong>损失了空间结构信息</strong>——把五官乱摆拼成一张怪脸，它的词袋直方图和正常人脸几乎一模一样。</p>`
        },
        {
          id: "w07-p011",
          pageLabel: "p.11",
          pdfPage: 11,
          src: "assets/slides_hd/w07_p011.jpg",
          title: "视觉词袋跨类别示意：人脸、自行车与小提琴",
          level: "normal",
          explainHtml: R`<p>三列分别展示人脸、自行车、小提琴如何走完 BoW 流程：先从每张输入图里抠出有代表性的局部图像块（Key Image Patches），再统一映射到横轴的同一批视觉词上统计直方图。人脸的高柱子集中在五官类视觉词，自行车集中在车轮车架，小提琴集中在琴头音孔，三张直方图轮廓截然不同，后续分类器一眼就能把它们分开。</p>`
        },
        {
          id: "w07-p012",
          pageLabel: "p.12",
          pdfPage: 12,
          src: "assets/slides_hd/w07_p012.jpg",
          title: "BoW 两大核心步骤总览",
          level: "key",
          reviewBasis: "10/30 19:45–54:15：LBP 与词袋公共词典、频数统计。",
          explainHtml: R`<p>把图像变成词频直方图必须跨越一个大障碍：文本里天然有字典（每个汉字/单词固定），可图像里切出来的局部小块千奇百怪，连两只眼睛的像素都不可能完全相等，怎么数“词频”？</p>
          <p>BoW 用两大步解决这个难题：</p>
          <ol>
            <li><strong>检测图像特征并进行描述</strong>：从图像中采样出局部块，用局部描述子（如 LBP、Gabor、SIFT 等）把每个块变成数值向量。</li>
            <li><strong>构建视觉词典（码本，Codebook）</strong>：把训练集里所有图像的局部描述子聚成 $K$ 个簇，用聚类中心当“公共视觉词”，之后每张图只需把自己的局部块归到最近的词上数频次。</li>
          </ol>`,
          teacher: [
            {
              time: "10/30 回放 31:45–38:55",
              text: R`老师重点强调视觉词不是人工挑出来的固定汉字，而是靠无监督聚类从训练描述子里自动学出来的“公共词典”。`
            }
          ]
        },
        {
          id: "w07-p013",
          pageLabel: "p.13",
          pdfPage: 13,
          src: "assets/slides_hd/w07_p013.jpg",
          title: "BoW 特征采样方式一：滑动窗口法",
          level: "brief",
          explainHtml: R`<p>演示 BoW 第一步中采样局部图像块的第一种办法——<strong>滑动窗口法</strong>（如 Viola 等人 1999 年工作）：用一个固定尺寸的小红框从左上角到右下角逐行滑遍整张图，把每个窗口位置都截出来提取特征。过渡示例页，了解概念即可。</p>`
        },
        {
          id: "w07-p014",
          pageLabel: "p.14",
          pdfPage: 14,
          src: "assets/slides_hd/w07_p014.jpg",
          title: "BoW 特征采样方式二：规则网格法",
          level: "brief",
          explainHtml: R`<p>演示第二种采样办法——<strong>规则网格法</strong>（Vogel 2003、Fei-Fei 2005）：不再重叠滑扫，直接像切豆腐一样把整幅图划分成规整的方格块，实现极其简单且能覆盖背景纹理，常用于场景分类。连续动画过渡页，略看即可。</p>`
        },
        {
          id: "w07-p015",
          pageLabel: "p.15",
          pdfPage: 15,
          src: "assets/slides_hd/w07_p015.jpg",
          title: "规则网格描述子的维度膨胀问题（M×N×K）",
          level: "brief",
          explainHtml: R`<p>把图像切成 $M\times N$ 个网格块，若每个小块算出一个 $K$ 维特征描述子，直接拼起来的维度就是 $M\times N\times K$，维数巨大且对物体挪动位置极其敏感。这正好解释了为什么后面要把这些局部描述子汇总成固定 $K$ 维的词袋直方图。</p>`
        },
        {
          id: "w07-p016",
          pageLabel: "p.16",
          pdfPage: 16,
          src: "assets/slides_hd/w07_p016.jpg",
          title: "BoW 特征采样方式三：兴趣点检测法",
          level: "brief",
          explainHtml: R`<p>演示第三种采样办法——<strong>兴趣点（关键点）检测法</strong>（Csurka 2004、Fei-Fei 2005、Sivic 2005）：只在图像里角点、斑点、边缘变化剧烈的地方画圈采样（图中黄色椭圆），自动避开天空、路面等平坦无信息的区域，大幅减少冗余块数量。</p>`
        },
        {
          id: "w07-p017",
          pageLabel: "p.17",
          pdfPage: 17,
          src: "assets/slides_hd/w07_p017.jpg",
          title: "兴趣点局部块归一化与局部描述子计算",
          level: "brief",
          explainHtml: R`<p>兴趣点检测出来的椭圆区域大小、朝向各不相同，因此需经历三步小流水线：<strong>检测兴趣点图像块 → 几何归一化成统一尺寸和方向的标准圆块 → 计算特征描述子</strong>（例如前文刚学的 LBP 或 Gabor 滤波特征），把图像块变成固定长度的数字列向量。</p>`
        },
        {
          id: "w07-p018",
          pageLabel: "p.18",
          pdfPage: 18,
          src: "assets/slides_hd/w07_p018.jpg",
          title: "汇总局部描述子集合（动画过渡页）",
          level: "brief",
          explainHtml: R`<p>动画过渡页：对一幅图里检测出的成百上千个兴趣点全部执行归一化与描述，最终每张图都会产出一大堆局部特征向量，准备进入下一步“构建视觉词典”。</p>`
        },
        {
          id: "w07-p019",
          pageLabel: "p.19",
          pdfPage: 19,
          src: "assets/slides_hd/w07_p019.jpg",
          title: "构建视觉词典（码本）：汇聚训练集所有局部描述子",
          level: "normal",
          explainHtml: R`<p>进入 BoW 的灵魂环节——<strong>构建视觉词典（码本，Codebook）</strong>。第一步是把<strong>整个训练集所有图像</strong>提取出来的局部特征描述子全部汇总到一起，当作待聚类的原始样本池。</p>
          <p><strong>为什么必须用训练集统一建一本“公共词典”，而不能每张图各建各的？</strong>道理和查字典一样：只有大家共用同一本编号完全一致的词典，图 A 的第 2 维频次和图 B 的第 2 维频次代表的才是同一种局部纹理模式；如果每张图各自聚类，各图的“第 2 个词”风马牛不相及，得到的直方图根本没法比较距离或喂给分类器。</p>`
        },
        {
          id: "w07-p020",
          pageLabel: "p.20",
          pdfPage: 20,
          src: "assets/slides_hd/w07_p020.jpg",
          title: "向量量化（VQ）：通过聚类把连续描述子离散成视觉词",
          level: "normal",
          explainHtml: R`<p>把汇集起来的描述子投射到高维特征空间（右图中的黑点群），然后执行<strong>聚类（最常用 K-means）</strong>，把靠得近的相似描述子归为同一簇，算出每个簇的中心向量——这个“用有限个聚类中心代表连续空间里无数特征点”的过程就叫<strong>向量量化（Vector Quantization, VQ）</strong>。</p>
          <p>看左图：原来密密麻麻的黑点被分成了红、绿、青三组，每个聚类中心就是一个<strong>视觉词（码字，Codeword）</strong>。如果聚类设 $K=500$，我们就得到了一本含 500 个词的公共视觉词典。</p>`
        },
        {
          id: "w07-p021",
          pageLabel: "p.21",
          pdfPage: 21,
          src: "assets/slides_hd/w07_p021.jpg",
          title: "聚类后的图像块：同一簇代表同一种局部纹理模式",
          level: "normal",
          explainHtml: R`<p>把落入同一个聚类中心里的真实图像块排出来看，就能直观验证 VQ 的效果：同一簇的图像块往往具有高度相似的边缘朝向、亮暗跳变或纹理结构。也就是说，<strong>视觉词不是靠人工定义出来的“车轮”或“眼睛”语义部件，而是数据驱动聚出来的典型局部纹理原型</strong>。</p>`,
          noteHtml: R`<p><strong>概念防踩坑：</strong>不要把视觉词一概理解成具有明确人类语义的物体零件（如“左眼”“车灯”）；更多时候它只是某种斜边、格子或条纹的局部统计模式。</p>`
        },
        {
          id: "w07-p022",
          pageLabel: "p.22",
          pdfPage: 22,
          src: "assets/slides_hd/w07_p022.jpg",
          title: "基于视觉词典（码本）的图像表示：生成 K 维词频直方图",
          level: "key",
          reviewBasis: "10/30 19:45–54:15：LBP 与词袋公共词典、频数统计。",
          explainHtml: R`<p>公共词典建好并固定下来以后，来任意一张训练图或测试图（如右上角小汽车），按三步就能生成固定维度的 <strong>BoW 特征向量</strong>：</p>
          <ol>
            <li>用<strong>与建词典完全相同</strong>的方法检测图像块并计算局部描述子；</li>
            <li>对每个描述子，在公共词典里找距离最近的那个视觉词（相当于“贴上词号”）；</li>
            <li>统计词典中全部 $K$ 个视觉词在这张图里各出现多少次（未出现的维度记 <code>0</code>），做归一化后即得一张 $K$ 维<strong>词频直方图</strong>（左下图横轴是视觉词，纵轴是频率）。</li>
          </ol>
          <p><strong>极简手算例子</strong>：假设公共词典只有 3 个视觉词，某图抽出 5 个描述子，分别匹配到词号 <code>[1, 2, 2, 3, 2]</code>，则频数向量为 $(1, 3, 1)$，除以总数 5 归一化得最终 BoW 表示 $(0.2,\; 0.6,\; 0.2)$。</p>`,
          noteHtml: R`<p><strong>期末常问三件事：</strong>① 词典大小 $K$ 直接决定每张图 BoW 向量的维度，与原图抽出多少个局部块无关（所以不同分辨率、不同关键点个数的图都能变成同样长度的向量！）；② 测试集<strong>严禁重新聚类建新词典</strong>，必须复用训练集词典；③ 基本 BoW 丢弃空间排列，需要空间信息时可结合分块金字塔。</p>`,
          teacher: [
            {
              time: "10/30 回放 45:00–54:15",
              text: R`老师一步步走完从描述子聚类到直方图编码的闭环，反复强调训练集与测试集必须共享同一词典、同一特征提取与归一化规则，距离比较才有意义。`
            }
          ],
          quizIds: ["q-w07-bow"]
        },
        {
          id: "w07-p023",
          pageLabel: "p.23",
          pdfPage: 23,
          src: "assets/slides_hd/w07_p023.jpg",
          title: "BoW 应用案例：10 类自然与室内场景分类",
          level: "brief",
          explainHtml: R`<p>以下四页介绍 Renninger 与 Malik（2004）用 BoW 思想做场景分类的经典论文，把图像分成海滩、山脉、森林、城市、街道、农场、厨房、客厅、卧室、浴室共 10 类。案例展示页，快速浏览了解应用流程即可。</p>`
        },
        {
          id: "w07-p024",
          pageLabel: "p.24",
          pdfPage: 24,
          src: "assets/slides_hd/w07_p024.jpg",
          title: "场景分类纹理提取：高斯导数滤波器组",
          level: "brief",
          explainHtml: R`<p>该案例不用兴趣点，而是对<strong>每个像素</strong>用一组由高斯函数一阶导数和二阶导数构成的多尺度、多方向滤波器（左侧灰底小方阵）做卷积响应，得到每个像素的纹理响应向量并投到右侧特征空间等待聚类。</p>`
        },
        {
          id: "w07-p025",
          pageLabel: "p.25",
          pdfPage: 25,
          src: "assets/slides_hd/w07_p025.jpg",
          title: "构建 100 种通用纹理基元（Universal Textons）",
          level: "brief",
          explainHtml: R`<p>将所有训练场景图像的像素滤波响应聚成 100 个中心，右侧 $10\times 10$ 方格图就是学出来的 <strong>100 种通用纹理基元（视觉词典）</strong>，涵盖各种明暗条纹、边角和斑点质感。</p>`
        },
        {
          id: "w07-p026",
          pageLabel: "p.26",
          pdfPage: 26,
          src: "assets/slides_hd/w07_p026.jpg",
          title: "纹理基元直方图与卡方距离场景匹配",
          level: "brief",
          explainHtml: R`<p>测试阶段，把新图（右上角卧室图）每个像素的滤波响应分配到最近的纹理基元通道，画出 100 维直方图，再与库存已标注样本的直方图计算<strong>卡方距离（$\chi^2$ 距离）</strong>：</p>
          <p>$$d_{\chi^2}(h,g)=\frac{1}{2}\sum_{k:\, h_k+g_k &gt; 0}\frac{(h_k-g_k)^2}{h_k+g_k}$$</p>
          <p>看右侧结果：新图与卧室样本的卡方距离仅 $5.67$（最佳匹配），与海滩样本的距离高达 $4.17\times 10^3$，系统毫不犹豫判为卧室。了解直方图可用 $\chi^2$ 距离比对即可。</p>`
        },
        {
          id: "w07-p027",
          pageLabel: "p.27",
          pdfPage: 27,
          src: "assets/slides_hd/w07_p027.jpg",
          title: "3. 子空间方法引入：线性降维投影 y = Wx",
          level: "normal",
          explainHtml: R`<p>前两种方法（LBP / BoW）是手工构造纹理或词频直方图，现在进入本周下半场——<strong>子空间降维方法</strong>。思想非常干脆：把高维图像像素直接拉成长向量 $x$，乘以一个“矮胖”的投影矩阵 $W$，一键压成低维向量 $y$：</p>
          <p>$$y = Wx$$</p>
          <p>关键在于<strong>怎么挑投影方向 $W$</strong>。看右下角二维点云的例子：往左上–右下那条线投影，两堆点散开得很清楚（Good subspace projection）；如果往垂直方向投影，点全挤成一团信息全毁（Poor subspace projection）。接下来的 PCA 和 LDA，本质上就是两种挑选最优投影矩阵 $W$ 的数学准则。</p>`
        },
        {
          id: "w07-p028",
          pageLabel: "p.28",
          pdfPage: 28,
          src: "assets/slides_hd/w07_p028.jpg",
          title: "PCA 与 LDA 核心思想一句话对照",
          level: "normal",
          explainHtml: R`<p>先立住全节最高纲领，把接下来 20 页的脉络一网打尽：</p>
          <ul>
            <li><strong>主成分分析（PCA）</strong>：找一个投影矩阵，在<strong>最小二乘意义下最佳地重构/表示原始数据</strong>（让投影方差最大）；但它完全不看类别标签，保留的“主成分”不一定擅长区分类别。</li>
            <li><strong>Fisher 线性判别分析（LDA）</strong>：专门引入类别标签，找一个<strong>最能把不同类别拉开、同类别捏紧</strong>的投影矩阵。</li>
          </ul>`
        },
        {
          id: "w07-p029",
          pageLabel: "p.29",
          pdfPage: 29,
          src: "assets/slides_hd/w07_p029.jpg",
          title: "线性代数速查复习：矩阵维度、乘法、转置与逆",
          level: "brief",
          explainHtml: R`<p>进入 PCA/LDA 矩阵公式前的 10 秒热身：矩阵维度写为“行数 $\times$ 列数”；乘法 $A_{n\times m} B_{m\times p} = C_{n\times p}$ 要求中间维度相等；转置记 $A^T$；单位矩阵记 $I$；可逆方阵满足 $AA^{-1}=I$。后面写投影 $y_n = M^T \tilde x_n$ 和类内逆矩阵 $S_w^{-1}$ 时，随时拿维度对齐检查就不会写错转置。</p>`
        },
        {
          id: "w07-p030",
          pageLabel: "p.30",
          pdfPage: 30,
          src: "assets/slides_hd/w07_p030.jpg",
          title: "PCA 核心定义与最大方差投影思想",
          level: "key",
          reviewBasis: "10/30 54:15–85:30：PCA 最大方差、贡献率和 LDA 区分类别；69:05 的详细推导属参考页。",
          explainHtml: R`<p><strong>主成分分析（Principal Component Analysis, PCA）</strong>的四个核心标签必须烂熟于心：</p>
          <ul>
            <li><strong>无监督</strong>：全程只用样本特征 $x$，不需要类别标签。</li>
            <li><strong>去除线性相关性</strong>：把原本高度相关的原始变量，线性变换成一组彼此<strong>线性不相关</strong>的新变量（称为主成分）。</li>
            <li><strong>尽可能保留变异信息</strong>：丢弃变化很小的冗余维度，留住数据中变化最剧烈的结构。</li>
            <li><strong>红字核心目标</strong>：找到一组<strong>正交投影方向</strong>，使数据投影到低维子空间之后的<strong>方差最大化</strong>。</li>
          </ul>
          <p>看右侧斜向椭圆散点图：原本的横纵坐标强相关，PCA 找到两根相互垂直的新坐标轴——长箭头顺着点云拉得最长的方向（方差最大，第一主成分），短箭头垂直于它（方差次大，第二主成分）。如果只要 1 维，保留长箭头方向损失的信息最少。</p>`,
          noteHtml: R`<p><strong>补充直觉：</strong>在正交投影条件下，<strong>“投影后方差最大”与“从低维重构回高维时的均方误差最小”在数学上完全等价</strong>（勾股定理：样本到原点的总平方和不变，投影长度平方越大，垂直残差平方就越小）。另注意：主成分之间“不相关”不等于“统计独立”。</p>`
        },
        {
          id: "w07-p031",
          pageLabel: "p.31",
          pdfPage: 31,
          src: "assets/slides_hd/w07_p031.jpg",
          title: "PCA 数据预处理：均值、中心化与总散布矩阵 ST",
          level: "normal",
          explainHtml: R`<p>设我们有 $N$ 个 $D$ 维列向量样本 $X = \{x_n \in \mathbb{R}^D \mid n=1,\dots,N\}$（例如每张 $H\times W$ 图像按行拉成 $D = H\times W$ 维列向量），计算 PCA 前必须先走三步预处理：</p>
          <ol>
            <li><strong>求样本均值向量</strong>：$E(X) = \frac{1}{N}\sum_{n=1}^{N} x_n$（维度 $D\times 1$）。</li>
            <li><strong>中心化（去均值）</strong>：把每个样本都减去均值，将整团点云平移到原点附近：$\tilde x_n = x_n - E(X)$。</li>
            <li><strong>构造总散布矩阵 $S_T$</strong>：
              $$S_T = \sum_{n=1}^{N} \tilde x_n \tilde x_n^T$$
              因为 $\tilde x_n$ 是 $D\times 1$、$\tilde x_n^T$ 是 $1\times D$，外积相加得到的 $S_T$ 是一个 $D\times D$ 的对称半正定矩阵。</li>
          </ol>`,
          noteHtml: R`<p><strong>总散布矩阵 vs 协方差矩阵：</strong>协方差矩阵是在 $S_T$ 前面再乘 $\frac{1}{N}$ 或 $\frac{1}{N-1}$。乘一个正标量<strong>完全不改变特征向量的方向</strong>，也不会改变特征值的大小排序和贡献率比例，但<strong>会改变特征值本身的数值</strong>，算题时千万别把两种口径的特征值直接混在一起比。</p>`
        },
        {
          id: "w07-p032",
          pageLabel: "p.32",
          pdfPage: 32,
          src: "assets/slides_hd/w07_p032.jpg",
          title: "PCA 投影矩阵 M 与低维坐标表达式",
          level: "normal",
          explainHtml: R`<p>设投影矩阵 $M = [m_1, m_2, \dots, m_P] \in \mathbb{R}^{D\times P}$（目标维度 $P &lt; D$），它的 $P$ 个列向量 $m_1, \dots, m_P$ 就是我们要找的 $P$ 个投影方向。把 $D\times 1$ 的中心化样本 $\tilde x_n$ 映射到 $P\times 1$ 的低维坐标 $y_n$：</p>
          <p>$$y_n = M^T \tilde x_n \qquad (\text{维度校验：}(P\times D)(D\times 1) = P\times 1)$$</p>
          <p>拆开看第 $p$ 个分量，就是中心化样本向量与第 $p$ 个投影方向的内积：$y_{np} = m_p^T \tilde x_n$（$p=1,2,\dots,P$）。</p>`,
          noteHtml: R`<p><strong>对照 p.27 的符号 $y = Wx$：</strong>本页列向量约定下 $W = M^T$。考试或写代码时务必检查维数——千万别把 $D\times P$ 的 $M$ 不转置就直接左乘 $D\times 1$ 的样本向量，也别忘了新样本投影前一定要先减<strong>训练集的均值 $E(X)$</strong>。</p>`
        },
        {
          id: "w07-p033",
          pageLabel: "p.33",
          pdfPage: 33,
          src: "assets/slides_hd/w07_p033.jpg",
          title: "PCA 正交约束与向特征值问题的转化",
          level: "normal",
          explainHtml: R`<p>顺着刚才的内积公式 $y_{np} = m_p^T \tilde x_n$，我们可以把所有样本在第 $p$ 个方向上投影后的平方变化（正比于投影方差）写出来：</p>
          <p>$$\sum_{n=1}^{N} y_{np}^2 = \sum_{n=1}^{N} (m_p^T \tilde x_n)(\tilde x_n^T m_p) = m_p^T \left(\sum_{n=1}^{N}\tilde x_n \tilde x_n^T\right) m_p = m_p^T S_T m_p$$</p>
          <p>PCA 要求各投影方向满足两个条件：① 均为<strong>单位向量</strong>（$\|m_p\|=1$，避免靠拉长向量作弊放大数值）；② 彼此<strong>正交</strong>（$m_i^T m_j = 0, i\neq j$），从而保证得到的主成分彼此线性不相关。按最大方差依次挑方向，这个问题就自然转化为求<strong>总散布矩阵 $S_T$ 的特征值与特征向量</strong>。</p>`
        },
        {
          id: "w07-p034",
          pageLabel: "p.34",
          pdfPage: 34,
          src: "assets/slides_hd/w07_p034.jpg",
          title: "[仅供参考] PCA 拉格朗日约束优化建模",
          level: "brief",
          explainHtml: R`<p><strong>【先划重点：不用背推导！】</strong>本页顶部原 PPT 用醒目红字标明“仅供参考”——<strong>推导过程考试不要求手推，直接记 p.36 结论：选总散布矩阵 $S_T$ 最大特征值对应的特征向量即可！</strong></p>
          <p>若想顺便看懂数学来龙去脉，其实只有两行：最大化 $m_p^T S_T m_p$ 且约束单位长度 $m_p^T m_p = 1$，引入拉格朗日乘子 $\lambda$ 构造无约束函数：</p>
          <p>$$L(m_p, \lambda) = m_p^T S_T m_p + \lambda(1 - m_p^T m_p)$$</p>`,
          teacher: [
            {
              time: "10/30 回放 69:05",
              tag: "考试边界",
              text: R`老师明确说明这两页推导仅供参考，强烈建议计划读研的同学读懂，但课程考核不要求背诵拉格朗日手推过程，掌握原理和 p.36 结论即可。`
            }
          ]
        },
        {
          id: "w07-p035",
          pageLabel: "p.35",
          pdfPage: 35,
          src: "assets/slides_hd/w07_p035.jpg",
          title: "[仅供参考] 拉格朗日求导得出特征方程",
          level: "brief",
          explainHtml: R`<p><strong>【同上：考试不要求手推，直接记 p.36 结论！】</strong>对上一页的 $L(m_p, \lambda)$ 关于 $m_p$ 求导并令导数为零，立即得到标准特征方程：</p>
          <p>$$S_T m_p = \lambda m_p$$</p>
          <p>最妙的是下一步：两边同时左乘 $m_p^T$，利用单位向量约束 $m_p^T m_p = 1$，得出 $m_p^T S_T m_p = \lambda$。也就是说，<strong>沿着特征向量 $m_p$ 投影后保留下来的总方差，数值上恰好就等于它对应的特征值 $\lambda$</strong>！因此要让方差最大，选最大的特征值就水到渠成了。</p>`
        },
        {
          id: "w07-p036",
          pageLabel: "p.36",
          pdfPage: 36,
          src: "assets/slides_hd/w07_p036.jpg",
          title: "PCA 求解核心结论：按特征值从大到小选主成分",
          level: "key",
          reviewBasis: "10/30 54:15–85:30：PCA 最大方差、贡献率和 LDA 区分类别；69:05 的详细推导属参考页。",
          explainHtml: R`<p>这就是 PCA 最核心、最必须背牢的最终结论：对中心化样本构造出总散布矩阵 $S_T$ 并做特征分解后，把特征值从大到小排成 $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_D \ge 0$：</p>
          <ul>
            <li>第一主成分方向 $m_1$ = $S_T$ <strong>最大特征值</strong> $\lambda_1$ 对应的单位特征向量；</li>
            <li>第二主成分方向 $m_2$ = $S_T$ <strong>第二大特征值</strong> $\lambda_2$ 对应的单位特征向量；</li>
            <li>以此类推，想降到 $P$ 维，直接把前 $P$ 个最大特征值对应的单位特征向量拼成投影矩阵 $M = [m_1,\dots,m_P]$ 即可！</li>
          </ul>`,
          noteHtml: R`<p><strong>极简手算体验：</strong>设有 4 个二维样本 $(-2,-2), (-1,-1), (1,1), (2,2)$，均值恰好为 $(0,0)$，总散布矩阵 $S_T = \begin{bmatrix}10 &amp; 10 \\ 10 &amp; 10\end{bmatrix}$，算出特征值为 $\lambda_1 = 20,\; \lambda_2 = 0$。第一主方向为 $m_1 = (1,1)^T/\sqrt{2}$，投影坐标为 $[-2\sqrt{2}, -\sqrt{2}, \sqrt{2}, 2\sqrt{2}]$。因为 4 个点全在一条直线上，保留 1 维就拿走了 $100\%$ 的方差（零重构误差）！注：特征向量整体取负号 $-m_1$ 也是合法解，只是坐标整体反号，子空间不变。</p>`
        },
        {
          id: "w07-p037",
          pageLabel: "p.37",
          pdfPage: 37,
          src: "assets/slides_hd/w07_p037.jpg",
          title: "PCA 降维维数 k 的选择：累计方差贡献率",
          level: "key",
          reviewBasis: "10/30 54:15–85:30：PCA 最大方差、贡献率和 LDA 区分类别；69:05 的详细推导属参考页。",
          explainHtml: R`<p>实际工程里，到底该保留前 $k$ 个主成分（即目标维度 $k$ 设多大）？最常用的工具是看<strong>累计方差贡献率</strong>：</p>
          <p>$$r_k = \frac{\sum_{i=1}^{k}\lambda_i}{\sum_{i=1}^{D}\lambda_i}$$</p>
          <p>分子是前 $k$ 个最大特征值之和（保留下来的方差），分母是全部特征值之和（原始总方差）。看右侧曲线图：横轴是主成分个数 $k$，纵轴是累计方差贡献率。前十几个主成分时曲线陡峭爬升、迅速逼近 90%–95%，之后进入长长的平缓平台期——此时多加维度收益极小，拐点附近就是性价比最高的降维维数。</p>`,
          noteHtml: R`<p><strong>两个易混淆考点：</strong>① 课堂没有硬性规定必须取 90% 或 95%，不同任务应结合验证集分类效果确定 $k$（方差大的方向可能是光照或背景，未必最利于分类）；② $N$ 个样本中心化后至少有一个线性相关约束（和为零），所以 $S_T$ 的秩不超过 $\min(D, N-1)$，非零特征值最多只有 $\min(D, N-1)$ 个。</p>`,
          quizIds: ["q-w07-pca"]
        },
        {
          id: "w07-p038",
          pageLabel: "p.38",
          pdfPage: 38,
          src: "assets/slides_hd/w07_p038.jpg",
          title: "PCA 经典应用：特征脸（Eigenfaces）与 SVD 流程",
          level: "normal",
          explainHtml: R`<p>把 PCA 用到人脸识别上，就诞生了计算机视觉史上大名鼎鼎的<strong>特征脸（Eigenfaces）</strong>方法。给定 $N$ 幅尺寸为 $H\times W$ 的对齐灰度人脸图，完整五步走如下：</p>
          <ol>
            <li><strong>展平拼矩阵</strong>：把每张脸按列拉成 $M = H\times W$ 维列向量，排成 $M\times N$ 的数据矩阵。</li>
            <li><strong>算平均脸</strong>：求所有训练人脸的像素均值，得到 $M\times 1$ 的“平均脸”（右上角 Average face）。</li>
            <li><strong>减均值中心化</strong>：每张人脸都减去这张平均脸，得到零均值人脸矩阵 $X$。</li>
            <li><strong>奇异值分解（SVD）提取特征脸</strong>：对 $X$ 做经济型 SVD：$X = U\Sigma V^*$，取前 $P$ 个最大奇异值对应的<strong>左奇异向量</strong> $u_1,\dots,u_P$，把它们重新排成 $H\times W$ 图像，就是底下那排像幽灵面具一样的<strong>特征脸（Eigenfaces）</strong>！</li>
            <li><strong>投影与最近邻识别</strong>：把每个人的训练脸投到这 $P$ 张特征脸上，保存每个人的平均特征系数；来一张新人脸时，<strong>减去同一张训练平均脸</strong>后投影到同一特征脸空间，算系数距离，判为距离最近的那个人。</li>
          </ol>`,
          noteHtml: R`<p><strong>为什么用 SVD 而不直接求 $S_T = XX^T$ 的特征向量？</strong>因为图像像素数 $M$ 极大（比如 $100\times 100 = 10000$），直接算 $10000\times 10000$ 矩阵的特征分解太慢！而由 $XX^T = U\Sigma^2 U^T$ 可知，$X$ 的左奇异向量 $U$ <strong>在数学上就等价于</strong> $S_T$ 的特征向量，用经济型 SVD（如图中 MATLAB 的 <code>svd(X,'econ')</code>）计算量骤降。另注意：人脸必须先对齐尺寸和五官位置，否则位置偏移本身就会吃掉主要方差。</p>`,
          teacher: [
            {
              time: "10/30 回放 71:55–75:30",
              text: R`老师强调测试图必须沿用与训练集完全一致的对齐方式、展平顺序、平均脸和特征脸基向量，绝不能给每个人或测试图单独重算一套主成分。`
            }
          ]
        },
        {
          id: "w07-p039",
          pageLabel: "p.39",
          pdfPage: 39,
          src: "assets/slides_hd/w07_p039.jpg",
          title: "PCA 的核心局限性：方差大不等于好分类",
          level: "normal",
          explainHtml: R`<p>学完 PCA 和特征脸，立刻转折提出一个直击要害的问题：<strong>PCA 降维后用来分类，效果一定好吗？不一定！</strong></p>
          <p>症结就在两点：第一，PCA 是<strong>无监督方法</strong>，全程无视样本的类别标签；第二，它只认“总方差最大”的方向。如果一个数据集里不同拍摄角度、光照强弱造成的像素方差远远大于不同人脸五官的差异，PCA 选出来的前几个主成分就会把大部分精力拿去记录光线明暗，反而丢掉了真正区分身份的判别信息。</p>`
        },
        {
          id: "w07-p040",
          pageLabel: "p.40",
          pdfPage: 40,
          src: "assets/slides_hd/w07_p040.jpg",
          title: "线性判别分析（LDA）：有监督降维与 PCA 直观对比",
          level: "key",
          reviewBasis: "10/30 54:15–85:30：PCA 最大方差、贡献率和 LDA 区分类别；69:05 的详细推导属参考页。",
          explainHtml: R`<p>为了弥补 PCA 不看标签的短板，引出<strong>线性判别分析（Linear Discriminant Analysis, LDA）</strong>：</p>
          <ul>
            <li>是一种<strong>有监督</strong>降维方法（训练阶段必须使用类别标签）；</li>
            <li>核心目标不再是保留总方差，而是找一组<strong>最能把不同类别清晰分开</strong>的投影方向；</li>
            <li>找方向时同时权衡两股力：<strong>类内差异尽量小</strong>（自己人抱团）+ <strong>类间差异尽量大</strong>（不同类离得远）。</li>
          </ul>
          <p><strong>一定要把右图刻进脑子里！</strong>图中绿色数字 <code>1</code> 和红色数字 <code>2</code> 形成两条斜向平行的长条带。<strong>PCA</strong> 顺着点云拉得最长的斜线投影，结果绿红两类的投影分布严重叠在一起、根本没法分类；而 <strong>LDA</strong> 挑了垂直于条带的方向投影，两类在 1 维直线上瞬间干干净净分成了互不重叠的两座山峰！</p>`
        },
        {
          id: "w07-p041",
          pageLabel: "p.41",
          pdfPage: 41,
          src: "assets/slides_hd/w07_p041.jpg",
          title: "LDA 核心矩阵定义：类内散布 Sw 与类间散布 Sb",
          level: "normal",
          explainHtml: R`<p>怎么把“同类捏紧、异类推远”翻译成矩阵公式？假设共有 $C$ 个类别，第 $i$ 类有 $N_i$ 个样本，类均值为 $E(X_i) = \frac{1}{N_i}\sum_{n=1}^{N_i} x_{in}$，每类样本各自减去<strong>本类均值</strong>得到类内中心化向量 $\tilde x_{in} = x_{in} - E(X_i)$。定义两个 $D\times D$ 散布矩阵：</p>
          <ul>
            <li><strong>类内散布矩阵 $S_w$（Within-class scatter）</strong>：把每一类内部各样本偏离本类均值的散布全加起来，衡量“同类有多松散”：
              $$S_w = \sum_{i=1}^{C}\sum_{n=1}^{N_i} \tilde x_{in}\tilde x_{in}^T$$</li>
            <li><strong>类间散布矩阵 $S_b$（Between-class scatter）</strong>：衡量各类均值 $E(X_i)$ 偏离总均值 $E(X) = \frac{1}{C}\sum_{i=1}^{C} E(X_i)$ 有多远，即“异类中心拉得有多开”：
              $$S_b = \sum_{i=1}^{C} \bigl(E(X_i) - E(X)\bigr)\bigl(E(X_i) - E(X)\bigr)^T$$</li>
          </ul>`,
          noteHtml: R`<p><strong>课堂公式口径提醒：</strong>本页 $S_b$ 采用<strong>各类均值等权</strong>形式（且 $E(X)$ 是 $C$ 个类均值的算术平均）。另一常见教材写法是在求和项里乘上类别样本数 $N_i$ 并配合全体样本总均值。两套定义不能混用，复习与答题按本页课堂口径记即可。</p>`
        },
        {
          id: "w07-p042",
          pageLabel: "p.42",
          pdfPage: 42,
          src: "assets/slides_hd/w07_p042.jpg",
          title: "LDA Fisher 判别准则：最大化类间与类内散布之比",
          level: "normal",
          explainHtml: R`<p>数据沿方向 $m_p$ 投影后，类间散布变成标量 $m_p^T S_b m_p$，类内散布变成标量 $m_p^T S_w m_p$。想要“异类离得最远（分子大），同类挤得最紧（分母小）”，目标函数就是经典的 <strong>Fisher 判别比（广义瑞利商）</strong>：</p>
          <p>$$\arg\max_{m_p}\; \frac{m_p^T S_b m_p}{m_p^T S_w m_p}$$</p>
          <p>注意一个巧妙性质：把 $m_p$ 放大或缩小任意非零倍数 $c$，分子分母都会同时乘出 $c^2$ 并约掉，比值完全不变！为了固定唯一的解，我们总可以按比例缩放 $m_p$，强制令分母满足约束 $m_p^T S_w m_p = 1$。</p>`
        },
        {
          id: "w07-p043",
          pageLabel: "p.43",
          pdfPage: 43,
          src: "assets/slides_hd/w07_p043.jpg",
          title: "LDA 广义特征值求解与投影分类流程",
          level: "normal",
          explainHtml: R`<p>令分母 $m_p^T S_w m_p = 1$ 后，最大化分子等价于最小化 $-m_p^T S_b m_p$，写出拉格朗日函数 $L(m_p,\lambda) = -m_p^T S_b m_p + \lambda(m_p^T S_w m_p - 1)$，由极值条件（KKT 条件）求导即得<strong>广义特征向量问题</strong>：</p>
          <p>$$S_b m_p = \lambda S_w m_p \quad \Longrightarrow \quad S_w^{-1} S_b\, m_p = \lambda m_p \;\; (\text{当 } S_w \text{ 可逆时})$$</p>
          <p>同样选最大的几个特征值对应的特征向量组成投影矩阵。投影到新坐标系后，把所有训练样本和各类均值也投过去，来新样本时就能直接用距离度量（或接分类器）判别所属类别。</p>`,
          noteHtml: R`<p><strong>两大必记结论与 PCA/LDA 终极对比：</strong></p>
          <table class="nice-table">
            <thead><tr><th>对比维度</th><th>PCA（主成分分析）</th><th>LDA（线性判别分析）</th></tr></thead>
            <tbody>
              <tr><td>是否用类别标签</td><td>无监督（不用标签）</td><td>有监督（必须用标签）</td></tr>
              <tr><td>优化目标</td><td>最大总方差 / 最小重构误差</td><td>最大化类间散布与类内散布之比</td></tr>
              <tr><td>核心特征方程</td><td>$S_T m_p = \lambda m_p$</td><td>$S_b m_p = \lambda S_w m_p$（或 $S_w^{-1}S_b m_p = \lambda m_p$）</td></tr>
              <tr><td>最大有效维度</td><td>$\le \min(D, N-1)$</td><td><strong>$\le C - 1$</strong>（受类别数 $C$ 限制，二分类最多降到 1 维！）</td></tr>
              <tr><td>典型短板</td><td>方差大可能来自光照/背景，不利分类</td><td>高维少样本时 $S_w$ 易奇异不可逆</td></tr>
            </tbody>
          </table>`,
          quizIds: ["q-w07-lda"]
        },
        {
          id: "w07-p044",
          pageLabel: "p.44",
          pdfPage: 44,
          src: "assets/slides_hd/w07_p044.jpg",
          title: "高维少样本痛点：Sw 奇异时的 PCA + LDA 两步法",
          level: "normal",
          explainHtml: R`<p>上面把广义特征问题写成 $S_w^{-1}S_b m_p = \lambda m_p$ 时藏着一个致命前提：<strong>类内散布矩阵 $S_w$ 必须是非奇异（可逆）的</strong>！</p>
          <p>可在人脸识别等图像任务中，像素维度 $D$ 动辄几千上万，而训练样本总数 $N$ 往往只有几百（$N \ll D$），导致 $S_w$ 的秩最多只有 $N - C$，远远小于维度 $D$——矩阵必奇异，根本求不了逆！</p>
          <p><strong>经典工程破局——两步串行投影（PCA + LDA，即著名的 Fisherfaces 思路）：</strong></p>
          <ol>
            <li><strong>第一步先做 PCA</strong>：把超高维图像先降到低维空间（维度不超过 $N-C$），去掉零空间冗余，让该空间里的 $S_w$ 变成满秩可逆矩阵；</li>
            <li><strong>第二步再做 LDA</strong>：在降维后的特征上安全计算 $S_w^{-1}S_b$，提取出最具类别判别力的最终特征！</li>
          </ol>`,
          noteHtml: R`<p><strong>别迷信 LDA 永远赢 PCA：</strong>虽然 LDA 用了类别标签，但如果标签质量差、每类样本极少或者类分布高度非高斯，LDA 也未必处处碾压 PCA；工程上经常用“PCA 保结构 + LDA 强判别”组合发力。</p>`,
          teacher: [
            {
              time: "10/30 回放 81:00–85:30",
              text: R`老师结合人脸高维少样本的实际困境点明：不能对奇异的 $S_w$ 盲目求逆，先 PCA 降维再 LDA 是最经典的实战套路。`
            }
          ]
        },
        {
          id: "w07-p045",
          pageLabel: "p.45",
          pdfPage: 45,
          src: "assets/slides_hd/w07_p045.jpg",
          title: "LDA 应用：基于内容的图像检索引入",
          level: "brief",
          explainHtml: R`<p>最后四页展示 LDA 在基于内容的图像检索（CBIR）中的应用对比，下方给出交通标志、显示器、电话、汽车、人物等几类测试图像库示例。浏览引入即可。</p>`
        },
        {
          id: "w07-p046",
          pageLabel: "p.46",
          pdfPage: 46,
          src: "assets/slides_hd/w07_p046.jpg",
          title: "MEF（PCA）与 MDF（LDA）特征图像对比：谁怕光照？",
          level: "brief",
          explainHtml: R`<p>论文里把 PCA 提取的特征叫 <strong>MEF（最具表达能力特征）</strong>，把 LDA 提取的特征叫 <strong>MDF（最具判别能力特征）</strong>。看右侧两组人脸基图一目了然：上排 MEF 1–4 出现大片左黑右白阴影，说明 PCA 主方向被“光照方向变化”牵着鼻子走；下排 MDF 1–4 明显淡化了光照因素，聚焦于区分不同人的面部特征。</p>`
        },
        {
          id: "w07-p047",
          pageLabel: "p.47",
          pdfPage: 47,
          src: "assets/slides_hd/w07_p047.jpg",
          title: "MEF 空间与 MDF 空间多类样本分布对比",
          level: "brief",
          explainHtml: R`<p>左下两幅散点图对比了汽车、椅子、鼠标、数字、人脸、人体六类样本在二维投影下的位置：左边 MEF（PCA）空间中多类挤在原点附近交织难分；右边 MDF（LDA）空间里不同类别明显各自成团、彼此拉开。</p>`
        },
        {
          id: "w07-p048",
          pageLabel: "p.48",
          pdfPage: 48,
          src: "assets/slides_hd/w07_p048.jpg",
          title: "kNN 图像检索实测曲线：MDF 显著优于 MEF",
          level: "brief",
          explainHtml: R`<p>用欧氏距离 kNN 在两个空间做图像检索的最终成绩单：横轴是使用的特征维度，纵轴是首位检索命中率。可以看到 MDF（LDA，实线）只用 8 个特征就冲到接近 $1.0$，而 MEF（PCA，虚线）用到 14–18 个特征仍停在 $0.85$ 左右，印证了有标签检索任务中 LDA 判别特征的优势。</p>`
        },
        {
          id: "w07-p049",
          pageLabel: "p.49",
          pdfPage: 49,
          src: "assets/slides_hd/w07_p049.jpg",
          title: "课程致谢页",
          level: "skip",
          explainHtml: R`<p>第七周课件结束致谢页，可直接跳过进入第八周《传统匹配与分类》。</p>`
        }
      ]
    },
    {
      id: "u-w08",
      chapter: "mod2",
      shortTitle: "第8周 传统匹配与分类（62页）",
      title: "第八周 · 混淆矩阵、kNN、朴素贝叶斯、SVM 与多模态融合",
      deck: "w08",
      pptLabel: "第八周_传统匹配与分类_原版课件.pdf（62页）",
      replayLabel: "2026-11-06 录播回放（99:52）& 11/13 开场回顾",
      slides: [
        {
          id: "w08-p001",
          pageLabel: "p.1",
          pdfPage: 1,
          src: "assets/slides_hd/w08_p001.jpg",
          title: "课程封面：匹配与识别（传统方法）",
          level: "skip",
          explainHtml: R`<p>第八周课件封面页，主题为传统模式识别中的匹配、分类与多模态融合。可直接跳过进入正文。</p>`
        },
        {
          id: "w08-p002",
          pageLabel: "p.2",
          pdfPage: 2,
          src: "assets/slides_hd/w08_p002.jpg",
          title: "本周提纲：背景、kNN、贝叶斯、SVM 与融合",
          level: "normal",
          explainHtml: R`<p>拿到第七周提取出来的特征向量之后，本周解决模式识别的临门一脚——<strong>如何做分类决策，以及怎么科学评价分类器好坏</strong>。全周按五大块展开：背景与评价指标、K 近邻（k-NN）、朴素贝叶斯分类器、支持向量机（SVM）以及多模态融合。</p>`,
          teacher: [
            {
              time: "11/20 回放 94:30–95:15",
              tag: "期末点名重点",
              text: R`老师临下课明确把<strong>分类算法</strong>列为期末复习核心重点！本周的评价指标（混淆矩阵/ROC）、k-NN、朴素贝叶斯与 SVM 务必吃透每一个概念与公式。`
            }
          ]
        },
        {
          id: "w08-p003",
          pageLabel: "p.3",
          pdfPage: 3,
          src: "assets/slides_hd/w08_p003.jpg",
          title: "章节过渡页：背景",
          level: "skip",
          explainHtml: R`<p>第一部分“背景”的章节标题过渡页，直接跳过看下一页。</p>`
        },
        {
          id: "w08-p004",
          pageLabel: "p.4",
          pdfPage: 4,
          src: "assets/slides_hd/w08_p004.jpg",
          title: "通用视觉与模式识别系统流水线回顾",
          level: "normal",
          explainHtml: R`<p>用这张老朋友流程图串联两周课程：一张带复杂背景的生活照进来，先靠<strong>图像分割 / 目标检测</strong>把人脸抠出来，再用上周学的 LBP / BoW / PCA / LDA 做<strong>特征提取</strong>变成一列数字向量，最后送入本周的主角——<strong>分类模块</strong>，输出最终身份标签（例如“Herbert”）。</p>`
        },
        {
          id: "w08-p005",
          pageLabel: "p.5",
          pdfPage: 5,
          src: "assets/slides_hd/w08_p005.jpg",
          title: "什么是分类：将特征向量归入预定义离散类别",
          level: "normal",
          explainHtml: R`<p>一句话定义<strong>分类（Classification）</strong>：给一个输入特征向量 $X$，把它归到<strong>事先已经定义好的一组离散类别</strong>中的某一个（如图中机器人把混在一起的猫狗准确分拣到“猫框”和“狗框”）。右侧黄色卡片列出了传统经典分类器代表：逻辑回归、支持向量机（SVM）、决策树、K 近邻（k-NN）。</p>`
        },
        {
          id: "w08-p006",
          pageLabel: "p.6",
          pdfPage: 6,
          src: "assets/slides_hd/w08_p006.jpg",
          title: "分类与回归的核心对比",
          level: "key",
          reviewBasis: "11/06 07:50–41:50：分类任务、混淆矩阵、ROC、泛化曲线。",
          explainHtml: R`<p>监督学习最基本的二分法，看<strong>输出结果的数据类型</strong>就能一秒分清：</p>
          <ul>
            <li><strong>分类（Classification）</strong>：预测的是<strong>离散的类别标签</strong>（如识别这张脸是谁、判断前方物体是行人/车辆/交通锥），侧重把对象划归不同类别（模式识别视角）。</li>
            <li><strong>回归（Regression）</strong>：寻找自变量与因变量之间的映射关系，预测的是<strong>连续实数变量</strong>（如估计某人的具体年龄、预测房价或自动驾驶中前车距离与未来车速），侧重拟合连续变化规律（机器学习视角）。</li>
          </ul>`,
          teacher: [
            {
              time: "11/13 回放 00:35–02:40",
              text: R`老师在下一周开场专门回放本页并举自动驾驶实例：识别目标属于哪一类车辆是<strong>分类</strong>，预测它的精确坐标位置和行驶速度是<strong>回归</strong>。`
            }
          ]
        },
        {
          id: "w08-p007",
          pageLabel: "p.7",
          pdfPage: 7,
          src: "assets/slides_hd/w08_p007.jpg",
          title: "基于模型的人脸识别：未知样本与参考库比对",
          level: "normal",
          explainHtml: R`<p>以人脸识别作为具体场景，左侧是一张刚拍到的“未知”人脸，右侧是数据库里存好的“参考”人脸模板。根据实际业务要回答的问题不同，这种比对分裂成下一页的两种核心任务：<strong>身份识别（1:N）</strong>和<strong>身份验证（1:1）</strong>。</p>`
        },
        {
          id: "w08-p008",
          pageLabel: "p.8",
          pdfPage: 8,
          src: "assets/slides_hd/w08_p008.jpg",
          title: "身份识别（Identification，1:N）：我是谁？",
          level: "normal",
          explainHtml: R`<p><strong>身份识别（辨认）</strong>回答的是开放式问题——<strong>“我是谁？”</strong>（一对多，$1:N$）。系统事先不知道来者身份，只能拿这张脸的特征去和数据库里登记的 $N$ 个人的模板逐个比对，挑最匹配的那个输出。</p>
          <ul>
            <li><strong>计算开销特点</strong>：数据库规模 $N$ 越大，需要比对的次数越多，<strong>计算负荷随数据库规模同步增大</strong>；</li>
            <li><strong>常用评价指标</strong>：<strong>准确率（Accuracy）</strong>（例如刷脸找人、监控人像检索的命中率）。</li>
          </ul>`
        },
        {
          id: "w08-p009",
          pageLabel: "p.9",
          pdfPage: 9,
          src: "assets/slides_hd/w08_p009.jpg",
          title: "身份验证（Verification，1:1）：我是 Pok 吗？",
          level: "normal",
          explainHtml: R`<p><strong>身份验证（确认）</strong>回答的是是非题——<strong>“我是 Pok 吗？”</strong>（一对一，$1:1$）。比如手机刷脸解锁、机场刷护照过闸机，你已经声称了自己是谁，系统只需要调出 Pok 这一份模板做 <strong>1 次比对</strong>，看相似度是否超过阈值，决定接受还是拒绝。</p>
          <ul>
            <li><strong>计算开销特点</strong>：只比对一次，<strong>计算负荷与数据库大小完全无关</strong>；</li>
            <li><strong>核心评价指标</strong>：<strong>误接受率（FAR，False Accept Rate）</strong>——把冒充者放进来了；与<strong>误拒绝率（FRR，False Reject Rate）</strong>——把本人拒之门外了。</li>
          </ul>`,
          noteHtml: R`<p><strong>阈值权衡直觉：</strong>把相似度阈值调严（调高），冒充者更难蒙混过关（FAR 降低），但本人换个发型、戴副眼镜也可能刷不过（FRR 升高）；反之调松阈值则 FAR 升、FRR 降。两者此消彼长！</p>`
        },
        {
          id: "w08-p010",
          pageLabel: "p.10",
          pdfPage: 10,
          src: "assets/slides_hd/w08_p010.jpg",
          title: "二分类混淆矩阵（TP / FN / FP / TN）与两类错误",
          level: "key",
          reviewBasis: "11/06 07:50–41:50：分类任务、混淆矩阵、ROC、泛化曲线。",
          explainHtml: R`<p>把二分类的所有判断结果按“<strong>实际类别（行）</strong> $\times$ <strong>预测类别（列）</strong>”排成 $2\times 2$ 四格表，就是整个机器学习最基础的<strong>混淆矩阵</strong>：</p>
          <ul>
            <li><strong>TP（True Positive，真阳性）</strong>：实际是正类，也判成了正类 → <strong>正确命中</strong>；</li>
            <li><strong>FN（False Negative，假阴性 / 误拒绝 FR）</strong>：实际是正类，却漏判成了负类 → <strong>漏检（Type II Error）</strong>，就像漫画右图医生对着大肚子孕妇说“你没怀孕”；</li>
            <li><strong>FP（False Positive，假阳性 / 误接受 FA）</strong>：实际是负类，却误判成了正类 → <strong>误报（Type I Error）</strong>，就像漫画左图医生对着男病人说“你怀孕了”；</li>
            <li><strong>TN（True Negative，真阴性）</strong>：实际是负类，也判成了负类 → <strong>正确排除</strong>。</li>
          </ul>`,
          noteHtml: R`<p><strong>一秒不搞混四字母的诀窍：</strong>先看<strong>第二个字母</strong>（P/N）表示模型“<strong>预测</strong>它是正还是负”；再看<strong>第一个字母</strong>（T/F）表示这个预测“<strong>对不对</strong>”。例如 FP = 预测为 Positive，但预测错了（False），说明真实其实是 Negative！做应用题（如雨夜行人检测）时，第一步务必先声明“谁是正类”，才能定出谁是 FP、谁是 FN。</p>`
        },
        {
          id: "w08-p011",
          pageLabel: "p.11",
          pdfPage: 11,
          src: "assets/slides_hd/w08_p011.jpg",
          title: "混淆矩阵六大评价指标与公式全表",
          level: "key",
          reviewBasis: "11/06 07:50–41:50：分类任务、混淆矩阵、ROC、泛化曲线。",
          explainHtml: R`<p>根据混淆矩阵的四个格子，练习计算下面的指标，并辨认不同资料中的对应名称：</p>
          <table class="nice-table">
            <thead><tr><th>指标与别名</th><th>公式</th><th>人话含义</th></tr></thead>
            <tbody>
              <tr><td><strong>准确率（Accuracy）</strong></td><td>$\dfrac{TP + TN}{TP + TN + FN + FP}$</td><td>所有样本里总共猜对的比例</td></tr>
              <tr><td><strong>召回率（Recall）</strong> / 灵敏度（Sensitivity） / 真阳性率（TPR）</td><td>$\dfrac{TP}{TP + FN}$</td><td>所有<strong>真实正例</strong>里抓出来多少（防漏检看它）</td></tr>
              <tr><td><strong>特异度（Specificity）</strong> / 真阴性率（TNR）</td><td>$\dfrac{TN}{TN + FP}$</td><td>所有<strong>真实负例</strong>里正确排除多少（$1-\text{TNR}=\text{FPR}$）</td></tr>
              <tr><td><strong>精确率（Precision）</strong> / 查准率 / 阳性预测值（PPV）</td><td>$\dfrac{TP}{TP + FP}$</td><td>所有<strong>判为正例</strong>的里面真是正例的占多少（防误报看它）</td></tr>
              <tr><td><strong>F1 值（F1 Score）</strong></td><td>$\dfrac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}} = \dfrac{2TP}{2TP + FP + FN}$</td><td>精确率与召回率的<strong>调和平均值</strong>（兼顾查全与查准）</td></tr>
            </tbody>
          </table>`,
          noteHtml: R`<p><strong>分母速记法：</strong>① <strong>Recall（召回率）分母看第一行</strong>（$TP+FN$，全部真实正类）；② <strong>Specificity（特异度）分母看第二行</strong>（$TN+FP$，全部真实负类）；③ <strong>Precision（精确率）分母看第一列</strong>（$TP+FP$，全部预测正类）。<br><strong>为什么不能只看 Accuracy？</strong>如果 1000 个样本里只有 5 个故障/癌细胞（极度不平衡），一个将所有样本都判为正常的分类器准确率可达到 $99.5\%$，但它的 Recall 却是$0\%$！</p>`,
          quizIds: ["q-w08-cm"]
        },
        {
          id: "w08-p012",
          pageLabel: "p.12",
          pdfPage: 12,
          src: "assets/slides_hd/w08_p012.jpg",
          title: "受试者工作特征曲线（ROC）与 AUC 判别能力",
          level: "key",
          reviewBasis: "11/06 07:50–41:50：分类任务、混淆矩阵、ROC、泛化曲线。",
          explainHtml: R`<p>前面的指标都依赖某一个固定判定阈值；如果想全面评价一个输出连续打分的分类器在<strong>所有阈值</strong>下的综合本事，就要画 <strong>ROC 曲线（Receiver Operating Characteristic）</strong>：</p>
          <ul>
            <li><strong>两根坐标轴</strong>：横轴是<strong>假阳性率 $\text{FPR} = \frac{FP}{TN+FP} = 1 - \text{Specificity}$</strong>（误报代价，越左越小越好）；纵轴是<strong>真阳性率 $\text{TPR} = \frac{TP}{TP+FN} = \text{Recall}$</strong>（命中收益，越上越高越好）。</li>
            <li><strong>曲线怎么画出来</strong>：把分类阈值从最高慢慢降到最低，每个阈值都对应一组 $(\text{FPR}, \text{TPR})$ 坐标点（阈值越低，判为正的越多，TPR 和 FPR 同步变大），从左下角 $(0,0)$ 扫到右上角 $(1,1)$ 连成曲线。</li>
            <li><strong>AUC（曲线下面积）直接打分</strong>：
              <ul>
                <li>中图 <strong>AUC = 0.50</strong>：紧贴 $45^\circ$ 对角虚线，相当于抛硬币瞎猜，<strong>完全不具备判别能力</strong>；</li>
                <li>左图 <strong>AUC = 0.86</strong>：曲线明显鼓向左上角，说明分类器<strong>判别能力较好</strong>；</li>
                <li>右图 <strong>AUC = 1.00</strong>：直角紧贴左上角点 $(0,1)$（零误报同时百发百中），<strong>判别能力极佳</strong>。</li>
              </ul>
            </li>
          </ul>`,
          noteHtml: R`<p><strong>区分单个 Accuracy 与 AUC：</strong>Accuracy 受正负样本比例和具体阈值选取的双重影响；而 ROC/AUC 只衡量分类器把正样本排在负样本前面的排序能力，不依赖某一个死阈值。</p>`
        },
        {
          id: "w08-p013",
          pageLabel: "p.13",
          pdfPage: 13,
          src: "assets/slides_hd/w08_p013.jpg",
          title: "训练误差与预测误差：偏差、方差、欠拟合与过拟合",
          level: "key",
          reviewBasis: "11/06 07:50–41:50：分类任务、混淆矩阵、ROC、泛化曲线。",
          explainHtml: R`<p>把预测误差拆解成两股核心来源——<strong>偏差（Bias）</strong>和<strong>方差（Variance）</strong>，就能一眼诊断模型到底生了什么病：</p>
          <ul>
            <li><strong>偏差（Bias）</strong>：模型为了简化学习所做假设太死板，导致平均预测结果系统性地偏离真实规律；</li>
            <li><strong>方差（Variance）</strong>：模型太敏感，只要换一批训练数据，学出来的曲线就会剧烈摆动。</li>
          </ul>
          <p>看下方回归（左三图）与分类（右三图）对照：</p>
          <ul>
            <li><strong>欠拟合（Underfitting，高偏差、低方差）</strong>：模型过于简单（比如拿一次直线硬套弯曲散点），连数据的基本变化趋势都抓不住；</li>
            <li><strong>合适拟合（Appropriate-fitting）</strong>：曲线或分类边界平滑贴合真实规律，忽略零星噪声；</li>
            <li><strong>过拟合（Overfitting，低偏差、高方差）</strong>：模型过于复杂（如高次多项式或把每个孤立点强行圈起来的扭曲边界），把训练数据里的随机噪声也当真规律记忆下来，一旦换新数据立刻崩盘。</li>
          </ul>`
        },
        {
          id: "w08-p014",
          pageLabel: "p.14",
          pdfPage: 14,
          src: "assets/slides_hd/w08_p014.jpg",
          title: "理想分类器与泛化能力诊断表",
          level: "key",
          reviewBasis: "11/06 07:50–41:50：分类任务、混淆矩阵、ROC、泛化曲线。",
          explainHtml: R`<p>真正评判分类器行不行，看的不是它在训练集上背题背得多好，而是<strong>泛化能力</strong>——对<strong>从未见过的新数据（测试集）</strong>能分多准！看懂这张课堂原表就能秒答误差诊断题：</p>
          <table class="nice-table">
            <thead><tr><th>评价指标</th><th>分类器 1</th><th>分类器 2</th><th>分类器 3</th><th>理想分类器</th></tr></thead>
            <tbody>
              <tr><td>训练数据误差</td><td>10%</td><td>5%</td><td>0%</td><td>0%</td></tr>
              <tr><td>测试数据误差</td><td>20%</td><td>5%</td><td>10%</td><td>0%</td></tr>
              <tr><td>偏差 / 方差</td><td>高偏差 / 低方差</td><td>低偏差 / 低方差</td><td>低偏差 / 高方差</td><td>0 / 0</td></tr>
              <tr><td>诊断结论</td><td><strong>欠拟合</strong></td><td><strong>良好（实战首选）</strong></td><td><strong>过拟合</strong></td><td>完美（理论参照）</td></tr>
            </tbody>
          </table>
          <p><strong>读表核心逻辑</strong>：先看训练误差——如果连训练集都错很多（10%），大概率没学透（欠拟合）；如果训练误差为0%、测试误差为10%，说明泛化能力有待改善，可能出现过拟合。分类器 2 虽然训练误差不如分类器 3，但测试误差最低且没有泛化落差，才是三者中最好的模型！</p>`,
          teacher: [
            {
              time: "11/06 回放 37:30–41:50",
              text: R`老师对着这张表专门停下来提问：为什么训练误差为 0% 的分类器 3 反而比训练误差 5% 的分类器 2 差？核心就在“未见样本的泛化表现”。`
            }
          ]
        },
        {
          id: "w08-p015",
          pageLabel: "p.15",
          pdfPage: 15,
          src: "assets/slides_hd/w08_p015.jpg",
          title: "课堂提问停顿页（Question?）",
          level: "skip",
          explainHtml: R`<p>背景与评价指标部分结束后的课堂互动停顿页，直接跳过进入三大传统分类器的第一个——k 近邻。</p>`
        },
        {
          id: "w08-p016",
          pageLabel: "p.16",
          pdfPage: 16,
          src: "assets/slides_hd/w08_p016.jpg",
          title: "1. K 近邻（k-NN）：多数投票思想与绿点原题",
          level: "key",
          reviewBasis: "11/06 41:50–94:20、11/13 02:40–08:15：三类分类器讲解；11/20 94:30 点名分类算法。",
          explainHtml: R`<p><strong>k 近邻（k-Nearest Neighbors, k-NN）</strong>是最直白、“近朱者赤、近墨者黑”的传统分类器：想知道一个新对象属于哪一类，只需在训练集里找出离它最近的 $k$ 个邻居，让它们<strong>相对多数投票</strong>，票数最多的类别胜出！（如果 $k=1$，就直接照抄离它最近的那个唯一邻居的类别。）</p>
          <p><strong>必须掌握的课堂绿点原题（看右图）：</strong>正中间带问号的<strong>绿点</strong>是待分类样本，周围散落着红色三角形和蓝色正方形两类已知样本：</p>
          <ul>
            <li>当 <strong>$k=3$（实线内圆）</strong>：圈内包含 <strong>2 个红色三角形、1 个蓝色正方形</strong> → 票数 $2:1$，绿点判为<strong>红色三角形类</strong>；</li>
            <li>当 <strong>$k=5$（虚线外圆）</strong>：把圈扩大，除了内圈那 3 个点，还新纳入外环里的 2 个蓝色正方形，总计 <strong>3 个蓝色正方形、2 个红色三角形</strong> → 票数 $3:2$，绿点改判为<strong>蓝色正方形类</strong>！</li>
          </ul>`,
          noteHtml: R`<p><strong>两大做题细节：</strong>① 算 $k=5$ 时一定数的是<strong>整个外圆里的全部 5 个点</strong>，千万别只数内外圆夹层！② 多分类任务里采用“相对多数（得票第一即可）”，不强制要求超过半数（例如 3 类得票 2、1、1，2 票胜出）；二分类时习惯取<strong>奇数 $k$</strong> 以避免平票。</p>`,
          teacher: [
            {
              time: "11/06 回放 42:00–44:35 & 11/13 回放 02:40",
              tag: "课堂原题",
              text: R`老师连续两周都重点讲了这张绿点图！记住分工：<strong>距离</strong>决定哪 $k$ 个邻居有投票权，<strong>类别标签</strong>决定每一票投给谁；$k$ 选得不同，结果可能完全翻转。`
            }
          ],
          quizIds: ["q-w08-knn"]
        },
        {
          id: "w08-p017",
          pageLabel: "p.17",
          pdfPage: 17,
          src: "assets/slides_hd/w08_p017.jpg",
          title: "k 值大小对决策边界平滑度的影响（k=1 vs k=5）",
          level: "key",
          reviewBasis: "11/06 41:50–94:20、11/13 02:40–08:15：三类分类器讲解；11/20 94:30 点名分类算法。",
          explainHtml: R`<p>这三幅图直观展示了超参数 $k$ 如何左右 k-NN 的过拟合与欠拟合：</p>
          <ul>
            <li><strong>左图</strong>：原始红、蓝、绿三类二维散点分布，交界处有零星穿插的噪声点；</li>
            <li><strong>中图（$k=1$）</strong>：边界呈剧烈锯齿状，而且为了迎合混在蓝区里的单个红点/绿点，生生挖出好多“孤岛”——模型极易受单点噪声扰动（<strong>方差高、容易过拟合</strong>）；</li>
            <li><strong>右图（$k=5$）</strong>：孤立噪点被周围大多数邻居“投票压制”，孤岛消失，分类边界明显变得更加干净平滑，抗噪与泛化能力大幅提升。</li>
          </ul>`,
          noteHtml: R`<p><strong>那 $k$ 是不是越大越好？不是！</strong>如果 $k$ 设得过大（极端情况取 $k=N$ 全部样本），不管查哪里都只会输出全局样本数最多的那一类，局部小众类别会被彻底淹没，演变成严重的<strong>欠拟合（高偏差）</strong>。实战中需用验证集挑选合适的 $k$。</p>`
        },
        {
          id: "w08-p018",
          pageLabel: "p.18",
          pdfPage: 18,
          src: "assets/slides_hd/w08_p018.jpg",
          title: "k-NN 数学形式化定义与标签监督属性",
          level: "normal",
          explainHtml: R`<p>把 k-NN 写成规范的数学判别式：设带类别标签的训练样本为 $(x_{1j}, y_1), \dots, (x_{nj}, y_n)$，距离函数为 $d(X, x_{ij})$（例如欧氏距离 $\|X - x_{ij}\|_2$）：</p>
          <ul>
            <li><strong>当 $k = 1$ 时</strong>：若待测样本 $X$ 到样本 $x_{ij}$ 的距离严格小于到其他任意类别样本 $x_{ik}$ 的距离，即 $d(X, x_{ij}) &lt; d(X, x_{ik})$（$j \neq k$），则直接将 $X$ 分入类别 $y_j$；</li>
            <li><strong>当 $k &gt; 1$ 时</strong>：找出距离最小的 $k$ 个训练样本，统计它们的类别标签，按多数票归类。</li>
          </ul>`,
          noteHtml: R`<p><strong>千万别和第四周的 K-means 搞混！</strong>名字里都有 K 和距离，但 <strong>k-NN 是有监督分类器</strong>（训练集自带标签，用来给新样本判类），而 <strong>K-means 是无监督聚类</strong>（没有标签，用来把数据分簇，例如第七周 BoW 建视觉词典）。</p>`
        },
        {
          id: "w08-p019",
          pageLabel: "p.19",
          pdfPage: 19,
          src: "assets/slides_hd/w08_p019.jpg",
          title: "k-NN 算法标准七步执行流程",
          level: "normal",
          explainHtml: R`<p>简答题若让写 k-NN 算法流程，直接按课件这七步走，条理滴水不漏：</p>
          <ol>
            <li>加载全部带标签的训练数据；</li>
            <li>初始化选定的近邻个数 $K$；</li>
            <li>遍历训练集中的每一个样本：计算查询样本与当前样本的距离，将 <code>(距离, 样本索引)</code> 存入集合；</li>
            <li>将集合按距离<strong>从小到大（升序）</strong>排序；</li>
            <li>截取排在最前面的 $K$ 个条目；</li>
            <li>取出这 $K$ 个最近邻样本各自对应的类别标签；</li>
            <li>返回这 $K$ 个标签的<strong>众数（出现次数最多的类别）</strong>作为分类结果（若是做回归，则把众数改为求这 $K$ 个数值的平均值）。</li>
          </ol>`
        },
        {
          id: "w08-p020",
          pageLabel: "p.20",
          pdfPage: 20,
          src: "assets/slides_hd/w08_p020.jpg",
          title: "k-NN 的三大优点与三大缺点",
          level: "normal",
          explainHtml: R`<p>k-NN 是典型的“<strong>惰性学习（Lazy Learning）</strong>”——训练阶段几乎什么都不干、只把样本存下来，把所有算力全拖到预测阶段现算，由此形成了鲜明的优缺点对照：</p>
          <ul>
            <li><strong>三大优点</strong>：① 算法思想极简、易于编程实现；② 可灵活更换任意特征表示和距离度量函数（数值、图像直方图、二进制串都能用）；③ 当训练数据充足时，实际分类表现相当出色。</li>
            <li><strong>三大缺点</strong>：① 超参数 $k$ 需要人工反复验证确定，选小了易过拟合、选大了易欠拟合；② <strong>预测计算成本高</strong>（每来一个新样本，都得跟整个训练集算一遍距离并排序）；③ <strong>存储需求高</strong>（系统必须把所有参考训练样本完整留在内存里，无法像参数模型那样只存几个权重 $w,b$）。</li>
          </ul>`
        },
        {
          id: "w08-p021",
          pageLabel: "p.21",
          pdfPage: 21,
          src: "assets/slides_hd/w08_p021.jpg",
          title: "有效距离函数（度量 Metric）的三大公理",
          level: "brief",
          explainHtml: R`<p>k-NN 离不开“算距离”，那什么样的函数 $d: X \times X \to [0, \infty)$ 才配叫数学上合法的距离度量？必须同时满足三条公理（对任意 $x, y, z \in X$）：</p>
          <ol>
            <li><strong>同一性</strong>：$d(x, y) = 0$ 当且仅当 $x = y$（且非负，自己到自己距离为 0，不同两点距离严格大于 0）；</li>
            <li><strong>对称性</strong>：$d(x, y) = d(y, x)$（从 $x$ 到 $y$ 和从 $y$ 到 $x$ 一样远）；</li>
            <li><strong>三角不等式</strong>：$d(x, y) \le d(x, z) + d(z, y)$（两点之间直线最短，经第三点 $z$ 绕路绝不会更近）。</li>
          </ol>`
        },
        {
          id: "w08-p022",
          pageLabel: "p.22",
          pdfPage: 22,
          src: "assets/slides_hd/w08_p022.jpg",
          title: "连续向量常用距离：欧氏距离与曼哈顿距离",
          level: "normal",
          explainHtml: R`<p>针对连续实数特征向量 $p = (p_1, p_2)$ 与 $q = (q_1, q_2)$，最常用的两种距离函数：</p>
          <ul>
            <li><strong>欧氏距离（$L_2$ 距离）</strong>：最直观的平面直线距离（右图直角三角形的斜边长）：
              $$d(p,q) = \sqrt{(q_1 - p_1)^2 + (q_2 - p_2)^2}$$</li>
            <li><strong>曼哈顿距离 / 城市街区距离（$L_1$ 距离，图中标为“另一种形式”）</strong>：各坐标轴差值的绝对值之和（沿两条直角边走折线）：
              $$d(p,q) = |p - q| = |q_1 - p_1| + |q_2 - p_2|$$</li>
          </ul>`,
          noteHtml: R`<p><strong>实战避坑——先归一化再算距！</strong>假设特征 1 是年薪（范围 $0\text{–}100000$）、特征 2 是年龄（范围 $0\text{–}100$），直接算欧氏或曼哈顿距离，年薪差一点点就会把年龄差完全淹没。因此用距离分类前通常要把各维特征缩放到同一量纲。</p>`
        },
        {
          id: "w08-p023",
          pageLabel: "p.23",
          pdfPage: 23,
          src: "assets/slides_hd/w08_p023.jpg",
          title: "离散度量（Discrete Metric）：非黑即白的相等判定",
          level: "brief",
          explainHtml: R`<p>遇到非连续数值的离散符号或二进制数据时，最简单的距离定义叫<strong>离散度量（Discrete Metric）</strong>：</p>
          <p>$$d(p,q) = \begin{cases} 1, &amp; \text{if } p \neq q \\ 0, &amp; \text{if } p = q \end{cases}$$</p>
          <p>它只关心两个对象是不是完全一模一样：相等就记 <code>0</code>，只要有任何不同就一刀切记 <code>1</code>。缺点显而易见——对于较长的二进制码串，错 1 位和错 100 位都只输出 <code>1</code>，丢失了相似程度信息。下一页的汉明距离正是为此而来！</p>`
        },
        {
          id: "w08-p024",
          pageLabel: "p.24",
          pdfPage: 24,
          src: "assets/slides_hd/w08_p024.jpg",
          title: "汉明距离（Hamming Distance）与按位异或原题",
          level: "key",
          reviewBasis: "11/06 41:50–94:20、11/13 02:40–08:15：三类分类器讲解；11/20 94:30 点名分类算法。",
          explainHtml: R`<p><strong>汉明距离</strong>专门用来衡量<strong>长度相同的两个二进制串</strong>（或等长符号串）之间有多少个对应位置取值不同。核心运算就是<strong>按位异或（XOR，$\oplus$）</strong>——同位相同得 <code>0</code>、不同得 <code>1</code>，然后<strong>数结果里 <code>1</code> 的个数</strong>！</p>
          <p><strong>课堂图例演算：</strong>给定 $p = 1011$，$q = 1100$，逐位异或：</p>
          <ul>
            <li>第 1 位：$1 \oplus 1 = 0$（相同）</li>
            <li>第 2 位：$0 \oplus 1 = 1$（不同）</li>
            <li>第 3 位：$1 \oplus 0 = 1$（不同）</li>
            <li>第 4 位：$1 \oplus 0 = 1$（不同）</li>
          </ul>
          <p>得到 $p \oplus q = 1011 \oplus 1100 = 0111$，结果中共有 <strong>3 个 <code>1</code></strong>，所以汉明距离 $d(p,q) = 3$！</p>`,
          noteHtml: R`<p><strong>超级易错陷阱：</strong>绝不要把异或出来的二进制 <code>0111</code> 换算成十进制的 <code>7</code>！汉明距离统计的是<strong>不同比特位的个数</strong>（即 <code>0111</code> 里 <code>1</code> 的个数），答案是 <strong>3</strong>，不是 7！</p>`,
          teacher: [
            {
              time: "11/06 回放 58:40–61:20",
              text: R`老师现场手算了 $1011 \oplus 1100 = 0111 \to 3$，强调汉明距离与离散度量的区别：离散度量只区分相不相等（0 或 1），汉明距离保留了“有几位不一样”的精细数量。`
            }
          ],
          quizIds: ["q-w08-knn"]
        },
        {
          id: "w08-p025",
          pageLabel: "p.25",
          pdfPage: 25,
          src: "assets/slides_hd/w08_p025.jpg",
          title: "课堂提问停顿页（Question?）",
          level: "skip",
          explainHtml: R`<p>k 近邻部分结束后的课堂停顿页，直接跳过进入第二个传统分类器——朴素贝叶斯。</p>`
        },
        {
          id: "w08-p026",
          pageLabel: "p.26",
          pdfPage: 26,
          src: "assets/slides_hd/w08_p026.jpg",
          title: "2. 朴素贝叶斯分类器：概率视角与条件独立假设",
          level: "normal",
          explainHtml: R`<p>第二个经典传统分类器换了一条完全不同的思路——不再数邻居，而是用<strong>概率</strong>说话。<strong>朴素贝叶斯分类器（Naive Bayes Classifier）</strong>的两块基石非常清晰：</p>
          <ol>
            <li><strong>贝叶斯定理</strong>：$P(A\mid B) = \frac{P(A)P(B\mid A)}{P(B)}$，用训练数据反推出新样本属于各类别的后验概率；</li>
            <li><strong>“朴素（Naive）”强假设</strong>：假设在<strong>给定所属类别的条件下</strong>，输入的各个特征维度之间<strong>相互条件独立</strong>（互不扯后腿）。</li>
          </ol>
          <p>看右侧曲线图：异常类与正常类各自有一条类条件概率分布曲线，两条曲线相交处（比值等于 $1.0$）就是天然的决策阈值，交点两侧直观划分出 TN、FN、FP、TP 区域。</p>`
        },
        {
          id: "w08-p027",
          pageLabel: "p.27",
          pdfPage: 27,
          src: "assets/slides_hd/w08_p027.jpg",
          title: "如何构建类条件概率密度函数：同人与异人匹配分数分布",
          level: "brief",
          explainHtml: R`<p>公式里的似然 $p(y\mid \omega)$ 怎么从真实数据里估出来？其实和画<strong>图像直方图</strong>一模一样！课件以生物特征验证为例：</p>
          <ul>
            <li>收集大量<strong>不同人（Different-pair / Impostor）</strong>的比对得分，统计各分数段出现频率并平滑成曲线，得到左侧红峰 $p(y\mid \omega = I)$（不同人相似度普遍偏低）；</li>
            <li>收集大量<strong>同一人（Same-pair / Genuine）</strong>的比对得分，统计分布得到右侧蓝峰 $p(y\mid \omega = G)$（同一人相似度普遍偏高）。</li>
          </ul>
          <p>以后来了一个新得分 $y$，分别读出它在红峰和蓝峰上的纵坐标高度，就得到了该观测在两个类别下的似然值！</p>`
        },
        {
          id: "w08-p028",
          pageLabel: "p.28",
          pdfPage: 28,
          src: "assets/slides_hd/w08_p028.jpg",
          title: "贝叶斯定理的基本推导：联合概率的对称写法",
          level: "brief",
          explainHtml: R`<p>不要死记硬背贝叶斯公式，从最基本的<strong>联合概率乘法法则</strong>一行就能推出：</p>
          <p>$$P(A \cap B) = P(A\mid B)\,P(B) = P(B\mid A)\,P(A)$$</p>
          <p>两边同除以 $P(B)$（只要 $P(B) &gt; 0$），立刻得到：</p>
          <p>$$P(A\mid B) = \frac{P(A)\,P(B\mid A)}{P(B)}$$</p>
          <p>它的威力在于“因果倒推”：在已知 $A$ 发生时出现 $B$ 的概率 $P(B\mid A)$、以及 $A$ 与 $B$ 各自发生概率的前提下，反算出<strong>看到结果 $B$ 以后，原因 $A$ 发生的条件概率 $P(A\mid B)$</strong>。</p>`
        },
        {
          id: "w08-p029",
          pageLabel: "p.29",
          pdfPage: 29,
          src: "assets/slides_hd/w08_p029.jpg",
          title: "多事件贝叶斯公式：先验、似然、全概率与后验四要素",
          level: "key",
          reviewBasis: "11/06 41:50–94:20、11/13 02:40–08:15：三类分类器讲解；11/20 94:30 点名分类算法。",
          explainHtml: R`<p>设 $E_1, E_2, \dots, E_n$ 是随机试验中<strong>互斥且完备</strong>的 $n$ 个事件（即分类里的 $n$ 个互不重叠、覆盖全体的类别），观测到事件 $A$ 后，类别 $E_i$ 的后验概率为：</p>
          <p>$$P(E_i \mid A) = \frac{P(E_i) \cdot P(A \mid E_i)}{\sum_{j=1}^{n} P(E_j) \cdot P(A \mid E_j)}$$</p>
          <p>务必把四个专业名称与公式位置一一绑定：</p>
          <ul>
            <li><strong>先验概率（Prior）</strong> $P(E_i)$：看数据前，类别 $E_i$ 本身出现的比例；</li>
            <li><strong>似然（Likelihood）</strong> $P(A\mid E_i)$：假设属于 $E_i$ 类，观测到特征 $A$ 的概率；</li>
            <li><strong>边缘全概率（Evidence）</strong> $P(A) = \sum_{j=1}^{n} P(E_j)P(A\mid E_j)$：分母，用来把所有类别的后验概率归一化到和为 $1$；</li>
            <li><strong>后验概率（Posterior）</strong> $P(E_i\mid A)$：看完特征 $A$ 之后，样本属于 $E_i$ 类的最终概率。</li>
          </ul>`
        },
        {
          id: "w08-p030",
          pageLabel: "p.30",
          pdfPage: 30,
          src: "assets/slides_hd/w08_p030.jpg",
          title: "朴素贝叶斯多属性后验概率公式",
          level: "normal",
          explainHtml: R`<p>把上面的抽象事件换成具体的模式识别符号：令类别变量为 $Y \in \{y_1, y_2, \dots, y_k\}$，一个样本对应 $n$ 维属性向量 $X = (X_1, X_2, \dots, X_n)$。分类目标就是计算并比较每个类别 $y_i$ 的后验概率：</p>
          <p>$$P(Y = y_i \mid X_1 = x_1 \land X_2 = x_2 \land \dots \land X_n = x_n) = \frac{P(X \mid Y = y_i)\cdot P(Y = y_i)}{\sum_{m=1}^{k} P(X \mid Y = y_m)\cdot P(Y = y_m)}$$</p>
          <p>哪个类别算出来的后验概率最大，就把样本分到哪一类。</p>`
        },
        {
          id: "w08-p031",
          pageLabel: "p.31",
          pdfPage: 31,
          src: "assets/slides_hd/w08_p031.jpg",
          title: "破解组合爆炸：为什么要做条件独立性假设？",
          level: "key",
          reviewBasis: "11/06 41:50–94:20、11/13 02:40–08:15：三类分类器讲解；11/20 94:30 点名分类算法。",
          explainHtml: R`<p>这一页回答朴素贝叶斯最核心的两个“为什么”：</p>
          <ol>
            <li><strong>为什么比较大小时可以扔掉分母 $P(X)$？</strong>因为对于给定的同一个待测样本 $X=x$，无论你拿它去算猫、狗还是鸟的后验，分母 $P(X=x)$ 完全相同（公共正因子），所以 $P(Y\mid X) \propto P(X\mid Y)\cdot P(Y)$，只需比分子大小！</li>
            <li><strong>为什么必须强加“条件独立”假设？</strong>如果不假设独立，直接估计 $n$ 维联合似然 $P(x_1, x_2, \dots, x_n \mid Y)$，哪怕每维只取 0/1 两个值，组合数也高达 $2^n - 1$！一幅小图 $n=4096$，一个常规特征向量 $n=100$，训练集根本不可能见过所有组合，概率完全估不出来！</li>
          </ol>
          <p><strong>破局解法</strong>：假设给定类别 $Y=y_i$ 后，各特征 $X_1,\dots,X_n$ 彼此条件独立，把高维联合分布拆成 $n$ 个一维条件概率连乘，参数量瞬间从指数级 $O(2^n)$ 暴降为线性级 $O(n)$：</p>
          <p>$$p_i = P(y_i) \cdot \prod_{j=1}^{n} P(x_j \mid y_i)$$</p>`
        },
        {
          id: "w08-p032",
          pageLabel: "p.32",
          pdfPage: 32,
          src: "assets/slides_hd/w08_p032.jpg",
          title: "朴素贝叶斯完整分类决策算法",
          level: "normal",
          explainHtml: R`<p>把上一页的公式落地成可直接写代码/手算的四步判别算法：</p>
          <ol>
            <li>已知 $k$ 个互斥完备类别 $Y = \{y_1, \dots, y_k\}$ 各自的先验概率 $P(y_1), \dots, P(y_k)$（可直接用训练集中各类样本占比估计）；</li>
            <li>对每个类别 $y_i$，查出各维特征的类条件概率 $P(x_j\mid y_i)$，连乘算出类别得分 $p_i = P(y_i)\prod_{j=1}^{n} P(x_j\mid y_i)$；</li>
            <li>找出得分最大的那一项 $p_i = \max\{p_1, p_2, \dots, p_k\}$；</li>
            <li>直接输出该最大得分对应的类别 $y_i$ 作为分类结果！</li>
          </ol>`,
          noteHtml: R`<p><strong>注意区分“判类别”与“求真实后验概率”：</strong>只做分类决策时，直接比未归一化的分子得分 $p_i$ 就够了；但如果题目明确要求算出<strong>后验概率的具体数值</strong> $P(y_i\mid x)$，千万别忘了最后一步归一化：$\dfrac{p_i}{p_1 + p_2 + \dots + p_k}$！</p>`
        },
        {
          id: "w08-p033",
          pageLabel: "p.33",
          pdfPage: 33,
          src: "assets/slides_hd/w08_p033.jpg",
          title: "条件独立假设的链式法则数学拆解",
          level: "brief",
          explainHtml: R`<p>从严格概率链式法则出发，联合概率 $p(C_k, x_1, \dots, x_n)$ 本来必须层层嵌套展开：</p>
          <p>$$p(C_k, x_1, \dots, x_n) = p(x_1\mid x_2,\dots,x_n, C_k)\,p(x_2\mid x_3,\dots,x_n, C_k)\cdots p(x_n\mid C_k)\,p(C_k)$$</p>
          <p>而“给定类别 $C_k$ 后各特征条件独立”意味着 $p(x_1\mid x_2,\dots,x_n, C_k) = p(x_1\mid C_k)$——知道类别以后，其他特征对当前特征不再提供额外信息！把条件竖线右侧多余的 $x$ 全部删掉，上式就优雅地塌缩成极简连乘 $p(C_k)\prod_{j=1}^{n} p(x_j\mid C_k)$。</p>`
        },
        {
          id: "w08-p034",
          pageLabel: "p.34",
          pdfPage: 34,
          src: "assets/slides_hd/w08_p034.jpg",
          title: "朴素贝叶斯的优缺点、零概率平滑与数值下溢",
          level: "key",
          reviewBasis: "11/06 41:50–94:20、11/13 02:40–08:15：三类分类器讲解；11/20 94:30 点名分类算法。",
          explainHtml: R`<p>概念辨析与简答题常考本页全部要点，尤其要分清下面两个极容易混淆的工程缺陷及其对策：</p>
          <ul>
            <li><strong>三大优点</strong>：① 条件独立假设近似成立时分类准确率非常高；② 逻辑简洁易实现，只需统计概率，训练和预测速度飞快；③ 面对高维稀疏特征（如垃圾邮件文本词袋）表现依然出色。</li>
            <li><strong>三大缺点与标准对策</strong>：
              <ol>
                <li><strong>独立假设失效</strong>：当特征间强相关（例如图像相邻像素高度相关）时，估计出的后验概率会产生偏差、性能可能下降；</li>
                <li><strong>零概率（零频）问题</strong>：只要某一个特征取值在某类训练样本里从未出现过，$P(x_j\mid y_i) = 0$，一做连乘就会把整类得分瞬间一票否决归零！<strong>对策：平滑处理</strong>（如拉普拉斯加 1 平滑）；</li>
                <li><strong>数值下溢（数值消失）问题</strong>：把几十上百个像 $0.05$ 这样的极小正数连乘（$0.05^{100}$），结果迅速跌破计算机浮点数精度下限直接变 0！<strong>对策：取对数把连乘改为相加</strong>，$\ln P(y_i) + \sum_{j=1}^n \ln P(x_j\mid y_i)$，既防下溢又不改变大小排序。</li>
              </ol>
            </li>
          </ul>`,
          noteHtml: R`<p><strong>千万别把“零概率”和“连乘下溢”的解决办法张冠李戴！</strong>零概率是某个因子<strong>本来就是 0</strong>（取对数反而变 $-\infty$ 报错），必须靠<strong>平滑</strong>解决；数值下溢是每个因子都<strong>大于 0 但很小</strong>，连乘超出浮点精度，靠<strong>取对数变加法</strong>解决。</p>`,
          teacher: [
            {
              time: "11/06 回放 74:20–76:05",
              text: R`老师专门点出零频平滑和小数连乘数值消失这两个工程细节，复习时务必分别记住它们的成因和应对手段。`
            }
          ]
        },
        {
          id: "w08-p035",
          pageLabel: "p.35",
          pdfPage: 35,
          src: "assets/slides_hd/w08_p035.jpg",
          title: "课堂提问停顿页（Question?）",
          level: "skip",
          explainHtml: R`<p>贝叶斯分类器结束后的课堂停顿页，直接跳过进入本周压轴重头戏——支持向量机（SVM）。</p>`
        },
        {
          id: "w08-p036",
          pageLabel: "p.36",
          pdfPage: 36,
          src: "assets/slides_hd/w08_p036.jpg",
          title: "3. 支持向量机（SVM）：发展背景与线性超平面",
          level: "normal",
          explainHtml: R`<p>第三个也是传统机器学习时代战斗力最强的分类器——<strong>支持向量机（Support Vector Machine, SVM）</strong>，由 Vladimir Vapnik 于 1995 年提出（最早用于手写数字识别）。和关注全量分布的贝叶斯不同，SVM 的独门绝技是<strong>只死盯不同类别交界处的“边界数据”</strong>。</p>
          <p>先从最基础的<strong>线性分类器</strong>看起：</p>
          <p>$$f(x, w, b) = \operatorname{sign}(w \cdot x + b)$$</p>
          <ul>
            <li><strong>$w$</strong>：权重向量，几何上是分类超平面的<strong>法向量</strong>（图中蓝色箭头，垂直于紫色直线并指向正类一侧）；</li>
            <li><strong>$x$</strong>：输入数据向量（图中红色箭头）；</li>
            <li><strong>$b$</strong>：偏置项（课件称 scale value 标度值），决定超平面离原点的平移距离。</li>
          </ul>
          <p>紫色实线 $w^T x + b = 0$ 就是分界线：落在线右上方满足 $w\cdot x + b &gt; 0$ 判为正类（蓝圆），落在线左下方满足 $w\cdot x + b &lt; 0$ 判为负类（蓝方块）。</p>`
        },
        {
          id: "w08-p037",
          pageLabel: "p.37",
          pdfPage: 37,
          src: "assets/slides_hd/w08_p037.jpg",
          title: "线性 SVM 的几何直觉：哪条分界线最稳妥？",
          level: "normal",
          explainHtml: R`<p>把橙色圆点和蓝色方块在平面上分开的直线有无穷多条，哪怕把直线歪歪扭扭贴着某个橙点画过去，训练集准确率也是 100%。但那样画极其脆弱——新测试样本只要稍微带一点测量噪声，立刻跨线判错！</p>
          <p>因此线性 SVM 提出一条极具工程美感的准则：<strong>决策边界应该尽可能同时远离两个类别的边界样本</strong>，留出最宽的安全缓冲余量。</p>`
        },
        {
          id: "w08-p038",
          pageLabel: "p.38",
          pdfPage: 38,
          src: "assets/slides_hd/w08_p038.jpg",
          title: "撑出最大“安全通道”：两侧平行支持平面",
          level: "normal",
          explainHtml: R`<p>承接上一页的几何直觉：把中间那条分类实线 $w^T x + b = 0$ 同时向左下和右上平行外推，画出一对平行虚线，直到刚好顶住两类各自最靠前的样本点为止。这对虚线之间夹出来的空白走廊，就是两类之间的“安全通道”。谁画出的分界线能让这条走廊最宽，谁就是最优分类器！</p>`
        },
        {
          id: "w08-p039",
          pageLabel: "p.39",
          pdfPage: 39,
          src: "assets/slides_hd/w08_p039.jpg",
          title: "规范化两条支持平面与间隔 m 的定义",
          level: "normal",
          explainHtml: R`<p>给中间的决策超平面以及两侧顶住边界样本的虚线写上规范方程：因为把 $w$ 和 $b$ 同时乘以任意正数根本不改变分界线 $w^T x + b = 0$ 的位置，所以我们总能适当缩放 $(w, b)$，让两条平行虚线恰好分别落在 $+1$ 和 $-1$ 上：</p>
          <ul>
            <li>正样本侧支持平面：$w^T x + b = +1$；</li>
            <li>中间决策超平面：$w^T x + b = 0$；</li>
            <li>负样本侧支持平面：$w^T x + b = -1$。</li>
          </ul>
          <p>两条平行虚线之间的垂直距离记为<strong>间隔 $m$</strong>（图中粉红色双箭头）。接下来只需把“所有正点在 $+1$ 外侧、所有负点在 $-1$ 外侧”这两个方程合并成一个式子，就能写出数学优化模型。</p>`,
          noteHtml: R`<p><strong>读图必分清三条线：</strong>中间那条<strong>紫色实线</strong>才是真正用来判别新样本类别的决策边界；左右两条<strong>紫色虚线</strong>是用来撑开最大间隔的支持平面。</p>`
        },
        {
          id: "w08-p040",
          pageLabel: "p.40",
          pdfPage: 40,
          src: "assets/slides_hd/w08_p040.jpg",
          title: "统一约束不等式与支持向量的定义",
          level: "key",
          reviewBasis: "11/06 41:50–94:20、11/13 02:40–08:15：三类分类器讲解；11/20 94:30 点名分类算法。",
          explainHtml: R`<p>怎么把正、负样本的两条不等式合二为一？妙招是给类别标签赋值为 <strong>$y_i \in \{+1, -1\}$</strong>：</p>
          <ul>
            <li>对于正样本（$y_i = +1$），要求 $w^T x_i + b \ge +1$，乘上 $+1$ 还是 $y_i(w^T x_i + b) \ge 1$；</li>
            <li>对于负样本（$y_i = -1$），要求 $w^T x_i + b \le -1$，乘上 $-1$ 不等号反向，同样变成 $y_i(w^T x_i + b) \ge 1$！</li>
          </ul>
          <p>于是所有训练样本正确分类且守在间隔之外的统一条件就是：</p>
          <p>$$y_i(w^T x_i + b) \ge 1,\qquad \forall i$$</p>
          <p><strong>什么叫支持向量（Support Vectors）？</strong>就是右图中被<strong>红圈圈起来</strong>、恰好压在两条虚线上令上述不等式<strong>取等号</strong>的关键边界样本：</p>
          <p>$$y_i(w^T x_i + b) - 1 = 0$$</p>`,
          noteHtml: R`<p><strong>SVM 名字的由来：</strong>整个最优超平面完全由这寥寥几个取等号的“支持向量”撑住！其他远离边界的训练点哪怕被大量删掉，只要没动到支持向量，算出来的最优分界线纹丝不动。</p>`
        },
        {
          id: "w08-p041",
          pageLabel: "p.41",
          pdfPage: 41,
          src: "assets/slides_hd/w08_p041.jpg",
          title: "线性 SVM 核心推导：最大间隔 m = 2 / ||w||",
          level: "key",
          reviewBasis: "11/06 41:50–94:20、11/13 02:40–08:15：三类分类器讲解；11/20 94:30 点名分类算法。",
          explainHtml: R`<p>这一页的四行几何推导<strong>期末极可能要求手写或直接套算</strong>，跟着右图一步步看，其实高中向量投影就能推出来：</p>
          <ol>
            <li>在正支持平面（$w^T x + b = 1$）上任取一个支持向量 $x_+$，有 $x_+ \cdot w = 1 - b$；</li>
            <li>在负支持平面（$w^T x + b = -1$）上任取一个支持向量 $x_-$，有 $x_- \cdot w = -b - 1$；</li>
            <li>连接两点的绿色向量 $x_+ - x_-$ 通常是斜的，要算两条平行虚线之间的<strong>垂直间隔 $m$</strong>，把向量 $x_+ - x_-$ 投影到垂直于超平面的<strong>单位法向量</strong> $\dfrac{w}{\|w\|}$ 上：
              $$m = (x_+ - x_-) \cdot \frac{w}{\|w\|} = \frac{x_+ \cdot w - x_- \cdot w}{\|w\|}$$</li>
            <li>将前两步的结果代入分子，偏置项 $b$ 神奇地直接抵消：
              $$m = \frac{(1 - b) - (-b - 1)}{\|w\|} = \frac{2}{\|w\|}$$</li>
          </ol>`,
          noteHtml: R`<p><strong>做计算题必查口径：</strong>① 两条虚线之间的<strong>总间隔宽度</strong>是 $m = \dfrac{2}{\|w\|}$；若题目只问中间决策实线到一侧支持平面的<strong>单侧间隔</strong>，记得除以 2，即 $\dfrac{1}{\|w\|}$！② 记住 $y_i(w^T x_i + b) &gt; 0$ 只说明分类判对，必须达到 $\ge 1$ 才满足规范化间隔约束。</p>`,
          teacher: [
            {
              time: "11/06 回放 86:00–89:00",
              tag: "核心推导",
              text: R`老师在课上一步步推导了法向投影求间隔的过程，强调 $(x_+ - x_-)$ 未必垂直于超平面，必须点乘单位法向量 $w/\|w\|$ 才能算出真正的垂直间隔 $2/\|w\|$。`
            }
          ],
          quizIds: ["q-w08-svm"]
        },
        {
          id: "w08-p042",
          pageLabel: "p.42",
          pdfPage: 42,
          src: "assets/slides_hd/w08_p042.jpg",
          title: "硬间隔线性 SVM 标准约束优化问题",
          level: "normal",
          explainHtml: R`<p>刚推出间隔宽度 $m = \dfrac{2}{\|w\|}$，想让 $m$ <strong>最大化</strong>，就等价于让分母 $\|w\|$ <strong>最小化</strong>。为了去掉开根号方便数学求导（平方单调递增且 $\frac{1}{2}$ 刚好在求导时约掉系数 2），<strong>硬间隔线性 SVM</strong> 的最终标准优化问题写成：</p>
          <p>$$\min_{w, b}\; \frac{1}{2}\|w\|^2 \qquad \text{subject to}\quad y_i(w^T x_i + b) \ge 1,\quad \forall i$$</p>
          <p>这是一个漂亮的凸二次规划问题，只要样本线性可分，就可以求得全局最优间隔解。（括号中提到的“附录详细数学推导”即后文标了仅供参考的 p.57–61 对偶推导，复习时先掌握本页的标准约束式和间隔目标。）</p>`
        },
        {
          id: "w08-p043",
          pageLabel: "p.43",
          pdfPage: 43,
          src: "assets/slides_hd/w08_p043.jpg",
          title: "软间隔 SVM：松弛变量 ξi 与惩罚系数 C",
          level: "key",
          reviewBasis: "11/06 41:50–94:20、11/13 02:40–08:15：三类分类器讲解；11/20 94:30 点名分类算法。",
          explainHtml: R`<p>硬间隔要求训练集中<strong>每一个点</strong>都严丝合缝满足 $y_i(w^T x_i + b) \ge 1$，现实中只要混进一个标错标签的噪声点或者两类边界稍微有一丁点重叠，硬间隔立刻崩溃无解！</p>
          <p>解决办法是改用<strong>软间隔（Soft-Margin）SVM</strong>：允许每个样本 $i$ 拥有一个非负的“容错额度”——<strong>松弛变量 $\xi_i \ge 0$</strong>（见右图越过虚线跑进走廊里带 $\xi_j$ 的蓝方块），同时在目标函数里对总违规量施加权重为 $C &gt; 0$ 的惩罚：</p>
          <p>$$\min_{w, b, \xi}\; \frac{1}{2}\|w\|^2 + C\sum_{i=1}^{n} \xi_i \qquad \text{subject to}\quad y_i(w^T x_i + b) \ge 1 - \xi_i,\quad \xi_i \ge 0$$</p>
          <ul>
            <li><strong>读懂松弛变量 $\xi_i$ 的四个区间</strong>（理解约束的含义）：
              <ul>
                <li>$\xi_i = 0$：守规矩待在正确一侧的间隔外或支持平面上；</li>
                <li>$0 &lt; \xi_i &lt; 1$：越过本侧虚线跑进了间隔通道里，但<strong>仍在正确一侧、分类判对</strong>，只是产生了间隔损失；</li>
                <li>$\xi_i = 1$：刚好落在中间决策实线 $w^T x + b = 0$ 上；</li>
                <li>$\xi_i &gt; 1$：彻底跨过中线跑到对方区域，<strong>分类判错</strong>！</li>
              </ul>
            </li>
            <li><strong>惩罚参数 $C$ 的杠杆作用</strong>：<strong>$C$ 越大</strong>，对违规容忍度越低（逼近硬间隔，拼命把训练点全判对，容易被个别噪点带偏而<strong>过拟合</strong>）；<strong>$C$ 越小</strong>，越愿意牺牲少量异常点换取更宽阔、更稳健的间隔（容错强，但过小会<strong>欠拟合</strong>）。</li>
          </ul>`,
          teacher: [
            {
              time: "11/06 回放 91:00–94:20",
              text: R`老师特别提醒区分“越过支持平面进入间隔（$0 &lt; \xi_i &lt; 1$，其实仍判对了）”与“跨过决策中线（$\xi_i &gt; 1$，真正判错了）”这两种不同程度的违规。`
            }
          ],
          quizIds: ["q-w08-svm"]
        },
        {
          id: "w08-p044",
          pageLabel: "p.44",
          pdfPage: 44,
          src: "assets/slides_hd/w08_p044.jpg",
          title: "线性 SVM 的局限性：遇到非线性可分数据怎么办？",
          level: "normal",
          explainHtml: R`<p>对比左右两幅图：左图两类各占一边（Linearly Separable），一条直线搞定；右图绿色点被红色点围成了一个严严实实的<strong>同心圆环</strong>（Not Linearly Separable）。面对这种本质上的非线性分布，哪怕调遍软间隔惩罚参数 $C$，二维平面里无论怎么摆直线都分不开！这就逼出了 SVM 的第二大法宝——<strong>核方法</strong>。</p>`
        },
        {
          id: "w08-p045",
          pageLabel: "p.45",
          pdfPage: 45,
          src: "assets/slides_hd/w08_p045.jpg",
          title: "核方法与核技巧：映射到高维空间化曲为直",
          level: "normal",
          explainHtml: R`<p>面对二维平面里弯弯曲曲（甚至包成圈）的分界线，<strong>核方法（Kernel Method）</strong>给出了“降维打击”的逆向思路——<strong>升维</strong>！</p>
          <p>通过一个非线性映射 $\Phi(x)$，把原始低维数据搬到更高维的特征空间里（例如把平面点 $(x_1, x_2)$ 加上第三维 $x_1^2 + x_2^2$ 抬成三维抛物面，内圈绿点沉在碗底、外圈红点浮在碗沿），原本纠缠的数据在高维空间瞬间变成<strong>线性可分</strong>，拿一块平平的超平面 $w^T \Phi(x) + b = 0$ 一刀切开！</p>
          <p>而<strong>核技巧（Kernel Trick）</strong>的精髓在于：高维甚至无限维的 $\Phi(x)$ 直接算出来会炸内存，但借助<strong>核函数 $k(x_j, x_k) = \Phi(x_j)^T \Phi(x_k)$</strong>，只需要在原低维空间直接代公式算两两相似度，就能<strong>不显式计算高维坐标却得到等价的高维线性分类结果</strong>！</p>`
        },
        {
          id: "w08-p046",
          pageLabel: "p.46",
          pdfPage: 46,
          src: "assets/slides_hd/w08_p046.jpg",
          title: "三大常用核函数与正定核条件",
          level: "brief",
          explainHtml: R`<p>工程和考试中最常出现的三种标准核函数，请记住名字和表达式特点：</p>
          <ul>
            <li><strong>线性核（Linear Kernel）</strong>：$k(x_j, x_k) = x_j^T x_k$ —— 本质上就是不做升维的原始线性 SVM，适合高维本身近似线性可分的数据（如文本分类）；</li>
            <li><strong>多项式核（Polynomial Kernel）</strong>：$k(x_j, x_k) = (1 + x_j^T x_k)^d$（$d$ 为正整数）—— 隐式构造所有最高 $d$ 次的特征交叉项；</li>
            <li><strong>高斯核 / 径向基函数核（RBF Kernel）</strong>：$k(x_j, x_k) = \exp\!\left(-\dfrac{\|x_j - x_k\|^2}{2\sigma^2}\right)$（$\sigma &gt; 0$）—— 实战万金油，对应无限维映射，样本距离越近核值越接近 1、越远越趋近 0。</li>
          </ul>
          <p><strong>合法核函数的数学门槛</strong>：并不是随便编一个相似性函数就能当核用！它必须满足<strong>正定性</strong>（对所有样本构成的 $N\times N$ 核矩阵是正定的），这样才保证存在合法的高维内积空间，且整个 SVM 优化问题保持凸性、能在多项式时间内求出全局最优解。</p>`
        },
        {
          id: "w08-p047",
          pageLabel: "p.47",
          pdfPage: 47,
          src: "assets/slides_hd/w08_p047.jpg",
          title: "多项式核次数 d 对决策边界弯曲程度的影响",
          level: "brief",
          explainHtml: R`<p>用三张图对照看多项式核 $k(x_j, x_k) = (1 + x_j^T x_k)^d$ 中次数 $d$ 的效果：左图 A 为线性核（等价 $d=1$），只能画出硬邦邦的直线；中图 B 取 $d=2$，边界弯成顺滑的二次曲线，恰到好处地贴合两类分界趋势；右图 C 取 $d=5$，曲线弯曲自由度大增，拟合能力更强，但次数一味拉高也更容易贴着局部噪声拐弯而导致过拟合。</p>`
        },
        {
          id: "w08-p048",
          pageLabel: "p.48",
          pdfPage: 48,
          src: "assets/slides_hd/w08_p048.jpg",
          title: "RBF 核参数 γ 对边界复杂度与过拟合的影响",
          level: "brief",
          explainHtml: R`<p>工程库（如 scikit-learn）习惯把高斯核里的 $\dfrac{1}{2\sigma^2}$ 合并成一个超参数 $\gamma$，写作 $k(x_j, x_k) = \exp(-\gamma \|x_j - x_k\|^2)$。观察右侧 $3\times 3$ 对比图，记住 $\gamma$ 大小的变化铁律：</p>
          <ul>
            <li><strong>$\gamma$ 过小（等价 $\sigma$ 很大，如第一行 $\gamma = 0.005$）</strong>：高斯 bell 曲线摊得很扁很宽，边界僵硬平缓接近直线，容易<strong>欠拟合</strong>（图中精度仅 63.7%）；</li>
            <li><strong>$\gamma$ 适中（如中间行 $\gamma = 0.5, 1.0$）</strong>：边界圆润自然地包住各类分布，测试准确率冲到最高（90.1%–91.6%）；</li>
            <li><strong>$\gamma$ 过大（等价 $\sigma$ 极小，如底行 $\gamma = 7.0, 15.0$）</strong>：高斯峰尖得像一根细针，每个训练样本只影响自己脚下极小一圈，决策边界碎裂成一个个紧紧包住孤立点的“小泡泡”——典型的<strong>严重过拟合</strong>，测试精度跌回 74.9%！</li>
          </ul>`
        },
        {
          id: "w08-p049",
          pageLabel: "p.49",
          pdfPage: 49,
          src: "assets/slides_hd/w08_p049.jpg",
          title: "不同核函数在三类数据集上的实测效果对比",
          level: "normal",
          explainHtml: R`<p>把线性核、RBF 核和多项式核放到三套经典二维玩具数据集上同台竞技：第 1 行（月牙交错）和第 2 行（同心圆环）都是强非线性结构，<strong>RBF SVM</strong>（准确率 0.97、0.85）大幅领先线性 SVM（0.90、0.42）和低次多项式核；第 3 行本身近似线性可分，线性核与 RBF 核都能取得 0.90–0.97 的高分。直觉结论：不知道数据长啥样时，RBF 核往往是最稳的默认起点。</p>`
        },
        {
          id: "w08-p050",
          pageLabel: "p.50",
          pdfPage: 50,
          src: "assets/slides_hd/w08_p050.jpg",
          title: "课堂提问停顿页（Question?）",
          level: "skip",
          explainHtml: R`<p>支持向量机正文结束后的课堂停顿页，直接跳过进入本周最后一节——融合技术。</p>`
        },
        {
          id: "w08-p051",
          pageLabel: "p.51",
          pdfPage: 51,
          src: "assets/slides_hd/w08_p051.jpg",
          title: "4. 融合技术引入：单模态多算法与多模态联合决策",
          level: "normal",
          explainHtml: R`<p>任何单一特征或单一传感器都有盲区（比如光线一暗人脸识别就掉分，手指有水指纹就失灵）。<strong>融合（Fusion）</strong>的核心思想很简单——<strong>结合多份独立证据一起做决定</strong>，分成两条路线：</p>
          <ul>
            <li><strong>同一模态融合</strong>：只采一种数据（如人脸照片），但同时派上多套特征提取器（LBP + PCA）或多个分类器（kNN + SVM + 贝叶斯）互补决策；</li>
            <li><strong>不同模态（多模态）融合</strong>：像右图那样同时采集指纹、虹膜、人脸、掌纹、声纹、签名等多种生物特征（或在自动驾驶里联合摄像头、毫米波雷达与激光雷达），靠多源信息交叉验证把错误率压到极低。</li>
          </ul>`
        },
        {
          id: "w08-p052",
          pageLabel: "p.52",
          pdfPage: 52,
          src: "assets/slides_hd/w08_p052.jpg",
          title: "多模态融合的三个核心层级总览",
          level: "normal",
          explainHtml: R`<p>按照把多路信息拧成一股绳的<strong>时机早晚</strong>（对应识别流水线的三个阶段），融合技术明确分为三个层级——接下来三页逐一拆解，概念辨析题务必一眼认出各自处在流水线哪一环：</p>
          <ol>
            <li><strong>数据级融合（Data-level Fusion）</strong>：最早，在提特征之前就把原始观测数据混在一起；</li>
            <li><strong>特征级融合（Feature-level Fusion）</strong>：中期，各自先提特征向量，再合成一个融合特征向量喂给同一个分类器；</li>
            <li><strong>分数级融合（Score-level Fusion）</strong>：晚期，各自独立提特征、独立匹配打分，最后把多个匹配分数汇总作最终判决。</li>
          </ol>`,
          teacher: [
            {
              time: "11/13 回放 08:15–12:50",
              text: R`老师在第九周开场特意补讲了这几页融合内容，顺着“原始观测 → 特征向量 → 匹配分数”三个阶段把三种融合串在一起对比。`
            }
          ]
        },
        {
          id: "w08-p053",
          pageLabel: "p.53",
          pdfPage: 53,
          src: "assets/slides_hd/w08_p053.jpg",
          title: "数据级融合：在原始信号层面先行混合",
          level: "normal",
          explainHtml: R`<p><strong>数据级融合（早期融合）</strong>发生在特征提取之前。看图中的示例：把原始指纹信息（连续相位）与虹膜细节点在最底层直接混合（MIXING），生成一份合成数据 <code>IrisPrint</code>，然后再把这份混合数据送进<strong>唯一一套</strong>特征提取、匹配和决策模块。</p>
          <p><strong>优缺点速记</strong>：优点是保留了最完整、无损的底层原始信息；缺点是对不同传感器的时空同步、分辨率对齐和数据兼容性要求极高，跨模态（如图像+语音）通常很难直接做数据级融合。</p>`
        },
        {
          id: "w08-p054",
          pageLabel: "p.54",
          pdfPage: 54,
          src: "assets/slides_hd/w08_p054.jpg",
          title: "特征级融合：多路提特征后合并再送入同一分类器",
          level: "normal",
          explainHtml: R`<p><strong>特征级融合（中期融合）</strong>是先让各通道/各模态各自提取特征向量，再把它们合成一个联合特征向量，最后交给<strong>同一个分类器</strong>做决定。</p>
          <p>看图里的 RGB 人脸实例：把彩色人脸拆成 R、G、B 三个单通道图，分别做 LDA 提取特征——R 通道提 18 个特征、G 通道提 32 个特征、B 通道提 40 个特征；接着合并成一个 <strong>43 维的特征融合向量</strong>，送入分类器输出最终身份。</p>`,
          noteHtml: R`<p><strong>细看原图数字里的隐藏考点（11/13 课堂强调）：</strong>三路原特征加起来是 $18 + 32 + 40 = 90$ 维，可融合后的特征向量只有 <strong>43 维</strong>！这说明特征级融合<strong>并不是盲目把向量首尾直接拼接</strong>，往往还需要做归一化、特征选择或再次降维，剔除跨通道间的高度冗余特征，防止维度灾难。</p>`
        },
        {
          id: "w08-p055",
          pageLabel: "p.55",
          pdfPage: 55,
          src: "assets/slides_hd/w08_p055.jpg",
          title: "分数级融合：各路独立匹配打分后再汇总决策",
          level: "normal",
          explainHtml: R`<p><strong>分数级融合（晚期融合）</strong>把融合放到匹配打分之后：如图中人脸、指纹、虹膜三路完全独立运行——各自采集、各自提特征、各自和数据库模板比对，分别输出一个相似度匹配分数（<code>0.93</code>、<code>0.99</code>、<code>0.94</code>），最后把这三个标量分数送入融合模块（例如加权求和、均值、最大值/最小值规则）合并，做出最终“通过”或“拒绝”决策。</p>
          <p><strong>为什么分数级融合在工业界最受欢迎？</strong>因为它<strong>完全解耦</strong>！不同模态的底层数据结构、特征维数、分类算法哪怕天差地别，只要把各自吐出来的匹配分统一归一化到相同区间（如 $[0,1]$），就能即插即用地融合，而且某一路传感器临时失效时系统也能平滑降级。</p>`,
          noteHtml: R`<p><strong>三大传统分类器终极速选对照（配合本周复习）：</strong></p>
          <table class="nice-table">
            <thead><tr><th>分类器</th><th>核心决策依据</th><th>最怕什么 / 必记避坑点</th></tr></thead>
            <tbody>
              <tr><td><strong>k-NN</strong></td><td>算距离找最近 $k$ 个邻居多数投票</td><td>量纲不统一需归一化；测试算力与存储开销大；$k$ 过小过拟合、过大欠拟合</td></tr>
              <tr><td><strong>朴素贝叶斯</strong></td><td>先验 $\times$ 各维类条件似然连乘，选最大后验</td><td>零频数用<strong>平滑</strong>，连乘小数下溢用<strong>取对数</strong>；特征强相关时精度受限</td></tr>
              <tr><td><strong>SVM</strong></td><td>找最大间隔 $2/\|w\|$ 的超平面，非线性靠核技巧</td><td>支持向量取等号；软间隔 $0 &lt; \xi_i &lt; 1$ 仍判对；RBF 核 $\gamma$ 过大严重过拟合</td></tr>
            </tbody>
          </table>`
        },
        {
          id: "w08-p056",
          pageLabel: "p.56",
          pdfPage: 56,
          src: "assets/slides_hd/w08_p056.jpg",
          title: "正文结束分隔页（~~ 结束 ~~）",
          level: "skip",
          explainHtml: R`<p>第八周正文全部讲完！后面 p.57–p.61 是原课件附带的 SVM 对偶推导附录，均标注为“[仅供参考]”，备考期末可直接跳过。</p>`
        },
        {
          id: "w08-p057",
          pageLabel: "p.57",
          pdfPage: 57,
          src: "assets/slides_hd/w08_p057.jpg",
          title: "[仅供参考] 线性 SVM 原始问题与对偶形式引入",
          level: "skip",
          explainHtml: R`<p><strong>课件标注此页仅供参考，优先理解对偶形式的作用。</strong>本页仅作数学背景补充：原始问题直接优化权重向量 $w$；对偶形式把分类函数改写成训练样本内积的加权和 $f(x) = \sum_{i=1}^{N}\alpha_i y_i (x_i^T x) + b$，且只有支持向量对应的 $\alpha_i &gt; 0$。</p>`
        },
        {
          id: "w08-p058",
          pageLabel: "p.58",
          pdfPage: 58,
          src: "assets/slides_hd/w08_p058.jpg",
          title: "[仅供参考] 表示定理与对偶代入（一）",
          level: "skip",
          explainHtml: R`<p><strong>课件标注此页仅供参考，优先理解对偶形式的作用。</strong>利用表示定理把 $w = \sum_{j=1}^{N}\alpha_j y_j x_j$ 代入 $f(x) = w^T x + b$，将预测式全写成样本两两内积的形式。</p>`
        },
        {
          id: "w08-p059",
          pageLabel: "p.59",
          pdfPage: 59,
          src: "assets/slides_hd/w08_p059.jpg",
          title: "[仅供参考] 表示定理与对偶展开（二）",
          level: "skip",
          explainHtml: R`<p><strong>课件标注此页仅供参考，优先理解对偶形式的作用。</strong>承接上一页的动画展开，将目标函数 $\|w\|^2$ 和约束条件也展开为只含样本内积 $x_j^T x_k$ 的形式。</p>`
        },
        {
          id: "w08-p060",
          pageLabel: "p.60",
          pdfPage: 60,
          src: "assets/slides_hd/w08_p060.jpg",
          title: "[仅供参考] 非线性 SVM 对偶形式与内积优势",
          level: "skip",
          explainHtml: R`<p><strong>课件标注此页仅供参考，优先理解对偶形式的作用。</strong>若只想知道对偶形式为何重要，记一句话就够：对偶目标里训练样本<strong>只以两两内积 $x_j^T x_k$ 的形式出现</strong>，这正是后面能无缝替换成核函数 $k(x_j, x_k) = \Phi(x_j)^T\Phi(x_k)$ 的数学前提。</p>`
        },
        {
          id: "w08-p061",
          pageLabel: "p.61",
          pdfPage: 61,
          src: "assets/slides_hd/w08_p061.jpg",
          title: "[仅供参考] 将对偶内积直接替换为核函数",
          level: "skip",
          explainHtml: R`<p><strong>课件标注此页仅供参考，优先理解对偶形式的作用。</strong>把上一页对偶式中的所有 $x_j^T x_k$ 一键换成核函数 $k(x_j, x_k)$，即得非线性核 SVM 的完整优化式与判别式。</p>`
        },
        {
          id: "w08-p062",
          pageLabel: "p.62",
          pdfPage: 62,
          src: "assets/slides_hd/w08_p062.jpg",
          title: "课程致谢页",
          level: "skip",
          explainHtml: R`<p>第八周课件结束致谢页，可直接跳过进入第九周《从传统分类到深度学习与卷积网络》。</p>`
        }
      ]
    }
  );
})();
