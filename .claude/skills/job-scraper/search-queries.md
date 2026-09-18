# Search Queries for Job Scraper

## Installed portal CLIs (primary for `/scrape`)

`/scrape` discovers every portal skill under `.agents/skills/*/SKILL.md` and runs its CLI first. Shipped country-agnostic CLIs include `linkedin-search` and `freehire-search`; Danish demos and any skill you add with `/add-portal` are included the same way. You do **not** need a matching `site:` line below for those CLIs to run.

The `site:` query templates in this file are the **WebSearch fallback** — for portals without a CLI, company career pages, or when a CLI fails.

**Language scope:** Queries are prepared in both English and German to match the German and international European tech job market.

## Search Sites

Primary:
- **stepstone.de** - Germany's leading professional job board
- **linkedin.com/jobs** - LinkedIn job listings (filter: Germany / Remote / Düsseldorf / NRW); also covered by `linkedin-search` CLI
- **freehire.me** - Multi-market developer & data aggregator; covered by `freehire-search` CLI
- **de.indeed.com** - General job listings in Germany

Secondary (company career pages via Google):
- Direct Google searches with `site:` filters for known target companies and scale-ups across Germany.

## Query Categories

### Priority 1: Senior .NET / Backend Engineering

These match your core engineering strength and primary career direction.

**English:**
```
site:linkedin.com/jobs "Senior .NET Developer" "Remote" Germany
site:linkedin.com/jobs "Senior .NET Developer" Germany
site:linkedin.com/jobs "Senior Backend Engineer" ".NET" "100% Remote"
site:linkedin.com/jobs "Senior Backend Engineer" ".NET" Germany
site:stepstone.de "Senior .NET Entwickler" Remote
site:stepstone.de "Senior .NET Entwickler" Düsseldorf
site:linkedin.com/jobs "Senior .NET Developer" Düsseldorf
site:stepstone.de "C# Backend Developer" Remote
```

**German:**
```
site:stepstone.de "Senior C# Entwickler" "100% Remote" OR "Homeoffice"
site:stepstone.de "Senior .NET Backend Entwickler" "Remote" Deutschland
site:stepstone.de "Senior .NET Backend Entwickler" NRW
site:de.indeed.com "Senior Softwareentwickler .NET" Düsseldorf
```

### Priority 2: Cloud Architecture & Azure Microservices

Positions focusing on scalable cloud platforms, distributed systems, and modern API architectures.

**English:**
```
site:linkedin.com/jobs "Cloud Engineer" "Azure" ".NET" "Remote" Germany
site:linkedin.com/jobs "Cloud Engineer" "Azure" ".NET" Germany
site:linkedin.com/jobs "Software Architect" ".NET" "Microservices" "Remote"
site:linkedin.com/jobs "Software Architect" ".NET" "Microservices" Germany
site:stepstone.de "Azure Cloud Software Engineer" Remote
```

**German:**
```
site:stepstone.de "Software Architekt" ".NET" "Azure" "100% Remote"
site:stepstone.de "Software Architekt" ".NET" "Azure" Remote
site:stepstone.de "Cloud Backend Entwickler" "Microservices" Homeoffice
```

### Priority 3: Tech Lead & Engineering Leadership

Senior roles bridging hands-on technical architecture with team mentoring and agile execution.

**English:**
```
site:linkedin.com/jobs "Tech Lead" ".NET" "Remote" Germany
site:linkedin.com/jobs "Tech Lead" ".NET" Germany
site:linkedin.com/jobs "Lead Software Engineer" "C#" Germany
site:stepstone.de "Lead Developer" ".NET" Remote
```

**German:**
```
site:stepstone.de "Team Lead Software Development" ".NET" Remote
site:stepstone.de "Technischer Lead" "Softwareentwicklung" C#
```

### Priority 4: Full Stack & Modern Platform Engineering

Broader net encompassing end-to-end platform development (.NET backend with Angular/React frontends).

**English:**
```
site:linkedin.com/jobs "Senior Full Stack Engineer" ".NET" "Angular" Germany
site:stepstone.de "Full Stack Developer" ".NET" "TypeScript" Remote
```

**German:**
```
site:stepstone.de "Fullstack Entwickler" ".NET" "Angular" NRW
site:de.indeed.com "Senior Full Stack Entwickler" C#
```

## Location Filter

Current base: Leer, Germany. Priority order (supersedes remote-first default):
1. **Onsite/Hybrid in the Düsseldorf area**: Ideal (top priority) — open to relocating from Leer for the right role
2. **100% Remote (within Germany)**: Ideal (no relocation needed)
3. **English-speaking companies in Germany (any location)**: Acceptable (secondary)
4. **International companies/startups (remote)**: Acceptable (secondary / wider net)
- **On-site outside Germany, or on-site in Germany with no viable path to the Düsseldorf area or remote work**: FAIL (Too far / relocation required)

## Language Filter

Your working languages:
- **Arabic**: Native
- **English**: Full Professional
- **German**: B2 (actively improving, not yet C1)

Apply `04-job-evaluation.md`'s Language Gate, with this candidate-specific override:
- Roles requiring English, or German at B2 or below (or unspecified level): **PASS**
- Roles explicitly requiring German at C1 or above: **FAIL** (deal-breaker — do not flag-and-proceed)
- Roles with an ambiguous German bar and no CEFR level stated (e.g. "fluent German", "verhandlungssicher"): **FLAG** for my judgment, not auto-reject
- Roles requiring languages outside Arabic, English, or German: **FAIL**

## Date Filter

Only include jobs posted within the last 14 days, or with an active application deadline. If unknown, flag as "date unknown".

