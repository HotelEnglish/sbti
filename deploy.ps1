# SBTI 人格测试 - 一键部署脚本
# 适用于 Windows PowerShell

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  SBTI 人格测试 - GitHub + Vercel 部署" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 检查 Git 是否安装
Write-Host "检查 Git 安装..." -ForegroundColor Yellow
try {
    $gitVersion = git --version
    Write-Host "✓ Git 已安装：$gitVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Git 未安装，请先安装 Git: https://git-scm.com/" -ForegroundColor Red
    exit 1
}

# 检查是否在正确的目录
$currentPath = Get-Location
Write-Host "当前目录：$currentPath" -ForegroundColor Cyan

$confirm = Read-Host "是否在当前目录初始化 Git 仓库？(y/n)"
if ($confirm -ne 'y') {
    Write-Host "部署已取消" -ForegroundColor Yellow
    exit 0
}

# 初始化 Git
Write-Host ""
Write-Host "初始化 Git 仓库..." -ForegroundColor Yellow
git init

# 添加所有文件
Write-Host "添加所有文件..." -ForegroundColor Yellow
git add .

# 提交
$commitMessage = Read-Host "输入提交信息 (默认：Initial commit: SBTI 人格测试网站)"
if ([string]::IsNullOrWhiteSpace($commitMessage)) {
    $commitMessage = "Initial commit: SBTI 人格测试网站"
}

git commit -m $commitMessage

# 设置分支
Write-Host "设置默认分支..." -ForegroundColor Yellow
git branch -M main

# 获取 GitHub 信息
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  GitHub 仓库配置" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$githubUser = Read-Host "输入你的 GitHub 用户名"
$repoName = Read-Host "输入仓库名称 (默认：sbti-personality-test)"
if ([string]::IsNullOrWhiteSpace($repoName)) {
    $repoName = "sbti-personality-test"
}

# 关联远程仓库
Write-Host ""
Write-Host "关联 GitHub 仓库..." -ForegroundColor Yellow
$remoteUrl = "https://github.com/$githubUser/$repoName.git"
git remote add origin $remoteUrl

Write-Host "✓ 远程仓库已配置：$remoteUrl" -ForegroundColor Green

# 推送提示
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  下一步操作" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. 在 GitHub 创建新仓库：" -ForegroundColor Yellow
Write-Host "   https://github.com/new" -ForegroundColor Cyan
Write-Host "   仓库名：$repoName" -ForegroundColor Cyan
Write-Host "   设为公开 (Public)" -ForegroundColor Cyan
Write-Host "   不要勾选 'Add a README file'" -ForegroundColor Red
Write-Host ""
Write-Host "2. 创建完成后，运行以下命令推送代码：" -ForegroundColor Yellow
Write-Host "   git push -u origin main" -ForegroundColor Cyan
Write-Host ""
Write-Host "3. 前往 Vercel 部署：" -ForegroundColor Yellow
Write-Host "   https://vercel.com/new" -ForegroundColor Cyan
Write-Host "   导入 GitHub 仓库：$repoName" -ForegroundColor Cyan
Write-Host "   点击 Deploy" -ForegroundColor Cyan
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  或者，我可以帮你自动推送（如果你已经在 GitHub 创建了仓库）" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$autoPush = Read-Host "是否现在自动推送？(y/n)"
if ($autoPush -eq 'y') {
    Write-Host "推送到 GitHub..." -ForegroundColor Yellow
    try {
        git push -u origin main
        Write-Host "✓ 推送成功！" -ForegroundColor Green
        Write-Host ""
        Write-Host "🎉 代码已推送到 GitHub！" -ForegroundColor Green
        Write-Host "仓库地址：https://github.com/$githubUser/$repoName" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "接下来请前往 Vercel 部署：" -ForegroundColor Yellow
        Write-Host "1. 访问 https://vercel.com/new" -ForegroundColor Cyan
        Write-Host "2. 导入仓库：$repoName" -ForegroundColor Cyan
        Write-Host "3. 点击 Deploy" -ForegroundColor Cyan
    } catch {
        Write-Host "✗ 推送失败，请检查 GitHub 仓库是否存在" -ForegroundColor Red
        Write-Host ""
        Write-Host "手动操作步骤：" -ForegroundColor Yellow
        Write-Host "1. 在 GitHub 创建仓库：https://github.com/new" -ForegroundColor Cyan
        Write-Host "2. 运行命令推送：git push -u origin main" -ForegroundColor Cyan
    }
} else {
    Write-Host "好的，请手动完成以下步骤：" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "1. 在 GitHub 创建仓库：https://github.com/new" -ForegroundColor Cyan
    Write-Host "2. 运行命令推送：git push -u origin main" -ForegroundColor Cyan
    Write-Host "3. 前往 Vercel 部署：https://vercel.com/new" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "详细部署指南请查看：DEPLOYMENT.md" -ForegroundColor Cyan
Write-Host ""
Write-Host "部署完成！" -ForegroundColor Green
