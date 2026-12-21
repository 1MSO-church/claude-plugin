# Roles and access

The 1MSO.Church server only lists the tools a signed-in user may use. The set comes from the user's Entra app roles, which the POC coordinator assigns. Use this page to explain a missing tool. Never suggest a way around it.

| Area | Tools | Role needed |
|------|-------|-------------|
| Wiki and Bible | `wiki_search`, `esv_passage`, `proof` | `Wiki.Read` (with the delegated `Mcp.Access` scope) |
| Transcription | `transcription_submit`, `transcription_complete_upload`, `transcription_get_status`, `transcription_get_result`, `transcription_cancel` | `Transcription.Admin` |
| Publishing: read | `publishing_get_current`, `publishing_list_series`, `publishing_get_series`, `publishing_list_messages`, `publishing_get_message` | `Publishing.Read`, `Publishing.ReadWrite` or `Publishing.Admin` |
| Publishing: write | `publishing_put_series`, `publishing_put_message` | `Publishing.ReadWrite` or `Publishing.Admin` |
| Publishing: admin | `publishing_set_current`, `publishing_get_history` | `Publishing.Admin` |
| Status: read | `status_get_summary`, `status_list_agents`, `status_get_agent` | `Status.Read` or `Status.Admin` |
| Status: admin | `status_get_history` | `Status.Admin` |

## When a tool is missing

1. If none of the 1MSO.Church tools are available, the connector isn't connected or signed in. In Claude Code, the user runs `/mcp`, selects `plugin:1mso:1mso-church` and signs in. Elsewhere, they open the 1MSO plugin on the **Plugins** page, connect **1mso-church** on its **Connectors** tab, and start a new chat.
2. If some tools are there but the one needed isn't, the user's account doesn't have the role in the table. Say which role it is and that the POC coordinator assigns it. Don't attempt the task another way.
3. After a role is assigned, the user reconnects the connector and starts a new chat before the new tools appear.

## Never

- Ask for, show or store tokens, client secrets, API keys or wiki PATs.
- Repeat user IDs or application IDs from tool results (such as `createdBy`) unless the user asks for them.
