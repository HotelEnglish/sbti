# SBTI 人格测试网站

一个基于 HTML5、CSS3 和原生 JavaScript 开发的单页面 SBTI 人格测试网站。

## 📋 项目简介

SBTI（Silly Big Personality Test）是一个基于 15 个心理维度的趣味人格测试，涵盖自我认知、情感模式、态度倾向、行动驱力和社交风格 5 大模型。通过 30 道精心设计的题目，为你匹配 27 种独特的人格类型。

## 🎨 设计特点

- **核心风格**：现代简约主义
- **视觉效果**：
  - 柔和的渐变色背景
  - 毛玻璃特效卡片容器（高斯模糊、半透明背景、细腻边框高光）
  - 新拟态风格按钮（双阴影营造微立体感，点击按压效果）
  - 无衬线字体，充足留白
- **响应式设计**：完美适配移动端和桌面端

## 📁 项目结构

```
SBTI/
├── index.html      # 主 HTML 文件
├── style.css       # 样式文件
├── data.js         # 测试数据（维度、人格类型、题目）
├── app.js          # 应用逻辑
└── README.md       # 项目说明
```

## 🚀 使用方法

1. 直接用浏览器打开 `index.html` 文件
2. 点击"开始测试"按钮
3. 回答 30 道测试题目
4. 查看你的人格类型结果

## 📊 测试维度

### 5 大心理模型，15 个评估维度

#### 👑 自我模型（你怎么看自己）
- S1 - 自尊自信
- S2 - 自我清晰度
- S3 - 核心价值

#### 💖 情感模型（你怎么爱别人）
- E1 - 依恋安全感
- E2 - 情感投入度
- E3 - 边界与依赖

#### 🌎 态度模型（你怎么看世界）
- A1 - 世界观倾向
- A2 - 规则与灵活度
- A3 - 人生意义感

#### 🚀 行动驱力模型（你怎么做事情）
- Ac1 - 动机导向
- Ac2 - 决策风格
- Ac3 - 执行模式

#### 🤝 社交模型（你怎么和人相处）
- So1 - 社交主动性
- So2 - 人际边界感
- So3 - 表达与真实度

## 🎭 人格类型

测试共包含 27 种人格类型，包括：

### 标准人格（18 种）
CTRL（拿捏者）、ATM-er（送钱者）、Dior-s（屌丝）、BOSS（领导者）、THAN-K（感恩者）、OH-NO（哦不人）、GOGO（行者）、SEXY（尤物）、LOVE-R（多情者）、MUM（妈妈）、FAKE（伪人）、OJBK（无所谓人）、MALO（吗喽）、JOKE-R（小丑）、WOC!（握草人）、THIN-K（思考者）、SHIT（愤世者）、ZZZZ（装死者）

### 稀有或隐藏人格（9 种）
POOR（贫困者）、MONK（僧人）、IMSB（傻者）、SOLO（孤儿）、FUCK（草者）、DEAD（死者）、IMFW（废物）、HHHH（傻乐者）、DRUNK（酒鬼）

## ⚙️ 评分算法

1. **维度打分**：根据用户选择，为 15 个子维度自动打分（-3 到 +3）
2. **等级划分**：每个维度分为高、中、低三个等级
3. **匹配逻辑**：将 15 个维度得分与 27 种人格模式逐一对比，找出相似度最高的人格类型
4. **结果输出**：包含主人格类型、匹配度评分、15 维度逐项解读及人格描述

## 🎯 功能特性

- ✅ 30 道趣味场景化题目
- ✅ 题目顺序随机打乱
- ✅ 实时进度条显示
- ✅ 新拟态交互按钮
- ✅ 智能计分算法
- ✅ 详细的人格解读
- ✅ 十五维度评分可视化
- ✅ 完全响应式设计
- ✅ 无外部依赖

## ⚠️ 免责声明

- 本测试仅供娱乐，不作为心理学诊断依据
- 请勿用于招聘评估、正式人格测量等严肃场景
- 测试结果为趣味解读，不必过分认真

## 📱 浏览器兼容性

- Chrome / Edge（推荐）
- Firefox
- Safari
- 移动端浏览器

## 🎨 技术亮点

### 毛玻璃特效
```css
background: rgba(255, 255, 255, 0.15);
backdrop-filter: blur(20px);
-webkit-backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.2);
```

### 新拟态按钮
```css
box-shadow: 
    8px 8px 16px rgba(0, 0, 0, 0.15),
    -8px -8px 16px rgba(255, 255, 255, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
```

### 响应式断点
- 桌面端：> 768px
- 平板端：481px - 768px
- 移动端：≤ 480px

## 📝 开发说明

- 纯手写 HTML/CSS/JS，无 Bootstrap 等外部库
- 代码注释清晰，逻辑严谨
- 模块化设计，易于维护和扩展
- 使用 ES6+ 语法，现代 JavaScript 特性

## 🚀 部署指南

### 本地运行

直接用浏览器打开 `index.html` 文件即可。

### 部署到 Vercel

#### 方法一：通过 GitHub 部署（推荐）

1. **创建 GitHub 仓库**
   ```bash
   cd d:\miro\dev\SBTI
   git init
   git add .
   git commit -m "Initial commit: SBTI 人格测试网站"
   git branch -M main
   git remote add origin https://github.com/你的用户名/仓库名.git
   git push -u origin main
   ```

2. **在 Vercel 中导入**
   - 访问 [vercel.com](https://vercel.com)
   - 点击 "Add New Project"
   - 选择 "Import Git Repository"
   - 选择你刚创建的 GitHub 仓库
   - 点击 "Deploy"

3. **完成部署**
   - Vercel 会自动构建并部署
   - 获得专属域名：`https://sbti-personality-test.vercel.app`
   - 可自定义域名（可选）

#### 方法二：通过 Vercel CLI 部署

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署项目**
   ```bash
   cd d:\miro\dev\SBTI
   vercel
   ```

4. **生产环境部署**
   ```bash
   vercel --prod
   ```

### 部署到其他平台

#### Netlify
1. 访问 [netlify.com](https://netlify.com)
2. 拖拽项目文件夹到 Netlify Drop
3. 或连接 GitHub 仓库自动部署

#### GitHub Pages
1. 推送到 GitHub 仓库
2. 进入 Settings → Pages
3. 选择 main 分支
4. 获得域名：`https://用户名.github.io/仓库名`

## 🎓 学习参考

本测试参考了 SBTI 人格测试的框架和理念，题目和人格描述基于公开资料整理。

## 📄 许可证

MIT License

---

**© 2026 SBTI 人格测试 | 仅供娱乐**
