# feng3d-previews

feng3d（feng3d-labs/feng3d）的 PR 验收示例预览站。

- 每个 PR 的预览在 `preview/pr-<PR号>/`，由 feng3d 仓库的 PR 预览 workflow 构建并推送到本仓库的 `gh-pages` 分支；
- 每个目录内有 `meta.json`（pr/sha/builtAt）；
- 清理策略：**只靠每天 03:00 UTC 的定时任务**，删除 `builtAt` 超过 7 天的目录；PR 关闭 / 合并**不**立即删除（预览保留到过期）。

主站：https://feng3d-labs.github.io/feng3d/
