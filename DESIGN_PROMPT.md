# MASTER DESIGN PROMPT & CREATIVE BRIEF
## TEMHIRO (ተምህሮ) — ETHIOPIA'S #1 EDUCATIONAL APP LANDING PAGE

> **INSPIRATION SOURCES & AESTHETIC BLUEPRINTS:**
> This design prompt synthesizes the exact high-converting product landing page patterns from:
> 1. **Cal AI (calai.app)**: Floating translucent glass header, social proof avatar pill, dual App Store/Google Play hero CTAs, interactive 2-column feature switcher, and high-impact scholar testimonial cards.
> 2. **Erly (erly.co)**: Obsidian dark foundation, crisp typography, clean feature pill badges, and tactile interactive feedback.
> 3. **PuffCount (puffcount.com)**: Clear value proposition stack, clean store badges, and structured FAQ accordion.

---

### EXECUTIVE DESIGN DIRECTIVE & DESIGN READ

```
Reading this as: High-Converting Consumer & Educational Mobile App Landing Page for Ethiopian High School Scholars, EUEE Matric Candidates, and University Applicants.
Design Language: Cal AI / Erly / PuffCount Inspired High-Energy App Landing Page.
Core Dials: DESIGN_VARIANCE: 8 | MOTION_INTENSITY: 7 | VISUAL_DENSITY: 4
```

Transform the web presence for **Temhiro (ተምህሮ)** into an unforgettable, high-converting, agency-grade digital experience. The interface must communicate authority, academic excellence, technological sophistication, and deep cultural resonance for Ethiopian high school scholars (Grades 9–12), EUEE matric candidates, university freshmen, and exit exam students.

Avoid all generic AI design tropes (no boring default SaaS blue `#3B82F6`, no generic Inter font, no standard centered hero over dark mesh, no 6-line wrapped text blocks, no generic glassmorphic blobs, no raw ASCII quotes, no em-dashes inside text, no cheap "SECTION 01" meta-labels). Instead, execute a **Cal AI & Erly Inspired Obsidian & Ethiopian Emerald** aesthetic with razor-sharp typography, fluid interruptible spring motion, gapless bento grid layouts, tactile data cards, and kinetic micro-interactions.

---

## 1. BRAND IDENTITY & POSITIONING MATRIX

| Attribute | Specification |
| :--- | :--- |
| **Product Name** | ተምህሮ / Temhiro |
| **Tagline** | Ethiopia’s #1 All-in-One Exam & Study App |
| **Core Value Proposition** | Master national matric exams (EUEE), university entrance thresholds (AAU UAT), and department exit exams with official MoE textbooks, interactive flashcard memory engines, and real-time Telegram synchronization. |
| **Target Audience** | Ethiopian High School Students (Grades 9–12), EUEE Candidates, Freshman University Students, Department Exit Exam Candidates. |
| **Aesthetic Extreme** | **Cal AI Obsidian & Ethiopian Emerald** — Deep OLED black surfaces, sharp geometric grid lines, metallic gold accent highlights, glowing electric cyan status indicators, and clean sans typography. |

---

## 2. COLOR PALETTE ARCHITECTURE & TOKENS

### Base Neutrals (OLED Dark Foundation)
* **Obsidian Background (`--bg-dark`)**: `#0A0D14` (Ultra-deep obsidian black baseline)
* **Surface Card Baseline (`--surface-card`)**: `#131926` (Precision dark slate surface)
* **Elevated Surface (`--surface-elevated`)**: `#1A2337` (Elevated interactive container)
* **Border Lines (`--border-crisp`)**: `rgba(255, 255, 255, 0.08)` / `#24304A`
* **Primary Text (`--text-primary`)**: `#F8FAFC` (Crisp high-contrast white)
* **Muted Secondary Text (`--text-muted`)**: `#94A3B8` (Subtle slate gray)

### Accent & Status Color System (Single-Palette Consistency Lock)
* **Ethiopian Emerald (`--emerald-primary`)**: `#10B981` (Primary action, progress bars, active states)
* **Emerald Dark Accent (`--emerald-dark`)**: `#059669` (Gradients, borders)
* **Deep Imperial Indigo (`--indigo-bg`)**: `#1E1B4B` (Hero card background depth)
* **Electric Cyan (`--cyan-glow`)**: `#38BDF8` (Interactive tags, metric badges)
* **Ethiopian Gold Accent (`--gold-accent`)**: `#F59E0B` (XP badges, star ratings, EUEE score highlights)
* **Crimson Alert (`--red-accent`)**: `#EF4444` (Exit exam warnings, timed exam urgency)

