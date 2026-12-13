<!-- toolkit-conventions: v3.0 -->
# 项目协作规范索引

> 本文件为规范载体唯一入口与唯一权威；规范全貌见下方索引，条文见各分册。
> 读面纪律：`history.md` / `retired.md` 属归档面，仅在审计 / 恢复时读，不在常规读面。

## 一、端清单

> 端名与任务 frontmatter 的 `scope` 取值共用同一套词表；保留字 `index` / `common` 不得作端名。

| 端名 | 说明 |
| --- | --- |
| playbook | 技能内容仓（`skills/`） |

## 二、索引

| ID | 规则 | 当前语义 | 归属 | 单一事实源 |
| --- | --- | --- | --- | --- |
| C-1 | 任务区不出现外部仓库实名 | 写 `.tasks/` 文本时：指称外部仓库一律用通用措辞（接入方仓库 / 被参考仓库），不写实名 | common | [common.md](./common.md) |
| C-2 | 路径书写与归档归一 | 写仓库引用时：用仓库根相对路径；任务进行中可留本机资源路径，归档时归一为 `<本机>/…`、`~/` 或 `%USERPROFILE%` | common | [common.md](./common.md) |
| C-3 | 技能命名与技能集定位 | 新建技能时：三段式 `fxri-<领域>-<形态>-<主题>`，主题不得与领域段、形态段重复或为空泛词，一技能一主题 | common | [common.md](./common.md) |
| C-4 | 分类归属按实践领域 | 归领域时：看这个技能主要在什么领域解决任务，交付物只作辅助判据；空领域只登记不进导航 | common | [common.md](./common.md) |
| C-5 | 取材边界 | 提炼技能时：只取用户点选的条目，不按「同族」自行扩入；索引只有标题须回详情文件读正文 | common | [common.md](./common.md) |
| C-6 | 分层与按需取用 | 写技能时：正文只放原则，组件与工具细节进适配表；每条带适用前提与跳出口径，不得要求新建替代物 | common | [common.md](./common.md) |
| C-7 | 描述与触发 | 写技能描述时：按域准入四段式（域定义 / 准入 / 退出 / 唯一排除），准入含用户未点名但交付落域的情形，排除 ≤1；依赖缺失的跳过声明写正文 | common | [common.md](./common.md) |
| C-8 | 破坏性变更须附迁移说明 | 改名 / 改归属 / 改字段 / 调目录时：同批新增 `docs/migrations/<版本>.md`，含对照表、升级动作、下游提示 | common | [common.md](./common.md) |
| C-9 | 单一真源 | 写技能清单与版本时：只以 `skills.json` 为真源，目录页由 `pnpm catalog` 生成、不手改 | common | [common.md](./common.md)、`scripts/gen-catalog.mjs` |
| C-10 | 多方一致 | 改技能时：清单、frontmatter、正文版本行与 references 可达四者一致，由 `validate.mjs` 与 `catalog:check` 守护 | common | [common.md](./common.md)、`scripts/validate.mjs` |

## 三、用法说明

- **载体形态**：本项目采用「条文式」，条文全文落在本载体分册，本载体即项目唯一规范载体。
- **本项目约定**：单端项目（任务 `scope` 取值 `playbook`），规范全归 `common`，不设端分册与分类标签分册。
- **与技能的关系**：本载体是提炼技能时的唯一判据来源；技能正文与本载体冲突时，以本载体为准并同批修正技能。
- **载体规划**：当前 8 条仍在单文件维护；条文达到 10 条时限时拆分——`common.md` 保留 C-1 / C-2 / C-8（任务区卫生与变更管理），新建 `skills.md` 承载 C-3～C-7（技能治理），索引「归属」列同步改为对应分册，并在 `history.md` 追加迁移记录。
- **读写与维护**：读面与读写判定、写入归属、语义修订与退休流程一律见全局技能 `fxri-plan-task` 的 conventions-spec，本载体不另述。
