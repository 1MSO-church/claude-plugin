# 1MSO

Tools for One Missoula Church (1MSO) in Claude: Claude for Word, Claude chat and Claude Code. Everything runs through the 1MSO.Church connector.

## Commands

| Command | What it does | Role needed |
|---------|--------------|-------------|
| **/1mso-esv** `<reference>` | Looks up a passage in the ESV with `esv_passage` and shows it, or inserts it into Word formatted to the Style Guide. Never quotes Scripture from memory. | Wiki.Read |
| **/1mso-wiki** `<question>` | Searches ONEGuide (wiki.1mso.church) with `wiki_search` and answers from the results, with page links. | Wiki.Read |
| **/1mso-proof** | Proofreads the document or selection against the 1MSO Style Guide. Ed does the checking through `proof`. In Word, each edit lands as a tracked change with a reason comment. Elsewhere, edits come back as a table. | Transcription.User or Transcription.Admin |
| **/1mso-transcribe** `<link>` | Transcribes a recording, keeping the transcript and the optional manuscript separate and labeled. | Transcription.User or Transcription.Admin |
| **/1mso-series** | Shows the current teaching series and message and flags an out-of-date pointer. Authorized users can update records and the pointer, after confirming. | Publishing.Read (writes: ReadWrite or Admin) |
| **/1mso-status** | Sunday production health and monitoring agents. | Status.Read |
| **/1mso-attendance** `[date or range]` | Headcounts staff entered in Planning Center, by service, room or date range. Points out missing counts instead of treating them as zero. Also forecasts Christmas and Easter attendance, with a year-over-year chart. | Pc.Headcounts.Read |
| **/1mso-people** `<name, phone, email or address>` | Finds a person in Planning Center by name, phone or email, narrowed by street, city, state or ZIP, and, if allowed, gives the contact details asked for. A child's own contact details are protected: only verified parent or guardian contacts are given. | Pc.People.Read (contact details: also Pc.People.Contact) |
| **/1mso-sunday-prep** `[date]` | One brief for a Sunday: message, order of service, team and open positions, Scripture and production status. | Publishing.Read and Pc.Services.Read |
| **/1mso-help** `[command]` | Lists the commands with a short description, parameters and defaults. | None |

`1mso-routing` isn't a command. It runs on its own so that questions like "What does John 11:35 say?" or "How does 1MSO handle X?" go to the connector instead of being answered from memory.

## Connector

**1MSO.Church** (`https://mcp.1mso.church/mcp`, Streamable HTTP). Sign-in is through the church's Microsoft Entra account (OAuth). The tools a person sees depend on their assigned roles. See [references/roles-and-access.md](references/roles-and-access.md) and [CONNECTORS.md](CONNECTORS.md).

## Install

**Claude (web, desktop, Cowork, Word, Duet):** on the **Plugins** page, select **Add › Add marketplace**, paste `https://github.com/1MSO-church/claude-plugin` and install **1MSO**. On a Team or Enterprise plan, an Owner can sync the repository for everyone instead. See the [repository README](../../README.md#install).

**Claude Code:**

```
/plugin install 1mso --marketplace 1MSO-church/claude-plugin
```

## Requirements

- **Claude Code:** after installing, run `/mcp`, select `plugin:1mso:1mso-church` and sign in with your 1MSO Microsoft account.
- **Claude for Word, chat and Cowork:** open the plugin on the **Plugins** page, connect **1mso-church** on its **Connectors** tab and sign in with your 1MSO Microsoft account. Users of Claude for Word sign in to the add-in with their Claude account. Connectors aren't available when the add-in connects through Bedrock, Vertex AI, Foundry or an LLM gateway.
- **Word:** Word on the web, Word for Windows (Microsoft 365, version 2205 or later) or Word for Mac (16.61 or later).

## Reviewing proofread changes

In Word's Review tab, **Next** moves to each change with its reason beside it, then **Accept** or **Reject**.
