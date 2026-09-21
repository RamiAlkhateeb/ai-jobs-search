# Deleted Features

This repo started as a fork of a public, general-purpose job-search framework built
for many users. On 2026-09-18 it was simplified to a personal workspace covering
exactly four needs: scrape jobs, score fit, draft applications, track records. This
document lists everything that existed before and was removed, so a future session
(on this machine or another) understands what's gone and why, rather than assuming
something is a bug.

**Recovery:** every commit is preserved in git history. The tag `pre-prune` marks the
last commit before deletion started. `git show pre-prune:<path>` prints any deleted
file's content without checking it out; `git checkout pre-prune -- <path>` restores
it into the working tree.

## Slash commands deleted

| Command | What it did | Why removed |
|---|---|---|
| `/reset` | Wiped candidate profile data for a fresh start | Not needed for an established, working profile |
| `/expand` | Mined documents/online presence for extra competencies | Outside the four core needs |
| `/add-template` | Registered a custom CV/cover-letter LaTeX or Typst template | LaTeX pipeline removed entirely |
| `/add-portal` | Generated a new job-portal search skill (TypeScript CLI) | Portal-CLI scraping removed; `/find` uses WebSearch/WebFetch instead |
| `/gmail-sync` | Read Gmail to auto-update application statuses | Needed an MCP connector never authorized in this workspace |
| `/notion-sync` | Pushed ranked jobs/applications to a Notion database | Outside the four core needs |
| `/rank` | Batch-scored scraped jobs into a ranked shortlist | Merged into `/find`, which now scores as it searches |
| `/outcome` | Recorded application status changes and archived submitted drafts | Merged into `/track`, which does the same plus the dashboard |
| `/setup` | Profile onboarding: read documents, populate profile skill files | Wrote facts into files (`01-candidate-profile.md`, etc.) that duplicated `CLAUDE.md`, recreating the multi-file drift problem `CLAUDE.md`-as-single-source was built to prevent. Its CV-generation step also targeted `cv/main_example.tex`, which no longer exists. See "What replaces it" below. |

`/setup` also had two sub-features worth naming specifically, since they had no
replacement built: its **follow-up-drafting branch** (nudge quiet applications after
10 days, from the old `/outcome`) and its **stale-application sweep** (batch-resolve
60+ day silence). Neither survived into `/track`. See `NEXT_STEPS.md`.

## What replaces `/setup`

If the profile ever needs bulk re-onboarding again (a full CV rewrite, a big set of
new documents to fold in), there's no dedicated command for it now — the direct
approach is: read the new source material, then edit `CLAUDE.md` directly (by hand,
or by asking Claude to do it in conversation), the same way every fact update during
this simplification happened. `01-candidate-profile.md` and the other numbered
skill files under `job-application-assistant/` should **not** be used as an update
target — they're orphaned (see below) and writing to them recreates exactly the
duplication bug this simplification fixed.

## Skills deleted

| Skill | What it did | Why removed |
|---|---|---|
| `upskill` | Compared tracked postings against the profile to find skill gaps and build a learning plan | Outside the four core needs |
| `job-application-assistant` | The original profile/CV/cover-letter/interview-prep reference files (`01`-`09` numbered files) | Kept alive briefly after `/setup` was deleted, since nothing else called it - but its `SKILL.md` description auto-triggers on nearly the same keywords as the active `job-search` skill ("CV", "cover letter", "job posting", "interview prep"), risking Claude loading its stale LaTeX-era guidance (it still referenced the deleted `cv/main_example.tex`) from a plain conversational mention instead of the real workflow. Deleted rather than just left orphaned. |
| `job-scraper` | The original `/scrape`-style portal search | Same auto-trigger collision risk ("job search", "find jobs" overlap with `job-search`/`/find`), on top of already being non-functional - it depended on `.agents/` (6 TypeScript portal-CLI scrapers, needed `bun`, never installed here) and `tools/job_key.py` (deleted with `tools/`). `/find` replaces its search function with WebSearch/WebFetch. |

## Infrastructure deleted

