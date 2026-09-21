# Next Steps

Open items and decisions left on the table after the 2026-09-18 simplification.
Nothing here is broken in a way that stops the four core commands working today —
these are gaps, judgment calls, and ideas for later.

## High priority — affects continuing on another machine

**`documents/applications/`, `company_research/`, and `reports/` are gitignored, so
they will NOT be present after cloning this repo on a new machine.** That means, on
a fresh clone:

- `/track <company>` won't find the existing archive for JSP International or CARAT
  (no `job_posting.md`, `outcome.md`) — it will treat them as if predating the
  archive and fall back to re-fetching the posting or asking you to paste it.
- `/interview <company>` will hit the same gap if an interview gets scheduled.
- The dashboard (`reports/application-dashboard.html`) will need a fresh
  `/track dashboard` run — harmless, it's fully regenerable from the tracker CSV,
  but the *history* embedded in old `outcome.md` notes (interview stage checkboxes,
  feedback) would be lost, not just the HTML file.
- `company_research/*.json` cache misses just mean a fresh company lookup next
  time `/apply` or `/interview` runs — cheap to regenerate, not a real loss.

`job_search_tracker.csv` itself **is** tracked and will carry over fine — this only
affects the richer per-application archive layered on top of it.

**Decision needed:** the same reasoning that led to un-ignoring `job_search_tracker.csv`
earlier (private repo, no longer a public fork) applies here too. Options:
1. Un-ignore `documents/applications/**` and `company_research/*.json` so they sync
   like the tracker does. Same privacy caveat: never push this repo to a public
   remote if you do this, since these files contain full posting text and
   (for `outcome.md`) your own notes on interview weak points.
2. Leave them local-only and manually copy `documents/applications/` and
   `company_research/` between machines when switching (e.g. via a synced folder,
   USB, or a private cloud backup) — outside git entirely.
3. Leave them as-is and accept that each machine builds its own local archive,
   with the tracker CSV as the only thing that's guaranteed consistent everywhere.

## Medium priority — remaining kept-but-stale feature

- **`/html-report` expects the old 14-column tracker schema** (`sector`, `channel`,
  `contact_person` columns that no longer exist). `/track` already regenerates
  the same dashboard from the current 11-column schema, so `/html-report` is
  redundant as well as broken if actually invoked. Not deleted yet since it's a
  command (only runs when explicitly typed), not a skill that can auto-trigger —
  lower urgency than `job-application-assistant`/`job-scraper` were, which have
  since been deleted (see `DELETED_FEATURES.md`) for exactly that auto-trigger
  collision risk.

## Lower priority — features intentionally not rebuilt

From the old `/outcome` command, dropped when it was merged into `/track` (see
`DELETED_FEATURES.md`):

- **Follow-up drafting** — nudge quiet applications after ~10 days with a drafted
  follow-up message. Could be added back into `/track` as an optional step if
  the job search runs long enough for silence to become a real problem.
- **Stale-application sweep** — batch-resolve applications quiet for 60+ days to
  `no_response`. Same call: add back if the tracker starts accumulating old
  unresolved rows that clutter the dashboard.

## Resolved (2026-09-21): CV/cover letters now render directly to .docx

`/apply` used to produce `.md` files pasted into Word by hand. `tools/docx/render.js`
(using the `docx` npm package) now renders finished `.docx` files directly - see
`DELETED_FEATURES.md`'s format-changes section and `SKILL.md`'s "Rendering to Word"
section for the schema. Two loose ends from this change:

- **The three `.md` drafts from the Markdown era were not retroactively converted**
  (`cv/jsp_international_software_engineer.md`,
  `cv/carat_senior_developer_csharp_fullstack.md`, and the incomplete
  `chargecloud_fullstack_engineer.md` pair, superseded by real `.docx` materials
  from elsewhere). They're stale relative to the current format. Low urgency since
  JSP and CARAT aren't submitted yet (re-run `/apply` on them to get proper `.docx`
  output before actually applying) and chargecloud already has real `.docx`
  materials from outside this repo.
- **No LibreOffice/pandoc/Poppler on this machine**, so `/apply`'s render-and-verify
  step falls back to structural checks (valid zip, balanced XML, extracted-text
  spot-check) instead of an actual visual read of the rendered page. This has
  worked fine so far but has not caught a real layout bug, because there hasn't
  been one to catch - if a `.docx` ever renders visually wrong in Word despite
  passing the structural check, that's the signal to install LibreOffice for real
  visual verification rather than trusting the fallback further.

## Ideas, not commitments

- **Salary benchmarking.** The old `salary_lookup.py` was never functional in
  this workspace anyway (no `salary_data.json` existed). `scoring.md` currently
  suggests manual WebSearch for salary context. Worth deciding if that's good
  enough or if a lightweight replacement is worth building.
- **Revisit `job-scraper` vs `/find` after real use.** If `/find`'s coarser dedup
  (company + role text match, vs. the old canonical hashed key) starts causing
  visible duplicate postings, that's the signal to either tighten `/find`'s
  matching logic or reconsider restoring parts of the old scraper.
