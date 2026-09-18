# AI Job Search

Rami Alkhateeb's personal job-search workspace, running on [Claude Code](https://claude.com/claude-code). Private repo, no distribution/CI machinery, no runtime dependencies beyond Claude Code itself.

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

## Prerequisites

Just [Claude Code](https://claude.com/claude-code). CVs and cover letters are plain Markdown — no LaTeX, no Python, no Node runtime required. Paste the drafted `.md` files into your own Word template before submitting.

## Structure

```
CLAUDE.md                          Candidate profile - the single source of truth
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

Three older pieces from an earlier, LaTeX/portal-scraper-based version of this
workspace are kept on disk by request, not because they're fully functional:

- **`/setup`** and **`.claude/skills/job-application-assistant/`** — the original
  profile-onboarding flow and its CV/cover-letter/interview-prep reference files.
  Still useful for the interview-prep and behavioral-profile content; its LaTeX
  CV-template sections reference `cv/main_example.tex`, which no longer exists.
- **`.claude/skills/job-scraper/`** — the original `/scrape`-style portal search.
  Depended on `.agents/` (TypeScript portal CLIs, needed `bun`), `tools/job_key.py`,
  and `/rank`/`/add-portal`, all of which were removed in this workspace's
  simplification. `/find` replaces its function with WebSearch/WebFetch only.
- **`/html-report`** — the original standalone dashboard command. `/track` now
  generates the same dashboard from the current 11-column tracker schema;
  `/html-report`'s own schema expectations predate that change.

## Notes

- `job_search_tracker.csv` is tracked and pushed (private repo only — never push it
  to a public fork or remote).
- `documents/applications/`, `company_research/`, and `reports/` are gitignored:
  personal application content, cached research, and generated dashboards stay
  local.
