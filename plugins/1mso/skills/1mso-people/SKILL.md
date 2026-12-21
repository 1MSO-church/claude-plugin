---
name: 1mso-people
description: Look up one person in 1MSO's Planning Center directory by name, phone number, email or address (street, city, state or ZIP), and give their contact details if the user is allowed to see them. Use for /1mso-people, "what's Sarah's phone number", "who does this number belong to", "is this person in Planning Center", "which Smith lives in Lolo", or "how do I reach this child's parents".
argument-hint: "<name, phone number, email or address>"
---

# /1mso-people: look up a person

Use `pc_people_search` and `pc_people_get` on the 1MSO.Church connector. If they aren't available, explain why using [roles-and-access.md](../../references/roles-and-access.md) and stop. Don't look the person up in email, on the web or through another connector instead, and never use a separate Planning Center connector.

The user's request: $ARGUMENTS

## 1. Find the person

Call `pc_people_search`. Choose the search by what the user gave:

- **Name, phone number or email.** Pass it as `query`. If the user only wants to know who someone is, set `include` to `basic`.
- **A name plus an address, city, state or ZIP.** Search by the name with `include: "contact"` and `fields` set to `id`, `name`, `child`, `membership`, `campus` and `addresses`. Keep the matches whose address fits (for a child, a guardian's address), reading every page while `meta.has_more` is true. This needs the `Pc.People.Contact` role. Someone with no address on file can't be ruled out, so say so.
- **Only an address, city, state or ZIP.** If the tool has an input for it, use it. If it doesn't, say searching by address alone isn't available (it's planned for a later release), and ask for a name, phone number or email. Don't put an address in `query`, which doesn't search addresses, and don't report that nobody was found.

For any search:

- You may use `fields` to get just the details asked for. When it includes `emails`, `phone_numbers` or `addresses`, add `child` too. For a child, the server returns `guardian_contacts` instead; follow the rule for children in step 2.
- Leave `per_page` out when asking for contact details. Each match takes extra lookups, and a larger page can come back with guardians missing.
- It searches active people. If nobody matches, offer to search former attendees too (`status: "all"`).
- **One match:** continue. **Several:** list the names with campus and membership, and ask which one. Don't guess, and don't open each record to find out.
- If there are more matches than one page, ask for a fuller name instead of paging through them, unless you're matching an address.

## 2. Give contact details, only if asked

- If the search already returned what was asked for, use it. Otherwise call `pc_people_get` with that one person's `person_id`.
- The profile returns every contact field the user may see. Show only what they asked for: a phone number if they asked for a phone number, not the home address too.
- Prefer the entry marked `primary`, and give its label (home, mobile, work).
- **Children.** A child's own contact details are protected. When the person is a child (`child: true`), give only the verified parent or guardian contacts in `guardian_contacts`, and say whose they are. If it's empty, say no verified parent or guardian contact is on file, and stop. Never give or look for the child's own phone number, email or address, whoever asks. If a child's record ever shows them, leave them out and tell the user it should be reported to the 1MSO.Church administrator.
- **Withheld.** If `notes` says contact fields were omitted, the user doesn't have the `Pc.People.Contact` role. Say so, and point them to [roles-and-access.md](../../references/roles-and-access.md). Don't guess or look elsewhere.

## 3. Protect people's information

- One person at a time. Don't build contact lists, exports or mailing lists, or work through a list of names. Suggest using Planning Center directly for that.
- Don't put contact details in a document, email or message unless the user asks for that, and confirm before anything is sent.
- Share the Planning Center link (`links.html`) when the user may want to open or correct the record. These tools can't change it.
- Don't comment on someone's status or membership unless asked.
