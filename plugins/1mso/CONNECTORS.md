# Connectors

## How tool references work

Skills in this plugin name 1MSO.Church tools directly (`esv_passage`, `wiki_search` and so on), because this plugin is built on that server. Other tools are written as `~~category` placeholders for whatever the user has connected in that category. Every `~~category` connector is optional, and each skill says what to do when one isn't connected.

## Connectors for this plugin

| Category | Placeholder | Typical server | Used by |
|----------|-------------|----------------|---------|
| 1MSO platform | (named directly) | 1MSO.Church (`https://mcp.1mso.church/`) | every skill |
| Church management | `~~church management` | Planning Center (Services, Calendar, People) | 1mso-sunday-prep |
| Office | `~~office` | Microsoft 365 (Outlook, Teams, SharePoint) | 1mso-sunday-prep (optional) |

## 1MSO.Church

The primary connector, listed in `.mcp.json`. It must be connected and signed in for the plugin to work. Sign-in is through the church's Microsoft Entra account (OAuth with PKCE). In Claude Code, run `/mcp`, select `plugin:1mso:1mso-church` and sign in. In Claude on the web or desktop, in Cowork and in the Word add-in, open the 1MSO plugin on the **Plugins** page and connect **1mso-church** on its **Connectors** tab. On a Team or Enterprise plan, an Owner first adds the connector for the organization.

What a user sees depends on their Entra app roles (see [references/roles-and-access.md](references/roles-and-access.md)). A missing tool usually means a missing role, not a broken connector.

## Church management (optional)

`1mso-sunday-prep` uses `~~church management` to find this Sunday's service plan: its items (songs, Scripture, message), and who is scheduled. With Planning Center, that means the Services tools: service types, plans, plan items and plan people. If none is connected, the skill builds the brief from 1MSO.Church alone and says the service plan wasn't included.

## Office (optional)

`1mso-sunday-prep` can save or send the brief through `~~office` only when the user asks. It never sends anything without the user's confirmation.
