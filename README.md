# 1MSO plugins for Claude

A Claude plugin marketplace for One Missoula Church. It holds one plugin, [`1mso`](plugins/1mso), which connects Claude to the 1MSO.Church MCP server (`https://mcp.1mso.church/`) and adds skills and slash commands for how 1MSO staff and volunteers actually use it.

## Install

**Claude Code**

```
/plugin marketplace add 1MSO-church/claude-plugin
/plugin install 1mso@1mso
```

Then run `/mcp` and sign in to `1mso-church` with your 1MSO Microsoft account.

**Claude (web, desktop, Word)**: an organization owner uploads the plugin (the `plugins/1mso` folder) under the organization's plugins, and users enable the 1MSO.Church connector.

## Layout

```
.claude-plugin/marketplace.json   marketplace listing
plugins/1mso/
  .claude-plugin/plugin.json      name, version, description, icon
  .mcp.json                       the 1MSO.Church connector
  CONNECTORS.md                   required and optional connectors
  references/                     shared context the skills load when needed
  skills/<name>/SKILL.md          one folder per skill or slash command
scripts/
  check-tool-names.mjs            checks skills against the server's tool names
  server-tools.json               snapshot of the server's tools
```

## Working on the plugin

- **Skills, not commands.** Slash commands are skills with an `argument-hint`. The `commands/` folder is the legacy layout.
- **Name 1MSO.Church tools exactly.** Use `~~category` placeholders for anything else (see `CONNECTORS.md`).
- **Every skill handles a missing tool.** Tools depend on Entra roles, so say which role is missing instead of failing or working around it.
- **Confirm before writing.** Anything that changes a record, the current pointer, a document or sends a message needs the user's yes first.
- **Check tool names** after changing skills or the server:

  ```
  node scripts/check-tool-names.mjs
  ```

  When the server's tools change, refresh the snapshot from the server repo and commit it:

  ```
  node scripts/check-tool-names.mjs --update "<path to 1mso-platform>/mcp/src"
  ```

- **Version.** Bump `version` in `plugins/1mso/.claude-plugin/plugin.json` with each release so installed copies update.

## Related

- MCP server source: the `mcp` folder of the 1mso-platform repo.
- The older `1mso-proofread` plugin is replaced by `/1mso-proof` here. It calls the retired `proof_paragraphs` tool and should be removed.
