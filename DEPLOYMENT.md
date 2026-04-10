# SBTI 人格测试 - 部署指南

本文档提供详细的部署步骤，帮助你将 SBTI 人格测试网站部署到互联网。

## 📋 前置准备

- Git（已安装）
- GitHub 账号
- Vercel 账号（可用 GitHub 登录）
- Node.js（可选，用于 Vercel CLI）

## 🚀 推荐方案：GitHub + Vercel

这是最简单、最推荐的部署方式，完全免费且自动化。

### 第一步：创建 GitHub 仓库

1. **打开命令行**（PowerShell 或 CMD）

2. **初始化 Git 仓库**
   ```bash
   cd d:\miro\dev\SBTI
   git init
   ```

3. **添加所有文件**
   ```bash
   git add .
   ```

4. **提交代码**
   ```bash
   git commit -m "Initial commit: SBTI 人格测试网站"
   ```

5. **设置默认分支**
   ```bash
   git branch -M main
   ```

6. **在 GitHub 创建新仓库**
   - 访问 https://github.com/new
   - 仓库名：`sbti-personality-test`（或其他你喜欢的名字）
   - 设为公开（Public）
   - **不要**勾选 "Add a README file"
   - 点击 "Create repository"

7. **关联远程仓库**
   ```bash
   git remote add origin https://github.com/你的用户名/sbti-personality-test.git
   ```

8. **推送代码到 GitHub**
   ```bash
   git push -u origin main
   ```

### 第二步：在 Vercel 部署

1. **登录 Vercel**
   - 访问 https://vercel.com
   - 点击 "Sign Up" 或 "Log In"
   - 选择 "Continue with GitHub"

2. **导入项目**
   - 点击 "Add New Project"
   - 选择 "Import Git Repository"
   - 找到 `sbti-personality-test` 仓库
   - 点击 "Import"

3. **配置项目**（保持默认即可）
   - Framework Preset: `Other`
   - Root Directory: `./`
   - Build Command: 留空
   - Output Directory: `./`

4. **开始部署**
   - 点击 "Deploy"
   - 等待 1-2 分钟

5. **完成！**
   - 获得专属域名：`https://sbti-personality-test-xxx.vercel.app`
   - 点击 "Visit" 查看网站

### 第三步：自定义域名（可选）

1. **在 Vercel 设置域名**
   - 进入项目 → Settings → Domains
   - 输入你的域名（如 `sbti.test.com`）
   - 点击 "Add"

2. **配置 DNS**
   - 在你的域名服务商处添加：
     - 类型：`CNAME`
     - 主机：`www` 或 `@`
     - 值：`cname.vercel-dns.com`

3. **等待生效**
   - DNS  propagation 通常需要几分钟到几小时

## 🔄 自动部署

配置完成后，每次推送到 GitHub 都会自动部署：

```bash
# 修改代码后
git add .
git commit -m "修复某个问题"
git push
```

Vercel 会自动检测更新并重新部署，通常 1-2 分钟完成。

## 📱 其他部署方案

### 方案二：Vercel CLI（适合快速测试）

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录**
   ```bash
   vercel login
   ```

3. **部署**
   ```bash
   cd d:\miro\dev\SBTI
   vercel
   ```

4. **生产部署**
   ```bash
   vercel --prod
   ```

### 方案三：Netlify

1. **访问** https://netlify.com/drop
2. **拖拽**整个项目文件夹
3. **完成**！获得 `https://xxx.netlify.app` 域名

### 方案四：GitHub Pages

1. **推送代码到 GitHub**（见第一步）

2. **启用 GitHub Pages**
   - 进入仓库 → Settings → Pages
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
   - 点击 "Save"

3. **访问**
   - `https://你的用户名.github.io/sbti-personality-test/`

### 方案五：Cloudflare Pages

1. **登录** https://dash.cloudflare.com
2. **进入** Workers & Pages → Create Application
3. **连接** GitHub 仓库
4. **部署**

## 🎯 验证部署

部署完成后，测试以下功能：

- ✅ 首页正常显示
- ✅ 开始测试按钮可点击
- ✅ 题目正常显示和切换
- ✅ 进度条正常
- ✅ 结果页正常显示
- ✅ 分享功能可用
- ✅ 结果图片生成正常
- ✅ 移动端响应式正常

## 🐛 常见问题

### Q1: Vercel 部署失败
**A:** 检查 `vercel.json` 配置是否正确，确保项目是纯静态文件。

### Q2: GitHub Pages 访问 404
**A:** 等待 1-2 分钟，GitHub Pages 需要时间构建。

### Q3: 自定义域名不生效
**A:** DNS 生效需要时间，通常 5-30 分钟，最长 24 小时。

### Q4: 移动端样式错乱
**A:** 检查浏览器缓存，强制刷新（Ctrl+F5）。

## 📊 性能优化建议

1. **启用 CDN**：Vercel 自带全球 CDN
2. **图片优化**：如需添加图片，使用 WebP 格式
3. **代码压缩**：可使用工具压缩 CSS/JS（当前已足够轻量）
4. **缓存策略**：Vercel 自动配置最佳缓存

## 🎉 部署完成！

现在你可以：
- 分享链接给朋友
- 在社交媒体宣传
- 收集用户反馈
- 继续迭代优化

祝你部署顺利！🚀

---

**最后更新**: 2026-04-10
