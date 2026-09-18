# AI Job Search

Rami Alkhateeb's personal job-search workspace, running on [Claude Code](https://claude.com/claude-code). Private repo, no distribution/CI machinery, no runtime dependencies beyond Claude Code itself.

Started as a fork of a public job-search framework, then simplified from ~30,700 lines to ~4,400. See [`DELETED_FEATURES.md`](DELETED_FEATURES.md) for what was cut and why, and [`NEXT_STEPS.md`](NEXT_STEPS.md) for open items and ideas.

## Continuing on a new machine

This repo is the whole setup — clone it and go, nothing to install:

```bash
git clone https://github.com/RamiAlkhateeb/ai-jobs-search.git
cd ai-jobs-search
```

Open the folder in [Claude Code](https://claude.com/claude-code) and start with any of the four commands below. `CLAUDE.md` already has the full candidate profile — there is no setup step. No Python, no Node, no LaTeX distribution needed; CVs and cover letters are plain Markdown files pasted into Word by hand.

## Workflow

```
/find              /apply <url>              /track <company>
  |                     |                          |
  v                     v                          v
Search postings    Evaluate fit              Update status
(WebSearch/         Draft CV + cover letter   (applied/interview/
WebFetch)           (Markdown)                 offer/hired/rejected)
  |                     |                          |
  v                     v                          v
Score + record      Reviewer agent            Regenerate dashboard
in tracker CSV       critiques + revises       (reports/*.html)
```

`/interview <company>` builds a stage-specific prep pack from a tracked application's archive once an interview is scheduled.

All four commands read `CLAUDE.md` as the single source of truth for the candidate profile, and `.claude/skills/job-search/` for writing style, scoring, saved searches, and STAR examples.

### `/find` — search for postings

```
/find                 # runs the top 3 saved-query priority categories
/find cloud           # focuses on a specific saved-query category
/find broad           # runs all saved-query categories
```

Searches via `WebSearch`/`WebFetch` using the queries in `.claude/skills/job-search/searches.md`, scores each result against `.claude/skills/job-search/scoring.md`, skips anything already in `job_search_tracker.csv` (matched on company + role), and writes every new result to the tracker as `found`. Presents a ranked table and asks which one(s) to look at further.

### `/apply` — evaluate and draft

```
/apply <job posting URL>
/apply                # then paste the posting text directly
```

Runs the full fit evaluation, asks for a go/no-go, then drafts `cv/<company>_<role>.md` and `cover_letters/<company>_<role>.md`. A second Claude agent reviews both against `CLAUDE.md` and the posting before a final revision pass. Updates the tracker row to `drafted` and archives the posting text under `documents/applications/<company>_<role>/job_posting.md`.

**After drafting:** open the two `.md` files, paste the content into your own Word template, review, then submit. Nothing here produces a `.docx` or `.pdf` automatically.

### `/track` — record what happened and see the dashboard

```
/track                    # lists open applications, asks which to update
/track acme                # updates a specific application
/track dashboard           # just regenerates the HTML dashboard
```

Walks through what happened (interview scheduled, offer, rejection, etc.), updates the tracker row and the per-application `outcome.md`, then regenerates `reports/application-dashboard.html`.

### Using the dashboard

`reports/application-dashboard.html` is a single self-contained file — no server needed. After `/track` regenerates it, just open it in any browser (double-click it, or drag it into a browser window). It shows:

- Stat cards per status (found, drafted, applied, interview, offer, hired, rejected/no-response)
- A status breakdown chart and an application funnel (applied → interview → offer → hired)
- A filterable, sortable table of every tracked application

It's regenerated fresh each time `/track` runs (or on demand with `/track dashboard`) — it never accumulates or needs manual editing. The file itself is gitignored (`reports/`), so it stays local; re-run `/track dashboard` after cloning on a new machine to get a fresh copy.

### `/interview` — prepare for a scheduled interview

```
/interview acme
```

Only works on applications already in the tracker with status `interview` or `offer`. Builds a prep pack (likely questions, STAR examples, tough-question answers, questions to ask) from the application's archive and `.claude/skills/job-search/interview.md`, and can run a mock interview in the same conversation.

## Prerequisites

Just [Claude Code](https://claude.com/claude-code). CVs and cover letters are plain Markdown — no LaTeX, no Python, no Node runtime required.

## Structure

```
CLAUDE.md                          Candidate profile - the single source of truth
DELETED_FEATURES.md                What existed in the original framework and was cut
NEXT_STEPS.md                      Open items, known gaps, ideas for later
.claude/commands/
  find.md                          Search + score + shortlist
  apply.md                         Evaluate + draft + record
  track.md                         Status updates + HTML dashboard
  interview.md                     Interview prep pack
.claude/skills/job-search/         Writing style, CV/letter structure, scoring rubric,
                                    saved search queries, STAR examples
job_search_tracker.csv             Application record and dedup store
cv/, cover_letters/                Drafted Markdown outputs
documents/                         Source documents + per-application archive (gitignored)
company_research/                  Cached company research (gitignored)
reports/                           Generated HTML dashboard (gitignored)
```

## Legacy (kept, partially stale)

One older piece from an earlier, LaTeX/portal-scraper-based version of this workspace is kept on disk by request, not because it's fully functional:

- **`/html-report`** — the original standalone dashboard command. `/track` now generates the same dashboard from the current 11-column tracker schema; `/html-report` still expects the old columns (`sector`, `channel`, `contact_person`) and will misrender against today's `job_search_tracker.csv`.

The `job-application-assistant` and `job-scraper` skills that used to sit alongside
`job-search` were deleted: both auto-triggered on nearly the same keywords as the
active `job-search` skill ("CV", "cover letter", "job search"), risking Claude
loading stale or broken guidance from a plain conversational mention rather than the
real workflow. See `DELETED_FEATURES.md`.

## Notes

- `job_search_tracker.csv` is tracked and pushed (private repo only — never push it to a public fork or remote).
- `documents/applications/`, `company_research/`, and `reports/` are gitignored: personal application content, cached research, and generated dashboards stay local to each machine. If you want application history to follow you across machines too, it needs to either be un-ignored (same privacy caveat as the tracker) or synced some other way.
