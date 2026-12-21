---
name: 1mso-series
description: Show the current 1MSO teaching series and message, list series and messages, and, for authorized users, create or update series and message records or change the current pointer, through the 1MSO.Church publishing tools. Use for /1mso-series, "what's this week's sermon", "who's preaching Sunday", "list the messages in Free Indeed", or "set the current message".
argument-hint: "[series or message key, or what to change]"
---

# /1mso-series: teaching series and messages

Use the publishing tools on the 1MSO.Church connector. If they aren't available, explain why using [roles-and-access.md](../../references/roles-and-access.md) and stop. Don't guess the current sermon from dates or from memory.

The user's request: $ARGUMENTS

## Reading

- **Current series and message** (the default with no arguments): call `publishing_get_current`. It returns `{ series, message, etag }`.
  - Show the series name and key, and the message title, key, date, speaker and status.
  - **Check the date.** The pointer is set by hand and doesn't advance on its own. If `message.date` is more than 6 days before today, or the next Sunday has a different message in the series, say the pointer looks out of date. Then list the series' messages (`publishing_list_messages` with `seriesKey`) and point out the one dated for the coming Sunday if there is one. Don't present an old message as "this week's".
  - If the result says no pointer is set, say so: a publishing administrator sets it.
- **A series:** `publishing_get_series` with `key`. Find keys with `publishing_list_series`.
- **Messages:** `publishing_list_messages`, with `seriesKey` to limit it to one series. Sort by date when showing them.
- **One message:** `publishing_get_message` with `key` (for example `FI-WK01`).

Leave out internal fields (`createdBy`, `updatedBy`, the application IDs, `schemaVersion`, `extensions` when empty) unless the user asks for them.

## Changing records (Publishing.ReadWrite or Publishing.Admin)

Only when the user asks for a change, and only if `publishing_put_series` or `publishing_put_message` is available:

1. **Read first.** Get the record with `publishing_get_series` or `publishing_get_message`, which return `{ value, etag }`.
2. **Show the change.** List each field that will change, old value to new value, and ask the user to confirm. Wait for a clear yes.
3. **Write the whole record.** Send the complete record with only the requested fields changed, and the etag as `ifMatch`. Omit `ifMatch` only when creating a new record.
4. If the write fails because the etag is stale, nothing changed. Read again, show the user any difference, and confirm again before retrying.
5. A message's series must already exist, and its date must fall within the series' start and end dates. Extend the series first if needed, as a separate confirmed change.
6. A new record's `key` starts with a letter or digit, then uses only letters, digits, hyphens and underscores, up to 64 characters. Follow the pattern of the existing keys.
7. Report the saved record and its new revision.

## Changing the current pointer (Publishing.Admin)

Only when the user asks, and only if `publishing_set_current` is available:

1. Call `publishing_get_current` and note its `etag`.
2. Name the new series and message to the user, with the message's date, and ask them to confirm.
3. Call `publishing_set_current` with the series key, the message key (it must belong to that series) and the etag as `ifMatch`.
4. To see earlier pointers, use `publishing_get_history` with `entityType: "current"` and `key: "pointer"`. Results are oldest first. For each change, give `changedAt` and what differs between `previous` (empty for a new record) and `current`. `changedBy` holds account IDs, not names, so leave it out unless asked.
