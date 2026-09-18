# Saved Search Queries

`/find` runs these via `WebSearch`/`WebFetch` — no portal CLIs, no installed
scrapers. Queries are prepared in English and German for the German/international
European tech market.

## Search sites
- **stepstone.de** — Germany's leading professional job board
- **linkedin.com/jobs** — filter Germany / Remote / Düsseldorf / NRW
- **de.indeed.com** — general job listings in Germany
- Company career pages directly, via `site:` filters, for known target companies

## Query categories

### Priority 1: Senior .NET / Backend Engineering
```
site:linkedin.com/jobs "Senior .NET Developer" "Remote" Germany
site:linkedin.com/jobs "Senior .NET Developer" Düsseldorf
site:linkedin.com/jobs "Senior Backend Engineer" ".NET" "100% Remote"
site:stepstone.de "Senior .NET Entwickler" Remote
site:stepstone.de "Senior .NET Entwickler" Düsseldorf
site:stepstone.de "Senior C# Entwickler" "100% Remote" OR "Homeoffice"
site:stepstone.de "Senior .NET Backend Entwickler" NRW
site:de.indeed.com "Senior Softwareentwickler .NET" Düsseldorf
```

### Priority 2: Cloud Architecture & Azure Microservices
```
site:linkedin.com/jobs "Cloud Engineer" "Azure" ".NET" "Remote" Germany
site:linkedin.com/jobs "Software Architect" ".NET" "Microservices" Germany
site:stepstone.de "Azure Cloud Software Engineer" Remote
site:stepstone.de "Software Architekt" ".NET" "Azure" "100% Remote"
site:stepstone.de "Cloud Backend Entwickler" "Microservices" Homeoffice
```

### Priority 3: Tech Lead & Engineering Leadership
```
site:linkedin.com/jobs "Tech Lead" ".NET" "Remote" Germany
site:linkedin.com/jobs "Lead Software Engineer" "C#" Germany
site:stepstone.de "Lead Developer" ".NET" Remote
site:stepstone.de "Team Lead Software Development" ".NET" Remote
site:stepstone.de "Technischer Lead" "Softwareentwicklung" C#
```

### Priority 4: Full Stack & Modern Platform Engineering
```
site:linkedin.com/jobs "Senior Full Stack Engineer" ".NET" "Angular" Germany
site:stepstone.de "Full Stack Developer" ".NET" "TypeScript" Remote
site:stepstone.de "Fullstack Entwickler" ".NET" "Angular" NRW
site:de.indeed.com "Senior Full Stack Entwickler" C#
```

Default: run Priority 1-3. "broad" runs all four categories.

## Location filter

Current base: Leer, Germany. Priority order:
1. Onsite/Hybrid in the **Düsseldorf area** — open to relocating: ideal, top priority
2. 100% Remote within Germany: ideal, no relocation needed
3. English-speaking companies in Germany, any location: acceptable
4. International companies/startups, remote: acceptable, wider net
5. On-site outside Germany, or on-site with no path to Düsseldorf/remote: excluded

## Language filter

Working languages: Arabic (native), English (Full Professional), German (B2, not yet
C1). Apply `scoring.md`'s Language Gate — English or German ≤B2 passes; explicit
German C1+ is excluded; an ambiguous bar with no CEFR level ("fluent German") is
flagged for his judgment, not auto-rejected.

## Date filter

Only include postings within the last 14 days, or with a still-open application
deadline. Unknown → flag as "date unknown", don't guess.

## Dedup

`/find` writes every surfaced posting into `job_search_tracker.csv` as `found`;
anything he passes on becomes `skipped`. Before presenting a new result, check
whether company + role (+ location) already has a row — if so, skip it silently.
This is a coarser check than a hashed key (a differently-phrased title for the same
role can slip through), but it means one file is both the record and the dedup
store.
