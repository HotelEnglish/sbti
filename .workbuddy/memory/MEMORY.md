# SBTI 人格测试项目记忆

## 项目位置
`d:\miro\dev\SBTI\`

## 技术实现
- **技术栈**：HTML5 + CSS3 + Vanilla JavaScript
- **无外部依赖**：纯手写，不使用 Bootstrap 等库
- **设计风格**：现代简约 + 毛玻璃特效 + 新拟态按钮

## 核心文件
- `index.html` - 主 HTML 结构
- `style.css` - 样式（毛玻璃、新拟态、响应式）
- `data.js` - 测试数据（15 维度、27 人格类型、30 题目）
- `app.js` - 应用逻辑（计分算法、结果计算）

## SBTI 测试框架
- **5 大心理模型**：自我模型、情感模型、态度模型、行动驱力模型、社交模型
- **15 个维度**：每个模型 3 个子维度
- **27 种人格类型**：18 种标准人格 + 9 种稀有/隐藏人格
- **评分机制**：维度打分（-3 到 +3）→ 等级划分（高/中/低）→ 人格匹配

## 人格类型列表
标准人格：CTRL、ATM-er、Dior-s、BOSS、THAN-K、OH-NO、GOGO、SEXY、LOVE-R、MUM、FAKE、OJBK、MALO、JOKE-R、WOC!、THIN-K、SHIT、ZZZZ
稀有人格：POOR、MONK、IMSB、SOLO、FUCK、DEAD、IMFW、HHHH、DRUNK

## 使用方式
浏览器直接打开 `index.html` 即可测试

## 注意事项
- 测试仅供娱乐，不做心理诊断依据
- 题目顺序随机打乱
- 结果包含匹配度百分比和 15 维度可视化评分
