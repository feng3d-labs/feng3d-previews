# feng3d-previews

feng3d（feng3d-labs/feng3d）的 PR 验收示例预览站。

- 每个 PR 的预览在 `preview/pr-<PR号>/`，由 feng3d 仓库的 PR 预览 workflow 构建并推送到本仓库的 `gh-pages` 分支；
- 每个目录内有 `meta.json`（pr/sha/builtAt）；
- PR 关闭或合并时立即删除对应目录；每天 03:00 UTC 定时清理超过 7 天的目录。

主站：https://feng3d-labs.github.io/feng3d/
