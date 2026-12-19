(function () {
  const R = String.raw;
  window.AI_PAGES = window.AI_PAGES || [];
  window.AI_PAGES.push(
    {
      id: "u-w09a",
      chapter: "mod3",
      shortTitle: "第9周(上) 深度学习基础、CNN与ResNet（p.1–45）",
      title: "第九周（上）· 神经网络基础、MLP、卷积网络与 ResNet",
      deck: "w09",
      pptLabel: "第九周_深度学习基础与网络架构_原版课件.pdf（p.1–45）",
      replayLabel: "2026-11-13 全讲 & 2026-11-20（00:00–29:50）",
      slides: [
        {
          id: "w09-p001",
          pageLabel: "p.1",
          pdfPage: 1,
          src: "assets/slides_hd/w09_p001.jpg",
          title: "章节封面：Chapter 3 深度学习与视觉模式识别（Part 1）",
          level: "skip",
          explainHtml: R`<p>课程第三章第一部分封面页，正式从传统手工特征与分类器切入深度学习基础与主流网络架构。复习时可直接略过。</p>`
        },
        {
          id: "w09-p002",
          pageLabel: "p.2",
          pdfPage: 2,
          src: "assets/slides_hd/w09_p002.jpg",
          title: "为什么选择深度学习？传统人脸框 vs 深度实例分割",
          level: "normal",
          explainHtml: R`<p>前面几周学的是“手工设计特征 + 传统分类器”（如 HOG/Haar 搭配 SVM、贝叶斯或 k-NN）。这一页把两代视觉系统的输出摆在一起，一眼看出跨代差距：</p>
          <ul>
            <li><strong>左图（Viola–Jones 人脸检测）</strong>：传统方法里的经典代表，在灰度老照片上用手工 Haar 特征与级联分类器框出人脸所在的矩形位置。</li>
            <li><strong>右图（Mask R-CNN 实例分割）</strong>：深度学习模型面对真实高速多车道复杂场景，不仅识别出每辆车的类别与边界框，还能给每辆独立车辆精准涂出<strong>像素级轮廓掩膜（Mask）</strong>。</li>
          </ul>
          <p>核心转变在于：传统方法靠人手动想“什么样的边缘和纹理能代表车或人”，而深度学习把“提取特征”和“做判别”接在同一张可训练网络里，由数据端到端自动学出分层表征。</p>`
        },
        {
          id: "w09-p003",
          pageLabel: "p.3",
          pdfPage: 3,
          src: "assets/slides_hd/w09_p003.jpg",
          title: "第九周知识提纲：从 MLP、CNN、ResNet 到 RNN 与 ViT",
          level: "brief",
          explainHtml: R`<p>这一份课件横跨三次课（11/13、11/20 与 11/27 上半节），按清晰的演进主线串联全部核心网络：<strong>MLP</strong>（最基本的前馈全连接） → <strong>CNN</strong>（LeNet、AlexNet 解决大图局部特征） → <strong>ResNet 与其他 CNN</strong>（解决深层退化与算力效率） → <strong>RNN / LSTM / GRU</strong>（处理视频与文本等时序序列） → <strong>Self-Attention / ViT / 基础模型</strong>（打破串行瓶颈、迈向全局并行与通才模型）。</p>`
        },
        {
          id: "w09-p004",
          pageLabel: "p.4",
          pdfPage: 4,
          src: "assets/slides_hd/w09_p004.jpg",
          title: "章节分隔页：背景",
          level: "skip",
          explainHtml: R`<p>小节过渡页，直接跳过进入发展背景与核心概念。</p>`
        },
        {
          id: "w09-p005",
          pageLabel: "p.5",
          pdfPage: 5,
          src: "assets/slides_hd/w09_p005.jpg",
          title: "从人工智能到深度学习：异或困境、三次浪潮与图灵奖三巨头",
          level: "normal",
          explainHtml: R`<p>这张发展脉络图梳理了神经网络从 1940 年代至今的起落：单层感知机（Perceptron）曾掀起第一波热潮，但因无法解决非线性可分问题陷入低谷；随后多层感知机（MLP）与反向传播、1998 年的 <strong>LeNet</strong> 和 2012 年的 <strong>AlexNet</strong> 依次推动深度学习走向主流。右侧为 2018 年图灵奖得主 Hinton、LeCun 与 Bengio。</p>
          <p><strong>为什么单层感知机会卡在异或（XOR）问题上？</strong>把二元输入 $(x_1, x_2)$ 的四种组合画在正方形四个顶点上：输出为 $1$ 的 $(0,1)$ 与 $(1,0)$ 占据一条对角线，输出为 $0$ 的 $(0,0)$ 与 $(1,1)$ 占据另一条对角线。任何一条直线都无法把两条对角线分开，必须引入隐藏层和非线性激活函数才能弯折出非线性分界面。</p>`,
          teacher: [
            {
              time: "2026-11-13 18:00–20:00",
              tag: "课堂例证",
              text: R`老师专门用<strong>异或（XOR）</strong>解释单层感知机的几何局限：正方形四个顶点中异或为 1 和为 0 的点各居一条对角线，单条线性边界无解，由此引出多层网络。`
            }
          ]
        },
        {
          id: "w09-p006",
          pageLabel: "p.6",
          pdfPage: 6,
          src: "assets/slides_hd/w09_p006.jpg",
          title: "2024 年诺贝尔奖得主（物理学奖与化学奖）",
          level: "skip",
          explainHtml: R`<p>背景拓展页：展示 2024 年诺贝尔物理学奖（Hopfield 与 Hinton，表彰人工神经网络基础性发明）与化学奖（AlphaFold 团队，表彰 AI 预测蛋白质结构）。了解即可，备考直接跳过。</p>`
        },
        {
          id: "w09-p007",
          pageLabel: "p.7",
          pdfPage: 7,
          src: "assets/slides_hd/w09_p007.jpg",
          title: "深度学习简史（2012–2025）：从 AlexNet 到大模型时代",
          level: "brief",
          explainHtml: R`<p>本页将 2012 年之后的标志性模型排成时间轴，重点记住与本课程直接对应的四个坐标点：<strong>2012 AlexNet</strong> 开启深度 CNN 时代；<strong>2014 Seq2Seq</strong> 用编码器-解码器做序列转换；<strong>2015 ResNet</strong> 用残差连接突破深层训练瓶颈；<strong>2017 Transformer</strong> 仅靠注意力机制革新序列与多模态建模（后续衍生出 BERT、GPT、CLIP、Stable Diffusion、DeepSeek 等）。</p>`
        },
        {
          id: "w09-p008",
          pageLabel: "p.8",
          pdfPage: 8,
          src: "assets/slides_hd/w09_p008.jpg",
          title: "生成式人工智能的发展（非本课程重点）",
          level: "skip",
          explainHtml: R`<p><strong>PPT 标题和 11/13 老师口头都明说了“非本课程重点”，直接跳过！</strong></p>
          <p>若仅做常识浏览，记住图中圈出的三条演进线即可：左下角<strong>基于 GAN 的图像生成</strong>（2014 起）、中上方<strong>基于 Transformer 的文本与图像建模</strong>（2017 起），以及右侧<strong>基于扩散模型与多模态的生成路线</strong>（2021 起）。</p>`,
          teacher: [
            {
              time: "2026-11-13 38:30",
              tag: "范围划定",
              text: R`课件标题直接注明<strong>“非本课程重点”</strong>，老师课堂也明确告知本页只作背景了解，不作为考试要求。`
            }
          ]
        },
        {
          id: "w09-p009",
          pageLabel: "p.9",
          pdfPage: 9,
          src: "assets/slides_hd/w09_p009.jpg",
          title: "生物神经元及其数学模型",
          level: "normal",
          explainHtml: R`<p>正式进入神经网络内部构造。人工神经元借用了生物神经元“树突接收信号 → 细胞体汇总 → 轴突决定是否发放冲动”的思路，抽象成两步极简数学运算：</p>
          <ol>
            <li><strong>Step 1 加权求和与偏置（Transfer Function）</strong>：把各个输入 $x_1, x_2, \dots, x_n$ 分别乘以连接权重 $w_1, w_2, \dots, w_n$ 并求和，再加上偏置 $b$，得到线性响应 $z = \sum_{i=1}^n w_i x_i + b$。权重 $w_i$ 决定第 $i$ 个输入的重要性与正负方向，偏置 $b$ 控制该神经元被激活的门槛位置。</li>
            <li><strong>Step 2 非线性变换（Activation Function）</strong>：把 $z$ 送入激活函数 $f(\cdot)$，输出最终状态 $y = f(z)$。</li>
          </ol>`
        },
        {
          id: "w09-p010",
          pageLabel: "p.10",
          pdfPage: 10,
          src: "assets/slides_hd/w09_p010.jpg",
          title: "神经网络概述：输入层、隐藏层与输出层",
          level: "normal",
          explainHtml: R`<p>把单个神经元横向排成一排、纵向叠成多层，就构成了基本的前馈神经网络。顺着图中从左往右的信号流读：</p>
          <ul>
            <li><strong>输入层（Input Layer）</strong>：接收原始图像像素或提取出的数值特征向量；</li>
            <li><strong>隐藏层（Hidden Layer）</strong>：每个蓝色圆圈都是一个包含 $\sum \mid f$（先加权求和再激活）的神经元，把上一层所有节点的信息重新组合为更抽象的中间特征；</li>
            <li><strong>输出层（Output Layer）</strong>：给出任务对应的最终预测，例如右侧示意里两个输出节点分别对应熊猫和另一类别的得分。</li>
          </ul>`
        },
        {
          id: "w09-p011",
          pageLabel: "p.11",
          pdfPage: 11,
          src: "assets/slides_hd/w09_p011.jpg",
          title: "非线性：4 种核心激活函数（ReLU、Sigmoid、Tanh、Softplus）",
          level: "key",
          reviewBasis: "11/13 49:45–52:50、61:40–64:45、73:00–75:30：激活函数、损失与单元反传。",
          explainHtml: R`<p><strong>先回答最常考的原理问：为什么隐藏层一定要加非线性激活函数 $f$？</strong>如果两层全连接都不加非线性，只做线性加偏置，把第一层代入第二层会直接坍缩成一层仿射变换：</p>
          $$W_2(W_1 \boldsymbol{x} + \boldsymbol{b}_1) + \boldsymbol{b}_2 = (W_2 W_1)\boldsymbol{x} + (W_2 \boldsymbol{b}_1 + \boldsymbol{b}_2)$$
          <p>也就是说，<strong>没有非线性激活，堆叠 100 层和只有 1 层表达能力完全一样</strong>，连最简单的异或问题都解不了！加入非线性后，深层才能对浅层折出来的模式再做弯折组合。</p>
          <p>本页必须牢记的 4 种激活函数对比：</p>
          <table class="nice-table">
            <thead>
              <tr><th>激活函数</th><th>公式表达式</th><th>输出值域</th><th>曲线与梯度核心特点</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>ReLU</strong>（修正线性单元）</td>
                <td>$y = \max(x, 0)$</td>
                <td>$[0, +\infty)$</td>
                <td>负半轴直接截断为 $0$，正半轴斜率恒为 $1$；计算极快、<strong>正区不饱和</strong>，极大缓解梯度消失，现代深度 CNN 默认首选。</td>
              </tr>
              <tr>
                <td><strong>Sigmoid</strong></td>
                <td>$y = \dfrac{1}{1 + e^{-x}}$</td>
                <td>$(0, 1)$</td>
                <td>$x=0$ 处 $y=0.5$，适合表示概率或门控开关（LSTM/GRU）；但两端严重饱和，导数 $\sigma'(x)=\sigma(x)(1-\sigma(x)) \le 0.25$，深层易梯度消失。</td>
              </tr>
              <tr>
                <td><strong>Tanh</strong>（双曲正切）</td>
                <td>$y = \dfrac{e^x - e^{-x}}{e^x + e^{-x}}$</td>
                <td>$(-1, 1)$</td>
                <td>关于原点对称、$y(0)=0$（零均值输出，可生成带正负号的候选值，常用于 RNN/LSTM）；但 $|x|$ 较大时两端同样会饱和。</td>
              </tr>
              <tr>
                <td><strong>Softrelu / SoftPlus</strong></td>
                <td>$y = \log(1 + e^x)$</td>
                <td>$(0, +\infty)$</td>
                <td>ReLU 的处处光滑可导近似，在 $x=0$ 处取值为 $\ln 2 \approx 0.693$，导数恰好就是 Sigmoid。</td>
              </tr>
            </tbody>
          </table>`,
          noteHtml: R`<p><strong>读图与记忆捷径：</strong>看曲线一眼辨认——折线过原点是 <strong>ReLU</strong>；S 形夹在 $0$ 到 $1$ 之间是 <strong>Sigmoid</strong>；S 形过原点夹在 $-1$ 到 $1$ 之间是 <strong>Tanh</strong>。同时牢记后面反复要用的 Sigmoid 导数公式 $\sigma'(x)=\sigma(x)(1-\sigma(x))$。</p>`
        },
        {
          id: "w09-p012",
          pageLabel: "p.12",
          pdfPage: 12,
          src: "assets/slides_hd/w09_p012.jpg",
          title: "三层神经网络计数规则与通用逼近能力",
          level: "normal",
          explainHtml: R`<p>把每一层抽象成带参数 $\boldsymbol{\theta}_k$ 的函数 $\boldsymbol{h}_{k+1} = F_k(\boldsymbol{h}_k; \boldsymbol{\theta}_k)$，整个三层网络就是逐层复合的函数：$\boldsymbol{y} = F_3(F_2(F_1(\boldsymbol{x}; \boldsymbol{\theta}_1); \boldsymbol{\theta}_2); \boldsymbol{\theta}_3)$。</p>
          <ul>
            <li><strong>层数怎么数？（必知约定）</strong>：按惯例<strong>不计输入层</strong>！右侧图示虽然画了 4 列圆圈（输入层 + 隐藏层 1 + 隐藏层 2 + 输出层），但含可学习参数的只有 $\boldsymbol{\theta}_1, \boldsymbol{\theta}_2, \boldsymbol{\theta}_3$ 三层变换，因此称为<strong>三层神经网络</strong>。</li>
            <li><strong>输出层为何常不加激活？</strong>：做回归预测任意实数时直接输出线性值；做多分类时先输出线性打分（logits），再统一接 Softmax 转为类别概率。</li>
            <li><strong>通用逼近能力</strong>：只要隐藏单元足够多并配有非线性激活，浅层宽网络理论上能以任意精度逼近紧集上的连续函数。但<strong>“理论上能表示”不等于“实际训练找得到参数”</strong>，工程上往往需要更合理的结构设计（如 CNN、ResNet）。</li>
          </ul>`
        },
        {
          id: "w09-p013",
          pageLabel: "p.13",
          pdfPage: 13,
          src: "assets/slides_hd/w09_p013.jpg",
          title: "使用神经网络解决问题的标准四步流程",
          level: "normal",
          explainHtml: R`<p>从工程视角看，神经网络本质上就是一个由参数 $\boldsymbol{\theta}$ 决定的函数 $\boldsymbol{y} = F(\boldsymbol{x}; \boldsymbol{\theta})$。用它落地任何任务都遵循四步闭环：</p>
          <ol>
            <li><strong>问题定义</strong>：明确输入 $\boldsymbol{x}$ 是什么（图像、特征向量还是序列）、期望输出 $\boldsymbol{y}$ 是类别还是连续数值；</li>
            <li><strong>设计架构与构建目标（损失）函数</strong>：选定网络结构（MLP/CNN/RNN/ViT），并定义衡量当前参数 $\boldsymbol{\theta}$ 预测好坏的损失函数 $\mathcal{L}(\boldsymbol{\theta})$；</li>
            <li><strong>优化（训练阶段）</strong>：在训练集上反复迭代更新参数 $\boldsymbol{\theta}$，使损失函数尽可能小；</li>
            <li><strong>评估（测试阶段）</strong>：冻结学好的 $\boldsymbol{\theta}$，在未见过的新样本上检验模型的泛化效果。</li>
          </ol>`
        },
        {
          id: "w09-p014",
          pageLabel: "p.14",
          pdfPage: 14,
          src: "assets/slides_hd/w09_p014.jpg",
          title: "现实任务两大家族：分类与回归示例",
          level: "normal",
          explainHtml: R`<p>第一步“定义输出 $\boldsymbol{y}$”决定了任务属于分类还是回归，也直接决定后面选哪种损失函数：</p>
          <ul>
            <li><strong>分类（输出离散类别标签）</strong>：输入 $\boldsymbol{x}$ 是一幅图像，输出 $\boldsymbol{y}$ 是“鱼”或“熊猫”等有限离散类别（在自动驾驶中如识别车辆、行人、交通标志）。</li>
            <li><strong>回归（输出连续实数值）</strong>：例如用超市某年的销售额 $\boldsymbol{x}$ 预测周边居民该年的平均收入 $\boldsymbol{y}$（在自动驾驶中如预测前车距离、横向位置或未来车速）。</li>
          </ul>`,
          noteHtml: R`<p><strong>概念辨析：</strong>神经网络在回归例子中学会的是“销售额”与“平均收入”之间的统计预测相关性，并不意味着提高超市销售额就能推高居民收入——<strong>相关性不等于因果关系</strong>。</p>`
        },
        {
          id: "w09-p015",
          pageLabel: "p.15",
          pdfPage: 15,
          src: "assets/slides_hd/w09_p015.jpg",
          title: "目标（损失）函数：分类交叉熵 vs 回归平方误差",
          level: "key",
          reviewBasis: "11/13 49:45–52:50、61:40–64:45、73:00–75:30：激活函数、损失与单元反传。",
          explainHtml: R`<p>训练网络必须先给它一把“尺子”来打分，告诉优化器现在错得有多离谱。分类和回归各自最经典的目标（损失）函数必须熟记公式与物理含义：</p>
          <ul>
            <li><strong>分类任务 → 交叉熵损失（Cross-Entropy）</strong>：目标是<strong>最大化模型预测给真实类别 $y$ 的概率</strong> $p_y = p(F(\boldsymbol{x}; \boldsymbol{\theta}) = \boldsymbol{y})$。取负对数转化为最小化问题（课件采用以 $2$ 为底的对数）：
              $$\mathcal{L}(\boldsymbol{\theta}) = -\log_2 p\bigl(F(\boldsymbol{x}; \boldsymbol{\theta}) = \boldsymbol{y}\bigr)$$
              <strong>代入算一算最直观</strong>：当真实类别的预测概率 $p_y = 1/4$ 时，损失为 $-\log_2(1/4) = 2$；若模型改进到 $p_y = 1/2$，损失降为 $1$；当 $p_y \to 1$ 时损失趋近 $0$；反之若模型对真类只给了极小概率（自信地猜错），$-\log_2 p_y \to +\infty$，会施加极严厉的惩罚。</li>
            <li><strong>回归任务 → 平方误差（$L_2$ / MSE）</strong>：让预测向量与真实连续目标的欧氏距离平方尽量小：
              $$\mathcal{L}(\boldsymbol{\theta}) = \bigl\| F(\boldsymbol{x}; \boldsymbol{\theta}) - \boldsymbol{y} \bigr\|_2^2$$
              例如真值是 $5$、模型预测 $3$，则平方误差为 $(3-5)^2 = 4$；预测越贴近真值，损失越接近 $0$。</li>
          </ul>`,
          noteHtml: R`<p><strong>为什么分类更常用交叉熵而不是只看“猜对没有”或均方误差？</strong>哪怕两次预测的最高分类别相同，一个给真类打 $0.51$ 分、一个给真类打 $0.99$ 分，置信度截然不同；交叉熵不仅能灵敏区分置信度差距，而且在搭配 Softmax/Sigmoid 时，即便模型“自信地猜错”，梯度依然很大、能迅速把参数拉回正轨，不像平方误差那样容易卡在 Sigmoid 饱和区。</p>`
        },
        {
          id: "w09-p016",
          pageLabel: "p.16",
          pdfPage: 16,
          src: "assets/slides_hd/w09_p016.jpg",
          title: "深度学习七大架构全景：监督学习 vs 无监督学习",
          level: "key",
          reviewBasis: "11/13 64:45–73:00，11/20 25:55–29:50：两次总览及网络作用；11/20 94:30 期末提醒。",
          explainHtml: R`<p>这张图展示了七种网络架构的典型用途及训练信号来源。复习时掌握结构、信息流、作用和架构之间的组合关系：</p>
          <ul>
            <li><strong>图中 1–5 展示监督学习的典型流程，训练时使用已知目标值或标签：</strong>
              <strong>1. 前馈神经网络（Feed Forward / MLP）</strong> 通过全连接层逐层组合特征，完成分类或回归；
              <strong>2. 卷积神经网络（CNN）</strong> 处理二维图像；
              <strong>3. 循环神经网络（RNN）</strong> 处理时序序列；
              <strong>4. 编码器-解码器（Encoder-Decoder）</strong> 实现序列/跨模态转换；
              <strong>5. (Vision) Transformers</strong> 凭借注意力机制统一图像与文本等多模态任务。</li>
            <li><strong>无监督学习（6–7，无需外部人工类别标签）</strong>：
              <strong>6. 自编码器（Autoencoder）</strong> 把输入压缩成中间表征后再解码重建，<strong>拿原输入本身当真值（Exact copy of input）</strong>计算重建误差；
              <strong>7. 生成对抗网络（GAN）</strong> 由生成器把随机噪声变成假图，判别器拿真图和假图做真假二分类互相博弈，训练结束后判别器丢弃、保留生成器。</li>
          </ul>`,
          noteHtml: R`<p><strong>复习网络结构的关系与作用：</strong>CNN 采用局部连接和权重共享，ResNet 在 CNN 中引入残差连接；LSTM 属于 RNN 的门控改进；编码器和解码器可由 CNN、RNN 或 Transformer 等构成，自编码器使用重建输入作为训练目标；GAN 的生成器和判别器也可使用这些网络。11 月 20 日课末明确提醒复习不同网络结构的关系与作用和 LSTM 的表示，结合当天重讲本图的过程，建议优先以这张架构总览为线索复习，再掌握 ResNet、LSTM 等关键改进。</p>`,
          teacher: [
            {
              time: "2026-11-13 64:45–68:40",
              tag: "课堂追问",
              text: R`老师讲解<strong>训练中的真值（监督信号）从哪来</strong>：分类使用标签，自编码器使用输入自身重建，GAN 利用样本的真实或生成来源给判别器提供反馈。`
            },
            {
              time: "2026-11-20 25:55–29:50",
              tag: "课堂复习",
              text: R`老师再次投影这张七种网络架构的总览图，回顾监督与无监督学习，逐项提及前馈网络、卷积网络、循环网络、编码器—解码器和 Transformer，并介绍编码解码的自然语言应用及 Transformer 的注意力机制。同日 94:30 左右的期末提醒可结合本图理解。`
            }
          ]
        },
        {
          id: "w09-p017",
          pageLabel: "p.17",
          pdfPage: 17,
          src: "assets/slides_hd/w09_p017.jpg",
          title: "课堂提问停顿页",
          level: "skip",
          explainHtml: R`<p>课堂互动答疑停顿页，直接跳过进入多层感知机（MLP）正文。</p>`
        },
        {
          id: "w09-p018",
          pageLabel: "p.18",
          pdfPage: 18,
          src: "assets/slides_hd/w09_p018.jpg",
          title: "架构定位：聚焦前馈神经网络（MLP）",
          level: "brief",
          explainHtml: R`<p>架构导航页：红框圈出 <strong>1. Feed Forward Neural Networks</strong>，接下来两页聚焦多层感知机（MLP）的结构与反向传播训练原理。</p>`
        },
        {
          id: "w09-p019",
          pageLabel: "p.19",
          pdfPage: 19,
          src: "assets/slides_hd/w09_p019.jpg",
          title: "前馈网络：多层感知机（MLP）与参数学习问题",
          level: "key",
          reviewBasis: "11/13 64:45–73:00，11/20 25:55–29:50：两次总览及网络作用；11/20 94:30 期末提醒。",
          explainHtml: R`<p>图示用猫狗图像分类展示了典型的<strong>多层感知机（MLP）</strong>：相邻两层之间两两全连接，信息严格从输入层单向流向隐藏层再流向输出层（没有回环，故称“前馈”）。</p>
          <p>网络结构定好后，核心问题立刻浮出水面——<strong>成千上万条连线上的权重 $w$ 和偏置 $b$ 该怎么定？</strong>靠人工调显然不可能，必须依靠下一页的<strong>反向传播（Backpropagation）</strong>算法从误差中自动求梯度更新。</p>`
        },
        {
          id: "w09-p020",
          pageLabel: "p.20",
          pdfPage: 20,
          src: "assets/slides_hd/w09_p020.jpg",
          title: "反向传播复习：带 Sigmoid 单神经元计算图与梯度推导",
          level: "key",
          reviewBasis: "11/13 49:45–52:50、61:40–64:45、73:00–75:30：激活函数、损失与单元反传。",
          explainHtml: R`<p>这是整章最核心的手算推导题原型！顺着图里的节点先做一遍<strong>前向传播（算输出与损失）</strong>，再逆着箭头用链式法则做一遍<strong>反向传播（算偏导更新参数）</strong>：</p>
          <p><strong>第一步：前向计算（从左到右）</strong></p>
          <ol>
            <li>线性加权：$z = wx + b$</li>
            <li>Sigmoid 激活：$y = \sigma(z) = \dfrac{1}{1 + e^{-z}}$</li>
            <li>平方误差损失（带 $\frac{1}{2}$ 系数，求导时正好消掉平方的 $2$）：$\mathcal{L} = \dfrac{1}{2}(y - t)^2$，其中 $t$ 是输入 $x$ 对应的真实目标。</li>
          </ol>
          <p><strong>第二步：反向传播（从右到左，链式法则连乘）</strong></p>
          <ol>
            <li>损失对输出 $y$ 求导：$\dfrac{\partial \mathcal{L}}{\partial y} = y - t$</li>
            <li>输出 $y$ 对 $z$ 求导（利用 Sigmoid 黄金求导性质 $\sigma'(z) = \sigma(z)(1-\sigma(z)) = y(1-y)$）：
              $$\delta = \frac{\partial \mathcal{L}}{\partial z} = \frac{\partial \mathcal{L}}{\partial y}\cdot\frac{\partial y}{\partial z} = (y - t)\,y(1 - y)$$</li>
            <li>再分别对权重 $w$ 和偏置 $b$ 求偏导（因为 $\frac{\partial z}{\partial w} = x$，$\frac{\partial z}{\partial b} = 1$）：
              $$\frac{\partial \mathcal{L}}{\partial w} = \delta \cdot x = (y - t)\,y(1 - y)\,x, \qquad \frac{\partial \mathcal{L}}{\partial b} = \delta = (y - t)\,y(1 - y)$$</li>
          </ol>
          <p><strong>第三步：梯度下降更新参数（设学习率为 $\eta &gt; 0$）</strong></p>
          $$w \leftarrow w - \eta \frac{\partial \mathcal{L}}{\partial w}, \qquad b \leftarrow b - \eta \frac{\partial \mathcal{L}}{\partial b}$$`,
          noteHtml: R`<p><strong>考场两大防丢分点：</strong>① 千万别漏掉 Sigmoid 导数因子 $y(1-y)$！若漏乘，就成了线性神经元而不是带 Sigmoid 的神经元。② 顺便理解<strong>梯度消失的数学根源</strong>：当 $z$ 很大或很小时，$y \approx 1$ 或 $y \approx 0$，导致 $y(1-y) \approx 0$，就算预测误差 $(y-t)$ 很大，传回去的梯度也会瞬间归零。③ 只有<strong>训练阶段</strong>才算损失并反传更新，<strong>测试/预测阶段</strong>只需走前向计算！</p>`,
          quizIds: ["q-w09-sigmoid"]
        },
        {
          id: "w09-p021",
          pageLabel: "p.21",
          pdfPage: 21,
          src: "assets/slides_hd/w09_p021.jpg",
          title: "深度神经网络的分层特征抽象：从像素到物体",
          level: "normal",
          explainHtml: R`<p>既然三层网络理论上就能逼近任意函数，为什么还要把网络做“深”（$\boldsymbol{y} = F_k(\cdots F_1(F_0(\boldsymbol{x})))$）？因为人类和计算机理解视觉世界本来就是<strong>由浅入深、逐级抽象</strong>的：</p>
          <ul>
            <li><strong>输入层（Visible Layer）</strong>：原始像素灰度与颜色；</li>
            <li><strong>浅层隐藏层（1st → 2nd）</strong>：先组合成朝向各异的<strong>局部边缘（Edges）</strong>，再拼出<strong>角点与轮廓（Corners &amp; Contours）</strong>；</li>
            <li><strong>深层隐藏层（3rd → Output）</strong>：进一步聚合成眼睛、车轮等<strong>物体部件（Object Parts）</strong>，最终判别整图是人、汽车还是动物。</li>
          </ul>
          <p>但用全连接 MLP 处理真实图像会遇到致命硬伤：把一张 $224\times 224\times 3$ 的彩图拉平成向量有 15 万维，第一层哪怕只接 1000 个神经元就需要 <strong>1.5 亿个权重</strong>，不仅参数爆炸、极易过拟合，而且丢失了像素之间的二维邻域空间结构！由此自然引出下一节的主角——<strong>卷积神经网络（CNN）</strong>。</p>`
        },
        {
          id: "w09-p022",
          pageLabel: "p.22",
          pdfPage: 22,
          src: "assets/slides_hd/w09_p022.jpg",
          title: "章节分隔页：卷积神经网络（CNN）",
          level: "skip",
          explainHtml: R`<p>小节过渡页，直接跳过进入卷积神经网络正文。</p>`
        },
        {
          id: "w09-p023",
          pageLabel: "p.23",
          pdfPage: 23,
          src: "assets/slides_hd/w09_p023.jpg",
          title: "架构定位：聚焦卷积神经网络（CNN）",
          level: "brief",
          explainHtml: R`<p>架构导航页：红框圈出 <strong>2. Convolutional Neural Networks</strong>，专门针对具有二维网格结构的图像数据。</p>`
        },
        {
          id: "w09-p024",
          pageLabel: "p.24",
          pdfPage: 24,
          src: "assets/slides_hd/w09_p024.jpg",
          title: "卷积神经网络总览：局部感受野、权值共享与 LeNet 示意",
          level: "key",
          reviewBasis: "11/13 64:45–73:00，11/20 25:55–29:50：两次总览及网络作用；11/20 94:30 期末提醒。",
          explainHtml: R`<p>CNN 用两把绝妙的手术刀彻底治好了 MLP 处理图像的参数爆炸顽疾：</p>
          <ul>
            <li><strong>局部连接（局部感受野）</strong>：如右图“掩码（卷积核）”所示，每个输出像素只看输入图像中一小块局部邻域（比如 $3\times 3$ 或 $5\times 5$），不再和整张图所有像素全连接；</li>
            <li><strong>权值共享</strong>：同一个卷积核像手电筒一样扫遍整张图，所有位置<strong>复用完全相同的权重参数</strong>——无论车灯出现在左上角还是右下角，同一组边缘检测权重都能触发响应，参数量断崖式下降！</li>
          </ul>
          <p>左图展示经典的 LeNet 结构：由<strong>卷积层（提取特征）</strong>与<strong>池化/下采样层（压缩尺寸、扩大视野）</strong>交替堆叠，末尾再接全连接层完成分类。</p>`
        },
        {
          id: "w09-p025",
          pageLabel: "p.25",
          pdfPage: 25,
          src: "assets/slides_hd/w09_p025.jpg",
          title: "卷积层重点练习：输出尺寸公式、多通道运算与参数量计算",
          level: "key",
          reviewBasis: "11/13 80:10–90:55：LeNet、卷积核移动、多通道、池化计算。",
          explainHtml: R`<p>先看懂老师讲解的多通道卷积图，再练习计算输出特征图尺寸及可学习参数数量。</p>
          <p><strong>怎么读右侧多通道卷积实例图？</strong></p>
          <ul>
            <li>最左列是原始 $5\times 5\times 3$ 输入四周各补一圈 $0$（填充 $P=1$）后得到的 <code>Input Volume (+pad 1) (7x7x3)</code>，分成 R/G/B 三个 $7\times 7$ 通道；</li>
            <li>中间是 <strong>2 个三维卷积核</strong> <code>Filter W0 (3x3x3)</code>（带偏置 $b_0=1$）和 <code>Filter W1 (3x3x3)</code>（带偏置 $b_1=0$）。注意：<strong>每个卷积核的深度必须与输入通道数 $C_{\text{in}}=3$ 一致！</strong></li>
            <li>每次滑动到右上角蓝色 $3\times 3$ 窗口时，<code>W0</code> 的三个 $3\times 3$ 切片分别与输入三个通道的对应窗口逐元素相乘，<strong>把全部 3 个通道的乘积累加起来再加上偏置 $b_0=1$</strong>（图中右上绿框算得 $(-3) + 1 + 5 + 1 = 4$），得到输出图 <code>o[:,:,0]</code> 的一个像素；</li>
            <li>以步幅 $S=2$ 横竖滑动，每边可停 3 个位置；2 个滤波器各自生成 1 张 $3\times 3$ 特征图，合起来就是最右侧的 <code>Output Volume (3x3x2)</code>！</li>
          </ul>
          <p><strong>输出尺寸与参数量公式。</strong> $H,W$ 是原始特征图高和宽，$K$ 是卷积核边长，$P$ 是每一侧补零的格数，$S$ 是每次移动的像素数。$C_{\text{in}}$ 表示输入特征图张数，$C_{\text{out}}$ 表示卷积核数量，也是输出特征图张数。</p>
          $$H_{\text{out}} = \left\lfloor \frac{H + 2P - K}{S} \right\rfloor + 1, \qquad W_{\text{out}} = \left\lfloor \frac{W + 2P - K}{S} \right\rfloor + 1$$
          <p>第一个公式数卷积核沿每条边可以摆放多少次。$H+2P$ 是填充后总高，减去 $K$ 得到可移动的最大距离，再除以 $S$ 并向下取整得到完整移动次数；初始位置也要计算一次，所以加 1。</p>
          $$\text{可学习参数总数} = \bigl(K \times K \times C_{\text{in}} + 1\bigr) \times C_{\text{out}} \quad (\text{含每核 } 1 \text{ 个偏置})$$
          <p>第二个公式数需要训练的权重和偏置。每个通道有 $K^2$ 个权重，卷积核覆盖全部输入通道，再加每核一个偏置。乘卷积核个数就得到全层参数总数。</p>
          <p><strong>代入右图：</strong>原输入 $5\times 5\times 3$，$P=1,K=3,S=2,C_{\text{out}}=2$，每条边可以停在补零图的起点 0、2、4。因此输出形状为 $3\times3\times2$，共有18个输出数值；参数量为 $(3\times3\times3+1)\times2=56$，卷积核的权重在空间位置共享。</p>`,
          noteHtml: R`<p><strong>两个计算要点：</strong>① 算参数量时<strong>每个普通卷积核要跨越全部输入通道 $C_{\text{in}}$</strong>，单个卷积核是 $K\times K\times C_{\text{in}}$ 的三维砖块而非二维方片；还要看清题目是否要求计入每核 $+1$ 的偏置。② 由于权值共享，<strong>卷积层参数量与输入图像高宽 $H, W$ 无关</strong>（大图小图用同一套核），但计算量会随输出位置数增大而增加。</p>`,
          quizIds: ["q-w09-conv"]
        },
        {
          id: "w09-p026",
          pageLabel: "p.26",
          pdfPage: 26,
          src: "assets/slides_hd/w09_p026.jpg",
          title: "池化层：空间下采样、最大池化与平均池化",
          level: "key",
          reviewBasis: "11/13 80:10–90:55：LeNet、卷积核移动、多通道、池化计算。",
          explainHtml: R`<p>卷积层之后通常紧跟<strong>池化层（Pooling Layer）</strong>，作用是在空间维度（高、宽）上做下采样压缩。对照左右两图把握全部考点：</p>
          <ul>
            <li><strong>左图（维度变化规律）</strong>：$224\times 224\times 64$ 经核大小 $2\times 2$、步幅 $2$ 的池化后变成 $112\times 112\times 64$——<strong>空间高宽各减半，通道数 $64$ 严格保持不变！</strong></li>
            <li><strong>右图（$4\times 4$ 矩阵最大池化手算）</strong>：把单通道 $4\times 4$ 特征图切分成 4 个互不重叠的 $2\times 2$ 区域，每区挑最大值：左上 $[1,1; 5,6]\to 6$，右上 $[2,4; 7,8]\to 8$，左下 $[3,2; 1,2]\to 3$，右下 $[1,0; 3,4]\to 4$，拼出 $2\times 2$ 输出矩阵 $\begin{bmatrix}6 &amp; 8\\3 &amp; 4\end{bmatrix}$。若改为<strong>平均池化</strong>，则每区取 4 个数的算术平均（如左上区 $(1+1+5+6)/4 = 3.25$）。</li>
          </ul>
          <p><strong>为什么 224 变成 112？</strong>池化窗口 $K=2$、步长 $S=2$、无填充，每次移动两个像素。每条边的输出尺寸为 $\lfloor(224-2)/2\rfloor+1=112$。池化输出尺寸按窗口滑动的次数计算；在偶数输入高宽且 $K=S=2$、无填充时，两边恰好减半。下采样指空间尺寸变小的过程，池化是一种具体的下采样操作。</p>
          <p><strong>池化层的三个特点：</strong></p>
          <ol>
            <li><strong>零可学习参数</strong>：只做取最大或取平均运算，没有权重需要训练；</li>
            <li><strong>逐通道独立操作</strong>：每个通道各自做下采样，绝不跨通道混合（跨通道加权融合并改变通道数是前面卷积层的活）；</li>
            <li><strong>局部位置不变性（平移容忍）</strong>：在右上 $2\times 2$ 小区里，哪怕最大值 $8$ 稍微挪动一格位置，只要没跨出这个 $2\times 2$ 窗口，最大池化输出依然是 $8$，增强了对细微抖动的鲁棒性。</li>
          </ol>`,
          teacher: [
            {
              time: "2026-11-13 88:39–90:55",
              tag: "课堂辨析",
              text: R`老师用 $4\times 4$ 分区例子演示最大池化和平均池化，在 01:30:04–01:30:14 特别指出划分好的小区域内最大值和其具体位置无关，具有一定的空间不变性。此前 LeNet 讲解中也说明每张特征图分别下采样。跨分区移动可能改变结果，是根据池化窗口规则进一步得到的结论。`
            }
          ]
        },
        {
          id: "w09-p027",
          pageLabel: "p.27",
          pdfPage: 27,
          src: "assets/slides_hd/w09_p027.jpg",
          title: "LeNet-5 经典架构与逐层尺寸读取",
          level: "key",
          reviewBasis: "11/13 80:10–90:55：LeNet、卷积核移动、多通道、池化计算。",
          explainHtml: R`<p>1998 年 Yann LeCun 提出的 <strong>LeNet-5</strong> 奠定了现代 CNN“卷积 → 池化 → 卷积 → 池化 → 全连接”的黄金范式，在手写数字识别（MNIST / 银行支票邮编识别）中大获成功。学会从左到右准确读出每一层的 <code>通道数 @ 高×宽</code>：</p>
          <ol>
            <li><strong>INPUT</strong>：$32\times 32$ 单通道灰度手写字符图；</li>
            <li><strong>C1 卷积层</strong>：6 个 $5\times 5$ 卷积核（无填充、步幅 1），输出 <code>6@28x28</code>（因为 $32-5+1=28$）；</li>
            <li><strong>S2 下采样层（平均池化）</strong>：$2\times 2$、步幅 2，高宽减半、通道不变 → <code>6@14x14</code>；</li>
            <li><strong>C3 卷积层</strong>：16 个 $5\times 5$ 卷积核 → <code>16@10x10</code>（$14-5+1=10$）；</li>
            <li><strong>S4 下采样层</strong>：$2\times 2$、步幅 2 → <code>16@5x5</code>；</li>
            <li><strong>C5（120） → F6（84） → OUTPUT（10）</strong>：展开接全连接层，最终输出 10 个节点分别对应数字 0–9 的类别分数。</li>
          </ol>`,
          noteHtml: R`<p><strong>结构图速读心法：</strong>自左向右看网络结构时，同步盯住两个指标——<strong>特征图变薄变厚（通道数，由卷积核数量决定）</strong>和<strong>特征图高宽缩放（空间尺寸，由步幅、填充和池化决定）</strong>。随着层数加深，空间分辨率越来越小、通道数越来越多（从低级像素浓缩为高级语义特征）。</p>`
        },
        {
          id: "w09-p028",
          pageLabel: "p.28",
          pdfPage: 28,
          src: "assets/slides_hd/w09_p028.jpg",
          title: "课堂提问停顿页",
          level: "skip",
          explainHtml: R`<p>课堂互动停顿页，直接跳过进入 AlexNet 部分。</p>`
        },
        {
          id: "w09-p029",
          pageLabel: "p.29",
          pdfPage: 29,
          src: "assets/slides_hd/w09_p029.jpg",
          title: "从数字识别迈向自然图像：AlexNet 与 Hinton 团队",
          level: "brief",
          explainHtml: R`<p>前面的 LeNet 是手写数字分类的例子，这里介绍 2012 年的 AlexNet，用 CNN 实现大规模自然图像分类。先理解任务从 10 类手写数字扩大到 1000 类自然图像，随后观察神经网络怎样处理更大的输入与更多类别。论文的作者和发展时间作为背景了解。</p>`
        },
        {
          id: "w09-p030",
          pageLabel: "p.30",
          pdfPage: 30,
          src: "assets/slides_hd/w09_p030.jpg",
          title: "从手写数字到自然图像：尺寸、类别和数据量的变化",
          level: "normal",
          explainHtml: R`<p>老师用下面三组数据说明，识别自然图像时为什么需要更强的特征表示能力和更多计算资源。</p>
          <ul>
            <li><strong>图像尺寸：</strong>从 $28\times 28$ 灰度图片到 $227\times 227$ 的自然图像。较大的图像提供更多空间位置和像素信息，网络需处理更多特征。</li>
            <li><strong>类别：</strong>从数字 0–9 的 10 类到 1000 个物体类别。网络要学习足够丰富的特征，才能区分外观相近的对象。</li>
            <li><strong>训练数据：</strong>从 6 万幅增加到 120 万幅。更多训练样本提供了物体在不同背景、光照与姿态下的例子，也增加了训练计算量。</li>
          </ul><p>复习时能够用这三个方面解释 LeNet 和 AlexNet 对应的任务有何区别。</p>`,
          teacher: [{time: "2026-11-13 92:45–93:54", tag: "课堂讲解", text: R`老师逐项比较了手写数字和自然图像的输入大小、类别数、训练样本量，用这三个变化引出 AlexNet。`}]
        },
        {
          id: "w09-p031",
          pageLabel: "p.31",
          pdfPage: 31,
          src: "assets/slides_hd/w09_p031.jpg",
          title: "阅读 AlexNet 结构图：5 个卷积层与 3 个全连接层",
          level: "normal",
          explainHtml: R`<p>AlexNet 仍然沿用 CNN 的基本计算流程，即卷积提取特征、激活函数引入非线性、池化降低高宽、全连接层输出类别得分。这里所说的 <strong>8 层</strong>，是指 5 个带权重的卷积层及 3 个全连接层。网络更深，表示特征要依次经过更多层的计算和组合。</p><p>老师讲到 AlexNet 的比赛表现（错误率 15.3%，第二名 26.2%）及特征图尺寸变化。可用下面的尺寸练习巩固卷积与池化公式：</p>
          <ul>
            <li><code>227×227×3</code> → <strong>Conv1</strong>（$11\times 11, S=4, 96$ 核）→ $(227-11)/4+1=55$，得 <code>55×55×96</code> → <strong>Pool1</strong>（$3\times 3, S=2$）→ <code>27×27×96</code>；</li>
            <li><strong>Conv2</strong>（$5\times 5, P=2, 256$ 核）→ <code>27×27×256</code> → <strong>Pool2</strong>（$3\times 3, S=2$）→ <code>13×13×256</code>；</li>
            <li><strong>Conv3–5</strong> 连续三层 $3\times 3, P=1$（空间尺寸保持 $13\times 13$）：通道先升至 <code>384</code> → 保持 <code>384</code> → 再降至 <code>256</code>；</li>
            <li><strong>Pool3</strong>（$3\times 3, S=2$）→ <code>6×6×256</code> → 展平为 $6\times 6\times 256 = 9216$ 维向量 → <strong>FC 4096 → FC 4096 → 1000 Softmax</strong>。</li>
          </ul>`,
          noteHtml: R`<p><strong>图中的思考题：</strong>怎样减少特征图的张数？普通卷积中输出通道数由卷积核个数决定，因此设定 256 个卷积核即可把 384 个输入通道变为 256 个输出通道。普通池化逐通道减小高宽。复习时优先练会给定尺寸和卷积核条件后的计算方法。</p>`,
          teacher: [{time: "2026-11-13 93:54–94:37；2026-11-20 03:15–04:25", tag: "课堂讲解", text: R`老师在第一讲介绍比赛表现与 AlexNet 的结构图，第二讲用 AlexNet 的八层结构与更深网络对比，引出网络增加层数后能否改善分类效果的问题。`}]
        },
        {
          id: "w09-p032",
          pageLabel: "p.32",
          pdfPage: 32,
          src: "assets/slides_hd/w09_p032.jpg",
          title: "AlexNet 技术改进（了解）：ReLU、Dropout 与重叠池化",
          level: "brief",
          explainHtml: R`<p>这一页是课件列出的 AlexNet 三项技术改进，复习时了解各自的含义与作用即可。</p>
          <ol>
            <li><strong>ReLU（修正线性单元）：</strong>神经元先做加权计算得到 $z$，再经过 $a=\max(0,z)$。例如 $z=-2$ 时输出 0，$z=3$ 时输出 3。正半轴导数为 1，使梯度在正输入时能够直接通过该激活函数，有助于缓解使用 Sigmoid 或 tanh 时的梯度饱和。老师在本讲 50:03 左右详细画过 ReLU 的曲线。</li>
            <li><strong>Dropout（随机失活）：</strong>训练时按概率随机把一部分神经元的输出置零。例如一次正向训练中，从四个神经元中选两项暂时置零；下次训练重新抽样。网络由此学习利用多种特征组合，减轻对训练样本的过度拟合；正式预测时使用全部神经元。</li>
            <li><strong>重叠最大池化（Overlapping Pooling）：</strong>每个 $3\times 3$ 区域取最大值，池化窗口每次移动 2 格。因为窗口边长 3 大于步长 2，相邻区域共享一行或一列像素。例如 $55\times 55$ 特征图池化后由 $(55-3)/2+1=27$ 得到 $27\times 27$，通道数保持不变。</li>
          </ol>`,
          noteHtml: R`<p><strong>课堂核对与复习优先级：</strong>11 月 13 日 50:03–50:49 老师实际讲了 ReLU 的公式和曲线。AlexNet 小节的实讲集中在任务规模、竞赛表现与结构图；Dropout、重叠池化及课件中的具体实验速度或误差率变化按课件了解。优先掌握 ReLU 的计算、普通卷积与池化的尺寸，以及不同网络的结构和作用。</p>`
        },
        {
          id: "w09-p033",
          pageLabel: "p.33",
          pdfPage: 33,
          src: "assets/slides_hd/w09_p033.jpg",
          title: "ImageNet 与 ILSVRC 竞赛基准数据集",
          level: "brief",
          explainHtml: R`<p>ImageNet 是大规模带标签自然图像数据集。ILSVRC 是利用其中的 1000 类子集进行的视觉识别比赛，课件所说的 120 万幅训练图就是这一分类任务的训练规模。共同的数据和评测规则使不同网络的分类性能能够在同一任务上比较。</p>`,
          teacher: [{time: "2026-11-20 02:08–03:15", tag: "课堂承接", text: R`老师从 ImageNet 和比赛所用的 1000 类子集承接上次 AlexNet 的内容，随后比较更深的网络。`}]
        },
        {
          id: "w09-p034",
          pageLabel: "p.34",
          pdfPage: 34,
          src: "assets/slides_hd/w09_p034.jpg",
          title: "AlexNet 的竞赛表现与 Top-5 错误率",
          level: "brief",
          explainHtml: R`<p>Top-5 错误率的含义是：在模型得分最高的五个预测类别中包含真实类别，就记为一次正确；真实类别未进入前五名的样本占比即为 Top-5 错误率。课件中的 2012 年比赛结果为 AlexNet 15.3%、第二名 26.2%，说明该 CNN 在大规模图像分类任务上取得了很好的表现。</p>`
        },
        {
          id: "w09-p035",
          pageLabel: "p.35",
          pdfPage: 35,
          src: "assets/slides_hd/w09_p035.jpg",
          title: "LeNet (1998) 与 AlexNet (2012) 的结构及任务对比",
          level: "normal",
          explainHtml: R`<p>两者都是 CNN，卷积层负责提取图像特征，池化层负责下采样，末端全连接层综合特征计算分类结果。AlexNet 把这种基本结构用于更复杂、类别更多的自然图像，并改进了激活、正则化、计算硬件等环节。</p><p>按下表理解每项技术改变了网络中的哪个环节：</p>
          <table class="nice-table">
            <thead>
              <tr><th>对比维度</th><th>LeNet (1998)</th><th>AlexNet (2012)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>结构深度</strong></td><td>两次交替卷积与下采样，随后分类</td><td>5 个卷积层、3 个全连接层，逐层组合出更复杂的特征表示</td></tr>
              <tr><td><strong>激活函数（如何变换特征）</strong></td><td>Sigmoid 或 Tanh</td><td><strong>ReLU</strong>，输出 $\max(0,z)$，有助于缓解正半轴梯度饱和</td></tr>
              <tr><td><strong>池化方式（如何下采样）</strong></td><td>取局部区域平均值</td><td><strong>取局部区域最大值</strong>，保留显著响应</td></tr>
              <tr><td><strong>末端结构（共同点）</strong></td><td>末端使用全连接层（FC）</td><td>末端同样使用全连接层（FC）</td></tr>
              <tr><td><strong>正则化（怎样训练）</strong></td><td>课件未列出 Dropout</td><td>训练时随机屏蔽部分神经元输出，减轻过拟合</td></tr>
              <tr><td><strong>训练数据集与规模</strong></td><td>MNIST（6 万幅、10 类、手写数字）</td><td><strong>ImageNet</strong>（120 万幅、1000 类、自然图像）</td></tr>
              <tr><td><strong>计算资源</strong></td><td>课件未列出</td><td>用 GPU 并行进行大量卷积等数值计算，加快训练</td></tr>
            </tbody>
          </table>`,
          noteHtml: R`<p><strong>课堂核对与复习优先级：</strong>11 月 13 日约 01:32:45–01:34:37，老师讲到了从手写数字到自然图像时图像尺寸、类别和训练数据量的变化，以及 AlexNet 的竞赛表现和架构。11 月 20 日约 00:02:08 起回顾 ImageNet，00:03:15 已进入 AlexNet 与更深网络的比较。先掌握两者的 CNN 共同结构、任务规模差异及各层基本作用；其余技术了解其计算或训练含义。期末的网络关系与作用复习可进一步联系第16页总览、CNN 与 ResNet、RNN 与 LSTM。</p>`
        },
        {
          id: "w09-p036",
          pageLabel: "p.36",
          pdfPage: 36,
          src: "assets/slides_hd/w09_p036.jpg",
          title: "课堂提问停顿页",
          level: "skip",
          explainHtml: R`<p>课堂互动停顿页，直接跳过进入 ResNet（残差网络）核心章节。</p>`
        },
        {
          id: "w09-p037",
          pageLabel: "p.37",
          pdfPage: 37,
          src: "assets/slides_hd/w09_p037.jpg",
          title: "引出 ResNet：从 8 层 AlexNet 到 152 层残差网络",
          level: "normal",
          explainHtml: R`<p>AlexNet 之后，ImageNet 冠军网络越做越深：2012 年 AlexNet（8 层，Top-5 错误率 16.4%）→ 2014 年 VGG（19 层，7.3%）与 GoogLeNet（22 层，6.7%）→ 2015 年 <strong>ResNet 一下飙到 152 层</strong>，错误率骤降至 <strong>3.57%</strong>，靠的就是新引入的<strong>“Short Cut（捷径/跳跃连接）”</strong>。</p>
          <p>但看到这张冠军柱状图，先别急着下结论“把层数堆高就一定更好”——因为每一年不仅改了深度，连网络结构设计也全换了！为了严格检验“单纯堆深层到底行不行”，必须看下一页控制变量后的对照实验。</p>`,
          teacher: [
            {
              time: "2026-11-20 03:15–05:45",
              tag: "读图提醒",
              text: R`老师强调两件事：① 这张图纵轴是 <strong>Top-5 错误率</strong>（真实类别未进入前 5 候选的比例），越低越好；② 不能只凭比赛成绩把进步归因于层数，必须用相同结构的普通网络做深度对照。`
            }
          ]
        },
        {
          id: "w09-p038",
          pageLabel: "p.38",
          pdfPage: 38,
          src: "assets/slides_hd/w09_p038.jpg",
          title: "网络退化问题复习：20 层 vs 56 层普通网络误差曲线诊断",
          level: "key",
          reviewBasis: "11/20 05:45–16:20：深层退化曲线、等效解与残差捷径。",
          explainHtml: R`<p>在 CIFAR-10 数据集上，研究者用完全相同的方式简单堆叠 $3\times 3$ 普通卷积层，分别训练 20 层和 56 层网络，结果发现了令人意外的现象——<strong>退化问题（Degradation Problem）</strong>：</p>
          <ul>
            <li><strong>左图（train error 训练误差）</strong>：红线（56 层）全程<strong>高于</strong>黄线（20 层）！</li>
            <li><strong>右图（test error 测试误差）</strong>：红线（56 层）同样<strong>高于</strong>黄线（20 层）！</li>
          </ul>
          <p><strong>从训练误差与测试误差判断深层网络的优化问题。</strong></p>
          <p>如果是因为模型太复杂导致的<strong>过拟合（Overfitting）</strong>，表现为模型把训练集背得极熟——<strong>训练误差会更低</strong>，只是测试误差升高。而图中 56 层网络<strong>连训练误差本身都比 20 层更差</strong>，说明问题根本不是过拟合，而是随着网络变深，准确率饱和后迅速下降、<strong>深层普通网络极难优化</strong>！</p>`,
          noteHtml: R`<p><strong>看图诊断铁律：</strong>考试给出两条深浅网络的误差曲线让你判断病因时，<strong>先盯训练误差曲线</strong>！训练低、测试高 → 过拟合；<strong>训练和测试同时变高 → 深层退化（优化困难）</strong>。</p>`,
          teacher: [
            {
              time: "2026-11-20 05:45–08:55",
              tag: "课堂精讲",
              text: R`老师带着大家并排读左右两条曲线：56 层连训练样本都没拟合到 20 层的水平，单用过拟合完全解释不通，由此引出下一页的构造性反问。`
            }
          ],
          quizIds: ["q-w09-resnet"]
        },
        {
          id: "w09-p039",
          pageLabel: "p.39",
          pdfPage: 39,
          src: "assets/slides_hd/w09_p039.jpg",
          title: "ResNet 的动机：深层网络的等效解与优化困难",
          level: "key",
          reviewBasis: "11/20 05:45–16:20：深层退化曲线、等效解与残差捷径。",
          explainHtml: R`<p>上一页的实验发现，普通网络加深后训练误差和测试误差都可能升高。在这一页，老师用 18 层与 34 层网络的构造说明深网至少具备复现浅网的能力：</p>
          <ol>
            <li><strong>复制原有层</strong>：把已经训好的 18 层浅网参数原封不动复制到 34 层深网对应的层里；</li>
            <li><strong>新增层设为恒等映射</strong>：把多出来的那些蓝色方框 <code>"extra" layers</code> 全部设为<strong>恒等映射（Identity Mapping）</strong>，即输入是什么就原样输出什么（$f(x)=x$）；</li>
            <li><strong>结论</strong>：这样构造出的 34 层深网对相同输入产生与 18 层浅网一致的输出，因此训练误差相同。只要新增层可以实现恒等映射，深网至少存在这样一组参数。</li>
          </ol>
          <p>实际训练仍可能得到较高的训练误差，说明优化器难以找到合适的参数组合，这就是<strong>优化困难（Optimization Difficulty）</strong>。残差连接使原样传递输入更容易实现。</p>`,
          noteHtml: R`<p><strong>复习要求：</strong>能够用“复制原有层—新增层实现恒等映射—输出及训练误差相同”解释深层网络的可行解，并联系上一页训练误差升高的实验说明优化困难。这一推理是理解下一页残差映射 $H(x)=x+F(x)$ 的基础。</p>`,
          teacher: [
            {
              time: "2026-11-20 08:55–12:30",
              tag: "课堂重点讲解",
              text: R`老师逐步讲解 18 层和 34 层网络的参数复制、新增层原样传递输入、同一训练集上误差相同，并强调存在可行参数组合与训练算法能否找到它是两个问题，随后转入 ResNet 的残差学习结构。`
            }
          ]
        },
        {
          id: "w09-p040",
          pageLabel: "p.40",
          pdfPage: 40,
          src: "assets/slides_hd/w09_p040.jpg",
          title: "深度残差学习（上）：普通双层卷积直接拟合 $H(x)$",
          level: "normal",
          explainHtml: R`<p>为了解决上一页的优化难题，先聚焦网络中任意相邻的两层卷积（普通网络 Plain Net）：输入特征 $x$ 依次经过 <code>weight layer → relu → weight layer → relu</code>，期望这两层直接拟合出目标映射 $H(x)$。</p>
          <p>当理想映射接近恒等映射（$H(x) \approx x$）时，两层卷积的参数仍需共同调整，使输出接近期望结果。</p>
          <p>下一页通过恒等捷径（Shortcut）把输入 $x$ 直接传到加法节点，让卷积分支学习残差 $F(x)=H(x)-x$，相加得到 $H(x)=x+F(x)$。</p>`,
          teacher: [
            {
              time: "2026-11-20 12:30–13:40",
              tag: "课堂讲解",
              text: R`老师沿普通网络的单一串行路径讲解输入、两层卷积及激活函数，说明两层参数需要共同调整以拟合期望的输出，为下一页对照残差结构做铺垫。`
            }
          ],
          quizIds: ["q-w09-resnet"]
        },
        {
          id: "w09-p041",
          pageLabel: "p.41",
          pdfPage: 41,
          src: "assets/slides_hd/w09_p041.jpg",
          title: "深度残差学习（下）：残差块 $H(x)=F(x)+x$ 与梯度传播",
          level: "key",
          reviewBasis: "11/20 05:45–16:20：深层退化曲线、等效解与残差捷径。",
          explainHtml: R`<p>对照右图，理解残差学习块（Residual Learning Block）的两条支路及其作用：</p>
          <ul>
            <li><strong>左路（卷积残差分支）</strong>：两层卷积拟合残差函数 $F(x) = H(x) - x$；</li>
            <li><strong>右路（红色 <code>identity</code> 恒等捷径）</strong>：直接把输入 $x$ 跨层送到末端圆圈 $\oplus$，与左路逐元素相加得到：
              $$H(x) = F(x) + x$$
              随后再经过一个 ReLU 激活输出。</li>
          </ul>
          <p><strong>残差连接如何缓解深层网络的优化困难？</strong></p>
          <ol>
            <li><strong>恒等映射</strong>：如果理想映射为 $H(x)=x$，卷积分支只需使自己的输出 $F(x)$ 接近 $0$；</li>
            <li><strong>学习修正量</strong>：当理想映射接近恒等映射时，卷积分支学习所需的修正量 $F(x)=H(x)-x$；</li>
            <li><strong>反向传播</strong>：恒等捷径提供一条直接传递梯度的路径，缓解深层网络的梯度衰减。对加法节点求导可写为 $\dfrac{\partial H(x)}{\partial x} = I + \dfrac{\partial F(x)}{\partial x}$（公式为帮助理解的链式法则推导）。</li>
          </ol>`,
          noteHtml: R`<p><strong>维度对齐前提：</strong>在 $\oplus$ 处做逐元素相加要求 $F(x)$ 与 $x$ 的<strong>空间高宽和通道数完全一致</strong>。若某块做了步幅为 2 的下采样或通道翻倍，捷径支路上需用 $1\times 1$ 卷积做线性投影（或补零）对齐维度，见下一页虚线弧线。</p>`,
          teacher: [
            {
              time: "2026-11-20 12:30–16:20",
              tag: "核心精讲",
              text: R`11 月 13 日约 25:15–26:24 在发展历程中介绍过残差分支与直接连接。11 月 20 日约 13:40–16:20 详细讲解本图：恒等捷径原样传递输入、卷积分支学习所需修正量，反向传播时梯度也获得直接传递的路径。复习重点是读图、写出残差公式并解释这两方面的作用。`
            }
          ]
        },
        {
          id: "w09-p042",
          pageLabel: "p.42",
          pdfPage: 42,
          src: "assets/slides_hd/w09_p042.jpg",
          title: "整网对照：VGG-19、34 层普通网络与 34 层残差网络",
          level: "normal",
          explainHtml: R`<p>本页把 <strong>34 层 ResNet</strong>（上）、<strong>34 层普通网络</strong>（中）和 <strong>VGG-19</strong>（下）并排比较。重点认出串行卷积与残差捷径，并理解特征图尺寸改变时为什么需要对齐。</p>
          <ul>
            <li><strong>实线捷径与虚线捷径</strong>：34 层残差网络的每个残差块有一条旁路。特征尺寸不变时可以直接相加；切换阶段后空间尺寸或通道数改变，需要对两条支路进行尺寸对齐。常用方法包括 $1\times1$ 卷积投影。</li>
            <li><strong>分类末端</strong>：图中 VGG-19 使用两个 4096 维全连接层再输出 1000 类；ResNet 使用全局平均池化连接 1000 类全连接层。</li>
          </ul>`,
          teacher: [
            {
              time: "2026-11-20 16:20–19:40",
              tag: "结构读图",
              text: R`老师对比 34 层普通网络的串行卷积与 ResNet 的每两层旁路，指出阶段内部特征尺寸相同可以直接相加，阶段切换时两条支路需要尺寸对齐，随后简要介绍 VGG 的分段堆叠和末端全连接层。`
            }
          ]
        },
        {
          id: "w09-p043",
          pageLabel: "p.43",
          pdfPage: 43,
          src: "assets/slides_hd/w09_p043.jpg",
          title: "其他常用 CNN 架构脉络：VGG、Inception 与 Xception",
          level: "brief",
          explainHtml: R`<p>这页是 CNN 架构发展的时间线，了解各名称和大致关系。下一页老师会通过结构图介绍三种思路：<strong>VGG</strong> 串行堆叠小卷积；<strong>Inception</strong> 多个卷积分支并行处理输入并融合特征；<strong>Xception</strong> 将空间特征提取与通道信息融合分开。</p>`,
          teacher: [
            {
              time: "2026-11-20 19:40–20:15",
              tag: "过渡",
              text: R`老师快速回顾 CNN 发展时间线，随后进入 VGG、Inception 与 Xception 的结构和性能比较。`
            }
          ]
        },
        {
          id: "w09-p044",
          pageLabel: "p.44",
          pdfPage: 44,
          src: "assets/slides_hd/w09_p044.jpg",
          title: "经典 CNN 结构与性能比较：Top-1 准确率、运算量与参数量",
          level: "normal",
          explainHtml: R`<p>老师先对比 VGG 串行卷积、Inception 并行卷积分支和 Xception 可分离卷积，再通过右侧气泡图比较准确率、运算量和参数量。理解这样的结构设计如何影响模型性能：</p>
          <ol>
            <li><strong>横轴（X 轴）= 运算量 <code>Operations [G-Ops]</code></strong>：单位十亿次运算，越靠左计算量越小；</li>
            <li><strong>纵轴（Y 轴）= <code>Top-1 accuracy [%]</code></strong>：预测得分第一名恰好命中真实类别的比例，<strong>越靠上越准确</strong>；</li>
            <li><strong>气泡大小 = 模型参数量（<code>5M</code> 到 <code>155M</code>）</strong>：圆越小，可学习参数越少，相同参数精度下权重存储量越小。</li>
          </ol>
          <p><strong>图中一眼能读出的典型结论：</strong></p>
          <ul>
            <li>图中 <strong>VGG-16 / VGG-19</strong> 在右侧、气泡较大，准确率约 71%，说明运算量较大和参数较多未必带来更高准确率。</li>
            <li><strong>Inception-v3、Inception-v4 和部分 ResNet</strong> 位于图中较靠左且靠上的区域，能用较小的运算量、参数量获得较高的准确率。</li>
            <li><strong>应用理解</strong>：车载设备受算力与存储约束时，可在资源预算内比较准确率，具体数值以题目图表为准。</li>
          </ul>`,
          noteHtml: R`<p><strong>读图复习提醒：</strong>第37页是 Top-5 错误率（越低越好），本页是 Top-1 准确率（越高越好）。识别坐标和气泡大小，能结合图表解释模型规模与分类效果的关系。老师重点强调合理的结构设计和信息传递方式对提升模型性能的作用。</p>`,
          teacher: [
            {
              time: "2026-11-20 20:15–25:55",
              tag: "读图重点",
              text: R`老师先讲串行、并行分支和可分离卷积，约 22:00 起逐一解释横轴运算量、纵轴 Top-1 准确率和气泡参数量，再比较 Inception 与 VGG，强调增加参数量或网络规模不一定能提高效果，应通过结构和特征传递方式改进模型。`
            }
          ]
        },
        {
          id: "w09-p045",
          pageLabel: "p.45",
          pdfPage: 45,
          src: "assets/slides_hd/w09_p045.jpg",
          title: "课堂提问停顿页",
          level: "skip",
          explainHtml: R`<p>本单元（深度学习基础、MLP、CNN 与 ResNet）收尾答疑页，直接跳过进入下半单元（时序网络 RNN/LSTM、自注意力与 ViT）。</p>`
        }
      ]
    },
    {
      id: "u-w09b",
      chapter: "mod3",
      shortTitle: "第9周(下) RNN/LSTM、Attention、ViT与雨夜原题（p.46–74+1）",
      title: "第九周（下）· 时序网络 RNN/LSTM/GRU、自注意力、ViT 与雨夜分组原题",
      deck: "w09",
      pptLabel: "第九周_深度学习基础与网络架构_原版课件.pdf（p.46–74）+ 11/20 课堂分组原题",
      replayLabel: "2026-11-20（29:50–95:15）& 2026-11-27（00:00–53:25）",
      slides: [
        {
          id: "w09-p046",
          pageLabel: "p.46",
          pdfPage: 46,
          src: "assets/slides_hd/w09_p046.jpg",
          title: "架构定位：从空间网络转向循环神经网络（RNN）",
          level: "brief",
          explainHtml: R`<p>再次回到七大架构全景图：红框下移到 <strong>3. Recurrent Neural Networks（循环神经网络）</strong>。前面讲的 MLP 和 CNN 都针对单张独立输入，接下来解决带有先后顺序的<strong>时序序列数据</strong>。</p>`
        },
        {
          id: "w09-p047",
          pageLabel: "p.47",
          pdfPage: 47,
          src: "assets/slides_hd/w09_p047.jpg",
          title: "传统图像分类的前提：独立同分布（i.i.d.）假设",
          level: "normal",
          explainHtml: R`<p>ImageNet 这类静态图像识别任务默认满足<strong>独立同分布（i.i.d.）假设</strong>：每张照片之间彼此独立，把这 24 张照片的输入顺序完全打乱，模型对每张图的类别判断都不会受丝毫影响。</p>
          <p>但现实世界里大量任务天然打破这一假设——文本里的词序、自动驾驶里的连续视频帧与车速曲线，前后时刻强相关，打乱顺序意思就全变了。</p>`
        },
        {
          id: "w09-p048",
          pageLabel: "p.48",
          pdfPage: 48,
          src: "assets/slides_hd/w09_p048.jpg",
          title: "时序数据：从连续视频帧理解人类行为",
          level: "normal",
          explainHtml: R`<p>看图里奔跑和踢球的连续视频帧：如果只给 CNN 单独抽一帧静态画面，它只能认出“画面里有一个人”；但要判断这个人是在<strong>向前冲刺、急停减速还是准备转身横穿马路</strong>，单帧外观远远不够，必须结合<strong>前后多帧的姿态演化和位置顺序</strong>！</p>
          <p>这就引出了核心问题：如何让神经网络拥有“记忆”，把前面时刻看到的信息带到当前时刻一起做判断？答案就是下一页的<strong>循环神经网络（RNN）</strong>。</p>`
        },
        {
          id: "w09-p049",
          pageLabel: "p.49",
          pdfPage: 49,
          src: "assets/slides_hd/w09_p049.jpg",
          title: "循环神经网络（RNN）折叠结构与时间步记号",
          level: "normal",
          explainHtml: R`<p>20 世纪 90 年代初提出的 RNN 架构非常精炼：图中单元 <code>A</code> 的左侧有一条<strong>自循环回路</strong>。对于长度为 $\tau$ 的输入序列 $\boldsymbol{x}(1), \boldsymbol{x}(2), \dots, \boldsymbol{x}(\tau)$，单元在每个时间步 $t$ 一边接收当前输入 $\boldsymbol{x}(t)$，一边读取上一步传回的记忆，更新并输出当前隐藏状态向量 $\boldsymbol{h}(t)$。</p>`
        },
        {
          id: "w09-p050",
          pageLabel: "p.50",
          pdfPage: 50,
          src: "assets/slides_hd/w09_p050.jpg",
          title: "RNN 沿时间展开架构与权值共享复习",
          level: "key",
          reviewBasis: "11/20 35:10–44:30、94:30，11/27 04:55–10:05：RNN 展开与 LSTM 表示。",
          explainHtml: R`<p>把上一页带回路的单个单元 <code>A</code> 沿着时间轴横向拉直，就得到这张极其经典的<strong>RNN 时间展开图</strong>。读图必须牢记两条核心机制：</p>
          <ul>
            <li><strong>跨时间步权值共享</strong>：图中排成一排的每一个绿色方框都标着同一个字母 <code>A</code>——它们不是好几个独立网络，而是<strong>同一个单元、共用完全相同的一组权重参数</strong> $(W_x, W_h, b)$，只是在不同时刻被反复调用！因此 RNN 可以处理任意长度的变长序列。</li>
            <li><strong>隐藏状态递推传递</strong>：第 $t$ 步把当前输入 $\boldsymbol{x}_t$ 与上一步的隐藏状态 $\boldsymbol{h}_{t-1}$ 一起送入非线性变换，生成新的隐藏状态：
              $$\boldsymbol{h}_t = \phi\bigl(W_x \boldsymbol{x}_t + W_h \boldsymbol{h}_{t-1} + \boldsymbol{b}\bigr)$$
              比如第 3 步直接接收的是第 2 步状态 $\boldsymbol{h}_2$ 与当前输入 $\boldsymbol{x}_3$，而第 1 步的信息 $\boldsymbol{x}_1$ 已经通过 $\boldsymbol{h}_1 \to \boldsymbol{h}_2$ <strong>间接汇聚并传递</strong>到了第 3 步！哪怕最后一帧画面完全相同，只要历史轨迹不同，RNN 给出的输出就会截然不同。</li>
          </ul>`,
          teacher: [
            {
              time: "2026-11-20 35:10 & 94:30",
              tag: "重点精讲",
              text: R`老师重点用展开图说明状态链式传递：每步共用同一组权重结合新旧信息；期末复习要能顺着展开图说清 RNN 如何传递历史状态，并自然衔接到 LSTM 的提出动机。`
            }
          ]
        },
        {
          id: "w09-p051",
          pageLabel: "p.51",
          pdfPage: 51,
          src: "assets/slides_hd/w09_p051.jpg",
          title: "RNN 步进演示（1）：处理序列初始观测",
          level: "brief",
          explainHtml: R`<p>本页起连续 5 页用步进动画拆解 RNN 的工作循环。第 1 步只接收序列中的首个输入 <code>first observation</code>，经过单元变换建立起初始中间表示（绿色隐藏状态）并产生第 1 步输出。</p>`
        },
        {
          id: "w09-p052",
          pageLabel: "p.52",
          pdfPage: 52,
          src: "assets/slides_hd/w09_p052.jpg",
          title: "RNN 步进演示（2）：接入下一时间步并传递记忆",
          level: "brief",
          explainHtml: R`<p>步进第 2 步：序列进入下一观测 <code>next observation</code>，同时上一时刻的绿色隐藏状态沿着水平箭头向右传递（<code>remember previous representation</code>），准备与新观测融合。</p>`
        },
        {
          id: "w09-p053",
          pageLabel: "p.53",
          pdfPage: 53,
          src: "assets/slides_hd/w09_p053.jpg",
          title: "RNN 步进演示（3）：融合历史表示与当前新信息",
          level: "normal",
          explainHtml: R`<p>步进第 3 步亮出了 RNN 最核心的递推关系式：</p>
          $$x_{\text{hidden}}^{(t)} = \operatorname{combine}\!\left(x_{\text{hidden}}^{(t-1)},\; x_{\text{input}}^{(t)}\right)$$
          <p>这一步把“上一刻记下来的历史表示（<code>previous representation</code>）”和“这一刻刚看到的新信息（<code>new information</code>）”拼在一起重新编码，形成同时包含过去与现在的最新隐藏状态。</p>`
        },
        {
          id: "w09-p054",
          pageLabel: "p.54",
          pdfPage: 54,
          src: "assets/slides_hd/w09_p054.jpg",
          title: "RNN 步进演示（4）：沿序列继续重复相同计算",
          level: "brief",
          explainHtml: R`<p>步进第 4 步：到达第 3 个时间步时，继续用完全相同的 <code>combine</code> 规则和共享权重向前推进；早期第 1 步的线索已被层层编码并沿着绿色水平链路不断向后搬运。</p>`
        },
        {
          id: "w09-p055",
          pageLabel: "p.55",
          pdfPage: 55,
          src: "assets/slides_hd/w09_p055.jpg",
          title: "RNN 步进演示（5）：训练期沿时间反向传播与梯度衰减隐患",
          level: "normal",
          explainHtml: R`<p>步进最后一步用红色反向箭头标出 RNN 的训练方式——<strong>沿时间反向传播（BPTT）</strong>：拿当前预测结果与真实目标比较算误差，再把梯度顺着展开的时间链一步步逆向传回过去，更新共享权重。</p>
          <p><strong>隐患随之暴露（引出 LSTM 的直接原因！）：</strong>在真实应用里（如用过去很长一段车速与路况预测未来车速），如果当前输出依赖很早之前的某个关键输入，误差梯度往回传就要连乘几十甚至上百次循环权重矩阵与激活函数（如 <code>tanh</code>）导数。小于 $1$ 的因子反复连乘，梯度会指数级缩小到几乎为零（<strong>梯度衰减/消失</strong>），导致标准 RNN 根本“记不住”久远的历史信息！</p>`
        },
        {
          id: "w09-extra-rain",
          pageLabel: "课堂原题",
          pdfPage: null,
          src: "assets/slides_hd/w09_extra_rain.jpg",
          title: "11/20 课堂分组讨论原题：雨夜行人 vs 广告牌人像辨识四连问",
          level: "key",
          reviewBasis: "11/20 50:05–92:13：课堂分组题，88:00 后老师总结。",
          explainHtml: R`<p>这是 2026-11-20 课堂下半节（50:05–92:13）全班分组讨论并逐组汇报的<strong>真实课堂原题</strong>，正好穿插在 RNN 与 LSTM 之间，把视觉特征、时序推理、误报/漏检权衡与多传感器融合串成一道综合工程大题。</p>
          <p><strong>原题题干：</strong>一辆具备辅助驾驶功能的汽车在雨夜行驶，摄像头拍到前方一个模糊轮廓，可能是行人，也可能是广告牌上的人物。此时，AI 该如何识别，汽车又该如何反应？</p>
          <table class="nice-table">
            <thead>
              <tr><th style="width:20%;">课堂四连问</th><th>参考作答思路（综合各组发言与老师总结）</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. 靠什么认出来？</strong></td>
                <td><strong>① 单帧视觉外观与上下文</strong>：先靠轮廓、局部纹理及所处背景（是否带矩形牌框、支架或立在人行道/车道内）提出“像人”的候选；<br>
                <strong>② 连续多帧时序线索</strong>：结合 RNN/视频时序分析姿态变化、四肢摆动与相对运动轨迹（但务必注意：<strong>站着不动的真人依然是行人</strong>，“是否移动”只能作辅助线索，绝不能当唯一判据）；<br>
                <strong>③ 三维空间与深度信息</strong>：判断目标是立体三维人体还是平面二维图像、距车多远、高度位置是否合理（视觉单目/双目深度估计，或在车辆配备其他传感器时读取测距信息）。</td>
              </tr>
              <tr>
                <td><strong>2. 为什么会认错？</strong></td>
                <td><strong>① 传感器成像退化</strong>：雨夜低照度、车灯与积水眩光反光、雨滴遮挡模糊，使边缘与纹理特征严重丢失；<br>
                <strong>② 类间外观高度相似</strong>：印刷广告人像在二维投影上与真实行人轮廓接近，单帧二维图像容易混淆；<br>
                <strong>③ 训练与部署域偏移</strong>：若训练数据以晴天清晰画面为主，模型在雨夜极端长尾场景泛化能力不足。</td>
              </tr>
              <tr>
                <td><strong>3. 两种错误如何权衡？</strong></td>
                <td>先明确正负类定义——设<strong>“存在真实行人”为正类</strong>：<br>
                • <strong>误报（假阳性 FP）</strong>：把广告牌人像误判为真人 → 触发不必要制动（“幽灵刹车”），降低乘坐舒适性，严重时引发后车追尾；<br>
                • <strong>漏检（假阴性 FN）</strong>：把真实行人误判为广告牌 → 错失避让与减速时机，直接危及行人生命安全！<br>
                <strong>工程权衡原则</strong>：安全关键场景中<strong>漏检（FN）代价远高于误报（FP）</strong>，不应简单二选一，而要结合<strong>目标距离、是否占据本车道、不确定性（置信度）</strong>做分级决策——远距离低置信度先预警、提前收油缓减速并持续多帧确认，切忌盲目忽略或一律紧急抱死。</td>
              </tr>
              <tr>
                <td><strong>4. 怎么改进？</strong></td>
                <td><strong>① 数据与训练侧</strong>：针对错例定向扩充雨夜行人、易混淆广告牌人像等困难负样本，增强恶劣天气数据增强与域适应；<br>
                <strong>② 视觉算法侧</strong>：从单帧分类升级为<strong>多帧时序建模</strong> + <strong>空间深度估计</strong>，引入上下文场景理解；<br>
                <strong>③ 多传感器融合侧</strong>：在车辆配备毫米波雷达、激光雷达（LiDAR）或红外热成像的条件下，将三维点云轮廓、距离速度或人体热辐射信息与摄像头视觉结果交叉验证。</td>
              </tr>
            </tbody>
          </table>`,
          noteHtml: R`<p><strong>课堂高分延伸点（类别判断 ≠ 通行风险）：</strong>讨论中有小组提出一个极其精彩的边界案例——如果那块<strong>广告牌本身倒在了行车道中央</strong>怎么办？哪怕视觉模型百分之百正确识别出“它是广告牌不是真人”，它依然占据道路构成碰撞风险！因此答题时要把<strong>“语义类别辨识”</strong>和<strong>“三维空间可通行性判断”</strong>分清，体现工程思维的严谨性。</p>`,
          teacher: [
            {
              time: "2026-11-20 88:00–92:13",
              tag: "老师总结",
              text: R`老师在各组发言后特别收束到<strong>“空间感知”</strong>：区分二维平面人像与立体行人离不开空间三维信息——不仅可以通过激光雷达等异构传感器互补，<strong>纯视觉模型本身也能做深度估计</strong>；改进方案可以并存，答题关键是说清每条措施各自消除了哪一种不确定性。`
            }
          ],
          quizIds: ["q-w09-rain"]
        },
        {
          id: "w09-p056",
          pageLabel: "p.56",
          pdfPage: 56,
          src: "assets/slides_hd/w09_p056.jpg",
          title: "长短期记忆网络（LSTM）的提出动机：破解长程梯度衰减",
          level: "normal",
          explainHtml: R`<p>回到 p.55 留下的难题：标准 RNN 在长序列上因为反复做矩阵乘法和非线性压缩，早期记忆的梯度很快衰减归零。1997 年提出的 <strong>LSTM（Long Short-Term Memory）</strong> 给出了一个与 ResNet 异曲同工的天才方案：</p>
          <ul>
            <li>ResNet 在<strong>网络深度方向</strong>开辟了一条恒等加法捷径；</li>
            <li>LSTM 则在<strong>时间长度方向</strong>单独开辟了一条<strong>记忆单元（Cell State）传输线</strong>，让长期记忆主要通过逐元素门控与加法向前传递，<strong>避免在主记忆通道上每步都做矩阵乘法与非线性压缩</strong>，从而大幅缓解长程梯度衰减！</li>
          </ul>`,
          noteHtml: R`<p><strong>严谨理解课件表述：</strong>课件说的“不进行矩阵乘法或压缩”指的是<strong>上方主记忆状态 $C_{t-1}\to C_t$ 的直通传递路径</strong>本身没有矩阵乘和激活挤压；而在计算三扇门控开关数值时，依然需要正常的矩阵乘法与 Sigmoid/Tanh 运算。</p>`
        },
        {
          id: "w09-p057",
          pageLabel: "p.57",
          pdfPage: 57,
          src: "assets/slides_hd/w09_p057.jpg",
          title: "LSTM 核心结构复习：两条状态线与三扇门表示",
          level: "key",
          reviewBasis: "11/20 35:10–44:30、94:30，11/27 04:55–10:05：RNN 展开与 LSTM 表示。",
          explainHtml: R`<p><strong>11/20 老师课末明确提醒复习 LSTM 的表示。</strong>对比左侧的标准 RNN（单条线 + 单个 <code>tanh</code>）与右侧的 <code>LSTM CELL</code>，先认清最右图例（粉色 <code>sig</code> = Sigmoid，橙色 <code>tanh</code> = 双曲正切，黄色 $\otimes$ = 逐元素相乘，绿色 $\oplus$ = 逐元素相加），再按<strong>“两条线 + 三扇门”</strong>理解各条信息流：</p>
          <p><strong>一、两条水平状态线（分工明确）</strong></p>
          <ul>
            <li><strong>上方横线 $C_t$（Cell State 记忆状态）</strong>：贯穿全序列的“长期记忆传送带”，只经一个乘号和一个加号微调，梯度极易长距离回传；</li>
            <li><strong>下方横线 $h_t$（Hidden State 隐藏状态）</strong>：面向当前时刻的“短期工作输出”，同时反馈到下一步参与门控决策。</li>
          </ul>
          <p><strong>二、从左到右三扇门 + 候选记忆（全部由 $[h_{t-1}, x_t]$ 拼接计算）</strong></p>
          <ol>
            <li><strong>遗忘门（Forget Gate，$f_t$）</strong>：$f_t = \sigma(W_f [h_{t-1}, x_t] + b_f) \in (0,1)$。乘在旧记忆 $C_{t-1}$ 上——<strong>$f_t \approx 1$ 表示完整保留旧记忆，$f_t \approx 0$ 表示果断遗忘旧记忆</strong>；</li>
            <li><strong>输入门（Input Gate，$i_t$）与候选记忆（$\tilde{C}_t$）</strong>：先用橙色 <code>tanh</code> 生成取值在 $(-1,1)$、可正可负的新候选内容 $\tilde{C}_t = \tanh(W_c [h_{t-1}, x_t] + b_c)$，再由输入门 $i_t = \sigma(W_i [h_{t-1}, x_t] + b_i)$ 控制把多少新内容写进去；</li>
            <li><strong>更新记忆状态（绿色 $\oplus$ 汇合）</strong>：
              $$C_t = f_t \odot C_{t-1} + i_t \odot \tilde{C}_t$$</li>
            <li><strong>输出门（Output Gate，$o_t$）与生成隐藏状态</strong>：用 $o_t = \sigma(W_o [h_{t-1}, x_t] + b_o)$ 控制把当前记忆 $C_t$ 经 <code>tanh</code> 缩放后对外显露多少：
              $$h_t = o_t \odot \tanh(C_t)$$</li>
          </ol>`,
          noteHtml: R`<p><strong>一张图秒记口诀：</strong>顺着细胞内部从左往右走——<strong>先“忘”（$f_t \otimes C_{t-1}$） → 再“写”（$+ i_t \otimes \tilde{C}_t$） → 最后“露”（$o_t \otimes \tanh(C_t)$）</strong>！注意：当遗忘门 $f_t$ 接近 $1$ 且新写入很小时，早期记忆可近似无损保留；但若遗忘门连续多步接近 $0$，旧记忆仍会被迅速清空。</p>`,
          teacher: [
            {
              time: "2026-11-20 94:30 & 2026-11-27 04:55",
              tag: "期末点名重点",
              text: R`11/20 下课前老师明确圈定复习重点：<strong>分类算法、不同网络结构的关系与作用、LSTM 的表示</strong>；11/27 课初又逐一指着本页黄圆乘号与绿圆加号串讲“保留、写入、输出”三步流程。`
            }
          ],
          quizIds: ["q-w09-lstm"]
        },
        {
          id: "w09-p058",
          pageLabel: "p.58",
          pdfPage: 58,
          src: "assets/slides_hd/w09_p058.jpg",
          title: "门控循环单元（GRU）：双门精简结构与课堂公式方向",
          level: "normal",
          explainHtml: R`<p>2014 年提出的 <strong>GRU（Gated Recurrent Unit）</strong> 是 LSTM 的轻量化精简变体：它把 LSTM 的两条状态线（$C_t$ 和 $h_t$）合并为<strong>单条隐藏状态 $h_t$</strong>，把三扇门精简为<strong>两扇门（更新门 $z_t$、重置门 $r_t$）</strong>，参数更少、训练更快，长程效果却与 LSTM 相当。</p>
          <p><strong>对照课件右侧四个公式逐行读懂：</strong></p>
          <ol>
            <li><strong>更新门（Update Gate）</strong>：$z_t = \sigma\bigl(W_z \cdot [h_{t-1}, x_t]\bigr)$ —— 决定在旧状态与新候选之间按多大比例混合；</li>
            <li><strong>重置门（Reset Gate）</strong>：$r_t = \sigma\bigl(W_r \cdot [h_{t-1}, x_t]\bigr)$ —— 决定计算新候选 $\tilde{h}_t$ 时要“看多少过去”（$r_t \approx 0$ 则忽略旧状态、相当于重新开始）；</li>
            <li><strong>候选隐藏状态</strong>：$\tilde{h}_t = \tanh\bigl(W \cdot [r_t * h_{t-1}, x_t]\bigr)$；</li>
            <li><strong>最终状态更新（盯紧系数方向！）</strong>：
              $$h_t = (1 - z_t) * h_{t-1} + z_t * \tilde{h}_t$$</li>
          </ol>
          <p><strong>课堂方向与数值验算：</strong>在本课公式中，<strong>$z_t$ 乘在候选值 $\tilde{h}_t$ 前</strong>，$(1-z_t)$ 乘在旧状态 $h_{t-1}$ 前！因此 <strong>$z_t \to 1$ 时主要采纳新候选（大幅更新），$z_t \to 0$ 时主要保留旧状态</strong>。随手算一题：若某分量 $h_{t-1}=0.8$、$\tilde{h}_t=-0.2$、$z_t=0.25$，则 $h_t = (1-0.25)\times 0.8 + 0.25\times(-0.2) = 0.60 - 0.05 = 0.55$。</p>
          <table class="nice-table">
            <thead>
              <tr><th>对比项</th><th>标准 RNN</th><th>LSTM</th><th>GRU</th></tr>
            </thead>
            <tbody>
              <tr><td>状态传递线</td><td>1 条（$h_t$）</td><td><strong>2 条</strong>（记忆 $C_t$ + 隐藏 $h_t$）</td><td><strong>1 条</strong>（合并为 $h_t$）</td></tr>
              <tr><td>门控结构</td><td>无门控</td><td><strong>3 扇门</strong>（遗忘、输入、输出）</td><td><strong>2 扇门</strong>（重置 $r_t$、更新 $z_t$）</td></tr>
              <tr><td>长程依赖与参数量</td><td>易梯度衰减；参数最少</td><td>长程能力强；参数最多</td><td>长程能力强；参数少于 LSTM</td></tr>
            </tbody>
          </table>`,
          noteHtml: R`<p><strong>GRU 更新门记号约定：</strong>极少数参考书会把 GRU 更新式写成 $z_t * h_{t-1} + (1-z_t)*\tilde{h}_t$，方向刚好与本页相反！做选择题或计算题时，<strong>永远先看题目/课件给出的公式里 $z_t$ 乘在谁前面</strong>，再判断 $z_t=1$ 是保留还是更新——本课程固定采用 $h_t=(1-z_t)*h_{t-1}+z_t*\tilde{h}_t$！</p>`,
          quizIds: ["q-w09-lstm"]
        },
        {
          id: "w09-p059",
          pageLabel: "p.59",
          pdfPage: 59,
          src: "assets/slides_hd/w09_p059.jpg",
          title: "RNN 任务范式（1）：一对多（图像描述生成）",
          level: "normal",
          explainHtml: R`<p>RNN 极其灵活，只需调整输入和输出挂接的位置，就能支持三类截然不同的序列任务（p.59–61 常出“给应用场景判断属于哪类 RNN 结构”的题）。</p>
          <p><strong>一对多（One-to-Many）</strong>：输入只有一个静态对象 $x$，输出是一整段变长序列 $\hat{y}^{\langle 1\rangle}, \hat{y}^{\langle 2\rangle}, \dots, \hat{y}^{\langle T_y\rangle}$。典型代表就是右侧的<strong>图像描述生成（Image Captioning）</strong>——输入 1 张小狗跃起接球的照片（通常先由 CNN 提取成图像特征向量），RNN 逐词吐出完整英文描述 <code>"A Dog catching a ball in mid air"</code>。</p>`
        },
        {
          id: "w09-p060",
          pageLabel: "p.60",
          pdfPage: 60,
          src: "assets/slides_hd/w09_p060.jpg",
          title: "RNN 任务范式（2）：多对一（文本情感分类）",
          level: "normal",
          explainHtml: R`<p><strong>多对一（Many-to-One）</strong>：逐词读入一整段变长输入序列 $x^{\langle 1\rangle}, x^{\langle 2\rangle}, \dots, x^{\langle T_x\rangle}$，中间步只更新隐藏状态不输出，直到读完最后一个词才由最终隐藏状态给出<strong>单个类别判断 $\hat{y}$</strong>。</p>
          <p>右侧展示经典案例<strong>情感分类（Sentiment Classification）</strong>：逐词读完一条英文推文/评论，最终输出 <code>Positive</code>（正面）或 <code>Negative</code>（负面）。前面提过的“输入连续视频帧 → 判别一个动作类别”同样属于多对一。</p>`
        },
        {
          id: "w09-p061",
          pageLabel: "p.61",
          pdfPage: 61,
          src: "assets/slides_hd/w09_p061.jpg",
          title: "RNN 任务范式（3）：多对多（机器翻译与编码器-解码器瓶颈）",
          level: "normal",
          explainHtml: R`<p><strong>多对多（Many-to-Many）</strong>：输入是序列、输出也是序列，最典型的应用是右侧的<strong>机器翻译（Encoder–Decoder 架构）</strong>：编码器先逐词读完英文 <code>"She is eating a green apple"</code>，汇总成一个定长上下文向量 <code>Context vector</code>，再交给解码器按中文语法顺序逐词吐出 <code>"她在吃一个绿苹果"</code>。</p>
          <ul>
            <li><strong>切勿误解为逐词对齐</strong>：输入长度 $T_x$ 和输出长度 $T_y$ <strong>不必相等</strong>，不同语言的语序也常颠倒（例如定语位置差异），因此必须由编码器整体理解后再由解码器按目标语序生成。</li>
            <li><strong>两大硬伤直接引出 Transformer！</strong>① <strong>信息瓶颈</strong>：无论源句子有多长，传统 Encoder–Decoder 都要把全句死死压进一个固定长度的 <code>Context vector</code>，句子一长前面信息就会丢失；② <strong>无法并行</strong>：RNN 必须等第 $t-1$ 步算完才能算第 $t$ 步，白白浪费现代 GPU 的海量并行算力！如何让每个词一步直达全句、彻底并行计算？下一页揭晓答案。</li>
          </ul>`
        },
        {
          id: "w09-p062",
          pageLabel: "p.62",
          pdfPage: 62,
          src: "assets/slides_hd/w09_p062.jpg",
          title: "课堂提问停顿页",
          level: "skip",
          explainHtml: R`<p>RNN / LSTM 章节收尾互动页，直接跳过进入 Transformer 与视觉 Transformer（ViT）部分。</p>`
        },
        {
          id: "w09-p063",
          pageLabel: "p.63",
          pdfPage: 63,
          src: "assets/slides_hd/w09_p063.jpg",
          title: "架构定位：迈入 Transformer 与视觉 Transformer（ViT）",
          level: "brief",
          explainHtml: R`<p>架构导航页：红框跳到右上角 <strong>5. (Vision) Transformers</strong>。Transformer 彻底抛弃了循环递推，仅凭<strong>自注意力机制（Self-Attention）</strong>就同时实现了“任意两词一步直连（全局依赖）”与“全序列矩阵并行计算”，随后被成功移植到图像领域诞生了 ViT。</p>`
        },
        {
          id: "w09-p064",
          pageLabel: "p.64",
          pdfPage: 64,
          src: "assets/slides_hd/w09_p064.jpg",
          title: "自注意力机制（上）：点积相似度与全局加权汇聚",
          level: "normal",
          explainHtml: R`<p>自注意力机制（又称<strong>缩放点积注意力</strong>）的核心直觉极其通透：一句话里有 $6$ 个输入词向量 $x_1, x_2, \dots, x_6$，怎么给第 $i$ 个词算出一个融合了全句语境的新向量 $y_i$？</p>
          $$y_i = \sum_{j} w_{ij} x_j \quad \Longrightarrow \quad y_1 = w_{11}x_1 + w_{12}x_2 + w_{13}x_3 + w_{14}x_4 + w_{15}x_5 + w_{16}x_6$$
          <ul>
            <li><strong>权重 $w_{ij}$ 从哪来？</strong>计算两个词向量的<strong>点积</strong>——向量夹角越接近、方向越一致，点积越大，代表<strong>两个词的语义相似度/相关性越高</strong>！经过 Softmax 归一化后就得到和为 $1$ 的注意力权重 $w_{ij}$；</li>
            <li><strong>为何碾压 RNN 的串行传递？</strong>图中底部的蓝色弧线从 $x_1$ 直接一步连向 $x_1, x_2, \dots, x_6$——无论两个词相隔多远，交互路径长度永远是 <strong>$1$ 步</strong>（不存在 RNN 几十步连乘的梯度衰减），而且所有位置 $y_1 \dots y_6$ 靠一次矩阵乘法就能<strong>全部并行算完</strong>！</li>
          </ul>`
        },
        {
          id: "w09-p065",
          pageLabel: "p.65",
          pdfPage: 65,
          src: "assets/slides_hd/w09_p065.jpg",
          title: "自注意力机制（下）：6 词示例逐路拆解（第 3 词如何聚合全句）",
          level: "key",
          reviewBasis: "11/27 20:05–36:15：六词自注意力演示及 Transformer、ViT。",
          explainHtml: R`<p>11/27 课堂老师带着大家一步步走完这张 6 词演练图，把句子 <code>"I love the art technology programme"</code> 映射成 6 个词嵌入向量 $x_1, x_2, x_3, x_4, x_5, x_6$，以<strong>第 3 个词 $x_3$（<code>the</code>）</strong>为例看它的新表征 $y_3$ 是如何诞生的：</p>
          <ol>
            <li><strong>发问匹配（算相关分）</strong>：把 $x_3$ 拿去分别与全句 <strong>6 个位置（$x_1, x_2, x_3, x_4, x_5, x_6$，注意包含 $x_3$ 自身！）</strong>做点积，算出 6 个相关性打分；</li>
            <li><strong>横向 Softmax 归一化</strong>：让这 6 个打分通过图中横向的橙色 <code>softmax</code> 箭头，压成一组非负且总和为 $1$ 的权重 $w_{31}, w_{32}, w_{33}, w_{34}, w_{35}, w_{36}$（橙色方块颜色越深代表权重越大，白色的 $w_{34}$ 代表几乎不关注）；</li>
            <li><strong>加权求和汇聚内容</strong>：把每个输入向量 $x_j$ 乘以对应的权重 $w_{3j}$，在上方 $\oplus$ 节点全部相加，得到融合上下文的新表征：
              $$y_3 = w_{31}x_1 + w_{32}x_2 + w_{33}x_3 + w_{34}x_4 + w_{35}x_5 + w_{36}x_6$$</li>
          </ol>`,
          noteHtml: R`<p><strong>为什么说自注意力能产出“上下文相关表征”？</strong>换到第 1 个词 $x_1$ 时，要重新算一整行完全不同的权重 $(w_{11},\dots,w_{16})$。同一个单词出现在不同句子里（例如“苹果手机”里的苹果 vs “吃一个苹果”里的苹果），周围搭档不同，算出的权重行和最终向量 $y$ 就完全不同，彻底克服了传统静态词向量一词一义的局限！</p>`,
          teacher: [
            {
              time: "2026-11-27 20:05–25:45",
              tag: "课堂演练",
              text: R`老师强调两个易忽略细节：① 查询位置（第 3 词）<strong>也会与自身做点积匹配</strong>；② 每一个输出位置都拥有自己独立的一行 Softmax 权重。`
            }
          ]
        },
        {
          id: "w09-p066",
          pageLabel: "p.66",
          pdfPage: 66,
          src: "assets/slides_hd/w09_p066.jpg",
          title: "Transformer 架构与课堂核心四问速查表复习",
          level: "key",
          reviewBasis: "11/27 20:05–36:15：六词自注意力演示及 Transformer、ViT。",
          explainHtml: R`<p>左侧是经典论文 <em>Attention Is All You Need</em> 的标准编码器-解码器结构图（引入了<strong>位置编码 Positional Encoding</strong>补足无序自注意力的次序信息、<strong>残差连接与层归一化 Add &amp; Norm</strong>、<strong>多头注意力 Multi-Head Attention</strong>，以及解码器防偷看未来词的 <strong>Masked Multi-Head Attention</strong>）。右侧的四行问答表是 11/27 老师逐条讲解的自测清单，按图理解和作答：</p>
          <table class="nice-table">
            <thead>
              <tr><th style="width:28%;">课堂核心四问</th><th>标准精炼解答与理解要点</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. 编码器的输出是什么？</strong></td>
                <td>每个输入词元的<strong>上下文表征</strong>，张量形状为 <strong><code>(批量大小, 序列长度, 隐藏维度)</code></strong>（即 $(B, L_{\text{src}}, D)$）。</td>
              </tr>
              <tr>
                <td><strong>2. 解码器的输入和输出是什么？</strong></td>
                <td><strong>训练期输入</strong>：右移一位的目标词元序列（<code>Outputs (shifted right)</code>，配合因果掩码防提前偷看答案） + 编码器输出；<br>
                <strong>输出</strong>：形状为 <strong><code>(批量大小, 输出序列长度, 隐藏维度)</code></strong> 的表征，最后再经线性投影（<code>Linear</code>）和 <code>Softmax</code> 变成词表上的下一词概率分布。</td>
              </tr>
              <tr>
                <td><strong>3. 词元数量（句长）需要固定吗？</strong></td>
                <td><strong>不需要！</strong>注意力权重矩阵随输入长度自适应变化；仅当把多条长短不一的句子拼成一个批次（Batch）送入 GPU 并行计算时，需要用 <strong>填充（Padding）</strong>补齐长度，并用掩码屏蔽掉填充位。</td>
              </tr>
              <tr>
                <td><strong>4. 选取 Q、K、V 的依据是什么？</strong></td>
                <td>• <strong>查询 $Q$（Query）</strong>：你希望从哪个序列出发去主动“发问/关注”；<br>
                • <strong>键 $K$（Key）</strong>与<strong>值 $V$（Value）</strong>：你所要关注的来源序列，其中 <strong>$K$ 与 $Q$ 做点积决定重要性权重</strong>，<strong>$V$ 提供被加权汇聚的具体内容</strong>。</td>
              </tr>
            </tbody>
          </table>
          <p>把上一页朴素点积升级为带线性投影 $Q, K, V$ 与维度缩放的标准<strong>缩放点积注意力</strong>公式：</p>
          $$\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{Q K^\top}{\sqrt{d_k}}\right) V$$
          <p>其中除以 $\sqrt{d_k}$（键向量维度的平方根）是为了防止维度 $d_k$ 很大时点积数值过大，把 Softmax 推入梯度近乎为零的饱和区。</p>`,
          noteHtml: R`<p><strong>一眼分清自注意力 vs 交叉注意力：</strong>在编码器或解码器的自注意力层中，$Q, K, V$ 全部来自<strong>同一段序列</strong>；在解码器中间那层交叉注意力（连接左侧编码器的箭头处），<strong>$Q$ 来自解码器自身</strong>，而 <strong>$K$ 和 $V$ 来自编码器的输出</strong>——相当于解码器一边写译文一边回查原文！</p>`
        },
        {
          id: "w09-p067",
          pageLabel: "p.67",
          pdfPage: 67,
          src: "assets/slides_hd/w09_p067.jpg",
          title: "视觉 Transformer（ViT）架构全景与图像注意力热区",
          level: "normal",
          explainHtml: R`<p>既然 Transformer 在文本序列上威力惊人，能不能<strong>彻底抛弃 CNN、仅用注意力机制</strong>来做图像分类？2020 年的 <strong>ViT（Vision Transformer）</strong> 做到了！对照本页三块图示建立直观认知：</p>
          <ul>
            <li><strong>左图（ViT 整体流水线）</strong>：把图像切成若干小块（Patches）→ 展平做线性投影变成词元向量 → 加上位置编码并在开头拼入一个可学习的分类词元（<code>0*</code> <code>[class] embedding</code>）→ 送入 <code>Transformer Encoder</code> → 只取 <code>0*</code> 对应的输出接 <code>MLP Head</code> 预测类别（Bird / Ball / Car）；</li>
            <li><strong>中图（编码器内部块）</strong>：重复 $L$ 层，每层是 <code>Norm → Multi-Head Attention → 残差加 + → Norm → MLP → 残差加 +</code>——可以看到 ResNet 的残差思想依然是深层 Transformer 稳定训练的基石；</li>
            <li><strong>右图（图像注意力直观示例）</strong>：分类小女孩图片时，红色框选的人体前景部位（手臂、裙摆/腿部）获得<strong>高注意力权重</strong>，而右上角草坪等无关背景（蓝框）只分得<strong>低注意力权重</strong>。</li>
          </ul>`
        },
        {
          id: "w09-p068",
          pageLabel: "p.68",
          pdfPage: 68,
          src: "assets/slides_hd/w09_p068.jpg",
          title: "ViT 核心四步流程复习：图像切块、Token 计算与位置编码",
          level: "key",
          reviewBasis: "11/27 20:05–36:15：六词自注意力演示及 Transformer、ViT。",
          explainHtml: R`<p>本页用四条核心要点总结了上一页（p.67）ViT 架构的工作步骤——核心思想一句话：<strong>把二维图像切成“图块序列”，伪装成 NLP 里的“单词序列”喂给标准 Transformer 编码器！</strong></p>
          <ol>
            <li><strong>将输入图像划分为等大不重叠的小图像块（Patches）</strong>：把 $H\times W\times C$ 图像按 $P\times P$ 网格切开，每块展平为长度 $P^2 C$ 的一维向量；</li>
            <li><strong>线性投影 + 位置编码 + 分类 Token</strong>：通过线性层把每个图块投影成维度为 $D$ 的向量（相当于 NLP 中的词嵌入），并<strong>加上位置编码（Position Embedding）</strong>以保留图块的二维空间坐标（否则纯自注意力对图块打乱毫无感知），同时在序列最前端添加一个可学习的 <code>[class]</code> 分类 token；</li>
            <li><strong>送入传统 Transformer 编码器</strong>：全部图块 token 与分类 token 经多层多头自注意力全局交互——与 CNN 需要叠很多层才能慢慢扩大感受野不同，<strong>ViT 从第一层起就具备整幅图的全局感受野</strong>；</li>
            <li><strong>取出分类输出接全连接头</strong>：把编码器输出中负责汇总全图信息的分类 token（或最终表征）送入具有 1000 个类别的全连接层（MLP Head），输出分类结果。</li>
          </ol>
          <p><strong>经典必会算例（ViT-B/16 切块数与序列长度）：</strong>假设输入图像尺寸为 $224\times 224\times 3$，按 $16\times 16$ 大小不重叠切块：</p>
          <ul>
            <li>每条边可切出 $224 / 16 = 14$ 块，总图块数 $N = 14 \times 14 = \mathbf{196}$ 个；</li>
            <li>每个图块展平后的原始维度为 $16 \times 16 \times 3 = \mathbf{768}$；</li>
            <li>加上 $1$ 个可学习的 <code>[class]</code> token，送入 Transformer 编码器的总序列长度 $= 196 + 1 = \mathbf{197}$ 个 token！</li>
          </ul>`,
          noteHtml: R`<p><strong>思考一个小问题：为什么不直接把每个像素当成一个 token？</strong>一张 $224\times 224$ 的图有 $50176$ 个像素，而自注意力的计算复杂度与序列长度平方 $O(L^2)$ 成正比，$50176^2 \approx 25$ 亿次配对会瞬间爆显存！切成 $16\times 16$ 的图块把序列长度直接压到 $196$，才让纯注意力视觉模型在算力上成为可能。</p>`,
          quizIds: ["q-w09-vit"]
        },
        {
          id: "w09-p069",
          pageLabel: "p.69",
          pdfPage: 69,
          src: "assets/slides_hd/w09_p069.jpg",
          title: "ViT vs ResNet 的数据规模规律：归纳偏置与大数据反超",
          level: "normal",
          explainHtml: R`<p>根据图中的训练数据规模与实验准确率，理解 ViT 和 CNN 在不同训练条件下的表现：</p>
          <ul>
            <li><strong>读坐标</strong>：横轴为预训练数据集规模（左 <code>ImageNet</code> 约 130 万图 → 中 <code>ImageNet-21k</code> 约 1400 万图 → 右 <code>JFT-300M</code> 约 3 亿图）；纵轴为 ImageNet Top-1 准确率；灰色阴影带代表强力 CNN 基线 <strong>BiT ResNet</strong>，彩色圆点是不同尺寸与切块粒度的 ViT（如 <code>ViT-B/32</code>、<code>ViT-L/16</code>、<code>ViT-H/14</code>）。</li>
            <li><strong>小数据阶段（左侧 ImageNet）→ ResNet 占优</strong>：几乎所有 ViT 圆点（尤其是大模型 <code>ViT-L</code>）都落在灰色阴影带下方，明显不如 ResNet！原因在于 <strong>CNN 天生内置了强烈的视觉“归纳偏置（Inductive Bias）”</strong>——局部感受野和平移等变性让它在样本不多时就能高效学出边缘与物体；而 ViT 缺少这些先验假设，小数据集上容易过拟合。</li>
            <li><strong>大数据阶段（右侧 JFT-300M）→ 大型 ViT 全面反超</strong>：海量数据彻底弥补了缺乏归纳偏置的短板，纯全局自注意力的表达上限被完全释放——<strong><code>ViT-H/14</code>、<code>ViT-L/16</code> 强势冲出阴影带上方反超 ResNet</strong>，而且随数据集扩大，更大的 ViT 变体与更细的切块（如 <code>/14</code>、<code>/16</code> 优于 <code>/32</code>）优势越来越显著！</li>
          </ul>`,
          noteHtml: R`<p><strong>答题避坑：</strong>遇到“CNN 和 ViT 谁更好、工程上怎么选”的论述题，千万不能一刀切地说 ViT 更好！必须带出<strong>预训练数据规模</strong>和<strong>归纳偏置</strong>——小样本场景优先考虑 CNN 或预训练后微调；超大规模数据预训练下大型 ViT 潜力更高。</p>`
        },
        {
          id: "w09-p070",
          pageLabel: "p.70",
          pdfPage: 70,
          src: "assets/slides_hd/w09_p070.jpg",
          title: "ViT vs ResNet 的算力效率规律：同预算下的迁移精度",
          level: "normal",
          explainHtml: R`<p>上一页比的是“数据量”，这一页比的是<strong>“计算预算（算力效率）”</strong>。左右两图分别统计了 5 个下游任务的平均迁移精度（<code>Average-5</code>）和 <code>ImageNet</code> 精度，横轴是对数刻度的预训练总计算量 <code>Total pre-training compute [exaFLOPs]</code>，纵轴是迁移准确率：</p>
          <ul>
            <li><strong>同算力下 ViT 全面领先 ResNet</strong>：在横轴相同的计算量处，蓝色圆点（<code>Transformer (ViT)</code>）几乎始终稳居灰色方块（<code>ResNet (BiT)</code>）上方——换言之，<strong>达到相同的准确率，ViT 所需的预训练算力比 ResNet 更省</strong>（往往只需 1/4 到 1/2 的计算预算）；</li>
            <li><strong>小算力区间的 Hybrid 混合架构亮点</strong>：在偏左的较小计算预算处，橙色十字（<code>Hybrid</code>，前端用 CNN 提局部特征、后端接 Transformer 做全局建模）表现非常突出；随着计算预算继续增大，纯 ViT 迅速追平并在高算力端持续保持领先。</li>
          </ul>`
        },
        {
          id: "w09-p071",
          pageLabel: "p.71",
          pdfPage: 71,
          src: "assets/slides_hd/w09_p071.jpg",
          title: "基础模型（Foundation Models）：从单任务“专才”到多模态“通才”",
          level: "normal",
          explainHtml: R`<p>ViT 与 Transformer 统一了图像和文本的架构底座，直接催生了当代 AI 范式的跃迁——从<strong>“专才”走向“通才”</strong>：</p>
          <ul>
            <li><strong>传统专用模型（专才）</strong>：一个模型只盯着一项特定任务训（比如只认猫狗或只做车牌识别），换个任务就得推倒重来；</li>
            <li><strong>基础模型（Foundation Model，通才）</strong>：如右图所示，用海量数据（如数万亿条结构化数据、文本、语音、3D 信号、图像）做大规模预训练，学会通用世界表征，再通过<strong>适配/微调（Adaptation / Fine-tuning）</strong>快速赋能信息抽取、指令遵循、目标识别、图像描述、问答与情感分析等众多下游任务；</li>
            <li><strong>视觉语言基础模型（VLM）</strong>：把基础模型与多模态学习结合，代表如 <strong>CLIP、LLaVA</strong> 以及 <strong>ChatGPT、DeepSeek、Gemini</strong> 等。当前主流工程路线已转变为“先选强力预训练基础模型，再针对具体下游任务微调”。</li>
          </ul>`
        },
        {
          id: "w09-p072",
          pageLabel: "p.72",
          pdfPage: 72,
          src: "assets/slides_hd/w09_p072.jpg",
          title: "深度学习腾飞的三个发展条件：算法、算力与大数据",
          level: "normal",
          explainHtml: R`<p>回看整个第九周的演进史，深度学习能在近十余年彻底改写视觉与人工智能格局，离不开本页总结的<strong>三大支柱缺一不可</strong>：</p>
          <ol>
            <li><strong>算法突破</strong>：从反向传播、ReLU、Dropout、CNN、ResNet 残差连接到 LSTM 门控与 Transformer 自注意力；</li>
            <li><strong>强大的计算硬件</strong>：以 GPU 为代表的大规模并行加速芯片，把原本要训数月的矩阵计算压缩到小时甚至分钟级；</li>
            <li><strong>大规模带标签（及海量无标签）数据集</strong>：ImageNet、COCO 等海量数据喂饱了深度网络的庞大参数容量。</li>
          </ol>`
        },
        {
          id: "w09-p073",
          pageLabel: "p.73",
          pdfPage: 73,
          src: "assets/slides_hd/w09_p073.jpg",
          title: "算力与 AI 里程碑的共振时间线（2010–2026）",
          level: "brief",
          explainHtml: R`<p>用 NVIDIA 市值曲线与 AI 关键节点（2012 AlexNet → 2016 ResNet → 2017 Transformers → 2021–2022 ChatGPT / CLIP / Stable Diffusion → 2024 Sora）叠绘在一张图上，直观感受算法架构每一次跃迁如何同步撬动算力需求的指数级爆发。</p>`
        },
        {
          id: "w09-p074",
          pageLabel: "p.74",
          pdfPage: 74,
          src: "assets/slides_hd/w09_p074.jpg",
          title: "致谢结束页（Thank you!）",
          level: "skip",
          explainHtml: R`<p>第九周深度学习基础与网络架构课件结束页，接下来课程将进入目标检测（R-CNN 系列与 YOLO）专题。直接跳过即可。</p>`
        }
      ]
    }
  );
})();
