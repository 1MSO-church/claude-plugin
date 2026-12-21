---
name: 1mso-people
description: Look up one person in 1MSO's Planning Center directory by name, phone number or email, and give their contact details if the user is allowed to see them. Use for /1mso-people, "what's Sarah's phone number", "who does this number belong to", "is this person in Planning Center", or "how do I reach this child's parents".
argument-hint: "<name, phone number or email>"
---

# /1mso-people: look up a person

Use `pc_people_search` and `pc_people_get` on the 1MSO.Church connector. If they aren't available, explain why using [roles-and-access.md](../../references/roles-and-access.md) and stop. Don't look the person up in email, the web or another connector instead unless the user asks.

The user's request: $ARGUMENTS

## 1. Find the person

- Call `pc_people_search` with what the user gave as `query`, and always set `include` to `basic`. Without it, the search returns contact details for every match.
- It searches active people. If nobody matches, offer to search former attendees too (`status: "all"`).
- **One match:** continue. **Several:** list the names with campus and membership, and ask which one. Don't guess, and don't open each record to find out.
- If there are more matches than one page, ask for a fuller name instead of paging through them.

## 2. Get contact details, only if asked

- Call `pc_people_get` with that one person's `person_id`.
- It returns every contact field the user may see. Show only what they asked for: a phone number if they asked for a phone number, not the home address too.
- Prefer the entry marked `primary`, and give its label (home, mobile, work).
- **Children.** A child's own contact details are never returned. `guardian_contacts` holds linked parents or guardians. Give those, and say whose they are. If it's empty, say no parent or guardian contact is linked.
- **Withheld.** If `notes` says contact fields were omitted, the user doesn't have the `Pc.People.Contact` role. Say so, and point them to [roles-and-access.md](../../references/roles-and-access.md). Don't guess or look elsewhere.

## 3. Protect people's information

- One person at a time. Don't build contact lists, exports or mailing lists, or work through a list of names. Suggest using Planning Center directly for that.
- Don't put contact details in a document, email or message unless the user asks for that, and confirm before anything is sent.
- Share the Planning Center link (`links.html`) when the user may want to open or correct the record. These tools can't change it.
- Don't comment on someone's status or membership unless asked.
