# AI University Application Assistant Platform (UAA)

A centralized AI-powered platform that helps international students discover suitable universities, understand admission requirements, and prepare application materials.

## MVP Focus

**US Master's in Computer Science** — validating student trust in AI-guided recommendations before expanding globally.

## Documentation

| Document | ID | Markdown | PDF Download |
|---|---|---|---|
| Project Proposal | UAA-PROP-001 | [View](docs/01-project-proposal.md) | [Download PDF](docs/pdf/UAA-Project-Proposal.pdf) |
| Software Requirements Specification | UAA-SRS-001 | [View](docs/02-software-requirements-specification.md) | [Download PDF](docs/pdf/UAA-Software-Requirements-Specification.pdf) |
| Software Design Specification | UAA-SDS-001 | [View](docs/03-software-design-specification.md) | [Download PDF](docs/pdf/UAA-Software-Design-Specification.pdf) |
| UI/UX Design | UAA-UX-001 | [View](docs/04-ui-ux-design.md) | [Download PDF](docs/pdf/UAA-UI-UX-Design.pdf) |
| MVP UI Screens (Mockup) | UAA-UX-001 | [Interactive HTML](design/mockups/index.html) | [Download PDF](docs/pdf/UAA-MVP-UI-Mockup.pdf) |

All PDFs are in [`docs/pdf/`](docs/pdf/).

## Interactive Mockup

Open [`design/mockups/index.html`](design/mockups/index.html) in a browser to click through the MVP screens:

- Welcome / Landing
- Profile Setup
- Match Results (Safe / Target / Ambitious)
- Program Detail
- SOP Generator
- Application Checklist
- Dashboard

## Tech Stack (Planned)

| Layer | Technology |
|---|---|
| Frontend | Flutter (iOS, Android, Web) |
| Backend | Spring Boot (Java 17+) |
| Database | PostgreSQL 15+ |
| AI | OpenAI API (SOP generation) |

## Core Workflow

```
Register → Build Profile → Get Matches → Explore Programs → Generate SOP → Track Checklist
```

## Regenerate PDFs

```bash
npm install
npm run pdf:docs      # Proposal, SRS, SDS, UI/UX
npm run pdf:mockup    # MVP screen mockup PDF
npm run pdf:all       # All of the above
```

## Getting Started (Development)

Documentation is complete. To begin implementation:

1. Review the [SRS](docs/02-software-requirements-specification.md) and [SDS](docs/03-software-design-specification.md)
2. Set up Spring Boot backend with PostgreSQL schema (see SDS §3)
3. Seed 50–100 US MSc CS programs
4. Build Flutter UI following the [UI/UX spec](docs/04-ui-ux-design.md)

## License

TBD
