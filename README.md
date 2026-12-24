# DSH plugin index

A [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin index (format 1) that mirrors the
community bundles installed in this machine's desktop profile — eleven entries, each pinned to the exact version and
source the profile actually runs. Add it in DSH under **Plugins → Discover → Add index source**:

```
https://caprimoon.github.io/dsh-plugin-index/index.json
```

## What it lists

| Plugin | Version | Source |
|---|---|---|
| `dsh-auto-memory` | 1.15.0 | git `caprimoon/dsh-auto-memory` @ `e040a50` (`v1.15.0`) |
| `@caprimoon/dsh-live-wallpaper` | 1.2.4 | git `caprimoon/dsh-live-wallpaper` @ `d1a553c` (`v1.2.4`) |
| `dsh-design-studio` | 2.8.12 | npm |
| `dshmarket` | 1.88.2 | npm |
| `@caprimoon/dsh-plugin-sidebar-activity` | 1.2.0 | git `caprimoon/dsh-plugin-sidebar-activity` @ `ab694ba` (`v1.2.0`) |
| `dsh-zentao-panel` | 0.10.0 | git `caprimoon/dsh-zentao-panel` @ `4f266f6` (`v0.10.0`) |
| `dsh-agent-team-presets` | 0.4.3 | npm |
| `dsh-context` | 0.97.0 | npm |
| `dsh-union-search` | 0.41.84 | npm |
| `dsh-infinite-gen-n` | 2.9.0 | git `Minglink/dsh-infinite-gen-n` @ `c7d60f4` |
| `dsh-nextline` | 1.0.2 | git `caprimoon/dsh-nextline` @ `0bf1e22` (`v1.0.2`) |

`index.json` is self-contained: every icon small enough for the format is inlined as a base64 `data:` URL, so there is
no separate `icons/` directory to host. `dsh-union-search` and `dsh-infinite-gen-n` ship no icon file, so their cards
fall back to a letter placeholder.

## Notes

- An index only lists what exists. Installing still goes through DSH's own confirmation dialog, which shows the
  exact source of the selected version (npm package + registry, or Git repository + commit + directory), and the
  usual compatibility and registry checks still run.
- **Versions mirror the profile, not npm's `latest`.** `dsh-context` is listed at the installed `0.97.0` although npm
  already publishes `0.99.0`; the entry moves when the profile does.
- `dsh-auto-memory` is my own build ([caprimoon/dsh-auto-memory](https://github.com/caprimoon/dsh-auto-memory), MIT,
  based on the original `AskTheWay/dsh-auto-memory`), not the npm package: per-turn proactive memory with a judge model
  whose ask card shows what will be remembered, rebuilt session-end consolidation, Markdown/JSON memory export,
  editable proactive settings, and a slimmer panel (maintenance tab, dreaming, trust-state UI and worktree links
  removed). A judge that skips code-level details keeps implementation trivia out of memory. It keeps the package name
  so it replaces the upstream bundle, and is installed from the tag `v1.15.0` (commit `e040a50`). It ships a prebuilt
  `lib/` and no `prepare` script, so a git install needs no `allowBuilds` entry.
- **Titles and descriptions are the packages' own.** Where a package ships `locale/en.json` + `locale/zh.json`, the
  `meta.title` / `meta.description` strings are copied verbatim into the matching index entry. Nothing in this index
  paraphrases a plugin it does not maintain.
- `@caprimoon/dsh-live-wallpaper` is installed in the profile (`dependencies`) but not enabled in
  `dsh.profile.bundles` at the moment, so it is listed without being active. It is developed from a local checkout,
  which an index cannot express, so this entry pins the published tag commit `d1a553c` instead.
- `@caprimoon/dsh-plugin-sidebar-activity` is installed from a local `link:` checkout, which an index cannot express
  either; the entry pins the `v1.2.0` tag commit `ab694ba`. It was renamed from
  `dsh-plugin-session-sidebar-delete` at that release, which is also the first one that shows workspace status; the
  old repository redirects, but the old package name no longer resolves.
- `dsh-infinite-gen-n` is installed from `github:Minglink/dsh-infinite-gen-n` (default branch). The entry pins the
  commit pnpm resolved, `c7d60f4`, so the card installs the same tree the profile runs.
- `dsh-agent-team-presets` ships a 236 KiB `icon.webp`, and format 1 refuses an inline `data:` icon above 32 KiB
  decoded, so its icon is an absolute URL pinned to `6ae5322` — the commit npm published `0.4.3` from (`gitHead`).
- `dsh-nextline` is **my own fork** of `mantonlove/dsh-saynext` `0.2.4` (renamed from `dsh-saynext`): the statistics
  panel and the feedback upload are removed, and the settings live on the bundle's page in Plugins. The profile
  installs it from tag `v1.0.2` (`github:caprimoon/dsh-nextline#v1.0.2`), so this entry pins exactly the commit the
  profile runs, `0bf1e22`; `1.0.2` is the release that admits `dsh 0.4.0-alpha.x` in `engines.dsh`. Its title and
  description come verbatim from the fork's own `locale/*.json`.
- Indexes are third-party content. DSH validates the JSON format but does not verify the titles, authors, icons or
  sources an index declares — only add sources you trust.

## Regenerating

`index.json` is produced by `build-index.mjs`, which reads the npm registry for publish timestamps, pulls the icons
out of the local checkouts and the installed packages, writes the file and then validates it with DSH's own format-1
validator (`@deepseek-ai/dsh-plugin-market-index`):

```powershell
$env:ELECTRON_RUN_AS_NODE='1'
& "<path to DeepSeek Harness.exe>" build-index.mjs
```

To list another plugin, add an entry to the `plugins` array in `build-index.mjs` and run it again. Git-sourced
entries need their commit's own timestamp typed in by hand; the npm-sourced ones are fetched (`npmVersion`).

## Format

See the DSH docs, [`docs/user/guide/plugin-market.md`](https://github.com/deepseek-ai/deepseek-harness/blob/main/docs/user/guide/plugin-market.md).
