# Next Steps

Open items and decisions left on the table after the 2026-09-18 simplification.
Nothing here is broken in a way that stops the four core commands working today —
these are gaps, judgment calls, and ideas for later.

## Resolved (2026-09-21): documents/ is now tracked

`documents/` (including `documents/applications/` and its per-application
archives, `documents/cv/`, `documents/linkedin/`) is no longer gitignored - same
reasoning as un-ignoring `job_search_tracker.csv` earlier: this is a private repo,
not a public fork, so there's no leak risk in versioning it, and it fixes the
real gap where `/track` and `/interview` couldn't find archived materials after a
fresh clone. **Standing caveat, same as the tracker: never push this repo to a
public remote or fork** - these files contain full posting text and (in
`outcome.md`) personal notes on interview weak points.

`company_research/*.json` and `reports/` remain gitignored (not part of this
change) - both are cheaply regenerable (a fresh company lookup, a dashboard
rebuilt from the tracker), so there's less reason to version them, but revisit if
that changes.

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
