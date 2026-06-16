# Software Design Specification (SDS)

## AI University Application Assistant Platform (UAA)

| Field | Detail |
|---|---|
| **Document ID** | UAA-SDS-001 |
| **Version** | 1.0 |
| **Date** | June 16, 2026 |
| **Status** | Draft |
| **Related Documents** | UAA-SRS-001, UAA-PROP-001, UAA-UX-001 |

---

## Document Control

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-06-16 | Project Team | Initial SDS |

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [System Architecture](#2-system-architecture)
3. [Database Design](#3-database-design)
4. [Component Design](#4-component-design)
5. [API Design](#5-api-design)
6. [Matching Algorithm Design](#6-matching-algorithm-design)
7. [AI Integration Design](#7-ai-integration-design)
8. [Security Design](#8-security-design)
9. [Deployment Architecture](#9-deployment-architecture)
10. [Appendices](#10-appendices)

---

## 1. Introduction

### 1.1 Purpose

This Software Design Specification describes the technical architecture, component design, data model, API contracts, and deployment strategy for the UAA MVP. It translates requirements from UAA-SRS-001 into implementable design decisions.

### 1.2 Design Goals

| Goal | Approach |
|---|---|
| Simplicity | Monolithic Spring Boot API for MVP; no microservices |
| Cross-platform UI | Single Flutter codebase for mobile + web |
| Data integrity | Relational PostgreSQL with FK constraints |
| Testability | Layered architecture with clear service boundaries |
| Scalability path | Stateless API instances behind load balancer |

### 1.3 Technology Stack

| Layer | Technology | Version |
|---|---|---|
| Frontend | Flutter / Dart | 3.x |
| Backend | Spring Boot / Java | 3.x / 17+ |
| Database | PostgreSQL | 15+ |
| ORM | Spring Data JPA | 3.x |
| Migrations | Flyway | 9.x |
| Auth | Spring Security + JWT | — |
| AI | OpenAI Chat Completions API | gpt-4o-mini (MVP) |
| API Docs | SpringDoc OpenAPI | 2.x |
| Containerization | Docker | — |

---

## 2. System Architecture

### 2.1 High-Level Architecture

```mermaid
flowchart TB
    subgraph Client["Client Layer"]
        FL["Flutter App<br/>(iOS / Android / Web)"]
    end

    subgraph API["Application Layer"]
        GW["Spring Boot REST API"]
        AUTH["Auth Module"]
        PROF["Profile Module"]
        MATCH["Matching Module"]
        PROG["Program Module"]
        SOP["SOP Module"]
        CHECK["Checklist Module"]
    end

    subgraph Data["Data Layer"]
        PG["PostgreSQL"]
    end

    subgraph External["External Services"]
        OAI["OpenAI API"]
        OAX["OpenAlex API<br/>(admin seeding)"]
    end

    FL -->|HTTPS/JSON| GW
    GW --> AUTH & PROF & MATCH & PROG & SOP & CHECK
    AUTH & PROF & MATCH & PROG & SOP & CHECK --> PG
    SOP --> OAI
    GW -.->|seed script| OAX
```

### 2.2 Layered Backend Architecture

```
┌─────────────────────────────────────────┐
│           Controller Layer              │  ← REST endpoints, DTO mapping, validation
├─────────────────────────────────────────┤
│            Service Layer                │  ← Business logic, matching, AI calls
├─────────────────────────────────────────┤
│           Repository Layer              │  ← JPA repositories, queries
├─────────────────────────────────────────┤
│           Entity / Model Layer          │  ← JPA entities, enums
└─────────────────────────────────────────┘
```

### 2.3 Flutter Client Architecture

```
lib/
├── main.dart
├── app/
│   ├── router.dart              # GoRouter navigation
│   └── theme.dart               # Design tokens
├── features/
│   ├── auth/
│   │   ├── data/                # API client, models
│   │   ├── domain/              # Use cases
│   │   └── presentation/        # Screens, widgets, providers
│   ├── profile/
│   ├── matching/
│   ├── programs/
│   ├── sop/
│   └── checklist/
├── core/
│   ├── network/                 # Dio HTTP client, interceptors
│   ├── storage/                 # Secure token storage
│   └── widgets/                 # Shared UI components
└── config/
    └── env.dart                 # API base URL
```

**State management:** Riverpod (recommended for MVP)

---

## 3. Database Design

### 3.1 Entity-Relationship Diagram

```mermaid
erDiagram
    USER ||--o| STUDENT_PROFILE : has
    USER ||--o{ SAVED_PROGRAM : saves
    USER ||--o{ SOP_DRAFT : generates
    UNIVERSITY ||--o{ PROGRAM : offers
    PROGRAM ||--|| REQUIREMENT : has
    SAVED_PROGRAM }o--|| PROGRAM : references
    SAVED_PROGRAM ||--o{ CHECKLIST_ITEM : contains

    USER {
        uuid id PK
        varchar email UK
        varchar password_hash
        enum tier
        timestamp created_at
    }

    STUDENT_PROFILE {
        uuid id PK
        uuid user_id FK UK
        decimal gpa
        varchar country
        int budget_usd
        varchar field
        enum degree_type
        decimal ielts_score
        int toefl_score
    }

    UNIVERSITY {
        uuid id PK
        varchar name
        varchar country
        varchar city
        int ranking
        varchar website_url
    }

    PROGRAM {
        uuid id PK
        uuid university_id FK
        varchar name
        enum degree_type
        varchar field
        int tuition_usd
        varchar application_url
        date deadline
        date last_verified_date
    }

    REQUIREMENT {
        uuid id PK
        uuid program_id FK UK
        decimal gpa_min
        decimal ielts_min
        int toefl_min
        jsonb documents_required
        text additional_notes
    }

    SAVED_PROGRAM {
        uuid id PK
        uuid user_id FK
        uuid program_id FK
        timestamp saved_at
    }

    CHECKLIST_ITEM {
        uuid id PK
        uuid saved_program_id FK
        varchar item_name
        enum status
        int sort_order
    }

    SOP_DRAFT {
        uuid id PK
        uuid user_id FK
        uuid program_id FK
        text background
        text goals
        text generated_text
        timestamp created_at
    }
```

### 3.2 SQL Schema (Core Tables)

```sql
CREATE TYPE degree_type AS ENUM ('BSc', 'MSc', 'PhD');
CREATE TYPE user_tier AS ENUM ('free', 'pro');
CREATE TYPE checklist_status AS ENUM ('not_started', 'in_progress', 'completed');

CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email           VARCHAR(255) NOT NULL UNIQUE,
    password_hash   VARCHAR(255) NOT NULL,
    tier            user_tier NOT NULL DEFAULT 'free',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE student_profiles (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    gpa             DECIMAL(3,2) NOT NULL CHECK (gpa >= 0 AND gpa <= 4),
    country         VARCHAR(100) NOT NULL,
    budget_usd      INTEGER NOT NULL CHECK (budget_usd > 0),
    field           VARCHAR(100) NOT NULL,
    degree_type     degree_type NOT NULL,
    ielts_score     DECIMAL(3,1),
    toefl_score     INTEGER,
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE universities (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            VARCHAR(255) NOT NULL,
    country         VARCHAR(100) NOT NULL DEFAULT 'United States',
    city            VARCHAR(100),
    ranking         INTEGER,
    website_url     VARCHAR(500)
);

CREATE TABLE programs (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    university_id       UUID NOT NULL REFERENCES universities(id),
    name                VARCHAR(255) NOT NULL,
    degree_type         degree_type NOT NULL,
    field               VARCHAR(100) NOT NULL,
    tuition_usd         INTEGER NOT NULL,
    application_url     VARCHAR(500),
    deadline            DATE,
    last_verified_date  DATE NOT NULL,
    UNIQUE(university_id, name, degree_type)
);

CREATE TABLE requirements (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    program_id          UUID NOT NULL UNIQUE REFERENCES programs(id) ON DELETE CASCADE,
    gpa_min             DECIMAL(3,2) NOT NULL,
    ielts_min           DECIMAL(3,1),
    toefl_min           INTEGER,
    documents_required  JSONB NOT NULL DEFAULT '[]',
    additional_notes    TEXT
);

CREATE INDEX idx_programs_field_degree ON programs(field, degree_type);
CREATE INDEX idx_programs_tuition ON programs(tuition_usd);
CREATE INDEX idx_universities_country ON universities(country);
```

### 3.3 Seed Data Strategy

1. **Source:** OpenAlex API for institution names, locations, and URLs
2. **Enrichment:** Manual research for GPA/IELTS/tuition/deadlines from official program pages
3. **Volume:** 50–100 US MSc Computer Science programs
4. **Format:** Flyway migration or CSV import script (`V2__seed_universities.sql`)
5. **Validation:** Each record includes `last_verified_date` and `application_url`

---

## 4. Component Design

### 4.1 Backend Modules

| Module | Package | Responsibility |
|---|---|---|
| `auth` | `com.uaa.auth` | Registration, login, JWT issuance |
| `profile` | `com.uaa.profile` | StudentProfile CRUD |
| `matching` | `com.uaa.matching` | Match engine, tier classification |
| `program` | `com.uaa.program` | University/program queries, saved programs |
| `sop` | `com.uaa.sop` | OpenAI integration, draft storage |
| `checklist` | `com.uaa.checklist` | Auto-generate and update checklist items |
| `common` | `com.uaa.common` | Exception handling, DTOs, utilities |

### 4.2 Key Service Classes

#### MatchingService

```java
public interface MatchingService {
    MatchResultDto getMatches(UUID userId);
}

// Internal scoring
public enum MatchTier { SAFE, TARGET, AMBITIOUS }

public record ScoredProgram(Program program, MatchTier tier, double score, String explanation) {}
```

**Responsibilities:**
- Load user profile
- Query programs matching field + degree_type
- Score each program using `MatchingScorer`
- Group by tier, sort by score descending
- Apply free-tier limit (5 results)

#### SopService

```java
public interface SopService {
    SopDraftDto generate(SopRequestDto request, UUID userId);
    List<SopDraftDto> getHistory(UUID userId);
}
```

**Responsibilities:**
- Build prompt from user inputs + program context
- Call OpenAI API
- Persist draft
- Enforce rate limits

#### ChecklistService

```java
public interface ChecklistService {
    List<ChecklistItemDto> getChecklist(UUID savedProgramId, UUID userId);
    ChecklistItemDto updateStatus(UUID itemId, ChecklistStatus status, UUID userId);
}
```

**Responsibilities:**
- Auto-create default items on program save
- Merge program-specific documents from `requirements.documents_required`
- Calculate completion percentage

### 4.3 Flutter Feature Modules

| Feature | Screens | Key Widgets |
|---|---|---|
| `auth` | Login, Register | `AuthForm`, `SocialProofBanner` |
| `profile` | ProfileSetup (stepper) | `GpaInput`, `BudgetSlider`, `CountryPicker` |
| `matching` | MatchResults | `TierTabBar`, `UniversityCard`, `TierBadge` |
| `programs` | ProgramDetail | `RequirementList`, `DeadlineChip`, `ApplyButton` |
| `sop` | SopGenerator | `SopInputForm`, `SopEditor`, `GenerateButton` |
| `checklist` | ChecklistView | `ChecklistItemTile`, `ProgressRing` |
| `dashboard` | HomeDashboard | `ProfileSummary`, `SavedProgramsList` |

---

## 5. API Design

### 5.1 Base URL

```
Production:  https://api.uaa.app/v1
Staging:     https://staging-api.uaa.app/v1
```

### 5.2 Authentication

JWT Bearer token in `Authorization` header.

```
POST /auth/register   → { email, password } → { token, user }
POST /auth/login      → { email, password } → { token, user }
```

### 5.3 Endpoint Summary

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | No | Create account |
| POST | `/auth/login` | No | Obtain JWT |
| GET | `/profile` | Yes | Get current user profile |
| PUT | `/profile` | Yes | Create/update profile |
| GET | `/matches` | Yes | Get categorized university matches |
| GET | `/programs` | Optional | List programs (filters: field, country, tuition) |
| GET | `/programs/{id}` | Optional | Program detail with requirements |
| POST | `/programs/{id}/save` | Yes | Save program to user's list |
| DELETE | `/saved-programs/{id}` | Yes | Remove saved program |
| GET | `/saved-programs` | Yes | List user's saved programs |
| POST | `/sop/generate` | Yes | Generate SOP draft |
| GET | `/sop/history` | Yes | List user's SOP drafts |
| GET | `/checklists/{savedProgramId}` | Yes | Get checklist items |
| PATCH | `/checklists/items/{itemId}` | Yes | Update item status |

### 5.4 Sample Request/Response

#### GET `/matches`

**Response 200:**
```json
{
  "profileSummary": {
    "gpa": 3.4,
    "budgetUsd": 30000,
    "field": "Computer Science",
    "degreeType": "MSc"
  },
  "matches": {
    "safe": [
      {
        "programId": "uuid",
        "universityName": "Arizona State University",
        "programName": "MSc Computer Science",
        "country": "United States",
        "tuitionUsd": 28000,
        "gpaMin": 3.0,
        "ieltsMin": 6.5,
        "tier": "SAFE",
        "explanation": "Your GPA (3.4) exceeds the minimum (3.0) and your budget covers tuition."
      }
    ],
    "target": [],
    "ambitious": []
  },
  "totalCount": 12,
  "displayedCount": 5,
  "tier": "free"
}
```

#### POST `/sop/generate`

**Request:**
```json
{
  "programId": "uuid",
  "background": "BSc Computer Science from University of Lagos, 3.4 GPA...",
  "experience": "2 years as backend developer at fintech startup",
  "goals": "Pursue research in distributed systems and ML infrastructure",
  "whyProgram": "Strong faculty in systems research and industry partnerships"
}
```

**Response 201:**
```json
{
  "id": "uuid",
  "generatedText": "Statement of Purpose\n\nFrom an early age...",
  "wordCount": 642,
  "createdAt": "2026-06-16T10:30:00Z"
}
```

### 5.5 Error Response Format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "GPA must be between 0.0 and 4.0",
    "details": [
      { "field": "gpa", "message": "must be <= 4.0" }
    ]
  }
}
```

| HTTP Status | Code | When |
|---|---|---|
| 400 | VALIDATION_ERROR | Invalid input |
| 401 | UNAUTHORIZED | Missing/invalid token |
| 403 | FORBIDDEN | Rate limit exceeded |
| 404 | NOT_FOUND | Resource not found |
| 429 | RATE_LIMITED | SOP generation limit |
| 500 | INTERNAL_ERROR | Unexpected server error |

---

## 6. Matching Algorithm Design

### 6.1 Scoring Flow

```mermaid
flowchart TD
    A[Load User Profile] --> B[Query Programs by field + degree]
    B --> C{For each program}
    C --> D[Calculate GPA Score]
    C --> E[Calculate Budget Score]
    C --> F[Calculate English Score]
    D & E & F --> G[Compute Composite Score]
    G --> H{Assign Tier}
    H -->|GPA ≥ min+0.3 & budget OK| I[SAFE]
    H -->|GPA within ±0.2 & budget OK| J[TARGET]
    H -->|Otherwise| K[AMBITIOUS]
    I & J & K --> L[Sort by score DESC]
    L --> M[Apply tier limits / free cap]
    M --> N[Return MatchResult]
```

### 6.2 Scoring Formula (MVP)

```
gpaScore    = clamp((userGpa - programGpaMin + 0.5) / 1.0, 0, 1)
budgetScore = userBudget >= programTuition ? 1.0 : userBudget / programTuition
englishScore = 1.0 if not provided; else compare IELTS/TOEFL to minimum
composite   = (gpaScore * 0.5) + (budgetScore * 0.35) + (englishScore * 0.15)
```

### 6.3 Tier Assignment Rules

| Tier | Condition |
|---|---|
| SAFE | `userGpa >= programGpaMin + 0.3` AND `budgetScore == 1.0` AND `englishScore == 1.0` |
| TARGET | `userGpa >= programGpaMin - 0.2` AND `budgetScore >= 0.9` |
| AMBITIOUS | All others, OR `university.ranking <= 20` |

### 6.4 Explanation Template

```
"Your GPA ({userGpa}) {comparison} the minimum ({gpaMin}). 
Your budget (${budget}) {covers/does not cover} tuition (${tuition}). 
{Categorization reason}."
```

---

## 7. AI Integration Design

### 7.1 SOP Prompt Template

```
System: You are an expert academic writing assistant helping international 
students write Statements of Purpose for US graduate programs. Write in first 
person, professional but authentic tone. 500-800 words. Do not fabricate 
specific achievements not provided by the user.

User:
Write a Statement of Purpose for:
- Program: {programName} at {universityName}
- Applicant background: {background}
- Experience: {experience}
- Career goals: {goals}
- Why this program: {whyProgram}
- Applicant GPA: {gpa}, from {country}
```

### 7.2 OpenAI Client Configuration

| Parameter | Value |
|---|---|
| Model | gpt-4o-mini |
| Max tokens | 1500 |
| Temperature | 0.7 |
| Timeout | 25 seconds |

### 7.3 Rate Limiting

| Tier | SOP Generations / Day |
|---|---|
| Free | 3 |
| Pro (future) | 20 |

Implementation: Redis or in-memory counter keyed by `userId + date`.

---

## 8. Security Design

### 8.1 Authentication Flow

```mermaid
sequenceDiagram
    participant C as Flutter Client
    participant A as Auth Controller
    participant S as Auth Service
    participant DB as PostgreSQL

    C->>A: POST /auth/login {email, password}
    A->>S: authenticate(email, password)
    S->>DB: findByEmail(email)
    DB-->>S: user + password_hash
    S->>S: bcrypt.verify(password, hash)
    S->>S: generateJWT(userId, expiry)
    S-->>A: AuthResponse
    A-->>C: { token, expiresIn, user }
    C->>C: Store token in secure storage
```

### 8.2 Security Checklist

| Control | Implementation |
|---|---|
| Password hashing | BCrypt, strength 12 |
| JWT | HS256, 24h expiry, refresh optional in Phase 2 |
| HTTPS | Enforced at load balancer |
| CORS | Whitelist client origins |
| Input validation | Jakarta Bean Validation on DTOs |
| SQL injection | Parameterized JPA queries |
| API key protection | OpenAI key in environment variable / secrets manager |
| Rate limiting | Bucket4j or Spring filter |

---

## 9. Deployment Architecture

### 9.1 MVP Deployment Diagram

```mermaid
flowchart LR
    subgraph Users
        MOB["Mobile App"]
        WEB["Web Browser"]
    end

    subgraph CDN["Static Hosting"]
        FLW["Flutter Web Build"]
    end

    subgraph Cloud["Cloud Provider"]
        LB["Load Balancer / Reverse Proxy"]
        API1["Spring Boot Container"]
        API2["Spring Boot Container"]
        DB["PostgreSQL Managed DB"]
    end

    subgraph External
        OAI["OpenAI API"]
    end

    MOB --> LB
    WEB --> FLW
    WEB --> LB
    LB --> API1 & API2
    API1 & API2 --> DB
    API1 & API2 --> OAI
```

### 9.2 Environment Configuration

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL JDBC connection string |
| `JWT_SECRET` | Signing key for JWT |
| `OPENAI_API_KEY` | OpenAI API key |
| `CORS_ORIGINS` | Allowed client origins |
| `SPRING_PROFILES_ACTIVE` | `dev`, `staging`, `prod` |

### 9.3 CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml (outline)
on: push to main
jobs:
  test:
    - mvn test (backend)
    - flutter test (frontend)
  build:
    - docker build backend
    - flutter build web / apk
  deploy:
    - push image to registry
    - deploy to staging
    - smoke tests
    - deploy to production (manual approval)
```

### 9.4 Recommended MVP Hosting

| Component | Service (Example) |
|---|---|
| API | Railway / Render / AWS ECS |
| Database | Supabase / RDS / Railway PostgreSQL |
| Flutter Web | Firebase Hosting / Vercel |
| Mobile | App Store / Play Store (Phase 2) |

---

## 10. Appendices

### 10.1 Project Structure (Backend)

```
uaa-backend/
├── src/main/java/com/uaa/
│   ├── UaaApplication.java
│   ├── auth/
│   ├── profile/
│   ├── matching/
│   ├── program/
│   ├── sop/
│   ├── checklist/
│   └── common/
├── src/main/resources/
│   ├── application.yml
│   └── db/migration/
│       ├── V1__init_schema.sql
│       └── V2__seed_universities.sql
├── Dockerfile
└── pom.xml
```

### 10.2 Project Structure (Frontend)

```
uaa-app/
├── lib/
│   ├── main.dart
│   ├── app/
│   ├── features/
│   └── core/
├── assets/
│   └── images/
├── test/
└── pubspec.yaml
```

### 10.3 Design Decision Log

| ID | Decision | Rationale | Alternatives Considered |
|---|---|---|---|
| DD-01 | Monolith over microservices | Faster MVP; simpler ops | Microservices (deferred) |
| DD-02 | Rule-based matching first | Predictable, explainable, no ML training needed | ML model (Phase 2) |
| DD-03 | Flutter over React Native | Single codebase incl. web; strong UI | React Native + separate web |
| DD-04 | JWT over sessions | Stateless API; mobile-friendly | Server-side sessions |
| DD-05 | gpt-4o-mini for SOP | Cost-effective for MVP volume | gpt-4o (higher quality, higher cost) |

---

*End of Document — UAA-SDS-001 v1.0*
