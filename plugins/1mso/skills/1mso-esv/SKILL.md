---
name: 1mso-esv
description: Look up a Bible passage in the ESV with the 1MSO.Church connector's esv_passage tool and show it or insert it into the Word document, formatted to the 1MSO Style Guide. Use for /1mso-esv, "what does John 3:16 say", or "insert Romans 8:28".
argument-hint: "<reference, e.g. John 3:16>"
---

# /1mso-esv: ESV passage lookup

Look up Scripture with the `esv_passage` tool on the 1MSO.Church connector. Never quote Scripture from memory. If the tool isn't available, tell the user the 1MSO.Church connector needs to be enabled, and stop.

## 1. Work out the reference

- Use the reference the user gave after the command (for example `/1mso-esv John 11:35` or `/1mso-esv Romans 8`).
- If they gave none and text is selected in Word, use a reference found in the selection.
- If there's still no reference, ask for one.
- For several references ("John 3:16; 1 John 4:9"), call the tool once per reference, in the order given.

## 2. Call esv_passage

- `reference`: the reference as given. The tool normalizes abbreviations.
- `format`: `text` when the passage will go into Word. Use `markdown` only for display in the sidebar.
- `includeVerseNumbers`: true for passages of more than one verse unless the user says otherwise. False for a single verse.
- `includeHeadings`: false unless the user asks for headings.

If the tool returns an error or no text, say so plainly and don't fill in the passage yourself.

## 3. Show or insert

Outside Word (Claude chat or Claude Code), show the passage in the reply and skip the insert steps. When writing it into a file, follow the same formatting rules below.

- **Default:** show the passage in the sidebar with its reference, and offer to insert it.
- **Insert** when the user asks (for example "insert", "add it here", "put it in the document"): insert at the cursor, or replace the selection only if the selection is the reference itself. Use tracked changes if they are already on. Keep the surrounding paragraph style.

When inserting, follow the 1MSO Style Guide:

- Copy the ESV text exactly as returned, including its capitalization ("LORD", "Lord GOD"), punctuation and lowercase pronouns for God. Don't apply 1MSO capitalization rules inside the quotation.
- Use curly quotation marks.
- Don't add "(ESV)". ESV is the default translation and isn't labeled.
- Write the reference with the book name spelled out ("Romans 8:28"), an en dash for ranges ("Romans 8:28–30") and a numeral for numbered books ("1 Corinthians").
- For a passage of about 100 words or more, insert it as a block quotation with the reference in parentheses at the end.

## 4. Other translations

The tool returns ESV only. If the user asks for another translation, say that this command only looks up the ESV.
