---
name: 1mso-sunday-prep
description: Build one prep brief for an upcoming 1MSO Sunday from the current teaching message, its Scripture (from the ESV), the Planning Center service plan if connected, and production status. Use for /1mso-sunday-prep, "prep me for Sunday", "what's happening this Sunday", or "Sunday brief".
argument-hint: "[date, defaults to the coming Sunday]"
---

# /1mso-sunday-prep: Sunday brief

Put together a short brief for one Sunday. 1MSO.Church is required; `~~church management` (for example Planning Center) is optional. See [CONNECTORS.md](../../CONNECTORS.md).

The user's request: $ARGUMENTS

## 1. Pick the date

Use the date the user gave. Otherwise use the coming Sunday (today, if today is Sunday). State the date at the top of the brief.

## 2. The message (1MSO.Church)

1. Call `publishing_get_current`.
2. If `message.date` matches the Sunday, use it.
3. If not, call `publishing_list_messages` with the current series key and look for a message dated that Sunday. If there's one, use it and note that the current pointer hasn't been moved to it yet. If there's none, say no message is recorded for that date, and show the latest one with its date.

If the publishing tools aren't available, say so (see [roles-and-access.md](../../references/roles-and-access.md)) and continue.

## 3. The service plan (`~~church management`, optional)

If a church management connector is connected:

1. Find the service plan for that date (with Planning Center: list service types, then the plan dated that Sunday for each relevant type).
2. Get its items in order (songs, Scripture readings, the message, other elements) and who is scheduled, grouped by team, with anyone who has declined or hasn't responded.
3. Note open positions if the connector shows them.

If none is connected, skip this section and say the service plan wasn't included.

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
