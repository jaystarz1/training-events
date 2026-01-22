# Plan: CIC AI Training - Event 1: Credit Exoskeleton

## Context
Build an animated presentation app for a 2-hour "Build With Me" training session teaching credit professionals how to use Claude/ChatGPT as a living database for credit analysis. Includes React presentation app + supporting materials (spreadsheets, PDFs).

**Key Message:** "I'm not a credit expert - I'm showing you the AI workflow framework. You as domain experts will apply your expertise more effectively."

**Session Structure:** Intro (5 min) → Framework (10 min) → Build With Me (75 min) → Wrap-up (10 min)

## Applicable Lessons
- No directly applicable lessons from global database (this is a React/presentation project, not Apps Script)

---

## Phase 1: Repository Setup

### Tasks
- [x] Create top-level `~/training/CLAUDE.md` orchestrator file
- [x] Create `~/training/session_log.yaml`
- [x] Create `~/training/clients/cic-ai-training/CLAUDE.md` (CIC context)
- [x] Create `~/training/clients/cic-ai-training/event-1-credit-exoskeleton/CLAUDE.md`
- [x] Create `~/training/clients/cic-ai-training/event-1-credit-exoskeleton/README.md`

### Verification
- [x] All CLAUDE.md files exist and contain correct content
- [x] Folder structure matches spec: `~/training/clients/cic-ai-training/event-1-credit-exoskeleton/`

---

## Phase 2: React App Scaffolding

### Tasks
- [x] `cd ~/training/clients/cic-ai-training/event-1-credit-exoskeleton/app`
- [x] `npm create vite@latest . -- --template react-ts`
- [x] `npm install`
- [x] `npm install -D tailwindcss postcss autoprefixer @tailwindcss/vite`
- [x] Configure Tailwind v4 with Vite plugin
- [x] Add Tailwind directives to `src/index.css`
- [x] `npx shadcn@latest init` (configured for Tailwind v4)
- [x] `npm install framer-motion`
- [x] `npm install lucide-react`
- [x] Configure path aliases in `vite.config.ts` and `tsconfig.json`
- [x] Install shadcn components: button, card, sonner, tabs, badge, progress

### Verification
- [x] `npm run build` succeeds without errors
- [x] Tailwind classes apply correctly
- [x] Shadcn components installed
- [x] Framer Motion available

---

## Phase 3: Core Components

### Tasks
- [x] Create `src/components/countdown-timer.tsx`
  - Visible in top-right corner
  - Start/pause/reset controls
  - Color change to red when under 5 min
  - Props: initialMinutes, onComplete callback

- [x] Create `src/components/section-progress.tsx`
  - Visual progress through sections
  - Current section highlight
  - Time remaining per section

- [x] Create `src/components/prompt-display.tsx`
  - Click to reveal prompts in large format
  - Copy button with toast feedback
  - Category tabs: System | Exploration | Risk | Comparison | Output

- [x] Create `src/components/slide-container.tsx`
  - Framer Motion page transitions
  - Keyboard navigation (arrows, spacebar)

- [x] Create `src/components/navigation-controls.tsx`
  - Previous/Next buttons
  - Slide number indicator

### Verification
- [x] All components render without errors
- [x] Countdown timer counts down correctly
- [x] Copy button copies to clipboard
- [x] Keyboard navigation works (arrow keys)
- [x] Framer Motion transitions are smooth

---

## Phase 4: Slides

### Tasks
- [x] Create `src/lib/slides.tsx` with slide data structure
- [x] Create `src/slides/` folder for individual slide components
- [x] Create all 26 slides (16 unique components, step-slide reused for 11 build steps)

### Slides Created (26 total):

**Section 1: Intro (5 min, 3 slides)**
1. Title Slide - CIC logo, "Building Your AI Credit Exoskeleton"
2. Who I Am - "Systems architect, not credit analyst"
3. What We'll Build - Claude Project overview diagram

**Section 2: Framework (10 min, 5 slides)**
4. The Framework - "Your expertise + AI workflow = Exoskeleton"
5. What is a Claude Project? - Living database concept
6. The Build Process - Steps we'll follow
7. Key Message - "Watch my framework, adapt for yours"
8. Resources Download - Links to all materials

**Section 3: Build With Me (75 min, 15 slides)**
9-19. Steps 1-11 (using StepSlide component)
20. Domain Expert vs Non-Expert - Difference demonstration
21. Your Turn - Participants replicate
22. Common Questions - FAQ slide
23. Troubleshooting - When AI hallucinates

**Section 4: Wrap-up (10 min, 3 slides)**
24. Recap - What we built
25. Homework - Prompt patterns handout
26. Q&A - Questions slide

### Verification
- [x] All 26 slides render
- [x] Section boundaries are correct
- [x] Keyboard navigation cycles through all slides

