# /interview - Prepare for a Tracked Interview

Builds a stage-specific prep pack from a tracked application's archive and the
STAR examples in `.claude/skills/job-search/interview.md`. `/apply` optimizes what
the company reads; `/interview` optimizes what the company hears — everything
prepared here must stay consistent with what the submitted CV and cover letter
claim.

## Step 0: Parse Input

`$ARGUMENTS` may be a company name (optionally with a role), e.g. `/interview acme`.

- **With an argument:** match against `job_search_tracker.csv` (case-insensitive,
  company then role). One match → proceed. Several → list and ask. None → suggest
  `/track <company>` first, or accept posting/role details directly to prep anyway.
- **Without an argument:** list rows with status `interview` or `offer` (recently
  `applied` also qualifies) and ask which. `found`/`skipped`/`drafted` never
  qualify — nothing was submitted yet.

## Step 1: Load Context

1. **Archive** at `documents/applications/<company>_<role>/` (same normalization as
   `/apply`): `job_posting.md`, the archived `cv_draft.docx`/`cover_letter.docx` —
   what the interviewer actually read — and `outcome.md` for the stage reached and any
   feedback from earlier rounds.
2. **Fallbacks** if the application predates `/apply`: posting via `WebFetch` on the
   tracker's `source` (escalate per `SKILL.md` on a 403), or ask him to paste it.
3. Ask what this interview is: stage, date, format, interviewer name(s)/title(s) if
   known — skip anything `outcome.md` already records.
4. Read `.claude/skills/job-search/interview.md` and `CLAUDE.md` once.

## Step 2: Research (Interview-Focused)

Check `company_research/<slug>.json` first (per `scoring.md`'s cache rules); if
stale or missing, research fresh and write it back. Add: an **interviewer angle**
if names are known (hiring manager probes fit/motivation, senior engineer probes
depth, HR probes the timeline — public information only), and 2-3 verified
**conversation hooks** (a recent launch, a stated priority).

**Verify before using** — every company claim in the pack must be independently
confirmed via WebFetch/WebSearch, same rule as a cover letter. An unverified "fact"
stated confidently in an interview is worse than none.

## Step 3: Build the Prep Pack

1. **Likely questions**, in priority order: recorded feedback from earlier stages →
   the fit evaluation's gaps (prepare an honest bridge: acknowledge, connect
   adjacent experience, show the learning path — never invent experience) → the
   posting's stated requirements → the stage type (phone screens: motivation/
   timeline; technical: the posting's stack; final: values/salary/reservations).
2. **STAR mapping** — match `interview.md`'s examples via their "Use for" tags. For
   questions none cover, draft a new STAR answer grounded strictly in CLAUDE.md.
3. **Consistency brief** — the specific claims the submitted CV/cover letter make
   that are most likely to get probed. No claim in the room that isn't on the
   paper, and every claim on the paper must hold up in depth.
4. **Tough questions, customized** — from `interview.md`'s list, with the
   "why this company" answer built from Step 2's verified hooks.
5. **Questions to ask** — 4-6 from `interview.md`, matched to the stage. Drop any
   the research already answers publicly.
6. **Logistics** — format tips, date, interviewer names as a header.

Save as `documents/applications/<company>_<role>/interview_prep_<stage>.md` (one
file per stage — earlier packs stay as history). Present it in chat too.

## Step 4: Offer a Mock Interview

If he wants to practice, roleplay in this conversation per `interview.md`'s roleplay
mode: warm-up, role-specific technical questions, 1-2 behavioral questions tied to
the posting, one tough question. Give brief feedback after each answer and name
which STAR example would have fit better. Calibrate tone against CLAUDE.md's
Behavioral Profile — coach toward his natural register, not a generic ideal.

## Step 5: Close

> Good luck. Run `/track <company>` after the interview to log the stage and any
> feedback — it sharpens prep for the next round.

---

## Important Rules

1. **Consistency with submitted documents** — prep never contradicts or exceeds what was actually sent.
2. **Honesty on gaps** — bridge answers only, never invented experience.
3. **Verified research only** for anything in the pack.
4. **Write only to the archive folder — with one exception.** If prep surfaces a new fact (a recalled metric, a scope correction), write it into **CLAUDE.md** too, not just the prep pack. A fact recorded only in prep material reads as unsupported to a later drafting session and gets stripped from future CVs as a fabrication.
