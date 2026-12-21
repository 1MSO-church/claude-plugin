---
name: 1mso-sunday-prep
description: Build one prep brief for an upcoming 1MSO Sunday from the current teaching message, its Scripture (from the ESV), the Planning Center service plan, and production status. Use for /1mso-sunday-prep, "prep me for Sunday", "what's happening this Sunday", or "Sunday brief".
argument-hint: "[date, defaults to the coming Sunday]"
---

# /1mso-sunday-prep: Sunday brief

Put together a short brief for one Sunday. 1MSO.Church is required. The service plan comes from its Planning Center tools, or from `~~church management` if those aren't available. See [CONNECTORS.md](../../CONNECTORS.md).

The user's request: $ARGUMENTS

## 1. Pick the date

Use the date the user gave. Otherwise use the coming Sunday (today, if today is Sunday). State the date at the top of the brief.

## 2. The message (1MSO.Church)

1. Call `publishing_get_current`.
2. If `message.date` matches the Sunday, use it.
3. If not, call `publishing_list_messages` with the current series key and look for a message dated that Sunday. If there's one, use it and note that the current pointer hasn't been moved to it yet. If there's none, say no message is recorded for that date, and show the latest one with its date.

If the publishing tools aren't available, say so (see [roles-and-access.md](../../references/roles-and-access.md)) and continue.

## 3. The service plan (1MSO.Church)

Make these calls one at a time. Calls made together can fail with "Another Planning Center request is active"; if that happens, wait a moment and retry once.

1. Call `pc_services_types_list`, and choose the service types that meet on that date.
2. For each, call `pc_services_plans_list` with `when: "future"` (`"past"` for a date already held; if it isn't in one, try the other) and find the plan whose `dates` or `service_times` include the date. Don't use `date_from` or `date_to`: they can miss plans that exist.
3. Call `pc_services_plan_order_get` for the items in order: songs with keys, Scripture readings, the message and other elements.
4. Call `pc_services_plan_team_get` for who is serving, by team. Status `C` is confirmed, `U` is unconfirmed and `D` is declined. List anyone who has declined or hasn't responded, and the open positions. If the plan has several services and no times are given, say you can't tell which service an opening is for.
5. If the user asks about rehearsal, call `pc_services_plan_rehearsal_get`.

If the order of service is hidden, say so. If these tools aren't available because a church management connector is the only source connected, use `~~church management` for the same information. If the user is missing the `Pc.Services.Read` role, say so and don't use another connector to get around it. With no source, say the service plan wasn't included.

## 4. Scripture (1MSO.Church)

Collect the Scripture references from the plan items and the message record. Call `esv_passage` once per reference. Never quote Scripture from memory. In the brief, show each passage in full if it's under about 100 words; otherwise show the reference and offer the full text.

## 5. Production status (1MSO.Church, optional)

If `status_get_summary` is available and the Sunday is within 3 days, include a one-line status. If it fails, say "Production status unavailable" and continue.

## 6. The brief

Keep it readable in two minutes:

```
# Sunday, <date>
**Series:** <name> · **Message:** <title> (<key>) · **Speaker:** <name>
<pointer or missing-record warnings, if any>

## Order of service
<items in order, or "Service plan not included">

## Team
<by team, with declines, no responses and open positions>

## Scripture
<passages or references>

## Production
<one line>
```

Only change records, send messages or save files when the user asks, and confirm before anything is sent. Saving or sending goes through `~~office` if connected.
