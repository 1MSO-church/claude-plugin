# 1MSO plugins for Claude

A Claude plugin marketplace for One Missoula Church. It holds one plugin, [`1mso`](plugins/1mso), which connects Claude to the 1MSO.Church MCP server (`https://mcp.1mso.church/mcp`) and adds skills and slash commands for how 1MSO staff and volunteers actually use it.

## Install

### Claude (web, desktop, Cowork, Word, Duet)

Add the plugin to your Claude account once. It then works in chat, Cowork, the Claude for Word add-in and Duet, and it syncs into Claude Code when you're signed in there with the same account.

1. Open the **Plugins** page (under **Explore** in the new look; **Customize** on some accounts).
2. Select **Add › Add marketplace** and paste `https://github.com/1MSO-church/claude-plugin`.
3. Install **1MSO** from that marketplace.
4. Open the plugin, go to its **Connectors** tab, connect **1mso-church** and sign in with your 1MSO Microsoft account.

**On a Team or Enterprise plan**, an Owner does this for everyone instead: **Organization settings › Library › Add › Sync from GitHub** with this repository, then sets the plugin to **Installed by default** (or **Required**) and adds the 1mso-church connector under **Library › Connectors**. Turn on **Sync automatically** so a push to `main` reaches members. Members then only connect and sign in (step 4).

### Claude Code (terminal or VS Code)

In one step (Claude Code 2.1.275 or later):

```
/plugin install 1mso --marketplace 1MSO-church/claude-plugin
```

Or in two steps:

```
/plugin marketplace add 1MSO-church/claude-plugin
/plugin install 1mso@1mso
```

In VS Code you can also type `/plugins`, add `1MSO-church/claude-plugin` on the **Marketplaces** tab, then install **1mso** on the **Plugins** tab.

Then run `/mcp`, select `plugin:1mso:1mso-church` and sign in with your 1MSO Microsoft account.

**Updates.** Claude Code doesn't auto-update third-party marketplaces by default. Turn it on once under `/plugin › Marketplaces › 1mso`, or update by hand:

```
claude plugin update 1mso@1mso
```

**Moving to 0.4.0.** The connector address changed to `https://mcp.1mso.church/mcp`, so you may be asked to connect and sign in to **1mso-church** again. Start a new chat afterward to see new tools.

If you already have the plugin synced from your Claude account, you don't need the Claude Code install as well. Claude Code loads one copy per plugin name.

## Layout

```
.claude-plugin/marketplace.json   marketplace listing
plugins/1mso/
  .claude-plugin/plugin.json      name, version, description, icon
  .mcp.json                       the 1MSO.Church connector
  CONNECTORS.md                   required and optional connectors
  references/                     shared context the skills load when needed
  skills/<name>/SKILL.md          one folder per skill or slash command
KNOWN-ISSUES.md                   defects waiting on the server
scripts/
  check-tool-names.mjs            checks skills against the server's tool names
  server-tools.json               snapshot of the server's tools
```

## Working on the plugin

- **Skills, not commands.** Slash commands are skills with an `argument-hint`. The `commands/` folder is the legacy layout.
- **Name 1MSO.Church tools exactly.** Use `~~category` placeholders for anything else (see `CONNECTORS.md`).
- **Every skill handles a missing tool.** Tools depend on Entra roles, so say which role is missing instead of failing or working around it.
- **Confirm before writing.** Anything that changes a record, the current pointer, a document or sends a message needs the user's yes first.
- **Keep `/1mso-help` current.** Its table is written by hand, so update `skills/1mso-help/SKILL.md` when you add a command or change its parameters or defaults.
- **Check tool names** after changing skills or the server:

  ```
  node scripts/check-tool-names.mjs
  ```

  The **Validate plugin** workflow runs the same check on every pull request. When the server's tools change, refresh the snapshot from the server repo and commit it:

  ```
  node scripts/check-tool-names.mjs --update "<path to the server repo>/src"
  ```

- **Check the known issues** after every server update. [KNOWN-ISSUES.md](KNOWN-ISSUES.md) lists what is waiting on the server and what to remove from the plugin once it's fixed.
- **Keep it public-safe.** This repository is public. Don't put real names, contact details or attendance numbers in skills or examples.
- **Version.** Bump `version` in `plugins/1mso/.claude-plugin/plugin.json` with each release so installed copies update.

## Related

- MCP server source: the private `1MSO-church/mcp` repository.
- The older standalone `1mso-proofread` skill is replaced by `/1mso-proof` here. It calls the retired `proof_paragraphs` tool. If you still have it, delete it from the **Plugins** page (filter by **Skills**, then **··· › Delete**).
