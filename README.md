# DSH plugin index

A [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin index (format 1) listing seven
community bundles. Add it in DSH under **Plugins → Discover → Add index source**:

```
https://caprimoon.github.io/dsh-plugin-index/index.json
```

## What it lists

| Plugin | Version | Source |
|---|---|---|
| `@vectorize-io/hindsight-coding-agents` | 0.8.7 | npm |
| `@caprimoon/dsh-live-wallpaper` | 1.2.4 | git `caprimoon/dsh-live-wallpaper` @ `d1a553c` (`v1.2.4`) |
| `dsh-design-studio` | 0.26.0 | npm |
| `@caprimoon/dsh-mcp-settings` | 1.1.0 | git `caprimoon/dsh-mcp-settings` @ `cf449f5` (`v1.1.0`) |
| `dsh-windows-mcp` | 0.2.11 | npm |
| `dshmarket` | 1.85.1 | npm |
| `@caprimoon/dsh-plugin-session-sidebar-delete` | 1.0.2 | git `caprimoon/dsh-plugin-session-sidebar-delete` @ `d69b82a` (`v1.0.2`) |

`index.json` is self-contained: every icon available in a package is inlined as a base64 `data:` URL, so there is
no separate `icons/` directory to host. `@vectorize-io/hindsight-coding-agents` and `dsh-windows-mcp` ship no icon
file, so their cards fall back to a letter placeholder.

## Notes

- An index only lists what exists. Installing still goes through DSH's own confirmation dialog, which shows the
  exact source of the selected version (npm package + registry, or Git repository + commit + directory), and the
  usual compatibility and registry checks still run.
- `@caprimoon/dsh-live-wallpaper` is developed from a local checkout, which an index cannot express, so this entry
  pins the published tag commit `d1a553c` instead.
- `@caprimoon/dsh-mcp-settings` is pinned to the remote `v1.1.0` tag commit `cf449f5` rather than to an older local
  build of the same version, so that the commit is reachable for anyone installing from this index.
- Indexes are third-party content. DSH validates the JSON format but does not verify the titles, authors, icons or
  sources an index declares — only add sources you trust.

## Regenerating

`index.json` is produced by `build-index.mjs`, which reads the npm registry for publish timestamps, pulls the icons
out of the packages, writes the file and then validates it with DSH's own format-1 validator
(`@deepseek-ai/dsh-plugin-market-index`):

```powershell
$env:ELECTRON_RUN_AS_NODE='1'
& "<path to DeepSeek Harness.exe>" build-index.mjs
```

To list another plugin, add an entry to the `plugins` array in `build-index.mjs` and run it again.

## Format

See the DSH docs, [`docs/user/guide/plugin-market.md`](https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/user/guide/plugin-market.md).
