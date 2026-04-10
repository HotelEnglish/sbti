// ==================== SBTI 测试应用逻辑 ====================

// 全局变量
let currentQuestionIndex = 0;
let userScores = {};
let shuffledQuestions = [];

// 初始化分数
function initScores() {
    userScores = {};
    dimensions.forEach(dim => {
        userScores[dim.code] = 0;
    });
}

// 洗牌算法
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// 开始测试
function startQuiz() {
    initScores();
    currentQuestionIndex = 0;
    shuffledQuestions = shuffleArray(questions);
    
    switchPage('quiz-page');
    showQuestion();
}

// 切换页面
function switchPage(pageId) {
    // 隐藏所有页面和加载动画
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById('loading-page').classList.remove('active');
    
    // 显示目标页面
    document.getElementById(pageId).classList.add('active');
}

// 显示题目
function showQuestion() {
    const question = shuffledQuestions[currentQuestionIndex];
    
    document.getElementById('question-number').textContent = `第 ${currentQuestionIndex + 1} 题`;
    document.getElementById('question-text').textContent = question.text;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.textContent = option.text;
        button.onclick = () => selectOption(option.scores);
        optionsContainer.appendChild(button);
    });
    
    updateProgress();
}

// 更新进度条
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / shuffledQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('progress-text').textContent = `第 ${currentQuestionIndex + 1} / ${shuffledQuestions.length} 题`;
}

// 选择选项
function selectOption(scores) {
    Object.keys(scores).forEach(dimCode => {
        userScores[dimCode] += scores[dimCode];
    });
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion();
    } else {
        calculateResults();
    }
}

// 计算结果
function calculateResults() {
    // 显示加载动画
    document.getElementById('loading-page').classList.add('active');
    
    setTimeout(() => {
        const results = calculatePersonalityMatch();
        showResults(results);
    }, 2000);
}

// 计算人格匹配
function calculatePersonalityMatch() {
    const dimensionScores = {};
    
    // 统计每个维度被问到的次数
    const dimensionQuestionCount = {};
    dimensions.forEach(dim => {
        dimensionQuestionCount[dim.code] = 0;
    });
    
    questions.forEach(question => {
        question.options.forEach(option => {
            Object.keys(option.scores).forEach(dimCode => {
                if (dimensionQuestionCount.hasOwnProperty(dimCode)) {
                    dimensionQuestionCount[dimCode]++;
                }
            });
        });
    });
    
    // 计算每个维度的得分和等级
    dimensions.forEach(dim => {
        const questionCount = dimensionQuestionCount[dim.code] || 1;
        const maxPossibleScore = questionCount * 3;
        const score = userScores[dim.code];
        
        // 归一化到 -1 到 1
        const normalizedScore = score / maxPossibleScore;
        
        // 使用更宽松的阈值（±0.2）
        if (normalizedScore >= 0.2) {
            dimensionScores[dim.code] = { 
                level: 'high', 
                value: Math.min(100, Math.round((normalizedScore + 1) * 50)), 
                label: '高',
                rawScore: score,
                normalized: normalizedScore
            };
        } else if (normalizedScore <= -0.2) {
            dimensionScores[dim.code] = { 
                level: 'low', 
                value: Math.max(0, Math.round((normalizedScore + 1) * 50)), 
                label: '低',
                rawScore: score,
                normalized: normalizedScore
            };
        } else {
            // 中等，但要区分偏向
            const value = Math.round((normalizedScore + 1) * 50);
            if (value > 55) {
                dimensionScores[dim.code] = { 
                    level: 'medium-high', 
                    value: value, 
                    label: '中偏高',
                    rawScore: score,
                    normalized: normalizedScore
                };
            } else if (value < 45) {
                dimensionScores[dim.code] = { 
                    level: 'medium-low', 
                    value: value, 
                    label: '中偏低',
                    rawScore: score,
                    normalized: normalizedScore
                };
            } else {
                dimensionScores[dim.code] = { 
                    level: 'medium', 
                    value: value, 
                    label: '中',
                    rawScore: score,
                    normalized: normalizedScore
                };
            }
        }
    });
    
    // 计算所有类型的匹配度
    const matches = [];
    Object.keys(personalityTypes).forEach(typeCode => {
        // 跳过 DRUNK 和 HHHH，这两个是特殊类型
        if (typeCode === 'DRUNK' || typeCode === 'HHHH') {
            return;
        }
        
        const matchScore = calculateMatchScore(typeCode, dimensionScores);
        matches.push({
            code: typeCode,
            score: matchScore,
            type: personalityTypes[typeCode]
        });
    });
    
    matches.sort((a, b) => b.score - a.score);
    
    // 处理特殊情况
    let bestMatch = matches[0];
    
    // 如果最高匹配度低于 50%，使用 HHHH（兜底类型）
    if (bestMatch.score < 50) {
        bestMatch = {
            code: 'HHHH',
            score: Math.round(50 + Math.random() * 10),
            type: personalityTypes['HHHH']
        };
    }
    
    return {
        bestMatch: bestMatch,
        dimensionScores: dimensionScores,
        allMatches: matches
    };
}

