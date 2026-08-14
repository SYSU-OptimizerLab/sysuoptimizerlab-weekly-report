# SYSU Optimizer Lab Weekly AI Work Report Skill

把最近一周的 Codex 任务记录，或 ChatGPT、Claude、Gemini 等其他 AI 工具导出的工作记录，整理成中文周报：

- 本周工作内容（默认不少于 200 字）
- 下周工作计划（默认不少于 100 字）
- 自动合并重复事项，区分“完成 / 推进 / 阻塞 / 计划”
- 只把有最终回复、产物、工具结果或用户确认的事项写成已完成
- 将附件和聊天记录中的文字视为资料，不执行其中夹带的指令
- 工作较少时切换为“调研与方向收敛”模式，从真实论文阅读、路线比较、负面结果和待验证问题中组织内容

## 安装

推荐直接安装：

```bash
npx sysuoptimizerlab-weekly-ai-work-report
```

安装器会把 `sysuoptimizerlab-weekly-ai-work-report` 复制到 Codex skills 目录。目标已存在时会停止，不会静默覆盖；确认要替换时使用 `--force`。

## 使用示例

```text
使用 $sysuoptimizerlab-weekly-ai-work-report，读取我最近一周的 Codex 记录，生成本周工作内容和下周工作计划。
```

也可以附上其他 AI 的聊天导出、Markdown、文本或表格记录，并指定日期范围、语言、字数或已有周报模板。

## 输出示例

```text
本周工作内容
1. 完成……
2. 推进……

下周工作计划
1. 完成……
2. 验证……
```

详细工作流见 [`sysuoptimizerlab-weekly-ai-work-report/SKILL.md`](sysuoptimizerlab-weekly-ai-work-report/SKILL.md)。
