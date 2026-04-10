# GitHub 配置指南

## 🔐 安全提示

**重要：不要将密码或 Token 存储在 .env 文件中！**

- ❌ 不要创建包含密码的 `.env` 文件
- ❌ 不要将敏感信息提交到 Git
- ✅ 使用 GitHub Personal Access Token（更安全）
- ✅ 手动输入密码（最安全）

## 🚀 快速配置（推荐）

### 使用交互式向导脚本

```powershell
cd d:\miro\dev\SBTI
.\setup-github.ps1
```

这个脚本会：
1. ✅ 引导你完成所有步骤
2. ✅ 准备所有需要的命令
3. ✅ 不会执行敏感操作（如输入密码）
4. ✅ 提供详细的操作指引

## 📝 手动配置步骤

### 步骤 1：创建 GitHub 仓库

1. 访问 https://github.com/new
2. 填写信息：
   - **Repository name**: `sbti-personality-test`
   - **Description**: `SBTI 人格测试网站 - 30 道题测出你的 27 种抽象人格类型`
   - ✅ **Public**（公开）
   - ❌ **不要**勾选 "Add a README file"
   - ❌ **不要**勾选 ".gitignore"
   - ❌ **不要**选择 License
3. 点击 "Create repository"

### 步骤 2：初始化本地 Git

```bash
cd d:\miro\dev\SBTI
git init
git add .
git commit -m "Initial commit: SBTI 人格测试网站"
git branch -M main
```

### 步骤 3：关联 GitHub 仓库

```bash
# 替换为你的 GitHub 用户名
git remote add origin https://github.com/你的用户名/sbti-personality-test.git
```

### 步骤 4：推送到 GitHub

```bash
git push -u origin main
```

**这时会要求输入密码：**
- 如果使用 HTTPS，需要输入 GitHub 密码或 Personal Access Token
- 如果使用 SSH，需要配置 SSH 密钥

## 🔑 认证方式

### 方式一：HTTPS + Personal Access Token（推荐）

#### 创建 Token

1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token" → "Generate new token (classic)"
3. 填写信息：
   - **Note**: `SBTI Project Deploy`
   - **Expiration**: 选择 90 天或更久
   - **Scopes**: 勾选 `repo` 和 `workflow`
4. 点击 "Generate token"
5. **复制 Token**（只显示一次，务必保存好）

#### 使用 Token

```bash
git push -u origin main
# 用户名：你的 GitHub 用户名
# 密码：粘贴刚才复制的 Token
```

### 方式二：HTTPS + 密码

直接输入 GitHub 登录密码（不推荐，可能失败）

### 方式三：SSH（最方便，适合长期使用）

#### 配置 SSH

1. **生成 SSH 密钥**
   ```bash
   ssh-keygen -t ed25519 -C "你的邮箱@example.com"
   ```
   一路回车即可

2. **添加 SSH 密钥到 GitHub**
   - 复制公钥：
     ```bash
     cat ~/.ssh/id_ed25519.pub
     ```
   - 访问 https://github.com/settings/keys
   - 点击 "New SSH key"
   - 粘贴公钥
   - 点击 "Add SSH key"

3. **使用 SSH 推送**
   ```bash
   # 修改远程仓库为 SSH 地址
   git remote set-url origin git@github.com:你的用户名/sbti-personality-test.git
   
   # 推送
   git push -u origin main
   ```

## 🔄 后续更新

每次修改代码后，只需：

```bash
git add .
git commit -m "更新说明"
git push
```

Vercel 会自动重新部署！

## 💡 常见问题

### Q1: git push 时密码错误？
**A**: GitHub 已不再支持使用账户密码进行 HTTPS 认证，需要使用 Personal Access Token。

### Q2: Token 在哪里创建？
**A**: https://github.com/settings/tokens

### Q3: Token 需要哪些权限？
**A**: 至少需要 `repo` 权限（完全控制私有仓库）。

### Q4: Token 泄露了怎么办？
**A**: 立即在 GitHub 删除该 Token，重新创建新的。

### Q5: 如何避免每次都输入密码？
**A**: 
- 使用 SSH 方式（推荐）
- 使用 Git Credential Manager（Windows 自带）
- 使用 `git config --global credential.helper cache` 缓存凭证

## 🎯 验证部署

推送成功后：

1. **检查 GitHub 仓库**
   - 访问 `https://github.com/你的用户名/sbti-personality-test`
   - 确认所有文件都已上传

2. **在 Vercel 部署**
   - 访问 https://vercel.com/new
   - 导入你的仓库
   - 点击 Deploy

3. **测试网站**
   - 访问获得的域名
   - 测试所有功能

## 📚 相关文档

- [QUICK_START.md](QUICK_START.md) - 3 分钟快速部署
- [DEPLOYMENT.md](DEPLOYMENT.md) - 详细部署指南
- [README.md](README.md) - 项目说明

---

**需要帮助？** 运行 `.\setup-github.ps1` 获取交互式引导！
