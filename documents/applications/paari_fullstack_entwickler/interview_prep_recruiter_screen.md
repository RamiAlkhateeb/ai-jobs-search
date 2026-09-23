# Prep pack: Fullstack Entwickler (m/w/d), Erfurt, recruiter screen

| | |
|---|---|
| **Stage** | Recruiter screen (assumed: first call after LinkedIn outreach) |
| **Interviewer** | Samir Tahirovic. External recruiter; LinkedIn lists **Itaka Solutions** (DACH recruiting) |
| **Client** | Not named. Likely **PAARI GmbH**, Erfurt-Stotternheim. **Unconfirmed, ask him** |
| **Language** | Expect **German** (his message was in German). Prepare the pitch in German |
| **Date / format** | TBD. Fill in once scheduled |
| **Documents sent** | None yet. Run `/apply` after the call so the CV is tailored to what you learn |

---

## 0. Before the call: three decisions only you can make

1. **Salary floor.** The cap is **€65,000**. Your benchmark is **€68,000–€90,000**, so the cap sits below even your lowest figure. Decide your walk-away number *before* the call.
2. **Timeline.** Probation at HILTES ends **~2026-10-15**. Until then your notice period is **2 weeks**. After that it becomes **3 months to the end of a quarter**, so if you resign after mid-October, your earliest realistic exit is **31 March 2027**. The process speed matters a lot here. Say it plainly.
3. **Job title on paper.** CLAUDE.md is inconsistent: your *Status* says "Software Engineer at HILTES" but *Experience* says "**Senior** Software Engineer (04/2026–Present)". Pick the one that matches your contract and LinkedIn, and use only that one in the call.

---

## 1. Fit snapshot

| Posting asks | Your evidence (CLAUDE.md) | Strength |
|---|---|---|
| C#, .NET | Primary stack across every role; .NET 8–10 | Strong |
| Azure Cloud | Azure Service Bus + Functions at Tech Unicorn | Strong |
| Angular, TypeScript | Angular at Syriatel (.NET Core + Angular); Angular 17+/TS listed as secondary | Good. Your recent frontend work is Blazor/C# components, not Angular |
| REST APIs, event-driven microservices | Service Bus/Functions microservices (Tech Unicorn); 6+ services migrated to microservices (CARMA); MasterDataService (HILTES) | Strong |
| Backend services + interfaces (Schnittstellen) | SOAP integration with Dubai Police; Microsoft Graph API integration | Strong |
| NoSQL (nice to have) | MongoDB, Redis listed under tools | Moderate. Only claim the depth you actually have |
| Hardware/terminal integration (implied by "Hard- und Softwarelösungen") | None in profile | **Gap**. Use the bridge in section 3 |
| Location | 100% remote in Germany → your priority #2 | PASS |
| German | No CEFR level stated; recruiter writes in German | FLAG. B2 is likely fine but untested |
| Salary | Up to €65k vs. your €68–90k | **FLAG** |

---

## 2. Your pitch ("Erzählen Sie etwas über sich")

**Deutsch (~60 sec):**
> Ich bin Softwareentwickler mit über fünf Jahren Berufserfahrung im .NET-Umfeld, mit Schwerpunkt auf Backend, Microservices und Azure. Aktuell arbeite ich bei HILTES Software in Leer an einer Microservice-Plattform, unter anderem am MasterDataService und am Identity Service. Außerdem habe ich rund 30 wiederverwendbare UI-Komponenten gebaut, die kommerzielle DevExpress-Lizenzen im Team überflüssig gemacht haben.
> Davor war ich in Dubai bei CARMA: Dort habe ich Legacy-Dienste der Staatsanwaltschaft Dubai modernisiert und eine sichere Schnittstelle zur Dubai Police gebaut. Durch die Digitalisierung gab es 30 % weniger Vor-Ort-Termine. Bei Tech Unicorn habe ich Services mit .NET 6, Azure Service Bus und Azure Functions entwickelt und zwei Entwickler angeleitet.
> Mich reizt an dieser Stelle die Kombination aus event-driven Microservices und echten physischen Prozessen: LKW, Waagen, Terminals.

**English backup:** same structure. If you hit a word you don't know, switch to English for that one term. That's normal in German tech conversations.

---

## 3. Likely questions (recruiter-screen priority)

### a) Motivation and situation
- **"Warum wechseln Sie, nach nur ~5 Monaten bei HILTES?"** *(the most likely tough question)*
  Keep it forward-looking and honest. A frame to adapt, but use only reasons that are actually true for you:
  > „Ich bin in der Probezeit und schaue gezielt nach Rollen, die Remote-Arbeit innerhalb Deutschlands ermöglichen und stärker auf Cloud- und event-driven Architektur setzen. Diese Stelle passt genau dazu.“
  Don't criticize HILTES.
- **"Lücke 04/2025 – 04/2026?"** DSH German course at Paderborn University (2025–2026). This is a strong answer because it shows commitment to Germany.
- **"Warum dieses Unternehmen?"** See section 6.

### b) Logistics
- **Kündigungsfrist / Starttermin:** see decision #2. Suggested wording:
  > „Ich bin noch bis Mitte Oktober in der Probezeit. Bis dahin gilt eine Kündigungsfrist von zwei Wochen. Danach sind es drei Monate zum Quartalsende.“
