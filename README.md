# 对话小说改编游戏（GitHub Pages）

这是一个可直接部署到 **GitHub Pages** 的纯前端小游戏模板：

- AI 作为 NPC（基于固定故事大纲 + 分支）
- 玩家通过输入对话推进闯关
- 以文字描述 + 对话驱动剧情
- 所有内容都在静态文件中，无需后端

## 快速开始

1. 直接打开 `index.html` 本地体验。
2. 或推送到 GitHub 仓库后，开启 Pages：
   - `Settings` → `Pages`
   - Source 选择 `Deploy from a branch`
   - Branch 选择 `main` / `root`

## 文件说明

- `index.html`：页面结构
- `styles.css`：样式
- `game.js`：剧情引擎与对话逻辑

## 如何改剧情

编辑 `game.js` 中的 `STORY` 对象：

- `intro`：开场文本
- `stages`：关卡列表
  - `narration`：关卡描述
  - `npcPrompt`：NPC 当前发言
  - `accept`：该关通过的关键词（任一命中即可）
  - `hint`：未命中时提示
  - `onPass`：过关反馈

## 注意

这是一个“规则驱动”的轻量版本，方便先把玩法跑起来。后续可接入真实 LLM API，把 `evaluateInput` 改成模型判断。


## 404 排查（GitHub Pages）

如果你看到 `404 File not found`，通常是访问地址或 Pages 发布源配置错误：

1. **用户主页仓库**（仓库名必须是 `<username>.github.io`）
   - 访问地址：`https://<username>.github.io/`
2. **项目仓库**（任意仓库名）
   - 访问地址：`https://<username>.github.io/<repo>/`

本仓库已提供 `.github/workflows/pages.yml` 自动部署工作流。

- 到 `Settings -> Pages` 确认 `Build and deployment` 为 **GitHub Actions**。
- 推送后等待 Actions 成功，再访问页面。
- 若仍报错，可先访问仓库生成的 `404.html` 进行自检提示。
