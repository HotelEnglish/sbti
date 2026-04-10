@echo off
chcp 65001 >nul
title SBTI 人格测试 - GitHub + Vercel 部署

echo ========================================
echo   SBTI 人格测试 - GitHub + Vercel 部署
echo ========================================
echo.

:: 检查 Git 是否安装
echo 检查 Git 安装...
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo ✗ Git 未安装，请先安装 Git: https://git-scm.com/
    pause
    exit /b 1
)
echo ✓ Git 已安装
git --version
echo.

:: 初始化 Git
echo 初始化 Git 仓库...
git init

:: 添加所有文件
echo 添加所有文件...
git add .

:: 提交
set /p commitMessage="输入提交信息 (默认：Initial commit: SBTI 人格测试网站): "
if "%commitMessage%"=="" set commitMessage=Initial commit: SBTI 人格测试网站

git commit -m "%commitMessage%"

:: 设置分支
echo 设置默认分支...
git branch -M main

echo.
echo ========================================
echo   GitHub 仓库配置
echo ========================================
echo.

set /p githubUser="输入你的 GitHub 用户名："
set /p repoName="输入仓库名称 (默认：sbti-personality-test): "
if "%repoName%"=="" set repoName=sbti-personality-test

:: 关联远程仓库
echo.
echo 关联 GitHub 仓库...
git remote add origin https://github.com/%githubUser%/%repoName%.git
echo ✓ 远程仓库已配置
echo.

echo ========================================
echo   下一步操作
echo ========================================
echo.
echo 1. 在 GitHub 创建新仓库：
echo    https://github.com/new
echo    仓库名：%repoName%
echo    设为公开 (Public)
echo    不要勾选 'Add a README file'
echo.
echo 2. 创建完成后，运行以下命令推送代码：
echo    git push -u origin main
echo.
echo 3. 前往 Vercel 部署：
echo    https://vercel.com/new
echo    导入 GitHub 仓库：%repoName%
echo    点击 Deploy
echo.
echo ========================================
echo   或者，我可以帮你自动推送（如果你已经在 GitHub 创建了仓库）
echo ========================================
echo.

set /p autoPush="是否现在自动推送？(y/n): "
if /i "%autoPush%"=="y" (
    echo 推送到 GitHub...
    git push -u origin main
    if %errorlevel% equ 0 (
        echo.
        echo ✓ 推送成功！
        echo.
        echo 🎉 代码已推送到 GitHub！
        echo 仓库地址：https://github.com/%githubUser%/%repoName%
        echo.
        echo 接下来请前往 Vercel 部署：
        echo 1. 访问 https://vercel.com/new
        echo 2. 导入仓库：%repoName%
        echo 3. 点击 Deploy
    ) else (
        echo.
        echo ✗ 推送失败，请检查 GitHub 仓库是否存在
        echo.
        echo 手动操作步骤：
        echo 1. 在 GitHub 创建仓库：https://github.com/new
        echo 2. 运行命令推送：git push -u origin main
    )
) else (
    echo 好的，请手动完成以下步骤：
    echo.
    echo 1. 在 GitHub 创建仓库：https://github.com/new
    echo 2. 运行命令推送：git push -u origin main
    echo 3. 前往 Vercel 部署：https://vercel.com/new
)

echo.
echo 详细部署指南请查看：DEPLOYMENT.md
echo.
echo 部署完成！
pause
