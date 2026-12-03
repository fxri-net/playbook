# 档案总览

Profile 是各实践领域的规范与流程，按通用层、框架层与场景层拆分，彼此用 `requires` 组合，不复制通用规则。

## 编码档案

| 技能 | 说明 | 依赖 |
| --- | --- | --- |
| `fxri-code-profile-core` | 跨语言 / 跨端的核心原则：判断哪些必须统一、哪些可按场景取舍，覆盖架构边界、基座复用、入口收敛与批量默认值，含从权边界与双侧反例 | 无 |
| `fxri-code-profile-web` | 与语言、框架、语法无关的通用约定：注释、命名、取数、布局与资源使用等跨框架共性写法，组件与工具的具体形态见 references | 无 |
| `fxri-code-profile-vue` | Vue 3 工程里组件、脚本、注释与状态组织的落地写法：格式化、状态三分类、Defines 与 AxiosParse、SFC 顺序、固定注释与 JSDoc，以及 ref 片段感知、getter 暴露、数据源容器与表单状态机 | `fxri-code-profile-web` |
| `fxri-code-profile-restore` | 按设计稿实现或核对页面：取值依据、素材来源与还原程度的操作口径，覆盖标注直读、位图佐证、整图切片热区、可读下限、切片获取与视口实测 | 无 |
| `fxri-code-profile-display` | 把接口数据呈现到界面：码值映射、选项来源与契约口径，覆盖原值兜底、字典来源确认、契约落差确认、运行期不符契约与响应信封 | 无 |
| `fxri-code-profile-build` | 构建与质量规范：构建告警、barrel 依赖、质量门与接口契约生成的治理口径，覆盖分源治理、断边核验、零告警阻断、改动面裁剪与生成物不手改 | 无 |

## 写作档案

文档站写作规范（分类骨架、页面标题「显示名（标识）」、索引与行内引用口径、导航短别名与 404 兜底）随 `@fxri/toolkit` 分发，
不在本仓维护；技能名与旧技能清理见 [0.1.14 迁移](./migrations/0.1.14)。

## 组合方式

`requires` 会自动补全：选择 Vue profile 时会一并安装 Web profile。

```bash
toolkit skill install --source ./playbook --skills fxri-code-profile-vue --agent canonical
```

后续按需要在 `skills/` 中补充其他领域的档案。