- **Gehaltsvorstellung:** don't accept the €65k cap as final before knowing the full package. Suggested wording:
  > „Für eine Senior-.NET/Fullstack-Rolle liege ich marktüblich bei 68.000 bis [your number] €. Ist die 65.000 eine feste Obergrenze, oder gibt es je nach Erfahrung Spielraum?“
  Ask about the bAV contribution and the Weiterbildungsbudget amount; they're real money.
- **Deutschkenntnisse:** „B2, und ich verbessere mich aktiv. Ich habe gerade den DSH-Kurs an der Uni Paderborn gemacht. Im Team kann ich auf Deutsch arbeiten, bei technischen Details helfe ich mir auch mal mit Englisch.“
- **Remote / Reisen:** Leer → Erfurt is far. Ask how often on-site presence is expected (onboarding, team events).

### c) Light technical screening (recruiters usually check keywords)
- **Azure experience?** STAR #3: Service Bus + Functions, CI/CD, Graph API.
- **Event-driven?** STAR #3. Describe it concretely: services communicating via Service Bus messages instead of direct calls.
- **Angular?** Syriatel (.NET Core + Angular); Angular 17+/TypeScript in your skill set. Be honest that your most recent UI work was C#/Blazor components.
- **NoSQL?** MongoDB/Redis, but only at the depth you can defend in a technical round.

### d) The gap: hardware / terminals / weighing technology
Honest bridge (acknowledge → connect → learning path):
> „Mit Hardware-Anbindung wie Waagen oder Terminals habe ich noch nicht direkt gearbeitet. Aber ich habe viel Erfahrung mit Schnittstellen zu externen Systemen, bei denen Zuverlässigkeit kritisch ist, zum Beispiel die SOAP-Integration mit der Dubai Police, mit Audit-Logging und automatischer Fehlerbehandlung. Das Prinzip ist ähnlich: Ereignisse von außen zuverlässig verarbeiten. Das Fachliche lerne ich schnell.“

---

## 4. STAR mapping

| Posting item | STAR example (`interview.md`) |
|---|---|
| Event-driven microservices on Azure | **#3** Tech Unicorn: .NET 6 + Service Bus/Functions, mentoring |
| New services in a microservice architecture | **#2** CARMA: 6+ VB.NET services → .NET microservices; plus HILTES MasterDataService |
| Schnittstellen / integrations | **#2** Dubai Police SOAP layer (encryption, audit logging, error recovery) |
| Performant, scalable backends | **#4** Syriatel: config-driven modules, 10M+ users, −70% effort |
| "Saving resources" / pragmatism | **#1** HILTES: ~30 components replacing DevExpress licenses |

---

## 5. Consistency brief (probe-ready claims)

No CV has been sent yet, so the anchor is your LinkedIn/standard CV. Don't say anything in the call that isn't in CLAUDE.md, and be ready to go deep on:
- **"30% reduction in on-site appointments"** (CARMA): know how it was measured.
- **"70% reduction in new-module effort"** (Syriatel): know what the baseline was.
- **"~30 components replacing DevExpress"** (HILTES): which components, and how long it took.
- **"Led a team of two developers"** (Tech Unicorn): that's technical lead, not people management. Don't upgrade it.
- **Title at HILTES**: see decision #3.
- **Logistics domain**: CLAUDE.md lists "Logistics & Ports" as a domain, but no role describes logistics work. **Don't claim logistics experience unless you have a concrete example.** If you do, tell me and I'll add it to CLAUDE.md.

---

## 6. "Warum dieses Unternehmen?"

Only use this once Samir confirms the company. These are hooks for PAARI. **They come from search-result snippets; the company pages themselves couldn't be opened from this session.** Re-read paari.de before the call and phrase them as "Ich habe gesehen, dass…".
- **titan® Software-Suite**: connects scales, self check-in terminals and access control into one continuous workflow.
- **Self-service terminals (SBT Primus / Virtus) are developed and manufactured in-house** and integrated into **titan.cloud**, PAARI's own cloud.
- **LogiMAT 2026**: presented yard software and terminal solutions "aus einer Hand".

Draft answer:
> „Mich reizt, dass Software hier direkt physische Abläufe steuert: vom Self-Check-in über die Waage bis zur Ausfahrt. Event-driven Architektur ergibt da besonders viel Sinn, weil jede LKW-Bewegung ein Ereignis ist. Und dass Hardware und Software aus einer Hand kommen, heißt: kurze Wege und echter Einfluss auf das Produkt.“

---

## 7. Questions to ask Samir

1. „Um welches Unternehmen handelt es sich, und wie groß ist das Entwicklungsteam?“
2. „Ist die Stelle als Senior-Rolle gedacht? Und ist die 65.000 € eine feste Obergrenze?“
3. „Wie sieht der Bewerbungsprozess aus: wie viele Runden, gibt es einen technischen Teil, und wie ist der Zeitrahmen?“ *(important because of your notice-period window)*
4. „Welche Azure-Dienste und welche NoSQL-Datenbank werden eingesetzt?“
5. „Wie oft ist bei 100 % Remote Präsenz in Erfurt gewünscht?“
6. „Arbeitet das Team auch direkt an der Hardware-Anbindung, oder eher an Cloud und Web?“

Close with: „Gibt es noch etwas, das Sie über meinen Hintergrund wissen möchten?“

---

## 8. After the call
- `/track` to add the row (it isn't in the tracker yet), with status and Samir's answers.
- If you proceed: `/apply` with the confirmed company, to draft the tailored CV and Anschreiben (EN + einfaches Deutsch).
- Send Samir a short thank-you (2–3 sentences).
