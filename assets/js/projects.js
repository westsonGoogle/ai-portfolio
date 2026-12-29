/* ============================================================
   项目数据 —— 想更新作品集，只改这个文件即可
   span: 7 = 宽卡片（占 7/12），5 = 窄卡片（占 5/12）
   layout: browser | plain | phones | duo
   ============================================================ */

window.PORTFOLIO_CATEGORIES = {
  agent: { name: "Agent & RAG", color: "#8fa2ff" },
  video: { name: "AI 视频", color: "#ff9a5c" },
  app: { name: "AI 应用", color: "#f7c948" },
  tool: { name: "数据 & 工具", color: "#5eead4" }
};

window.PORTFOLIO_PROJECTS = [
  /* ---------------------------------------------------------- 01 */
  {
    id: "huacaiju",
    cat: "app",
    span: 7,
    layout: "browser",
    accent: "#f7c948",
    cover: "assets/img/huacaiju-home.jpg",
    coverAlt: "画猜局桌面首页：今晚开个画猜局",
    browserUrl: "huacaiju · 今晚开个画猜局",
    title: "画猜局",
    sub: "面对面你画我猜",
    en: "HUACAIJU · REAL-TIME PARTY GAME",
    status: "已上线 · 可试玩",
    statusTone: "live",
    tagline: "一台手机建房，朋友扫码就进；不用下载、不用注册的实时多人派对游戏。",
    desc: "2–16 人轮流作画、抢答计分，支持局域网离线运行与公网部署；同一套房间系统可以投到电视 / 电脑大屏，结算后自动生成可保存分享的战报长图。",
    highlights: [
      "2–16 人实时对局，手机 + 大屏双端同步",
      "1374 个原创词、25 个分类、三档难度",
      "断线暂停、房主自动移交、旁观席兜底",
      "一键生成战报 PNG，含排名、称号与画作"
    ],
    metrics: [
      { v: "2–16", l: "人实时对局" },
      { v: "1374", l: "个原创词条" },
      { v: "25", l: "个词库分类" },
      { v: "4", l: "种结算称号" }
    ],
    tech: ["Vue 3", "TypeScript", "Express", "Socket.IO", "Playwright"],
    links: [
      { type: "demo", label: "在线试玩", url: "https://westsongoogle.github.io/huacaiju/" },
      { type: "github", label: "GitHub", url: "https://github.com/westsonGoogle/huacaiju" }
    ],
    detail: {
      intro: "画猜局是一款为线下聚会设计的实时多人 H5 游戏：房主用手机建一个 4 位数的房间，朋友扫码或输入房间号就能加入。它没有下载、没有注册，甚至在同一个 Wi-Fi 下断网也能玩，并且专门为「投屏到电视」做了独立的大屏端。",
      points: [
        { t: "完整回合引擎", d: "画手 3 选 1（可换一批，15 秒不选自动选第一个）→ 限时作画 → 抢答 → 揭晓 → 下一位；房主可设每回合 45 / 60 / 90 秒、每人 1–3 轮与难度。" },
        { t: "实时画板", d: "8 色、3 档笔粗、橡皮、撤销、清空；笔画实时同步给所有玩家和大屏，断线重连后自动回放快照。" },
        { t: "计分与结算", d: "首个猜中得 100 + 剩余秒数 × 2，画手得 60 + 剩余秒数 × 1；结算页有领奖台、4 个称号、灵魂画廊和一键战报长图。" },
        { t: "大屏模式 /screen", d: "大画布 + 计时环 + 实时比分 + 现场弹幕 + 扫码牌，结算时展示领奖台与全部画作。" },
        { t: "弱网与异常兜底", d: "画手掉线暂停并保留剩余时间，20 秒不回来自动跳过；房主掉线自动移交；中途可进旁观席、下一局自动上场。" },
        { t: "词库与回归校验", d: "1374 个原创词覆盖 25 个分类与三档难度，支持别名判定；check:words 校验重词、别名冲突和难度池，多套模拟脚本覆盖边界场景。" }
      ],
      gallery: [
        { src: "assets/img/huacaiju-screen.jpg", cap: "大屏模式：画布、计时环、实时比分与现场弹幕" },
        { src: "assets/img/huacaiju-draw.jpg", cap: "手机画板：8 色 3 档笔粗，实时同步" },
        { src: "assets/img/huacaiju-results.jpg", cap: "大屏结算：领奖台、称号与灵魂画廊" },
        { src: "assets/img/huacaiju-poster.jpg", cap: "一键生成的本局战报长图" },
        { src: "assets/img/huacaiju-mobile.jpg", cap: "手机端首页：建房 / 加入房间" }
      ]
    }
  },

  /* ---------------------------------------------------------- 02 */
  {
    id: "opsmate",
    cat: "app",
    span: 5,
    layout: "browser",
    accent: "#2dd4bf",
    cover: "assets/img/opsmate-home.jpg",
    coverAlt: "运营搭子 OpsMate 桌面界面",
    browserUrl: "localhost:8765 · 运营搭子 OpsMate",
    title: "运营搭子",
    sub: "OpsMate",
    en: "OPSMATE · LOCAL AI ASSISTANT FOR OPS",
    status: "本地交付版 · 已打包",
    statusTone: "local",
    tagline: "写给运营管理者的本地 AI 助手：写周报、查资料、分析表格、整理文件，双击启动、浏览器里用。",
    desc: "把运营日常最费时间的事收进一个本地工作台。文件只在本机处理、模型只看到相关片段；每个结论都标出处，没有数据就明说，不编数字。",
    highlights: [
      "写周报：填要点生成结构化周报，可导出 Word",
      "查资料：本地文档问答带 [n] 出处与行号",
      "分析表格：Excel / CSV 统计、画图、给发现",
      "三个专项：运维核对、周末值班、快捷回复"
    ],
    metrics: [
      { v: "9 类", l: "运营高频任务" },
      { v: "Win / Mac", l: "双击即用" },
      { v: "本机", l: "文件不出电脑" },
      { v: "0 配置", l: "首次启动向导" }
    ],
    tech: ["Python", "FastAPI", "SSE", "pandas", "openpyxl", "python-docx"],
    links: [],
    detail: {
      intro: "运营搭子在 2026 年 10 月底完成并打包成可双击运行的桌面形态（Windows 与 macOS 两套启动脚本），12 月又持续加入了运维核对、周末值班表和企业微信快捷回复三个专项功能，目标是让不懂技术的运营同学也能直接上手。",
      points: [
        { t: "写周报", d: "填周期、完成事项、关键数据、问题与下周计划，生成结构化周报并导出 Word；缺失数据标【待补充】，不会编造数字。" },
        { t: "查资料", d: "拖入 Markdown / TXT / PDF / Word 自动入库，回答中的 [1] [2] 对应底部参考来源，可点开文件名、行号与原文片段。" },
        { t: "分析表格", d: "上传 xlsx / csv 后直接用自然语言提要求，助手自己看列名、按渠道汇总、画趋势图并存到「输出」，最后给出 3 条发现。" },
        { t: "运维核对", d: "上传提单表与预计发版表，自动识别月份与负责人，生成包含数据汇总、两张整理表、统计维度在内的多 sheet 核对 Excel，汇总 5 项指标（示例：解决及时率 96.8%、响应及时率 98.4%、一次通过率 98.4%、发版及时率 100%）。" },
        { t: "周末值班与快捷回复", d: "按名单和月份自动排周六日值班表并导出 Excel；快捷回复用专用 Chrome 窗口读取企业微信文档登录态，输入问题即返回标准答案与配图。" },
        { t: "交付形态", d: "首次启动自动安装依赖并打开浏览器，模型地址 / Key / 模型名只保存在本机 config.json；配套《使用说明-给她看》和便携打包脚本。" }
      ],
      gallery: [
        { src: "assets/img/opsmate-opscheck.jpg", cap: "运维核对：两张表生成多 sheet 核对 Excel 与 5 项指标" },
        { src: "assets/img/opsmate-answer.jpg", cap: "查资料：回答带 [n] 引用，可展开原文片段" },
        { src: "assets/img/opsmate-weekly.jpg", cap: "写周报：填要点即可生成" },
        { src: "assets/img/opsmate-quickreply.jpg", cap: "快捷回复：匹配标准答案与配图" },
        { src: "assets/img/opsmate-mobile.jpg", cap: "手机端访问：同一套服务，自适应布局" }
      ]
    }
  },

  /* ---------------------------------------------------------- 03 */
  {
    id: "citeroot",
    cat: "agent",
    span: 5,
    layout: "browser",
    accent: "#8fa2ff",
    cover: "assets/img/citeroot-site.jpg",
    coverAlt: "引据 Citeroot 落地页",
    browserUrl: "引据 Citeroot · 每个回答，都有据可查",
    title: "引据 Citeroot",
    sub: "可交付的知识库 Agent 模板",
    en: "CITEROOT · PRODUCTIZED RAG TEMPLATE",
    status: "产品化模板 · v1.1.0",
    statusTone: "product",
    tagline: "把「带出处的知识库 Agent」做成可交付、可售卖的产品模板 —— 每个回答，都有据可查。",
    desc: "在 kb-agent 基础上产品化的完整套件：模板源码、单文件落地页、三档定价与交付手册、自动打包脚本。面向想私有化部署、要改、要讲清引用来源的团队与交付者。",
    highlights: [
      "模板 + 落地页 + 上架资料三件套",
      "自动打包并扫描 API Key / 个人路径",
      "Docker 一键部署，商业交付授权",
      "三档定价：¥99 / ¥199 / ¥499"
    ],
    metrics: [
      { v: "¥99 起", l: "三档定价" },
      { v: "23 题", l: "固定评测集" },
      { v: "1 条命令", l: "Docker 上线" },
      { v: "v1.1.0", l: "发布包 + SHA256" }
    ],
    tech: ["Python", "FastAPI", "SQLite", "BM25", "Docker", "Nginx / systemd"],
    links: [
      { type: "github", label: "前身 kb-agent", url: "https://github.com/westsonGoogle/kb-agent" }
    ],
    detail: {
      intro: "引据 Citeroot 是把 kb-agent 从「一个开源项目」推进到「一个可以卖的产品」的完整尝试：除了代码本身，还补齐了品牌、落地页、定价、买家问答、交付清单、售后更新模板和发布打包流程。",
      points: [
        { t: "模板源码", d: "无框架 Agent 内核 + 中文 BM25 检索 + 可审计引用 + SQLite 持久化；附带虚构公司「澄野科技」的 6 份示例文档与 23 题评测集，拿来就能演示。" },
        { t: "单文件落地页", d: "深色系产品官网：卖点、工作流程、功能、三档价格、FAQ 与购买按钮全部在一个 HTML 文件里，改几个链接就能上线。" },
        { t: "上架与交付资料", d: "知识星球文案、Gumroad 英文页、定价与权益对照、买家问答与私信话术、交付清单、60 秒竖屏脚本和品牌手册，共 11 份文档。" },
        { t: "发布流水线", d: "build-release.sh 一条命令完成：rsync 复制并排除 .env / 数据库 / 虚拟环境 → 扫描 API Key、个人路径与旧仓库地址 → 打 zip → 生成 SHA256；产出 citeroot-kb-v1.1.0.zip。" },
        { t: "定价设计", d: "基础版 ¥99 / $19、专业版 ¥199 / $39、商业版 ¥499 / $79；三档都含商业交付授权，专业版加更新与答疑，商业版加 1v1 与定制改造清单。" }
      ],
      gallery: [
        { src: "assets/img/citeroot-answer.jpg", cap: "问答界面：每个结论带 [n] 引用，底部列出来源与行号" },
        { src: "assets/img/kb-agent-home.jpg", cap: "模板内置的 Web 界面（前身 kb-agent）" }
      ]
    }
  },

  /* ---------------------------------------------------------- 04 */
  {
    id: "kb-agent",
    cat: "agent",
    span: 7,
    layout: "browser",
    accent: "#8fa2ff",
    cover: "assets/img/kb-agent-home.jpg",
    coverAlt: "kb-agent 深色界面首页",
    browserUrl: "localhost:8000 · kb-agent",
    title: "kb-agent",
    sub: "带引用的本地知识库 Agent",
    en: "KB-AGENT · AGENTIC RAG WITH CITATIONS",
    status: "开源 · MIT",
    statusTone: "oss",
    tagline: "带引用的本地知识库 Agent：模型自己决定搜什么，每个结论都能点回原文。",
    desc: "Agentic RAG + 中文友好的 BM25 检索，零 embedding、零向量库、离线可跑；CLI 与 Web 双入口，支持 MD / TXT / PDF / DOCX，SQLite 持久化，内置 30 题可复现评测。",
    highlights: [
      "检索是模型主动发起的工具调用，不是硬塞上下文",
      "引用绑定真实文件 + 行号 / 页码 + 原文片段",
      "30 题评测：来源召回 100%、忠实度 100%",
      "61 条离线测试 + GitHub Actions CI"
    ],
    metrics: [
      { v: "30 题", l: "固定评测集" },
      { v: "100%", l: "来源 / 引用召回" },
      { v: "100%", l: "忠实度" },
      { v: "1.96 / 2", l: "回答质量" }
    ],
    tech: ["Python", "FastAPI", "SSE", "SQLite", "BM25", "pypdf", "uv"],
    links: [
      { type: "github", label: "GitHub", url: "https://github.com/westsonGoogle/kb-agent" }
    ],
    detail: {
      intro: "kb-agent 的目标不是再做一个聊天套壳，而是回答「怎么让 RAG 的引用可信、可审计」。它复用了 agent-lab 的手写循环内核，自己只负责知识库这一层：解析、切块、检索、引用与评测。",
      points: [
        { t: "引用为什么可信", d: "检索工具返回的每条结果都带服务端登记的 cite 编号，模型不能自造；系统提示词强制每个结论标注 [n]；前端只渲染答案中实际出现的编号，点开就是绑定的真实片段。" },
        { t: "切块策略", d: "Markdown 按标题切段，再按 800 字上限切块、重叠 120 字，引用不会从半句话开始；记录 start_line（PDF 记录 page），引用能落到具体位置。" },
        { t: "中文 BM25 检索", d: "连续汉字按 bigram 切词（「知识库」→「知识 / 识库」），英文按单词；BM25（k1=1.5, b=0.75）+ 标题命中加权 1.15，过滤疑问词与低分结果，同一文档最多保留 2 段。" },
        { t: "评测基线（2026-10-28）", d: "6 份文档 / 56 个片段，30 题（27 可回答 + 3 不可回答）：来源召回 100%、引用召回 100%、有引用回答 100%、忠实度 100%、拒答准确率 100%、回答质量 1.96 / 2。" },
        { t: "双入口与持久化", d: "kb chat / ask / ingest / docs / reindex / eval / serve 七个命令；Web 支持拖拽上传、SSE 流式输出与引用展开；SQLite 持久化，重启不丢索引。" }
      ],
      gallery: [
        { src: "assets/img/citeroot-answer.jpg", cap: "同一套引用机制的问答效果（图为产品化版本 Citeroot）" }
      ]
    }
  },

  /* ---------------------------------------------------------- 05 */
  {
    id: "miaozhao",
    cat: "video",
    span: 7,
    layout: "duo",
    accent: "#ff9a5c",
    cover: "assets/img/miaozhao-ui.jpg",
    coverAlt: "妙招工坊短视频工作台界面",
    browserUrl: "localhost:8787 · 妙招工坊",
    phone: { src: "assets/img/miaozhao-cover-mint.jpg", alt: "妙招工坊成片封面（薄荷主题）" },
    title: "妙招工坊",
    sub: "本地竖屏短视频工作台",
    en: "MIAOZHAO STUDIO · LOCAL SHORT-VIDEO WORKBENCH",
    status: "本地工作台 · 已出片",
    statusTone: "local",
    tagline: "选选题 → 改脚本 → 一键出片。跑在本地 Mac 上的生活妙招 / 冷知识竖屏视频工作台。",
    desc: "把一条竖屏短视频拆成可编辑的「文案 + 分镜 + 口播 + 画面脚本」，再用本地渲染管线逐帧合成；动画引擎同时驱动网页实时预览，预览看到的就是成片画面。",
    highlights: [
      "逐帧卡通动画：场景、角色呼吸眨眼、主图与动效",
      "配音 / BGM / 音效 / 字幕一条龙合成",
      "4 套主题换肤，可上传自己的角色并做口型同步",
      "一次产出 MP4、封面、定格图、SRT 与文案"
    ],
    metrics: [
      { v: "1080×1920", l: "竖版成片" },
      { v: "15–30 秒", l: "快节奏 / 完整版" },
      { v: "24+ 选题", l: "120+ 条文案" },
      { v: "4 套", l: "画面主题" }
    ],
    tech: ["Python 标准库", "Chrome CDP 逐帧渲染", "Canvas 动画", "macOS say TTS", "FFmpeg"],
    links: [],
    detail: {
      intro: "妙招工坊是 10 月底开始迭代的本地视频生产工具。它最早做「生活小妙招」卡通动画短片（2.8 秒冷开场 + 4 条妙招 + 约 30 秒成片），11 月起又进化出「15 秒冷知识」形态：接视频模型直出画面与口播，工作台里可以逐条改口播和画面脚本。",
      points: [
        { t: "实时预览 = 成片画面", d: "动画引擎用同一套代码同时驱动浏览器预览与 Chrome CDP 逐帧渲染，改完文案立刻能看到这一条妙招的动画循环。" },
        { t: "逐帧绘制的卡通世界", d: "房间、窗户、绿植、吊灯随选题切换道具场景；小厨师会呼吸、眨眼、挥手；每条妙招的中央主图按标题关键词自动匹配（洋葱、刀、面、姜、柠檬、灭火器……）并配水花、蒸汽、雪花等动效。" },
        { t: "声音与节奏", d: "内置 macOS 中文系统音色配音，可调节语速与音量；场景切换 whoosh / pop 音效、结尾 success 音效；字幕超过一行自动按标点均衡分成两行。" },
        { t: "角色与口型", d: "支持上传透明底卡通角色，自动裁掉透明边并内嵌进成片；打开口型同步后，从配音音轨逐帧提取音量包络驱动嘴巴开合。" },
        { t: "一键导出", d: "输出目录一次得到 video.mp4、cover.png、每个场景的定格图、字幕.srt、文案.txt 与素材 zip；快节奏 4 条约 1.5–2 分钟出片。" }
      ],
      gallery: [
        { src: "assets/img/miaozhao-cover-peach.jpg", cap: "成片封面 · 蜜桃主题（厨房选题）" },
        { src: "assets/img/miaozhao-cover-mint.jpg", cap: "成片封面 · 薄荷主题（清洁选题）" }
      ]
    }
  },

  /* ---------------------------------------------------------- 06 */
  {
    id: "singing",
    cat: "video",
    span: 5,
    layout: "phones",
    phonesGhost: "SING",
    heroImg: "assets/img/sing-glow.jpg",
    accent: "#7cc4ff",
    cover: "assets/img/sing-sun.jpg",
    coverAlt: "唱歌视频成片画面",
    phones: [
      { src: "assets/img/sing-sun.jpg", alt: "《小太阳》成片画面" },
      { src: "assets/img/sing-glow.jpg", alt: "《慢慢发光》成片画面" },
      { src: "assets/img/sing-letter.jpg", alt: "《时间寄来的信》成片画面" }
    ],
    title: "唱歌视频生成",
    sub: "singing-video",
    en: "SINGING VIDEO · IMAGE + LYRICS TO MUSIC VIDEO",
    status: "实验项目 · 6 条成片",
    statusTone: "lab",
    tagline: "一张人物图 + 一段歌词，生成「人物开口唱歌」的竖版短视频。",
    desc: "基于 MiniMax-H3 图生视频 + 原生音频，把角色放进 9:16 舞台首帧，逐句歌词写进提示词，口型与歌声天生同步；再经缓推、调色、响度归一包装成 1080×1920 成片。",
    highlights: [
      "原生音画同步，不需要额外对口型",
      "统一提示词 + 断线自动重试，一条命令出片",
      "后期缓推 / 调色 / 响度归一 / 首尾淡化",
      "把踩过的坑沉淀成可复用的提示词方法"
    ],
    metrics: [
      { v: "1080×1920", l: "成片规格" },
      { v: "15 秒", l: "单条时长" },
      { v: "6 条", l: "已出成片" },
      { v: "8–12 分钟", l: "单条生成耗时" }
    ],
    tech: ["MiniMax-H3", "Python", "FFmpeg", "图生视频", "响度归一"],
    links: [],
    detail: {
      intro: "singing-video 探索的是「角色 IP + AI 演唱」的短视频形态：以固定的 Q 版男孩形象为主角，把歌名和逐句歌词写进提示词，由视频模型直接生成带歌声、带口型表演的 15 秒舞台片段。",
      points: [
        { t: "一条命令出片", d: "make_song.py 自动完成：套统一提示词 → 提交 H3 → 断线重试 → 下载 → 1080×1920 包装 → output/歌名_15s.mp4。" },
        { t: "首帧与运镜", d: "先用 FFmpeg 把角色图合成到 9:16 舞台背景；提示词明确「镜头完全固定不动，不要推近 / 拉远 / 裁切头部」，需要推镜交给后期 post.py --zoom 控制幅度。" },
        { t: "实测结论", d: "H3 不吃音频输入（输入输出互相关仅 0.01），输出永远是 AI 演唱，所以音画同步只能靠把歌词写进提示词；它也很难保住全身，5s / 10s / 15s 都会逐渐推到特写，固定构图只能靠提示词约束或后期处理。" },
        { t: "作品", d: "已产出《小太阳》《时间寄来的信》《慢慢发光》《笑脸》等 6 条成片，含 15 秒片段与完整版。" }
      ],
      gallery: [
        { src: "assets/img/sing-glow.jpg", cap: "《慢慢发光》：闭眼演唱中的角色" },
        { src: "assets/img/sing-letter.jpg", cap: "《时间寄来的信》：副歌口型特写" },
        { src: "assets/img/sing-sun.jpg", cap: "《小太阳》：舞台首帧与演唱姿态" }
      ]
    }
  },

  /* ---------------------------------------------------------- 07 */
  {
    id: "coldfacts",
    cat: "video",
    span: 7,
    layout: "phones",
    phonesGhost: "COLD FACTS",
    heroImg: "assets/img/cold-owl.jpg",
    accent: "#9bd36a",
    cover: "assets/img/cold-owl.jpg",
    coverAlt: "动物冷知识封面",
    phones: [
      { src: "assets/img/cold-owl.jpg", alt: "动物冷知识 No.001 封面：猫头鹰" },
      { src: "assets/img/cold-blackbird.jpg", alt: "黄头黑鹂 15 秒成片画面" },
      { src: "assets/img/cold-bee.jpg", alt: "熊蜂 15 秒成片画面" }
    ],
    title: "冷知识日更",
    sub: "15 秒 4K 动物冷知识",
    en: "DAILY COLD FACTS · 4K VERTICAL VIDEO PIPELINE",
    status: "日更中 · 38 条 4K",
    statusTone: "live",
    tagline: "每天一条 15 秒 4K 竖屏动物冷知识，从选题、找片、验片到合成全部流水线化。",
    desc: "一个持续运行的日更内容系统：排期去重、按拉丁学名在 Wikimedia Commons / Pexels 找素材、逐格验片只认 9:16 裁切、按脚本配音混音、逐帧出 2160×3840 成片，并记录每一条的素材署名与协议。",
    highlights: [
      "42 期排期，38 条 4K 成片（2160×3840 / 30fps）",
      "验片矩阵：8 个时间点 × 3 个竖屏裁位，逐格确认",
      "素材授权与署名可追溯，CC BY-SA 强制署名",
      "台词与画面不一致就改台词或返工"
    ],
    metrics: [
      { v: "42 期", l: "已排期选题" },
      { v: "38 条", l: "4K 成片" },
      { v: "15.000s", l: "精确片长" },
      { v: "−15.5", l: "LUFS 响度" }
    ],
    tech: ["Python", "FFmpeg", "Wikimedia Commons API", "Pexels", "macOS say TTS", "4K 渲染"],
    links: [],
    detail: {
      intro: "「冷知识」是一套从 2026 年 12 月 1 日开始日更的内容流水线，每期 15 秒、4K 竖屏，素材全部来自可商用的开放授权视频。它真正花功夫的地方不是剪辑，而是把「选什么动物、用哪段素材、哪一镜配哪句台词、署名怎么写」变成可检查的流程。",
      points: [
        { t: "选题与排期", d: "queue.json 记录时区、已用主题与排期规则：每天 08:00 生产当天一条，主题不重复，已用动物超过 60 种；素材不达标就标记 failed，不硬发。" },
        { t: "找片与验片", d: "按「物种拉丁学名 + 行为词 + 镜头词」搜索 Commons / Pexels，先按分辨率、时长、授权筛选再下载；vet_source.py 生成 8 个时间点 × 左中右 3 个竖屏裁位的验片矩阵，逐格确认主体完整、无围栏入画。" },
        { t: "制作与质检", d: "edit.json 定义镜头裁剪、缓推、调色、配音台词时间轴与混音；STATUS.md 记录每一条的规格与返工原因。例如黄头黑鹂原稿讲雌鸟，但可用素材只有雄鸟，就把台词改成只讲画面里这只。" },
        { t: "成片规格", d: "2160×3840 / 30fps / 450 帧 / 15.000s，响度约 −15.5 LUFS、真峰值 −1.0；同时导出 1080p 预览版，4K 成片累计约 6.2 GB。" },
        { t: "授权合规", d: "SOURCES.md 记录每段素材的作者、来源与协议；CC BY-SA 素材在发布文案中署名并以兼容协议共享，ATTRIBUTION.md 统一登记。" }
      ],
      gallery: [
        { src: "assets/img/cold-blackbird.jpg", cap: "黄头黑鹂：亮黄色的头是雄鸟的招牌（2026-12-29）" },
        { src: "assets/img/cold-bee.jpg", cap: "熊蜂：4K 竖屏成片中的一帧" },
        { src: "assets/img/cold-owl.jpg", cap: "No.001 猫头鹰：它的眼球是焊死的" }
      ]
    }
  },

  /* ---------------------------------------------------------- 08 */
  {
    id: "agent-lab",
    cat: "agent",
    span: 5,
    layout: "plain",
    accent: "#8fa2ff",
    cover: "assets/img/agentlab-terminal.jpg",
    coverAlt: "agent-lab 终端对话示意",
    title: "agent-lab",
    sub: "从零手写一个 Agent",
    en: "AGENT-LAB · HAND-WRITTEN AGENT, NO FRAMEWORK",
    status: "开源 · MIT",
    statusTone: "oss",
    tagline: "不用任何 Agent 框架，从零手写一个能跑的 Agent。核心结论：Agent = 带工具和消息状态的 while 循环。",
    desc: "直连 OpenAI 兼容接口，手写 messages / tools / SSE 流式 / usage 解析与 tool calling 往返；带 CLI、FastAPI + SSE 服务、三个内置工具和 41 条离线测试。",
    highlights: [
      "手写 tool calling 往返与 SSE 流式解析",
      "三个工具：天气、AST 安全计算、沙箱文件",
      "非法工具参数回填给模型自动重试",
      "41 条离线 pytest + GitHub Actions CI"
    ],
    metrics: [
      { v: "0", l: "Agent 框架依赖" },
      { v: "3 个", l: "内置工具" },
      { v: "41 条", l: "离线测试" },
      { v: "5 个", l: "教学脚本" }
    ],
    tech: ["Python", "OpenAI 兼容 API", "FastAPI", "SSE", "pytest", "ruff", "uv"],
    links: [
      { type: "github", label: "GitHub", url: "https://github.com/westsonGoogle/agent-lab" }
    ],
    detail: {
      intro: "agent-lab 是整条 AI 项目线的起点：不依赖 LangChain 之类的框架，把 Agent 拆回最朴素的几块 —— 一次模型调用、一个 while 循环、一组 JSON Schema 工具、一个流式 HTTP 接口，然后全部手写一遍。",
      points: [
        { t: "三层结构", d: "llm.py 直连 /chat/completions，处理 messages、tools、SSE 与 usage；loop.py 是 Agent 主循环；tools/ 放了三个工具：Open-Meteo 天气（免费无需 Key）、AST 白名单计算（不用 eval）、限制在 ALLOWED_ROOT 内的读文件与关键词搜索。" },
        { t: "流式 tool calling", d: "流式返回的 tool_calls arguments 分片到达后先拼接再解析；模型返回非法 JSON 时抛 ToolArgumentError，把错误文本以 role=tool 回填，让模型自己重试。" },
        { t: "CLI 与 HTTP 双入口", d: "uv run agent 进入流式 REPL，--once 支持脚本一次性提问；uvicorn 起 FastAPI 服务，POST /chat 用 SSE 推送增量。" },
        { t: "教学脚本", d: "scripts/step1_hello.py 到 step5_cache.py 依次演示最小调用、手写 SSE 解析、tool calling 往返、structured output 与 prompt caching 命中。" },
        { t: "工程化", d: "uv 管理依赖与锁文件，ruff 做静态检查，pytest 用 FakeLLM / MockTransport 全程离线运行，GitHub Actions 跑 CI。下图终端内容依据 README 示例还原。" }
      ],
      gallery: []
    }
  },

  /* ---------------------------------------------------------- 09 */
  {
    id: "stock",
    cat: "tool",
    span: 7,
    layout: "browser",
    accent: "#f5b84b",
    cover: "assets/img/stock-scan.jpg",
    coverAlt: "尾盘狙击候选池界面",
    browserUrl: "127.0.0.1:8848 · 尾盘狙击",
    title: "尾盘狙击",
    sub: "策略筛选与验证器",
    en: "TAIL-SESSION SCANNER · SCREEN & VALIDATE",
    status: "本地工具 · 结论已证伪",
    statusTone: "local",
    tagline: "不告诉你买什么，先帮你验证一套「尾盘低吸、次日溢价」的方法到底赚不赚钱。",
    desc: "按 8 步筛选法实现的本地 A 股工具：实时扫描候选池、分时强度与买点判断、时间锁与大盘闸门；更重要的是一套诚实的回测模块，用 134 个信号证伪了它自己的前提。",
    highlights: [
      "8 步筛选漏斗：5584 → 24 → 15 → 9 → 2",
      "09:00–14:30 时间锁 + 三指标大盘闸门",
      "近 30 个交易日、134 个信号历史回测",
      "结论：次日开盘平均 −0.99%，不要实盘"
    ],
    metrics: [
      { v: "−0.99%", l: "次日开盘均值" },
      { v: "23.1%", l: "开盘胜率" },
      { v: "134", l: "回测信号数" },
      { v: "0 依赖", l: "仅 Python 标准库" }
    ],
    tech: ["Python 标准库", "原生 JavaScript", "新浪 / 腾讯公开行情", "本地日 K 缓存"],
    links: [],
    detail: {
      intro: "这套工具原本是为「尾盘定型期低吸、次日早盘惯性溢价卖出」的 8 步战法写的选股器，后来重心转向策略验证：它现在的主要价值，是用真实数据告诉你这套方法在样本内并不成立。",
      points: [
        { t: "8 步筛选", d: "14:30 后操作 / 涨幅 3–5% / 近 20 日至少 1 次涨停 / 量比 > 1 / 换手 5–10% / 总市值 50–200 亿 / 分时站上均线 / 创新高后回踩不破；所有阈值都可在页面调整并记在本地。" },
        { t: "三道防线", d: "时间锁：交易日 09:00–14:30 服务端直接不返回代码和名称；大盘闸门：上证、创业板涨跌幅与上证 5 日线命中 2 条及以上就遮住候选池；验证模块：实盘跟踪 + 历史回测。" },
        { t: "回测结论（2026-12-05）", d: "近 30 个交易日、134 个信号：次日开盘平均 −0.99%、开盘胜率 23.1%；次日收盘平均 −0.92%、胜率 40.3%；同期全市场基准 −0.20%。唯一为正的是次日盘中最高平均 +2.65%，但那要求恰好卖在冲高那一刻。" },
        { t: "工程实现", d: "server.py 只用 Python 标准库，提供扫描、策略验证、CSV 导出与后台任务；行情来自新浪与腾讯的公开免 Key 接口，日 K 按天缓存在 .cache/，重复扫描不重复请求。" },
        { t: "为什么值得展示", d: "它把「证伪自己」写进 README 第一屏：先证明有正期望，再谈实盘。页面底部的风险提示与历史验证数字始终可见。" }
      ],
      gallery: [
        { src: "assets/img/stock-verify.jpg", cap: "策略验证页：134 个信号的回测结论与六项统计" }
      ]
    }
  },

  /* ---------------------------------------------------------- 10 */
  {
    id: "taobao",
    cat: "tool",
    span: 5,
    layout: "browser",
    accent: "#ff8f6b",
    cover: "assets/img/taobao-tool.jpg",
    coverAlt: "淘宝上架资料包生成器界面",
    browserUrl: "淘宝上架资料包生成器.html",
    title: "上架资料包生成器",
    sub: "1688 货源 → 淘宝上架物料",
    en: "TAOBAO LISTING KIT GENERATOR · SINGLE-FILE TOOL",
    status: "自用工具 · 单文件",
    statusTone: "local",
    tagline: "把 1688 货源信息一键整理成淘宝上架资料：标题、SKU 价格、主图与详情页文案、合规自检。",
    desc: "宠物淘宝店项目里长出来的单文件网页工具：粘贴 1688 商品页内容或装 Chrome 插件一键提取，按毛利公式自动生成整套上架物料，数据只存在本地浏览器。",
    highlights: [
      "3 版 ≤30 字标题自动改写",
      "毛利 / SKU / 快递方案自动计算",
      "主图 5 张 + 详情页 8 屏 + 客服话术",
      "绝对化词 / 医疗词合规自检"
    ],
    metrics: [
      { v: "1 个文件", l: "零依赖网页工具" },
      { v: "3 版", l: "淘宝标题" },
      { v: "5 + 8", l: "主图 + 详情屏" },
      { v: "本地", l: "localStorage 存储" }
    ],
    tech: ["单文件 HTML / CSS / JS", "localStorage", "Chrome 扩展", "Python 本地解析服务"],
    links: [],
    detail: {
      intro: "这是为「宠物淘宝店」项目做的选品与上架提效工具。店主在 1688 找到货源后，最耗时的是把成本、快递、包装、毛利算清楚，再改写出符合平台规则的标题、主图文案与详情页文案 —— 这个工具把这一步压缩成一次粘贴、一次点击。",
      points: [
        { t: "两种导入方式", d: "推荐方式是安装「1688 规格提取器」Chrome 插件，在商品页一键提取 JSON 后粘贴；也可以直接全选复制 1688 商品页文字 / 源码，由工具在本地解析标题、价格、主图与规格。" },
        { t: "自动定价与 SKU 表", d: "输入成本价、快递费、包装费、目标毛利率、平台费率与退货损耗，自动给出保本价、引流价、建议价与利润价；示例：成本 ¥12 + 快递 ¥4 + 包装 ¥2 → 建议价 ¥64.9 起，预计毛利 72%。" },
        { t: "整套上架物料", d: "一次生成 3 版 ≤30 字标题、SKU 价格表、包邮方案建议、主图 5 张文案、详情页 8 屏文案、客服自动回复和合规自检，可复制、导出 JSON / CSV 或打印 PDF。" },
        { t: "边界与合规", d: "只做资料整理与改写，不自动发布、不抓取账号数据；提示主图需确认供应商授权，并检查绝对化用语与医疗词。" }
      ],
      gallery: []
    }
  }
];
