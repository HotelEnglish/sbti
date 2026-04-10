# 快速部署指南

## 🚀 3 分钟部署到 Vercel

### 方法一：使用部署脚本（最简单）

#### Windows 用户

**使用 PowerShell 脚本：**
```powershell
cd d:\miro\dev\SBTI
.\deploy.ps1
```

**或使用 CMD 批处理：**
```cmd
cd d:\miro\dev\SBTI
deploy.bat
```

脚本会自动帮你：
1. ✅ 初始化 Git 仓库
2. ✅ 添加所有文件
3. ✅ 提交代码
4. ✅ 配置 GitHub 远程仓库
5. ✅ 推送到 GitHub（可选）

然后你只需要：
1. 在 GitHub 创建仓库（脚本会提供链接）
2. 在 Vercel 导入仓库
3. 完成！

### 方法二：手动部署

#### 步骤 1：推送到 GitHub

```bash
# 进入项目目录
cd d:\miro\dev\SBTI

# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: SBTI 人格测试网站"

# 设置分支
git branch -M main

# 关联 GitHub 仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/sbti-personality-test.git

# 推送
git push -u origin main
```

#### 步骤 2：在 Vercel 部署

1. 访问 https://vercel.com/new
2. 使用 GitHub 登录
3. 找到你的仓库 `sbti-personality-test`
4. 点击 "Import"
5. 点击 "Deploy"
6. 等待 1-2 分钟

#### 步骤 3：完成！

获得你的专属域名：
```
https://sbti-personality-test-xxx.vercel.app
```

## 📱 分享你的测试

现在可以：
- ✅ 分享链接给朋友
- ✅ 发朋友圈
- ✅ 收集反馈
- ✅ 继续优化

## 🔄 后续更新

修改代码后，只需：

```bash
git add .
git commit -m "修复某个问题"
git push
```

Vercel 会自动重新部署（1-2 分钟）。

## 💡 提示

- Vercel 提供免费 HTTPS 证书
- 支持自定义域名
- 全球 CDN 加速
- 自动压缩优化

---

**详细文档**: 查看 [DEPLOYMENT.md](DEPLOYMENT.md)
