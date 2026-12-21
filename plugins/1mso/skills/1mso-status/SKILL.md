---
name: 1mso-status
description: Report Sunday production health from the 1MSO.Church status tools, including registered monitoring agents. Use for /1mso-status, "is production healthy", "how's Sunday looking", "are the Mac minis reporting", or questions about a monitoring agent.
argument-hint: "[agent ID]"
---

# /1mso-status: Sunday production status

Use the status tools on the 1MSO.Church connector. If they aren't available, explain why using [roles-and-access.md](../../references/roles-and-access.md) and stop.

The user's request: $ARGUMENTS

## 1. Overall health

Call `status_get_summary`. It returns the latest report from each monitoring agent.

### What the response holds

- **Top level:** `systems` (every checked system, across all agents), `agents` (each agent with its own `systems` list, which repeats the same entries), `interval_seconds` (how often agents report), `last_cycle` and `server_time`.
- **Each system:** `name`, `group` (for example "Presentation Mac / Production" or "Presentation Mac / Livestream"), `type`, `status` (`up`, `down`, `maintenance` or `pending`), `detail`, `checked_at`, `changed_at` (when the status last changed), `latency_ms`, `maintenance` and `maintenance_until`, plus the schedule fields below.
- **Schedule fields:** `required_now` is true when the system must be up at this moment. When it's false, `next_window_at` is when it's next needed, and `outside_window_status` says how much it matters until then (`standby`: not expected to run yet; `advisory`: worth knowing about, but not required).
- **Each agent:** `name`, `timezone` (for example `America/Denver`), `observed_at`, `received_at` and `next_report_by`.

Use the top-level `systems` list. Don't count the copies under `agents` again.

### How to judge it

The response has no overall status, so work it out from these rules and say that's what you did:

1. **Stale.** If `server_time` is later than an agent's `next_report_by`, that agent has stopped reporting. Its systems' statuses are out of date, not healthy. Say this first.
2. **Problem now.** A system that is `down` and `required_now: true`, not in maintenance. Lead with these.
3. **Needs attention before it's needed.** A system that is `down`, `required_now: false`, with a `next_window_at`. Say when it's needed. If that's within a few hours, it's urgent.
4. **Pending.** `pending` with "Waiting for first check" usually means its window hasn't opened. Mention it only if its `next_window_at` has passed.
5. **Maintenance.** `maintenance: true` or a `status` of `maintenance` isn't a failure. Mention it, with `maintenance_until`.
6. **Healthy.** Everything else that's `up`.

### How to report it

- Lead with one line: "All required systems are up", "N required systems are down" or "Status is stale", based on the rules above.
- Then list the down and stale items, most serious first. For each, give the name, the group, how long it's been down (from `changed_at`) and when it's needed (from `next_window_at`).
- Summarize the rest briefly, by group ("Production: 6 up · Livestream: BoxCast up, YouTube and Facebook pending until 8:00 AM").
- Give every time in the agent's `timezone` (America/Denver for 1MSO), not UTC. Say when the data was last reported ("as of 7:23 PM Saturday").
- Leave out `id`, `source_id`, `agent_id`, `latency_ms` and the network addresses unless the user asks. Mention latency only if it's unusually high for a system that's failing.

If `status_get_summary` returns an error, say so plainly, quote the error and any correlation ID, and go on to step 2 so the user still gets what's available.

## 2. Monitoring agents

When the user asks about agents, names one (in the arguments or the question), or step 1 failed:

- `status_list_agents` lists the registered agents.
- `status_get_agent` with `agentId` gives one agent's details.

Each agent has `name`, `roles`, `enabled`, `timezone`, `heartbeatSeconds` (how often it reports normally), `sundayIntervalSeconds` (how often it reports on Sundays), and `createdAt`, `updatedAt` and `rotatedAt` (when its credential last changed).

- By default, show only the enabled agents. Many disabled ones are test or canary agents (roles such as `test`, `dev` or `smoketest`). Give their count in one line, and list them only if asked.
- The agent list doesn't say when an agent last reported. Get that from `status_get_summary`: each entry under its `agents` has `received_at` and `next_report_by`. An enabled agent that is missing from the summary, or is past its `next_report_by`, isn't reporting. Say so.
- Never show credentials, even partly, if a result contains them.

## 3. Administration history (Status.Admin)

Only when asked, and only if `status_get_history` is available: call it with an `agentId` from `status_list_agents`. This is the agent's registration, credential rotation and enable or disable history, not uptime history. Say so if the user seems to be asking about uptime. For each event, give `operation`, `changedAt` and what changed between `previous` and `current`.

## Escalation

This skill only reads status. For a problem during a service, point the user to the production checklist on ONEGuide (`wiki_search` "production checklist") and the people on duty, and include the correlation ID of any failed call.
