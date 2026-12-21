# Known issues

Defects and gaps in the 1MSO.Church server that affect this plugin. Check every open item after each server update. When one is fixed, remove its workaround from the plugin and mark it closed here with the date and version.

| # | Issue | Type | Status | In the plugin until it's fixed |
|---|-------|------|--------|--------------------------------|
| 2 | People search takes a name, phone number or email, but not a street, city, state or ZIP | Gap | **Deferred** to a future server release | `1mso-people` narrows a name search by address, and asks for a name when only an address is given |
| 3 | Planning Center calls made at the same time can fail | Defect | **Open** (since 2026-12-21) | `1mso-routing`, `1mso-attendance` and `1mso-sunday-prep` make `pc_` calls one at a time |
| 4 | `date_from` and `date_to` can miss service plans | Defect | **Open** (since 2026-12-21) | `1mso-routing` and `1mso-sunday-prep` match plan dates themselves |
| 5 | People records with incomplete child or household information need a stricter check on the server. Details are kept privately. | Defect | **Open** (since 2026-12-21) | None. The plugin can't detect these records |

## Closed

| # | Issue | Closed |
|---|-------|--------|
| 1 | Child contact protection in people search | 2026-12-21, plugin 0.4.4. Fixed on the server and confirmed with the private test. Workaround removed |

## Closing an issue

1. Confirm the fix is in the server's `main` branch and deployed.
2. Run the test for it. For issue 5, the private test must pass every case.
3. Remove the workaround, mark the issue closed here, and release a new plugin version.
