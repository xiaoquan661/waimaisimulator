---
name: lamps-skill-version-check
version: "24"
description: 每日首次处理本项目对话时，必须先检查已安装的 Lamps 开发 Skill 是否为平台最新版本。不是最新则提醒用户可以更新，用户同意后再按接口返回的导入提示词更新。用户说更新 skill、升级 skill、检查 skill 版本，或在本仓库开始当天第一次对话、接入 Lamps、开发或修改游戏、使用平台能力时使用。
---

# Skill 版本检查

当天第一次回复用户前必须完成本检查。今天已经检查过则直接处理用户原请求，不要重复提醒。

# 每日一次

检查记录写在项目根目录 `.lamps/skill-version-check-date`，内容只有一行日期 `YYYY-MM-DD`（东八区当天）。

- 文件存在且日期是今天：跳过本 skill，处理用户原请求。
- 否则执行下面的检查。检查结束后（成功、失败或已提醒）都写入今天的日期。没有 `.lamps/` 时先建目录。不要提交该文件到 git。

# 拉取最新配置

`GET https://lamps-api.hoorahgo.com/creator/basic/getSkillConfig`

不需要认证 Key。不要把响应写进游戏代码。

```bash
curl -sS https://lamps-api.hoorahgo.com/creator/basic/getSkillConfig
```

只认这两个字段：

| 字段 | 含义 |
| --- | --- |
| `data.skillVersion` | 平台最新 Skill 包版本 |
| `data.installPrompt` | 导入/更新提示词 |

`success` 不是 true，或缺少上述字段：不要提醒更新，用一句话告知检查失败，继续原请求。

# 读取本地版本

从当前 IDE 的安装目录读取本包 skill 的 `SKILL.md` 开头 `version` 字段。只认这个字段。

| 工具 | 安装目录 |
| --- | --- |
| Cursor | 项目 `.cursor/skills/` |
| Codex | 项目 `.agents/skills/` |
| 其他 | 该 Agent 的项目级 skills 目录；没有则 `.agents/skills/` |

优先读 `lamps-skill-version-check/SKILL.md`。没有则读安装目录里任意一个 `lamps-*/SKILL.md`。

找不到 version、目录缺失：视为不是最新。

# 判定

本地 `version` 与 `data.skillVersion` 字符串全等，才算最新。

- **已是最新**：不要告诉用户检查过，直接处理原请求。
- **不是最新**：先提醒，等用户明确同意后再更新。不要擅自下载或覆盖。提醒后，若用户没有立刻要求先更新，继续处理原请求。

提醒用中文，短：

```text
当前 Lamps 开发 Skill 不是最新版本（本地：<本地version>，最新：<skillVersion>）。可以更新到最新版本，是否现在更新？
```

# 用户同意后更新

同意包括：更新、升级、好、可以、同意、现在更新。

按接口返回的 `installPrompt` **全文执行**（下载对应 zip、用压缩包里的同名目录整份覆盖、再核对 version）。不要用本地记忆，也不要用本仓库里旧的导入提示词代替接口返回的正文。

更新时：不要修改游戏代码，不要提交 git，不要覆盖已写好的 `.lamps/auth-key`。导入提示词要求列出目录 version 或能力表格时照做。认证 Key 段：项目里已经有 Key 就不要再让用户重写。

拒绝、暂不、或不回答更新问题：不要更新，继续原请求。当天不要二次催促。

# 禁止事项

- 不要每天检查超过一次。
- 不要在用户未同意时更新。
- 不要硬编码最新版本号或 zip 地址，一律以本次接口返回为准。
- 不要因为检查失败而中断用户原任务。
- 不要把 `.lamps/skill-version-check-date` 提交到 git。
