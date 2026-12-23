// 聚合门禁：结构校验（含敏感扫描与 catalog 一致性）→ 技能规范校验 → 变更集与 CHANGELOG 镜像 → 文档站构建（含死链检查）→ 文档站全量校验（主题 / 导航 / 产物 / 标题）
// 本地与 CI 共用本脚本，不在 CI 配置里另写步骤枚举
// 参数语义（可组合）：
//   --skip-docs 跳过全部文档站步骤（文档站构建与文档站全量校验），供 CI 拆出独立的 docs:build 作业
//   --full      全量层：本仓默认即全量（无本地裁剪），显式传入与默认等价，仅统一两仓参数口径
import { spawnSync } from "node:child_process"
import { dirname } from "node:path"
import { fileURLToPath } from "node:url"

// 仓库根：脚本位于 <root>/scripts/
const root = dirname(dirname(fileURLToPath(import.meta.url)))
const isWindows = process.platform === "win32"

const flags = new Set(process.argv.slice(2))
const skipDocs = flags.has("--skip-docs")
const full = flags.has("--full")

// 步骤清单：顺序有依赖（校验先于构建），任一步失败即中止
const steps = [
  { label: "结构校验（含敏感扫描与 catalog 一致性）", command: process.execPath, args: ["scripts/validate.mjs"] },
  { label: "技能规范校验（toolkit skill lint）", command: process.execPath, args: ["scripts/toolkit.mjs", "skill", "lint", "skills"] },
  { label: "变更集规范（.changeset）", command: process.execPath, args: ["scripts/check-changeset.mjs"] },
  { label: "CHANGELOG 镜像一致（toolkit release mirror --check）", command: process.execPath, args: ["scripts/check-changelog-doc.mjs"] },
  { label: "文档站构建（含死链检查）", command: "pnpm", args: ["docs:build"], shell: isWindows, skip: skipDocs ? "--skip-docs" : "" },
  { label: "文档站全量校验（主题 / 导航 / 产物 / 标题）", command: process.execPath, args: ["scripts/toolkit.mjs", "docs", "check"], skip: skipDocs ? "--skip-docs" : "" },
]

if (full) console.log("--full：本仓默认即全量，参数与默认口径等价")

const failures = []
for (const step of steps) {
  if (step.skip) {
    console.log(`\n⊘ ${step.label}（${step.skip}，跳过）`)
    continue
  }
  console.log(`\n▶ ${step.label}`)
  const result = spawnSync(step.command, step.args, { cwd: root, stdio: "inherit", shell: Boolean(step.shell) })
  if (result.status !== 0) {
    failures.push(step.label)
    break
  }
}

if (failures.length > 0) {
  console.error(`\n✖ 门禁未通过：${failures.join("、")}`)
  process.exit(1)
}
console.log(`\n✔ 门禁全部通过（共 ${steps.length} 步）`)
