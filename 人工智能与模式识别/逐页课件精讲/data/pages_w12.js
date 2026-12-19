(function () {
  const R = String.raw;
  window.AI_PAGES = window.AI_PAGES || [];
  window.AI_PAGES.push(
    {
      id: "u-w12a",
      chapter: "mod5",
      shortTitle: "第12周(上) 上采样、转置卷积与 U-Net（p.1–39）",
      title: "第十二周（上）· 自编码器、上采样/转置卷积、FCN / SegNet / U-Net / V-Net",
      deck: "w12",
      pptLabel: "第十二周_语义分割与SAM_原版课件.pdf（p.1–39）",
      replayLabel: "2026-12-11（00:00–61:05 & 81:46–87:54 期末示范）",
      slides: [
        {
          id: "w12-p001",
          pageLabel: "p.1",
          pdfPage: 1,
          src: "assets/slides_hd/w12_p001.jpg",
          title: "课程封面：人工智能与模式识别（第十二周）",
          level: "skip",
          explainHtml: R`<p>第十二周课程封面页（授课教师：张元建）。本周课件具有图像到图像的编解码、上采样与转置卷积、FCN / SegNet / U-Net / V-Net、Transformer 分割与 SAM 扩展。课堂期末示范集中于上采样和转置卷积的操作步骤。</p>`
        },
        {
          id: "w12-p002",
          pageLabel: "p.2",
          pdfPage: 2,
          src: "assets/slides_hd/w12_p002.jpg",
          title: "语义分割回顾：逐像素着色的视觉直观",
          level: "brief",
          explainHtml: R`<p>开篇用人物服饰精细分割图唤醒记忆：不同于图像分类只给整图一个标签、目标检测只画矩形边界框，<strong>语义分割要给图像里的每一个像素都涂上代表其类别的颜色</strong>（比如右图色卡里的头发、外套、裙子、裤子、鞋包与背景各对应一种固定颜色）。</p>
          <p>带着这个目标往后看：既然输出是一张与原图等大的像素级彩色标签图，网络就不能只“把图越卷越小”，而必须解决<strong>“编码压缩后再把分辨率放大回去”</strong>的问题。</p>`
        },
        {
          id: "w12-p003",
          pageLabel: "p.3",
          pdfPage: 3,
          src: "assets/slides_hd/w12_p003.jpg",
          title: "深度学习七大架构全景：监督学习与无监督学习",
          level: "key",
          reviewBasis: "12/11 00:00–05:25 与 11/20 25:55–29:50：回顾网络架构总览。",
          explainHtml: R`<p>本页把整门课见过的 7 类深度学习架构按“是否需要人工标注真值（Ground Truth）”分成左右两大阵营，并用<strong>两个红框</strong>锁定本讲的主角：</p>
          <ul>
            <li><strong>监督学习（1–5）</strong>：包含前馈神经网络（1）、卷积神经网络（2）、循环神经网络（3）、<strong>编码器—解码器架构（4，红框重点）</strong>以及视觉 Transformer（5）。其中第 4 类接收图像/文本经编码器压成表征，再由解码器还原为等尺寸预测图，正是语义分割的标准骨架。</li>
            <li><strong>无监督学习（6–7）</strong>：包含<strong>自编码器（6，红框重点）</strong>与生成对抗网络 GAN（7）。自编码器同样是编码器—解码器结构，但它的“真值”就是输入图像本身（<code>Exact copy of input</code>），因此无需人工标注就能从海量无标签数据中学会有用的特征表征。</li>
          </ul>`
        },
        {
          id: "w12-p004",
          pageLabel: "p.4",
          pdfPage: 4,
          src: "assets/slides_hd/w12_p004.jpg",
          title: "图像到图像网络应用（一）：风格迁移",
          level: "brief",
          explainHtml: R`<p>展示“图像进、图像出（Image-to-Image）”的第一类应用——<strong>艺术风格迁移</strong>：将内容图（如海滩、人像、埃菲尔铁塔）的结构与参考风格图（如梵高《星夜》、水彩油画）的纹理笔触通过编码器提取后在特征空间融合（如 AdaIN），再经解码器重建为新图像。右下角同步提示：生成式图像技术（AIGC）在版权归属、肖像权与真实性方面存在伦理与法律边界。</p>`
        },
        {
          id: "w12-p005",
          pageLabel: "p.5",
          pdfPage: 5,
          src: "assets/slides_hd/w12_p005.jpg",
          title: "图像到图像网络应用（二）：超分辨率重建",
          level: "brief",
          explainHtml: R`<p>展示第二类“图像到图像”应用——<strong>超分辨率重建（Super-Resolution）</strong>：把模糊的低分辨率图像放大恢复出清晰高频细节。底部对比了传统双三次插值（Bicubic，画面偏糊）、以均方误差优化的 <code>SRResNet</code>（PSNR 数值高但纹理略平滑）以及引入对抗损失的 <code>SRGAN</code>（毛发和帽饰纹理更符合人眼清晰感）。</p>
          <p>注意它与语义分割的异同：两者都要<strong>放大空间分辨率</strong>，但超分追求恢复像素级的真实外观纹理，而语义分割追求恢复清晰的<strong>类别语义边界</strong>。</p>`
        },
        {
          id: "w12-p006",
          pageLabel: "p.6",
          pdfPage: 6,
          src: "assets/slides_hd/w12_p006.jpg",
          title: "图像到图像网络应用（三）：道路语义分割与编解码主线",
          level: "normal",
          explainHtml: R`<p>展示第三类、也是本讲和智能汽车感知最核心的“图像到图像”应用——<strong>图像语义分割</strong>。左侧街景图把路面、人行道、车辆、行人、建筑、交通牌和树冠逐像素标色；右侧给出贯穿全课的<strong>卷积编码器—解码器（Convolutional Encoder-Decoder）</strong>标准流水线：</p>
          <ul>
            <li><strong>左半（编码器）</strong>：输入 RGB 道路图，通过多层卷积与池化逐步压缩空间尺寸、增加通道数，提取“图里有什么”的高层语义特征；</li>
            <li><strong>右半（解码器）</strong>：通过上采样与卷积逐步把特征图恢复回原图分辨率，最后用逐像素 Softmax 输出每个像素属于道路/车辆/行人等类别的概率分布。</li>
          </ul>
          <p>在自动驾驶感知中，语义分割能精确划出可行驶区域与障碍物轮廓，是后续路径规划与决策控制的关键输入。</p>`
        },
        {
          id: "w12-p007",
          pageLabel: "p.7",
          pdfPage: 7,
          src: "assets/slides_hd/w12_p007.jpg",
          title: "自编码器：无监督学习低维表征与预训练微调范式",
          level: "key",
          reviewBasis: "第12周随堂测试学生版原题所涉概念；结合12/11分割课堂录音复习。",
          explainHtml: R`<p>本页讲透<strong>自编码器（Autoencoder）</strong>的核心思想及“无标注数据怎么变废为宝”的工程套路：</p>
          <ul>
            <li><strong>结构与目标</strong>：由对称的<strong>编码器（Encoder）</strong>和<strong>解码器（Decoder）</strong>组成，中间窄颈部就是浓缩后的<strong>低维潜空间表征（Latent space Representation）</strong>。训练时不需要任何人工类别标签，只要求重建输出图像与原始输入图像的像素误差尽可能小——因为中间通道很窄，网络被迫丢弃冗余噪声、只保留最本质的结构特征才能还原原图。</li>
            <li><strong>经典工程范式（CT 影像示例）</strong>：现实中无标注图像海量且便宜，逐像素人工标注却极其昂贵。因此可以先用<strong>海量无标注 CT 图像训练自编码器</strong>，让编码器充分学会人体解剖结构与纹理的低维表征；再把学好的编码器权重迁移过来，仅用<strong>少量有标注图像微调（Fine-tune）</strong>，即可高效完成癌症检测与病灶分割。</li>
          </ul>`,
          noteHtml: R`<p><strong>【第 12 周随堂测试 · 判断 9 真题对标】</strong>智能网联汽车每天在路测中采集海量无标注行车视频，人工逐像素标注成本极高——完全可以借鉴本页自编码器思路：<strong>先用海量无标注行车图像无监督预训练自编码器提取低维视觉表征，再用少量精标道路图像微调语义分割模型</strong>。该表述<strong>正确</strong>！</p>`,
          teacher: [
            {
              time: "2026-12-11 81:00–81:46",
              text: R`张老师在随堂讲评判断第 9 题时专门强调：自编码器“无标注预训练学低维表征 + 少量标注数据微调”的范式，<strong>非常适合智能汽车路测数据海量但逐像素人工标注昂贵的痛点</strong>。`
            }
          ],
          quizIds: ["q-w12-09"]
        },
        {
          id: "w12-p008",
          pageLabel: "p.8",
          pdfPage: 8,
          src: "assets/slides_hd/w12_p008.jpg",
          title: "核心设问：解码器如何实现上采样与上卷积？",
          level: "brief",
          explainHtml: R`<p>承上启下的问题页。观察编解码器色块图：左半编码器靠蓝色 <code>Conv + BN + ReLU</code> 与绿色 <code>Pooling</code> 不断下采样缩小特征图；右半解码器要反过来一步步把小特征图放大回原图尺寸，图中的红色 <code>Upsampling</code> 环节到底是怎么算出来的？接下来 p.9–p.13 逐一拆解四大上采样方法。</p>`
        },
        {
          id: "w12-p009",
          pageLabel: "p.9",
          pdfPage: 9,
          src: "assets/slides_hd/w12_p009.jpg",
          title: "上采样方法：插零（钉床法）、最近邻插值与双线性插值",
          level: "key",
          reviewBasis: "12/11 12:00–26:25、81:46–87:08：上采样、反池化、转置卷积及期末解答题示范。",
          explainHtml: R`<p>本页展示三种<strong>不需要学习参数、按固定数学规则直接放大</strong>的上采样方法（以 $2\times 2 \to 4\times 4$ 放大 2 倍为例）：</p>
          <ol>
            <li><strong>插零法（Bed of Nails，钉床法，左图）</strong>：把输入 $2\times 2$ 的 4 个值 <code>1, 2, 3, 4</code> 分别钉在输出四个 $2\times 2$ 子块的左上角，其余位置一律补 <code>0</code>。输出极度稀疏，像满是空洞的钉板，后面必须配合卷积层把空位填实。</li>
            <li><strong>最近邻插值（Nearest Neighbor，右上图）</strong>：把每个输入像素原封不动地复制到整个对应的 $2\times 2$ 区块内（变成四个 <code>1</code>、四个 <code>2</code>、四个 <code>3</code>、四个 <code>4</code>）。实现最快、计算量最小，但像素值在区块交界处发生阶梯跳变，放大倍数高时边缘锯齿和马赛克感很重。</li>
            <li><strong>双线性插值（Bilinear Interpolation，右下图，重点看懂 <code>10/12/17/20</code>！）</strong>：先把原 $2\times 2$ 的四角 <code>10, 20, 30, 40</code> 锚定在 $4\times 4$ 的四个角，再按目标像素与周围原像素中心的空间距离做<strong>先横向、再纵向的线性加权平均</strong>（按半像素中心对齐规则，中间两格距左右源点的权重分别为 $3:1$ 与 $1:3$，结果向下取整）：
              <ul>
                <li><strong>第一行横向过渡（10 到 20）</strong>：左端取 <code>10</code>；第 2 列为 $0.75\times 10 + 0.25\times 20 = 12.5 \to 12$；第 3 列为 $0.25\times 10 + 0.75\times 20 = 17.5 \to 17$；右端取 <code>20</code>，得到 <code>10, 12, 17, 20</code>；</li>
                <li><strong>第一列纵向过渡（10 到 30）</strong>：同理按 $3:1$ 与 $1:3$ 加权得 $0.75\times 10 + 0.25\times 30 = 15$、$0.25\times 10 + 0.75\times 30 = 25$，得到 <code>10, 15, 25, 30</code>；</li>
                <li><strong>内部像素二次过渡</strong>：例如第 2 行从左端 <code>15</code> 过渡到右端 <code>25</code>，中间两格即为 $0.75\times 15 + 0.25\times 25 = 17.5 \to 17$ 与 $0.25\times 15 + 0.75\times 25 = 22.5 \to 22$，整行得 <code>15, 17, 22, 25</code>。</li>
              </ul>
              这样相邻像素之间平滑渐变，彻底消除了最近邻的块状马赛克。
            </li>
          </ol>`,
          noteHtml: R`<p><strong>【第 12 周随堂测试 · 判断 8 真题对标】</strong>牢记一条核心分水岭：<strong>插零、最近邻插值、双线性插值全部采用固定规则，没有任何可学习参数</strong>，网络训练时无法通过反向传播去改变它们的放大方式；与之相对，p.11 的<strong>转置卷积（上卷积）拥有可训练的卷积核权重</strong>，能自动学习最优上采样方式！</p>`,
          quizIds: ["q-w12-08"]
        },
        {
          id: "w12-p010",
          pageLabel: "p.10",
          pdfPage: 10,
          src: "assets/slides_hd/w12_p010.jpg",
          title: "上采样技术：最大反池化（Max Unpooling）",
          level: "key",
          reviewBasis: "12/11 12:00–26:25、81:46–87:08：上采样、反池化、转置卷积及期末解答题示范。",
          explainHtml: R`<p>插零法总是傻傻地把数值放在每个 $2\times 2$ 子块的左上角，完全忘了特征原本出现在哪儿；<strong>最大反池化（Max Unpooling）</strong>的巧思就是：<strong>编码器做最大池化时顺手把最大值的位置坐标记下来，解码器放大时按原坐标物归原位！</strong></p>
          <ul>
            <li><strong>左半（编码器最大池化 + 记索引）</strong>：$4\times 4$ 特征图分成四个 $2\times 2$ 区域，分别挑出最大值：蓝格 <code>5</code>（右下）、紫格 <code>6</code>（左上）、绿格 <code>7</code>（左下）、粉格 <code>8</code>（右下），输出 $2\times 2$ 的 <code>[[5,6],[7,8]]</code>，并把这 4 个彩色坐标作为<strong>池化索引（Pooling Indices）</strong>存起来传给对称的解码层。</li>
            <li><strong>右半（解码器最大反池化）</strong>：经过网络深层运算后，到达对应解码层的 $2\times 2$ 特征值变成了 <code>[[1,2],[3,4]]</code>。反池化查表把 <code>1</code> 放回蓝格、<code>2</code> 放回紫格、<code>3</code> 放回绿格、<code>4</code> 放回粉格，其余 12 个非最大值位置一律填 <code>0</code>。</li>
          </ul>`,
          noteHtml: R`<p><strong>两大易错点辨析：</strong>第一，最大反池化归还的是<strong>空间位置索引</strong>，填入的是解码器当前算出的新特征值（<code>1,2,3,4</code>），而编码时被丢弃的其余 12 个原数值已经永久丢失、不可能复原；第二，反池化后依然是稀疏矩阵，后面必须紧跟可训练卷积层把周围的 <code>0</code> 填实（稠密化）——这就是后面 <strong>SegNet（p.24）</strong> 省显存又保边缘的秘密武器！</p>`
        },
        {
          id: "w12-p011",
          pageLabel: "p.11",
          pdfPage: 11,
          src: "assets/slides_hd/w12_p011.jpg",
          title: "上卷积（转置卷积）层：可学习的上采样与 5×5 → 6×6",
          level: "key",
          reviewBasis: "12/11 12:00–26:25、81:46–87:08：上采样、反池化、转置卷积及期末解答题示范。",
          explainHtml: R`<p>前面几种方法要么是写死的数学插值，要么只能按索引填零。如果我们希望网络在反向传播中<strong>自己学会怎么把小特征图变成高分辨率细节</strong>，就要请出深度学习里最常用的可学习上采样层——<strong>转置卷积（Transposed Convolution，课件中又称上卷积 Up-convolution）</strong>。</p>
          <ul>
            <li><strong>看懂本页 $5\times 5 \to 6\times 6$ 构造过程</strong>：输入为粉色 $5\times 5$，卷积核为绿色 $2\times 2$，转置卷积步幅 $s=1$、填充 $p=0$。
              <ol>
                <li><strong>第一步构造中间网格（Intermediate Grid）</strong>：因为 $s=1$，相邻粉色像素间插 $s-1=0$ 个零（保持紧贴）；为了让输入边缘像素也能被核扫到，在粉色网格四周各补 $k-1-p = 2-1-0 = 1$ 圈黄色 <code>0</code>，得到 $7\times 7$ 中间网格；</li>
                <li><strong>第二步做步幅为 1 的标准卷积</strong>：用绿色 $2\times 2$ 可训练卷积核在 $7\times 7$ 中间网格上每次移动 1 格滑动加权求和，输出尺寸为 $(7-2)/1 + 1 = 6$，得到 $6\times 6$ 放大输出！</li>
              </ol>
            </li>
            <li><strong>右图三维视角</strong>：标准卷积是把一片输入区域“压成”输出里的 1 个点（多对一）；转置卷积反过来把 1 个蓝色输入像素映射扩散到绿色输出里的多个位置（一对多），而且核权重完全可训练。</li>
          </ul>`,
          noteHtml: R`<p><strong>【第 12 周随堂测试 · 判断 8 真题对标】</strong>与最近邻、双线性插值（固定规则、无学习参数）相比，<strong>转置卷积包含可训练的卷积核权重，可在训练中通过反向传播自动学习最优上采样方式</strong>（判断 8 选<strong>正确</strong>）。另注：左下小图只是顺带复习普通卷积滑窗加权求和的算术操作。</p>`,
          teacher: [
            {
              time: "2026-12-11 79:50–80:45",
              text: R`讲评判断第 8 题时张老师再次对比：最近邻和双线性插值规则固定、无可学习参数，而转置卷积拥有可训练核权重，能随任务反向传播自适应学习上采样特征。`
            }
          ],
          quizIds: ["q-w12-08"]
        },
        {
          id: "w12-p012",
          pageLabel: "p.12",
          pdfPage: 12,
          src: "assets/slides_hd/w12_p012.jpg",
          title: "转置卷积核心考题：3×3 → 6×6（核 2×2，步幅 2）三步拆解",
          level: "key",
          reviewBasis: "12/11 12:00–26:25、81:46–87:08：上采样、反池化、转置卷积及期末解答题示范。",
          explainHtml: R`<p><strong>全课最重要、期末解答题点名示范的一页！</strong>把输入 $3\times 3$、卷积核 $k=2\times 2$、转置卷积步幅 $s=2$、转置卷积填充 $p=0$ 一步步彻底算透，顺手把课件两道思考题与随堂测试 14 分简答题全拿下：</p>
          <ol>
            <li><strong>第一步：原像素间插零 + 外围补零，构造中间网格（回答思考题 1 &amp; 2 与简答第①问）</strong>
              <ul>
                <li><strong>内部插零数</strong>：步幅 $s = 2$，在相邻原输入像素的行与列之间各插入 $s - 1 = 2 - 1 = 1$ 个元素，使原来的 $3\times 3$ 粉色像素撑开成 $3 + (3-1)\times 1 = 5\times 5$ 的内部网格（粉色像素保持原顺序，水平和垂直方向每隔 1 格出现一次）。</li>
                <li><strong>外围补零圈数</strong>：四周各补 $p' = k - 1 - p = 2 - 1 - 0 = 1$ 圈黄色边界，从而把内部 $5\times 5$ 扩成 <strong>$7\times 7$ 的中间网格</strong>（粉色像素落在第 2、4、6 行与第 2、4、6 列的 9 个交叉格，黄色格全部填 <strong><code>0</code></strong>）。</li>
                <li><strong>为什么新插入的位置要填 <code>0</code>？</strong>填 <code>0</code> 作为中性占位符，一方面把空间网格按步幅拉开以实现上采样放大，另一方面在后续卷积加权求和时不会引入任何人为捏造的虚假特征值干扰，确保每个输出元素仅由覆盖到的真实输入像素与核权重线性组合得到。</li>
              </ul>
            </li>
            <li><strong>第二步：为何中间网格上滑动步幅设为 <code>1</code> 而非 <code>2</code>？（回答简答第②问）</strong>
              <ul>
                <li>转置卷积参数里的步幅 $s=2$，其<strong>放大作用已经完全体现在“相邻原像素之间插入 $s-1=1$ 个 0”的空间撑开操作中</strong>。</li>
                <li>在构造好的 $7\times 7$ 中间网格上执行等效标准卷积时，步幅必须设为 $s' = 1$，才能逐格密集扫描所有插零与原像素组合、生成高分辨率输出；如果此时还按步幅 2 大步跳跃，反而会把已经拉大的网格重新<strong>下采样缩小</strong>回去，丢失空间细节并导致输出尺寸严重缩水。</li>
              </ul>
            </li>
            <li><strong>第三步：中间网格与最终输出尺寸推导（回答简答第③问）</strong>
              <ul>
                <li><strong>中间网格尺寸</strong>：$H_{\text{mid}} = H_{\text{in}} + (H_{\text{in}}-1)(s-1) + 2(k-1-p) = 3 + 2\times 1 + 2\times 1 = 7$，即 <strong>$7\times 7$</strong>；</li>
                <li><strong>最终输出尺寸</strong>：用 $2\times 2$ 核、步幅 $s'=1$ 在 $7\times 7$ 上做无填充标准卷积：
                  $$H_{\text{out}} = \frac{7 - 2}{1} + 1 = 6 \implies 6\times 6$$
                </li>
                <li><strong>通用转置卷积公式复核</strong>（用于核对输出尺寸）：
                  $$H_{\text{out}} = (H_{\text{in}} - 1)\times s - 2p + k = (3 - 1)\times 2 - 0 + 2 = 6$$
                  （含膨胀率 $d$ 与输出填充 $a$ 时为 $(H_{\text{in}}-1)s - 2p + d(k-1) + a + 1$。）
                </li>
              </ul>
            </li>
          </ol>`,
          noteHtml: R`<p><strong>【第 12 周随堂测试 · 简答 10（14 分）真题全对标】</strong>答题模板直接按三小问分点写清：① 相邻行列间各插 $s-1=1$ 个 <code>0</code>（填 0 的中性占位与不引入噪声理由）；② 步幅 $s=2$ 已转为内部插零，中间网格滑动步幅必须取 1，否则会反向降采样；③ 写出中间网格 $5+2=7\times 7$ 与最终输出 $(7-2)/1+1=6\times 6$ 的完整计算过程！注意区分：题设转置卷积自身填充 $p=0$，而构造中间网格四周补的一圈零是 $p'=k-1-p=1$。</p>`,
          teacher: [
            {
              time: "2026-12-11 81:46–87:08",
              text: R`<strong>期末解答题重磅示范：</strong>张老师明确提示期末判断与选择题只占一部分，大量分值在结合智能汽车场景的<strong>操作过程解答题</strong>！他现场拿“把车载特征图从 $3\times 3$ 经 $2\times 2$ 核、步幅 2 转置卷积放大到 $6\times 6$”作示范，嘱咐复习时把 PPT 里凡是带网格步骤和矩阵演算的页全部合上答案自己画一遍。`
            }
          ],
          quizIds: ["q-w12-10"]
        },
        {
          id: "w12-p013",
          pageLabel: "p.13",
          pdfPage: 13,
          src: "assets/slides_hd/w12_p013.jpg",
          title: "转置卷积的手算捷径：2×2 → 3×3 逐像素乘核投放与重叠相加",
          level: "key",
          reviewBasis: "12/11 12:00–26:25、81:46–87:08：上采样、反池化、转置卷积及期末解答题示范。",
          explainHtml: R`<p>如果考题给你具体数字矩阵让你手算转置卷积的输出结果，用这页的<strong>“逐像素乘核投放 + 重叠相加”法</strong>比画中间网格还快十倍，而且和上页方法数学上完全等价！看图里的 $2\times 2 \to 3\times 3$ 实操（核 $2\times 2$、步幅 $s=1$、填充 $p=0$）：</p>
          <ul>
            <li><strong>输入矩阵</strong>：$\begin{bmatrix} 0 &amp; 1 \\ 2 &amp; 3 \end{bmatrix}$，<strong>卷积核</strong>：$\begin{bmatrix} 0 &amp; 1 \\ 2 &amp; 3 \end{bmatrix}$，输出尺寸 $(2-1)\times 1 + 2 = 3\times 3$。</li>
            <li><strong>四个输入元素各自乘以整个核，按步幅 $s=1$ 摆进 $3\times 3$ 对应角落</strong>：
              <ol>
                <li>左上元素 <code>0</code> × 核 → 放在左上 $2\times 2$：<code>[0, 0; 0, 0]</code>；</li>
                <li>右上元素 <code>1</code> × 核 → 右移 1 格放右上 $2\times 2$：<code>[0, 1; 2, 3]</code>；</li>
                <li>左下元素 <code>2</code> × 核 → 下移 1 格放左下 $2\times 2$：<code>[0, 2; 4, 6]</code>；</li>
                <li>右下元素 <code>3</code> × 核 → 右移 1 格且下移 1 格放右下 $2\times 2$：<code>[0, 3; 6, 9]</code>。</li>
              </ol>
            </li>
            <li><strong>把 4 张画布逐格叠加</strong>：例如正中心像素同时被 4 块盖住，值为 $0 + 2 + 2 + 0 = 4$；底行中间被左下和右下两块盖住，值为 $6 + 6 = 12$；最终稳稳得出：
              $$\begin{bmatrix} 0 &amp; 0 &amp; 1 \\ 0 &amp; 4 &amp; 6 \\ 4 &amp; 12 &amp; 9 \end{bmatrix}$$
            </li>
          </ul>`,
          noteHtml: R`<p><strong>核验技巧：</strong>对于 p.12 的 $3\times 3$（核 $2\times 2$、$s=2$），用本页投放法看也极其直观——每行 3 个像素各自投出一块 $2\times 2$，每次移动 $s=2$ 格刚好无缝拼接不重叠，宽和高瞬间变成 $3\times 2 = 6$，一眼印证输出必为 $6\times 6$！</p>`
        },
        {
          id: "w12-p014",
          pageLabel: "p.14",
          pdfPage: 14,
          src: "assets/slides_hd/w12_p014.jpg",
          title: "课堂答疑停顿（上采样与转置卷积小结）",
          level: "skip",
          explainHtml: R`<p>阶段停顿页（“问题？？？”）。上采样基础工具箱（插零 / 最近邻 / 双线性 / 最大反池化 / 转置卷积）已全部配齐，下一页正式进入经典语义分割网络演进史：从滑动窗口到 FCN、SegNet、U-Net 与 V-Net。</p>`
        },
        {
          id: "w12-p015",
          pageLabel: "p.15",
          pdfPage: 15,
          src: "assets/slides_hd/w12_p015.jpg",
          title: "语义分割的定义：像素级分类且不区分同类不同实例",
          level: "key",
          reviewBasis: "第12周随堂测试学生版原题所涉概念；结合12/11分割课堂录音复习。",
          explainHtml: R`<p>这一页定死了<strong>语义分割（Semantic Segmentation）</strong>的两个核心定义要点，看右图两只牛（<code>Cow</code>）最直观：</p>
          <ul>
            <li><strong>像素级密集分类</strong>：给输入图像中的每一个像素分配一个语义类别标签（如左图猫 <code>Cat</code>、天空 <code>Sky</code>、草地 <code>Grass</code>、树 <code>Trees</code>）；</li>
            <li><strong>只分“类”不分“个体”</strong>：注意右下角的两头牛紧挨在一起，在语义分割标签图里它们被涂成<strong>完全相同的棕色（同一个 <code>Cow</code> 类）</strong>，连成一片而不去区分“牛 1”和“牛 2”。</li>
          </ul>
          <p>如果需要进一步把同类里的不同个体拆开编号（比如区分出“牛 1”和“牛 2”，或“白车 A”和“白车 B”），那属于<strong>实例分割（Instance Segmentation，如 Mask R-CNN）</strong>的职责。</p>`,
          noteHtml: R`<p><strong>【第 12 周随堂测试 · 单选 1 真题对标】</strong>车载感知画面中出现<strong>两辆并排停放的白色轿车</strong>，网络输出把两车区域涂成<strong>完全相同的“车辆”类别标签而不区分具体个体</strong>——这正是<strong>语义分割</strong>而非实例分割的标准特征！</p>`,
          quizIds: ["q-w12-01"]
        },
        {
          id: "w12-p016",
          pageLabel: "p.16",
          pdfPage: 16,
          src: "assets/slides_hd/w12_p016.jpg",
          title: "滑动窗口法：最直观但为何效率极低？",
          level: "normal",
          explainHtml: R`<p>在全卷积网络出现之前，最朴素的像素分类思路就是<strong>滑动窗口（Sliding Window）</strong>：以每个待分类像素为中心裁出一个局部小图块（Patch），送进普通图像分类 CNN，预测出这一个中心像素是 <code>Cow</code> 还是 <code>Grass</code>，然后再把窗口挪动 1 个像素重复整套前向传播。</p>
          <p><strong>致命瓶颈：</strong>相邻两个像素裁出来的图块有超过 90% 的区域完全重叠，但滑动窗口法把每个块当成孤立样本从头重算卷积，<strong>大量重叠区域的共有特征完全无法复用</strong>。一张普通分辨率图像动辄几十万像素，跑完几十万次 CNN 前向根本不可能满足实时感知需求。</p>`
        },
        {
          id: "w12-p017",
          pageLabel: "p.17",
          pdfPage: 17,
          src: "assets/slides_hd/w12_p017.jpg",
          title: "全卷积网络（FCN）：全连接换卷积，整图一次前向输出 c×h×w",
          level: "key",
          reviewBasis: "第12周随堂测试学生版原题所涉概念；结合12/11分割课堂录音复习。",
          explainHtml: R`<p><strong>全卷积网络（Fully Convolutional Network, FCN）</strong>是深度学习语义分割的开山鼻祖，它用一招极其优雅的改造彻底干掉了滑动窗口的重复计算：</p>
          <ul>
            <li><strong>核心改造（见左上棕色框与左下箭头）</strong>：传统分类 CNN（如 LeNet/VGG）末端接的是<strong>全连接层（FC）</strong>，会把二维特征图硬压成一维向量，空间位置全毁，只输出 $c\times 1$ 的整图类别得分。FCN 将末尾的全连接层全部<strong>等价替换为卷积层</strong>，让整张网络从头到尾保留二维空间拓扑结构，输出直接变成 <strong>$c\times h\times w$</strong> 的三维空间类别得分图（$c$ 为类别数，$h\times w$ 为空间分辨率，如 PASCAL VOC 的 21 类）。</li>
            <li><strong>为何比滑窗快几个数量级</strong>：整张图只需<strong>一次前向传播</strong>，所有像素天然共享前面全部卷积层的特征计算，零重复算力浪费，且理论上可以接收任意分辨率的输入图像。</li>
            <li><strong>解码上采样（右下）</strong>：多次卷积池化后得分图尺寸会变小（比如缩小 32 倍），最后通过<strong>转置卷积（上卷积）</strong>把粗糙类别得分图放大回原图大小，再逐像素计算分类损失端到端训练。</li>
          </ul>`,
          noteHtml: R`<p><strong>【第 12 周随堂测试 · 单选 2 真题对标】</strong>FCN 相比滑动窗口法推理速度大幅提升的根本原因：<strong>将分类网络末端的全连接层替换为卷积层，整张图像只需一次前向传播即可复用共有特征，直接输出维度为 $c\times h\times w$ 的空间预测图</strong>，避免了重叠图块的重复卷积计算！</p>`,
          quizIds: ["q-w12-02"]
        },
        {
          id: "w12-p018",
          pageLabel: "p.18",
          pdfPage: 18,
          src: "assets/slides_hd/w12_p018.jpg",
          title: "FCN 的边界局限与多尺度跳跃融合（FCN-32s / 16s / 8s）",
          level: "normal",
          explainHtml: R`<p>虽然 FCN 解决了速度问题，但只从最深层 <code>pool5</code> 一步拉大 32 倍（<strong>FCN-32s</strong>）会暴露一个明显短板——<strong>编码下采样丢失了太多细节，物体边界非常糊</strong>（看右下最左图，骑车人和自行车糊成两团圆润色块）。</p>
          <ul>
            <li><strong>FCN 的补救方案（左下结构图）</strong>：把深层强语义的粗预测先 2 倍上采样，然后与较浅层（<code>pool4</code>、<code>pool3</code>）经 $1\times 1$ 卷积降维得到的预测图做<strong>逐元素相加（$\Sigma$）</strong>，再上采样还原：
              <ul>
                <li><code>FCN-32s</code>：直接对 <code>pool5</code> 上采样 32 倍（边界最粗）；</li>
                <li><code>FCN-16s</code>：融合 <code>pool5</code>（×2）与 <code>pool4</code> 后上采样 16 倍（轮廓初现）；</li>
                <li><code>FCN-8s</code>：继续融合 <code>pool3</code> 后上采样 8 倍（右侧可视化明显看出车轮、骑手腿部和头盔边缘锐利得多！）。</li>
              </ul>
            </li>
            <li><strong>仍存的局限</strong>：FCN 依然只是在最后粗糙相加，且没有把更浅层特征对称精细地逐级解码，边界分辨率与 <code>Ground truth</code> 仍有差距——这就引出了后面的 SegNet 和 U-Net。</li>
          </ul>`
        },
        {
          id: "w12-p019",
          pageLabel: "p.19",
          pdfPage: 19,
          src: "assets/slides_hd/w12_p019.jpg",
          title: "FCN 视觉分割效果演进：骑行者示例",
          level: "brief",
          explainHtml: R`<p>用大幅高清骑行者样图直观展示 FCN 从粗糙到精细的分割形态：左侧两幅中骑车人与自行车的车架、车轮边界被糊成大片连通色块；右侧融合更细粒度特征后，人和车的交界及车轮镂空结构更贴近真实物体轮廓。</p>`
        },
        {
          id: "w12-p020",
          pageLabel: "p.20",
          pdfPage: 20,
          src: "assets/slides_hd/w12_p020.jpg",
          title: "FCN 更多结果：通用目标与智能汽车车道线检测",
          level: "brief",
          explainHtml: R`<p>左侧展示 <code>FCN-8s</code> 在马、人、羊、摩托车等通用目标上相较早期 SDS 方法与真值（Ground Truth）的对比，轮廓贴合度显著提升；右侧将 FCN 直接落地到<strong>智能汽车车道线与可行驶区域检测</strong>，网络一次前向就能把前方绿色可行车道区域完整涂出。</p>`
        },
        {
          id: "w12-p021",
          pageLabel: "p.21",
          pdfPage: 21,
          src: "assets/slides_hd/w12_p021.jpg",
          title: "课堂答疑停顿（FCN 小结）",
          level: "skip",
          explainHtml: R`<p>阶段停顿页（“问题？？？”）。记住 FCN 的两大功劳与一个痛点：全连接换卷积实现整图一次前向、转置卷积恢复尺寸，但深层信息损失导致边缘仍偏粗且直接存整张特征图开销大。接下来看 <strong>SegNet</strong> 如何巧用“最大池化索引”破局。</p>`
        },
        {
          id: "w12-p022",
          pageLabel: "p.22",
          pdfPage: 22,
          src: "assets/slides_hd/w12_p022.jpg",
          title: "SegNet 整体架构：对称卷积编解码器与池化索引传递",
          level: "normal",
          explainHtml: R`<p><strong>SegNet</strong> 是专为自动驾驶道路场景（如 CamVid）设计的经典对称编解码网络。仔细观察图中央上方那几条跨越左右两侧的黑色弧线——它们标着 <strong><code>Pooling Indices</code>（池化索引）</strong>：</p>
          <ul>
            <li><strong>左半编码器</strong>：借用 VGG16 前 13 层卷积，每做一次 $2\times 2$ 最大池化就把最大值坐标存成极小的索引表；</li>
            <li><strong>右半解码器</strong>：与编码器层层严格对称，每一级先用传过来的池化索引做<strong>最大反池化</strong>把特征放回准确边缘位置，再接可训练卷积层（<code>Conv + BN + ReLU</code>）把稀疏的 0 周围抹平填密，最终输出高分辨率道路分割图。</li>
          </ul>`
        },
        {
          id: "w12-p023",
          pageLabel: "p.23",
          pdfPage: 23,
          src: "assets/slides_hd/w12_p023.jpg",
          title: "编码器—解码器通用范式：预训练骨干 + 像素级解码器",
          level: "normal",
          explainHtml: R`<p>这一页把 SegNet 提炼成现代视觉分割工程里最通用的<strong>模块化搭建套路</strong>：</p>
          <ul>
            <li><strong>编码器拿来主义</strong>：直接选用在 ImageNet 上预训练好的成熟分类骨干（如 VGG、ResNet 等），<strong>砍掉末尾的全连接分类头</strong>，瞬间拥有极强的通用视觉特征提取能力；</li>
            <li><strong>解码器专职还原</strong>：接上对应的上采样解码结构，把编码器提炼出的低分辨率强语义特征映射回高分辨率像素空间，完成逐像素类别预测。</li>
          </ul>`
        },
        {
          id: "w12-p024",
          pageLabel: "p.24",
          pdfPage: 24,
          src: "assets/slides_hd/w12_p024.jpg",
          title: "SegNet 与 FCN 深度对比：传池化索引 vs 传完整特征图",
          level: "key",
          reviewBasis: "12/11 35:25–54:10、57:10–61:15：解码方式、U-Net 与 Dice。",
          explainHtml: R`<p><strong>观察两种解码方式的课堂对比图。</strong>把左右两张小方格图逐格看清，可以理解为什么 SegNet 在车端嵌入式设备里既省显存又能保住清晰边界：</p>
          <ul>
            <li><strong>左图 SegNet（传索引 + 最大反池化 + 卷积稠密化）</strong>：编码端只向解码端传递极其轻量的<strong>最大池化位置索引（Max-pooling Indices）</strong>（每个 $2\times 2$ 窗口仅需 2 bit 记下 4 个位置之一）。解码端拿到 $2\times 2$ 的 <code>a, b, c, d</code> 后，直接按索引放进 $4\times 4$ 的准确原位、其余填 0，再过<strong>可训练卷积滤波器（Convolution with trainable decoder filters）</strong>把稀疏特征图变为稠密特征图。</li>
            <li><strong>右图 FCN（转置卷积放大 + 存全量编码特征图相加）</strong>：一方面用转置卷积（Deconvolution）把 <code>a, b, c, d</code> 放大为 $x_1\dots x_{16}$；另一方面为了救边界，必须把编码器里整张高分辨率<strong>完整特征图</strong>（经降维得 $y_1\dots y_{16}$）全部缓存在显存里，然后做逐像素相加（<code>+</code>）。</li>
          </ul>
          <p><strong>两种解码信息的区别：</strong>保存 2 bit 的位置索引比保存成百上千通道的 32 位浮点完整特征图省了海量显存与内存带宽，同时又把高频边缘的位置精准锁死在解码器里！</p>`,
          noteHtml: R`<p><strong>【第 12 周随堂测试 · 单选 3 真题对标】</strong>车端算力与显存受限时，SegNet 相比 FCN 既能大幅节省显存占用又能较好保留边缘位置的关键设计是：<strong>仅传递编码阶段的最大池化索引，在解码阶段利用索引进行最大反池化，再接可训练卷积层实现特征稠密化</strong>（而非保存并传递编码器的完整高分辨率特征图）。</p>`,
          quizIds: ["q-w12-03"]
        },
        {
          id: "w12-p025",
          pageLabel: "p.25",
          pdfPage: 25,
          src: "assets/slides_hd/w12_p025.jpg",
          title: "SegNet 道路场景分割结果示例（CamVid）",
          level: "brief",
          explainHtml: R`<p>展示 CamVid 城市街景基准上的定性对比（从上到下依次为原始输入、Ground Truth、SegNet、DeepLab 系列与 FCN）。可以看到 <code>SegNet</code> 对道路、建筑、树木、路标和车辆的边界还原比最底部的 FCN 更锐利干净，细长电线杆与路沿保留得更完整。</p>`
        },
        {
          id: "w12-p026",
          pageLabel: "p.26",
          pdfPage: 26,
          src: "assets/slides_hd/w12_p026.jpg",
          title: "课堂答疑停顿（SegNet 小结）",
          level: "skip",
          explainHtml: R`<p>阶段停顿页（“问题？？？”）。接下来进入医学影像乃至整个计算机视觉界最传奇的编解码架构——<strong>U-Net 与三维变体 V-Net</strong>。</p>`
        },
        {
          id: "w12-p027",
          pageLabel: "p.27",
          pdfPage: 27,
          src: "assets/slides_hd/w12_p027.jpg",
          title: "U-Net 系列与视觉骨干架构发展时间线",
          level: "normal",
          explainHtml: R`<p>一张时间轴串起 2015–2021 年分割与视觉大模型演进脉络，同时点明 U-Net 的两大封神阵地——<strong>医学影像分割</strong>与<strong>稳定扩散模型（Stable Diffusion）的去噪编解码骨架</strong>：</p>
          <ul>
            <li><strong>CNN 分割主线（黑字）</strong>：<code>2015.10 U-Net</code>（开山之作）→ <code>2016.6 ResNet</code>（残差连接）→ <code>2016.10 V-Net</code>（3D 化 + 残差 + Dice 损失）→ <code>2018.7 U-Net++</code>（嵌套密集跳跃连接融合多深度特征）→ <code>2018.9 nnU-Net</code>（自适应工程配置横扫医学榜）；</li>
            <li><strong>Transformer 崛起主线（蓝字）</strong>：<code>2017.6 Transformer</code>（NLP 纯注意力）→ <code>2020.10 ViT</code>（纯 Transformer 进军视觉）→ <code>2021.3 Swin Transformer</code>（移位窗口层次化视觉骨干），为下半场的 Segmenter 与 SAM 做好铺垫。</li>
          </ul>`
        },
        {
          id: "w12-p028",
          pageLabel: "p.28",
          pdfPage: 28,
          src: "assets/slides_hd/w12_p028.jpg",
          title: "U-Net 对称 U 形架构：收缩路径与扩张路径",
          level: "normal",
          explainHtml: R`<p>因网络结构长得像一个左右完全对称的大写字母 <strong>U</strong> 而得名，2015 年刚一问世就横扫 ISBI 龋齿检测与细胞追踪两项国际医学影像挑战赛：</p>
          <ul>
            <li><strong>左半：收缩路径（Contracting Path，红向下箭头）</strong>：即编码器。每一级做两次 $3\times 3$ 卷积 + ReLU，再用 $2\times 2$ 最大池化将高宽减半、通道数翻倍（$64 \to 128 \to 256 \to 512 \to 1024$），负责层层抽象“目标是什么”的高层语义特征。</li>
            <li><strong>右半：扩张路径（Expanding Path，蓝向上箭头）</strong>：即解码器。每一级用 $2\times 2$ 上卷积（转置卷积）把高宽翻倍、通道减半，逐级恢复特征图尺寸，最后用 $1\times 1$ 卷积把通道映射为目标类别数。</li>
          </ul>`
        },
        {
          id: "w12-p029",
          pageLabel: "p.29",
          pdfPage: 29,
          src: "assets/slides_hd/w12_p029.jpg",
          title: "U-Net 动机直觉：为什么单靠上采样救不回丢失的细节？",
          level: "normal",
          explainHtml: R`<p>右侧的 $4\times 4$ 数字方阵用最朴素的例子把“信息不可逆丢失”讲得明明白白：</p>
          <ul>
            <li><strong>下采样丢信息</strong>：原图 $4\times 4$ 有 16 个不同像素，经过 $2\times 2$ 步幅 2 的最大池化后，每个区块只留下 1 个最大值，压缩成 $2\times 2$ 的 <code>[[12, 5], [7, 8]]</code>——其余 12 个精细数值（如 <code>6, 9, 3, 6</code>）被彻底扔掉；</li>
            <li><strong>上采样变不回原样</strong>：哪怕后面立即做 2 倍最近邻上采样把尺寸扩回 $4\times 4$，也只能复读出 4 块呆板的 <code>12, 5, 7, 8</code>，<strong>空间尺寸恢复了，但丢失的局部边缘和纹理信息永远不可能凭空重建出来</strong>。</li>
          </ul>
          <p>因此，解码器不能“闭门造车”，必须直接找编码器把下采样之前保存好的高分辨率特征借过来——这就引出了下一页的<strong>跳跃连接</strong>！</p>`
        },
        {
          id: "w12-p030",
          pageLabel: "p.30",
          pdfPage: 30,
          src: "assets/slides_hd/w12_p030.jpg",
          title: "U-Net 核心结构：同尺度跳跃连接（Copy & Crop）",
          level: "key",
          reviewBasis: "12/11 35:25–54:10、57:10–61:15：解码方式、U-Net 与 Dice。",
          explainHtml: R`<p>图中从左半编码器横跨到右半解码器的四条<strong>灰色水平箭头（<code>copy and crop</code>）</strong>，正是 U-Net 精准分割的灵魂所在：</p>
          <ul>
            <li><strong>怎么连？通道拼接（Concatenation）</strong>：把左半编码器每一级在池化之前保留的<strong>高分辨率浅层特征图</strong>直接复制裁剪对齐，与右半解码器上采样后的<strong>深层语义特征图</strong>沿<strong>通道维度拼接在一起</strong>（注意不是像 FCN 那样直接相加，拼接完整保留了全部浅层通道，比如 <code>512 + 512 = 1024</code>），再送入后续 $3\times 3$ 卷积充分融合。</li>
            <li><strong>为何极其有效？语义 + 位置双剑合璧</strong>：深层特征感受野大，知道“这里是一辆车/一个肿瘤（<strong>是什么</strong>）”；浅层特征分辨率高，记得清清楚楚“边缘轮廓具体落在哪一个像素上（<strong>在哪里</strong>）”。跳跃连接把两者精准撮合，一举弥补了下采样导致的空间细节丢失，大幅提升边界分割精度！</li>
          </ul>`,
          noteHtml: R`<p><strong>【第 12 周随堂测试 · 单选 4 真题对标】</strong>U-Net 在编码器与解码器对应尺度之间引入水平跳跃连接的核心目的：<strong>弥补编码器下采样（池化）过程中丢失的空间细节信息，将浅层保留的高分辨率位置/边缘特征与深层语义特征拼接融合，从而显著改善分割边界精度</strong>！</p>`,
          quizIds: ["q-w12-04"]
        },
        {
          id: "w12-p031",
          pageLabel: "p.31",
          pdfPage: 31,
          src: "assets/slides_hd/w12_p031.jpg",
          title: "U-Net 的维度局限：二维切片 vs 三维医学体数据",
          level: "normal",
          explainHtml: R`<p>标准 U-Net 是为二维平面图像（$H\times W$）设计的，但医院里真正拍出来的 CT、MRI（如底部的 AMOS2022 腹部多器官数据集）都是层层堆叠的<strong>三维体数据（$D\times H\times W$）</strong>。</p>
          <p>如果硬把三维体数据沿横截面切成一张张孤立的 2D 切片送进 U-Net，网络就完全看不见上下相邻切片之间的三维连续解剖结构（比如血管或器官在 $z$ 轴上的走向），分割结果在层与层之间容易断裂抖动。于是 <strong>V-Net</strong> 应运而生。</p>`
        },
        {
          id: "w12-p032",
          pageLabel: "p.32",
          pdfPage: 32,
          src: "assets/slides_hd/w12_p032.jpg",
          title: "V-Net 架构：面向三维体数据的 3D 卷积与残差升级",
          level: "normal",
          explainHtml: R`<p><strong>V-Net</strong> 是 U-Net 向三维体数据（Volume，首字母 V 也由此而来）自然演进的经典变体，看右图结构重点掌握三大升级：</p>
          <ul>
            <li><strong>全面 3D 化</strong>：输入是立体体素块（如 $128\times 128\times 64$），全部卷积改用 $5\times 5\times 5$ 的<strong>三维卷积</strong>，同时用步幅为 2 的 $2\times 2\times 2$ 卷积替代最大池化做下采样（减少信息损失）、用三维转置卷积做上采样；</li>
            <li><strong>每一级加入残差连接（Element-wise sum）</strong>：吸收 ResNet 思想，在每个阶段内部把输入直接加到卷积输出上，加速深层 3D 网络收敛并缓解梯度消失；</li>
            <li><strong>保留跨层橙色跳跃连接</strong>：同样把左侧编码阶段的高分辨率细粒度三维特征转发给右侧解码阶段，保证立体边界清晰。</li>
          </ul>`
        },
        {
          id: "w12-p033",
          pageLabel: "p.33",
          pdfPage: 33,
          src: "assets/slides_hd/w12_p033.jpg",
          title: "极端类别不平衡与多类别交叉熵损失（L_CCE）的局限",
          level: "normal",
          explainHtml: R`<p>在医学病灶分割和车载远距离小目标（如远方锥桶、小行人、细车道线）分割中，常常面临极其悬殊的<strong>前景/背景类别不平衡</strong>。看顶部的真实统计表：</p>
          <ul>
            <li><code>BUS2017</code>（乳腺病灶）：前景仅占 <strong>4.8%</strong>，背景占 95.2%；</li>
            <li><code>BraTS20</code>（脑肿瘤增强区）：前景仅占 <strong>0.2%</strong>，背景高达 <strong>99.8%</strong>；</li>
            <li><code>KiTS19</code>（肾脏与肿瘤）：肾脏 0.8%、肿瘤仅 <strong>0.2%</strong>，背景高达 <strong>99.0%</strong>。</li>
          </ul>
          <p><strong>常规多类别交叉熵损失为何会“失灵”？</strong>看公式与右下方黄框算例：</p>
          $$L_{\text{CCE}} = -\frac{1}{N}\sum_{i=1}^{N}\sum_{c=1}^{C} y_{i,c}\cdot \log(p_{i,c})$$
          <p>对单个像素（如真值独热编码 $y=[0,1,0]$），预测得准（$p_1=[0.1,0.9,0.2]$）时损失很小（$-\log_{10} 0.9 \approx 0.045$），预测得差（$p_2=[0.1,0.3,0.2]$）时损失变大（$-\log_{10} 0.3 \approx 0.522$）。看似合理，但前面乘着 $\frac{1}{N}$ 是<strong>对全部 $N$ 个像素平等平均</strong>！当 99.8% 全是背景时，哪怕模型彻底摆烂、把整张图全部判成背景（一个病灶像素都没找出来），99.8% 的像素损失都趋近于 0，整图平均交叉熵依然低得吓人、像素准确率高达 99.8%，导致极少数前景像素的梯度被海量背景彻底淹没，网络根本学不动前景！</p>`
        },
        {
          id: "w12-p034",
          pageLabel: "p.34",
          pdfPage: 34,
          src: "assets/slides_hd/w12_p034.jpg",
          title: "V-Net 分割评价指标：Dice 相似系数（DSC）与 Dice 损失函数",
          level: "key",
          reviewBasis: "12/11 35:25–54:10、57:10–61:15：解码方式、U-Net 与 Dice。",
          explainHtml: R`<p>为了治好极端类别不平衡的顽疾，V-Net 引入了直接度量<strong>前景集合重叠度</strong>的 <strong>Dice 相似系数（Dice Similarity Coefficient, DSC）</strong> 及其对应损失函数：</p>
          $$\text{DSC} = \frac{2\,|X \cap Y|}{|X| + |Y|}, \qquad L_{\text{DSC}} = 1 - \text{DSC}$$
          <p>其中 $X$ 表示模型预测的前景像素（或体素）集合，$Y$ 表示真实标注的前景集合（课件图里分母简记为 $|X+Y|$，即两者像素个数之和 $|X|+|Y|$）。</p>
          <ul>
            <li><strong>为什么它专治前景 &lt;1%、背景 &gt;99%？</strong>仔细看分子分母——公式里<strong>根本没有出现庞大的“真阴性背景像素数（TN）”！</strong>无论背景占了 99% 还是 99.99%，Dice 只盯着预测前景 $X$ 与真实前景 $Y$ 重合得够不够好。一旦模型偷懒全猜背景（$X=\varnothing$），只要真实前景非空，立刻算出 $\text{DSC} = 0$、损失 $L_{\text{DSC}} = 1$（直接拉满最高惩罚），强迫网络死盯小目标前景！</li>
            <li><strong>必会手算辨析（Dice vs IoU）</strong>：设预测前景 $|X| = 80$ 像素、真实前景 $|Y| = 100$ 像素、正确重叠 $|X\cap Y| = 60$ 像素，则：
              <ul>
                <li>$\text{DSC} = \frac{2\times 60}{80 + 100} = \frac{120}{180} = \frac{2}{3} \approx 0.667$，Dice 损失 $L_{\text{DSC}} = 1 - \frac{2}{3} = \frac{1}{3}$；</li>
                <li>交并比 $\text{IoU} = \frac{|X\cap Y|}{|X\cup Y|} = \frac{60}{80 + 100 - 60} = \frac{60}{120} = \frac{1}{2} = 0.5$（注意：Dice 分母是两区域面积直接相加，IoU 分母要扣掉重叠的交集！）。</li>
              </ul>
            </li>
          </ul>`,
          noteHtml: R`<p><strong>【第 12 周随堂测试 · 单选 5 &amp; Dice 专项真题对标】</strong>当分割任务中前景目标像素占比 &lt;1%、背景占比 &gt;99%（例如路面微小裂缝、远方障碍物或微小病灶）时，常规交叉熵易被海量背景主导，应参照 V-Net 引入 <strong>Dice Loss（$1 - \text{DSC}$）</strong>，迫使模型聚焦前景重叠度以有效缓解类别不平衡！</p>`,
          teacher: [
            {
              time: "2026-12-11 57:10–61:15",
              text: R`张老师强调：类别极度不平衡时只看像素准确率会严重误导（全判背景准确率也能超 99%），引入基于交集与前景之和的 Dice 损失能把全部优化注意力拉回前景小目标上。`
            }
          ],
          quizIds: ["q-w12-05", "q-w12-dice"]
        },
        {
          id: "w12-p035",
          pageLabel: "p.35",
          pdfPage: 35,
          src: "assets/slides_hd/w12_p035.jpg",
          title: "进一步分析 U-Net：四层下采样一定是最优深度吗？",
          level: "brief",
          explainHtml: R`<p>抛出一个极具研究味的灵魂发问：无论是二维的 U-Net（左图节点 $X^{0,0}\to X^{4,0}$ 经历 4 次下采样）还是三维的 V-Net（右图同样 4 次下采样），原论文都默认采用了 4 层深度。<strong>是不是网络下采样层数越深，分割精度就一定越高呢？</strong>下面三页用控制变量实验给出实打实的答案。</p>`
        },
        {
          id: "w12-p036",
          pageLabel: "p.36",
          pdfPage: 36,
          src: "assets/slides_hd/w12_p036.jpg",
          title: "下采样的双重作用：浅层局部细节 vs 深层全局语义",
          level: "normal",
          explainHtml: R`<p>在回答“深度怎么选”之前，先理清 U-Net 里不同深度的特征各自擅长干什么：</p>
          <ul>
            <li><strong>浅层特征（下采样次数少）</strong>：空间分辨率高、感受野小，擅长捕捉精细的<strong>边缘轮廓、颜色和局部纹理</strong>等低层特征；</li>
            <li><strong>深层特征（下采样次数多）</strong>：空间分辨率低、<strong>感受野更大</strong>，能一眼看全更大范围的上下文，擅长捕捉“这是什么完整器官或物体”的<strong>高层语义特征</strong>；</li>
            <li>同时配合上采样把特征图分辨率调回输入大小，完成像素级密集预测。正因为不同目标的大小和纹理复杂度千差万别，它们对浅层与深层特征的依赖权重也各不相同。</li>
          </ul>`
        },
        {
          id: "w12-p037",
          pageLabel: "p.37",
          pdfPage: 37,
          src: "assets/slides_hd/w12_p037.jpg",
          title: "不同深度 U-Net（L¹ 至 L⁴）对比实验数据",
          level: "normal",
          explainHtml: R`<p>作者把 U-Net 从 1 层下采样（<code>U-Net L¹</code>，仅 0.1M 参数）一直搭建到标准的 4 层下采样（<code>U-Net L⁴</code>，7.8M 参数），在三个经典医学数据集上做横向消融测试，看表里的红框冠军落在了哪里：</p>
          <ul>
            <li><strong>EM（电子显微镜神经膜）</strong>：<code>L⁴</code>（88.30%）拿到最高，需要更深语义；</li>
            <li><strong>Cell（细胞核分割）</strong>：<strong><code>L³</code>（90.14%，仅 1.9M 参数）夺冠</strong>，加深到 4 层 <code>L⁴</code>（7.8M 参数）后精度反而掉到 88.73%；</li>
            <li><strong>Brain Tumor（脑肿瘤分割）</strong>：同样是 <strong><code>L³</code>（89.62%）夺冠</strong>，加深到 4 层反而滑落到 89.21%！</li>
          </ul>`
        },
        {
          id: "w12-p038",
          pageLabel: "p.38",
          pdfPage: 38,
          src: "assets/slides_hd/w12_p038.jpg",
          title: "U-Net 深度实验核心结论：网络并非越深越好",
          level: "key",
          reviewBasis: "第12周随堂测试学生版原题所涉概念；结合12/11分割课堂录音复习。",
          explainHtml: R`<p>由上页消融数据一锤定音得出两条核心结论，同时引出多尺度融合思想（如 U-Net++）：</p>
          <ul>
            <li><strong>不同数据集对各层特征的依赖程度不同</strong>：小而规整、高度依赖局部纹理边缘的目标（如细胞核）在较浅深度（<code>L³</code>）表现最优；需要大范围上下文理解的复杂结构（如 EM）才更受益于深层语义（<code>L⁴</code>）。</li>
            <li><strong>网络并非越深越好</strong>：盲目堆叠下采样层不仅让参数量暴涨（1.9M 飙升至 7.8M），还会导致过拟合和过度下采样丢失细小目标细节，反而拖累分割精度！</li>
            <li><strong>工程启示</strong>：既然事先不知道哪个深度对当前任务最完美，不如通过密集跳跃连接与多尺度融合，让网络自适应地<strong>同时利用不同层次的特征</strong>。</li>
          </ul>`,
          noteHtml: R`<p><strong>【第 12 周随堂测试 · 判断 7 真题对标】</strong>如果题目断言“设计 U-Net 时，只要不断增加编码器下采样层数加深网络，在各类数据集上的分割精度就一定会越来越高”——<strong>绝对错误！</strong>不同数据集对浅/深层特征的依赖不同，实验明确证明网络并非越深越好（如 Cell 和 Brain Tumor 上 3 层明显优于 4 层）。</p>`,
          quizIds: ["q-w12-07"]
        },
        {
          id: "w12-p039",
          pageLabel: "p.39",
          pdfPage: 39,
          src: "assets/slides_hd/w12_p039.jpg",
          title: "课堂答疑停顿（CNN 语义分割上半场收官）",
          level: "skip",
          explainHtml: R`<p>上半场收官停顿页（“问题？？？”）。至此 CNN 家族语义分割（FCN → SegNet → U-Net → V-Net）已全部打通；下半场（p.40–p.72）全面转向 <strong>Transformer 语义分割（Segmenter）</strong>与<strong>分割一切基础模型（SAM）</strong>！</p>`
        }
      ]
    },
    {
      id: "u-w12b",
      chapter: "mod5",
      shortTitle: "第12周(下) Segmenter 与分割一切 SAM（p.40–72）",
      title: "第十二周（下）· Transformer 语义分割（Segmenter）与分割一切模型（SAM）",
      deck: "w12",
      pptLabel: "第十二周_语义分割与SAM_原版课件.pdf（p.40–72）",
      replayLabel: "2026-12-11（61:15–99:55）& 第 12 周随堂测试",
      slides: [
        {
          id: "w12-p040",
          pageLabel: "p.40",
          pdfPage: 40,
          src: "assets/slides_hd/w12_p040.jpg",
          title: "纯 Transformer 语义分割（Segmenter）架构图解",
          level: "key",
          reviewBasis: "第12周随堂测试学生版原题所涉概念；结合12/11分割课堂录音复习。",
          explainHtml: R`<p>传统 CNN（FCN / U-Net / DeepLab）靠局部小卷积核一层层慢慢扩大感受野；<strong>Segmenter</strong> 走了一条彻底抛弃卷积的<strong>纯 Transformer 路线</strong>，顺着架构图从左到右把数据流看透：</p>
          <ol>
            <li><strong>图像切块与嵌入（左侧）</strong>：把输入图像切分成互不重叠的小图像块（Patch），经展平与线性投影（<code>Flatten and Project</code>）变成粉色 <code>Patch embedding</code>，再加上紫色 <code>Position embedding</code> 保留每个块在原图里的二维坐标；</li>
            <li><strong>ViT 编码器全局建模（中左）</strong>：送入 <code>Transformer Encoder</code>，通过多头自注意力让图像中任意两个块从第一层起就直接两两交互，输出富含<strong>全局上下文信息</strong>的橙色 <code>Patch encoding</code>；</li>
            <li><strong>掩码 Transformer 解码（中右）</strong>：把编码后的图像块词元，与一组<strong>可学习的类别嵌入向量（Class Embeddings，如图中的 Tree / Sidewalk / Person）</strong>一起送入 <code>Mask Transformer</code> 联合交互更新；</li>
            <li><strong>点积生成掩码并上采样（最右）</strong>：将更新后的图像块特征与各类别向量做<strong>内积（Scalar Product）</strong>，得到每个类别在各块上的响应得分图（<code>Class Masks</code>），最后经双线性上采样回原图尺寸并逐像素取 <code>Argmax</code>，输出最终语义分割图！</li>
          </ol>`
        },
        {
          id: "w12-p041",
          pageLabel: "p.41",
          pdfPage: 41,
          src: "assets/slides_hd/w12_p041.jpg",
          title: "Segmenter 编解码双流程：线性解码 vs 掩码 Transformer 解码",
          level: "normal",
          explainHtml: R`<p>本页用文字把 Segmenter 的编解码机制凝练成两部分，特别注意<strong>两种解码方案</strong>的区别：</p>
          <ul>
            <li><strong>编码阶段（统一）</strong>：切块 → 线性映射为嵌入向量 → Transformer 编码器提取融合全局上下文的图像块特征。</li>
            <li><strong>解码阶段（二选一）</strong>：
              <ol>
                <li><strong>简易线性解码（Linear Decoder）</strong>：直接对每个图像块特征接一层线性映射，映射到 $C$ 个类别得分，简单轻量但缺少类别间的动态交互；</li>
                <li><strong>掩码 Transformer 解码（Mask Transformer，效果更强）</strong>：引入可学习的类别嵌入与图像块词元共同过 Transformer 解码器做联合注意力交互，再点积生成各类别掩码。</li>
              </ol>
            </li>
            <li>无论哪种解码方式，由于都在图像块（Patch）粒度上计算，最后一步都必须<strong>上采样至原图分辨率</strong>，才能得到逐像素的类别得分。</li>
          </ul>`
        },
        {
          id: "w12-p042",
          pageLabel: "p.42",
          pdfPage: 42,
          src: "assets/slides_hd/w12_p042.jpg",
          title: "Segmenter 实验配置与图像块尺寸（8×8 / 16×16 / 32×32）的影响",
          level: "normal",
          explainHtml: R`<p>看懂右上方的模型规模表（Table 1）与底部极具说服力的图块尺寸对比图（Figure 3）：</p>
          <ul>
            <li><strong>模型家族与预训练</strong>：评测覆盖 ADE20K、Pascal Context 和城市场景 <strong>Cityscapes</strong>；骨干涵盖 ViT-Tiny（6M 参数）、Small（22M）、Base（86M）到 Large（307M，24 层 16 头），依托 ImageNet-21K 大规模预训练提供强泛化起点。</li>
            <li><strong>关键权衡——图像块大小（Figure 3）</strong>：对比 <code>32×32</code>、<code>16×16</code>、<code>8×8</code> 放大框里的行人双腿与路灯柱：
              <ul>
                <li>块太大（<code>32×32</code>）：空间粒度太粗，多个行人糊成一团，细长路灯杆严重失真；</li>
                <li>块变小（<code>8×8</code>）：分割边界明显锐利，极其贴近最右的 <code>Ground Truth</code>，但代价是词元序列长度翻倍暴涨、自注意力 $O(N^2)$ 计算开销呈平方级飙升！</li>
              </ul>
            </li>
          </ul>`
        },
        {
          id: "w12-p043",
          pageLabel: "p.43",
          pdfPage: 43,
          src: "assets/slides_hd/w12_p043.jpg",
          title: "经典对决：Segmenter（Transformer）vs DeepLabv3+（CNN）",
          level: "key",
          reviewBasis: "第12周随堂测试学生版原题所涉概念；结合12/11分割课堂录音复习。",
          explainHtml: R`<p>本页把纯 Transformer 分割代表 <strong>Segmenter</strong> 与经典卷积/空洞卷积分割霸主 <strong>DeepLabv3+</strong> 放在 ADE20K（左）和 <strong>Cityscapes 城市道路（右）</strong> 上同台 PK，两种架构的底层基因差异在放大框里暴露无遗：</p>
          <ul>
            <li><strong>DeepLabv3+（CNN 架构优势）：物体局部边界通常更清晰</strong>。卷积核天然自带强烈的局部空间归纳偏置，对精细边缘（如右图交通信号灯、路牌和行人轮廓）刻画得更锐利；但因为局部视野受限，遇到画面里占比很大的物体（如右上方大型公交车车头）或杂乱局部区域时，容易出现“车头一半判成公交、一半误判成建筑/卡车”的内部割裂。</li>
            <li><strong>Segmenter（Transformer 架构优势）：对大型实例的整体标注更一致，处理局部遮挡时表现更好</strong>。自注意力机制在每一层都能纵览全图上下文，因此一眼就能把整辆大公交车或大物体统一归为同一类别，而且当目标被行人、护栏或树干部分挡住时，也能借由全图语境把被遮挡部分的语义连贯补准！</li>
          </ul>`,
          noteHtml: R`<p><strong>【第 12 周随堂测试 · 单选 6 真题对标】</strong>在 Cityscapes 城市场景对比中，记住这一对精准互补标签：<strong>DeepLabv3+ → 局部边界更清晰</strong>；<strong>Segmenter → 依托全局自注意力，对大型目标整体一致性更好、抗局部遮挡能力更强</strong>！千万别把两者的长处张冠李戴。</p>`,
          quizIds: ["q-w12-06"]
        },
        {
          id: "w12-p044",
          pageLabel: "p.44",
          pdfPage: 44,
          src: "assets/slides_hd/w12_p044.jpg",
          title: "Segmenter 视频连续帧语义分割可视化",
          level: "brief",
          explainHtml: R`<p>展示 Segmenter 直接应用于街景行车、赛道弯道与人物动态视频的分割效果。依托强大的全局上下文建模能力，即便在画面快速运动与复杂场景切换下，路面、车辆与人体的语义着色依然稳定连贯。</p>`
        },
        {
          id: "w12-p045",
          pageLabel: "p.45",
          pdfPage: 45,
          src: "assets/slides_hd/w12_p045.jpg",
          title: "课堂答疑停顿（Transformer 语义分割小结）",
          level: "skip",
          explainHtml: R`<p>阶段停顿页（“问题？？？”）。传统的分割模型（FCN / U-Net / Segmenter）都是“固定类别闭集”——训练时见过哪 20 个类，测试就只能分那 20 个类。接下来进入本讲压轴大戏：打破固定类别牢笼的视觉基础模型 <strong>SAM（Segment Anything Model）</strong>！</p>`
        },
        {
          id: "w12-p046",
          pageLabel: "p.46",
          pdfPage: 46,
          src: "assets/slides_hd/w12_p046.jpg",
          title: "章节过渡页：Segment Anything Model（SAM）",
          level: "skip",
          explainHtml: R`<p>章节标题页，正式引入 Meta AI 推出的视觉分割基础模型——<strong>分割一切模型（Segment Anything Model, SAM）</strong>。接下来 p.47–p.67 从任务定义、三大核心模块、数据引擎到零样本实验与非自然域局限全链路讲透，直接对应随堂测试 20 分压轴应用题！</p>`
        },
        {
          id: "w12-p047",
          pageLabel: "p.47",
          pdfPage: 47,
          src: "assets/slides_hd/w12_p047.jpg",
          title: "分割一切模型（SAM）简介：三大支柱全景",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>就像大语言模型通过“提示词（Prompt）”实现对各种新 NLP 任务的零样本泛化一样，Meta AI 提出 <strong>SAM</strong>，旨在打造计算机视觉领域的<strong>通用图像分割基础模型</strong>。底部三联图勾勒出整篇工作的三大支柱（接下来 p.48–p.54 会逐块高亮放大）：</p>
          <ul>
            <li><strong>(a) 任务（Task）</strong>：设计“可提示分割（Promptable Segmentation）”预训练任务；</li>
            <li><strong>(b) 模型（Model）</strong>：构建由图像编码器、提示编码器与轻量级掩码解码器组成的 SAM 架构；</li>
            <li><strong>(c) 数据（Data）</strong>：打造三阶段闭环数据引擎，产出包含 1,100 万图、超 10 亿掩码的 <strong>SA-1B</strong> 数据集。</li>
          </ul>`
        },
        {
          id: "w12-p048",
          pageLabel: "p.48",
          pdfPage: 48,
          src: "assets/slides_hd/w12_p048.jpg",
          title: "SAM 任务定义：可提示分割与稀疏/密集两类提示",
          level: "key",
          reviewBasis: "第12周随堂测试学生版第11题（20分）的SAM工程应用，包括模块分工、提示及红外场景适配。",
          explainHtml: R`<p>聚焦三联图左块 <strong>(a) Task</strong>。SAM 把“分割一切”转化为一个极其清晰的接口规范：<strong>只要给出一张图和任意分割提示，哪怕这个提示有歧义（比如只点了一个点，没说清楚是要整个物体还是局部零件），模型也必须返回一个有效的分割掩码！</strong></p>
          <p>支持的两大类提示务必记牢（后面提示编码器按这两类分路处理）：</p>
          <ul>
            <li><strong>稀疏提示（Sparse Prompts）</strong>：<strong>点（前景/背景点）、框（Bounding Box）、自由文本（如 <code>"cat with black ears"</code>）</strong>——几何或语义上的少量离散指令；</li>
            <li><strong>密集提示（Dense Prompts）</strong>：<strong>掩码（Mask）</strong>——与图像空间逐像素对应的二维粗略掩码（常用于多轮交互微调）。</li>
          </ul>`
        },
        {
          id: "w12-p049",
          pageLabel: "p.49",
          pdfPage: 49,
          src: "assets/slides_hd/w12_p049.jpg",
          title: "SAM 架构的三大硬性工程要求",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>聚焦三联图中块 <strong>(b) Model</strong>。为了真正胜任交互式标注与通用零样本下游任务，SAM 在动手画架构前立下了三条硬指标：</p>
          <ol>
            <li><strong>兼容多种灵活提示</strong>（点、框、掩码、文本随时组合）；</li>
            <li><strong>必须实时计算掩码以支持交互</strong>（用户鼠标每点一下，几十毫秒内出结果，不能卡顿）；</li>
            <li><strong>必须具备歧义感知能力（Ambiguity-aware）</strong>（面对模棱两可的单点提示，能给出合理的候选解）。</li>
          </ol>
          <p>正是这三条要求，直接决定了下面“重型图像编码 + 轻量提示编码与两层解码”的精妙解耦架构！</p>`
        },
        {
          id: "w12-p050",
          pageLabel: "p.50",
          pdfPage: 50,
          src: "assets/slides_hd/w12_p050.jpg",
          title: "SAM 架构导览（一）：提示编码器（Prompt Encoder）",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>高亮图中央左侧的紫色模块 <strong><code>prompt encoder</code></strong>，它负责把花样繁多的用户提示翻译成解码器能读懂的向量：</p>
          <ul>
            <li><strong>点和框</strong>：用空间<strong>位置编码</strong>加上代表提示类型（如前景点 / 背景点 / 框左上角 / 框右下角）的<strong>可学习嵌入</strong>；</li>
            <li><strong>自由文本</strong>：直接借用预训练的 <strong>CLIP 文本编码器</strong>把文字变成跨模态语义向量；</li>
            <li><strong>掩码（密集提示）</strong>：经过几层轻量卷积下采样得到掩码嵌入，然后与图像嵌入做<strong>逐元素相加</strong>（空间对齐直接融进特征图里）。</li>
          </ul>`
        },
        {
          id: "w12-p051",
          pageLabel: "p.51",
          pdfPage: 51,
          src: "assets/slides_hd/w12_p051.jpg",
          title: "SAM 架构导览（二）：图像编码器（Image Encoder）",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>高亮图中央右侧最大的绿色模块 <strong><code>image encoder</code></strong>。它是整个 SAM 里参数量最重、算力消耗最大的核心骨干，采用经过<strong>掩码自编码器（MAE）自监督预训练的视觉 Transformer（ViT）</strong>，并做最小改动以适配高分辨率图像输入（$1024\times 1024$），输出高维空间图像嵌入（Image Embedding）。</p>
          <p>关键工程设计伏笔：虽然它很重，但<strong>同一张图片不管交互多少次，图像编码器只需要在最开始跑一次！</strong></p>`
        },
        {
          id: "w12-p052",
          pageLabel: "p.52",
          pdfPage: 52,
          src: "assets/slides_hd/w12_p052.jpg",
          title: "SAM 架构导览（三）：轻量级掩码解码器（Lightweight Mask Decoder）",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>高亮图顶部的橙色红框模块 <strong><code>lightweight mask decoder</code></strong>。它的任务是把图像编码器吐出的图像嵌入、提示编码器吐出的提示嵌入，以及可学习输出词元高效地汇总，映射为最终的像素级分割掩码。</p>
          <p>为了让交互快到飞起，它极其精简——底层只用了 <strong>2 层改进型 Transformer 解码器模块 + 动态掩码预测头</strong>（具体细节见 p.62）。</p>`
        },
        {
          id: "w12-p053",
          pageLabel: "p.53",
          pdfPage: 53,
          src: "assets/slides_hd/w12_p053.jpg",
          title: "SAM 架构总览收束：三大模块的协同关系",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>架构导览收尾过渡页，完整定格 SAM 三模块分工图：底部左右两路（<code>prompt encoder</code> 与 <code>image encoder</code>）各自编码后汇入顶部的 <code>lightweight mask decoder</code>，输出 <code>valid mask</code>。架构定型后，下一个决定成败的问题就是：<strong>去哪找足够庞大且多样的掩码数据来训练它？</strong></p>`
        },
        {
          id: "w12-p054",
          pageLabel: "p.54",
          pdfPage: 54,
          src: "assets/slides_hd/w12_p054.jpg",
          title: "SAM 训练数据引擎三阶段闭环与 SA-1B 数据集",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>聚焦三联图右块 <strong>(c) Data</strong>。互联网上没有现成的十亿级分割标注库，Meta 团队于是打造了一个<strong>“模型标数据 → 数据训更强模型”滚雪球式的数据引擎（Data Engine）</strong>，分三阶段完成：</p>
          <ol>
            <li><strong>第一阶段 · 模型辅助人工标注</strong>：标注员在浏览器里点选目标，早期版 SAM 实时辅助生成粗掩码供人快速微调修正，大幅提速并积累第一桶高质量数据；</li>
            <li><strong>第二阶段 · 半自动标注</strong>：迭代变强的 SAM 先自动把画面里明显的大目标全标出来，人类标注员集中精力补标遗漏的难例和细小物体，极大丰富掩码多样性；</li>
            <li><strong>第三阶段 · 全自动标注</strong>：完全解放人力！在每张图上撒均匀网格点作为提示，让成熟版 SAM 全自动生成海量候选掩码，再经置信度筛选与去重（NMS），最终构建出史无前例的 <strong>SA-1B 数据集（1,100 万张已授权且隐私脱敏图像、超过 10 亿个高质量掩码）</strong>！</li>
          </ol>`
        },
        {
          id: "w12-p055",
          pageLabel: "p.55",
          pdfPage: 55,
          src: "assets/slides_hd/w12_p055.jpg",
          title: "SAM 核心逻辑三问三答总括",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>这一页用极简的“三问三答”把 SAM 成功实现零样本泛化的底层铁三角钉死在脑子里，答论述题极适合当开篇总起：</p>
          <ul>
            <li><strong>什么任务能实现零样本泛化？</strong>——可通过提示指定目标的分割任务（Promptable Segmentation）；</li>
            <li><strong>用什么模型架构承接？</strong>——重型图像编码器 + 提示编码器 + 轻量级掩码解码器构成的 <strong>SAM</strong>；</li>
            <li><strong>靠什么数据底座支撑？</strong>——经三阶段数据引擎产出的 <strong>SA-1B</strong>（1,100 万张授权隐私保护图像，超 10 亿个掩码）。</li>
          </ul>`
        },
        {
          id: "w12-p056",
          pageLabel: "p.56",
          pdfPage: 56,
          src: "assets/slides_hd/w12_p056.jpg",
          title: "SAM 端到端推理流水线与“剪刀”多粒度歧义输出",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>本页用一张非常经典的<strong>剪刀图</strong>把 SAM 的完整前向流与<strong>多掩码歧义消解</strong>可视化出来：</p>
          <ul>
            <li><strong>前向数据流</strong>：原图送入 <code>image encoder</code> 生成 <code>image embedding</code>；若有密集 <code>mask</code> 提示，经 <code>conv</code> 后直接与图像嵌入做逐元素相加（$\oplus$）；稀疏提示（<code>points</code> / <code>box</code> / <code>text</code>）经 <code>prompt encoder</code> 编码，一同送入 <code>mask decoder</code>。</li>
            <li><strong>一眼看懂多粒度歧义消解（最右三张 <code>valid masks</code>）</strong>：假设用户只在剪刀手柄上点了一个点，系统怎么知道你要的是整个剪刀还是单边手柄？SAM 的策略是<strong>同时输出 3 个不同层级粒度的候选有效掩码，并分别为每个掩码预测一个质量/置信度分数（<code>score</code>）</strong>——看剪刀右图：上层掩码框出<strong>整把剪刀（整体）</strong>，中层框出<strong>半边刀身与手柄（部分）</strong>，底层框出<strong>局部握柄区域（精细子部件）</strong>！</li>
          </ul>`
        },
        {
          id: "w12-p057",
          pageLabel: "p.57",
          pdfPage: 57,
          src: "assets/slides_hd/w12_p057.jpg",
          title: "SAM 实时交互标注的秘密：重型编码一次缓存 + 轻量解码毫秒响应",
          level: "key",
          reviewBasis: "第12周随堂测试学生版第11题（20分）的SAM工程应用，包括模块分工、提示及红外场景适配。",
          explainHtml: R`<p><strong>直接拆解随堂测试应用题第 11 题第①问的核心原理图！</strong>为什么一个基于重型 ViT-H（6.36 亿参数）的大模型，居然能在普通网页浏览器里做到“点一下鼠标几乎零延迟出掩码”？秘密全在这张左右解耦图底部的两个数字里：</p>
          <ul>
            <li><strong>左侧重型 <code>Image encoder</code>（GPU <code>@.15s</code>，约 150 毫秒）</strong>：参数极庞大，负责把高分辨率整图编码成 <code>Embedding</code>。但它<strong>与用户的交互提示完全无关</strong>，因此对每一张待标注图像<strong>只需要在服务器 GPU 上运行一次，把生成的图像嵌入直接缓存起来</strong>即可！</li>
            <li><strong>右侧轻量级 <code>Prompt encoder + Mask decoder</code>（Web 浏览器 CPU <code>@.055s</code>，约 55 毫秒）</strong>：体积极小（仅几 MB）、计算极轻，可直接导出 ONNX 跑在<strong>普通浏览器 CPU 端</strong>。此后工程师反复点击前景点、背景点、拉框或修改提示时，完全无需重跑左侧重型图像编码器，只需把新提示嵌入与缓存好的图像嵌入送入两层轻量解码器，<strong>约 50 毫秒即可实时刷新分割掩码</strong>，彻底实现流畅的交互式标注！</li>
          </ul>`,
          noteHtml: R`<p><strong>【对应随堂测试 · 应用 11 第①问得分点】</strong>回答“为何智能汽车数据标注平台用 SAM 能实现毫秒级实时交互标注”时，必须点透<strong>计算解耦与特征缓存</strong>三句话：① 重型 ViT 图像编码器对每张行车图<strong>仅运行 1 次并缓存图像嵌入</strong>；② 每次增删点/框提示时，仅运行极其轻量的<strong>提示编码器 + 两层掩码解码器</strong>；③ 解码端可直接在浏览器端以约 50ms 延迟实时更新掩码。</p>`
        },
        {
          id: "w12-p058",
          pageLabel: "p.58",
          pdfPage: 58,
          src: "assets/slides_hd/w12_p058.jpg",
          title: "图像编码器内部结构：MAE 预训练的视觉 Transformer（ViT）",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>展开 SAM 图像编码器的内部积木：它沿用标准 <strong>ViT</strong> 结构（切分图像块 → 展平线性投影 + 位置编码 → 堆叠 $L$ 层由 LayerNorm、Multi-Head Attention、MLP 和残差连接构成的 Transformer Encoder 模块），关键是用 <strong>MAE（Masked Autoencoder，掩码自编码器）</strong>做过大规模自监督预训练。</p>
          <p>用 MAE 预训练的好处在于：MAE 在预训练阶段要根据可见图像块把被遮住的 75% 区域还原出来，天然强迫 ViT 学到极细腻的局部几何纹理与全局结构关联，比仅用分类标签预训练的骨干更适合像素级分割任务。</p>`
        },
        {
          id: "w12-p059",
          pageLabel: "p.59",
          pdfPage: 59,
          src: "assets/slides_hd/w12_p059.jpg",
          title: "提示编码器双支路总览：稀疏嵌入拼接 vs 密集掩码选择",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>一张结构图看清提示编码器内部的两条并行支路：</p>
          <ul>
            <li><strong>左支路（<code>Sparse_Embeddings</code>，稀疏提示）</strong>：点提示走 <code>Embed_Points</code>，框提示走 <code>Embed_Boxes</code>（文本走 CLIP），全部按词元序列拼接（<code>Cat</code>）成稀疏提示向量集合送给解码器做交叉注意力；</li>
            <li><strong>右支路（<code>Dense_Embeddings</code>，密集提示）</strong>：如果用户提供了掩码提示，就走 <code>Embed_Masks</code> 卷积编码；如果当前没有提供掩码提示，就经 <code>OR</code> 开关启用一个可学习的占位向量 <code>No_Mask_Embed</code>，加到图像嵌入的每个空间位置上，保证无论有没有掩码输入，下游接口维度永远统一。</li>
          </ul>`
        },
        {
          id: "w12-p060",
          pageLabel: "p.60",
          pdfPage: 60,
          src: "assets/slides_hd/w12_p060.jpg",
          title: "提示编码器细节（一）：点与框的“位置编码 + 可学习嵌入”表示",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>细看稀疏几何提示（点和框）是怎么变成高维向量的（记住“<strong>坐标编码 + 身份标签嵌入相加</strong>”的统一套路）：</p>
          <ul>
            <li><strong>点提示（Point）</strong>：先把点的二维坐标送入高斯随机傅里叶位置编码（左下图的 <code>pos_encod_gaus_mat</code> 矩阵乘法，右图热力图展示了不同空间位置编码值的周期变化），再根据这个点是<strong>“前景点（我要它）”还是“背景点（排除它）”</strong>挑选对应的可学习类别嵌入，两者逐元素相加（<code>+</code>）。</li>
            <li><strong>框提示（Box）</strong>：一个矩形框只需由<strong>一对点嵌入</strong>唯一确定——左上角坐标的位置编码加上“左上角”可学习嵌入，右下角坐标的位置编码加上“右下角”可学习嵌入！极其简洁高效。</li>
          </ul>`
        },
        {
          id: "w12-p061",
          pageLabel: "p.61",
          pdfPage: 61,
          src: "assets/slides_hd/w12_p061.jpg",
          title: "提示编码器细节（二）：CLIP 文本编码与掩码卷积下采样",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>补全另外两种提示的内部处理流水线：</p>
          <ul>
            <li><strong>文本提示（Text）</strong>：直接复用现成的 <strong>CLIP</strong> 多模态预训练文本编码器，将自然语言短语（如 <code>"a wheel"</code>、<code>"a wiper"</code>）投影到与视觉对齐的语义嵌入空间；</li>
            <li><strong>掩码提示（Mask）</strong>：右侧流程图给出其轻量卷积降采样链——输入掩码（尺寸为图像嵌入的 4 倍）依次经过两次步幅为 2 的卷积（每次搭配 LayerNorm 与 GELU 激活），把空间分辨率缩小 4 倍与图像嵌入（如 $64\times 64$）严丝合缝对齐，再经一次 $1\times 1$ 卷积把通道数对齐到 256，最后直接与图像嵌入<strong>逐元素相加</strong>。</li>
          </ul>`
        },
        {
          id: "w12-p062",
          pageLabel: "p.62",
          pdfPage: 62,
          src: "assets/slides_hd/w12_p062.jpg",
          title: "轻量级掩码解码器内部：两层双向交叉注意力与双头输出",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>把橙色框里的<strong>轻量级掩码解码器（Mask Decoder）</strong>彻底拆开看透——它虽然只有 <strong>2 层（图中央 <code>×2</code>）</strong>，设计却极为精巧：</p>
          <ol>
            <li><strong>两路输入</strong>：上方是 $256\times 64\times 64$ 的图像嵌入；下方是提示词元（<code>prompt tokens</code>）拼接上几个可学习的输出词元（<code>output tokens</code>，包含用于生成多粒度掩码的词元和用于预测 IoU 分数的词元）。</li>
            <li><strong>两层双向交互（核心 <code>×2</code> 模块）</strong>：每一层做四步更新——先让提示词元内部做自注意力（<code>self attn.</code>）；再做<strong>提示查图像</strong>交叉注意力（<code>token to image attn.</code>）让提示从图里捞特征；过一层 <code>mlp</code>；最后做<strong>图像查提示</strong>交叉注意力（<code>image to token attn.</code>），让图像特征也知道用户在关注哪块区域！如此实现图像嵌入与提示词元的<strong>双向同步更新</strong>。</li>
            <li><strong>动态掩码预测 + 置信度打分（右侧双头）</strong>：
              <ul>
                <li>图像分支经两次转置卷积（<code>2× conv. trans.</code>）把空间分辨率放大 4 倍；</li>
                <li>提示侧再做一次 <code>token to image attn.</code> 后分出两路：<strong>掩码输出词元</strong>过 MLP 变成动态线性分类器，与放大后的图像特征做逐点点积（<code>dot product per mask</code>）直接吐出 <strong>3 个候选掩码（<code>masks</code>）</strong>；<strong>IoU 输出词元</strong>过 MLP 直接预测每个掩码与真值的估计交并比（<strong><code>IoU scores</code></strong>），供下游排序或消歧挑选！</li>
              </ul>
            </li>
          </ol>`
        },
        {
          id: "w12-p063",
          pageLabel: "p.63",
          pdfPage: 63,
          src: "assets/slides_hd/w12_p063.jpg",
          title: "SAM 全自动全景分割可视化图集（一）：中低密度场景",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>展示 SA-1B / SAM 全自动分割在中低目标密度场景下的实拍效果（从上到下每图约 <code>&lt;50</code>、<code>50–100</code>、<code>100–200 masks</code>），涵盖航拍海面、游乐场、集市摊位与货车。无需任何预设类别清单，SAM 就能把场景中大到天空地面、小到货箱水果逐一抠出干净掩码。</p>`
        },
        {
          id: "w12-p064",
          pageLabel: "p.64",
          pdfPage: 64,
          src: "assets/slides_hd/w12_p064.jpg",
          title: "SAM 全自动全景分割可视化图集（二）：超高密度场景",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>上一页图集的极端加压版（每图包含 <code>200–300</code>、<code>300–400</code> 乃至 <code>&gt;400 masks</code>）：超市货架上的数百个商品盒、熙熙攘攘的集市商品与密密麻麻的玩具都能被清晰分离开，直观印证了 SA-1B 十亿掩码数据的惊人覆盖密度。</p>`
        },
        {
          id: "w12-p065",
          pageLabel: "p.65",
          pdfPage: 65,
          src: "assets/slides_hd/w12_p065.jpg",
          title: "SAM 实验精析：汽车“雨刮器+点提示”纠偏与单点多粒度歧义消解",
          level: "key",
          reviewBasis: "第12周随堂测试学生版第11题（20分）的SAM工程应用，包括模块分工、提示及红外场景适配。",
          explainHtml: R`<p><strong>直接命中第 12 周随堂测试应用题第 11 题第②问的原图！</strong>把左右两半图的实验现象和工程解法吃透：</p>
          <ul>
            <li><strong>左半图 · 汽车细粒度部件分割与“雨刮器误分”纠偏</strong>：
              <ul>
                <li><strong>纯文本何时成功？</strong>顶行的 <code>✓ "a wheel"</code>（车轮）和 <code>✓ "beaver tooth grille"</code>（经典双肾进气格栅）特征辨识度高，仅靠文本提示即可一步标准；</li>
                <li><strong>纯文本为何翻车？</strong>中行 <code>✗ "a wiper"</code> 与底行 <code>✗ "wipers"</code> 仅输入文本“雨刮器”时，因为雨刮器细长黑色且贴在深色挡风玻璃边缘，模型产生了语义混淆，<strong>把前挡风玻璃一侧的车窗立柱（A 柱/窗框）误分割成了雨刮器！</strong></li>
                <li><strong>如何一键纠正？</strong>看右侧 <code>✓ "a wiper" + point</code> 和 <code>✓ "wipers" + point</code>——<strong>只需在真正的雨刮器上额外叠加 1 个前景点提示（绿色圆点）</strong>！文本语义约束“我要找雨刮器”，空间点提示钉死“就在这个坐标上”，图文点多模态提示联合驱动，瞬间把单支或双支雨刮器精准抠出！</li>
              </ul>
            </li>
            <li><strong>右半图 · 单点歧义消解（整体 / 部分 / 局部三粒度同步输出）</strong>：
              <ul>
                <li>在现实交互中，单点一个绿色圆点天生存在层级歧义：点在鸵鸟头上，你想要整只鸵鸟、去腿躯干还是只要鸟头？点在路人背包拉链上，你想要整个人、整个双肩包还是小外袋？点在墙面 <code>ZURICH</code> 标志的字母 <code>Z</code> 上，你想要整面招牌墙、整串文字还是单个字母 <code>Z</code>？</li>
                <li><strong>SAM 的消歧机制</strong>：推理时不盲目单赌一种猜测，而是<strong>一次并行输出 3 个不同空间粒度（整体 / 中层部分 / 精细局部）的候选掩码，并为每个掩码附上预测的置信度（IoU 分数）</strong>（对照右图上、中、下三行）。用户既可按分数自动采纳，也可一键在 3 个粒度间无缝切换！</li>
              </ul>
            </li>
          </ul>`,
          noteHtml: R`<p><strong>【第12周随堂测试第11题第（2）问】</strong>遇到“智能汽车部件分割只输文本‘雨刮器’误把车窗立柱标出怎么办，以及 SAM 如何处理单点歧义”时，分两步回答：① <strong>纠偏办法</strong>：在文本提示基础上，在目标雨刮器上<strong>补充一个前景点提示（或结合框/负点提示）</strong>，以精确空间坐标消除纯文本的视觉混淆；② <strong>单点歧义处理</strong>：SAM 掩码解码器针对单点提示会<strong>同时预测 3 个不同语义粒度（整体、部分、局部子部件）的候选掩码并附带 IoU 置信度评分</strong>，从而自然化解层级歧义。</p>`,
          quizIds: ["q-w12-11"]
        },
        {
          id: "w12-p066",
          pageLabel: "p.66",
          pdfPage: 66,
          src: "assets/slides_hd/w12_p066.jpg",
          title: "SAM 缩放规律：数据量、模型参数量与提示点数对精度的影响",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>通过 23 个零样本分割基准的平均 mIoU 曲线，验证视觉基础模型的<strong>缩放规律（Scaling Law）</strong>与交互收益：</p>
          <ul>
            <li><strong>左图（训练数据规模与交互点数）</strong>：训练图从 <code>0.1M</code> 增至 <code>1M</code> 再到 <code>11M</code>，所有曲线稳步上升（1M 已释放大部分红利，11M 进一步巩固泛化）；同时每多给几个点提示（<code>2 points → 3 points → 5 points</code>），零样本 mIoU 从约 70 一路飙升至 82 以上，说明少量人工点交互就能带来极高回报。</li>
            <li><strong>右图（图像编码器规模与多掩码威力）</strong>：骨干从 <code>ViT-B (91M)</code> 扩大到 <code>ViT-L (308M)</code> 和 <code>ViT-H (636M)</code>，精度持续提升。尤其注意橙色浅虚线 <code>1 point (oracle)</code>（从 3 个歧义掩码里选最对的那个，mIoU ~72）大幅领先深橙线普通 <code>1 point</code>（~59）整整十几个百分点，从定量角度铁证了 p.65 多掩码歧义设计的巨大价值！</li>
          </ul>`
        },
        {
          id: "w12-p067",
          pageLabel: "p.67",
          pdfPage: 67,
          src: "assets/slides_hd/w12_p067.jpg",
          title: "SAM 在医学/非自然域图像中的局限与改进（迁移至车载红外夜视）",
          level: "key",
          reviewBasis: "第12周随堂测试学生版第11题（20分）的SAM工程应用，包括模块分工、提示及红外场景适配。",
          explainHtml: R`<p><strong>基础模型不是万能银弹！</strong>这页柱状图横跨 X-ray、肝脏 LiTS、心脏 ACDC、脑瘤 BraTS、胰腺 Pancreas 等 12 个医学影像数据集，把 5 种专用医学 U-Net 变体（蓝绿色高柱）与 3 种零样本 SAM（<code>SAM</code> / <code>SAM-Points</code> / <code>SAM-Boxes</code>，黄橙红矮柱）拉到同一起跑线——结果触目惊心：<strong>在几乎全部任务上，零样本 SAM 的 Dice 精度都远低于专用模型</strong>（胰腺上甚至跌到 0.1 以下）。</p>
          <p>把课件右侧的两个红字大问彻底答透，同时直接迁移到智能汽车<strong>车载红外夜视灰阶图像</strong>场景（二者痛点完全同源）：</p>
          <ol>
            <li><strong>差距从何而来？（为何零样本 SAM 不如专用 U-Net）</strong>
              <ul>
                <li><strong>严重的域偏移（Domain Shift）</strong>：SAM 是在 1,100 万张自然光 RGB 彩色照片（SA-1B）上训练的，而医学 CT/MRI/超声与车载红外夜视属于单通道灰阶/热辐射成像，成像机理、像素统计分布与自然光照片截然不同；</li>
                <li><strong>低对比度、弱纹理与模糊边界</strong>：医学病灶或夜间远距离行人/障碍物常与背景灰度接近、边界弥散、伴随散斑或热噪声，SAM 在自然图上学到的“清晰强边缘”先验严重失效；</li>
                <li><strong>缺乏特定领域先验与语义知识</strong>：辨认特定解剖器官，或在红外画面里把“真实行人”与“发热排气管/反光路牌”区分开，需要深厚的专业领域特征乃至 3D/时序上下文，零样本通用提示很难界定精确语义边界。</li>
              </ul>
            </li>
            <li><strong>可以怎样改进？（落地工程方案）</strong>
              <ul>
                <li><strong>领域数据微调与参数高效适配（PEFT）</strong>：冻结重型 ViT 主干的大部分参数，用医学影像或车载红外标注数据<strong>微调掩码解码器，或在编码器中插入轻量 Adapter / LoRA 适配器</strong>（参考 MedSAM 路线），低成本把模型拉齐到目标成像域；</li>
                <li><strong>提供更强提示约束（检测框联动 / 多点提示）</strong>：摒弃易漂移的无提示或单点模式，在推理前端串联一个轻量级领域检测器自动给出<strong>精准边界框（Box Prompt）</strong>，或辅以<strong>多前景点 + 背景负点</strong>强力框定目标边界；</li>
                <li><strong>融合领域特征或“SAM 标数据 + 蒸馏专用小模型”</strong>：在预处理端做对比度增强或融合多帧时序/多传感器（如可见光+红外）特征；面向车端严苛实时性与低算力约束时，用领域微调后的 SAM 作为离线自动标注引擎/教师模型产出高质量伪标签，再训练或<strong>知识蒸馏出轻量专用 U-Net / SegFormer</strong> 部署上车！</li>
              </ul>
            </li>
          </ol>`,
          noteHtml: R`<p><strong>【第12周随堂测试第11题第（3）问】</strong>题目把本页医学影像局限巧妙迁移到了<strong>智能汽车红外夜视灰阶图像</strong>上——作答只需按本页两段逻辑展开：<strong>① 原因</strong>紧扣“自然光 RGB vs 红外灰阶的域偏移 + 夜间低对比度弱纹理模糊边界 + 缺乏车载热成像领域语义先验”；<strong>② 改进</strong>答齐“红外领域微调 / LoRA-Adapter 适配 + 引入目标检测框/多点负点提示 + 离线微调 SAM 自动标注/知识蒸馏轻量专用 U-Net 上车”等针对性措施。</p>`,
          quizIds: ["q-w12-11"]
        },
        {
          id: "w12-p068",
          pageLabel: "p.68",
          pdfPage: 68,
          src: "assets/slides_hd/w12_p068.jpg",
          title: "第十二周知识全景小结",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>一页清单收束全课脉络，正好当考前默写目录：<strong>自编码器</strong>（无监督表征预训练）→ <strong>上采样四大技法</strong>（插零 / 插值 / 最大反池化 / 转置卷积）→ <strong>语义分割演进</strong>（滑动窗口 → FCN → SegNet → U-Net/V-Net &amp; Dice → 纯 Transformer Segmenter）→ <strong>实例分割</strong>（Mask R-CNN，区分同类个体）→ <strong>基础模型 SAM</strong>（提示编码 + 缓存图像编码 + 两层解码 + 多掩码消歧 + 领域局限与微调）。</p>`
        },
        {
          id: "w12-p069",
          pageLabel: "p.69",
          pdfPage: 69,
          src: "assets/slides_hd/w12_p069.jpg",
          title: "典型应用（一）：自动驾驶环境感知",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>展示语义分割在智能网联汽车中的核心落地场景：逐像素精确分割前方可行驶路面、车道线、车辆、行人、护栏与人行道，为车辆局部避障、变道决策与轨迹规划提供稠密空间感知输入。</p>`
        },
        {
          id: "w12-p070",
          pageLabel: "p.70",
          pdfPage: 70,
          src: "assets/slides_hd/w12_p070.jpg",
          title: "典型应用（二）：医学图像分割",
          level: "brief",
          reviewBasis: "第十二周课件扩展；SAM 书面随堂测试第11题关联页已标为优先复习。此页按题目需要了解。",
          explainHtml: R`<p>展示脑部 MRI 切片中的灰质、白质与脑脊液精细分割。像素/体素级分割是肿瘤体积定量测量、手术路径导航与放射治疗靶区勾画的核心支撑技术（也是 U-Net / V-Net / Dice 损失诞生的主战场）。</p>`
        },
        {
          id: "w12-p071",
          pageLabel: "p.71",
          pdfPage: 71,
          src: "assets/slides_hd/w12_p071.jpg",
          title: "典型应用（三）：卫星与航空遥感影像处理",
          level: "brief",
          explainHtml: R`<p>展示遥感与航空影像中的地表覆盖语义分割，自动区分水体湖泊、林地、农田、建筑与道路，广泛应用于城市规划、农林监测与灾害评估。</p>`
        },
        {
          id: "w12-p072",
          pageLabel: "p.72",
          pdfPage: 72,
          src: "assets/slides_hd/w12_p072.jpg",
          title: "课程致谢页（Thank you!）",
          level: "skip",
          explainHtml: R`<p>第十二周课程结束致谢页。恭喜刷完全部 72 页！考前建议重点合上笔记手算演练一遍 <strong>p.9 双线性插值、p.12 转置卷积 $3\times 3\to 6\times 6$、p.13 矩阵投放叠加、p.34 Dice vs IoU 计算</strong>，并把 <strong>p.65 &amp; p.67 的 SAM 应用题要点</strong>背熟。</p>`
        }
      ]
    }
  );
})();
