# Hindsight

Strategic intelligence for proactive agency thinking. Frontend prototype — no backend, live data or AI integration yet.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Structure

```
src/
  main.jsx, App.jsx, router.jsx   Entry, router provider, route table
  styles/
    tokens.css                    Design tokens (color, type, space, radii, layers)
    base.css                      Reset and element defaults
  components/
    ui/                           Design-system primitives (Card, SectionHeader, Eyebrow,
                                  Status tags, Stat, SourceLine, Callout, Button, Dropdown…)
    layout/                       App shell: Sidebar, TopBar, ClientSelector, UserProfile
    explore/                      Overview composites: ExecutiveBrief, ModuleSlot, RadarSlot, SummaryCard
    intel/                        Intelligence primitives: Finding, Evidence, Interpretation,
                                  QuestionList, ModuleIntro/ExecutiveSummary/ModuleSection
    charts/                       ChartFrame (with table view), ColumnChart, DivergingBars, MeterList
  modules/
    registry.js                   The eight modules — drives nav, routes, overview (lazy components)
    business-pulse/               01 — module + overview Summary
    competitive-intelligence/     02 — module, ActivityBoard, CampaignTile, Summary
    cultural-consumer-intelligence/ 03 — module + Summary
    macro-environment/            04 — exposure map, sourcing exposure, Summary
    signal-radar/                 05 — exactly three signals, selection matrix, Summary
    strategic-swot/               06 — evidence-linked SWOT, tensions, Summary
    agency-opportunities/         07 — opportunity board, trigger → response trail, Summary
  pages/
    explore/                      Overview + module pages (01–07)
    apply/                        Contextualize My Brief (08)
    DesignSystem.jsx              Living token/pattern reference
  context/, hooks/                Workspace state (active client from URL, reporting period)
  data/
    clients.js                    Built-in client profiles (Nike), user
    time.js                       AS_OF date, reporting periods as real date ranges
    schema.js                     JSDoc types and label vocabularies for the three layers
    repository.js                 The only reader of intelligence; integrity check in dev
    nike/                         sources · findings · datasets · interpretations · profile
                                  relationships (cross-module links) · synthesis (modules 05–07)
```

## Data architecture

Intelligence is stored in three layers that are never mixed:

1. **Sources** (`nike/sources.js`) — the public documents themselves: publisher, URL,
   published and retrieved dates, verification (primary/secondary), access, excerpt.
2. **Findings** (`nike/findings.js`, `nike/datasets.js`) — observed facts, each citing
   source IDs with an evidence status (`verified-primary`, `verified-secondary`,
   `reported`) and a confidence level. Figures are as reported; `null` means not captured.
3. **Interpretations** (`nike/interpretations.js`) — strategic readings that reference
   finding IDs and are labelled `Interpretation · illustrative` wherever they render.

4. **Relationships** (`nike/relationships.js`) — links between findings in different
   modules, each with a type (explains, compounds, corroborates, complicates, puts in
   context) and a rationale. Shown on findings as “Connected intelligence”, labelled
   as interpretation. Add a link only when the rationale is defensible.
5. **Synthesis** (`nike/synthesis.js`) — macro readings, the three radar signals
   (observed vs hypothesis), SWOT points and tensions, and agency opportunities
   (evidence-backed vs hypothesis). Every item references finding ids.

Cross-module links use `FindingLink`, which opens the finding in its own module and
scrolls to it (`HashScroll`), so any interpretation can be traced back to evidence.

Components read through `data/repository.js` only, so the static workspace can later be
replaced by an API without touching module code. In development the repository
validates that every source, finding, relationship, signal, SWOT point and
opportunity reference resolves, that the radar holds exactly three signals, and that
every SWOT point and opportunity has supporting evidence. Problems warn in the console.

Competitor activity status per period: *new* if a dated finding falls in the period;
*none* only if the competitor's newsroom review (`coverage` in `nike/profile.js`) spans
the whole period; otherwise *insufficient information*. Missing data is never read as
inactivity.

Styling: CSS custom properties for tokens + one CSS Module per component. Components never hard-code values.

## Routes

| Path | View |
| --- | --- |
| `/clients/:clientId/explore` | Explore overview |
| `/clients/:clientId/explore/:moduleId` | Modules 01–07 |
| `/clients/:clientId/apply/contextualize-brief` | Module 08 |
| `/clients/:clientId/design-system` | Design system (also via the profile menu) |
| `/clients/:clientId/admin` | Admin dashboard (profile menu → Admin Dashboard) |
| `/clients/:clientId/admin/onboarding` | Add New Client wizard (profile menu → Add New Client) |
| `/clients/:clientId/admin/research/:jobId` | Simulated research progress, then completion summary |

Admin routes sit inside the client shell so the navigation frame stays; their content
is not scoped to the active client.

## Admin & client onboarding (frontend prototype)

No backend: research is **simulated** and onboarded clients live for the browser session.

- `src/data/admin/` — `options.js` (categories, history, geographies, competitor types,
  industries, the nine research stages), `competitorSuggestions.js` (static simulated
  discovery), `seed.js` (Supabase-shaped tables: `clients`, `competitors`,
  `researchConfigs`, `researchJobs`, `researchSummaries`, `repositories`; Nike is the one
  seed row), `draft.js` (onboarding draft, kept apart from client records),
  `simulation.js` (pure: ids, validation, progress from timestamps, completion summary,
  demo repository), `selectors.js` (read helpers, workspace client shape).
- `src/context/AdminStoreProvider.jsx` — reducer over those tables, persisted to
  `sessionStorage` (`hindsight.admin.v1`), wraps the router. A timer finishes each running
  job when its simulated duration (~20 s) elapses, wherever the admin is.
- Only clients whose repository is `ready` appear in the client selector. Onboarded clients
  have `kind: 'demo'`: `intelligence` stays `null` (every module keeps its absence state) and
  the workspace context carries a `repository` descriptor shown on the overview.
- Completion figures are rule-based illustrations computed from the configuration and are
  labelled as such everywhere they appear.

## Building a module

1. Create `src/modules/<module-id>/` with a default-exported module component and a
   default-exported `Summary` (each receives `{ module }`).
2. In `modules/registry.js`, set `intro`, `component: lazy(() => import(...))` and
   `summary: lazy(...)`. The module page and overview pick them up automatically;
   clients without compiled intelligence keep the placeholder/absence states.
3. Add findings and interpretations for the module to the client's data folder, and
   any accessors to `repository.js`.

Follow the cross-product rules from the brief: every finding carries a `SourceLine`
(source · date · confidence), competitors carry an explicit `ActivityStatus`, and
absence is always stated, never left as an empty panel.

Nike intelligence cites public sources retrieved 21 Dec 2026; interpretations are
illustrative. Clients onboarded through the admin flow are demonstration workspaces:
their research is simulated and they contain no findings.
# hindsight
