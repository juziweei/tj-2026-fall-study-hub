window.AI_DATA.formulas = [
  {
    chapter: "mod1",
    name: "RGB 图像转灰度（加权亮度公式）",
    math: "$$Y = 0.299R + 0.587G + 0.114B$$",
    symbols: "$R, G, B$ 为红、绿、蓝三通道像素值（常见范围 $0\\sim 255$），$Y$ 为单通道灰度亮度值。",
    condition: "需要降维去掉颜色、只保留明暗与边缘结构（如 Sobel、LBP、积分图）前的常规预处理。",
    trap: "人眼对绿色最敏感、对蓝色最不敏感，所以权重是 $G \\gt R \\gt B$，不能想当然直接取 $(R+G+B)/3$。"
  },
  {
    chapter: "mod1",
    name: "数字图像原始存储量（像素与位深）",
    math: "$$B = \\frac{W \\cdot H \\cdot C \\cdot b}{8}$$",
    symbols: "$W, H$ 为图像宽高像素数，$C$ 为通道数（灰度 1、RGB 3），$b$ 为每通道位深（常见 8 bit），$B$ 为未压缩原始字节数（Byte）。",
    condition: "第一周计算高分辨率图像内存占用（如 $4000\\times 3000$ 对应 1-bit 二值图 $1.5\\,\\text{MB}$、8-bit 灰度 $12\\,\\text{MB}$、24-bit RGB $36\\,\\text{MB}$）。",
    trap: "只适用于未压缩像素数组；JPEG/PNG 压缩文件远小于此值，而转成 float32 送入网络时内存会变成 8-bit 的 4 倍。"
  },
  {
    chapter: "mod1",
    name: "单神经元线性前向与均方误差（MSE）损失",
    math: "$$\\hat{y} = wx + b, \\qquad L = \\frac{1}{2}(\\hat{y} - y)^2$$",
    symbols: "$x$ 为输入，$w$ 为权重，$b$ 为偏置，$\\hat{y}$ 为预测输出，$y$ 为真实标签，$L$ 为单样本损失。",
    condition: "回归任务或单神经元反向传播入门手算（对应第 5 周课堂经典第 7 题）。",
    trap: "系数 $\\frac{1}{2}$ 是为了求导时和平方的指数 2 约掉；如果题目给的损失不带 $\\frac{1}{2}$，则导数前面必须多乘一个 2！"
  },
  {
    chapter: "mod1",
    name: "反向传播链式法则与梯度下降一步更新",
    math: "$$\\frac{\\partial L}{\\partial w} = (\\hat{y} - y)x, \\quad \\frac{\\partial L}{\\partial b} = \\hat{y} - y, \\quad w' = w - \\eta \\frac{\\partial L}{\\partial w}, \\quad b' = b - \\eta \\frac{\\partial L}{\\partial b}$$",
    symbols: "$\\eta$ 为学习率（步长），$(\\hat{y} - y)$ 为残差（预测减真值）。",
    condition: "在线性输出 + $L=\\frac{1}{2}(\\hat{y}-y)^2$ 下直接成立；若输出前加了 Sigmoid，则需再乘 $\\sigma(z)(1-\\sigma(z))$。",
    trap: "更新公式一定是减号（沿负梯度下降），且残差方向必须是“预测 $-$ 真值”；手算完一定要把 $w', b'$ 代回去验证新损失确实变小。"
  },
  {
    chapter: "mod2",
    name: "二维卷积 / 相关与步幅输出尺寸",
    math: "$$O = \\left\\lfloor \\frac{I - K + 2P}{S} \\right\\rfloor + 1$$",
    symbols: "$I$ 为输入边长，$K$ 为滤波核/卷积核边长，$P$ 为边缘补零（Padding）层数，$S$ 为步幅（Stride），$O$ 为输出边长。",
    condition: "同时适用于第 6 周传统图像滤波、第 9 周 CNN 卷积层和池化层的输出尺寸手算。",
    trap: "一定要先加 $2P$（上下或左右各补 $P$ 层）再除以 $S$，最后千万别漏掉 $+1$。若 $I-K+2P$ 除不尽则向下取整。"
  },
  {
    chapter: "mod2",
    name: "Sobel 水平与垂直梯度算子",
    math: "$$G_x = \\begin{bmatrix}-1 & 0 & 1 \\\\ -2 & 0 & 2 \\\\ -1 & 0 & 1\\end{bmatrix} * I, \\quad G_y = \\begin{bmatrix}-1 & -2 & -1 \\\\ 0 & 0 & 0 \\\\ 1 & 2 & 1\\end{bmatrix} * I, \\quad G = \\sqrt{G_x^2 + G_y^2}, \\quad \\theta = \\arctan\\frac{G_y}{G_x}$$",
    symbols: "$G_x$ 衡量水平方向亮度变化，$G_y$ 衡量垂直方向亮度变化，$G$ 为梯度幅值，$\\theta$ 为梯度方向。",
    condition: "边缘检测手算题。注意 $G_x$ 的核中间一行权重为 2，兼具轻微平滑去噪能力。",
    trap: "梯度方向与边缘切线方向互相垂直！若 $G_x \\neq 0, G_y = 0$，说明亮度沿水平剧变，实际看到的是一条<strong>竖直边缘</strong>。"
  },
  {
    chapter: "mod2",
    name: "积分图（Integral Image）构造与 $O(1)$ 区域求和",
    math: "$$S(x,y) = \\sum_{i \\le x, \\, j \\le y} I(i,j), \\qquad \\text{Sum}(R) = S(D) - S(B) - S(C) + S(A)$$",
    symbols: "$S(x,y)$ 为从左上角 $(1,1)$ 到 $(x,y)$ 的所有像素累计和；矩形区域 $R$ 右下角为 $D$，上界外侧为 $B$，左界外侧为 $C$，左上角外侧重叠点为 $A$。",
    condition: "Haar 特征提取、快速盒式滤波，任何大小矩形区域像素和都只需 4 次查表加减。",
    trap: "千万别忘了最后要加回 $+S(A)$，因为减掉上块 $B$ 和左块 $C$ 时，左上角重叠区域 $A$ 被扣了两次。"
  },
  {
    chapter: "mod2",
    name: "K-means 迭代规则与簇内平方和（SSE）",
    math: "$$c_i = \\arg\\min_{k} \\|x_i - \\mu_k\\|^2, \\qquad \\mu_k = \\frac{1}{|C_k|}\\sum_{x \\in C_k} x, \\qquad \\text{SSE} = \\sum_{k=1}^{K}\\sum_{x \\in C_k} \\|x - \\mu_k\\|^2$$",
    symbols: "$x_i$ 为样本点，$\\mu_k$ 为第 $k$ 个簇的质心，$C_k$ 为归入第 $k$ 簇的样本集合。",
    condition: "无监督聚类分割（颜色/像素聚类、视觉词典聚类）。两步交替：先按最近中心重新分配，再算每簇均值更新中心。",
    trap: "新质心是该簇样本的算术平均值，不需要恰好是原来的某个样本点；初始中心选得不好会陷入局部最优。"
  },
  {
    chapter: "mod2",
    name: "LBP（局部二值模式）8 邻域纹理编码",
    math: "$$\\text{LBP}(x_c, y_c) = \\sum_{p=0}^{7} s(I_p - I_c) \\cdot 2^p, \\qquad s(u) = \\begin{cases}1, & u \\ge 0 \\\\ 0, & u \\lt 0\\end{cases}$$",
    symbols: "$I_c$ 为 $3\\times 3$ 窗口中心像素值，$I_p$ 为周围 8 个邻域像素按固定起点顺时针/逆时针排列的值。",
    condition: "局部纹理描述子，对整体光照的<strong>单调增减变化</strong>具有天然不变性。",
    trap: "看清题目指定的起始格位置与顺时针/逆时针方向；中心像素自己不参与编码，且与中心相等时通常记为 $1$（$u \\ge 0$）。"
  },
  {
    chapter: "mod2",
    name: "PCA 主成分分析与 LDA 线性判别准则",
    math: "$$\\text{PCA: } \\max_{\\|w\\|=1} w^T \\Sigma w \\quad (\\text{无监督}); \\qquad \\text{LDA: } \\max_{w} \\frac{w^T S_B w}{w^T S_W w} \\quad (\\text{有监督})$$",
    symbols: "$\\Sigma$ 为中心化数据的协方差矩阵；$S_B$ 为类间散度矩阵，$S_W$ 为类内散度矩阵。",
    condition: "特征降维对比简答题的核心抓手：PCA 找数据总体方差最大的正交方向；LDA 找让“不同类拉远、同类聚紧”的方向。",
    trap: "PCA 不看类别标签，做之前必须先减均值中心化；LDA 必须用到类别标签，且 $C$ 个类别最多只能降到 $C - 1$ 维。"
  },
  {
    chapter: "mod2",
    name: "混淆矩阵四大评价指标（Accuracy / Precision / Recall / $F_1$）",
    math: "$$\\text{Acc} = \\frac{TP+TN}{TP+TN+FP+FN}, \\quad P = \\frac{TP}{TP+FP}, \\quad R = \\frac{TP}{TP+FN}, \\quad F_1 = \\frac{2PR}{P+R}$$",
    symbols: "$TP$ 真正例（预测正、实际正），$FP$ 假正例（误报），$FN$ 假负例（漏检），$TN$ 真负例。",
    condition: "分类和目标检测中的指标计算，可结合课堂的行人检测场景分析阈值取舍。",
    trap: "精准率 $P$ 分母是“预测为正的总数”（防误报）；召回率 $R$ 分母是“实际为正的总数”（防漏检）。自动驾驶行人检测宁可略多误报也要保高召回率 $R$。"
  },
  {
    chapter: "mod2",
    name: "朴素贝叶斯后验决策与 SVM 最大间隔",
    math: "$$P(y\\mid x) \\propto P(y)\\prod_{j} P(x_j\\mid y); \\qquad \\text{SVM: } \\min_{w,b}\\frac{1}{2}\\|w\\|^2 \\;\\text{s.t.}\\; y_i(w^Tx_i+b)\\ge 1, \\quad \\text{Margin} = \\frac{2}{\\|w\\|}$$",
    symbols: "$P(y)$ 为先验概率，$P(x_j\\mid y)$ 为条件似然；SVM 中 $w$ 为超平面法向量，$\\frac{2}{\\|w\\|}$ 为两类支持向量之间的几何间隔。",
    condition: "经典有监督分类器核心公式：贝叶斯拼概率，SVM 拼边界安全裕度。",
    trap: "SVM 的最终决策超平面只由<strong>支持向量</strong>决定，删掉非支持向量不改变超平面；软间隔惩罚系数 $C$ 越大越不容忍误分（易过拟合），$C$ 越小越宽容（间隔更宽）。"
  },
  {
    chapter: "mod3",
    name: "Sigmoid 与 ReLU 激活函数及导数",
    math: "$$\\sigma(z) = \\frac{1}{1+e^{-z}}, \\quad \\sigma'(z)=\\sigma(z)(1-\\sigma(z)) \\le \\frac{1}{4}; \\qquad \\text{ReLU}(z)=\\max(0,z)$$",
    symbols: "$z$ 为神经元线性加权和；$\\sigma'(z)$ 最大值在 $z=0$ 处仅为 $0.25$。",
    condition: "解释为什么深层网络用 Sigmoid 会发生梯度消失，以及为什么现代 CNN 默认首选 ReLU。",
    trap: "多层连乘 $\\le 0.25$ 的数会指数衰减到接近 0（梯度消失）；ReLU 正半轴导数恒为 1 缓解梯度消失，但负半轴恒为 0 可能引发“神经元死亡”（可用 Leaky ReLU 缓解）。"
  },
  {
    chapter: "mod3",
    name: "CNN 卷积层参数量计算（含权重共享）",
    math: "$$\\text{Params} = C_{\\text{out}} \\times (C_{\\text{in}} \\times K_h \\times K_w + 1)$$",
    symbols: "$C_{\\text{in}}$ 为输入通道数，$C_{\\text{out}}$ 为卷积核个数（即输出通道数），$K_h \\times K_w$ 为单核空间尺寸，$+1$ 为每个卷积核自带的 1 个偏置 $b$。",
    condition: "手算某层卷积需要多少可训练参数，对比全连接层说明“局部连接 + 权重共享”如何大幅减参。",
    trap: "卷积核的通道深度必须等于输入通道数 $C_{\\text{in}}$；参数量与输入图像的宽高 $(H, W)$ 无关！"
  },
  {
    chapter: "mod3",
    name: "ResNet 残差跳跃连接与梯度直通",
    math: "$$y = \\mathcal{F}(x, \\{W_i\\}) + x, \\qquad \\frac{\\partial L}{\\partial x} = \\frac{\\partial L}{\\partial y}\\left(1 + \\frac{\\partial \\mathcal{F}}{\\partial x}\\right)$$",
    symbols: "$x$ 为残差块输入，$\\mathcal{F}(x)$ 为主干堆叠卷积学到的残差映射，$+x$ 为恒等快捷连接（Identity Shortcut）。",
    condition: "解释深层网络为什么不是越深越好（退化问题），以及 ResNet 凭什么能训到上百层。",
    trap: "求导后多出的那个常数“$+1$”是一条无损梯度高速公路——即使 $\\frac{\\partial \\mathcal{F}}{\\partial x}$ 很小，梯度也能直接传回浅层，不会消失。"
  },
  {
    chapter: "mod3",
    name: "Scaled Dot-Product 自注意力与 ViT 图像分块数",
    math: "$$\\text{Attention}(Q,K,V) = \\text{softmax}\\!\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V, \\qquad N_{\\text{patch}} = \\frac{H \\times W}{P^2}$$",
    symbols: "$Q, K, V$ 分别为查询、键、值矩阵，$d_k$ 为键向量维度；ViT 将 $H\\times W$ 图像切成边长为 $P$ 的不重叠小块，总序列长度为 $N_{\\text{patch}} + 1$（加上 1 个 <code>[CLS]</code> token）。",
    condition: "Transformer / ViT 核心原理与 Patch 数量手算题。",
    trap: "除以 $\\sqrt{d_k}$ 是防止高维点积数值过大把 softmax 推到梯度几乎为 0 的饱和区；ViT 的 Patch 尺寸 $P$ 越大，序列越短速度越快，但空间细节和边缘越粗糙。"
  },
  {
    chapter: "mod4",
    name: "IoU 交并比（检测定位精度核心指标）",
    math: "$$\\text{IoU}(A, B) = \\frac{\\text{Area}(A \\cap B)}{\\text{Area}(A \\cup B)} = \\frac{\\text{Area}(A \\cap B)}{\\text{Area}(A) + \\text{Area}(B) - \\text{Area}(A \\cap B)}$$",
    symbols: "$A$ 为预测边界框，$B$ 为真实标注框（Ground Truth），取值在 $[0, 1]$ 之间。",
    condition: "判断一个预测框算不算 $TP$（常见阈值 $\\text{IoU} \\ge 0.5$），也是 NMS 去重框的核心依据。",
    trap: "算并集面积时一定要减掉一次交集面积；NMS 是在<strong>同一类别</strong>内部按置信度从高到低依次抑制与最高分框 IoU 过高的冗余框。"
  },
  {
    chapter: "mod4",
    name: "Faster R-CNN 区域提议网络（RPN）锚框总数与输出通道",
    math: "$$N_{\\text{anchors}} = H_f \\times W_f \\times k, \\qquad \\text{cls 通道} = 2k, \\quad \\text{reg 通道} = 4k$$",
    symbols: "$H_f \\times W_f$ 为主干特征图尺寸，$k$ 为每个特征点预设的 Anchor 数量（经典论文为 3 尺度 $\\times$ 3 长宽比 $= 9$）。",
    condition: "解释 RPN 如何取代耗时的 Selective Search 实现端到端两阶段检测。",
    trap: "RPN 只做二分类（前景有物体 vs 背景无物体，所以是 $2k$），不做具体几十个类别的细分；具体类别判断留给后面 RoI Pooling 之后的检测头完成。"
  },
  {
    chapter: "mod4",
    name: "YOLO v1 网格输出张量维度",
    math: "$$\\text{Output Shape} = S \\times S \\times (B \\times 5 + C)$$",
    symbols: "$S\\times S$ 为网格划分数，$B$ 为每个网格预测的边界框个数，每个框含 5 个量 $(x, y, w, h, \\text{Conf})$，$C$ 为目标总类别数。",
    condition: "YOLO 单阶段检测的课堂输出维度计算（原论文 $S=7, B=2, C=20 \\Rightarrow 7\\times 7\\times 30$）。",
    trap: "YOLO v1 中每个网格只输出<strong>一套</strong> $C$ 维类别概率（不是每个框一套！），因此当两个小目标中心落在同一个格子里时，YOLO v1 只能预测一个类别，对密集小目标表现较弱。"
  },
  {
    chapter: "mod5",
    name: "转置卷积（Transposed Convolution）插零补边与输出尺寸",
    math: "$$H_{\\text{mid}} = H_{\\text{in}} + (H_{\\text{in}}-1)(s-1) + 2(K-1), \\qquad H_{\\text{out}} = (H_{\\text{in}} - 1)s + K - 2p$$",
    symbols: "$H_{\\text{in}}$ 为输入边长，$K$ 为卷积核边长，$s$ 为转置卷积步幅，$p$ 为裁剪/填充参数（课堂基础示范 $p=0$ 时为 $(H_{\\text{in}}-1)s + K$）。",
    condition: "第 12 周随堂测试第 10 题核心公式！按课堂中间网格法：先在相邻像素间插 $s-1$ 个 0，再在外围各补 $K-1$ 圈 0，最后以<strong>步幅 1</strong> 做普通卷积。",
    trap: "若 $H_{\\text{in}}=3, K=2, s=2, p=0$：先内部插 1 个 0 变 $5\\times 5$，外围再补 $2-1=1$ 圈 0 变 $7\\times 7$，步幅 1 滑动 $2\\times 2$ 核得 $(7-2)/1+1 = 6\\times 6$。滑动步幅一定是 1，不是 2！"
  },
  {
    chapter: "mod5",
    name: "Dice 相似系数与 Dice Loss（V-Net 抗类别不平衡）",
    math: "$$\\text{DSC} = \\frac{2|X \\cap Y|}{|X| + |Y|} = \\frac{2\\sum_i p_i g_i}{\\sum_i p_i^2 + \\sum_i g_i^2}, \\qquad \\mathcal{L}_{\\text{Dice}} = 1 - \\text{DSC}$$",
    symbols: "$X$ 为预测前景像素集合（概率 $p_i$），$Y$ 为真实前景像素集合（标签 $g_i \\in \\{0,1\\}$）。",
    condition: "前景目标极小（如远处车道线、交通灯、微小病灶占比 $\\lt 1\\%$）、背景极大时替代或联合交叉熵使用。",
    trap: "Dice Loss 分子分母只聚焦于前景重叠区域，庞大的真负例背景（$p_i=0, g_i=0$）不会拉高分数，因此彻底避免模型靠“全猜背景”骗高分。"
  },
  {
    chapter: "mod5",
    name: "语义分割评价指标：像素准确率（PA）与平均交并比（mIoU）",
    math: "$$\\text{PA} = \\frac{\\sum_i p_{ii}}{\\sum_i \\sum_j p_{ij}}, \\qquad \\text{mIoU} = \\frac{1}{k+1}\\sum_{i=0}^{k} \\frac{p_{ii}}{\\sum_j p_{ij} + \\sum_j p_{ji} - p_{ii}}$$",
    symbols: "$p_{ij}$ 表示真实类别为 $i$ 但被预测为类别 $j$ 的像素数，$k+1$ 为包含背景在内的总类别数。",
    condition: "评价道路场景分割网络精度的最权威指标，自动驾驶评测（如 Cityscapes）主要看 mIoU。",
    trap: "类别极度不平衡时，PA 虚高（全预测路面和天空都能拿 90%），而 mIoU 对每一类平等求交并比再平均，能真实暴露小目标（行人、信号灯）有没有分对。"
  }
];
