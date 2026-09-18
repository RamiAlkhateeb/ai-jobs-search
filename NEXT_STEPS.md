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

## Medium priority — dependency gaps in kept-but-orphaned features

- **`job-scraper` skill can't run.** It depends on `.agents/` (deleted — 6
  TypeScript portal-CLI scrapers, needed `bun`, never installed here) and
  `tools/job_key.py` (deleted with `tools/`). If you want it working again:
  restore `tools/job_key.py` and `tools/robots_check.py` at minimum, and either
  restore `.agents/` or accept it running WebSearch-fallback-only. Given `/find`
  already covers this need, the more likely answer is: **delete `job-scraper`
  entirely** rather than repair it — nothing currently calls it.
- **`job-application-assistant` skill is fully orphaned.** Its only caller
  (`/setup`) was deleted. Its CV/cover-letter template sections reference
  `cv/main_example.tex`, which no longer exists. Its interview-prep and
  behavioral-profile content (`07-interview-prep.md`, `02-behavioral-profile.md`)
  substantially overlaps with `.claude/skills/job-search/interview.md` and
  `CLAUDE.md`'s Behavioral Profile section, which are the ones `/interview`
  actually reads. **Likely candidate for deletion** unless there's a reason to
  keep it as reference material.
- **`/html-report` expects the old 14-column tracker schema** (`sector`, `channel`,
  `contact_person` columns that no longer exist). `/track` already regenerates
  the same dashboard from the current 11-column schema, so `/html-report` is
  redundant as well as broken. **Likely candidate for deletion.**

## Lower priority — features intentionally not rebuilt

From the old `/outcome` command, dropped when it was merged into `/track` (see
`DELETED_FEATURES.md`):

- **Follow-up drafting** — nudge quiet applications after ~10 days with a drafted
  follow-up message. Could be added back into `/track` as an optional step if
  the job search runs long enough for silence to become a real problem.
- **Stale-application sweep** — batch-resolve applications quiet for 60+ days to
  `no_response`. Same call: add back if the tracker starts accumulating old
  unresolved rows that clutter the dashboard.

## Ideas, not commitments

- **Automate the Markdown-to-Word step.** Right now `/apply` produces `.md` files
  that get pasted into a Word template by hand. If that becomes tedious, options
  range from a Word template with consistent heading styles (paste-and-format-once)
  to a script using the `docx` npm package (Node is already on this machine) or
  Claude's own `.docx` generation for a document produced on demand.
- **Salary benchmarking.** The old `salary_lookup.py` was never functional in
  this workspace anyway (no `salary_data.json` existed). `scoring.md` currently
  suggests manual WebSearch for salary context. Worth deciding if that's good
  enough or if a lightweight replacement is worth building.
- **Revisit `job-scraper` vs `/find` after real use.** If `/find`'s coarser dedup
  (company + role text match, vs. the old canonical hashed key) starts causing
  visible duplicate postings, that's the signal to either tighten `/find`'s
  matching logic or reconsider restoring parts of the old scraper.
