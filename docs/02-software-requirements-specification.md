# Software Requirements Specification (SRS)

## AI University Application Assistant Platform (UAA)

| Field | Detail |
|---|---|
| **Document ID** | UAA-SRS-001 |
| **Version** | 1.0 |
| **Date** | June 16, 2026 |
| **Status** | Draft |
| **Standard Reference** | IEEE Std 830-1998 (adapted) |
| **Related Documents** | UAA-PROP-001, UAA-SDS-001, UAA-UX-001 |

---

## Document Control

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-06-16 | Project Team | Initial SRS |

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Overall Description](#2-overall-description)
3. [System Features & Functional Requirements](#3-system-features--functional-requirements)
4. [External Interface Requirements](#4-external-interface-requirements)
5. [Non-Functional Requirements](#5-non-functional-requirements)
6. [Data Requirements](#6-data-requirements)
7. [Other Requirements](#7-other-requirements)
8. [Appendices](#8-appendices)

---

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification defines the functional and non-functional requirements for the **AI University Application Assistant Platform (UAA)** MVP. It serves as the authoritative reference for developers, testers, product owners, and stakeholders.

### 1.2 Scope

UAA is a cross-platform application (Flutter) backed by a REST API (Spring Boot) that helps international students:

- Create academic profiles
- Receive categorized university matches
- View program admission requirements
- Generate AI-assisted Statement of Purpose (SOP) drafts
- Manage per-university application checklists

**MVP scope:** US Master's in Computer Science programs; 50–100 seeded universities.

### 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
|---|---|
| UAA | University Application Assistant |
| SOP | Statement of Purpose |
| LOR | Letter of Recommendation |
| GPA | Grade Point Average |
| IELTS | International English Language Testing System |
| TOEFL | Test of English as a Foreign Language |
| MVP | Minimum Viable Product |
| Safe Match | University where applicant likely exceeds requirements |
| Target Match | University where applicant meets most requirements |
| Ambitious Match | Reach school where applicant is below typical admits |

### 1.4 References

| ID | Document |
|---|---|
| REF-1 | UAA-PROP-001 — Project Proposal |
| REF-2 | UAA-SDS-001 — Software Design Specification |
| REF-3 | UAA-UX-001 — UI/UX Design Document |
| REF-4 | OpenAlex API Documentation — https://docs.openalex.org |
| REF-5 | OpenAI API Documentation — https://platform.openai.com/docs |

### 1.5 Overview

Sections 2–7 describe the system context, detailed requirements, interfaces, and constraints. Section 8 contains supporting diagrams and traceability matrices.

---

## 2. Overall Description

### 2.1 Product Perspective

UAA is a standalone product consisting of:

```
┌──────────────────────────────────────────────────────────────┐
│                     UAA System Boundary                       │
│  ┌─────────────┐   ┌─────────────┐   ┌──────────────────┐  │
│  │ Flutter     │   │ Spring Boot │   │ PostgreSQL       │  │
│  │ Client App  │◀─▶│ REST API    │◀─▶│ Database         │  │
│  └─────────────┘   └──────┬──────┘   └──────────────────┘  │
│                           │                                   │
│                    ┌──────▼──────┐                           │
│                    │ OpenAI API  │                           │
│                    └─────────────┘                           │
└──────────────────────────────────────────────────────────────┘
         ▲                              ▲
         │                              │
    End User                      OpenAlex (seed data)
```

UAA does not integrate with university application portals in MVP.

### 2.2 Product Functions (Summary)

| Function | Description |
|---|---|
| F-1 | User registration and profile management |
| F-2 | University matching engine |
| F-3 | Program information display |
| F-4 | AI document generation (SOP) |
| F-5 | Application checklist management |

### 2.3 User Classes and Characteristics

| User Class | Description | Technical Skill |
|---|---|---|
| **Student (Primary)** | International applicant seeking MSc CS in US | Low–Medium; mobile-first |
| **Administrator** | Internal staff managing seed data | Medium–High |
| **Guest** | Unregistered user browsing limited info | Low |

### 2.4 Operating Environment

| Component | Environment |
|---|---|
| Client | iOS 14+, Android 8+, modern browsers (Chrome, Safari, Firefox) |
| Server | Linux (Docker), Java 17+, PostgreSQL 15+ |
| Network | HTTPS required; minimum 3G mobile connectivity |

### 2.5 Design and Implementation Constraints

| ID | Constraint |
|---|---|
| CON-1 | MVP must use Flutter for frontend |
| CON-2 | MVP must use Spring Boot for backend |
| CON-3 | MVP must use PostgreSQL for persistence |
| CON-4 | No payment gateway in MVP |
| CON-5 | English-only UI in MVP |
| CON-6 | University data limited to manually verified seed set |

### 2.6 Assumptions and Dependencies

| ID | Assumption / Dependency |
|---|---|
| ASM-1 | Users have valid email addresses for registration |
| ASM-2 | OpenAI API remains available with acceptable latency |
| ASM-3 | Seed data is verified before production launch |
| DEP-1 | OpenAlex API for institution metadata during seeding |
| DEP-2 | Cloud hosting provider for deployment |

---

## 3. System Features & Functional Requirements

### 3.1 Feature: User Authentication & Profile Management

**Description:** Users create accounts and maintain academic profiles used for matching.

| Req ID | Priority | Requirement |
|---|---|---|
| FR-1.1 | Must | The system shall allow users to register with email and password. |
| FR-1.2 | Must | The system shall allow users to log in and log out securely. |
| FR-1.3 | Must | The system shall allow authenticated users to create and update a profile containing: GPA (0.0–4.0), home country, annual tuition budget (USD), desired field of study, and degree type (BSc/MSc/PhD). |
| FR-1.4 | Must | The system shall validate GPA is within 0.0–4.0 and budget is a positive number. |
| FR-1.5 | Should | The system shall allow users to optionally specify IELTS/TOEFL scores. |
| FR-1.6 | Must | The system shall persist profile data and associate it with the user account. |
| FR-1.7 | Should | The system shall display profile completion percentage. |

**Acceptance Criteria (FR-1.3):**
- Given a logged-in user, when they submit a valid profile, then the profile is saved and retrievable on next login.
- Given invalid GPA (e.g., 4.5), when submitted, then the system returns a validation error.

---

### 3.2 Feature: University Matching Engine

**Description:** The system matches user profiles against seeded programs and categorizes results.

| Req ID | Priority | Requirement |
|---|---|---|
| FR-2.1 | Must | The system shall match user profile against available programs in the seed database. |
| FR-2.2 | Must | The system shall categorize matches into three tiers: **Safe**, **Target**, and **Ambitious**. |
| FR-2.3 | Must | Each match result shall display: university name, country, program name, estimated annual tuition, minimum GPA requirement, and minimum IELTS/TOEFL requirement. |
| FR-2.4 | Must | Matching shall consider: user GPA vs. program GPA minimum, user budget vs. program tuition, and user's specified field/degree type. |
| FR-2.5 | Should | The system shall provide a brief text explanation of why each university was categorized (rule-based or AI-assisted). |
| FR-2.6 | Must | Free-tier users shall receive up to 5 match results; Pro-tier (future) receives unlimited. |
| FR-2.7 | Must | Match results shall be returned within 5 seconds for profiles against ≤100 programs. |

**Matching Rules (MVP):**

| Tier | Criteria |
|---|---|
| Safe | User GPA ≥ program GPA min + 0.3 AND budget ≥ tuition AND English score met (if provided) |
| Target | User GPA within ±0.2 of program GPA min AND budget ≥ tuition |
| Ambitious | User GPA < program GPA min OR budget < tuition OR highly selective (top 20 ranking) |

---

### 3.3 Feature: University & Program Information Display

**Description:** Users view detailed information for each matched program.

| Req ID | Priority | Requirement |
|---|---|---|
| FR-3.1 | Must | The system shall display a program detail page for each matched university. |
| FR-3.2 | Must | Program detail shall include: university name, program name, country, city (if available), tuition estimate, GPA minimum, IELTS/TOEFL minimum, application deadline (if available), list of required documents, and official application URL. |
| FR-3.3 | Must | The system shall attribute data sources (e.g., "Verified from official website, 2026"). |
| FR-3.4 | Should | The system shall allow users to bookmark/save programs to a personal list. |
| FR-3.5 | Should | The system shall display university ranking (if available in seed data). |

---

### 3.4 Feature: AI Document Generation (SOP)

**Description:** Users generate Statement of Purpose drafts using AI based on their background and goals.

| Req ID | Priority | Requirement |
|---|---|---|
| FR-4.1 | Must | The system shall provide an SOP generator accessible from a program detail page or dashboard. |
| FR-4.2 | Must | The user shall input: academic background, work/research experience (optional), career goals, and why this program/university. |
| FR-4.3 | Must | The system shall call the OpenAI API to generate an SOP draft (500–800 words). |
| FR-4.4 | Must | Generated SOP shall be displayed in an editable text area. |
| FR-4.5 | Must | The user shall be able to copy or download the SOP as plain text. |
| FR-4.6 | Should | The system shall allow regeneration with modified inputs. |
| FR-4.7 | Must | The system shall rate-limit SOP generation (e.g., 3 per day for free tier). |
| FR-4.8 | Must | SOP generation shall complete within 30 seconds (dependent on OpenAI API). |

---

### 3.5 Feature: Application Checklist

**Description:** Personalized checklist per saved program to track application progress.

| Req ID | Priority | Requirement |
|---|---|---|
| FR-5.1 | Must | When a user saves a program, the system shall auto-generate a checklist with default items: SOP, CV/Resume, Official Transcript, English Test Score (IELTS/TOEFL), Recommendation Letters (2–3). |
| FR-5.2 | Must | Each checklist item shall have states: **Not Started**, **In Progress**, **Completed**. |
| FR-5.3 | Must | Users shall be able to toggle item status. |
| FR-5.4 | Should | Checklist shall display overall completion percentage per program. |
| FR-5.5 | Should | The system shall show application deadline countdown on checklist view (if deadline available). |

---

### 3.6 Feature: Search & Browse (Limited)

| Req ID | Priority | Requirement |
|---|---|---|
| FR-6.1 | Should | Guest and registered users shall browse the university list with filters: country, tuition range, GPA requirement. |
| FR-6.2 | Could | Users shall search universities by name. |

---

## 4. External Interface Requirements

### 4.1 User Interfaces

| Screen | Description |
|---|---|
| Landing / Onboarding | Value proposition, sign up / log in |
| Profile Setup | Multi-step form for academic details |
| Dashboard | Summary: profile, saved programs, checklist progress |
| Match Results | Tabbed or sectioned Safe / Target / Ambitious lists |
| Program Detail | Full requirements, deadline, application link |
| SOP Generator | Input form + generated output |
| Checklist | Per-program document tracker |
| Settings | Account, profile edit, log out |

Detailed wireframes: see **UAA-UX-001**.

### 4.2 Hardware Interfaces

None specific. Standard mobile and desktop hardware supported via Flutter.

### 4.3 Software Interfaces

| Interface | Protocol | Purpose |
|---|---|---|
| UAA REST API | HTTPS/JSON | Client ↔ Backend communication |
| OpenAI API | HTTPS/JSON | SOP text generation |
| OpenAlex API | HTTPS/JSON | Institution metadata (admin seeding only) |
| PostgreSQL | TCP/JDBC | Data persistence |

### 4.4 Communication Interfaces

- All client-server communication over HTTPS (TLS 1.2+)
- JWT bearer tokens for authenticated API requests
- Standard HTTP status codes and JSON error responses

---

## 5. Non-Functional Requirements

### 5.1 Performance

| Req ID | Requirement |
|---|---|
| NFR-1.1 | API response time for profile CRUD: ≤ 500 ms (p95) |
| NFR-1.2 | Match engine response: ≤ 5 seconds (p95) for ≤100 programs |
| NFR-1.3 | SOP generation: ≤ 30 seconds (p95), dependent on OpenAI |
| NFR-1.4 | App initial load: ≤ 3 seconds on 4G connection |

### 5.2 Scalability

| Req ID | Requirement |
|---|---|
| NFR-2.1 | System shall support 10,000 registered users in MVP phase |
| NFR-2.2 | Architecture shall allow horizontal scaling of API instances |
| NFR-2.3 | Database shall handle 100+ programs and 50,000+ user records without redesign |

### 5.3 Availability & Reliability

| Req ID | Requirement |
|---|---|
| NFR-3.1 | Target uptime: 99% during MVP (excluding planned maintenance) |
| NFR-3.2 | Database backups: daily automated snapshots |

### 5.4 Security

| Req ID | Requirement |
|---|---|
| NFR-4.1 | Passwords shall be hashed using bcrypt (cost factor ≥ 10) |
| NFR-4.2 | All API endpoints (except auth/register) shall require authentication |
| NFR-4.3 | PII (email, profile) shall be encrypted at rest where supported by infrastructure |
| NFR-4.4 | API shall implement rate limiting to prevent abuse |
| NFR-4.5 | OpenAI API keys shall not be exposed to the client |

### 5.5 Usability

| Req ID | Requirement |
|---|---|
| NFR-5.1 | New user shall complete profile and view matches within 5 minutes |
| NFR-5.2 | UI shall be responsive across phone, tablet, and desktop |
| NFR-5.3 | Error messages shall be user-friendly (no raw stack traces) |

### 5.6 Maintainability

| Req ID | Requirement |
|---|---|
| NFR-6.1 | Backend shall follow layered architecture (controller → service → repository) |
| NFR-6.2 | API shall be documented with OpenAPI/Swagger |
| NFR-6.3 | Database migrations shall be version-controlled (Flyway or Liquibase) |

### 5.7 Data Accuracy

| Req ID | Requirement |
|---|---|
| NFR-7.1 | All seed university data shall be verified against official university sources |
| NFR-7.2 | Each program record shall include `last_verified_date` metadata |
| NFR-7.3 | Data older than 12 months shall be flagged for re-verification |

---

## 6. Data Requirements

### 6.1 Logical Data Model

```
User ──1:1──▶ StudentProfile
User ──1:N──▶ SavedProgram ──N:1──▶ Program ──N:1──▶ University
Program ──1:1──▶ Requirement
SavedProgram ──1:N──▶ ChecklistItem
User ──1:N──▶ SopDraft
```

### 6.2 Entity Definitions

#### User
| Attribute | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| email | VARCHAR(255) | UNIQUE, NOT NULL |
| password_hash | VARCHAR(255) | NOT NULL |
| created_at | TIMESTAMP | NOT NULL |
| tier | ENUM(free, pro) | DEFAULT free |

#### StudentProfile
| Attribute | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| user_id | UUID | FK → User, UNIQUE |
| gpa | DECIMAL(3,2) | 0.00–4.00 |
| country | VARCHAR(100) | NOT NULL |
| budget_usd | INTEGER | NOT NULL, > 0 |
| field | VARCHAR(100) | NOT NULL |
| degree_type | ENUM(BSc, MSc, PhD) | NOT NULL |
| ielts_score | DECIMAL(3,1) | NULLABLE |
| toefl_score | INTEGER | NULLABLE |

#### University
| Attribute | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| name | VARCHAR(255) | NOT NULL |
| country | VARCHAR(100) | NOT NULL |
| city | VARCHAR(100) | NULLABLE |
| ranking | INTEGER | NULLABLE |
| website_url | VARCHAR(500) | NULLABLE |

#### Program
| Attribute | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| university_id | UUID | FK → University |
| name | VARCHAR(255) | NOT NULL |
| degree_type | ENUM(BSc, MSc, PhD) | NOT NULL |
| field | VARCHAR(100) | NOT NULL |
| tuition_usd | INTEGER | NOT NULL |
| application_url | VARCHAR(500) | NULLABLE |
| deadline | DATE | NULLABLE |
| last_verified_date | DATE | NOT NULL |

#### Requirement
| Attribute | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| program_id | UUID | FK → Program, UNIQUE |
| gpa_min | DECIMAL(3,2) | NOT NULL |
| ielts_min | DECIMAL(3,1) | NULLABLE |
| toefl_min | INTEGER | NULLABLE |
| documents_required | JSONB | NOT NULL |
| additional_notes | TEXT | NULLABLE |

#### ChecklistItem
| Attribute | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| saved_program_id | UUID | FK → SavedProgram |
| item_name | VARCHAR(100) | NOT NULL |
| status | ENUM(not_started, in_progress, completed) | DEFAULT not_started |
| sort_order | INTEGER | NOT NULL |

#### SopDraft
| Attribute | Type | Constraints |
|---|---|---|
| id | UUID | PK |
| user_id | UUID | FK → User |
| program_id | UUID | FK → Program, NULLABLE |
| background | TEXT | NOT NULL |
| goals | TEXT | NOT NULL |
| generated_text | TEXT | NOT NULL |
| created_at | TIMESTAMP | NOT NULL |

---

## 7. Other Requirements

### 7.1 Legal & Compliance

- Privacy policy required before public launch
- Terms of service required
- GDPR-aware data handling (right to delete account)
- OpenAI usage must comply with OpenAI Terms of Service
- No guarantee of admission — disclaimer required in UI

### 7.2 Localization (Future)

- MVP: English only
- Phase 2: Arabic, Hindi, French UI strings

### 7.3 Logging & Monitoring

- API request logging (excluding passwords)
- Error tracking (e.g., Sentry)
- Basic analytics: registrations, profile completions, match views, SOP generations

---

## 8. Appendices

### 8.1 Requirements Traceability Matrix

| Business Objective | Functional Req | Design Ref (SDS) |
|---|---|---|
| OBJ-1: Validate AI trust | FR-2.5, FR-4.1–4.8 | §4.2 MatchingService, §4.4 SopService |
| OBJ-2: Accurate data | FR-3.2–3.3, NFR-7.1–7.3 | §3.2 Database Schema |
| OBJ-3: End-to-end flow | FR-1.3, FR-2.1–2.3, FR-3.1, FR-4.1, FR-5.1 | §4 API Design |
| OBJ-4: Performance | NFR-1.1–1.4 | §5 Deployment |

### 8.2 Use Case Summary

| UC ID | Name | Actor | Priority |
|---|---|---|---|
| UC-01 | Register Account | Student | Must |
| UC-02 | Create Profile | Student | Must |
| UC-03 | Get University Matches | Student | Must |
| UC-04 | View Program Details | Student | Must |
| UC-05 | Generate SOP | Student | Must |
| UC-06 | Manage Checklist | Student | Must |
| UC-07 | Save Program | Student | Should |
| UC-08 | Browse Universities | Guest/Student | Should |

### 8.3 MVP Feature Priority (MoSCoW)

| Priority | Features |
|---|---|
| **Must** | Auth, Profile, Matching, Program Detail, SOP Generator, Checklist |
| **Should** | Browse/Filter, Bookmarks, Match explanations, Profile completion % |
| **Could** | Search by name, CV suggestions |
| **Won't (MVP)** | Payments, Visa, Application submission, Scraping |

---

*End of Document — UAA-SRS-001 v1.0*
