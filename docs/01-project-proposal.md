# Project Proposal

## AI University Application Assistant Platform (UAA)

| Field | Detail |
|---|---|
| **Document ID** | UAA-PROP-001 |
| **Version** | 1.0 |
| **Date** | June 16, 2026 |
| **Status** | Draft for Review |
| **Prepared By** | Project Team |
| **Classification** | Internal / Stakeholder Review |

---

## Document Control

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-06-16 | Project Team | Initial proposal document |

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Proposed Solution](#3-proposed-solution)
4. [Project Objectives & Success Criteria](#4-project-objectives--success-criteria)
5. [Scope Definition](#5-scope-definition)
6. [Target Market & Users](#6-target-market--users)
7. [Value Proposition & Competitive Advantage](#7-value-proposition--competitive-advantage)
8. [Monetization Strategy](#8-monetization-strategy)
9. [Technical Approach (High Level)](#9-technical-approach-high-level)
10. [Project Deliverables](#10-project-deliverables)
11. [Implementation Roadmap](#11-implementation-roadmap)
12. [Resource Requirements](#12-resource-requirements)
13. [Risk Assessment & Mitigation](#13-risk-assessment--mitigation)
14. [Assumptions & Constraints](#14-assumptions--constraints)
15. [Approval & Sign-Off](#15-approval--sign-off)

---

## 1. Executive Summary

The **AI University Application Assistant Platform (UAA)** is a web and mobile application designed to help international students discover suitable universities, understand admission requirements, and prepare application materials using AI-assisted guidance.

International university applications are fragmented, expensive to navigate through agencies, and prone to missed deadlines or incomplete submissions. UAA centralizes discovery, requirement breakdown, document preparation, and application tracking into a single affordable platform.

The MVP will focus on a narrow, high-trust niche: **US Master's programs in Computer Science** for international applicants. This scoped launch validates whether students trust AI-driven recommendations before expanding to additional countries, fields, and degree levels.

**Requested outcome:** Approval to proceed with MVP development and pilot launch.

---

## 2. Problem Statement

### 2.1 Current Pain Points

| Pain Point | Impact |
|---|---|
| Fragmented information across university websites | Students spend 40–80+ hours researching options manually |
| Inconsistent admission requirements | Incomplete or incorrect applications lead to rejections |
| High cost of education consultancies | $500–$5,000 per applicant, inaccessible to middle-income students |
| Deadline and document tracking complexity | Missed deadlines and missing documents are common failure modes |
| Lack of personalized guidance | Generic blog content does not reflect individual academic profiles |

### 2.2 Problem Validation

- Growing volume of international student mobility (US, UK, Canada, Europe)
- High demand for affordable, self-service application tools
- Existing solutions are either too generic (ranking sites) or too expensive (agencies)

---

## 3. Proposed Solution

UAA provides a centralized platform where students:

1. **Create an academic profile** (GPA, country, budget, field, degree type)
2. **Receive categorized university matches** (Safe, Target, Ambitious)
3. **View detailed program requirements** (GPA, IELTS/TOEFL, documents, deadlines, links)
4. **Generate AI-assisted application documents** (Statement of Purpose draft)
5. **Track a personalized application checklist** per selected university

### 3.1 Core Workflow

```
Register → Build Profile → Get Matches → Explore Programs → Generate SOP → Track Checklist
```

### 3.2 Differentiation

| Feature | Ranking Sites | Agencies | UAA |
|---|---|---|---|
| Personalized matching | Limited | High | High |
| Requirement breakdown | Partial | High | High |
| AI document assistance | No | Manual | Yes |
| Application tracking | No | Yes | Yes |
| Cost | Free / ads | $500–$5,000 | $5–$15/month |
| Self-service | Yes | No | Yes |

---

## 4. Project Objectives & Success Criteria

### 4.1 Primary Objectives

| ID | Objective |
|---|---|
| OBJ-1 | Validate student trust in AI-guided university recommendations |
| OBJ-2 | Deliver accurate, structured admission requirement data for MVP niche |
| OBJ-3 | Enable end-to-end flow: profile → matches → program detail → SOP → checklist |
| OBJ-4 | Achieve usable performance (3–5 second response times for core actions) |

### 4.2 MVP Success Metrics (KPIs)

| Metric | Target (First 90 Days Post-Launch) |
|---|---|
| Registered users | 500+ |
| Profiles completed | 60% of registrations |
| Match results viewed | 70% of completed profiles |
| SOP generations | 30% of active users |
| 7-day retention | ≥ 25% |
| User trust rating (in-app survey) | ≥ 4.0 / 5.0 |

---

## 5. Scope Definition

### 5.1 In Scope (MVP)

| Module | Description |
|---|---|
| User Profile Management | GPA, country, budget, field, degree type |
| University Matching Engine | Rule-based categorization: Safe / Target / Ambitious |
| Program Detail Pages | Requirements, tuition estimate, deadline, application link |
| AI SOP Generator | Draft generation from user background and goals |
| Application Checklist | Per-university document tracking (SOP, CV, transcript, IELTS, LOR) |
| Seed Data | 50–100 verified universities (US MSc CS focus) |

### 5.2 Out of Scope (MVP)

| Item | Rationale |
|---|---|
| Visa guidance system | Regulatory complexity; defer post-MVP |
| Payment / subscription billing | Validate demand before monetization build |
| Direct application submission | Requires university partnerships |
| Real-time web scraping | Data quality and legal risk; manual seed first |
| Global all-fields coverage | Focus niche first for trust and accuracy |

### 5.3 Future Phases (Post-MVP)

- UK / Canada / Europe expansion
- Additional fields (Business, Engineering, etc.)
- CV improvement suggestions (AI)
- Premium subscription with billing
- Community-sourced data validation
- Mobile push notifications for deadlines

---

## 6. Target Market & Users

### 6.1 Primary Persona: **Amara — International MSc Applicant**

| Attribute | Detail |
|---|---|
| Age | 22–26 |
| Location | Nigeria, India, Pakistan, Bangladesh, Middle East |
| Goal | US Master's in Computer Science |
| Budget | $15,000–$35,000/year tuition |
| Pain | Overwhelmed by options; cannot afford an agency |
| Behavior | Mobile-first; researches on phone; uses WhatsApp/Telegram |

### 6.2 Secondary Personas

- **Recent graduate (BSc)** seeking first international degree
- **Working professional** pursuing career pivot via MSc
- **Budget-conscious family** supporting a single applicant

### 6.3 Geographic Focus (MVP)

| Priority | Region |
|---|---|
| P0 | United States (MSc Computer Science programs) |
| P1 | Source countries: Africa, South Asia, Middle East |
| P2 | UK, Canada (Phase 2) |

---

## 7. Value Proposition & Competitive Advantage

### 7.1 Value Proposition

> **"Enter your profile. Get trusted university matches. Prepare your application — without paying thousands for an agent."**

### 7.2 Key Benefits

- **Affordable:** $5–$15/month vs. $500–$5,000 agency fees
- **Personalized:** Matches based on GPA, budget, and field — not generic rankings
- **Actionable:** Clear requirements, deadlines, and checklists
- **AI-assisted:** SOP drafts to reduce blank-page anxiety
- **Simple:** One workflow from discovery to document prep

### 7.3 Competitive Moat (Long Term)

1. Verified, niche-first admission data
2. User trust through transparency (source attribution)
3. Iterative AI guidance tuned to application workflows
4. Community-validated requirement updates

---

## 8. Monetization Strategy

### 8.1 Pricing Tiers (Planned)

| Tier | Price | Features |
|---|---|---|
| **Free** | $0 | University search, limited match suggestions (top 5), basic program info |
| **Pro** | $9.99/month | Full matching, SOP generator, unlimited checklists, AI guidance |
| **Annual Pro** | $79.99/year | Same as Pro (~33% discount) |

### 8.2 Revenue Model Notes

- MVP launches **without payment integration** to reduce build scope
- Free tier validates acquisition; Pro tier validates willingness to pay
- Future: referral partnerships with test prep (IELTS/TOEFL) and remittance services

---

## 9. Technical Approach (High Level)

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Flutter App    │────▶│  Spring Boot API │────▶│   PostgreSQL    │
│  (iOS/Android/  │     │  (REST)          │     │   Database      │
│   Web)          │     └────────┬─────────┘     └─────────────────┘
└─────────────────┘              │
                                 ▼
                        ┌──────────────────┐
                        │   OpenAI API     │
                        │ (SOP generation) │
                        └──────────────────┘
```

| Layer | Technology | Rationale |
|---|---|---|
| Frontend | Flutter | Cross-platform (mobile + web) from single codebase |
| Backend | Spring Boot (Java) | Robust REST API, enterprise patterns, strong ecosystem |
| Database | PostgreSQL | Relational data model fits structured university/program data |
| AI | OpenAI API | SOP generation and match explanations |
| Data Sources | OpenAlex API + manual seed | Institution metadata + verified admission requirements |

---

## 10. Project Deliverables

| # | Deliverable | Description |
|---|---|---|
| D1 | Project Proposal | This document |
| D2 | Software Requirements Specification (SRS) | Functional & non-functional requirements |
| D3 | Software Design Specification (SDS) | Architecture, data model, API design |
| D4 | UI/UX Design Package | Wireframes, user flows, design system, HTML mockups |
| D5 | Backend MVP | Spring Boot API with matching engine and AI integration |
| D6 | Frontend MVP | Flutter app with core screens |
| D7 | Seed Database | 50–100 US MSc CS programs with verified requirements |
| D8 | Deployment | Staging + production environment |

---

## 11. Implementation Roadmap

### Phase 1 — Foundation (Week 1)

- Spring Boot project setup
- PostgreSQL schema design and migrations
- Seed 50–100 universities (US MSc CS)
- Authentication stub (email/password)

### Phase 2 — Core Backend (Week 2)

- Rule-based matching algorithm
- REST API endpoints (profile, match, program, checklist)
- OpenAI SOP integration

### Phase 3 — Frontend (Week 3)

- Flutter project setup
- Profile input, results, program detail screens
- Checklist and SOP generator UI

### Phase 4 — Polish & Launch (Week 4)

- UI refinement and error handling
- Performance testing
- Deploy MVP to staging/production
- Pilot with 20–50 beta users

---

## 12. Resource Requirements

### 12.1 Team (MVP)

| Role | Responsibility |
|---|---|
| Backend Developer | Spring Boot API, matching engine, database |
| Frontend Developer | Flutter UI/UX implementation |
| Product Owner | Requirements, data verification, user testing |
| (Optional) Data Researcher | University requirement seeding |

### 12.2 Infrastructure (Estimated Monthly)

| Service | Purpose | Est. Cost |
|---|---|---|
| Cloud hosting (API + DB) | Backend deployment | $20–$50 |
| OpenAI API | SOP generation | $10–$100 (usage-based) |
| Domain + SSL | Production URL | $15/year |
| CI/CD (GitHub Actions) | Automated builds | Free tier |

---

## 13. Risk Assessment & Mitigation

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Inaccurate university data erodes trust | High | Critical | Manual verification; source attribution; niche-first scope |
| Users don't trust AI recommendations | Medium | High | Show reasoning; Safe/Target/Ambitious labels; human-readable criteria |
| OpenAI API cost overruns | Medium | Medium | Rate limits; token caps; cache common prompts |
| Scope creep beyond MVP | High | Medium | Strict out-of-scope list; phase gates |
| Low initial user adoption | Medium | Medium | Beta community outreach; university CS groups; content marketing |
| GDPR/privacy compliance gaps | Low | High | Encrypt PII; privacy policy; minimal data collection in MVP |

---

## 14. Assumptions & Constraints

### 14.1 Assumptions

- Students will use a mobile-first web/app experience
- Rule-based matching is sufficient for MVP validation
- OpenAlex provides adequate institution metadata for seeding
- US MSc CS is a large enough niche to validate product-market fit

### 14.2 Constraints

- MVP budget: lean / bootstrap
- No payment processing in MVP
- No official university partnerships at launch
- English-only interface for MVP

---

## 15. Approval & Sign-Off

| Role | Name | Signature | Date |
|---|---|---|---|
| Project Sponsor | | | |
| Product Owner | | | |
| Technical Lead | | | |
| Stakeholder | | | |

---

**Next Steps Upon Approval:**

1. Finalize SRS and SDS documents
2. Set up repository and development environment
3. Begin Week 1 deliverables (backend + database)
4. Recruit beta testers from target demographic

---

*End of Document — UAA-PROP-001 v1.0*