---

## 3. TYPOGRAPHY & HIERARCHY SYSTEM (APPLE OPTICAL + ANTI-SLOP DISCIPLINE)

### Typeface Selection
* **Primary Sans / UI Font**: `Plus Jakarta Sans` or `Outfit` or `Geist` — High-tech, ultra-clean geometric sans (Banned as primary: `Inter`, `Roboto`, `Arial`, `Space Grotesk`).
* **Ethiopic Typography**: `Noto Sans Ethiopic` — Native Ge'ez typography for authentic cultural resonance.

### Typographic Scale & Optical Tracking
* **Hero Headline (H1)**: `clamp(2.75rem, 5.5vw, 4.5rem)` — Bold 900 weight, `max-w-5xl`, `line-height: 1.05`, tight letter-spacing (`-0.03em`). **STRICT 2-LINE IRON RULE**: H1 container must be ultra-wide so headlines span at most 2–3 lines on desktop. Never 4+ lines.
* **Italic Descender Clearance**: When italic font is applied to a word containing descenders (`g, p, q, y`), enforce `line-height: 1.15` minimum with `pb-1` padding reserve so descenders are never clipped.
* **Section Title (H2)**: `clamp(1.75rem, 3.5vw, 2.75rem)` — Black 900 weight, uppercase with gold accent dot.
* **Body Text**: `1rem` (`16px`), max line length `65ch`, 1.6x line-height (`1.6rem`).
* **Micro Labels & Badges**: `0.75rem` (`12px`), tracking `+0.08em`, uppercase, Extra Bold 800 weight.

---

## 4. LANDING PAGE SECTION ARCHITECTURE & COPY SPECIFICATION (CAL AI / ERLY / PUFFCOUNT REFERENCE)

### Section 1: Navigation Top Bar (Cal AI Floating Glass Style)
* **Material**: `backdrop-filter: blur(20px) saturate(180%)`, `background: rgba(10, 13, 20, 0.75)`, top edge `1px solid rgba(255, 255, 255, 0.1)`. Height capped at `72px`.
* **Left**: Brand logo badge — `ተምህሮ` in Ge'ez calligraphy styled next to `TEMHIRO` in crisp geometric type with a live pulsing online status indicator.
* **Center**: Centered Desktop Nav — `Features`, `Curriculum`, `Top Scholars`, `FAQ`.
* **Right**: Action CTAs — `Telegram Sync` outline button + `Download App` primary emerald button.

### Section 2: Hero Section (Cal AI & Erly High-Impact Hybrid)
* **Social Proof Pill (Cal AI Pattern)**: Avatar group pill — `Loved by 50,000+ Ethiopian Students ⭐ 4.9`
* **Headline**: "Master EUEE & Matric With Just Your Phone." (Max 2 lines on desktop via `max-w-5xl`).
* **Subtext**: "Complete Grades 9–12 Ministry of Education textbooks, past exam questions, active recall flashcards, and unit notes — 100% functional offline." (Max 20 words).
* **Dual Store CTAs (Cal AI / PuffCount Pattern)**:
  * **App Store Badge**: Dark container with Apple icon, "Download on the App Store".
  * **Google Play Badge**: Dark container with Play Store icon, "GET IT ON Google Play".
* **Right Mobile App Showcase Container**:
  * Realistic mobile phone mockup displaying live app features (Grade 12 Physics, EUEE 2016 Matric score breakdown, 14-day study streak flame counter).

### Section 3: Interactive Feature Switcher (Cal AI "What does Cal AI include?" Pattern)
* **Headline**: "What does ተምህሮ include?"
* **Layout**: 2-Column Split.
  * **Left**: Dynamic phone display showcasing active feature graphics.
  * **Right**: Interactive clickable feature list cards:
    1. **Official FDRE MoE Textbooks**: Digital textbooks for Grade 9–12 Physics, Chemistry, Biology, Maths, and History with complete unit breakdowns.
    2. **EUEE & Matric Timed Exam Mode**: Practice with real national entrance question banks under authentic timed exam pressure and instant rationales.
    3. **Spaced Repetition Flashcards**: Active recall system engineered specifically for rapid Civics, Biology, and History memory retention.