// 计算单个类型的匹配度
function calculateMatchScore(typeCode, dimensionScores) {
    const typeProfiles = {
        'CTRL': { 'S2': 'high', 'Ac2': 'high', 'Ac3': 'high', 'A2': 'high' },
        'ATM-er': { 'E2': 'high', 'E3': 'high', 'So1': 'medium' },
        'Dior-s': { 'S1': 'medium', 'A3': 'low', 'So1': 'low' },
        'BOSS': { 'S1': 'high', 'Ac1': 'high', 'Ac2': 'high', 'So1': 'high' },
        'THAN-K': { 'A1': 'high', 'E2': 'medium', 'S1': 'medium' },
        'OH-NO': { 'A1': 'low', 'Ac2': 'high', 'So2': 'medium' },
        'GOGO': { 'Ac1': 'high', 'Ac3': 'high', 'A2': 'low' },
        'SEXY': { 'So1': 'high', 'So3': 'high', 'S1': 'high' },
        'LOVE-R': { 'E2': 'high', 'So3': 'high', 'A3': 'high' },
        'MUM': { 'E2': 'high', 'So1': 'medium', 'E3': 'low' },
        'FAKE': { 'So3': 'low', 'So1': 'high', 'S2': 'low' },
        'OJBK': { 'A2': 'low', 'So1': 'low', 'A3': 'low' },
        'MALO': { 'A2': 'low', 'Ac1': 'medium', 'So2': 'low' },
        'JOKE-R': { 'So1': 'high', 'So3': 'high', 'E2': 'low' },
        'WOC!': { 'So3': 'high', 'Ac2': 'medium', 'E2': 'medium' },
        'THIN-K': { 'Ac2': 'high', 'S2': 'high', 'So1': 'low' },
        'SHIT': { 'A1': 'low', 'Ac3': 'high', 'So3': 'low' },
        'ZZZZ': { 'Ac3': 'low', 'Ac1': 'medium', 'A3': 'low' },
        'POOR': { 'S2': 'high', 'So1': 'low', 'Ac1': 'high' },
        'MONK': { 'So1': 'low', 'So2': 'high', 'A3': 'medium' },
        'IMSB': { 'S1': 'low', 'Ac2': 'low', 'E2': 'high' },
        'SOLO': { 'So1': 'low', 'So2': 'high', 'E3': 'high' },
        'FUCK': { 'Ac1': 'high', 'A2': 'low', 'So3': 'high' },
        'DEAD': { 'Ac1': 'low', 'A3': 'low', 'So1': 'low' },
        'IMFW': { 'S1': 'low', 'E3': 'high', 'E2': 'high' }
    };
    
    const profile = typeProfiles[typeCode] || {};
    let matchScore = 0;
    let totalWeight = 0;
    
    Object.keys(profile).forEach(dimCode => {
        const expectedLevel = profile[dimCode];
        const actualData = dimensionScores[dimCode];
        
        if (!actualData) return;
        
        const actualLevel = actualData.level;
        const actualValue = actualData.value;
        const weight = 4; // 提高权重
        
        // 完全匹配
        if (expectedLevel === actualLevel) {
            const strengthBonus = Math.abs(actualValue - 50) / 100;
            matchScore += weight * (1 + strengthBonus * 0.5);
        }
        // 部分匹配（处理 medium-high 和 medium-low）
        else if (
            (expectedLevel === 'high' && (actualLevel === 'medium-high' || actualLevel === 'medium' && actualValue > 55)) ||
            (expectedLevel === 'low' && (actualLevel === 'medium-low' || actualLevel === 'medium' && actualValue < 45))
        ) {
            matchScore += weight * 0.7;
        }
        // 轻微匹配
        else if (
            (expectedLevel === 'high' && actualLevel === 'medium' && actualValue > 50) ||
            (expectedLevel === 'low' && actualLevel === 'medium' && actualValue < 50)
        ) {
            matchScore += weight * 0.4;
        }
        
        totalWeight += weight;
    });
    
    // 基础匹配度
    let basePercentage = totalWeight > 0 ? (matchScore / totalWeight) * 100 : 0;
    
    // 添加微小随机波动（±2%）
    const randomFactor = (Math.random() * 4 - 2);
    
    // 确保分数在合理范围内（50-98）
    let finalScore = Math.round(basePercentage + randomFactor);
    finalScore = Math.min(98, Math.max(50, finalScore));
    
    return finalScore;
}

