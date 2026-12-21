---
name: 1mso-attendance
description: Answer attendance questions from the headcounts 1MSO staff enter in Planning Center, by service, room, event or date range, and forecast Christmas and Easter attendance from past years. Use for /1mso-attendance, "how many were here Sunday", "attendance last month", "how many kids were in PreK on Christmas Eve", "compare this December to last December", "how many should we expect on Christmas Eve", or "Easter attendance forecast".
argument-hint: "[date, range, service or room]"
---

# /1mso-attendance: headcounts

Use the headcount tools on the 1MSO.Church connector: `pc_checkins_headcounts_list` for the counts, and `pc_checkins_events_list` for event and room names. If they aren't available, explain why using [roles-and-access.md](../../references/roles-and-access.md) and stop. Never estimate a past count. For a question about future attendance, follow [forecast.md](references/forecast.md) and label every number as projected.

The user's request: $ARGUMENTS

## 1. Work out the dates

- Turn the request into service dates (`YYYY-MM-DD`, Mountain Time) and state them in the answer. With no date given, use the most recent Sunday, or today if today is Sunday.
- "Sundays" means `day_of_week: "sunday"`. Holiday services often fall on other days, so leave `day_of_week` out for holidays.
- One call covers up to 400 days. Split longer ranges by year.

## 2. Get the counts

- Call `pc_checkins_headcounts_list` with `service_date_from` and `service_date_to`. Make Planning Center calls one at a time: calls made together can fail with "Another Planning Center request is active". If that happens, wait a moment and retry once.
- For a long range, set `per_page` to 500 and limit `fields` to what you need, such as `service_date`, `starts_at_local`, `event_name`, `headcount_type` and `total`.
- While `meta.has_more` is true, call again with `page_after` set to `meta.next_page_token` and everything else unchanged. Read every page before adding anything up.
- **Rooms.** Room names differ between events and must match exactly in `headcount_type_names` ("PreK", "Prek" and "PREK A" are different rooms). Don't filter by a name the user typed. Get all rooms for the dates and pick the matching ones yourself, or look up each event's names with `pc_checkins_events_list` (`include_archived: true` for past holidays).

## 3. Check before you total

- **Missing rows.** A room with no row may have had nobody, or may not have been counted. Say which rooms have no count. Never report a missing count as zero.
- **Same service, two events.** A holiday service is sometimes entered under both the regular event and a holiday event. If two events have counts for the same date and time, point it out and don't add both together.
- **Comparisons.** Compare like with like: the same rooms and the same number of services. Say so if a service or room was added or dropped.
- Use a script or spreadsheet for long sums if one is available. Don't add hundreds of rows by eye.

## 4. Answer

- Lead with the number asked for, then a small table by service. Show the main service and the kids' rooms separately, then the total.
- Use `time_label` for the service time, or the time in `starts_at_local` when `time_label` is empty.
- Pass on anything in `notes`, such as history that is still loading or out of date.
- Say once that these are counts staff entered, not check-ins.
- Leave out IDs unless the user asks.

## 5. Charts

- **When to chart:** draw a line chart for a trend over several weeks. For one or two Sundays, just give the numbers.
- **Several lines:** use one line per service time, campus or year, up to about five. Beyond that, show the total and offer a breakdown.
- **Missing counts:** leave a gap in the line and say so, because a missing headcount isn't zero.
- **Year over year:** line up matching Sundays, and label Easter and Christmas so the spikes make sense.
- **Always include the numbers:** add a small table under the chart. In Claude Code, which can't draw charts in the conversation, give the table and offer the chart as a file.
- **Forecasts:** follow the chart rules in [forecast.md](references/forecast.md) as well.
