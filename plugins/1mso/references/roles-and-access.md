# Roles and access

The 1MSO.Church server only lists the tools a signed-in user may use. The set comes from the user's Entra app roles, which the POC coordinator assigns. Use this page to explain a missing tool. Never suggest a way around it.

| Area | Tools | Role needed |
|------|-------|-------------|
| Wiki and Bible | `wiki_search`, `esv_passage` | `Wiki.Read` (with the delegated `Mcp.Access` scope) |
| Transcription | `transcription_submit`, `transcription_complete_upload`, `transcription_get_status`, `transcription_get_result`, `transcription_cancel` | `Transcription.User` or `Transcription.Admin` |
| Proofreading | `proof` | `Transcription.User` or `Transcription.Admin` |
| Publishing: read | `publishing_get_current`, `publishing_list_series`, `publishing_get_series`, `publishing_list_messages`, `publishing_get_message` | `Publishing.Read`, `Publishing.ReadWrite` or `Publishing.Admin` |
| Publishing: write | `publishing_put_series`, `publishing_put_message` | `Publishing.ReadWrite` or `Publishing.Admin` |
| Publishing: admin | `publishing_set_current`, `publishing_get_history` | `Publishing.Admin` |
| Status: read | `status_get_summary`, `status_list_agents`, `status_get_agent` | `Status.Read` or `Status.Admin` |
| Status: admin | `status_get_history` | `Status.Admin` |
| Attendance | `pc_checkins_events_list`, `pc_checkins_sessions_list`, `pc_checkins_headcounts_list` | `Pc.Headcounts.Read` |
| People | `pc_people_search`, `pc_people_get` | `Pc.People.Read`. Contact details also need `Pc.People.Contact` |
| Service plans | `pc_services_types_list`, `pc_services_plans_list`, `pc_services_plan_get`, `pc_services_plan_order_get`, `pc_services_plan_team_get`, `pc_services_plan_rehearsal_get`, `pc_services_teams_list`, `pc_services_songs_search` | `Pc.Services.Read` |

`Pc.Admin` includes every Planning Center (`pc_`) tool and contact details. `Mcp.Admin` includes every tool on the server. All Planning Center tools are read-only.

## When a tool is missing

1. If none of the 1MSO.Church tools are available, the connector isn't connected or signed in. In Claude Code, the user runs `/mcp`, selects `plugin:1mso:1mso-church` and signs in. Elsewhere, they open the 1MSO plugin on the **Plugins** page, connect **1mso-church** on its **Connectors** tab, and start a new chat.
2. If some tools are there but the one needed isn't, the user's account doesn't have the role in the table. Say which role it is and that the POC coordinator assigns it. Don't attempt the task another way.
3. After a role is assigned, the user reconnects the connector and starts a new chat before the new tools appear.

## Never

- Use a separate Planning Center connector for 1MSO questions, even if one is connected and even if a `pc_` tool is missing or fails.
- Ask for, show or store tokens, client secrets, API keys or wiki PATs.
- Repeat user IDs or application IDs from tool results (such as `createdBy`) unless the user asks for them.