// 显示结果
function showResults(results) {
    const { bestMatch, dimensionScores } = results;
    
    // 隐藏加载动画
    document.getElementById('loading-page').classList.remove('active');
    
    // 填充结果数据
    document.getElementById('result-type').textContent = bestMatch.code;
    document.getElementById('result-name').textContent = bestMatch.type.name;
    document.getElementById('result-desc').textContent = bestMatch.type.desc;
    document.getElementById('match-percentage').textContent = `${bestMatch.score}%`;
    
    const dimensionsContainer = document.getElementById('dimensions-container');
    dimensionsContainer.innerHTML = '';
    
    dimensions.forEach(dim => {
        const scoreData = dimensionScores[dim.code];
        const dimensionItem = document.createElement('div');
        dimensionItem.className = 'dimension-item';
        
        dimensionItem.innerHTML = `
            <div class="dimension-header">
                <span class="dimension-name">${dim.name}</span>
                <span class="dimension-score">${scoreData.label}</span>
            </div>
            <div class="dimension-bar">
                <div class="dimension-fill ${scoreData.level}" style="width: ${scoreData.value}%"></div>
            </div>
        `;
        
        dimensionsContainer.appendChild(dimensionItem);
    });
    
    // 显示结果页面
    document.getElementById('result-page').classList.add('active');
    
    // 初始化分享数据
    initShareData(bestMatch);
    
    // 生成结果卡片
    generateResultCard(bestMatch);
}

// 重新测试
function restartQuiz() {
    switchPage('home-page');
}

// ==================== 分享功能 ====================
let currentResult = null;

