# AI University Application Assistant Platform (UAA)

A centralized AI-powered platform that helps international students discover suitable universities, understand admission requirements, and prepare application materials.

## MVP Focus

**US Master's in Computer Science** — validating student trust in AI-guided recommendations before expanding globally.

## Documentation

| Document | ID | Description |
|---|---|---|
| [Project Proposal](docs/01-project-proposal.md) | UAA-PROP-001 | Business case, scope, roadmap, risks |
| [Software Requirements Specification](docs/02-software-requirements-specification.md) | UAA-SRS-001 | Functional & non-functional requirements (IEEE 830) |
| [Software Design Specification](docs/03-software-design-specification.md) | UAA-SDS-001 | Architecture, database, API, matching algorithm |
| [UI/UX Design](docs/04-ui-ux-design.md) | UAA-UX-001 | Wireframes, design system, screen specs |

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

## Getting Started (Development)

Documentation is complete. To begin implementation:

1. Review the [SRS](docs/02-software-requirements-specification.md) and [SDS](docs/03-software-design-specification.md)
2. Set up Spring Boot backend with PostgreSQL schema (see SDS §3)
3. Seed 50–100 US MSc CS programs
4. Build Flutter UI following the [UI/UX spec](docs/04-ui-ux-design.md)

## License

TBD