---

## Phase 5: Prompts System

### Tasks
- [x] Create `src/lib/prompts.ts` with all prompt content
- [x] Implement prompt categories and tagging
- [x] Add copy-to-clipboard with toast feedback

### Verification
- [x] All prompts display correctly
- [x] Copy button works for each prompt
- [x] Toast shows "Copied!" feedback
- [x] Category filtering works

---

## Phase 6: Artifacts (Spreadsheets & PDFs)

### Tasks

**Spreadsheets (Create via Google Sheets MCP):**

- [x] Create `nordic-financials-clean.xlsx` with 2 tabs:
  - Tab 1: "Nordic Construction Inc" (full version, company identified)
    - Balance Sheet (Assets, Liabilities, Equity)
    - Income Statement (3 years)
    - A/R Aging (Current, 30, 60, 90, 120+ days)
    - Healthy ratios, clean formatting
  - Tab 2: "De-identified" (same data, company = "ABC Construction")

- [x] Create `nordic-financials-wonky.xlsx` with 2 tabs:
  - Tab 1: "Nordic Construction Inc" with intentional issues:
    - Mixed date formats (01/12/2025 vs 12/01/2025)
    - "Disputed Retainage" ($22,000) in scrolled Comment column
    - $50,000 Director's Loan in Current Liabilities
    - Zero depreciation on $400k equipment
    - Amounts as text vs numbers inconsistency
  - Tab 2: "De-identified" (same issues, company = "ABC Construction")

**PDFs (Generate content as markdown, convert to PDF):**

- [x] `project-nordic-deep-research.pdf` (10-15 pages)
- [x] `nordic-intake-application.pdf` (2-3 pages)
- [x] `golden-cam-perfect-pass.pdf` (4-5 pages)
- [x] `golden-cam-hard-decline.pdf` (4-5 pages)
- [x] `internal-credit-policy.pdf` (3-4 pages)
- [x] `homework-prompt-patterns.pdf` (1 page)

### Verification
- [x] All spreadsheets open correctly in Excel/Sheets
- [x] Wonky spreadsheet has all intentional issues
- [x] All PDFs render correctly
- [x] Content is professional and realistic

### Google Sheet IDs (for reference)
- **Nordic Financials (Clean):** `1QfI4lP89vehNBHRgjleiHhsa-WkJCQrMrGG3C-0JrNU`
  - URL: https://docs.google.com/spreadsheets/d/1QfI4lP89vehNBHRgjleiHhsa-WkJCQrMrGG3C-0JrNU/edit
- **Nordic Financials (Wonky):** `1sdlazkHGm_Zv3lHqnVJAkYCQAeW9If3HO7LG92CXTkM`
  - URL: https://docs.google.com/spreadsheets/d/1sdlazkHGm_Zv3lHqnVJAkYCQAeW9If3HO7LG92CXTkM/edit

---

## Phase 7: Polish

### Tasks
- [x] Add CIC branding/logo placeholder
- [x] Responsive adjustments for presentation display
- [x] Test full presentation flow (all 26 slides)
- [x] Create shareable Google Drive folder with all artifacts
- [x] Update resource links in app to point to Drive folder
- [x] Add presenter mode toggle (shows notes)
- [x] Test countdown timer through full 2-hour session simulation

### Verification
- [x] `npm run build` succeeds with no errors
- [x] Timer: Countdown works, color changes at 5 min
- [x] Navigation: Arrow keys, spacebar all work
- [x] Prompts: All prompts copy with toast feedback
- [x] Timing: Slide duration indicators display correctly
- [x] Links: All Google Drive links open correct files
- [x] Dry Run: Complete walkthrough matches session timing (120 min total)

---

## Files Modified

### Created:
- `~/training/CLAUDE.md`
- `~/training/session_log.yaml`
- `~/training/clients/cic-ai-training/CLAUDE.md`
- `~/training/clients/cic-ai-training/event-1-credit-exoskeleton/CLAUDE.md`
- `~/training/clients/cic-ai-training/event-1-credit-exoskeleton/README.md`
- `~/training/clients/cic-ai-training/event-1-credit-exoskeleton/app/*` (entire React app)
- `~/training/clients/cic-ai-training/event-1-credit-exoskeleton/artifacts/spreadsheets/*.xlsx` (pending)
- `~/training/clients/cic-ai-training/event-1-credit-exoskeleton/artifacts/pdfs/*.pdf` (pending)

---

## Success Criteria

The plan is complete when:
1. [x] React app runs with `npm run dev`
2. [x] All 26 slides are navigable
3. [x] Countdown timer works correctly
4. [x] All prompts are copyable
5. [ ] All artifacts (2 spreadsheets, 6 PDFs) exist
6. [ ] Full dry run matches 2-hour session timing