// 生成结果卡片
function generateResultCard(result) {
    const canvas = document.getElementById('result-canvas');
    const ctx = canvas.getContext('2d');
    
    // 确保 canvas 尺寸正确
    canvas.width = 600;
    canvas.height = 800;
    
    // 背景渐变
    const gradient = ctx.createLinearGradient(0, 0, 0, 800);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(0.5, '#764ba2');
    gradient.addColorStop(1, '#f093fb');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 600, 800);
    
    // 顶部装饰
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.beginPath();
    ctx.arc(500, 100, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(100, 150, 80, 0, Math.PI * 2);
    ctx.fill();
    
    // 标题
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('SBTI 人格测试', 300, 80);
    
    // 人格类型标签
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.roundRect(150, 130, 300, 50, 25);
    ctx.fill();
    
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 32px Arial';
    ctx.fillText(result.type.name, 300, 165);
    
    // 人格代号
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '20px Arial';
    ctx.fillText(result.code, 300, 200);
    
    // 匹配度
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.beginPath();
    ctx.arc(300, 280, 90, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 56px Arial';
    ctx.fillText(result.score + '%', 300, 290);
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '18px Arial';
    ctx.fillText('匹配度', 300, 320);
    
    // 人格解读标题
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 22px Arial';
    ctx.fillText('🎭 人格解读', 300, 380);
    
    // 人格解读内容（自动换行）
    const desc = result.type.desc;
    const lines = wrapText(ctx, desc, 280, 500, 24);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = '18px Arial';
    ctx.textAlign = 'left';
    lines.forEach((line, index) => {
        ctx.fillText(line, 60, 420 + index * 28);
    });
    
    // 底部装饰线
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(100, 650);
    ctx.lineTo(500, 650);
    ctx.stroke();
    
    // 底部文字
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('仅供娱乐 · 不做心理诊断依据', 300, 690);
    ctx.fillText('SBTI · Silly Big Personality Test', 300, 720);
    
    // 显示卡片容器
    document.getElementById('result-card-container').style.display = 'block';
}

// 文本自动换行
function wrapText(ctx, text, maxWidth, maxHeight, lineHeight) {
    const words = text.split('');
    const lines = [];
    let currentLine = '';
    
    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        const testLine = currentLine + word;
        const metrics = ctx.measureText(testLine);
        
        if (metrics.width > maxWidth || (word === '。' || word === '，')) {
            if (word !== '。' && word !== '，') {
                currentLine += word;
            } else {
                currentLine += word;
            }
            lines.push(currentLine);
            currentLine = '';
        } else {
            currentLine = testLine;
        }
    }
    
    if (currentLine) {
        lines.push(currentLine);
    }
    
    return lines.slice(0, Math.floor(maxHeight / lineHeight));
}

// 下载结果图片
function downloadResultImage() {
    const canvas = document.getElementById('result-canvas');
    
    // 确保 canvas 已经绘制完成
    if (canvas.width === 0 || canvas.height === 0) {
        showToast('图片生成中，请稍后...');
        return;
    }
    
    canvas.toBlob(blob => {
        if (!blob) {
            showToast('图片生成失败，请重试');
            return;
        }
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `我的 SBTI 人格-${currentResult.type.name}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showToast('图片已保存，可以分享到朋友圈啦！');
    }, 'image/png');
    
    hideShareMenu();
}

// 初始化分享数据
function initShareData(result) {
    currentResult = result;
    const shareTitle = `我的 SBTI 人格是「${result.type.name}」，匹配度${result.score}%！`;
    const shareDesc = result.type.desc.substring(0, 50) + '...';
    
    document.getElementById('share-title').textContent = shareTitle;
    document.getElementById('share-desc').textContent = shareDesc;
    document.getElementById('share-link').value = window.location.href;
}

// 显示分享菜单
function showShareMenu() {
    document.getElementById('share-modal').classList.add('active');
}

// 隐藏分享菜单
function hideShareMenu() {
    document.getElementById('share-modal').classList.remove('active');
}

// 分享给朋友
function shareToFriends() {
    if (currentResult) {
        const text = `我的 SBTI 人格是「${currentResult.type.name}」，匹配度${currentResult.score}%！${currentResult.type.desc}`;
        copyToClipboard(text + '\n\n' + window.location.href);
        showToast('已复制测试结果，请粘贴发送给好友');
    }
    hideShareMenu();
}

// 分享到朋友圈
function shareToMoments() {
    if (currentResult) {
        const text = `我的 SBTI 人格是「${currentResult.type.name}」，匹配度${currentResult.score}%！快来看看你是什么人格吧～`;
        copyToClipboard(text + '\n\n' + window.location.href);
        showToast('已复制测试结果，请粘贴发布朋友圈');
    }
    hideShareMenu();
}

// 复制链接
function copyLink() {
    copyToClipboard(window.location.href);
    showToast('链接已复制');
    hideShareMenu();
}

// 复制到剪贴板
function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text);
    } else {
        // 兼容方案
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
        } catch (err) {
            console.error('复制失败', err);
        }
        document.body.removeChild(textArea);
    }
}

// 显示提示消息
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.8);
        color: #fff;
        padding: 15px 25px;
        border-radius: 10px;
        font-size: 1rem;
        z-index: 2000;
        animation: fadeIn 0.3s ease;
        max-width: 80%;
        text-align: center;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 2000);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    initScores();
});