| What | Why |
|---|---|
| `.agents/` — 6 TypeScript portal-CLI scrapers (LinkedIn, freehire, and 4 Danish job boards) | Needed `bun`, never installed on this machine. 4 of 6 were Danish-market demos, irrelevant to a German job search. `/find`'s WebSearch/WebFetch approach replaces their function without a runtime dependency. |
| `tools/` — 11 Python scripts (`verify_pdf.py`, `verify_layout.py`, `rank_state.py`, `job_key.py`, `salary_lookup.py` helper scripts, CI-only linting/security tools) | No Python installed on this machine — these were already dead code before deletion. `verify_pdf.py`/`verify_layout.py` also only made sense for the now-deleted LaTeX/PDF pipeline. |
| `salary_lookup.py` (root) | Never functional in this workspace — its `salary_data.json` input file was never created. |
| `tests/` — 422 pytest tests | Tested a framework meant for distribution to many users; not meaningful for a single personal workspace with no CI. |
| `.github/` — CI workflows, issue/PR templates, upstream-sync tooling | No CI needed for a personal repo with one contributor. |
| `CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`, `SETUP.md`, `AGENTS.md` | Distribution/open-source-maintenance docs, not relevant to a private personal workspace. |
| `templates/` (stub for `/add-template`), `upskill/` (state dir), `job_scraper/` (old `seen_jobs.json` state dir), `assets/` (README mascot image) | Supported deleted features or the old README. |
| `.claude/agents/gemini-research-expert.md` | Unused subagent definition. |
| Entire LaTeX pipeline: `cv/main_example.tex`, `cover_letters/cover_example.tex`, `cover_letters/cover.cls`, `cover_letters/OpenFonts/` (1.7 MB of bundled fonts), plus the two application-specific `.tex` drafts that existed at the time (converted to Markdown first, see git history) | This machine has no LaTeX distribution (`lualatex`/`xelatex` not installed) — the whole pipeline was non-functional here. CVs and cover letters are now plain Markdown, pasted into Word by hand. |

## Format/schema changes (not deletions, but breaking)

- **Tracker CSV schema** shrank from 14 columns (`date,company,sector,role,role_type,
  channel,status,contact_person,fit_rating,notes,cv_file,cover_letter_file,source,
  deadline`) to 11 (`date,company,role,location,status,fit_score,source,deadline,
  notes,cv_file,cover_letter_file`). Dropped: `sector`, `role_type`, `channel`,
  `contact_person`. `fit_rating` renamed `fit_score`. This is why `/html-report`
  (the one remaining kept-but-stale command — see `README.md`'s Legacy section)
  can't run correctly against the current tracker — it expects the old columns.
- **Dedup mechanism** changed from a separate `job_scraper/seen_jobs.json` state
  file (keyed by a canonical hash) to the tracker CSV itself (matched on company +
  role text). Coarser — a differently-phrased title for the same role can slip
  through — but it means one file is both the record and the dedup store.
- **CV/cover-letter output format** went through two changes. First (2026-09-18):
  LaTeX/PDF → Markdown, pasted into Word by hand (`cv/main_<company>_<role>.tex` →
  `cv/<company>_<role>.md`). Second (2026-09-21): Markdown → rendered `.docx` files
  produced directly by `tools/docx/render.js` (`cv/<company>_<role>.md` →
  `cv/<company>_<role>.docx`), so no manual paste-into-Word step remains. Both
  changes kept the same filename slug convention (matching the archive folder,
  see `apply.md`'s naming rule) - only the extension changed.
- **Archived draft filenames** in `documents/applications/<company>_<role>/` went
  through the same two changes: `cv_draft.tex`/`cover_letter.tex` → `cv_draft.md`/
  `cover_letter.md` → `cv_draft.docx`/`cover_letter.docx`.
- **The three `.md` CV/cover-letter drafts written during the Markdown era**
  (`jsp_international_software_engineer`, `carat_senior_developer_csharp_fullstack`,
  `chargecloud_fullstack_engineer` - the last one incomplete, superseded mid-review
  by real `.docx` materials from a separate Claude web session) were **not**
  retroactively converted to `.docx` when this second migration happened. They
  still exist as `.md` files in `cv/`/`cover_letters/` and are stale relative to
  the current output format. See `NEXT_STEPS.md`.
