# MeritPass
**Portable Prior-Learning & Portfolio Assessor with QR-Authenticated Digital Credentials for Displaced & Refugee Talent**

---

## Overview
**MeritPass** is a 100% self-contained, browser-based Recognition of Prior Learning (RPL) platform built to help refugees and displaced professionals verify their earned capabilities and carry a portable passport of merit when physical degrees, transcripts, or professional licenses were lost during displacement or go unrecognized in host countries.

Running entirely in the browser with **zero backend servers and zero API keys required**, MeritPass dynamically generates role-specific workplace scenario diagnostics, evaluates candidate responses with a weighted rubric engine across **Competency Tiers 1–5**, prescribes targeted micro-credential bridging roadmaps alongside **future career guidance and institutional referrals**, and issues a **tamper-evident MeritPass Digital Certificate** with a **SHA-256 cryptographic digest, candidate photo, and scannable QR code**.

---

## Why This Matters (Problem & Impact)
Globally, over **120 million forcibly displaced people** face systemic barriers to formal employment—creating widespread **"brain waste"** across host economies:

1. **Missing or Inaccessible Documentation:** Forced displacement separates engineers, analysts, healthcare workers, accountants, and skilled technicians from physical diplomas and transcripts.
2. **Host-Country Credential Delays:** Formal equivalency reviews often take months or years and carry prohibitive fees.
3. **Employer Verification Hesitation:** Hiring managers lack a fast, trustworthy way to validate hands-on competence when foreign employers or school records cannot be reached.

### Alignment with UN Sustainable Development Goals (SDGs)
* **SDG 4 (Quality Education):** Recognizes prior, non-formal, and experiential learning and maps targeted upskilling pathways.
* **SDG 8 (Decent Work & Economic Growth):** Connects vetted displaced talent with dignified, skill-matched employment.
* **SDG 10 (Reduced Inequalities):** Eliminates structural credential barriers and low-bandwidth exclusion for displaced job seekers.

---

## Key Features
* **Comprehensive Displaced Talent Profiling & Document Intake (Step 1):**
  * **Identity & Education:** Captures candidate **Full Name (or Alias)**, **Sex**, **Country of Origin**, **Highest Level Attended**, **ID Document Type** (*Refugee ID / Mandate Card, Asylum Seeker Pass, National ID, Passport, Camp/NGO Registration ID*), and **ID Number / Reference Code**.
  * **Professional Background & Referees:** Records **Target Job Role**, **Years of Practical Experience**, **Displacement & Credential Context**, and **Employer or Trainer Reference** details (*Referee Name & Title, Organization/TVET, and Phone/Email*).
  * **Multi-Format Uploads & Work Samples:** Supports uploading a **Passport-Size Photo** (embedded onto the MeritPass certificate and PNG export), **CV / Resume**, and **Portfolio File**, plus pasted code, SQL, or workflow samples.
* **Dynamic Multi-Sector Scenario Diagnostic (Step 2):**
  * Automatically detects the candidate's occupational domain (**Software & Data**, **Clinical & Community Health**, **Technical Trades & Engineering**, **Finance & Supply Chain**, or **Applied Operations**) from their profile and uploaded files, generating **5 practical workplace scenarios**—including a direct audit of their submitted work sample.
* **Rubric Scoring, Bridging Roadmap & Career Referrals (Step 3):**
  * Scores each response out of 20 (100 total) based on technical domain markers, structured problem-solving steps, and depth, assigning **Competency Tiers 1–5** (*Foundational Practitioner* to *Principal Lead*).
  * Generates an **Employer-Ready Verification Brief**, a **Stipend-Eligible Micro-Credential Bridging Roadmap**, and a **Career Advice, Future Choices & Referral Pathways** section connecting candidates to TVET RPL centers, NGO skilling hubs, and skills-first hiring networks.
* **QR-Authenticated MeritPass Certificate & Auto-Reset Workflow:**
  * Computes a unique **MeritPass ID (`MP-...`)** and **SHA-256 cryptographic digest** in the browser via the Web Crypto API, embedding the candidate's photo, identity, ID document details, education level, referee contact, verified role, and score.
  * Renders a scannable **QR code** (`qrcodejs`) paired with an interactive **Employer MeritPass Verification Modal** (`?verify=1`).
  * Supports **MeritPass PNG Certificate Download**, **Print / Save PDF**, and **Signed JSON Export**—automatically displaying a completion confirmation banner and resetting the session for the next candidate after download.

---

## Project Structure
```text
meritpass/
├── index.html   # Brand header with SVG logo, 3-step intake & assessment UI, MeritPass certificate & verification modal
├── style.css    # Responsive layout, form/upload/card styling, certificate design & print CSS
├── app.js       # Local domain engine, file reader, rubric evaluator, career referrals, SHA-256 QR generator & auto-reset
└── README.md    # Project documentation