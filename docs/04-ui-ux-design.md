# UI/UX Design Specification

## AI University Application Assistant Platform (UAA)

| Field | Detail |
|---|---|
| **Document ID** | UAA-UX-001 |
| **Version** | 1.0 |
| **Date** | June 16, 2026 |
| **Status** | Draft |
| **Related Documents** | UAA-SRS-001, UAA-SDS-001 |
| **Interactive Mockup** | [`/design/mockups/index.html`](../design/mockups/index.html) |

---

## Document Control

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 2026-06-16 | Project Team | Initial UI/UX specification |

---

## Table of Contents

1. [Design Principles](#1-design-principles)
2. [User Personas](#2-user-personas)
3. [User Journeys](#3-user-journeys)
4. [Information Architecture](#4-information-architecture)
5. [Design System](#5-design-system)
6. [Screen Specifications](#6-screen-specifications)
7. [Wireframes](#7-wireframes)
8. [Interaction Patterns](#8-interaction-patterns)
9. [Accessibility & Responsiveness](#9-accessibility--responsiveness)
10. [MVP Screen Inventory](#10-mvp-screen-inventory)

---

## 1. Design Principles

| Principle | Description | Application |
|---|---|---|
| **Trust First** | Students must believe recommendations are credible | Show data sources, explain match tiers, no exaggerated claims |
| **Progressive Disclosure** | Don't overwhelm on first visit | Step-by-step profile setup; reveal details on demand |
| **Mobile First** | Primary users are on phones | Touch-friendly targets (48dp min), bottom navigation |
| **Action Oriented** | Every screen leads to a next step | Clear CTAs: "Get Matches", "Generate SOP", "Apply Now" |
| **Calm Confidence** | Reduce application anxiety | Friendly copy, progress indicators, checklist completion |

### 1.1 Brand Personality

- **Supportive** — like a knowledgeable older student, not a corporate agency
- **Clear** — plain language, no jargon
- **Honest** — transparent about AI limitations and data freshness

---

## 2. User Personas

### Persona A: Amara (Primary)

```
┌─────────────────────────────────────────────┐
│  👩‍🎓 Amara Okonkwo                            │
│  24 · Lagos, Nigeria · BSc CS (3.4 GPA)     │
├─────────────────────────────────────────────┤
│  Goal:     US MSc in Computer Science       │
│  Budget:   $25,000–$30,000/year             │
│  Device:   Android phone (primary)          │
│  Pain:     Overwhelmed; can't afford agent  │
│  Needs:    Clear matches + SOP help         │
└─────────────────────────────────────────────┘
```

### Persona B: Raj (Secondary)

```
┌─────────────────────────────────────────────┐
│  👨‍💻 Raj Patel                               │
│  26 · Pune, India · 2yr work experience     │
├─────────────────────────────────────────────┤
│  Goal:     Career pivot via US MSc CS       │
│  Budget:   $35,000/year                     │
│  Device:   Laptop + iPhone                  │
│  Pain:     Unsure which schools are realistic│
│  Needs:    Safe/Target/Ambitious clarity    │
└─────────────────────────────────────────────┘
```

---

## 3. User Journeys

### 3.1 Primary Journey: First-Time User → First Match

```mermaid
journey
    title Amara's First Session
    section Discover
      Lands on welcome screen: 5: Amara
      Reads value proposition: 4: Amara
      Signs up with email: 3: Amara
    section Profile
      Enters GPA and country: 4: Amara
      Sets budget and field: 4: Amara
      Submits profile: 5: Amara
    section Results
      Sees Safe/Target/Ambitious tabs: 5: Amara
      Reads match explanation: 4: Amara
      Opens program detail: 5: Amara
    section Action
      Saves program: 4: Amara
      Views checklist: 5: Amara
      Generates SOP draft: 5: Amara
```

### 3.2 Core User Flow

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ Welcome  │───▶│ Profile  │───▶│ Matches  │───▶│ Program  │───▶│ Checklist│
│ / Login  │    │  Setup   │    │ Results  │    │  Detail  │    │  + SOP   │
└──────────┘    └──────────┘    └──────────┘    └──────────┘    └──────────┘
```

### 3.3 Return User Flow

```
Dashboard → Saved Programs → Program Detail → Update Checklist / Regenerate SOP
```

---

## 4. Information Architecture

### 4.1 Site Map (MVP)

```
UAA App
├── Auth
│   ├── Welcome / Landing
│   ├── Sign Up
│   └── Log In
├── Onboarding
│   └── Profile Setup (3 steps)
├── Main (Bottom Nav)
│   ├── Home (Dashboard)
│   ├── Matches
│   ├── Saved
│   └── Profile / Settings
├── Programs
│   ├── Match Results (Safe | Target | Ambitious)
│   ├── Program Detail
│   └── Browse (optional)
├── Tools
│   ├── SOP Generator
│   └── Checklist
└── Settings
    ├── Edit Profile
    └── Log Out
```

### 4.2 Navigation Model

**Mobile:** Bottom tab bar (4 tabs)

| Tab | Icon | Screen |
|---|---|---|
| Home | 🏠 | Dashboard |
| Matches | 🎯 | Match Results |
| Saved | 📋 | Saved Programs + Checklists |
| Profile | 👤 | Profile & Settings |

**Desktop/Web:** Left sidebar + top bar (same sections)

---

## 5. Design System

### 5.1 Color Palette

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#2563EB` | Primary buttons, links, active states |
| `primary-dark` | `#1D4ED8` | Pressed/hover states |
| `secondary` | `#7C3AED` | AI features (SOP generator accent) |
| `safe` | `#059669` | Safe match tier badge |
| `target` | `#D97706` | Target match tier badge |
| `ambitious` | `#DC2626` | Ambitious match tier badge |
| `background` | `#F8FAFC` | Page background |
| `surface` | `#FFFFFF` | Cards, modals |
| `text-primary` | `#0F172A` | Headings, body |
| `text-secondary` | `#64748B` | Captions, hints |
| `border` | `#E2E8F0` | Dividers, card borders |
| `success` | `#10B981` | Completed checklist items |
| `error` | `#EF4444` | Validation errors |

### 5.2 Typography

| Style | Font | Size | Weight | Usage |
|---|---|---|---|---|
| Display | Inter | 28px | 700 | Welcome headline |
| H1 | Inter | 24px | 700 | Screen titles |
| H2 | Inter | 20px | 600 | Section headers |
| H3 | Inter | 16px | 600 | Card titles |
| Body | Inter | 14px | 400 | Paragraph text |
| Caption | Inter | 12px | 400 | Metadata, timestamps |
| Button | Inter | 14px | 600 | CTA labels |

### 5.3 Spacing Scale

4px base unit: `4, 8, 12, 16, 24, 32, 48, 64`

### 5.4 Component Library

| Component | Description |
|---|---|
| `PrimaryButton` | Filled blue, full-width on mobile |
| `SecondaryButton` | Outlined, for secondary actions |
| `UniversityCard` | Logo placeholder, name, tier badge, key stats |
| `TierBadge` | Colored pill: Safe / Target / Ambitious |
| `StatChip` | Small labeled value (GPA, tuition, IELTS) |
| `ProgressBar` | Profile/checklist completion |
| `StepIndicator` | 3-dot stepper for onboarding |
| `ChecklistTile` | Checkbox + label + status |
| `SopTextArea` | Large editable text area with word count |
| `DeadlineBanner` | Countdown to application deadline |
| `EmptyState` | Illustration + message + CTA |

### 5.5 Elevation & Radius

| Token | Value |
|---|---|
| Card radius | 12px |
| Button radius | 8px |
| Input radius | 8px |
| Card shadow | `0 1px 3px rgba(0,0,0,0.1)` |
| Modal shadow | `0 8px 24px rgba(0,0,0,0.15)` |

---

## 6. Screen Specifications

### 6.1 Welcome / Landing

**Purpose:** Communicate value and drive sign-up.

| Element | Content |
|---|---|
| Headline | "Find your perfect university match" |
| Subhead | "AI-powered guidance for international students applying to US Master's programs" |
| CTA Primary | "Get Started — It's Free" |
| CTA Secondary | "Log In" |
| Social proof | "Trusted by 500+ international applicants" (post-launch) |
| Feature highlights | 3 icons: Match · Requirements · SOP Generator |

**Layout:** Hero illustration top, text center, CTAs bottom (sticky on mobile).

---

### 6.2 Profile Setup (3-Step Stepper)

**Step 1 — Academic Basics**
- GPA (slider or numeric input, 0.0–4.0)
- Home country (searchable dropdown)
- Degree type (BSc / MSc / PhD segmented control)

**Step 2 — Preferences**
- Field of study (pre-filled "Computer Science" for MVP)
- Annual tuition budget (slider: $10k–$60k)

**Step 3 — English Proficiency (Optional)**
- IELTS score (optional)
- TOEFL score (optional)
- Skip link: "I haven't taken a test yet"

**Footer:** Back / Continue buttons; progress dots (●○○).

---

### 6.3 Match Results

**Purpose:** Display categorized university matches.

| Section | Content |
|---|---|
| Header | "Your Matches" + profile summary chip |
| Tabs | Safe (green) · Target (amber) · Ambitious (red) |
| Card | University name, program, tuition, GPA min, IELTS min, tier badge |
| Card action | Tap → Program Detail |
| Explanation | 1-line reason below card title |
| Free tier banner | "Showing 5 of 12 matches. Upgrade for full list." (future) |
| Empty state | "Complete your profile to see matches" |

**Card Layout:**
```
┌────────────────────────────────────────┐
│ [SAFE]  Arizona State University       │
│ MSc Computer Science                   │
│ ─────────────────────────────────────  │
│ 💰 $28,000/yr   📊 GPA 3.0   🌐 6.5   │
│ ─────────────────────────────────────  │
│ Your GPA exceeds minimum. Budget fits. │
│                              [View →] │
└────────────────────────────────────────┘
```

---

### 6.4 Program Detail

**Purpose:** Full admission requirements and actions.

| Section | Content |
|---|---|
| Hero | University name, program name, country/city |
| Quick stats | Tuition, GPA min, IELTS min, ranking |
| Deadline | Banner with countdown (if available) |
| Requirements | Bulleted list from seed data |
| Documents | Chips: SOP, CV, Transcript, LOR, etc. |
| Data source | "Verified from official website · Jun 2026" |
| Actions | [Save Program] [Generate SOP] [Apply →] (external link) |

---

### 6.5 SOP Generator

**Purpose:** AI-assisted Statement of Purpose creation.

| Section | Content |
|---|---|
| Context | "Generating for: {Program} at {University}" |
| Inputs | Background, Experience (optional), Goals, Why this program |
| CTA | "Generate SOP" (with loading state) |
| Output | Editable text area, word count, copy/download buttons |
| Actions | Regenerate · Save to checklist |
| Disclaimer | "AI-generated draft. Review and personalize before submitting." |

---

### 6.6 Application Checklist

**Purpose:** Track document preparation per saved program.

| Element | Content |
|---|---|
| Header | Program name + completion ring (e.g., 40%) |
| Deadline | Countdown banner |
| Items | SOP, CV, Transcript, IELTS, LOR 1, LOR 2 |
| Item states | Not Started → In Progress → Completed (tap to cycle) |
| Link | "Generate SOP" shortcut if SOP not started |

---

### 6.7 Dashboard (Home)

**Purpose:** Hub for returning users.

| Section | Content |
|---|---|
| Greeting | "Hi, Amara 👋" |
| Profile card | GPA, field, budget summary + Edit link |
| Quick action | "Refresh Matches" button |
| Saved programs | Horizontal scroll of saved cards |
| Checklist summary | Programs with incomplete items |
| Tip card | "3 programs have deadlines in 30 days" (future) |

---

## 7. Wireframes

### 7.1 Mobile — Welcome Screen

```
┌─────────────────────────┐
│      ┌───────────┐      │
│      │  UAA Logo │      │
│      └───────────┘      │
│                         │
│   Find your perfect     │
│   university match      │
│                         │
│   AI-powered guidance   │
│   for international     │
│   students              │
│                         │
│  ┌─────┐ ┌─────┐ ┌─────┐│
│  │Match│ │ Req │ │ SOP ││
│  └─────┘ └─────┘ └─────┘│
│                         │
│ ┌─────────────────────┐ │
│ │  Get Started Free   │ │
│ └─────────────────────┘ │
│                         │
│      Already have an    │
│         account? Log In │
└─────────────────────────┘
```

### 7.2 Mobile — Profile Setup Step 1

```
┌─────────────────────────┐
│  ←  Build Your Profile  │
│       ● ○ ○             │
│                         │
│  What's your GPA?       │
│  ┌─────────────────┐    │
│  │      3.4        │    │
│  └─────────────────┘    │
│  ────●──────────────    │
│  0.0        4.0         │
│                         │
│  Home country           │
│  ┌─────────────────┐    │
│  │ Nigeria      ▼  │    │
│  └─────────────────┘    │
│                         │
│  Degree type            │
│  [BSc] [MSc] [PhD]      │
│                         │
│ ┌─────────────────────┐ │
│ │      Continue       │ │
│ └─────────────────────┘ │
└─────────────────────────┘
```

### 7.3 Mobile — Match Results

```
┌─────────────────────────┐
│  Your Matches           │
│  CS · MSc · GPA 3.4     │
│                         │
│ [Safe] [Target] [Ambit] │
│ ─────────────────────── │
│ ┌─────────────────────┐ │
│ │ SAFE  ASU           │ │
│ │ MSc Computer Sci    │ │
│ │ $28k · GPA 3.0 · 6.5│ │
│ │ Budget fits ✓       │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ SAFE  U of Utah     │ │
│ │ MSc Computer Sci    │ │
│ │ $26k · GPA 3.0 · 6.5│ │
│ └─────────────────────┘ │
│                         │
├─────────────────────────┤
│ 🏠   🎯   📋   👤      │
└─────────────────────────┘
```

### 7.4 Mobile — Program Detail

```
┌─────────────────────────┐
│  ←                      │
│  Arizona State Univ.    │
│  MSc Computer Science   │
│  Tempe, United States   │
│                         │
│  ⏰ Deadline: Dec 15     │
│     (182 days left)     │
│                         │
│  $28,000/yr  GPA 3.0    │
│  IELTS 6.5   Rank #117  │
│                         │
│  Requirements           │
│  • BSc in CS or related │
│  • Min GPA 3.0/4.0      │
│  • IELTS 6.5 or TOEFL 80│
│                         │
│  Documents Needed       │
│  [SOP][CV][Transcript]  │
│  [IELTS][LOR x2]        │
│                         │
│  Verified · Jun 2026    │
│                         │
│ [Save] [SOP] [Apply →]  │
└─────────────────────────┘
```

### 7.5 Desktop Layout

```
┌──────────┬──────────────────────────────────────────────┐
│          │  Your Matches                    [Refresh]   │
│  UAA     ├──────────────────────────────────────────────┤
│          │  [Safe]  [Target]  [Ambitious]               │
│  🏠 Home │                                              │
│  🎯 Match│  ┌─────────────┐  ┌─────────────┐           │
│  📋 Saved│  │ ASU  SAFE   │  │ Utah SAFE   │           │
│  👤 Prof │  │ MSc CS      │  │ MSc CS      │           │
│          │  │ $28k GPA 3.0│  │ $26k GPA 3.0│           │
│          │  └─────────────┘  └─────────────┘           │
│          │  ┌─────────────┐  ┌─────────────┐           │
│          │  │ ...         │  │ ...         │           │
│          │  └─────────────┘  └─────────────┘           │
└──────────┴──────────────────────────────────────────────┘
```

---

## 8. Interaction Patterns

### 8.1 Loading States

| Action | Loading UI |
|---|---|
| Get Matches | Skeleton cards (3 placeholders) |
| Generate SOP | Full-screen overlay with "Writing your SOP..." + spinner |
| Save Program | Button spinner, optimistic UI update |

### 8.2 Error States

| Error | Message | Action |
|---|---|---|
| No profile | "Complete your profile first" | → Profile Setup |
| No matches | "No programs match your criteria. Try increasing budget." | → Edit Profile |
| SOP failed | "Couldn't generate SOP. Please try again." | Retry button |
| Network error | "Check your connection and retry." | Retry button |

### 8.3 Micro-interactions

- Tier badge color pulse on first results load
- Checklist item checkmark animation on complete
- Step indicator advances with slide transition
- Pull-to-refresh on match results

### 8.4 Copy & Tone Examples

| Context | Copy |
|---|---|
| Welcome | "Your application journey starts here." |
| Match explanation | "Your GPA (3.4) is above their minimum (3.0)." |
| SOP disclaimer | "This is a starting draft. Make it yours before submitting." |
| Checklist complete | "You're ready to apply! 🎉" |

---

## 9. Accessibility & Responsiveness

### 9.1 Accessibility (WCAG 2.1 AA Target)

| Requirement | Implementation |
|---|---|
| Color contrast | 4.5:1 minimum for text |
| Touch targets | 48×48dp minimum |
| Screen readers | Semantic labels on all inputs and buttons |
| Focus indicators | Visible focus rings on web |
| Tier colors | Never rely on color alone; include text labels |

### 9.2 Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| < 600px | Single column, bottom nav |
| 600–1024px | Single column, wider cards |
| > 1024px | Sidebar nav, 2–3 column card grid |

---

## 10. MVP Screen Inventory

| # | Screen | Priority | Status |
|---|---|---|---|
| 1 | Welcome / Landing | Must | Designed |
| 2 | Sign Up | Must | Designed |
| 3 | Log In | Must | Designed |
| 4 | Profile Setup (3 steps) | Must | Designed |
| 5 | Dashboard | Must | Designed |
| 6 | Match Results | Must | Designed |
| 7 | Program Detail | Must | Designed |
| 8 | SOP Generator | Must | Designed |
| 9 | Checklist | Must | Designed |
| 10 | Saved Programs | Must | Designed |
| 11 | Settings / Edit Profile | Should | Designed |
| 12 | Browse Universities | Could | Deferred |

### Interactive Prototype

Open the HTML mockup to click through key screens:

**File:** [`design/mockups/index.html`](../design/mockups/index.html)

Screens included in prototype:
1. Welcome
2. Profile Setup
3. Match Results
4. Program Detail
5. SOP Generator
6. Checklist
7. Dashboard

---

*End of Document — UAA-UX-001 v1.0*
