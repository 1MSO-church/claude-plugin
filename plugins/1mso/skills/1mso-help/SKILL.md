---
name: 1mso-help
description: List the 1MSO plugin's slash commands with a short description, parameters and defaults. Use for /1mso-help, "what can the 1MSO plugin do", or "what 1MSO commands are there".
argument-hint: "[command name]"
---

# /1mso-help: list the 1MSO commands

The user's request: $ARGUMENTS

Don't call any tools for this. Answer from the table below.

- **No command named** (the default): show the table as written, then the closing lines under it. Add nothing else.
- **A command named** (with or without the slash or the `1mso-` prefix, for example `esv`): show only that command's description, parameter, default and example. If it isn't in the table, say so and show the whole table.

## Commands

| Command | What it does | If you leave the parameter out |
|---------|--------------|--------------------------------|
| `/1mso-esv <reference>` | Looks up a Bible passage in the ESV | Uses a reference in the Word selection, or asks for one |
| `/1mso-wiki <question>` | Answers questions about 1MSO from ONEGuide, with page links | Asks what you want to know |
| `/1mso-proof [document type]` | Proofreads against the 1MSO Style Guide (tracked changes in Word). Types: manuscript, transcript, web, print, email, other | Works out the type from the document, and asks if it can't tell. Checks the selection, or the whole document if nothing is selected |
| `/1mso-transcribe <video or audio file>` | Transcribes a recording, with an optional lightly edited manuscript. A public HTTPS link works best | Asks for the recording. Default options: light editing, plain text, no timestamps, speakers identified |
| `/1mso-series [series or message key, or a change]` | Shows teaching series and messages. Authorized users can also update them | Shows the current series and message |
| `/1mso-status [agent ID]` | Reports Sunday production health | Shows overall health for all systems |
| `/1mso-attendance [date, range, service or room]` | Shows headcounts from Planning Center, and forecasts Christmas and Easter attendance | Uses the most recent Sunday (today, if it's Sunday) |
| `/1mso-people <name, phone number, email or address>` | Looks up one person in the Planning Center directory. An address works only together with a name | Asks who to look up |
| `/1mso-sunday-prep [date]` | Builds one brief for a Sunday: message, Scripture, service plan and production status | Uses the coming Sunday (today, if it's Sunday) |
| `/1mso-help [command name]` | Shows this list | Lists every command |

`<parameter>` is needed; `[parameter]` is optional.

You can also just ask, for example "What does John 11:35 say?" or "What's this week's sermon?" Some commands need a role on your 1MSO account.

## Examples

Use these only when the user names one command.

- `/1mso-esv John 3:16`
- `/1mso-wiki Sunday production checklist`
- `/1mso-proof manuscript`
- `/1mso-transcribe https://example.com/message.mp3`
- `/1mso-series FI-WK01`
- `/1mso-status`
- `/1mso-attendance last month`
- `/1mso-people` followed by a name
- `/1mso-sunday-prep` followed by a date, such as `January 10`
- `/1mso-help esv`

If the user asks why a command isn't working or which role it needs, use [roles-and-access.md](../../references/roles-and-access.md).