### Section 4: High-Yield Curriculum Packages (Tabbed Matrix)
Interactive package switcher with 4 distinct academic tracks:
1. **EUEE Natural Science Prep** (Grade 9–12 Physics, Chemistry, Biology, Mathematics, English)
2. **EUEE Social Science Prep** (Grade 9–12 History, Geography, Economics, Civics, English)
3. **University Freshman Matrix** (Logic, General Psychology, Physics 101, Applied Calculus, Communicative English)
4. **Department & Exit Exam Blueprints** (Engineering, Health Sciences, Business & Economics Exit Exam Matrix)

### Section 5: Student Success Testimonials (Cal AI "Used by your favorite..." Pattern)
Verified high-achiever quote cards with real typographic quotes (no em-dashes inside body):
* **Hewan Solomon** (EUEE Score: `586/600` — AAU Medicine): *"Studying with these summaries and past questions allowed me to excel tremendously without an active mobile data subscription."*
* **Dagnachew K.** (EUEE Score: `579/600` — ASTU Computer Engineering): *"The timed exam simulator gave me true exam pressure. Best preparational software for high schoolers in Ethiopia!"*
* **Nardos Abebe** (EUEE Score: `581/600` — AAU Architecture): *"Flashcard spaced repetition is absolute magic for Civics and History memory requirements. Strongly recommend!"*

### Section 6: Interactive FAQ Accordion (PuffCount & Cal AI Pattern)
Accordion answering critical student questions with smooth height animations:
* *Does this platform support 100% offline study?*
* *How does the Telegram Bot integration work?*
* *Is the EUEE Prep package updated regularly with MoE requirements?*
* *How do I upgrade to the full school bundle?*

### Section 7: Final Conversion CTA (Hero Footer)
* **Headline**: "Ready to Conquer Your Entrance Exams?"
* **Subheadline**: "Join over 50,000 Ethiopian candidates elevating their academic standing today."
* **Primary Button**: `Download App Now`

---

## 5. APPLE FLUID MOTION & PHYSICS SPECIFICATIONS

### 1. Physics Springs over Easing Curves
All interactive transitions use interruptible spring physics rather than fixed CSS durations:
* **Default UI Spring**: `damping: 1.0` (critically damped, zero overshoot), `response: 0.35s` (snappy response).
* **Momentum / Flick Spring**: `damping: 0.8` (controlled subtle overshoot), `response: 0.4s` for momentum-driven drag or thrown elements.

### 2. Pointer Response & Direct Manipulation
* **Pointer-Down Feedback**: Buttons and cards must trigger `scale(0.96)` immediately on `pointerdown` / `:active`. Never wait for `click` / touch-up.
* **Velocity Handoff & Interruptibility**: Animations must start from the live presentation value and inherit ongoing pointer velocity, allowing users to grab and redirect motion mid-flight without jank or jumps.

---

## 6. PRE-FLIGHT QUALITY & COMPLIANCE CHECKLIST

- [x] **Cal AI Social Proof Pill**: Avatar row with rating ⭐ 4.9 pill badge.
- [x] **Cal AI Dual Store Badges**: Apple App Store & Google Play SVG buttons.
- [x] **Cal AI Interactive Feature Switcher**: 2-Column interactive feature selector.
- [x] **No 6-Line Hero Text**: H1 uses wide container (`max-w-5xl`) and stays within 2 lines.
- [x] **No Meta-Labels**: Zero instances of "SECTION 01", "QUESTION 05", or "PAGE 02".
- [x] **Button Contrast & CTA Wrap**: All CTA text fits on one line with WCAG AA 4.5:1 contrast against backgrounds.
- [x] **No AI-Purple Default**: Locked to Ethiopian Emerald (`#10B981`) and OLED Obsidian (`#0A0D14`).
- [x] **No Em-Dashes in Text**: Zero `—` or `--` em-dashes inside quote or body text.

---

### INSTRUCTIONS FOR THE CODE GENERATOR AGENT
Build the production web landing page inside `C:\Users\ananya\Desktop\temhiro-web\` adhering strictly to this refined prompt, incorporating Cal AI, Erly, and PuffCount reference architecture.
