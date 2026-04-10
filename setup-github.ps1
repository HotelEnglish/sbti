# SBTI 人格测试 - GitHub 仓库配置向导
# 此脚本帮你准备所有命令，但不会执行敏感操作

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SBTI 人格测试 - GitHub 配置向导" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 获取 GitHub 用户名
Write-Host "为了帮你准备正确的命令，需要一些信息：" -ForegroundColor Yellow
Write-Host ""
$githubUser = Read-Host "你的 GitHub 用户名是什么？"
$repoName = Read-Host "仓库名称 (默认：sbti-personality-test)"
if ([string]::IsNullOrWhiteSpace($repoName)) {
    $repoName = "sbti-personality-test"
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  准备就绪！请按以下步骤操作：" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 步骤 1
Write-Host "【步骤 1】在 GitHub 创建仓库" -ForegroundColor Green
Write-Host "----------------------------------------" -ForegroundColor Gray
Write-Host "1. 访问：https://github.com/new" -ForegroundColor Cyan
Write-Host "2. 填写以下信息：" -ForegroundColor Yellow
Write-Host "   Repository name: $repoName" -ForegroundColor White
Write-Host "   Description: SBTI 人格测试网站 - 30 道题测出你的 27 种抽象人格类型" -ForegroundColor White
Write-Host "   ? Public（公开）" -ForegroundColor Green
Write-Host "   ? 不要勾选 'Add a README file'" -ForegroundColor Red
Write-Host "   ? 不要勾选 '.gitignore'" -ForegroundColor Red
Write-Host "   ? 不要选择 License" -ForegroundColor Red
Write-Host "3. 点击 'Create repository'" -ForegroundColor Yellow
Write-Host ""

$confirm1 = Read-Host "完成上述步骤后，按回车继续"

# 步骤 2
Write-Host ""
Write-Host "【步骤 2】初始化本地 Git 仓库" -ForegroundColor Green
Write-Host "----------------------------------------" -ForegroundColor Gray
Write-Host "在 PowerShell 中执行以下命令：" -ForegroundColor Yellow
Write-Host ""
Write-Host "cd d:\miro\dev\SBTI" -ForegroundColor White
Write-Host "git init" -ForegroundColor White
Write-Host "git add ." -ForegroundColor White
Write-Host "git commit -m `"Initial commit: SBTI 人格测试网站`"" -ForegroundColor White
Write-Host "git branch -M main" -ForegroundColor White
Write-Host ""

$confirm2 = Read-Host "执行完成后，按回车继续"

# 步骤 3
Write-Host ""
Write-Host "【步骤 3】关联 GitHub 仓库" -ForegroundColor Green
Write-Host "----------------------------------------" -ForegroundColor Gray
Write-Host "执行以下命令：" -ForegroundColor Yellow
Write-Host ""
Write-Host "git remote add origin https://github.com/$githubUser/$repoName.git" -ForegroundColor White
Write-Host ""

$confirm3 = Read-Host "执行完成后，按回车继续"

# 步骤 4
Write-Host ""
Write-Host "【步骤 4】推送到 GitHub" -ForegroundColor Green
Write-Host "----------------------------------------" -ForegroundColor Gray
Write-Host "执行以下命令（会要求输入 GitHub 密码或 Token）：" -ForegroundColor Yellow
Write-Host ""
Write-Host "git push -u origin main" -ForegroundColor White
Write-Host ""
Write-Host "? 提示：" -ForegroundColor Cyan
Write-Host "- 如果使用密码登录失败，需要使用 Personal Access Token" -ForegroundColor Yellow
Write-Host "- Token 创建指南：https://docs.github.com/en/authentication" -ForegroundColor Cyan
Write-Host ""

$confirm4 = Read-Host "推送成功后，按回车继续"

# 步骤 5
Write-Host ""
Write-Host "【步骤 5】在 Vercel 部署" -ForegroundColor Green
Write-Host "----------------------------------------" -ForegroundColor Gray
Write-Host "1. 访问：https://vercel.com/new" -ForegroundColor Cyan
Write-Host "2. 使用 GitHub 登录" -ForegroundColor Yellow
Write-Host "3. 找到仓库：$repoName" -ForegroundColor White
Write-Host "4. 点击 'Import'" -ForegroundColor Yellow
Write-Host "5. 点击 'Deploy'" -ForegroundColor Yellow
Write-Host "6. 等待 1-2 分钟" -ForegroundColor Yellow
Write-Host ""
Write-Host "部署完成后，你会获得域名：" -ForegroundColor Cyan
Write-Host "https://$repoName-xxx.vercel.app" -ForegroundColor White
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  ? 配置完成！" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "后续更新代码时，只需执行：" -ForegroundColor Yellow
Write-Host "  git add ." -ForegroundColor White
Write-Host "  git commit -m `"更新说明`"" -ForegroundColor White
Write-Host "  git push" -ForegroundColor White
Write-Host ""
Write-Host "Vercel 会自动重新部署（1-2 分钟）" -ForegroundColor Cyan
Write-Host ""
Write-Host "详细文档请查看：DEPLOYMENT.md" -ForegroundColor Cyan
Write-Host ""
