(function () {
  const R = String.raw;
  window.AI_PAGES = window.AI_PAGES || [];
  window.AI_PAGES.push(
    {
      id: "u-w01",
      chapter: "mod1",
      shortTitle: "第1周 绪论与图像表示（47页）",
      title: "第一周 · 绪论、视觉任务与图像表示",
      deck: "w01",
      pptLabel: "第一周_绪论与项目要求_原版课件.pdf（47页）",
      replayLabel: "2026-09-18 录播回放（95:20）",
      slides: [
        {
          id: "w01-p001",
          pageLabel: "p.1",
          pdfPage: 1,
          src: "assets/slides_hd/w01_p001.jpg",
          title: "课程封面：人工智能与模式识别",
          level: "skip",
          explainHtml: R`<p>2026 年同济大学汽车与能源学院本科生课程封面，标明课程名称与主讲教师张元建。直接跳过进入课程引入正文。</p>`
        },
        {
          id: "w01-p002",
          pageLabel: "p.2",
          pdfPage: 2,
          src: "assets/slides_hd/w01_p002.jpg",
          title: "课程引入：视觉智能的三大基本框架",
          level: "brief",
          explainHtml: R`<p>开篇第一页就给出了贯穿整学期的核心地图。人工智能正从纯语言和内容生成走向对真实物理世界的感知与理解，而<strong>视觉</strong>是机器认识现实世界最核心的入口。</p>
          <p>无论后续学的是传统算法还是深度学习，视觉智能的基本框架始终可以概括为一条三段式主线：<strong>图像表示 → 特征提取 → 模式识别</strong>。后面几周学的像素、颜色空间属于“图像表示”，边缘、滤波、角点和卷积网络属于“特征提取”，而分类、检测、分割就属于“模式识别”。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>记住<strong>图像表示 + 特征提取 + 模式识别</strong>这三环框架。遇到简答题问视觉系统怎么搭，按这三步展开永远不会偏题。</p>`,
          teacher: [
            {
              time: "09/18 03:53–07:37",
              tag: "课堂主线",
              text: R`老师用“摄像头拍下的街景怎么变成机器能认出的车辆和行人”引出全学期内容，反复提醒把后面的成像、颜色、滤波和神经网络都放回“图像表示 → 特征提取 → 模式识别”这条主线里理解。`
            }
          ]
        },
        {
          id: "w01-p003",
          pageLabel: "p.3",
          pdfPage: 3,
          src: "assets/slides_hd/w01_p003.jpg",
          title: "课程定位：为何以计算机视觉为主线面向智能汽车",
          level: "normal",
          explainHtml: R`<p>承接上一页的框架，本页回答“人工智能与模式识别这么宽泛，为什么我们从视觉任务学起？”原因很实在：图像与视频是最直观的数据载体，能够一站式串联起表示、特征、分类、检测与分割，并且直接对接<strong>智能汽车环境感知与智能座舱</strong>应用。</p>
          <p>页中顺带介绍了本领域顶级学术会议 <strong>CVPR</strong>（Computer Vision and Pattern Recognition，CCF 推荐人工智能 A 类会议），了解其英文全称即可。</p>`
        },
        {
          id: "w01-p004",
          pageLabel: "p.4",
          pdfPage: 4,
          src: "assets/slides_hd/w01_p004.jpg",
          title: "课程学习大纲：四大模块全景",
          level: "normal",
          explainHtml: R`<p>这一页是全学期四个模块的目录地图，复习时可以用来核对自己的知识盲区：</p>
          <ul>
            <li><strong>基础认知与图像表示</strong>：概念、成像、像素分辨率与颜色空间；</li>
            <li><strong>传统视觉方法与模式识别</strong>：图像处理、分割与检测、手工特征提取、经典分类；</li>
            <li><strong>深度学习视觉方法</strong>：神经网络与反向传播、目标检测、图像分割、生成与模型适配；</li>
            <li><strong>系统分析与应用实践</strong>：性能评价指标、系统设计与典型车载应用。</li>
          </ul>`
        },
        {
          id: "w01-p005",
          pageLabel: "p.5",
          pdfPage: 5,
          src: "assets/slides_hd/w01_p005.jpg",
          title: "课程学习目标",
          level: "skip",
          explainHtml: R`<p>列出课程的三条教学达成目标：掌握基础理论方法、理解主要技术路线并设计系统模块、能开发出一个视觉识别原型。属教学规范页，快速扫过即可。</p>`
        },
        {
          id: "w01-p006",
          pageLabel: "p.6",
          pdfPage: 6,
          src: "assets/slides_hd/w01_p006.jpg",
          title: "核心概念：什么是计算机视觉（Computer Vision）",
          level: "brief",
          explainHtml: R`<p>正式给出<strong>计算机视觉（CV）</strong>的定义：研究计算机如何从数字图像或视频中获取高层次语义信息、实现对视觉内容理解的跨学科领域。用工程人话说，就是让机器自动完成人眼和大脑的视觉工作——不仅“看见”像素矩阵，还要“理解”画面里有什么、在哪里、正在干什么。</p>`,
          teacher: [
            {
              time: "09/18 11:55–15:00",
              tag: "概念区分",
              text: R`老师强调：像素本身只是一堆冰冷的数值，把数值上升为“前方 20 米有一辆车”“驾驶员正在微笑”的高层语义解释，才是计算机视觉要攻克的难关。`
            }
          ]
        },
        {
          id: "w01-p007",
          pageLabel: "p.7",
          pdfPage: 7,
          src: "assets/slides_hd/w01_p007.jpg",
          title: "核心概念：什么是模式识别（Pattern Recognition）",
          level: "brief",
          explainHtml: R`<p>紧接着与上一页对比，给出<strong>模式识别（PR）</strong>的定义：研究如何利用计算机算法自动发现数据中的统计或结构规律，并依据这些规律作出决策判断（最典型的就是把样本分到不同类别中）。</p>
          <p>把这两页合起来看就能分清二者分工：<strong>计算机视觉偏重“从图像中看懂视觉信息”，模式识别偏重“从特征数据中发现规律并分类决策”</strong>，两者在视觉识别任务中深度交织。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>实际视觉任务按输出形式分得非常细——<strong>分类</strong>输出类别标签，<strong>目标检测</strong>输出类别加位置框，<strong>语义分割</strong>给每个像素贴类别，<strong>实例分割</strong>还要区分同类的不同个体，<strong>图像变换/生成</strong>则输出一张新图。答题或做大作业时不要把不同任务混为一谈。</p>`
        },
        {
          id: "w01-p008",
          pageLabel: "p.8",
          pdfPage: 8,
          src: "assets/slides_hd/w01_p008.jpg",
          title: "典型应用（1）：自动驾驶视觉感知",
          level: "normal",
          explainHtml: R`<p>接下来连续几页展示计算机视觉与模式识别的真实落地场景，第一站就是本专业最贴近的<strong>自动驾驶</strong>。画面涵盖四项核心子任务：<strong>场景分割</strong>（像素级区分路面、天空、建筑、车辆）、<strong>交通标志识别</strong>、<strong>车辆识别</strong>与<strong>行人识别</strong>，这些内容会在第 4、5 周的车载感知专题和后续深度检测分割章节重点展开。</p>`,
          teacher: [
            {
              time: "09/18 15:00–27:50",
              tag: "应用铺垫",
              text: R`老师以自动驾驶街景为例，拆解车端如何同时完成道路可行驶区分割、交通标志读取和动态车/人追踪，为后面环境感知章节埋下伏笔。`
            }
          ]
        },
        {
          id: "w01-p009",
          pageLabel: "p.9",
          pdfPage: 9,
          src: "assets/slides_hd/w01_p009.jpg",
          title: "典型应用（2）：生物特征识别",
          level: "brief",
          explainHtml: R`<p>展示人脸识别（如 Face ID、边检通关）、指纹识别、虹膜识别和步态识别四类典型生物特征识别技术。核心认识在于：不同生物特征的采集条件、防伪难度和隐私风险各不相同，本学期大作业就聚焦在人脸身份隐私保护与表情识别的平衡上。</p>`
        },
        {
          id: "w01-p010",
          pageLabel: "p.10",
          pdfPage: 10,
          src: "assets/slides_hd/w01_p010.jpg",
          title: "案例延伸：电影中的生物特征欺骗",
          level: "skip",
          explainHtml: R`<p>借《碟中谍 5》的步态与生物识别欺骗桥段，直观说明身份认证系统面临的伪造攻击风险。纯课堂趣味引入视频页，复习可直接跳过。</p>`
        },
        {
          id: "w01-p011",
          pageLabel: "p.11",
          pdfPage: 11,
          src: "assets/slides_hd/w01_p011.jpg",
          title: "互动插图：人脸框选定位示意",
          level: "skip",
          explainHtml: R`<p>课堂演示人脸检测框选效果的过渡图片页（框出钞票上的人像区域），无考点文字，直接跳过。</p>`
        },
        {
          id: "w01-p012",
          pageLabel: "p.12",
          pdfPage: 12,
          src: "assets/slides_hd/w01_p012.jpg",
          title: "典型应用（3）：体感交互与人体姿态跟踪",
          level: "brief",
          explainHtml: R`<p>以 Xbox Kinect 体感设备为例，展示利用深度与视觉信息实时追踪人体骨骼关节点、识别手势与动作的人机交互应用。了解即可。</p>`
        },
        {
          id: "w01-p013",
          pageLabel: "p.13",
          pdfPage: 13,
          src: "assets/slides_hd/w01_p013.jpg",
          title: "典型应用（4）：体育赛事视觉分析",
          level: "brief",
          explainHtml: R`<p>展示计算机视觉在球赛转播、球员轨迹追踪、越位判定与战术数据分析中的应用，属于多目标检测与跨帧跟踪的典型延展场景，略看即可。</p>`
        },
        {
          id: "w01-p014",
          pageLabel: "p.14",
          pdfPage: 14,
          src: "assets/slides_hd/w01_p014.jpg",
          title: "典型应用（5）：工业表面缺陷检测",
          level: "brief",
          explainHtml: R`<p>展示印刷电路板（DeepPCB）和工业玻璃表面的自动视觉质检。工业缺陷检测对漏检率要求极高，常借助可控打光（如暗场照明）凸显划痕和裂纹，略看了解。</p>`
        },
        {
          id: "w01-p015",
          pageLabel: "p.15",
          pdfPage: 15,
          src: "assets/slides_hd/w01_p015.jpg",
          title: "典型应用（6）：无人超市与刷脸支付",
          level: "brief",
          explainHtml: R`<p>展示新零售场景下的顾客身份核验、商品拿取动作识别与人脸电子支付应用。了解视觉技术如何打通商业闭环即可。</p>`
        },
        {
          id: "w01-p016",
          pageLabel: "p.16",
          pdfPage: 16,
          src: "assets/slides_hd/w01_p016.jpg",
          title: "典型应用（7）：医学影像辅助诊断",
          level: "brief",
          explainHtml: R`<p>展示 CT、X 光、MRI 等医学影像中的器官分割与病灶识别。与自然街景相比，医学图像标注专业门槛高、误诊与漏诊代价大，说明不同行业场景对算法精度和可解释性的要求截然不同。</p>`,
          teacher: [
            {
              time: "09/18 27:50–38:35",
              tag: "场景意识",
              text: R`老师在串讲完各类应用后提醒：不同场景的数据分布、监督标签和误差代价完全不同，不能因为一个演示系统在某种图片上跑通，就以为它能直接照搬到所有工程场景。`
            }
          ]
        },
        {
          id: "w01-p017",
          pageLabel: "p.17",
          pdfPage: 17,
          src: "assets/slides_hd/w01_p017.jpg",
          title: "AI 2.0：生成式人工智能、多模态与智能体 AI",
          level: "normal",
          explainHtml: R`<p>把视野拉到当下最前沿的 <strong>AI 2.0</strong> 浪潮：人工智能已从单纯的判别式分类识别，迈向大语言模型（LLM）、提示词工程、AIGC 内容生成，以及能够像工作人员一样自主规划并调用工具的<strong>智能体 AI（Agentic AI）</strong>。</p>
          <p>重点看一下右侧的层次包含图，理清几个常被混用的名词：<strong>人工智能（AI） ⊃ 机器学习（ML） ⊃ 深度学习（DL）</strong>，而自然语言处理（NLP）、计算机视觉（CV）以及生成式大模型都在深度学习上产生了深度交叉。</p>`
        },
        {
          id: "w01-p018",
          pageLabel: "p.18",
          pdfPage: 18,
          src: "assets/slides_hd/w01_p018.jpg",
          title: "学科影响：2024 年诺贝尔物理学奖与化学奖",
          level: "skip",
          explainHtml: R`<p>展示 2024 年诺贝尔物理学奖（Hopfield 与 Hinton，人工神经网络奠基）与化学奖（Baker、Hassabis、Jumper，AlphaFold 蛋白质结构预测），说明神经网络和模式识别已成为驱动基础科学突破的底层方法。属背景拓展，可跳过。</p>`
        },
        {
          id: "w01-p019",
          pageLabel: "p.19",
          pdfPage: 19,
          src: "assets/slides_hd/w01_p019.jpg",
          title: "核心挑战（1）：光照变化",
          level: "brief",
          explainHtml: R`<p>看完应用前景后，接下来连续 5 页集中回答一个概念理解题：<strong>“人眼一眼就能认出的东西，为什么对计算机来说这么难？”</strong></p>
          <p>第一大挑战是<strong>光照变化</strong>：白天与黑夜、顺光与逆光、局部阴影与强反光，会让同一个物体在图像里的像素亮度剧烈漂移。如果算法死板地只看原始 RGB 像素值，一旦变天或进隧道就会彻底失效。</p>`
        },
        {
          id: "w01-p020",
          pageLabel: "p.20",
          pdfPage: 20,
          src: "assets/slides_hd/w01_p020.jpg",
          title: "核心挑战（2）：姿态与拍摄视角变化",
          level: "brief",
          explainHtml: R`<p>第二大挑战是<strong>姿态与视角变化</strong>。同一个物体（比如人体或动物），只是转个身、弯个腰或者相机换个俯仰角度，它在二维图像上投影出来的轮廓和局部相对位置就会面目全非。优秀的视觉特征必须对一定程度的视角、旋转和形变保持稳定。</p>`
        },
        {
          id: "w01-p021",
          pageLabel: "p.21",
          pdfPage: 21,
          src: "assets/slides_hd/w01_p021.jpg",
          title: "核心挑战（3）：杂乱背景与遮挡",
          level: "brief",
          explainHtml: R`<p>第三大挑战是<strong>杂乱背景与局部遮挡</strong>。图中既展示了动物保护色（前景与背景纹理颜色高度融为一体，极难分割），也展示了目标被树枝或其他物体遮住一半的情况（部分关键特征直接缺失）。自动驾驶里前车遮挡行人、树影混入车道线，正是这类难题的典型再现。</p>`
        },
        {
          id: "w01-p022",
          pageLabel: "p.22",
          pdfPage: 22,
          src: "assets/slides_hd/w01_p022.jpg",
          title: "核心挑战（4）：类内差异大与类间相似性",
          level: "brief",
          explainHtml: R`<p>第四大挑战是模式识别里最经典的本质矛盾——看图中的横向与纵向对比：</p>
          <ul>
            <li><strong>同一类别不同变化（类内差异大）</strong>：同一品种的海鸥，起飞、站立、幼鸟、成鸟的外观差异极大；</li>
            <li><strong>不同类别相似形态（类间距离小）</strong>：不同品种的海鸥放在一起，连人类外行都几乎分不出来。</li>
          </ul>
          <p>特征提取的核心追求，正是找到既能“缩小类内差异”又能“拉大类间差异”的判别特征。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>考试常考简答题：“简述计算机视觉与模式识别面临的主要挑战。”记住这五条标准要点：<strong>①光照变化；②视角与姿态变化；③遮挡与复杂背景；④尺度变化；⑤类内差异大且类间相似</strong>。</p>`,
          teacher: [
            {
              time: "09/18 38:35–44:55",
              tag: "考点总结",
              text: R`老师逐一拆解完四大挑战后强调：评价一个识别算法绝不能只拿几张干净简单的图演示，必须检验它在复杂光照、遮挡、未见过的测试样本上的泛化能力。`
            }
          ]
        },
        {
          id: "w01-p023",
          pageLabel: "p.23",
          pdfPage: 23,
          src: "assets/slides_hd/w01_p023.jpg",
          title: "案例分析：《寻找沃利》（Where's Wally?）",
          level: "brief",
          explainHtml: R`<p>用经典绘本游戏《寻找沃利》把前面所有挑战打包体验一遍：目标在画面里尺寸极小、被人群层层遮挡、周围到处都是穿着相似红白衣服的干扰项。它直观说明：单靠局部颜色块很容易找错，高难场景往往需要同时结合多尺度特征与全局上下文信息。</p>`,
          teacher: [
            {
              time: "09/18 44:55–53:30",
              tag: "课堂互动",
              text: R`老师借“找沃利”展开课堂讨论，点明局部相似不能保证识别正确，目标尺度、空间位置和上下文线索同样关键。`
            }
          ]
        },
        {
          id: "w01-p024",
          pageLabel: "p.24",
          pdfPage: 24,
          src: "assets/slides_hd/w01_p024.jpg",
          title: "课堂停顿：问题？",
          level: "skip",
          explainHtml: R`<p>绪论导入部分结束后的课堂答疑停顿页，直接跳过。</p>`
        },
        {
          id: "w01-p025",
          pageLabel: "p.25",
          pdfPage: 25,
          src: "assets/slides_hd/w01_p025.jpg",
          title: "课程学习成果要求",
          level: "skip",
          explainHtml: R`<p>列出四条标准化的课程学习成果说明（解释理论技术、设计系统模块、讨论图像处理功能、开发应用原型），属教学大纲规范页，跳过。</p>`
        },
        {
          id: "w01-p026",
          pageLabel: "p.26",
          pdfPage: 26,
          src: "assets/slides_hd/w01_p026.jpg",
          title: "课程技术双主线：传统（模型驱动）与深度学习（数据驱动）",
          level: "normal",
          explainHtml: R`<p>这页把全学期要学的具体算法按方法论清清楚楚分成两大阵营，建议考前当总目录看：</p>
          <ul>
            <li><strong>传统计算机视觉与模式识别（模型驱动）</strong>：靠人工设计数学规则和算子，依次完成目标检测与分割、手工特征提取、匹配与识别；</li>
            <li><strong>深度学习方法（数据驱动）</strong>：让多层网络直接从海量标注数据中端到端学出特征与决策，涵盖 DNN、CNN、ViT、RNN、R-CNN 系列检测、图像到图像分割以及数据增强与生成。</li>
          </ul>`
        },
        {
          id: "w01-p027",
          pageLabel: "p.27",
          pdfPage: 27,
          src: "assets/slides_hd/w01_p027.jpg",
          title: "课程考核方式说明",
          level: "brief",
          explainHtml: R`<p>原课件标注持续性考核占 60%（出勤 10% + 作业 10% + 小组大作业 40%）、期末考试占 40%。注意核对下方老师课堂口头补充的实际评分比例。</p>`,
          teacher: [
            {
              time: "09/18 53:30–60:15",
              tag: "考核提醒",
              text: R`老师在课堂实际交代本学期总评构成按出勤 10%、小组大作业 40%、期末考试 50% 执行，期末考试占比达到一半，基础概念和计算推导务必吃透。`
            }
          ]
        },
        {
          id: "w01-p028",
          pageLabel: "p.28",
          pdfPage: 28,
          src: "assets/slides_hd/w01_p028.jpg",
          title: "课程大作业题目与个人分工考核要求",
          level: "brief",
          explainHtml: R`<p>布置本学期小组大作业题目：<strong>“面向智能座舱的隐私保护人脸表情识别”</strong>——既要对人脸图像做匿名化处理以隐藏真实身份，又要尽量保留住表情信息不被破坏。每组 6 人，但采用个人独立评分（明确个人角色、汇报所负责模块、参与撰写报告并回答针对性提问）。</p>`,
          teacher: [
            {
              time: "09/18 65:30–79:00",
              tag: "大作业硬要求",
              text: R`老师重点强调：必须把原图和匿名处理后的图像送入<strong>同一套</strong>身份识别模型与表情识别模型，给出批量、量化的对比指标，并分别展示三个模型的训练验证结果，绝不能交三个彼此割裂的模型或只贴一张效果图。`
            }
          ]
        },
        {
          id: "w01-p029",
          pageLabel: "p.29",
          pdfPage: 29,
          src: "assets/slides_hd/w01_p029.jpg",
          title: "大作业暂定时间安排表",
          level: "skip",
          explainHtml: R`<p>首讲给出的大作业暂定时间节点（9/30 分组、11/27 计划书、1/1 汇报、1/10 终稿），后续课堂已统一调整为待通知。期末备考直接跳过即可。</p>`
        },
        {
          id: "w01-p030",
          pageLabel: "p.30",
          pdfPage: 30,
          src: "assets/slides_hd/w01_p030.jpg",
          title: "图像形成基础：人类视觉系统、可见光谱与针孔相机",
          level: "normal",
          explainHtml: R`<p>从这一页开始正式进入本讲的硬核专业知识——<strong>数字图像究竟是怎么形成的？</strong>页面用三张经典示意图打下物理基础：</p>
          <ol>
            <li><strong>人类视觉系统</strong>：光线经角膜、虹膜（控制进光量）和晶状体聚焦到视网膜上，由视杆和视锥细胞感光，经视神经送入大脑；</li>
            <li><strong>可见光谱</strong>：人眼仅能感知电磁波谱中极窄的一段（图中标约 $350\text{–}780\ \text{nm}$，第 4 周精确写作 $380\text{–}780\ \text{nm}$）；</li>
            <li><strong>针孔相机模型</strong>：模拟眼球成像的几何抽象。空间三维点 $(X, Y, Z)$ 经小孔直线投影到二维像平面，若将像平面等效画在光心前方并采用同向坐标，满足相似三角形关系：$u = f\dfrac{X}{Z},\; v = f\dfrac{Y}{Z}$。</li>
          </ol>`,
          noteHtml: R`<p><strong>考点/易错：</strong>针孔成像公式揭示了单目视觉的根本瓶颈——距离 $Z$ 越大成像越小，三维世界压成二维照片后<strong>丢失了深度信息（尺度歧义）</strong>，因此单靠一张普通照片无法唯一确定物体的真实距离与大小。</p>`,
          teacher: [
            {
              time: "09/18 81:05–83:25",
              tag: "成像引入",
              text: R`老师从人眼构造和针孔投影切入，把“光学成像 → 传感器采样量化 → 数字像素矩阵”整条链路串起来讲。`
            }
          ]
        },
        {
          id: "w01-p031",
          pageLabel: "p.31",
          pdfPage: 31,
          src: "assets/slides_hd/w01_p031.jpg",
          title: "针孔相机加入凸透镜的意义",
          level: "normal",
          explainHtml: R`<p>纯针孔相机有个绕不开的物理矛盾：孔开太大，同一点发出的多条光线会散开导致画面模糊；孔缩太小，进光量又极弱导致图像漆黑一片。</p>
          <p>在孔径处加入<strong>凸透镜</strong>就完美化解了这个矛盾：透镜既允许大孔径收集充足光线，又能把物体同一点射出的发散光束重新汇聚到像平面的同一个焦点上，从而同时获得明亮又清晰的实像。</p>`
        },
        {
          id: "w01-p032",
          pageLabel: "p.32",
          pdfPage: 32,
          src: "assets/slides_hd/w01_p032.jpg",
          title: "光电转换核心：CCD（电荷耦合器件）原理",
          level: "normal",
          explainHtml: R`<p>透镜把清晰的光像投射到焦平面后，还需要<strong>图像传感器</strong>把连续的光信号变成计算机能读懂的数字矩阵。<strong>CCD（电荷耦合器件）</strong>正是实现这一转换的经典元件：光敏单元利用光电效应将入射光强转化为对应数量的电荷，再有序地把电荷转移到读出端，经放大与模数转换（ADC）变为数字像素值。</p>`
        },
        {
          id: "w01-p033",
          pageLabel: "p.33",
          pdfPage: 33,
          src: "assets/slides_hd/w01_p033.jpg",
          title: "CCD 发展历史与 CMOS 传感器简介",
          level: "brief",
          explainHtml: R`<p>了解传感器简史即可：1969 年由贝尔实验室 Boyle 和 Smith 发明（获 2009 年诺贝尔物理学奖），1971 年诞生 CCD 成像器。如今在手机、车载摄像头等消费与工程领域，<strong>CMOS 图像传感器</strong>因功耗低、读出速度快、易于单片集成与成本低，已占据绝对主流。</p>`
        },
        {
          id: "w01-p034",
          pageLabel: "p.34",
          pdfPage: 34,
          src: "assets/slides_hd/w01_p034.jpg",
          title: "补充提示：专用医学成像设备",
          level: "skip",
          explainHtml: R`<p>提醒除了日常可见光相机外，X 射线、CT（计算机断层扫描）、MRI（磁共振成像）和超声成像均依赖专门的物理成像设备。纯拓展提示页，直接跳过。</p>`
        },
        {
          id: "w01-p035",
          pageLabel: "p.35",
          pdfPage: 35,
          src: "assets/slides_hd/w01_p035.jpg",
          title: "数字图像的基本单元：像素（Pixel）与空间分辨率",
          level: "normal",
          explainHtml: R`<p>光像经传感器离散化为数字图像包含两步：第一步是<strong>空间采样</strong>，即把连续画面切分成二维网格。每个最小网格单元叫做<strong>像素（pixel）</strong>，整张图像包含的像素总数（常记作宽 $\times$ 高，即 $W \times H$）就是<strong>图像分辨率</strong>。</p>
          <p>分辨率越高，单位面积内的像素格子越密，图像能呈现的空间细节越丰富；但相对应地，存储容量和后续视觉算法的计算量也会成倍上升。</p>`
        },
        {
          id: "w01-p036",
          pageLabel: "p.36",
          pdfPage: 36,
          src: "assets/slides_hd/w01_p036.jpg",
          title: "灰度量化与位深：1-bit 二值图 vs 8-bit 灰度图",
          level: "normal",
          explainHtml: R`<p>离散化的第二步是<strong>灰度量化</strong>：每个像素用多少个二进制位（bit，称为<strong>位深</strong>）来记录亮度。位深为 $b$ 时，单通道最多能表示 $2^b$ 个离散亮度等级：</p>
          <ul>
            <li><strong>1-bit 二值图</strong>：仅 $2^1 = 2$ 种取值（纯黑或纯白），丢失了全部明暗过渡；</li>
            <li><strong>8-bit 灰度图</strong>：共 $2^8 = 256$ 个灰度级（通常为 $0\text{–}255$），足以在人眼看来呈现细腻平滑的明暗渐变（见右侧 Lena 对比）。</li>
          </ul>`,
          noteHtml: R`<p><strong>考点/易错：</strong>务必分清两个不同维度——<strong>分辨率（空间采样）</strong>决定像素有多少个格子，<strong>位深（幅度量化）</strong>决定每个格子的亮度阶梯有多细，两者共同决定图像质量与大小。</p>`
        },
        {
          id: "w01-p037",
          pageLabel: "p.37",
          pdfPage: 37,
          src: "assets/slides_hd/w01_p037.jpg",
          title: "【计算练习】原始图像存储量公式与 Lena 算例",
          level: "key",
          reviewBasis: "09/18 83:25–89:45：老师讲像素、位深与存储量。",
          explainHtml: R`<p>这是第一周最核心的定量计算页！不考虑文件头和压缩编码时，一张原始数字图像占用的存储空间等于“总像素数 $\times$ 通道数 $\times$ 每通道位数”：</p>
          $$\text{原始存储量（Bytes）} = \frac{W \times H \times C \times b}{8}$$
          <p>跟着课件算一遍 $4000 \times 3000$（共 $1.2\times 10^7$ 像素，即 1200 万像素）的标准例题：</p>
          <ul>
            <li><strong>1-bit 二值 Lena 图</strong>：$4000 \times 3000 \times 1\ \text{bit} = 12\ \text{Mbits} = \dfrac{12}{8} = 1.5\ \text{MBytes}$；</li>
            <li><strong>8-bit 灰度 Lena 图</strong>：$4000 \times 3000 \times 8\ \text{bits} = 96\ \text{Mbits} = \dfrac{96}{8} = 12\ \text{MBytes}$。</li>
          </ul>`,
          noteHtml: R`<p><strong>考点/易错：</strong>①最容易丢分的是忘记 <strong>$1\ \text{Byte} = 8\ \text{bits}$</strong>，把 bit 和 Byte 混着写；②课件按十进制 $1\ \text{M} = 10^6$ 估算，如果题目专门要求 $\text{MiB}$ 则需除以 $2^{20}=1{,}048{,}576$；③该公式只适用于<strong>未压缩原始图像</strong>，JPEG/PNG 等压缩文件大小与图像纹理和压缩比有关，不能直接套此公式。</p>`,
          teacher: [
            {
              time: "09/18 83:25–89:45",
              tag: "课堂演算",
              text: R`老师在课上带着一步步换算了 4000×3000 图像在 1-bit、8-bit 与 RGB 24-bit 下的字节数，强调像素数量与位深直接决定了存储带宽与算法算力开销。`
            }
          ],
          quizIds: ["q-w01-cap"]
        },
        {
          id: "w01-p038",
          pageLabel: "p.38",
          pdfPage: 38,
          src: "assets/slides_hd/w01_p038.jpg",
          title: "不同位深（8/4/2/1 bit）的视觉质量退化对比",
          level: "normal",
          explainHtml: R`<p>直观展示同一张 Lena 图像在 8-bit（256 级）、4-bit（16 级）、2-bit（4 级）和 1-bit（2 级）量化下的观感变化。可以看到：位深降低到 4-bit 及以下时，人脸与背景原本平滑的明暗渐变会断裂成一块块生硬的色阶条带，这在图像处理中称为<strong>伪轮廓（假边缘）现象</strong>。</p>`
        },
        {
          id: "w01-p039",
          pageLabel: "p.39",
          pdfPage: 39,
          src: "assets/slides_hd/w01_p039.jpg",
          title: "彩色图像表示与存储量计算（24-bit RGB）",
          level: "normal",
          explainHtml: R`<p>把上一页的灰度存储计算扩展到彩色图：日常显示用的彩色图像为每个像素记录<strong>红（R）、绿（G）、蓝（B）</strong>三个颜色通道（$C=3$），若每通道 8 bit，则每像素共占 $24\ \text{bits}$（3 字节），也就是常说的“24 位真彩色”。</p>
          <p>同样以 $4000 \times 3000$ 分辨率计算未压缩大小：</p>
          $$4000 \times 3000 \times 8\ \text{bit} \times 3 = 288\ \text{Mbits} = 36\ \text{MBytes}$$
          <p>一张普通高分辨率彩图未压缩就要占 36 MB，若是车载多路摄像头每秒 30 帧连续传输，数据量会瞬间爆表，因此<strong>图像压缩技术</strong>在实际工程中不可或缺。</p>`
        },
        {
          id: "w01-p040",
          pageLabel: "p.40",
          pdfPage: 40,
          src: "assets/slides_hd/w01_p040.jpg",
          title: "颜色模型与颜色空间的应用分工",
          level: "normal",
          explainHtml: R`<p>不同工程任务对颜色的关注点不同，因此演化出了四类主流颜色空间，务必记住它们的<strong>一对一适用场景</strong>（了解其典型用途）：</p>
          <ul>
            <li><strong>RGB 颜色模型</strong>：面向<strong>图像显示与相机采集</strong>（屏幕发光加色混合）；</li>
            <li><strong>CMYK 颜色模型</strong>：面向<strong>图像印刷与打印</strong>（油墨吸收光的减色模型）；</li>
            <li><strong>YCrCb / YUV / YIQ 颜色模型</strong>：面向<strong>图像视频存储与压缩</strong>（把人眼敏感的亮度 Y 与不敏感的色度分量拆开，便于对色度大幅压缩）；</li>
            <li><strong>HSV 颜色模型</strong>：面向<strong>人工取色与基于颜色的目标分割</strong>（色调与明度分离，第 4 周会详解转换公式）。</li>
          </ul>`
        },
        {
          id: "w01-p041",
          pageLabel: "p.41",
          pdfPage: 41,
          src: "assets/slides_hd/w01_p041.jpg",
          title: "RGB 颜色立方体与加色混合原理",
          level: "normal",
          explainHtml: R`<p>用三维单位立方体直观表示 RGB 空间：三个坐标轴分别对应 R、G、B 通道（归一化范围 $0\text{–}1$，或 8-bit 整数 $0\text{–}255$）。RGB 属于<strong>加色模型</strong>——三路色光越叠加越亮：原点 $(0,0,0)$ 无光为纯黑，三轴全满 $(1,1,1)$ 为纯白，连接黑与白的立方体主对角线（$R=G=B$）就是全部中性灰阶。</p>`
        },
        {
          id: "w01-p042",
          pageLabel: "p.42",
          pdfPage: 42,
          src: "assets/slides_hd/w01_p042.jpg",
          title: "彩色图像的 R、G、B 三通道拆解示意",
          level: "normal",
          explainHtml: R`<p>把一幅 24-bit 彩色森林照片（图 a）拆成三张独立的单通道图像（图 b、c、d 分别对应 R、G、B 通道）。原图中红色夕阳和红叶越亮的地方，在 R 通道图里灰度就越白；而在几乎不含蓝光的位置，B 通道就一片漆黑。这种拆解能帮你直观理解彩色图在内存中就是一个 $H\times W\times 3$ 的三维数组。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>不要把“抽出某一个 R/G/B 通道”误当成“彩图转灰度图”。标准灰度图是按人眼对绿最敏感、蓝最不敏感的生理特性，对三通道做加权平均合成的。</p>`,
          teacher: [
            {
              time: "09/18 89:45–92:45",
              tag: "数据结构",
              text: R`老师通过三通道拆解图，对比单通道灰度矩阵与三通道 RGB 张量的结构差异，自然过渡到如何从像素里做目标识别。`
            }
          ]
        },
        {
          id: "w01-p043",
          pageLabel: "p.43",
          pdfPage: 43,
          src: "assets/slides_hd/w01_p043.jpg",
          title: "目标识别引入：定义待查找的目标（尼莫）",
          level: "brief",
          explainHtml: R`<p>讲完“图像是怎么用像素和通道表示的”，最后 4 页回到课程主线，用“寻找小丑鱼尼莫”的小例子串起整个视觉识别流水线。第一步先明确我们要找的目标对象长什么样。</p>`
        },
        {
          id: "w01-p044",
          pageLabel: "p.44",
          pdfPage: 44,
          src: "assets/slides_hd/w01_p044.jpg",
          title: "目标识别引入：在鱼群图像中寻找尼莫",
          level: "brief",
          explainHtml: R`<p>把尼莫混入几十条颜色花纹各异的鱼群画面里。人眼寻找它的潜意识过程其实就是三步：先扫出画面里每条独立的鱼（定位分割）→ 提取每条鱼的橙白条纹与身形（特征提取）→ 判定哪一条匹配尼莫（分类决策）。</p>`
        },
        {
          id: "w01-p045",
          pageLabel: "p.45",
          pdfPage: 45,
          src: "assets/slides_hd/w01_p045.jpg",
          title: "通用计算机视觉与模式识别系统标准流水线",
          level: "normal",
          explainHtml: R`<p>把上一页的人眼直觉正式抽象成全课程最标准的<strong>通用视觉与模式识别系统流程图</strong>：</p>
          <ol>
            <li><strong>分割 / 目标检测</strong>：先把感兴趣的目标从杂乱背景里框出来或抠出来；</li>
            <li><strong>特征提取</strong>：将目标区域里的原始像素浓缩成有区分度的特征（颜色直方图、轮廓形状、纹理或深度特征向量）；</li>
            <li><strong>分类</strong>：把特征送入分类器，输出最终类别标签（如“Nemo”或“非 Nemo”）。</li>
          </ol>
          <p>这一张框图与第 2 页的总纲首尾呼应，后续传统方法和深度学习本质上只是在不断把这三个方框做得更聪明、更鲁棒。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>遇到开放设计题（如设计一个交通标志识别、缺陷检测或表情识别系统），先把<strong>“图像预处理 → 分割/检测定位 → 特征提取 → 分类决策与性能评价”</strong>这套标准骨架画出来，再结合具体任务填方法细节，得分非常稳。</p>`
        },
        {
          id: "w01-p046",
          pageLabel: "p.46",
          pdfPage: 46,
          src: "assets/slides_hd/w01_p046.jpg",
          title: "极简模式识别示例：区分苹果与香蕉",
          level: "normal",
          explainHtml: R`<p>用最生活化的“苹果 vs 香蕉”二分类把上一页的抽象模块落地：选取<strong>颜色</strong>与<strong>形状</strong>作为两个特征，设计一条简单的规则分类器——“红色且呈圆形 → 苹果；黄色且呈长条/矩形 → 香蕉”。</p>
          <p>同时顺着这个例子就能立刻体会传统手工规则的局限：万一来了一个青苹果、或者香蕉弯成弧形、或者光线偏黄把红苹果照偏了色，写死的 <code>if-else</code> 规则就会立刻误判——这也正是后面需要学习统计分类器与深度学习的根本原因。</p>`,
          teacher: [
            {
              time: "09/18 92:45–95:20",
              tag: "首讲收尾",
              text: R`老师用苹果和香蕉收束首讲，再次点明“像素数值 → 可比较的特征 → 分类器决策”的完整思路。`
            }
          ]
        },
        {
          id: "w01-p047",
          pageLabel: "p.47",
          pdfPage: 47,
          src: "assets/slides_hd/w01_p047.jpg",
          title: "致谢尾页",
          level: "skip",
          explainHtml: R`<p>第一周课件结束页，直接进入第四周车载环境感知与颜色空间精讲。</p>`
        }
      ]
    },
    {
      id: "u-w04",
      chapter: "mod1",
      shortTitle: "第4周 车载传感器与RGB/HSV（82页）",
      title: "第四周 · 车载环境感知传感器与颜色空间",
      deck: "w04",
      pptLabel: "第四周_环境感知与颜色_课堂投影.pdf（82页，按录播整理）",
      replayLabel: "2026-10-09 录播回放（99:52）",
      slides: [
        {
          id: "w04-p001",
          pageLabel: "p.1",
          pdfPage: 1,
          src: "assets/slides_hd/w04_p001.jpg",
          title: "课程封面：第四周 车载环境感知与颜色空间",
          level: "skip",
          explainHtml: R`<p>2026-10-09 课堂投影封面页，正式进入自动驾驶环境感知传感器与颜色空间专题。直接跳过看正文。</p>`
        },
        {
          id: "w04-p002",
          pageLabel: "p.2",
          pdfPage: 2,
          src: "assets/slides_hd/w04_p002.jpg",
          title: "自动驾驶整车三层架构：感知、决策与底层控制",
          level: "normal",
          explainHtml: R`<p>承接第一周提到的自动驾驶视觉应用，本页先把视角拉高到整车系统，明确“环境感知”到底处于什么位置。整车智能化链路分成从左到右三大块：</p>
          <ul>
            <li><strong>环境感知系统</strong>（视觉传感器、激光雷达、毫米波雷达、GPS 定位）：回答“处于什么环境？我在哪？”；</li>
            <li><strong>中央处理系统</strong>（信息融合、组合定位、行为决策、路径规划）：回答“下一步该怎么走？”；</li>
            <li><strong>底层控制系统</strong>（踏板、转向、档位、附件控制）：真正把规划指令变成车辆动作。</li>
          </ul>
          <p>看清这张总图就知道：识别出行人和障碍物只是跑通了第一棒，感知输出必须既准又稳，后续决策和控制才不会出错。</p>`,
          teacher: [
            {
              time: "10/09 01:40–05:45",
              tag: "系统定位",
              text: R`老师从整车闭环切入，强调摄像头与雷达输出环境观测后还要进入融合、定位和规划，单认出前方行人只完成了感知环节。`
            }
          ]
        },
        {
          id: "w04-p003",
          pageLabel: "p.3",
          pdfPage: 3,
          src: "assets/slides_hd/w04_p003.jpg",
          title: "本章目录：传感器、雷达、车载视觉与视觉感知",
          level: "skip",
          explainHtml: R`<p>本章四节目录页：01 环境感知中的传感器、02 雷达、03 车载视觉传感器、04 视觉感知。快速扫过进入核心对比表。</p>`
        },
        {
          id: "w04-p004",
          pageLabel: "p.4",
          pdfPage: 4,
          src: "assets/slides_hd/w04_p004.jpg",
          title: "【核心总表】五大环境感知传感器优缺点与量程对比",
          level: "normal",
          explainHtml: R`<p>这是理解全章最重要的一张“总纲对比表”，后面的 50 多页其实都是把这张表里的每一种传感器拆开讲细：</p>
          <ul>
            <li><strong>激光雷达</strong>：精度高、可直接构建周边 3D 点云模型（约 200 m 以内），但易受雨雪雾影响且造价较高；</li>
            <li><strong>摄像头</strong>：能识别颜色、纹理、文字、交通标志等丰富语义，成本低、最远可视 500 m，但强依赖光照和天气，单目测距难；</li>
            <li><strong>毫米波雷达</strong>：对烟雾灰尘穿透力极强、抗干扰、测距与测速精度极高（约 200 m 以内），但角分辨率低、难以识别物体形状和类别；</li>
            <li><strong>超声波雷达</strong>：技术成熟、成本极低、抗恶劣天气强，但量程很短（约 3 m 以内，泊车专用）、角分辨率差；</li>
            <li><strong>GNSS / IMU 定位技术</strong>：广域导航定位，但在高楼林立的城区峡谷或隧道中容易丢星降精度。</li>
          </ul>`,
          noteHtml: R`<p><strong>考点/易错：</strong>可用下面的思路回答<strong>“为什么智能汽车要配置多种传感器进行融合？”</strong>答案核心在于<strong>物理测量机理天然互补</strong>：摄像头给语义色彩，毫米波给全天候距离与径向速度，激光雷达给高精度三维几何，超声波补近身盲区；同时注意，融合不是把传感器堆越多越好，必须解决<strong>时空同步</strong>与<strong>内外参标定</strong>问题。</p>`,
          teacher: [
            {
              time: "10/09 06:15–11:35",
              tag: "核心思路",
              text: R`老师逐行对照各类传感器的探测范围、环境敏感度与测量短板，强调选传感器不能只盯“最远量程”，还要综合盲区、分辨率、刷新率与目标反射特性。`
            }
          ]
        },
        {
          id: "w04-p005",
          pageLabel: "p.5",
          pdfPage: 5,
          src: "assets/slides_hd/w04_p005.jpg",
          title: "实车传感器配置案例：奥迪 A8 感知硬件布局",
          level: "brief",
          explainHtml: R`<p>以奥迪 A8 量产车为例，直观展示激光雷达、前/后视及 360° 环视摄像头、中距与长距毫米波雷达、超声波传感器在车身前格栅、保险杠和后视镜上的实际安装布局，建立整车工程感即可略看。</p>`
        },
        {
          id: "w04-p006",
          pageLabel: "p.6",
          pdfPage: 6,
          src: "assets/slides_hd/w04_p006.jpg",
          title: "整车 360° 传感器探测覆盖与 ADAS 功能分工图",
          level: "brief",
          explainHtml: R`<p>用俯视扇区图展示不同传感器如何在车身周围接力配合：长距雷达盯正前方高速巡航与碰撞预警，摄像头负责前方车道保持、标志与行人识别，角雷达和环视覆盖侧后盲区，超声波兜底泊车近距离防撞。</p>`
        },
        {
          id: "w04-p007",
          pageLabel: "p.7",
          pdfPage: 7,
          src: "assets/slides_hd/w04_p007.jpg",
          title: "章节目录过渡：02 雷达",
          level: "skip",
          explainHtml: R`<p>切换到第二节“雷达”的目录过渡页，接下来依次展开毫米波雷达、激光雷达与超声波雷达三大主动测距传感器。</p>`
        },
        {
          id: "w04-p008",
          pageLabel: "p.8",
          pdfPage: 8,
          src: "assets/slides_hd/w04_p008.jpg",
          title: "毫米波雷达定义、波长频段与探测波束分级",
          level: "normal",
          explainHtml: R`<p>正式进入第一种雷达——<strong>毫米波雷达</strong>。所谓毫米波，严格物理定义是指波长在 $1\text{–}10\ \text{mm}$ 之间的电磁波，由 $\lambda = c/f$ 换算对应频率为 <strong>$30\text{–}300\ \text{GHz}$</strong>。它广泛用于自适应巡航（ACC）、自动紧急制动（AEB）和盲区监测（BSD）。</p>
          <p>看右侧波束示意图还能抓到一个重要工程规律：<strong>探测距离越远的雷达，发射波束角越窄</strong>（例如短距 0.2–30 m 波束很宽、覆盖车侧，长距 1–280 m 波束极窄、直指远方车道）。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>行业里常把车用 $24\ \text{GHz}$ 雷达也归在毫米波雷达门类下，但按 $\lambda = c/f = (3\times 10^8)/(24\times 10^9) = 12.5\ \text{mm}$ 算，它其实略大于 $10\ \text{mm}$；而主流的 $77\ \text{GHz}$ 波长约 $3.9\ \text{mm}$，才是严格意义上的毫米波。</p>`
        },
        {
          id: "w04-p009",
          pageLabel: "p.9",
          pdfPage: 9,
          src: "assets/slides_hd/w04_p009.jpg",
          title: "毫米波雷达主动探测特性与内部硬件拆解",
          level: "brief",
          explainHtml: R`<p>点明雷达与普通相机的本质区别——雷达属于<strong>主动探测</strong>：自己主动发射电磁波并接收障碍物反射的回波，因此哪怕漆黑夜晚也不受光照限制。右侧展示整流罩、天线 PCB 板、MMIC 微波集成芯片与压铸底板等硬件构造，作常识了解。</p>`
        },
        {
          id: "w04-p010",
          pageLabel: "p.10",
          pdfPage: 10,
          src: "assets/slides_hd/w04_p010.jpg",
          title: "毫米波测距直觉：发射信号与回波信号的时间差",
          level: "normal",
          explainHtml: R`<p>接下来连续 9 页解决毫米波雷达最核心的三个问题：<strong>怎么测距离？怎么测速度？怎么测方位角？</strong></p>
          <p>本页先给测距建立直觉：雷达天线发出微波信号，打到前方目标后反射回来；回波与发射波形状一致，只是在时间轴上整体滞后了一小段时间差（示意图中 1.5 s 发出、1.9 s 收到），通过测量这个飞行时间差 $\Delta t$ 就能反推出距离。</p>`
        },
        {
          id: "w04-p011",
          pageLabel: "p.11",
          pdfPage: 11,
          src: "assets/slides_hd/w04_p011.jpg",
          title: "毫米波雷达内部信号收发流程框图",
          level: "brief",
          explainHtml: R`<p>给出毫米波雷达系统内部工作链路：发射机经发射天线向外辐射电磁波，遇目标反射后由接收天线送入接收机解调，再交由信号处理与算法模块解算距离、速度和角度，最终输出给控制电路。略看了解流程即可。</p>`
        },
        {
          id: "w04-p012",
          pageLabel: "p.12",
          pdfPage: 12,
          src: "assets/slides_hd/w04_p012.jpg",
          title: "【核心公式】毫米波雷达飞行时间测距 R = cΔt / 2",
          level: "key",
          reviewBasis: "10/09 11:50–26:50：老师讲测距、测速与测角的计算关系。",
          explainHtml: R`<p>本页给出所有雷达（毫米波、激光、超声波）最底层的<strong>往返飞行时间测距公式</strong>。图中画出车载调频连续波（FMCW）发射的三角波频率曲线与滞后 $\Delta t$ 的回波曲线，电磁波以光速 $c \approx 3\times 10^8\ \text{m/s}$ 传播，目标单程距离为：</p>
          $$R = \frac{c\Delta t}{2}$$
          <p><strong>为什么必须除以 2？</strong>因为测得的时间 $\Delta t$ 是信号“从雷达到目标（去程）+ 从目标反射回雷达（回程）”的<strong>往返总耗时</strong>，走的是两倍距离 $2R$。</p>
          <p><strong>速算演练</strong>：若测得毫米波回波延迟 $\Delta t = 1\ \mu\text{s} = 10^{-6}\ \text{s}$，则 $R = \dfrac{3\times 10^8 \times 10^{-6}}{2} = 150\ \text{m}$。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>计算题两大扣分坑：①忘记除以 2（把 150 m 误算成 300 m）；②时间单位数量级换算错（$1\ \text{ms} = 10^{-3}\ \text{s}$，$1\ \mu\text{s} = 10^{-6}\ \text{s}$，$1\ \text{ns} = 10^{-9}\ \text{s}$）。</p>`,
          teacher: [
            {
              time: "10/09 11:50–18:20",
              tag: "核心公式",
              text: R`老师重点强调往返双程除以 2 的物理来源，后续激光雷达和超声波雷达测距全部沿用同一公式，只需把传播速度替换成对应介质波速。`
            }
          ]
        },
        {
          id: "w04-p013",
          pageLabel: "p.13",
          pdfPage: 13,
          src: "assets/slides_hd/w04_p013.jpg",
          title: "多普勒效应引入：火车鸣笛的频率变化",
          level: "normal",
          explainHtml: R`<p>搞定测距后，切入毫米波雷达的看家绝活——<strong>测速</strong>，物理根基就是<strong>多普勒效应</strong>。波源与观察者发生相对运动时，接收到的波频率会偏离原始频率：目标<strong>靠近</strong>时，波阵面被挤压变密，接收频率升高（火车驶来汽笛尖锐）；目标<strong>远离</strong>时，波阵面被拉稀，接收频率降低（火车远去汽笛低沉）。</p>`
        },
        {
          id: "w04-p014",
          pageLabel: "p.14",
          pdfPage: 14,
          src: "assets/slides_hd/w04_p014.jpg",
          title: "多普勒效应拓展：电磁波的蓝移与红移",
          level: "brief",
          explainHtml: R`<p>把上一页声波的多普勒效应推广到电磁波：发光体或反射目标靠近观察者时波长变短、频率升高（偏向蓝端，称蓝移）；远离时波长拉长、频率降低（偏向红端，称红移）。毫米波正是利用回波的微小频移精准反推目标车速。</p>`
        },
        {
          id: "w04-p015",
          pageLabel: "p.15",
          pdfPage: 15,
          src: "assets/slides_hd/w04_p015.jpg",
          title: "趣味物理段子：高速把红灯看成绿灯",
          level: "skip",
          explainHtml: R`<p>课堂轻松调剂插图（把红灯蓝移看成绿灯需要 $1.6\times 10^8\ \text{km/h}$ 的超高速，超速罚单更贵），直接跳过进入下页硬核测速公式。</p>`
        },
        {
          id: "w04-p016",
          pageLabel: "p.16",
          pdfPage: 16,
          src: "assets/slides_hd/w04_p016.jpg",
          title: "【核心公式】多普勒测速与 FMCW 上下扫频差频分离",
          level: "key",
          reviewBasis: "10/09 11:50–26:50：老师讲测距、测速与测角的计算关系。",
          explainHtml: R`<p>这一页把毫米波雷达的<strong>测速数学公式</strong>完整摆了出来，务必逐行推导看懂：</p>
          <p>当目标沿雷达视线方向以相对径向速度 $V$ 运动时，电磁波经历“雷达射向目标 + 目标反射回雷达”两次多普勒效应，因此总多普勒频移 $f_d$ 与径向速度 $V$ 的基本关系为（其中波长 $\lambda = c / f_0$，$f_0$ 为中心载频）：</p>
          $$f_d = \frac{2V}{\lambda} \iff V = \frac{\lambda f_d}{2}$$
          <p>在车载<strong>三角波 FMCW 雷达</strong>中，回波既有因距离延迟导致的水平平移，又有因相对运动导致的垂直频移 $f_d$，所以上升扫频段的差频 $f_b^+$ 和下降扫频段的差频 $f_b^-$ 并不相等。将两者相减即可消去距离项，直接解出 $f_d$ 与速度 $V$：</p>
          $$f_d = \frac{f_b^- - f_b^+}{2},\qquad V = \frac{(f_b^- - f_b^+)\, c}{4 f_0}$$
          <p><strong>算例演算</strong>：对 $77\ \text{GHz}$ 雷达，波长 $\lambda = \dfrac{3\times 10^8}{77\times 10^9} \approx 3.896\ \text{mm}$；若测得多普勒频移 $f_d = 1000\ \text{Hz}$，则径向速度 $V = \dfrac{3.896\times 10^{-3} \times 1000}{2} \approx 1.948\ \text{m/s}$。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>记住两个高危考点：① $V = \lambda f_d / 2$ 中的分母 <strong>2</strong> 来自电磁波往返两次频移，别漏掉；②雷达测出的 $V$ 只是沿视线方向的<strong>径向相对速度 $v_r$</strong>，不是目标的真实合速度（比如从侧面垂直横穿马路的行人或车辆，其径向速度分量接近 0，毫米波极难仅靠多普勒测出其横穿速度）。</p>`,
          teacher: [
            {
              time: "10/09 18:20–24:35",
              tag: "测速推导",
              text: R`老师结合三角波上下扫频图，演示为什么只看单边扫频分不清“静止远车”还是“运动近车”，必须联立上升段与下降段差频把距离和速度同时解耦出来。`
            }
          ]
        },
        {
          id: "w04-p017",
          pageLabel: "p.17",
          pdfPage: 17,
          src: "assets/slides_hd/w04_p017.jpg",
          title: "3D 毫米波雷达 vs 4D 成像毫米波雷达（MIMO 虚拟孔径）",
          level: "normal",
          explainHtml: R`<p>在进入测角公式前，本页对比了两代毫米波雷达的天线排布差异：</p>
          <ul>
            <li><strong>传统 3D 毫米波雷达</strong>（距离 + 速度 + 水平方位角）：天线只在水平方向一字排开，垂直高度方向没有阵列，因此<strong>无法测出目标高度</strong>——这就是早期辅助驾驶分不清“高空龙门架 / 地面井盖”与“前方静止事故车”而出现幽灵刹车的根源；</li>
            <li><strong>4D 毫米波雷达</strong>：在水平与垂直方向同时引入 <strong>MIMO（多输入多输出）</strong> 天线阵列协同工作，在垂直方向构造出虚拟孔径，从而新增了<strong>俯仰角 / 高度维度</strong>，能够生成更接近点云的轮廓信息。</li>
          </ul>`,
          noteHtml: R`<p><strong>考点/易错：</strong>“4D 毫米波雷达”的 4D 是指<strong>距离、径向速度、水平方位角、俯仰高度</strong>这四个物理量，并不是“四个空间坐标”。</p>`
        },
        {
          id: "w04-p018",
          pageLabel: "p.18",
          pdfPage: 18,
          src: "assets/slides_hd/w04_p018.jpg",
          title: "毫米波雷达双天线相位差测角原理",
          level: "brief",
          explainHtml: R`<p>本页攻克毫米波雷达第三大核心能力——<strong>测方位角 $a_{AZ}$（记作 $\theta$）</strong>。单靠一根接收天线只能知道目标离我多远，却不知道它在左前方还是右前方；因此需要至少两根间距为 $d$ 的接收天线 RX1 和 RX2。</p>
          <p>当远方同一目标反射回来的平面电磁波以入射角 $\theta$ 斜射到两根天线上时，波到达 RX2 比到达 RX1 多走了一段几何路径差 $b = d\sin\theta$。每走一个波长 $\lambda$ 相位就变化 $2\pi$，因此两根天线收到的回波相位差 $\Delta\phi$ 满足：</p>
          $$\Delta\phi = \frac{2\pi b}{\lambda} = \frac{2\pi d\sin\theta}{\lambda} \implies \theta = \arcsin\left(\frac{\lambda\,\Delta\phi}{2\pi d}\right)$$
          <p><strong>算例演算</strong>：若天线间距取半波长 $d = \lambda / 2$，测得两路回波相位差 $\Delta\phi = \pi / 2$，代入得 $\sin\theta = \dfrac{\lambda \cdot (\pi/2)}{2\pi \cdot (\lambda/2)} = \dfrac{1}{2}$，立刻解出目标方位角 $\theta = 30^\circ$！</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>因为相位每满 $2\pi$ 就会循环绕回，为了在 $[-90^\circ, 90^\circ]$ 内由相位差唯一确定角度、不发生角度模糊，工程上常把接收天线间距限制在 $d \le \lambda/2$。学完本页，请把毫米波雷达的<strong>测距（时间差）、测速（多普勒频移）、测角（天线相位差）</strong>三大原理连成一套完整体系并做下方自测！</p>`,
          teacher: [
            {
              time: "10/09 24:35–26:50",
              tag: "测角核心",
              text: R`老师在图上标出 RX1 与 RX2 的直角三角形路径差 $b = d\sin\theta$，提醒同学们结合三角几何理解公式，不要记忆字母。`
            }
          ],
          quizIds: ["q-w04-sensor"]
        },
        {
          id: "w04-p019",
          pageLabel: "p.19",
          pdfPage: 19,
          src: "assets/slides_hd/w04_p019.jpg",
          title: "接收天线数量对角度分辨率的提升",
          level: "brief",
          explainHtml: R`<p>承接上一页的双天线测角原理，给出一句工程规律：毫米波雷达的接收天线（及 MIMO 虚拟通道）越多、孔径越宽，方位角测量精度越高，能够区分两个相邻目标的最小夹角（角度分辨率）也就越小、越清晰。记住定性结论即可。</p>`
        },
        {
          id: "w04-p020",
          pageLabel: "p.20",
          pdfPage: 20,
          src: "assets/slides_hd/w04_p020.jpg",
          title: "车载毫米波雷达两类典型规格：长距 vs 中短距",
          level: "brief",
          explainHtml: R`<p>展示典型车规产品规格示例：长距离窄带前向雷达（探测约 280 m、测速范围 $\pm 250\ \text{km/h}$、约 0.5 m 精度）和中短距宽带角雷达（30–120 m、cm 级精度）。建立量级概念即可，无需背诵具体型号数字。</p>`
        },
        {
          id: "w04-p021",
          pageLabel: "p.21",
          pdfPage: 21,
          src: "assets/slides_hd/w04_p021.jpg",
          title: "毫米波雷达按距离与频段分类（24 GHz vs 77 GHz）",
          level: "normal",
          explainHtml: R`<p>按探测距离可分为短程（$&lt;60\ \text{m}$）、中程（约 $100\ \text{m}$）和远程（$&gt;200\ \text{m}$）；按工作频段则是车载领域最常考的一组对比：</p>
          <ul>
            <li><strong>24 GHz 频段</strong>：传统多用作侧向/后向短程角雷达（盲区检测、变道辅助），探测范围宽，但频率较低、可用带宽窄、测距较近且天线尺寸较大；</li>
            <li><strong>77 GHz（76–81 GHz）频段</strong>：波长更短、天线模组更小巧、带宽更宽（距离分辨率更高）、探测距离远，已全面成为前向主雷达与新一代角雷达的主流。</li>
          </ul>`
        },
        {
          id: "w04-p022",
          pageLabel: "p.22",
          pdfPage: 22,
          src: "assets/slides_hd/w04_p022.jpg",
          title: "毫米波雷达的典型车载 ADAS 用途",
          level: "brief",
          explainHtml: R`<p>概括毫米波雷达最擅长的车端功能：以<strong>运动目标检测</strong>为主，支撑碰撞预警（FCW）、自动跟车与自适应巡航（ACC）、紧急制动（AEB）以及侧后盲区预警（BSD/LCA）。了解即可。</p>`
        },
        {
          id: "w04-p023",
          pageLabel: "p.23",
          pdfPage: 23,
          src: "assets/slides_hd/w04_p023.jpg",
          title: "毫米波雷达优缺点总结",
          level: "normal",
          explainHtml: R`<p>总结毫米波雷达的测量原理与应用特点：</p>
          <ul>
            <li><strong>核心优点</strong>：距离与速度分辨率高、探测距离远、抗电磁与环境干扰强、<strong>全天候工作（强穿透雨、雪、大雾、沙尘）</strong>、车规成熟且成本较低；</li>
            <li><strong>核心缺点</strong>：对行人和纸箱/塑料等非金属障碍物反射微弱（容易漏检）、对金属物体过于敏感（路边护栏、井盖易造成虚警）、点云极稀疏导致信息量少（难以分辨物体形状与语义类别）、角度分辨率低、传统型号缺失高度信息。</li>
          </ul>`
        },
        {
          id: "w04-p024",
          pageLabel: "p.24",
          pdfPage: 24,
          src: "assets/slides_hd/w04_p024.jpg",
          title: "参考表格：SRR/MRR/LRR 在 ADAS 中的安装配置表",
          level: "skip",
          explainHtml: R`<p>列举短程雷达（SRR，24 GHz）、中程雷达（MRR，77 GHz）与远程雷达（LRR，77 GHz）分别对应的 9 项辅助驾驶安装方位。属于工程速查对照表，考试不要求背表，跳过即可。</p>`
        },
        {
          id: "w04-p025",
          pageLabel: "p.25",
          pdfPage: 25,
          src: "assets/slides_hd/w04_p025.jpg",
          title: "工程展示：毫米波雷达硬件在环（HIL）暗室测试",
          level: "skip",
          explainHtml: R`<p>展示 dSPACE 毫米波雷达目标模拟器与硬件在环测试台架实物图，用于实验室复现多目标距离与多普勒回波。纯工程拓展页，跳过。</p>`
        },
        {
          id: "w04-p026",
          pageLabel: "p.26",
          pdfPage: 26,
          src: "assets/slides_hd/w04_p026.jpg",
          title: "激光雷达定义、光波频段与人眼安全波长权衡",
          level: "normal",
          explainHtml: R`<p>正式进入第二种核心传感器——<strong>激光雷达（LiDAR）</strong>。对照电磁波频谱图可以看到，激光雷达与毫米波雷达同属电磁波主动探测，只是工作在频率高得多的<strong>光波（近红外）频段</strong>，波长极短（微米/纳米级），因而光束极细、空间分辨率远超毫米波。</p>
          <p>页底解释了车载激光波长（常见 905 nm 或 1550 nm）为什么卡在近红外：<strong>波长不能太短</strong>（频率过高能量太强，会穿透眼球直达视网膜造成永久灼伤），也<strong>不能太长</strong>（容易被空气中的水分子强烈吸收，大幅缩短探测距离）。</p>`,
          teacher: [
            {
              time: "10/09 33:25–36:10",
              tag: "物理直觉",
              text: R`老师借电磁波谱对比毫米波与激光，强调波长越短分辨率越高，但也更容易受大气散射、水汽吸收和人眼安全限制。`
            }
          ]
        },
        {
          id: "w04-p027",
          pageLabel: "p.27",
          pdfPage: 27,
          src: "assets/slides_hd/w04_p027.jpg",
          title: "LiDAR 名称含义与三维空间扫描直觉",
          level: "normal",
          explainHtml: R`<p>LiDAR 全称 <strong>Light Detection and Ranging（光探测和测距）</strong>，也常谐音理解为“光与雷达”。单束激光只能测出前方一个点的距离；通过同时发射多束激光并让它们周期性旋转扫描，就能把周围整个场景的立体轮廓一点一点“描”出来，形成三维形态（点云）。</p>`
        },
        {
          id: "w04-p028",
          pageLabel: "p.28",
          pdfPage: 28,
          src: "assets/slides_hd/w04_p028.jpg",
          title: "激光雷达主动探测特征与多线扇形扫描示意",
          level: "brief",
          explainHtml: R`<p>概括激光雷达的四大工程特征：主动探测、自发激光束与收回波、高频多线束扇形扫描、测距精度可达厘米级（十厘米以内），能够直接输出环境的三维几何信息。略看即可。</p>`
        },
        {
          id: "w04-p029",
          pageLabel: "p.29",
          pdfPage: 29,
          src: "assets/slides_hd/w04_p029.jpg",
          title: "激光雷达飞行时间（TOF）测距链路",
          level: "normal",
          explainHtml: R`<p>拆解单个激光发射-接收通道的 <strong>TOF（Time of Flight，飞行时间）</strong> 测距全过程：</p>
          <ol>
            <li>微控制器同时触发激光控制电路与<strong>时间数字转换器（TDC）</strong>开始计时；</li>
            <li>激光器经光学准直发射窄激光脉冲，击中障碍物后漫反射回波；</li>
            <li>回波经聚焦透镜打到光电探测器（如 APD/SPAD），放大后送给 TDC 停止计时，得出精确的往返飞行时间 $\Delta t$；</li>
            <li>代入与毫米波完全一致的公式 $R = \dfrac{c\Delta t}{2}$ 得到该点距离，同时由回波信号幅值测出该目标表面的<strong>反射强度（intensity）</strong>。</li>
          </ol>`
        },
        {
          id: "w04-p030",
          pageLabel: "p.30",
          pdfPage: 30,
          src: "assets/slides_hd/w04_p030.jpg",
          title: "单线激光雷达扫描原理",
          level: "normal",
          explainHtml: R`<p>如果机身里只有一个旋转激光发射器，按极小水平角步进依次打点，旋转 $360^\circ$ 扫出的点会连成同一水平面内的一条二维轮廓线，这就是<strong>单线激光雷达</strong>。它常用于室内扫地机器人或工业 AGV 的 2D 避障与建图，但无法感知高度起伏，因此无人驾驶汽车需要多线激光雷达。</p>`
        },
        {
          id: "w04-p031",
          pageLabel: "p.31",
          pdfPage: 31,
          src: "assets/slides_hd/w04_p031.jpg",
          title: "多线激光雷达的“线数”与视场角（FOV）分布",
          level: "normal",
          explainHtml: R`<p>在垂直方向纵向排列 $N$ 个发射通道（如 16、32、64、128 线），每个通道负责一个固定俯仰角，随转台同步旋转就能同时扫出 $N$ 层立体轮廓。两个关键术语：<strong>线数</strong>（垂直激光通道数）与 <strong>FOV（视场角）</strong>，分为水平视场角（如 $360^\circ$）和垂直视场角（如图中 64 线为 $+15^\circ$ 到 $-25^\circ$）。</p>
          <p>细看图中 64 线的角度标尺：垂直线束<strong>并不是均匀排布的</strong>，而是靠近水平 $0^\circ$（看远方车辆行人的核心区域）排得更密，最上和最下两端更疏。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>“64 线激光雷达”指的是垂直方向 64 路独立扫描光束，<strong>千万不要类比成相机的 64 行连续紧密像素</strong>——相邻线束之间存在随距离迅速放大的物理空隙。</p>`
        },
        {
          id: "w04-p032",
          pageLabel: "p.32",
          pdfPage: 32,
          src: "assets/slides_hd/w04_p032.jpg",
          title: "激光雷达点云格式与三维坐标换算",
          level: "normal",
          explainHtml: R`<p>编程和考试都常问“激光雷达输出的到底是什么数据？”答案非常清晰：每一圈（一帧）扫描结果在程序里就是一个结构体数组，每个激光点包含四个核心字段——<strong><code>(x, y, z, intensity)</code></strong>，即三维空间坐标加反射强度（整帧数据还会附带时间戳）。</p>
          <p>雷达硬件直接测出来的是极坐标（测距值 $R$、通道固定俯仰角 $\omega$、当前旋转水平角 $\alpha$），驱动芯片按左侧立体几何将其转换为车体直角坐标：</p>
          $$x = R\cos\omega\sin\alpha,\qquad y = R\cos\omega\cos\alpha,\qquad z = R\sin\omega$$`,
          noteHtml: R`<p><strong>考点/易错：</strong>激光点云天然带有精确的 $(x, y, z)$ 三维几何坐标，但<strong>本身不带物体颜色和语义类别</strong>；我们在可视化软件里看到的五颜六色只是按高度 $z$ 或反射率染上的伪彩色。</p>`,
          teacher: [
            {
              time: "10/09 41:50–44:00",
              tag: "数据结构",
              text: R`老师强调一帧点云本质是离散三维点数组，点与点之间没有像图像像素那样规整的二维网格邻接关系。`
            }
          ]
        },
        {
          id: "w04-p033",
          pageLabel: "p.33",
          pdfPage: 33,
          src: "assets/slides_hd/w04_p033.jpg",
          title: "16 线激光雷达点云可视化效果",
          level: "brief",
          explainHtml: R`<p>展示 16 线激光雷达实测道路点云的典型视觉特征：以车身为中心，地面呈现一圈圈由密到疏向外扩散的同心扫描环，建筑、树木和车辆呈离散点状轮廓。直观认识点云形态即可。</p>`
        },
        {
          id: "w04-p034",
          pageLabel: "p.34",
          pdfPage: 34,
          src: "assets/slides_hd/w04_p034.jpg",
          title: "稠密点云场景与道路三维建图效果",
          level: "brief",
          explainHtml: R`<p>展示高线数激光雷达对城市十字路口、车道标线（靠高反光涂层的反射强度凸显）及周边楼宇的立体扫描效果，略看感受其建图精度。</p>`
        },
        {
          id: "w04-p035",
          pageLabel: "p.35",
          pdfPage: 35,
          src: "assets/slides_hd/w04_p035.jpg",
          title: "多线激光雷达的车周近距几何盲区",
          level: "brief",
          explainHtml: R`<p>为什么装了昂贵的车顶激光雷达，车周围还得再配补盲雷达或超声波？看这张简洁的侧视几何图就懂了：</p>
          <p>设激光雷达安装在车顶高度 $H$ 处，最向下的那一条激光束相对水平面的最大下俯角为 $\alpha$，那么这束激光打到平坦地面上的最近落点距离车身约为：</p>
          $$d_{\text{盲区}} \approx \frac{H}{\tan\alpha}$$
          <p>落在这个三角区内的低矮物体（如蹲在车旁的小孩、路沿石、宠物）激光根本照不到。安装越高（$H$ 越大）或下俯角 $\alpha$ 越小，贴身盲区就越大；实际近距探测还同时受车顶边缘遮挡和雷达硬件最小测距限制。</p>`
        },
        {
          id: "w04-p036",
          pageLabel: "p.36",
          pdfPage: 36,
          src: "assets/slides_hd/w04_p036.jpg",
          title: "激光雷达远距离点云间隔 Δs ≈ RΔθ",
          level: "brief",
          explainHtml: R`<p>前面刚说了近处有盲区，这一页接着用一道极经典的定量计算揭示激光雷达在<strong>远处的稀疏瓶颈</strong>！</p>
          <p>设激光雷达相邻两束光的垂直角间隔（角分辨率）为 $\Delta\theta$，当探测距离达到 $R$ 时，两束光在目标位置处张开的物理空间间隔约为（小角度近似下 $\tan\Delta\theta \approx \Delta\theta$，其中 $\Delta\theta$ 必须取<strong>弧度</strong>）：</p>
          $$\Delta s \approx R\,\Delta\theta \quad \text{（精确形式：}R\tan\Delta\theta\text{）}$$
          <p><strong>跟着课堂数字算一遍</strong>：角间隔 $\Delta\theta = 0.4^\circ$，距离 $R = 200\ \text{m}$，先把角度转成弧度：</p>
          $$\Delta s \approx 200 \times \left(0.4^\circ \times \frac{\pi}{180^\circ}\right) \approx 1.396\ \text{m} \approx 1.4\ \text{m}$$
          <p>一辆普通家用轿车高度也就约 $1.4\text{–}1.5\ \text{m}$！也就是说，200 m 外可能只有 1–2 条激光能扫到这辆车，如果是矮一点的散落障碍物甚至会直接漏在两条光束的缝隙之间。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>套用 $\Delta s \approx R\Delta\theta$ 时，<strong>第一铁律是把角度（°）乘以 $\pi/180$ 换算成弧度（rad）</strong>！直接拿 $200\times 0.4 = 80$ 是考场最常见失误。记住结论：<strong>量程远不等于远处分辨率高</strong>。</p>`,
          teacher: [
            {
              time: "10/09 50:30–52:40",
              tag: "课堂演算",
              text: R`老师专门停在这张图上算了 $0.4^\circ$ 在 200 m 处对应 1.4 m 间距，强调远处细小目标极易落入点云空隙导致漏检。`
            }
          ]
        },
        {
          id: "w04-p037",
          pageLabel: "p.37",
          pdfPage: 37,
          src: "assets/slides_hd/w04_p037.jpg",
          title: "点云密度实测对比（1）：50 m 处 64 线 vs 40 线",
          level: "normal",
          explainHtml: R`<p>紧承上一页公式，用同一辆车在 50 m 距离上的实测点云验证线数与点密度的关系：在 50 m 较近距离上，64 线（左）和 40 线（右）都能打出几十上百个点，清晰呈现车顶、车窗和车轮的侧面几何轮廓，64 线明显更细腻。</p>`
        },
        {
          id: "w04-p038",
          pageLabel: "p.38",
          pdfPage: 38,
          src: "assets/slides_hd/w04_p038.jpg",
          title: "点云密度实测对比（2）：100 m 处 64 线 vs 40 线",
          level: "normal",
          explainHtml: R`<p>把距离拉远一倍到 100 m，点云稀疏效应瞬间暴露无遗：40 线雷达打在整辆车上的点只剩寥寥两三排横线，64 线也仅剩几条稀疏点带。两页前后一对比，就能彻底理解为什么远距离目标类别识别必须靠<strong>高分辨率摄像头</strong>配合激光雷达。</p>`
        },
        {
          id: "w04-p039",
          pageLabel: "p.39",
          pdfPage: 39,
          src: "assets/slides_hd/w04_p039.jpg",
          title: "激光雷达主要技术路线与分类体系",
          level: "normal",
          explainHtml: R`<p>按三个常用维度梳理激光雷达家族，选择题常见名词都能在这里找到归属：</p>
          <ul>
            <li><strong>按扫描方式</strong>：机械扫描式（电机旋转）、纯固态式（相控阵 OPA、面阵 Flash）、混合固态（如 MEMS 微振镜、转镜式，当前前装量产主流）；</li>
            <li><strong>按线束数量</strong>：单线 vs 多线（4、16、32、64、128 线等）；</li>
            <li><strong>按测距原理</strong>：脉冲 TOF 法（车规主流）、相位测距法、三角测距法（多见于室内低成本扫地机）。</li>
          </ul>`
        },
        {
          id: "w04-p040",
          pageLabel: "p.40",
          pdfPage: 40,
          src: "assets/slides_hd/w04_p040.jpg",
          title: "机械式旋转激光雷达的构造与安装特点",
          level: "brief",
          explainHtml: R`<p>补充介绍最经典的机械式旋转激光雷达：内部带高速旋转光学控制部件，可实现水平 $360^\circ$ 全向扫描、测量精度高，但体积大、机械磨损影响车规寿命且价格昂贵，多用于 Robotaxi 测试车车顶。略看了解。</p>`
        },
        {
          id: "w04-p041",
          pageLabel: "p.41",
          pdfPage: 41,
          src: "assets/slides_hd/w04_p041.jpg",
          title: "激光雷达的典型车载功能与红外滤光抗干扰",
          level: "brief",
          explainHtml: R`<p>列出激光雷达主要任务：配合窄带红外滤光片滤除太阳杂光干扰，完成行人检测、车道与路沿检测、碰撞预警、自适应巡航及高精度三维环境建模。略看即可。</p>`
        },
        {
          id: "w04-p042",
          pageLabel: "p.42",
          pdfPage: 42,
          src: "assets/slides_hd/w04_p042.jpg",
          title: "激光雷达优缺点总结",
          level: "normal",
          explainHtml: R`<p>激光雷达小节收官总结，建议与 p.23 毫米波雷达直接并排背诵：</p>
          <ul>
            <li><strong>核心优点</strong>：空间分辨率高、测距精度极高（厘米级）、直接提供三维点云几何信息量丰富、主动发射近红外激光可昼夜<strong>全天时</strong>工作；</li>
            <li><strong>核心缺点</strong>：<strong>恶劣天气（大雨、大雪、浓雾、沙尘）下光束散射衰减严重、性能大降</strong>；成本相对高；车规级可靠性与外观集成难度大。</li>
          </ul>`,
          noteHtml: R`<p><strong>考点/易错：</strong>注意一字之差——<strong>全天时 ≠ 全天候</strong>！激光雷达自己打光，白天黑夜都能干活，叫“全天时”；但遇浓雾暴雨会被明显干扰，不是真正“全天候”。真正能穿透恶劣天气的全天候主力是毫米波雷达。</p>`
        },
        {
          id: "w04-p043",
          pageLabel: "p.43",
          pdfPage: 43,
          src: "assets/slides_hd/w04_p043.jpg",
          title: "超声波雷达定义与 20 kHz 频率界限",
          level: "brief",
          explainHtml: R`<p>进入第三种主动测距雷达——<strong>超声波雷达</strong>。与前面两种电磁波雷达不同，超声波是靠介质（空气）传播的<strong>机械弹性波</strong>。按频率分成三段：</p>
          <ul>
            <li><strong>次声波</strong>：$f &lt; 20\ \text{Hz}$（人耳听不到）；</li>
            <li><strong>可听声波</strong>：$20\ \text{Hz} \le f \le 20\ \text{kHz}$；</li>
            <li><strong>超声波</strong>：<strong>$f &gt; 20\ \text{kHz}$</strong>（车载探头常见 $40\ \text{kHz}$ 左右）。</li>
          </ul>
          <p>超声波传感器利用压电换能器把交变电信号转为声波发出，再将反射回来的声波转回电信号，广泛用于倒车雷达和自动泊车系统。</p>`,
          teacher: [
            {
              time: "10/09 55:20–58:50",
              tag: "常数记忆",
              text: R`老师明确划出 20 kHz 超声频界与常温空气声速 $340\ \text{m/s}$ 两个核心物理常数，强调它与电磁波在传播机制与速度量级上的天壤之别。`
            }
          ]
        },
        {
          id: "w04-p044",
          pageLabel: "p.44",
          pdfPage: 44,
          src: "assets/slides_hd/w04_p044.jpg",
          title: "超声波雷达主动探测与探头波束示意",
          level: "brief",
          explainHtml: R`<p>展示保险杠上常见的圆形超声波探头实物与锥形波束覆盖区，说明它通过主动发射超声波脉冲并监听障碍物回波实现近距距离感知。略看即可。</p>`
        },
        {
          id: "w04-p045",
          pageLabel: "p.45",
          pdfPage: 45,
          src: "assets/slides_hd/w04_p045.jpg",
          title: "超声波测距电路、温度补偿与声速公式",
          level: "brief",
          explainHtml: R`<p>看懂这张硬件框图就能拿下超声波最核心的两个考点：</p>
          <ol>
            <li><strong>往返飞行时间测距公式</strong>：标准振荡计数电路记录发射脉冲到收回回波的往返时间 $\Delta t$，代入空气声速 $v_s \approx 340\ \text{m/s}$ 计算障碍物单程距离：
              $$R = \frac{v_s\,\Delta t}{2}$$
              <strong>算例演练</strong>：测得回波耗时 $\Delta t = 10\ \text{ms} = 0.01\ \text{s}$，则 $R = \dfrac{340 \times 0.01}{2} = 1.7\ \text{m}$；</li>
            <li><strong>为什么 ECU 里专门有一个“温度补偿”模块？</strong>因为空气声速随环境温度变化显著（近似 $v_s \approx 331.5 + 0.6T$，冬夏温差 40℃ 就能带来超过 7% 的测距偏差），因此车规超声波模块必须测温修正声速。</li>
          </ol>`,
          noteHtml: R`<p><strong>考点/易错：</strong>计算题切记：①声速用 <strong>$340\ \text{m/s}$</strong>，千万别顺手套成光速 $3\times 10^8\ \text{m/s}$；②别忘把毫秒（ms）除以 1000 换成秒（s），更别忘除以 2！</p>`
        },
        {
          id: "w04-p046",
          pageLabel: "p.46",
          pdfPage: 46,
          src: "assets/slides_hd/w04_p046.jpg",
          title: "超声波雷达核心几何参数与 UPA / APA 区分",
          level: "normal",
          explainHtml: R`<p>图中用 $\alpha, \beta, R, D$ 四个几何参数刻画探头的有效探测扇区，顺便把车上两类最常听到的超声波探头分清楚：</p>
          <ul>
            <li><strong>UPA（超声波驻车辅助，即普通倒车雷达）</strong>：装在前后保险杠，要求照顾车头车尾宽范围防刮蹭，因此<strong>探测角更宽（$\alpha \approx 120^\circ$）</strong>，但<strong>最大量程短（$D \approx 2\text{–}2.5\ \text{m}$）</strong>；</li>
            <li><strong>APA（自动泊车辅助，侧向车位探头）</strong>：装在车身侧面用来扫测路边空车位，能量更集中，因此<strong>探测角更窄（$\alpha \approx 80^\circ,\,\beta \approx 0^\circ$）</strong>，<strong>最大量程更远（$D \ge 5\ \text{m}$，可达 $7\ \text{m}$）</strong>。</li>
          </ul>`
        },
        {
          id: "w04-p047",
          pageLabel: "p.47",
          pdfPage: 47,
          src: "assets/slides_hd/w04_p047.jpg",
          title: "整车 12 颗超声波雷达典型布置（8 UPA + 4 APA）",
          level: "normal",
          explainHtml: R`<p>非常经典的量产车配置图：前后保险杠各装 4 颗 <strong>UPA</strong>（共 8 颗，量程 15–250 cm，消除车头车尾贴身死角），车身两侧前后翼子板各装 2 颗 <strong>APA</strong>（共 4 颗，量程 30–500 cm，扫描侧方车位与障碍物），合力构成厘米级精度的全车近身安全防线。</p>`
        },
        {
          id: "w04-p048",
          pageLabel: "p.48",
          pdfPage: 48,
          src: "assets/slides_hd/w04_p048.jpg",
          title: "超声波雷达典型应用场景",
          level: "brief",
          explainHtml: R`<p>归纳超声波雷达的四项常见用途：近距障碍物防撞检测、倒车辅助、自动泊车入位以及部分低速/高速侧向辅助。略看即可。</p>`
        },
        {
          id: "w04-p049",
          pageLabel: "p.49",
          pdfPage: 49,
          src: "assets/slides_hd/w04_p049.jpg",
          title: "超声波雷达优缺点总结",
          level: "normal",
          explainHtml: R`<p>三大雷达优缺点对比的最后一块拼图：</p>
          <ul>
            <li><strong>核心优点</strong>：<strong>成本极低</strong>、对雨雪雾灰尘和漆黑环境穿透适应性好、近距离（厘米级）测距精度高、不怕物体表面颜色或透明玻璃干扰；</li>
            <li><strong>核心缺点</strong>：<strong>探测距离极近</strong>（仅数米，且声速慢导致高速行车刷新滞后、易受风噪和气流干扰）、<strong>对温度敏感</strong>、<strong>角分辨率极低</strong>（波束太宽，只知距离难定位精确方位），此外斜向光滑表面容易把声波反射偏离探头造成漏检，多探头同时发射还需防止互相串扰。</li>
          </ul>`
        },
        {
          id: "w04-p050",
          pageLabel: "p.50",
          pdfPage: 50,
          src: "assets/slides_hd/w04_p050.jpg",
          title: "多传感器互补实例：“超声波雷达 + 视觉”消除近距死角",
          level: "normal",
          explainHtml: R`<p>以大货车为例直观诠释传感器融合的必要性：高高装在挡风玻璃上的前视摄像头能看得很远并辨别车辆行人，但车头正下方贴近地面有一大片<strong>视觉俯视盲区</strong>；加装低位前向超声波雷达刚好把车前 5 m 内的近距盲区彻底兜住，用极低成本实现安全互补。</p>`
        },
        {
          id: "w04-p051",
          pageLabel: "p.51",
          pdfPage: 51,
          src: "assets/slides_hd/w04_p051.jpg",
          title: "应用展示：传统倒车雷达系统组成",
          level: "skip",
          explainHtml: R`<p>展示倒车防撞雷达的基本构成（超声波传感器 → 控制器 → 显示器/蜂鸣器），属于日常用车常识页，可直接跳过。</p>`
        },
        {
          id: "w04-p052",
          pageLabel: "p.52",
          pdfPage: 52,
          src: "assets/slides_hd/w04_p052.jpg",
          title: "案例展示：特斯拉 Model S 高速侧向辅助界面",
          level: "skip",
          explainHtml: R`<p>展示早期车机仪表盘上利用侧向探头辅助变道和感知邻车道障碍的实拍画面，纯案例展示页，可跳过。</p>`
        },
        {
          id: "w04-p053",
          pageLabel: "p.53",
          pdfPage: 53,
          src: "assets/slides_hd/w04_p053.jpg",
          title: "自动泊车应用：侧向超声波库位长度检测原理",
          level: "normal",
          explainHtml: R`<p>解释自动泊车系统是怎么“量出路边空车位够不够长”的：车辆以低速 $v$ 沿停放车队侧面匀速驶过，侧向 APA 超声波探头在经过前后两辆已停车辆时测得距离很近，一旦进入中间空车位，测距值突然跳变增大；直到驶过空位末端又恢复近距离。</p>
          <p>记录下这段“距离变大”的持续时间 $\Delta t_g$，在匀速近似下即可估算车位长度 $L \approx v\,\Delta t_g$；实际工程还会结合轮速里程计、探头安装位置和波束扩散角进行修正。</p>`,
          teacher: [
            {
              time: "10/09 62:35–65:10",
              tag: "工程原理",
              text: R`老师借此页讲清“以车速乘空缺时间估算车位长度”的核心思路，并提醒实际系统需要结合车身运动估计与波束张角修正误差。`
            }
          ]
        },
        {
          id: "w04-p054",
          pageLabel: "p.54",
          pdfPage: 54,
          src: "assets/slides_hd/w04_p054.jpg",
          title: "应用展示：智能泊车路径规划与环视合成",
          level: "skip",
          explainHtml: R`<p>展示测得车位后的自动泊车轨迹规划与环视俯视拼接画面，至此雷达大章全部讲完，跳过进入下一大块：光谱与颜色空间。</p>`
        },
        {
          id: "w04-p055",
          pageLabel: "p.55",
          pdfPage: 55,
          src: "assets/slides_hd/w04_p055.jpg",
          title: "章节目录过渡：03 车载视觉传感器",
          level: "skip",
          explainHtml: R`<p>切换到“03 车载视觉传感器”的目录页，老师先从光的物理本质与颜色空间（RGB / HSV）讲起，再落到车载相机硬件与道路视觉任务。</p>`
        },
        {
          id: "w04-p056",
          pageLabel: "p.56",
          pdfPage: 56,
          src: "assets/slides_hd/w04_p056.jpg",
          title: "电磁波谱全景与可见光波长范围（380–780 nm）",
          level: "normal",
          explainHtml: R`<p>把刚学完的微波/毫米波雷达、红外激光与现在的视觉相机放回同一张<strong>电磁波谱</strong>上：从左到右频率递减、波长递增，人眼以及普通可见光相机所能感知的<strong>可见光</strong>只是其中极窄的一段——波长 <strong>$380\text{–}780\ \text{nm}$</strong>（从紫光过渡到红光）。</p>`
        },
        {
          id: "w04-p057",
          pageLabel: "p.57",
          pdfPage: 57,
          src: "assets/slides_hd/w04_p057.jpg",
          title: "生理基础：物体反射光谱与人眼色觉形成",
          level: "brief",
          explainHtml: R`<p>解释“为什么树叶看起来是绿的”：太阳白光包含各种波长，树叶吸收了大部分蓝红光，把约 $550\ \text{nm}$ 的绿光反射进眼睛；视网膜上对蓝、绿、红敏感的三类视锥细胞按不同比例被激活（例如 0%、90%、10%），大脑综合三个信号强度便感知为“绿色”。</p>`
        },
        {
          id: "w04-p058",
          pageLabel: "p.58",
          pdfPage: 58,
          src: "assets/slides_hd/w04_p058.jpg",
          title: "人眼视网膜感光细胞：视杆细胞 vs 视锥细胞",
          level: "brief",
          explainHtml: R`<p>了解两类感光细胞分工：<strong>视杆细胞（Rod cells）</strong>对微弱光线极敏感，负责夜间明暗感知但不辨颜色；<strong>视锥细胞（Cone cells）</strong>分为红、绿、蓝三种，负责白天的高清彩色视觉——正是人类拥有三种视锥细胞，计算机视觉才用三个数字（R、G、B）就能欺骗人眼复现世间万物色彩。</p>`
        },
        {
          id: "w04-p059",
          pageLabel: "p.59",
          pdfPage: 59,
          src: "assets/slides_hd/w04_p059.jpg",
          title: "三类视锥细胞的光谱敏感曲线与颜色 RGB 量化",
          level: "normal",
          explainHtml: R`<p>展示蓝（峰值 420 nm）、绿（534 nm）、红（564 nm）三种视锥细胞和视杆细胞（498 nm）的相对敏感性曲线。以 $520\ \text{nm}$ 单色光为例，它同时以不同比例刺激三条曲线，因此只需把三个通道的刺激量量化为三个整数（图中示例 $R=183,\, G=234,\, B=13$），屏幕混出的光就能让人眼产生完全相同的视觉感受。</p>`
        },
        {
          id: "w04-p060",
          pageLabel: "p.60",
          pdfPage: 60,
          src: "assets/slides_hd/w04_p060.jpg",
          title: "CIE 物理三基色与 0–255 RGB 颜色立方体",
          level: "normal",
          explainHtml: R`<p>1931 年国际照明委员会（CIE）正式规定 $700\ \text{nm}$（红）、$546.1\ \text{nm}$（绿）和 $435.8\ \text{nm}$（蓝）单色光为物理三基色。在 8-bit 数字图像中，三个轴各自取值 $0\text{–}255$ 构成 RGB 颜色立方体：黑 $(0,0,0)$、白 $(255,255,255)$、黄 $(255,255,0)$、青 $(0,255,255)$、品红 $(255,0,255)$，记住这几个顶点的组合规律对读代码调色非常实用。</p>`,
          teacher: [
            {
              time: "10/09 65:20–73:50",
              tag: "色彩基础",
              text: R`老师从光谱、视锥细胞一路推到 RGB 立方体和通道数值，强调说 RGB 数值范围时一定要明确是 0–255 的 uint8 还是 0–1 的浮点归一化表示。`
            }
          ]
        },
        {
          id: "w04-p061",
          pageLabel: "p.61",
          pdfPage: 61,
          src: "assets/slides_hd/w04_p061.jpg",
          title: "RGB 单通道 0–255 亮度渐变示意",
          level: "brief",
          explainHtml: R`<p>直观展示 R、G、B 三个独立通道从 0（最暗）到 255（最亮）的连续色条，强化“每个通道值表示该基色光强、三者合成像素外观”的概念。</p>`
        },
        {
          id: "w04-p062",
          pageLabel: "p.62",
          pdfPage: 62,
          src: "assets/slides_hd/w04_p062.jpg",
          title: "海滩实景彩图的 R/G/B 分通道可视化",
          level: "brief",
          explainHtml: R`<p>把海滩彩图拆成纯红、纯绿、纯蓝三张通道图，直观对比不同景物（天空海水偏蓝、绿树偏绿、沙滩各通道均高）在三个通道上的强度分布。略看即可。</p>`
        },
        {
          id: "w04-p063",
          pageLabel: "p.63",
          pdfPage: 63,
          src: "assets/slides_hd/w04_p063.jpg",
          title: "彩色图、灰度图与二值图的矩阵存储结构",
          level: "normal",
          explainHtml: R`<p>这张对比图把计算机内存中三种基本图像的数据结构画得一清二楚：</p>
          <ul>
            <li><strong>彩色图像</strong>：由 3 个同尺寸二维矩阵堆叠成三维张量（$H \times W \times 3$），分别保存 R、G、B 数值；</li>
            <li><strong>灰度图像</strong>：单个二维矩阵（$H \times W$），每个格子的 $0\text{–}255$ 数值代表亮度（0 黑、255 白）；</li>
            <li><strong>二值图像</strong>：单个二维矩阵（$H \times W$），像素只取两个离散值（图中用 0 表示黑、255 表示白，逻辑上也可记作 0 和 1）。</li>
          </ul>`,
          noteHtml: R`<p><strong>考点/易错：</strong>两处细节常被考到：①灰度图不是“随便取 RGB 的某一个通道”，而是三通道按权重合成；②二值图在理论信息上每像素只需 1 bit，但实际写程序（如 OpenCV/MATLAB）常以 <code>uint8</code> 的 0 和 255 存放，内存仍占 1 Byte/像素。</p>`
        },
        {
          id: "w04-p064",
          pageLabel: "p.64",
          pdfPage: 64,
          src: "assets/slides_hd/w04_p064.jpg",
          title: "MATLAB 实操对照：RGB、灰度与 HSV 的维度及数据类型",
          level: "brief",
          explainHtml: R`<p>用 MATLAB 工作区真实数组验证上一页结论：原彩图 <code>I</code> 是 <code>768x1024x3 uint8</code>，转灰度后 <code>Igray</code> 变成二维 <code>768x1024 uint8</code>，而转成 HSV 后的 <code>Ihsv</code> 变为 <code>768x1024x3 double</code>（0–1 浮点型）。写代码时切记关注图像的数据类型与值域。</p>`
        },
        {
          id: "w04-p065",
          pageLabel: "p.65",
          pdfPage: 65,
          src: "assets/slides_hd/w04_p065.jpg",
          title: "【核心模型】HSV 六角锥颜色空间的几何与物理意义",
          level: "normal",
          explainHtml: R`<p>承接 RGB 过渡到本周另一大核心考点——<strong>HSV（Hue, Saturation, Value）颜色空间</strong>，又称<strong>六角锥体模型（Hexcone Model）</strong>，三个分量各有清晰的几何位置和直观含义：</p>
          <ul>
            <li><strong>色调 $H$（Hue，色度 $0^\circ\text{–}360^\circ$）</strong>：绕圆环的角度，决定“是什么颜色”——务必记住 6 个基准方位：<strong>红 $0^\circ$、黄 $60^\circ$、绿 $120^\circ$、青 $180^\circ$、蓝 $240^\circ$、品红 $300^\circ$</strong>（每隔 $60^\circ$ 一个主/补色）；</li>
            <li><strong>饱和度 $S$（Saturation，$0\text{–}1$）</strong>：离中心轴的径向距离，决定颜色有多“纯/鲜艳”。中心轴 $S=0$ 是各种灰黑白，外缘 $S=1$ 是最纯正的色彩；</li>
            <li><strong>明度 $V$（Value，$0\text{–}1$）</strong>：从锥尖向顶面的竖直高度，决定画面“有多亮”。底尖 $V=0$ 无论 $H, S$ 为何都是纯黑，顶面中心 $(S=0, V=1)$ 是纯白。</li>
          </ul>`
        },
        {
          id: "w04-p066",
          pageLabel: "p.66",
          pdfPage: 66,
          src: "assets/slides_hd/w04_p066.jpg",
          title: "【核心辨析】为什么视觉任务常要把 RGB 转成 HSV？",
          level: "normal",
          explainHtml: R`<p>比较 RGB 与 HSV 的表示方式。<strong>RGB 是面向硬件（显示器发光原理）的，HSV 是面向人眼感知与视觉处理的</strong>。</p>
          <p>在 RGB 空间里，颜色种类和光照强弱死死绑在一起——同一块红色禁令标志，太阳暴晒时可能是 $(250, 40, 35)$，树荫下就掉成了 $(110, 18, 15)$，三个通道全变，极难划定稳定阈值。而转换到 <strong>HSV 空间后，色调 $H$（是什么色）与明度 $V$（有多亮）相对解耦</strong>，光照变化主要落在 $V$ 上，红色依然稳稳停在 $H \approx 0^\circ$（或近 $360^\circ$）附近，因此提取红绿灯、红色标志、黄色车道线时，HSV 比 RGB 好用得多！</p>`
        },
        {
          id: "w04-p067",
          pageLabel: "p.67",
          pdfPage: 67,
          src: "assets/slides_hd/w04_p067.jpg",
          title: "RGB 转换到 HSV 的完整分段公式",
          level: "key",
          reviewBasis: "10/09 77:00–82:00：老师讲 RGB、HSV 的含义与转换。",
          explainHtml: R`<p>这是第四周必会手算公式！给定像素颜色先将三通道归一化到 $[0, 1]$ 得到 $(r, g, b)$（若原值为 $0\text{–}255$ 整数，先统一除以 $255$），记 $M = \max(r, g, b)$，$m = \min(r, g, b)$，$\Delta = M - m$：</p>
          $$v = M,\qquad s = \begin{cases} 0, &amp; M = 0 \\ \dfrac{M - m}{M} = 1 - \dfrac{m}{M}, &amp; M &gt; 0 \end{cases}$$
          $$h = \begin{cases} 0^\circ, &amp; M = m \\ 60^\circ \times \dfrac{g - b}{M - m} + 0^\circ, &amp; M = r \text{ 且 } g \ge b \\ 60^\circ \times \dfrac{g - b}{M - m} + 360^\circ, &amp; M = r \text{ 且 } g &lt; b \\ 60^\circ \times \dfrac{b - r}{M - m} + 120^\circ, &amp; M = g \\ 60^\circ \times \dfrac{r - g}{M - m} + 240^\circ, &amp; M = b \end{cases}$$
          <p><strong>规律速记（不用硬背！）</strong>：三个大分支分别对应“谁最大，就以谁的色环基准角起步”（红 $0^\circ$、绿 $120^\circ$、蓝 $240^\circ$），分子永远按 <strong>R→G→B→R 顺时针轮换</strong>相减（$M=r$ 用 $g-b$，$M=g$ 用 $b-r$，$M=b$ 用 $r-g$）再除以极差 $\Delta$ 乘以 $60^\circ$；若 $M=r$ 且算出负数（$g &lt; b$），加个 $360^\circ$ 拉回 $[0^\circ, 360^\circ)$ 即可！</p>
          <p><strong>手算示例</strong>：$(r, g, b) = (1,\, 0.5,\, 0)$，得 $M=1,\, m=0,\, \Delta=1$，因 $M=r$ 且 $g \ge b$，故 $h = 60^\circ\times\dfrac{0.5-0}{1} = 30^\circ$，$s = 1$，$v = 1$（纯橙色）。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>四大必防陷阱：①千万先归一化到 $[0, 1]$ 再算 $v$ 和 $s$；②当 $M = r$ 且 $g &lt; b$ 时<strong>忘记加 $360^\circ$</strong>导致算出负角度；③当 $M = m$（黑/白/灰）时 $\Delta = 0$ 不能做分母，此时色相无物理意义、约定 $h = 0^\circ$；④不同软件编码范围不同：数学和课件 $h \in [0^\circ, 360^\circ)$，MATLAB <code>rgb2hsv</code> 归一化到 $[0, 1]$，OpenCV 8-bit 图像则为适应 255 上限把 $H$ 减半存为 $0\text{–}179$。</p>`,
          teacher: [
            {
              time: "10/09 77:00–81:20",
              tag: "核心公式",
              text: R`老师逐条讲解分段公式中为什么按最大分量拆分成三段，并演示灰阶像素 $S=0$ 时色调 $H$ 不具备有效颜色区分能力。`
            }
          ],
          quizIds: ["q-w04-hsv"]
        },
        {
          id: "w04-p068",
          pageLabel: "p.68",
          pdfPage: 68,
          src: "assets/slides_hd/w04_p068.jpg",
          title: "MATLAB 实例验算：2×2 四色块 rgb2hsv 结果核对",
          level: "normal",
          explainHtml: R`<p>用 MATLAB 构造一张 2×2 的迷你四色图，直观验算上一页公式（注意 MATLAB 输出的 $H$ 除以了 $360^\circ$，落在 $[0, 1]$）：</p>
          <ul>
            <li><strong>左上纯红 $(1, 0, 0)$</strong>：$H = 0,\; S = 1,\; V = 1$；</li>
            <li><strong>右上纯黄 $(1, 1, 0)$</strong>：$H = 60^\circ/360^\circ \approx 0.167,\; S = 1,\; V = 1$；</li>
            <li><strong>左下纯蓝 $(0, 0, 1)$</strong>：$H = 240^\circ/360^\circ \approx 0.667,\; S = 1,\; V = 1$；</li>
            <li><strong>右下中灰 $(0.5, 0.5, 0.5)$</strong>：$H = 0,\; S = 0,\; V = 0.5$。</li>
          </ul>
          <p>看右下角的灰色块可以再次确认：虽然它的 $H$ 和纯红一样写着 0，但它的饱和度 $S=0$，因此工程上用 HSV 筛红色物体时，必须同时限制 <strong>$S$ 和 $V$ 不能过低</strong>，否则会把黑灰阴影全误判成红色！</p>`
        },
        {
          id: "w04-p069",
          pageLabel: "p.69",
          pdfPage: 69,
          src: "assets/slides_hd/w04_p069.jpg",
          title: "车载视觉传感器硬件构成与四类相机配置",
          level: "normal",
          explainHtml: R`<p>学完颜色表示后，最后 14 页回到车载相机硬件与道路视觉感知应用。视觉传感器由光源、镜头、图像传感器、模/数转换器（ADC）、图像处理器与图像存储器构成。</p>
          <p>按摄像头数目与视场组合，车端主流分为四种：<strong>单目</strong>（成本低，但缺直接深度）、<strong>双目</strong>（模仿双眼，通过标定和对应点视差 $d$ 按 $Z = \dfrac{fB}{d}$ 恢复三维深度）、<strong>三目</strong>（短/中/长焦三镜头分别兼顾宽视野近距和窄视野远距）、<strong>环视</strong>（4 颗鱼眼镜头拼接 $360^\circ$ 鸟瞰全景辅助泊车）。</p>`,
          teacher: [
            {
              time: "10/09 82:00–90:20",
              tag: "车载视觉",
              text: R`老师重点区分单目、双目、三目与环视的观测几何差异，指出双目恢复深度的前提是做好相机标定并找到可靠的左右图对应点。`
            }
          ]
        },
        {
          id: "w04-p070",
          pageLabel: "p.70",
          pdfPage: 70,
          src: "assets/slides_hd/w04_p070.jpg",
          title: "车载视觉传感器的安装位与核心功能清单",
          level: "brief",
          explainHtml: R`<p>展示前视、后视、侧视、内视（座舱驾驶员监控）相机的常见布置位置及其承担的功能：车道线识别、障碍物检测、交通标志与地面标线识别、红绿灯识别以及可通行空间检测。略看了解。</p>`
        },
        {
          id: "w04-p071",
          pageLabel: "p.71",
          pdfPage: 71,
          src: "assets/slides_hd/w04_p071.jpg",
          title: "车载视觉传感器的信号采集与处理链路",
          level: "normal",
          explainHtml: R`<p>与第 1 周成像原理呼应的一张清晰信号流框图：<strong>光源照亮目标 → 镜头成像 → 图像传感器（转为模拟图像电信号）→ 模数转换器（转为数字图像信号）→ 图像处理器（提取特征与压缩）→ 图像存储器</strong>。整条链条把真实三维光场一步步变成可运算的数字张量。</p>`
        },
        {
          id: "w04-p072",
          pageLabel: "p.72",
          pdfPage: 72,
          src: "assets/slides_hd/w04_p072.jpg",
          title: "车载视觉工程难点（1）：天气与极端光照变化",
          level: "normal",
          explainHtml: R`<p>相比实验室固定打光的工业相机，装在车上的视觉系统极其恶劣：第一大拦路虎是<strong>天气与光照剧烈跳变</strong>。太阳直射或潮湿路面强反光会导致相机<strong>过度曝光</strong>（画面惨白无纹理），而夜间、隧道和阴雨又会导致<strong>曝光不足</strong>（死黑一片），两头都会把特征洗掉。</p>`
        },
        {
          id: "w04-p073",
          pageLabel: "p.73",
          pdfPage: 73,
          src: "assets/slides_hd/w04_p073.jpg",
          title: "车载视觉工程难点（2）：高速运动模糊与实时性约束",
          level: "normal",
          explainHtml: R`<p>第二大拦路虎是<strong>车辆自身高速运动</strong>：车速越快，曝光瞬间像素拖影越重，容易产生<strong>运动模糊</strong>并丢失清晰纹理；同时高车速意味着感知留给决策和刹车的响应窗口极短，如果一味盲目提高图像分辨率把算力拖慢，等算法算完结果，车辆早已开出十几米，规划拿到的就是“过时的环境状态”。</p>`
        },
        {
          id: "w04-p074",
          pageLabel: "p.74",
          pdfPage: 74,
          src: "assets/slides_hd/w04_p074.jpg",
          title: "道路视觉感知的四大核心对象",
          level: "brief",
          explainHtml: R`<p>总括车载视觉需要看懂的四类目标：①行驶路径与道路（结构化车道线及非结构化可行驶路面）；②周边物体（车、人、动静障碍与交通标志）；③驾驶状态；④驾驶环境。作承上启下的过渡页浏览即可。</p>`
        },
        {
          id: "w04-p075",
          pageLabel: "p.75",
          pdfPage: 75,
          src: "assets/slides_hd/w04_p075.jpg",
          title: "典型道路视觉任务（1）：车道线检测定义",
          level: "brief",
          explainHtml: R`<p>车道线检测用于确定自车相对本车道和相邻车道的精确横向位置与方向，是车道偏离预警（LDW）和车道保持辅助（LKA）的基础前提。略看进入后续难点与方法。</p>`
        },
        {
          id: "w04-p076",
          pageLabel: "p.76",
          pdfPage: 76,
          src: "assets/slides_hd/w04_p076.jpg",
          title: "车道线检测的四大复杂路况难点",
          level: "normal",
          explainHtml: R`<p>列举真实道路上最容易让车道线算法“翻车”的四种工况：①复杂光照与树影/护栏阴影干扰；②前车或行人遮挡标线；③标线磨损褪色、积水反光；④大曲率弯道、匝道分汇流等复杂几何线型。因此验证算法绝不能只用几张清晰直道图。</p>`
        },
        {
          id: "w04-p077",
          pageLabel: "p.77",
          pdfPage: 77,
          src: "assets/slides_hd/w04_p077.jpg",
          title: "基于传统视觉的车道线检测流水线",
          level: "normal",
          explainHtml: R`<p>这是传统模型驱动视觉方法（手工特征 + 启发式规则）的教科书级范例，分为<strong>基于道路特征</strong>和<strong>基于道路模型</strong>两类。记住右侧流程图的核心处理链路：</p>
          <p><strong>获取图像 → 划分并提取感兴趣区域（ROI，先裁掉无关天空只看路面）→ 灰度化与边缘处理（提取标线梯度边缘）→ 二值化 → 几何模型拟合与车道线识别（如 Hough 变换直线/曲线拟合）</strong>。同时引入首帧定位 + 后续帧跟踪 ROI 的思路以提升实时性。</p>`
        },
        {
          id: "w04-p078",
          pageLabel: "p.78",
          pdfPage: 78,
          src: "assets/slides_hd/w04_p078.jpg",
          title: "基于深度学习的车道线检测（LaneNet / H-Net）",
          level: "normal",
          explainHtml: R`<p>承接上一页的痛点：传统车道线算法依赖大量手工滤波与阈值调参，遇到阴影、磨损或复杂弯道鲁棒性很差。深度学习改用神经网络取代手工滤波算子，把车道线检测建模为<strong>像素级分类或实例分割问题</strong>（如 LaneNet 用双分支同时输出二值车道分割与车道实例嵌入，再结合 H-Net 预测透视变换矩阵完成弯道拟合）。</p>`
        },
        {
          id: "w04-p079",
          pageLabel: "p.79",
          pdfPage: 79,
          src: "assets/slides_hd/w04_p079.jpg",
          title: "视觉行人检测对比：可见光相机 vs 红外热成像",
          level: "normal",
          explainHtml: R`<p>对比两种车载行人检测视觉方案的互补性：</p>
          <ul>
            <li><strong>可见光相机</strong>：硬件成本低、画面符合人眼习惯、细节纹理丰富，但受光照约束极大，夜间无路灯或恶劣雨雾下几乎失效；</li>
            <li><strong>红外热成像相机</strong>：捕捉人体发出的热红外辐射成像，<strong>完全不依赖外部光照</strong>，在夜间对向强远光眩目、浓雾昏暗环境下具有无可替代的夜视预警优势（但成本偏高、缺乏常规色彩纹理）。</li>
          </ul>`
        },
        {
          id: "w04-p080",
          pageLabel: "p.80",
          pdfPage: 80,
          src: "assets/slides_hd/w04_p080.jpg",
          title: "传统视觉交通信号灯检测思路",
          level: "brief",
          explainHtml: R`<p>介绍传统交通信号灯检测的两条常见思路：利用红黄绿高饱和颜色（常转 HSV 空间）和圆形边缘等浅层特征筛选候选框，并配合背景抑制滤除车尾灯、霓虹灯等伪目标干扰。略看了解。</p>`
        },
        {
          id: "w04-p081",
          pageLabel: "p.81",
          pdfPage: 81,
          src: "assets/slides_hd/w04_p081.jpg",
          title: "课堂翻页过渡：章节目录页",
          level: "skip",
          explainHtml: R`<p>临近下课老师翻回目录页核对进度的短暂投影画面，无新知识点，直接跳过。</p>`
        },
        {
          id: "w04-p082",
          pageLabel: "p.82",
          pdfPage: 82,
          src: "assets/slides_hd/w04_p082.jpg",
          title: "交通标志象形识别预处理：尺寸归一化与 Otsu 自动阈值",
          level: "normal",
          explainHtml: R`<p>本讲最后一页给出传统交通标志识别的典型预处理两步曲：</p>
          <ol>
            <li><strong>尺寸归一化</strong>：先把切出来的不同大小标志候选区域统一缩放到固定分辨率（课堂示例为 $48 \times 48$ 像素），保证送入分类器的特征维度一致；</li>
            <li><strong>Otsu（大津法）自动阈值二值分割</strong>：为了削弱光照不均、局部阴影和边缘背景杂物的干扰，在分类前利用灰度自动阈值把标志里的象形图案（如箭头、禁鸣喇叭）干净地分离出来。</li>
          </ol>`,
          noteHtml: R`<p><strong>考点/易错：</strong>记住这两步背后的通用思想——<strong>“尺度统一 + 去光照背景干扰”</strong>；至于具体尺寸 $48\times 48$ 是此例的工程设定，实际网络输入尺寸按模型要求而定。此外，交通灯与标志不能只凭颜色判断，还必须结合形状、位置和上下文。</p>`,
          teacher: [
            {
              time: "10/09 90:20–95:00",
              tag: "承上启下",
              text: R`老师快速串讲完车道线、行人及交通标志视觉应用后收课，下周开头会衔接复盘这部分视觉感知，随即转入神经网络与反向传播公式推导。`
            }
          ]
        }
      ]
    },
    {
      id: "u-w05",
      chapter: "mod1",
      shortTitle: "第5周 车载视觉与反向传播（19页）",
      title: "第五周 · 车载视觉感知、自动微分与 BP 反向传播",
      deck: "w05",
      pptLabel: "第五周_车载视觉与反向传播_课堂投影.pdf（19页，按录播整理）",
      replayLabel: "2026-10-16 录播回放（99:52）",
      slides: [
        {
          id: "w05-p001",
          pageLabel: "p.1",
          pdfPage: 1,
          src: "assets/slides_hd/w05_p001.jpg",
          title: "课前回顾：车载视觉传感器与双目视差测距原理",
          level: "normal",
          explainHtml: R`<p>开场承接上周的雷达与视觉感知：先复盘主动雷达往返飞行时间公式 $R = v\Delta t / 2$，再回到车载视觉传感器（单目、双目、三目、环视）。重点补牢一个双目立体视觉的核心公式——在左右相机完成标定且正确找到同一物点的左右像点后，目标深度 $Z$ 与像素视差 $d$ 成反比：</p>
          $$Z = \frac{f B}{d}$$
          <p>其中 $B$ 为两镜头光心之间的基线距离，$f$ 为焦距（与视差 $d$ 取一致的像素单位）。越近的物体左右眼视差越大，越远视差越小、测距精度越快衰减。</p>`,
          teacher: [
            {
              time: "10/16 00:27–04:18",
              tag: "课前回顾",
              text: R`老师先温习主动雷达测距为什么除以 2，再区分单目与双目相机，点出相机只能输出原始像素，要认出车和人还必须依靠后续的检测、分割和学习算法。`
            }
          ]
        },
        {
          id: "w05-p002",
          pageLabel: "p.2",
          pdfPage: 2,
          src: "assets/slides_hd/w05_p002.jpg",
          title: "道路视觉感知复盘：车道线检测的复杂环境干扰",
          level: "brief",
          explainHtml: R`<p>快速衔接上周的车道线检测四类难题（强逆光阴影、前车遮挡、标线磨损反光、弯道分汇流），说明真实道路变数极多，传统靠人工硬写滤波和阈值规则的方法很难稳健应对，必须转向从数据中自动学习的模型。</p>`
        },
        {
          id: "w05-p003",
          pageLabel: "p.3",
          pdfPage: 3,
          src: "assets/slides_hd/w05_p003.jpg",
          title: "多传感器融合应用：视觉与激光雷达联合车辆检测",
          level: "normal",
          explainHtml: R`<p>把第 4 周学的两种主力传感器真正融合起来看：相机提供丰富外观、颜色与类别语义，但怕逆光夜暗且单目测距不准；激光雷达给出高精度三维位置，但点云稀疏、没有纹理颜色。工程上通过建立<strong>激光雷达、摄像头与车体之间的内外参坐标转换模型</strong>，把三维点云精准投影到二维图像像素坐标系上，实现优势互补的目标检测与跟踪。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>三维点云投影到相机图像必须具备两项严格前提：①标定好的<strong>相机内参</strong>与<strong>雷达-相机外参</strong>（旋转平移矩阵）；②处理好不同传感器之间的<strong>时间戳同步</strong>、视场差异与遮挡，绝不能把两个坐标系的数值直接相加。</p>`,
          teacher: [
            {
              time: "10/16 10:00–22:00",
              tag: "融合要点",
              text: R`老师讲解车道线、行人及车辆检测时，重点强调点云与图像融合依赖精准的外参标定和时间对齐。`
            }
          ]
        },
        {
          id: "w05-p004",
          pageLabel: "p.4",
          pdfPage: 4,
          src: "assets/slides_hd/w05_p004.jpg",
          title: "交通标志识别衔接：从预处理迈向神经网络分类",
          level: "brief",
          explainHtml: R`<p>复盘交通标志象形识别的 48×48 尺寸归一化与 Otsu 自动阈值去阴影预处理，顺势抛出核心问题：把图像矩阵变成统一尺寸的数字后，<strong>神经网络内部究竟靠什么公式把像素算成类别，又怎么从误差里自己学会调参数？</strong>下一秒正式进入全周最硬核的深度学习底层推导！</p>`,
          teacher: [
            {
              time: "10/16 22:00–25:00",
              tag: "转场过渡",
              text: R`老师收束车载视觉传感部分，正式切入神经网络、自动微分与 BP 反向传播的核心数学推导。`
            }
          ]
        },
        {
          id: "w05-p005",
          pageLabel: "p.5",
          pdfPage: 5,
          src: "assets/slides_hd/w05_p005.jpg",
          title: "像素展平、加权求和与数轴激活压缩",
          level: "normal",
          explainHtml: R`<p>以经典的 $28\times 28$ 手写数字识别为例，把二维灰度图像按行展开拉直，就得到一个 $784$ 维的输入向量 $(a_1, a_2, \dots, a_n)$，每个分量就是对应像素的亮度值。</p>
          <p>下一层中的每一个神经元，都会把上一层所有输入分别乘上各自的连接权重再求和：</p>
          $$z = w_1 a_1 + w_2 a_2 + w_3 a_3 + \dots + w_n a_n$$
          <p>但这个线性加权和的取值可能是从 $-\infty$ 到 $+\infty$ 的任意实数。为了防止数值在层层传递中爆炸失控、并给神经元引入明确的“激活程度”，需要用一个非线性函数把整根实数轴平滑压缩到有限区间（例如 $(0, 1)$），这就是<strong>激活函数</strong>登场的直接动机。</p>`,
          teacher: [
            {
              time: "10/16 25:00–29:00",
              tag: "直觉建立",
              text: R`老师借手写数字像素展平动画演示全连接层怎么把 784 个像素汇总给下一层神经元，并说明为什么要把无界加权和压缩到固定激活区间。`
            }
          ]
        },
        {
          id: "w05-p006",
          pageLabel: "p.6",
          pdfPage: 6,
          src: "assets/slides_hd/w05_p006.jpg",
          title: "【核心公式】单神经元方程、Sigmoid 激活、偏置与矩阵展开",
          level: "key",
          reviewBasis: "10/16 25:00–44:30：神经元、全连接矩阵、损失与参数更新。",
          explainHtml: R`<p>在上一页加权求和的基础上补上<strong>偏置 $b$（Bias）</strong>并套入 <strong>Sigmoid 激活函数 $\sigma$</strong>，就得到第 1 层第 0 个神经元的完整计算公式：</p>
          $$a_0^{(1)} = \sigma\left(w_{0,0}a_0^{(0)} + w_{0,1}a_1^{(0)} + \dots + w_{0,n}a_n^{(0)} + b_0\right)$$
          <p>其中课堂重点使用的 <strong>Sigmoid 函数及其导数</strong>（反向传播时会用到）：</p>
          $$\sigma(z) = \frac{1}{1 + e^{-z}},\qquad \sigma'(z) = \sigma(z)\bigl(1 - \sigma(z)\bigr)$$
          <p>当本层有多个神经元时，不必一个个写冗长的求和式——把所有权重排成矩阵 $W$，上一层输出排成列向量 $a^{(0)}$，每个神经元的偏置排成列向量 $b$，整层计算瞬间变成一次整齐的<strong>矩阵乘向量再加偏置向量</strong>！</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>需要理解的两个概念：①<strong>偏置 $b$ 有什么用？</strong>它调节神经元被激活的难易门槛，使输入全为 0 时也能有非零仿射输出、决策超平面不必死过原点（注意：偏置不等于图像的“平移不变性”！）；②<strong>为什么必须加非线性激活函数 $\sigma$？</strong>因为线性变换复合线性变换还是线性变换——没有非线性激活，叠 100 层网络在数学上也完全等价于 1 层线性回归，失去拟合复杂模式的能力！</p>`
        },
        {
          id: "w05-p007",
          pageLabel: "p.7",
          pdfPage: 7,
          src: "assets/slides_hd/w05_p007.jpg",
          title: "【必会维度自检】全连接层前向矩阵方程 a = σ(Wa + b)",
          level: "key",
          reviewBasis: "10/16 25:00–44:30：神经元、全连接矩阵、损失与参数更新。",
          explainHtml: R`<p>把上一页的大括号展开浓缩成深度学习里最经典的一行前向传播公式（采用列向量约定）：</p>
          $$z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)},\qquad a^{(l)} = \sigma\bigl(z^{(l)}\bigr)$$
          <p><strong>考试与写代码最实用的“矩阵维度自检法”</strong>：设上一层有 $n_{l-1}$ 个单元、本层有 $n_l$ 个单元，则每一项的形状严格锁定为：</p>
          <ul>
            <li>上一层激活列向量 $a^{(l-1)}$：$n_{l-1} \times 1$；</li>
            <li>本层权重矩阵 $W^{(l)}$：<strong>$n_l \times n_{l-1}$</strong>（注意是“本层行数 $\times$ 上层列数”！<strong>一行</strong>表示本层某一个神经元接收上一层全部输入的权重，<strong>一列</strong>表示上一层某一个输入对本层所有神经元的影响）；</li>
            <li>偏置 $b^{(l)}$、预激活 $z^{(l)}$ 与激活输出 $a^{(l)}$：均为 $n_l \times 1$ 列向量。</li>
          </ul>
          <p>这样 $(n_l \times n_{l-1}) \cdot (n_{l-1} \times 1) + (n_l \times 1) = (n_l \times 1)$，只要内维对齐就不会把矩阵乘反！</p>`,
          teacher: [
            {
              time: "10/16 29:00–35:30",
              tag: "维度检查",
              text: R`老师强调：读懂权重矩阵每一行和每一列的物理含义、随时用矩阵尺寸检查公式对不对，是吃透前向传播和反向传播最直接的办法。`
            }
          ]
        },
        {
          id: "w05-p008",
          pageLabel: "p.8",
          pdfPage: 8,
          src: "assets/slides_hd/w05_p008.jpg",
          title: "深度学习两大基石：反向传播（BP）与卷积神经网络（CNN）",
          level: "normal",
          explainHtml: R`<p>在进入参数训练推导之前，先定位神经网络发展史上的两座里程碑：</p>
          <ul>
            <li><strong>反向传播（BP）算法</strong>（鲁梅尔哈特 Rumelhart、辛顿 Hinton 等推动）：解决了多层神经网络中海量隐藏层权重如何高效计算梯度并迭代学习的核心难题，是现代所有深度网络的训练引擎；</li>
            <li><strong>卷积神经网络（CNN）</strong>（杨立昆 LeCun 等奠基，1989）：前面把 $28\times 28$ 图像直接展平进全连接层，会彻底破坏像素之间的二维空间邻接结构、参数量也极其庞大；CNN 用<strong>局部感受野</strong>和<strong>可学习的共享卷积核</strong>直接在二维图像上逐层提取边缘、纹理到物体部件，长期统治计算机视觉领域。</li>
          </ul>`,
          teacher: [
            {
              time: "10/16 35:30–39:00",
              tag: "结构对比",
              text: R`老师指出全连接网络展平图像会丢失空间结构，而 CNN 的卷积核不像传统滤波那样手工写死，而是可以靠训练自动学出来的。`
            }
          ]
        },
        {
          id: "w05-p009",
          pageLabel: "p.9",
          pdfPage: 9,
          src: "assets/slides_hd/w05_p009.jpg",
          title: "【核心原理】损失函数、导数方向与梯度下降更新公式",
          level: "key",
          reviewBasis: "10/16 25:00–44:30：神经元、全连接矩阵、损失与参数更新。",
          explainHtml: R`<p>前向传播只解决了“给定参数怎么算出预测值”，现在解决最核心的问题——<strong>“预测错了，参数往哪调才能让误差变小？”</strong></p>
          <p>课件用一个极简三层网络（输入时间 $t \to$ 隐藏层 $h=\tanh(w_1 t+b_1) \to$ 输出位移 $x=w_2 h+b_2$，平方损失 $L=(x-x_{\text{真实}})^2$）配“闭眼下山找谷底”的比喻讲透<strong>梯度下降（Gradient Descent）</strong>：</p>
          <ul>
            <li>导数 $\dfrac{\partial L}{\partial w}$ 刻画当前参数位置处损失曲面的斜率（局部变化率）；</li>
            <li>若 $\dfrac{\partial L}{\partial w} &gt; 0$，往右增大 $w$ 会上坡（损失变大），因此应该<strong>向左减小 $w$</strong>；</li>
            <li>若 $\dfrac{\partial L}{\partial w} &lt; 0$，往右增大 $w$ 刚好下坡（损失变小），因此应该<strong>向右增大 $w$</strong>。</li>
          </ul>
          <p>两种情况合二为一，就得到贯穿全部机器学习的<strong>梯度下降参数更新公式</strong>（其中的减号表示沿负梯度方向走）：</p>
          $$w_{\text{新}} = w_{\text{旧}} - \alpha \cdot \frac{\partial L}{\partial w}\qquad (\alpha &gt; 0\ \text{为学习率，也常记作 }\eta)$$`,
          noteHtml: R`<p><strong>考点/易错：</strong>①导数正负只保证在<strong>当前点足够小的邻域内</strong>沿负梯度走损失下降，绝不是全局正比关系；②<strong>学习率 $\alpha$ 的影响</strong>：太小导致收敛龟速，<strong>太大则会一步跨过谷底造成剧烈震荡甚至发散（损失越更新越大）</strong>！</p>`,
          teacher: [
            {
              time: "10/16 39:00–44:30",
              tag: "梯度下降",
              text: R`老师细抠了导数正负号与减号配合的逻辑，特别提醒梯度下降并不保证任意学习率下每一步都必然降低损失。`
            }
          ]
        },
        {
          id: "w05-p010",
          pageLabel: "p.10",
          pdfPage: 10,
          src: "assets/slides_hd/w05_p010.jpg",
          title: "手动链式求导的复杂度瓶颈与自动微分的提出",
          level: "normal",
          explainHtml: R`<p>有了梯度下降公式，接下来的关键就是<strong>怎么算出损失 $L$ 对每一个参数的偏导数</strong>。对上一页那个只有 4 个参数 $(w_1, b_1, w_2, b_2)$ 的小网络，用微积分<strong>链式法则</strong>手算 $w_2$ 的导数已经要拆成几步：</p>
          $$\frac{\partial L}{\partial w_2} = \frac{\partial L}{\partial x} \cdot \frac{\partial x}{\partial w_2} = 2(x - x_{\text{真实}}) \cdot h$$
          <p>要是再求深处的 $w_1$，链条会更长；而真实视觉深度网络动辄拥有上百万、上亿个权重参数，人工手推既不可能完成又极易漏项出错！为了破解这个瓶颈，深度学习全面引入了<strong>自动微分（Automatic Differentiation）</strong>——借助计算图让计算机自动、精确地完成全部参数的求导。</p>`,
          teacher: [
            {
              time: "10/16 49:00–55:00",
              tag: "核心动机",
              text: R`老师从仅 4 个参数的链式求导切入，点明当网络有上百万参数时手工推导彻底失效，自然引出自动微分与计算图。`
            }
          ]
        },
        {
          id: "w05-p011",
          pageLabel: "p.11",
          pdfPage: 11,
          src: "assets/slides_hd/w05_p011.jpg",
          title: "构建计算图：把 f = (x+y)xy 拆为原子运算",
          level: "normal",
          explainHtml: R`<p>从这一页到第 13 页，是全周考试命中率最高的一道<strong>自动微分标准例题</strong>！函数看起来很短却极具代表性（因为输入 $x$ 和 $y$ 同时喂给了两条不同分支）：</p>
          $$f(x, y) = (x + y)(x \times y)$$
          <p>自动微分第一步就是把复合表达式拆成基本原子算子（加、乘等），引入中间变量画出有向<strong>计算图（Computational Graph）</strong>：</p>
          $$a = x + y,\qquad b = x \times y,\qquad f = a \times b$$
          <p>图中每个节点代表变量或基本算子，箭头代表数据流动方向。拆成原子算子后，每个小节点的局部求导规则都简单到一眼看出：<strong>加法门</strong>对两个输入的局部偏导都是 $1$；<strong>乘法门 $z=uv$</strong> 对 $u$ 的偏导就是另一个输入 $v$，对 $v$ 的偏导就是 $u$（“互换相乘”）。</p>`
        },
        {
          id: "w05-p012",
          pageLabel: "p.12",
          pdfPage: 12,
          src: "assets/slides_hd/w05_p012.jpg",
          title: "计算图前向传播与中间变量缓存",
          level: "normal",
          explainHtml: R`<p>建好计算图后，第二步按箭头方向从左到右执行<strong>前向传播（Forward Pass）</strong>，代入具体输入数值 $x = 2,\; y = 3$ 依次算出每个节点的值：</p>
          <ol>
            <li>输入节点：$x = 2,\; y = 3$；</li>
            <li>加法中间节点：$a = x + y = 2 + 3 = 5$；</li>
            <li>乘法中间节点：$b = x \times y = 2 \times 3 = 6$；</li>
            <li>最终输出节点：$f = a \times b = 5 \times 6 = 30$。</li>
          </ol>
          <p><strong>极易忽略的关键细节</strong>：前向传播不仅是为了得到结果 $f=30$，更必须把沿途算出的中间数值 $a=5, b=6$（以及输入 $x=2, y=3$）<strong>保存在内存里</strong>，因为下一步反向传播过乘法门时必须直接读取这些前向缓存值！</p>`
        },
        {
          id: "w05-p013",
          pageLabel: "p.13",
          pdfPage: 13,
          src: "assets/slides_hd/w05_p013.jpg",
          title: "【计算练习·步骤3】计算图反向传播与多分支梯度相加",
          level: "key",
          reviewBasis: "10/16 55:00–66:00、75:00–95:00：计算图和参数更新的具体操作。",
          explainHtml: R`<p>全课最硬核的手算题！紧接前向缓存值 $(x=2,\, y=3,\, a=5,\, b=6,\, f=30)$，从终点输出 $f$ 出发，逆着箭头一路把偏导数传回 $x$ 和 $y$：</p>
          <ol>
            <li><strong>起点初始化</strong>：输出对自身的导数 $\dfrac{\partial f}{\partial f} = 1$；</li>
            <li><strong>倒退过末级乘法 $f = a \times b$</strong>（互换取前向值）：
              $$\frac{\partial f}{\partial a} = 1 \times b = 6,\qquad \frac{\partial f}{\partial b} = 1 \times a = 5$$</li>
            <li><strong>倒退回输入 $x$（关键！$x$ 同时流向了 $a$ 和 $b$ 两条分支，必须把两条路传回来的梯度相加！）</strong>：
              $$\frac{\partial f}{\partial x} = \underbrace{\frac{\partial f}{\partial a}\frac{\partial a}{\partial x}}_{6 \times 1 = 6} + \underbrace{\frac{\partial f}{\partial b}\frac{\partial b}{\partial x}}_{5 \times y = 5 \times 3 = 15} = 6 + 15 = 21$$</li>
            <li><strong>倒退回输入 $y$（同样两条分支汇合相加！）</strong>：
              $$\frac{\partial f}{\partial y} = \underbrace{\frac{\partial f}{\partial a}\frac{\partial a}{\partial y}}_{6 \times 1 = 6} + \underbrace{\frac{\partial f}{\partial b}\frac{\partial b}{\partial y}}_{5 \times x = 5 \times 2 = 10} = 6 + 10 = 16$$</li>
          </ol>
          <p><strong>解析验算核对</strong>：直接展开 $f = x^2 y + x y^2$，求偏导得 $\dfrac{\partial f}{\partial x} = 2xy + y^2 = 12 + 9 = 21$，$\dfrac{\partial f}{\partial y} = x^2 + 2xy = 4 + 12 = 16$，与计算图反传分毫不差！</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>死记计算图反传八字口诀——<strong>“串联沿链条相乘，分叉汇合处相加”</strong>！考场上最致命的错误就是算共享变量（如本题的 $x$ 和 $y$）的偏导时漏掉其中一条支路，把 21 错算成 15 或 6，把 16 错算成 10 或 6。立刻做下方自测题巩固！</p>`,
          teacher: [
            {
              time: "10/16 55:00–66:00",
              tag: "重点演算",
              text: R`老师在投影上一步步点击动画，把 $a=5, b=6$ 怎么反传成 $\partial f/\partial a=6, \partial f/\partial b=5$ 再在 $x, y$ 处两路相加的过程完整演练了一遍，强调这是理解一切反向传播的钥匙。`
            }
          ],
          quizIds: ["q-w05-ad"]
        },
        {
          id: "w05-p014",
          pageLabel: "p.14",
          pdfPage: 14,
          src: "assets/slides_hd/w05_p014.jpg",
          title: "符号微分 vs 自动微分（及反向模式优势）",
          level: "normal",
          explainHtml: R`<p>把刚才两种算导数的方法拉出来正面对比，这是简答题与选择题的绝佳素材：</p>
          <ul>
            <li><strong>符号微分（Symbolic Differentiation）</strong>：对表达式做纯代数展开求导，得到精确解析式（如 $2xy+y^2$），不需要给定具体输入点；但面对多层嵌套的复杂函数，会发生灾难性的<strong>表达式膨胀</strong>，完全不适合深度学习大模型；</li>
            <li><strong>自动微分（Automatic Differentiation）</strong>：不展开庞大公式，而是“建计算图 → 前向缓存中间值 → 反向链式传播”，直接在当前输入点算出<strong>机器精度级别的精确数值导数</strong>（注意：它不是用 $(f(x+h)-f(x))/h$ 近似猜导数的数值有限差分！）。</li>
          </ul>
          <p><strong>为什么深度学习压倒性采用“反向模式”自动微分？</strong>因为神经网络通常有<strong>海量参数输入</strong>（百万级 $W, b$）而最终只有 <strong>1 个标量损失输出 $L$</strong>（多输入单输出）。反向模式只需跑一次反传，就能一次性拿到损失对全部百万参数的梯度；代价是需要占用额外显存来缓存前向中间结果。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>千万分清两个概念：<strong>自动微分 / 反向传播</strong>负责“高效算出梯度”，而<strong>梯度下降</strong>负责“拿着梯度去更新参数”，两者分工明确，不可混为一谈。</p>`,
          teacher: [
            {
              time: "10/16 66:00–75:00",
              tag: "概念辨析",
              text: R`老师逐条对照符号微分与自动微分的优缺点，特别强调自动微分的代价是内存开销较大（需存中间激活值），并指出反向模式最适合多输入单输出的损失函数。`
            }
          ]
        },
        {
          id: "w05-p015",
          pageLabel: "p.15",
          pdfPage: 15,
          src: "assets/slides_hd/w05_p015.jpg",
          title: "BP 神经网络的定义、三层结构与标准下标约定",
          level: "normal",
          explainHtml: R`<p>掌握了通用计算图的自动微分后，正式把这套武器装回到多层神经网络上——即 1980 年代中期由 Rumelhart、Hinton、Williams 等人系统化的<strong>误差反向传播算法（Error Back Propagation，简称 BP）</strong>。</p>
          <p>看懂右侧经典的 3-3-2 三层网络图与下标规则（下面两页推导全靠它）：</p>
          <ul>
            <li><strong>结构组成</strong>：输入层（Layer 1：$x_1, x_2, x_3$ 及偏置节点 $+1$）、隐藏层（Layer 2：3 个神经元及偏置节点 $+1$）、输出层（Layer 3：2 个输出神经元）；</li>
            <li><strong>节点双变量</strong>：每个非输入神经元圆圈分成左右两半，左边是线性加权和 $z_i^{(l)}$，右边是经激活函数后的输出 $a_i^{(l)} = \sigma(z_i^{(l)})$；</li>
            <li><strong>权重下标约定</strong>：$w_{ij}^{(l)}$ 表示指向第 $l$ 层第 $i$ 个神经元、来自第 $l-1$ 层第 $j$ 个节点的权重。</li>
          </ul>`
        },
        {
          id: "w05-p016",
          pageLabel: "p.16",
          pdfPage: 16,
          src: "assets/slides_hd/w05_p016.jpg",
          title: "BP 神经网络前向传播与带 1/2 系数的平方损失展开",
          level: "normal",
          explainHtml: R`<p>承接上一页的 3-3-2 网络，输入样本 $(x_1, x_2, x_3)$ 经前向计算得到输出层两个预测值 $a_1^{(3)}, a_2^{(3)}$，与真实标签 $(y_1, y_2)$ 比较，定义平方误差损失函数：</p>
          $$\text{loss} = \frac{1}{2}\sum_{k=1}^{2}\bigl(y_k - a_k^{(3)}\bigr)^2 = \frac{1}{2}\Bigl[\bigl(y_1 - a_1^{(3)}\bigr)^2 + \bigl(y_2 - a_2^{(3)}\bigr)^2\Bigr]$$
          <p>把输出激活进一步展开（例如 $a_1^{(3)} = \sigma\bigl(w_{11}^{(3)}a_1^{(2)} + w_{12}^{(3)}a_2^{(2)} + w_{13}^{(3)}a_3^{(2)} + b_1^{(3)}\bigr)$）可以清楚看到：一旦训练数据固定，损失值完全由各层权重 $w_{ij}^{(l)}$ 和偏置 $b_i^{(l)}$ 决定，调节这些参数就能驱动 $\text{loss}$ 逐步下降。</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>为什么平方损失前面特意乘了一个 $\frac{1}{2}$？纯属数学贴心设计——对 $a_k^{(3)}$ 求导时，平方落下来的 $2$ 刚好把 $\frac{1}{2}$ 约掉，直接得到干净的 $-(y_k - a_k^{(3)}) = a_k^{(3)} - y_k$！考试时务必先看清题干给的损失有没有 $\frac{1}{2}$，不能混用系数。</p>`
        },
        {
          id: "w05-p017",
          pageLabel: "p.17",
          pdfPage: 17,
          src: "assets/slides_hd/w05_p017.jpg",
          title: "【公式推导】BP 误差反向传播四大核心公式与隐藏层多路汇总",
          level: "key",
          reviewBasis: "10/16 55:00–66:00、75:00–95:00：计算图和参数更新的具体操作。",
          explainHtml: R`<p>这是整周推导含金量最高的一页！如果对每层每个权重都从头写超长链式法则，重复计算会铺天盖地。BP 算法的绝妙之处，是给每一层神经元定义一个<strong>误差信号（灵敏度）</strong> $\delta_i^{(l)} = \dfrac{\partial \text{loss}}{\partial z_i^{(l)}}$，整个反传瞬间化繁为简：</p>
          <ol>
            <li><strong>输出层误差项</strong>（损失导数 $\times$ 激活导数）：
              $$\delta_k^{(3)} = -\bigl(y_k - a_k^{(3)}\bigr)\,\sigma'\bigl(z_k^{(3)}\bigr) = \bigl(a_k^{(3)} - y_k\bigr)\,\sigma'\bigl(z_k^{(3)}\bigr)$$</li>
            <li><strong>输出层权重梯度</strong>（本层误差 $\times$ 上层激活）：
              $$dw_{kj}^{(3)} = \delta_k^{(3)} \cdot a_j^{(2)}$$</li>
            <li><strong>隐藏层误差递推（精髓所在！）</strong>：看课件里推 $dw_{11}^{(2)}$ 的长式——因为隐藏神经元 $a_1^{(2)}$ 同时连向输出层的 $a_1^{(3)}$ 和 $a_2^{(3)}$，误差必须像第 13 页计算图那样<strong>两条分支相加</strong>！把方框里的两坨正好认成 $\delta_1^{(3)}$ 和 $\delta_2^{(3)}$，提出公因式后就得到无比清爽的逐层递推式：
              $$\delta_1^{(2)} = \sigma'\bigl(z_1^{(2)}\bigr)\cdot\Bigl(\delta_1^{(3)} w_{11}^{(3)} + \delta_2^{(3)} w_{21}^{(3)}\Bigr),\qquad dw_{11}^{(2)} = \delta_1^{(2)} \cdot x_1$$</li>
            <li><strong>推广到任意层紧凑矩阵写法</strong>（$\odot$ 为逐元素相乘）：
              $$\delta^{(l)} = \Bigl((W^{(l+1)})^T \delta^{(l+1)}\Bigr) \odot \sigma'\bigl(z^{(l)}\bigr),\qquad \frac{\partial L}{\partial W^{(l)}} = \delta^{(l)}\bigl(a^{(l-1)}\bigr)^T,\qquad \frac{\partial L}{\partial b^{(l)}} = \delta^{(l)}$$</li>
          </ol>`,
          noteHtml: R`<p><strong>考点/易错：</strong>记住两条保命维度校验：①隐藏层反传误差用的是后一层权重的<strong>转置 $(W^{(l+1)})^T$</strong>（$(n_l\times n_{l+1})\cdot(n_{l+1}\times 1) = n_l\times 1$），再逐元素乘本层 $\sigma'(z^{(l)})$；②权重梯度 $\delta^{(l)}(a^{(l-1)})^T$ 是<strong>列向量乘行向量的外积</strong>（$(n_l\times 1)\cdot(1\times n_{l-1}) = n_l\times n_{l-1}$，与 $W^{(l)}$ 形状严格一致），绝不能误写成逐元素点乘！</p>`,
          teacher: [
            {
              time: "10/16 75:00–89:00",
              tag: "核心推导",
              text: R`老师逐行拆解了隐藏层权重 $dw_{11}^{(2)}$ 如何把输出层两个神经元的误差沿着权重反传并相加，指出提取公共误差项 $\delta$ 复用正是 BP 极其高效的原因。`
            }
          ]
        },
        {
          id: "w05-p018",
          pageLabel: "p.18",
          pdfPage: 18,
          src: "assets/slides_hd/w05_p018.jpg",
          title: "【完整演算】单线性神经元前向、反传与梯度下降一步更新",
          level: "key",
          reviewBasis: "10/16 55:00–66:00、75:00–95:00：计算图和参数更新的具体操作。",
          explainHtml: R`<p>学完抽象矩阵后，用一道最干净完整的<strong>单神经元数值全流程演算</strong>把前向、损失、反传与更新彻底打通！模型为线性单元 $y = wx + b$，平方损失 $L = \dfrac{1}{2}(y - y_{gt})^2$，已知初始值 $x = 1.5,\; w = 0.8,\; b = 0.2,\; y_{gt} = 0.8$：</p>
          <ol>
            <li><strong>第一步 · 前向计算与损失</strong>：
              $$y = 0.8 \times 1.5 + 0.2 = 1.4,\qquad L = \frac{1}{2}(1.4 - 0.8)^2 = \frac{1}{2}\times 0.36 = 0.18$$</li>
            <li><strong>第二步 · 反向传播求梯度</strong>：
              $$\frac{\partial L}{\partial y} = y - y_{gt} = 1.4 - 0.8 = 0.6$$
              $$\frac{\partial L}{\partial w} = \frac{\partial L}{\partial y}\cdot\frac{\partial y}{\partial w} = 0.6 \times x = 0.6 \times 1.5 = 0.9$$
              $$\frac{\partial L}{\partial b} = \frac{\partial L}{\partial y}\cdot\frac{\partial y}{\partial b} = 0.6 \times 1 = 0.6$$</li>
            <li><strong>第三步 · 梯度下降同步更新参数</strong>（取学习率 $\eta = 0.1$）：
              $$w' = 0.8 - 0.1 \times 0.9 = 0.71,\qquad b' = 0.2 - 0.1 \times 0.6 = 0.14$$</li>
            <li><strong>第四步 · 重新前向验证误差下降</strong>：
              $$y' = 0.71 \times 1.5 + 0.14 = 1.205,\qquad L' = \frac{1}{2}(1.205 - 0.8)^2 = 0.0820125 &lt; 0.18$$</li>
          </ol>
          <p>仅做一步梯度下降，预测值就从 $1.4$ 逼近真值 $0.8$ 到了 $1.205$，损失直接腰斩以上！</p>`,
          noteHtml: R`<p><strong>考点/易错：</strong>同一次迭代更新时，$w$ 和 $b$ 必须基于<strong>同一组旧参数算出的梯度同时更新</strong>！千万不能先更新出 $w'=0.71$，再拿新 $w'$ 算个新 $y$ 去求 $b$ 的梯度。动手做下方自测题把这四个数字算熟！</p>`,
          teacher: [
            {
              time: "10/16 89:00–95:00",
              tag: "课堂演算",
              text: R`老师播放了单神经元与自动求导演示视频，带着大家核对 $y=1.4,\, L=0.18$ 以及各参数梯度的数值推导，确保所有人都能独立手算单步训练。`
            }
          ],
          quizIds: ["q-w05-neuron"]
        },
        {
          id: "w05-p019",
          pageLabel: "p.19",
          pdfPage: 19,
          src: "assets/slides_hd/w05_p019.jpg",
          title: "框架落地：PyTorch 自定义乘法算子 autograd.Function 揭秘",
          level: "normal",
          explainHtml: R`<p>第五周的压轴收官页把前面所有数学公式与真实代码无缝接轨！图中展示了 PyTorch 底层最核心的自定义算子 <code>class Multiply(torch.autograd.Function)</code> 只有短短两个静态方法：</p>
          <ul>
            <li><strong><code>forward(ctx, x, y)</code></strong>：算出输出 <code>z = x * y</code> 返回，同时调用 <code>ctx.save_for_backward(x, y)</code> 把当前输入偷偷存进上下文 <code>ctx</code>——这正是第 12 页“前向传播必须缓存中间值”的代码真相！</li>
            <li><strong><code>backward(ctx, grad_z)</code></strong>：接收上游传回来的梯度 <code>grad_z</code>（即 $\dfrac{\partial L}{\partial z}$），从 <code>ctx.saved_tensors</code> 取出当初存好的 <code>x, y</code>，按链式法则直接返回 <code>grad_x = grad_z * y</code>（$\dfrac{\partial L}{\partial z}\cdot y$）和 <code>grad_y = grad_z * x</code>（$\dfrac{\partial L}{\partial z}\cdot x$）。</li>
          </ul>
          <p>看到这里你就能豁然开朗：PyTorch 里每个内置算子（加法、乘法、矩阵乘、Sigmoid、卷积）底层都成对写好了这样的 <code>forward</code> 和 <code>backward</code>，调用一句 <code>loss.backward()</code> 时，框架正是沿着计算图逐个触发它们的 <code>backward</code> 方法，把全部梯度精准算完！</p>`
        }
      ]
    }
  );
})();
