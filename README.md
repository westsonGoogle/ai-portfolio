# 老林 · AI 作品集

> 把 AI 想法，做成能跑起来的产品。  
> 在线访问：**https://westsongoogle.github.io/ai-portfolio/**

一个纯静态的单页作品集，收录了 2026 年的 10 个 AI 项目。没有框架、没有构建步骤、没有依赖 —— 一个 `index.html` + 一份 CSS + 两个 JS 文件 + 压缩好的截图，直接托管在 GitHub Pages 上。

![项目截图示例 · 画猜局首页](assets/img/huacaiju-home.jpg)

---

## 收录的项目

| # | 项目 | 方向 | 状态 | 链接 |
|---|---|---|---|---|
| 01 | **画猜局** · 面对面你画我猜 | AI 应用 / 实时多人游戏 | 已上线 · 可试玩 | [在线试玩](https://westsongoogle.github.io/huacaiju/) · [源码](https://github.com/westsonGoogle/huacaiju) |
| 02 | **运营搭子 OpsMate** | AI 应用 / 本地办公助手 | 本地交付版 · 已打包 | — |
| 03 | **引据 Citeroot** | Agent & RAG / 产品化模板 | v1.1.0 | [前身 kb-agent](https://github.com/westsonGoogle/kb-agent) |
| 04 | **kb-agent** | Agent & RAG / 可溯源知识库 | 开源 · MIT | [源码](https://github.com/westsonGoogle/kb-agent) |
| 05 | **妙招工坊** | AI 视频 / 本地短视频工作台 | 已出片 | — |
| 06 | **唱歌视频生成 singing-video** | AI 视频 / 图生视频 | 6 条成片 | — |
| 07 | **冷知识日更** | AI 视频 / 4K 竖屏日更流水线 | 日更中 · 38 条 4K | — |
| 08 | **agent-lab** | Agent & RAG / 手写 Agent | 开源 · MIT | [源码](https://github.com/westsonGoogle/agent-lab) |
| 09 | **尾盘狙击** | 数据 & 工具 / 策略筛选与验证 | 结论已证伪 | — |
| 10 | **上架资料包生成器** | 数据 & 工具 / 电商提效 | 单文件工具 | — |

---

## 页面功能

- **Hero 首屏**：三台手机叠放展示代表作，滚动数字胶囊 + 技术关键词跑马灯
- **项目网格**：7/5 交错 Bento 布局，按 4 个方向筛选（全部 / Agent & RAG / AI 视频 / AI 应用 / 数据 & 工具）
- **卡片即入口**：点击截图或「查看详情」打开案例弹窗
- **案例弹窗**：项目背景、关键做法、数据指标、技术栈、界面 / 成品图库（支持点击放大、键盘左右切换、Esc 关闭）
- **能力与技术栈**：4 个能力方向 + 6 行技术栈清单
- **关于与联系**：个人简介、微信号 / 邮箱一键复制、GitHub、微信二维码
- **细节**：滚动进度条、滚动渐显、导航高亮、移动端抽屉菜单、`prefers-reduced-motion` 适配、键盘可操作、无障碍标签

全程无第三方请求（字体、图标、图片都在仓库里），国内访问不依赖任何 CDN。

---

## 目录结构

```
ai-portfolio/
├── index.html                 页面主体（文案、结构、图标）
├── assets/
│   ├── css/style.css          全部样式（设计变量在文件顶部 :root）
│   ├── js/projects.js         ★ 项目数据：改作品集只动这个文件
│   ├── js/app.js              渲染与交互：卡片、筛选、弹窗、图库、复制
│   └── img/                   29 张压缩后的截图 / 成片定格图（共约 4.4 MB）
├── robots.txt
├── .nojekyll
└── README.md
```

---

## 本地预览

不需要安装任何东西：

```bash
cd ai-portfolio
python3 -m http.server 8080
# 打开 http://127.0.0.1:8080
```

也可以直接双击 `index.html` 打开（所有路径都是相对路径）。

---

## 怎么更新内容

### 改项目文字 / 增删项目

只改 `assets/js/projects.js`：

```js
{
  id: "my-project",          // 唯一 id
  cat: "agent",              // agent | video | app | tool
  span: 7,                   // 7 = 宽卡片，5 = 窄卡片
  layout: "browser",         // browser | plain | phones | duo
  accent: "#8fa2ff",         // 卡片强调色
  cover: "assets/img/xxx.jpg",
  title: "项目名",
  sub: "一句话副标题",
  status: "开源 · MIT",
  tagline: "卡片上的一句话定位",
  desc: "卡片描述",
  highlights: ["亮点 1", "亮点 2"],
  metrics: [{ v: "100%", l: "指标说明" }],
  tech: ["Python", "FastAPI"],
  links: [{ type: "github", label: "GitHub", url: "https://..." }],
  detail: {
    intro: "弹窗里的项目背景",
    points: [{ t: "关键做法标题", d: "说明" }],
    gallery: [{ src: "assets/img/xxx.jpg", cap: "图注" }]
  }
}
```

分类名称与颜色在 `projects.js` 顶部的 `PORTFOLIO_CATEGORIES`；筛选按钮和计数会自动生成。

### 四种封面版式（`layout`）

| 值 | 效果 | 用在哪 |
|---|---|---|
| `browser` | 带浏览器标题栏的桌面截图 | 画猜局、OpsMate、Citeroot、kb-agent、尾盘狙击、上架资料包生成器 |
| `plain` | 整幅铺满的截图 | agent-lab（终端示意） |
| `phones` | 三台手机叠放 + 背景幽灵字（需要 `phones` 数组与 `phonesGhost`） | 唱歌视频、冷知识日更 |
| `duo` | 桌面截图 + 右下角悬浮手机（需要 `phone: { src, alt }`） | 妙招工坊 |

### 改个人资料 / 联系方式

在 `index.html` 里搜索：

| 想改什么 | 搜什么 |
|---|---|
| 名字 / 品牌 | `老林`，`AI PORTFOLIO` |
| 微信号 / 邮箱 | `Westson_Lin`，`472245791@qq.com`（各 2 处：展示文字 + `data-copy`） |
| GitHub 链接 | `https://github.com/westsonGoogle` |
| 二维码 | 替换 `assets/img/wechat-qr.jpg` |
| Hero 数字 | `hero-stats`（4 项） |
| 首屏标题 / 简介 | `hero-copy` |

### 换截图

把新图放进 `assets/img/`，覆盖同名文件即可。建议：宽度 ≤ 1600px、JPEG 质量 82 左右（桌面截图约 15–25 万字节/张，手机竖图高 1400px 左右）。

---

## 部署（GitHub Pages）

当前已开启：`main` 分支根目录 → `https://westsongoogle.github.io/ai-portfolio/`。

更新代码后：

```bash
git add -A && git commit -m "update portfolio" && git push
```

GitHub Pages 通常 1–2 分钟内自动重新发布。

新仓库从零开启 Pages：

```bash
gh api --method POST repos/<user>/<repo>/pages \
  -f 'source[branch]=main' -f 'source[path]=/'
```

---

## 说明

- 项目截图与成片定格图均来自本机各项目目录（`画猜局/docs/screenshots`、`opsmate/preview-*.png`、`miaozhao-studio/output`、`冷知识/daily`、`singing-video/output` 等）。
- **agent-lab 卡片与弹窗中的终端画面**是依据其 README 示例还原的对话示意图，不是真实运行录屏。
- 画猜局截图中的「阿明 / 小红 / 小周」、引据 Citeroot 中的「澄野科技」均为项目自带的虚构演示数据。
- 尾盘狙击页面截图中的行情与候选股为 2026-12-29 盘后预览数据，仅作界面展示，不构成任何投资建议。
