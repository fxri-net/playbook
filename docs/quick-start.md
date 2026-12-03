# 快速开始

## 安装

推荐用 `@fxri/toolkit`（`>=2.0.0`）从本仓安装（技能随包分发，不需要额外供应链）：

```bash
# 临时来源：只写本次；全局面默认软链，项目面写副本与薄壳
toolkit skill install --source ./playbook --agent canonical

# 永久来源：登记到 ~/.toolkitrc.json，全局面默认软链（失败降级副本）
toolkit skill install --source ./playbook --save playbook --agent canonical
```

也可以用上游安装器：

```bash
pnpm dlx skills add fxri-net/playbook --global
```

## 选择技能

本仓技能均为 `optional`，全部按需选择，不强制安装：

- 用 `--skills` 指定单个或多个技能；
- 不传 `--skills` 时按交互结果安装；需要零选择时用 `--mode package`。

只想装某个 profile：

```bash
toolkit skill install --source ./playbook --skills fxri-code-profile-web --agent canonical
```

按项目形态选一组即可，不必全装：

| 项目形态 | 建议技能 |
| --- | --- |
| 只写前端页面 | 前端通用规范 |
| Vue 3 项目 | 前端通用规范 + Vue 前端规范 |
| 按设计稿还原页面 | 设计还原规范 |
| 需要对接接口并展示数据 | 接口契约与数据展示规范 |
| 维护构建与质量门 | 构建与质量规范 |
| 跨语言架构评审 | 编码核心规范 |

## 验证生效

安装后在 agent 里提一个落在技能域的问题（如「这个 Vue 组件的状态怎么分」），技能应被加载；
也可用 `toolkit skill status` 查看已安装技能与其版本。

## 更新与清理

```bash
toolkit skill status                                          # 查看现场
toolkit skill install --source ./playbook --agent canonical   # 刷新
toolkit skill source remove playbook --prune                  # 注销并清理
```

## 直接用文件

技能也可以复制或软链到 agent 的技能目录。每个技能目录内含 `SKILL.md` 与 `references/`，按 agent 的技能目录约定放置即可。
