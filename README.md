# SYSU Optimizer Lab Weekly Report

> 还在担心这周没东西写、周报凑不够字，或者想不起最近到底做了什么？交给 AI 翻翻工作记录，帮你把零散进展整理成一份能交的周报。

这个 Codex Skill 会读取最近一周的 Codex 任务记录，也支持 ChatGPT、Claude、Gemini 等 AI 工具导出的聊天记录，生成：

- 本周工作内容（默认不少于 200 字）
- 下周工作计划（默认不少于 100 字）
- 完成、推进、阻塞和计划的清晰分类
- 低产出周的“论文调研与方向收敛”版本

它会尽量把真实工作写得完整，但不会凭空捏造论文、实验结果或交付物。

## 安装

### 直接让 AI 安装（推荐）

复制仓库链接：

```text
https://github.com/SYSU-OptimizerLab/sysuoptimizerlab-weekly-report
```

然后发给 Codex 或其他支持安装 Skill 的 AI：

```text
请从这个 GitHub 仓库安装 Skill：
https://github.com/SYSU-OptimizerLab/sysuoptimizerlab-weekly-report
```

AI 会读取仓库并完成安装；安装后重新开启一个任务即可使用。

### npx 安装

> npm 包发布后可用，需要 Node.js 18 或更高版本。

```bash
npx sysuoptimizerlab-weekly-report
```

Skill 将安装到 Codex 的 `skills/sysuoptimizerlab-weekly-report` 目录。

### 更新或重新安装

```bash
npx sysuoptimizerlab-weekly-report --force
```

`--force` 会替换已经安装的同名 Skill；不加该参数时，安装器不会覆盖现有文件。

### 从源码安装

克隆本仓库后，将 `sysuoptimizerlab-weekly-report` 文件夹复制到 `~/.codex/skills/` 即可。

## 使用

在 Codex 中直接说：

```text
使用 $sysuoptimizerlab-weekly-report，总结我最近一周的工作，生成本周工作内容和下周工作计划。
```

如果本周进展较少：

```text
使用 $sysuoptimizerlab-weekly-report，重点从论文阅读、方案比较和待验证问题中整理本周周报。
```

也可以附上其他 AI 的聊天导出、Markdown、文本或表格，并指定日期范围、字数或现有周报模板。

## 输出格式

```text
本周工作内容
1. ……
2. ……

下周工作计划
1. ……
2. ……
```

完整规则见 [`sysuoptimizerlab-weekly-report/SKILL.md`](sysuoptimizerlab-weekly-report/SKILL.md)。
