# DSH plugin index

A [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin index (format 1) listing six
community bundles. Add it in DSH under **Plugins → Discover → Add index source**:

```
https://caprimoon.github.io/dsh-plugin-index/index.json
```

## What it lists

| Plugin | Version | Source |
|---|---|---|
| `dsh-auto-memory` | 1.13.0 | npm |
| `@caprimoon/dsh-live-wallpaper` | 1.2.4 | git `caprimoon/dsh-live-wallpaper` @ `d1a553c` (`v1.2.4`) |
| `dsh-design-studio` | 2.8.12 | npm |
| `dshmarket` | 1.88.2 | npm |
| `@caprimoon/dsh-plugin-sidebar-activity` | 1.2.0 | git `caprimoon/dsh-plugin-sidebar-activity` @ `ab694ba` (`v1.2.0`) |
| `dsh-zentao-panel` | 0.9.0 | git `caprimoon/dsh-zentao-panel` @ `fa772a4` |

`index.json` is self-contained: every icon available in a package is inlined as a base64 `data:` URL, so there is
no separate `icons/` directory to host. `dsh-auto-memory` ships no icon file, so its card falls back to a letter
placeholder.

## Notes

- An index only lists what exists. Installing still goes through DSH's own confirmation dialog, which shows the
  exact source of the selected version (npm package + registry, or Git repository + commit + directory), and the
  usual compatibility and registry checks still run.
- `@caprimoon/dsh-live-wallpaper` is developed from a local checkout, which an index cannot express, so this entry
  pins the published tag commit `d1a553c` instead.
- `@caprimoon/dsh-plugin-sidebar-activity` is pinned to the `v1.2.0` tag commit `ab694ba`. It was renamed from
  `dsh-plugin-session-sidebar-delete` at that release, which is also the first one that shows workspace status; the
  old repository redirects, but the old package name no longer resolves.
- `dsh-auto-memory` ships neither an icon nor locale resources, so its card shows the package name and the package's
  own English description rather than an index-authored title.
- Indexes are third-party content. DSH validates the JSON format but does not verify the titles, authors, icons or
  sources an index declares — only add sources you trust.

## Regenerating

`index.json` is produced by `build-index.mjs`, which reads the npm registry for publish timestamps, pulls the icons
out of the local checkouts and the installed packages, writes the file and then validates it with DSH's own format-1 validator
(`@deepseek-ai/dsh-plugin-market-index`):

```powershell
$env:ELECTRON_RUN_AS_NODE='1'
& "<path to DeepSeek Harness.exe>" build-index.mjs
```

To list another plugin, add an entry to the `plugins` array in `build-index.mjs` and run it again.

## Format

See the DSH docs, [`docs/user/guide/plugin-market.md`](https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/user/guide/plugin-market.md).
