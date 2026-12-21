# 1MSO glossary

- **1MSO**: One Missoula Church.
- **1MSO.Church**: the church's MCP connector at `https://mcp.1mso.church/mcp`.
- **ONEGuide**: the 1MSO wiki at wiki.1mso.church. Searched with `wiki_search`. It holds policies, the Style Guide, ministries, teams, checklists and production procedures.
- **Style Guide**: the 1MSO Style Guide on ONEGuide (`/admin/policies/style-guide`). The rules for all 1MSO copy. See [style-guide-essentials.md](style-guide-essentials.md).
- **Ed**: the 1MSO proofreading agent behind the `proof` tool. It also does manuscript editing for transcription.
- **Transcript**: the speech recognition result for a recording, unedited.
- **Manuscript**: an optional, lightly edited version of a transcript. Always labeled separately and never presented as the transcript.
- **Series**: a teaching series, identified by a short key (for example `FI` for *Free Indeed*), with a start and end date and a status (`complete` or `incomplete`).
- **Message**: one sermon in a series, keyed as `<series key>-WK<nn>` (for example `FI-WK01`), with a date, title, speaker and status.
- **Current pointer**: the series and message marked as current with `publishing_set_current`. It is set by hand and does not advance on its own, so it can be out of date.
- **etag / ifMatch**: the version stamp returned by a publishing read. Pass it as `ifMatch` to replace that record. If it's stale, nothing changes; read again.
- **Headcount**: the number of people in one room at one service, entered by staff in Planning Center Headcounts. Not the same as a check-in, which records one person at a check-in station.
- **Event, session and headcount type**: in Planning Center Check-Ins, an event is a gathering (for example *Sunday Gathering*), a session is one service time of it, and a headcount type is a room or area that gets counted (for example *Main Service*).
- **Service type and plan**: in Planning Center Services, a service type is a kind of service and a plan is one dated service, with its order, team and rehearsal times.
- **Production status**: the Sunday production health summary, built from monitoring agents on the production Mac minis.
