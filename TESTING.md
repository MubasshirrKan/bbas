# Comprehensive Testing Guide: Bangladesh Building Approval System

This document outlines the step-by-step Quality Assurance (QA) and testing procedures for verifying every submodule of the Bangladesh Building Approval System (BBAS). Follow these flows to ensure the application acts as specified.

---

## 1. System Setup & Compilation Checks

### 1.1 Development Server Start
- **Action**: Run `npm run dev` in the terminal.
- **Expected Result**: Server starts on `localhost:3000` without critical errors. Next.js compiles the app router properly.

### 1.2 Prisma Database Sync
- **Action**: Run `npx prisma db push`.
- **Expected Result**: Successfully connects to Neon PostgreSQL. Command outputs `The database is already in sync with the Prisma schema` (or generates tables if run freshly).

---

## 2. Authentication Flow Testing

### 2.1 Owner Registration Page (`/register`)
- **Validation Check**: Attempt to type an invalid phone number (e.g., `123`, not starting with `01`).
  - **Expected Result**: Red error text displays: "Must be valid Bangladesh number starting with 01".
- **Validation Check**: Type password `< 12` characters.
  - **Expected Result**: Disables "Register" button, shows "Minimum 12 characters".
- **Action**: Enter a valid 01XXX phone, >12 char password, matching confirm password, and check the aggreement box. Click Register.
  - **Expected Result**: Transitions smoothly to the "OTP Verification" step.
- **OTP Mock Check**: Enter `123456`.
  - **Expected Result**: Redirects successfully to `/login`.

### 2.2 User Login (`/login`)
- **Negative Test**: Enter unregistered email and password.
  - **Expected Result**: Highlights standard rejection `Invalid credentials`.
- **Positive Test**: Enter the newly registered credentials.
  - **Expected Result**: Successful JWT allocation stored in `localStorage`, followed by a reroute to `/owner/dashboard`.

---

## 3. Owner Portal (Applicant Experience)

### 3.1 Owner Dashboard (`/owner/dashboard`)
- **Action**: View dashboard immediately after first login.
- **Expected Result**: Stats cards read `0`. A "Start your first application" zero-state card is visible. 
- **Action**: Click `+ New Application`.
  - **Expected Result**: Routes to `/owner/application/new`.

### 3.2 Multistep Application Wizard (`/owner/application/new`)
- **Step 1 (Project Info)**: Ensure "Next" is disabled until *Project Name* and *Building Type* are filled.
- **Step 2 (Land Info)**: Fill Address and Area. 
- **Step 3 (Green Initiatives)**: Select checkboxes (Solar, Rainwater). Verify UI checks correctly.
- **Step 4 (Document Upload)**:
  - **Drag-and-Drop Check**: Drag a sample PDF `< 10MB` into the dashed box.
  - **Expected Result**: File appears below with a green checkmark, size calculated accurately, marked as "Pending verification".
  - **Negative File Check**: Try uploading a `.txt` file.
  - **Expected Result**: Upload fails/ignores file based on allowed MIME types (`.pdf, .jpg, .png`).
- **Step 5 (Review & Submit)**:
  - **Action**: Check the declaration box and hit "Submit Application".
  - **Expected Result**: Fires API to backend. A browser alert confirms `Application submitted! Your number is: RAJ-XXXX`, routing back to Dashboard.

### 3.3 Dashboard Update Verification
- **Expected Result**: Dashboard total applications increases by `1`. Status shows as `PENDING`, and progress circle updates.

---

## 4. Admin Portal & Workflow

### 4.1 Admin Viewing (`/admin/dashboard`)
*Note: You may need to manually flip a user’s `userType` to `ADMIN` in Neon or recreate a login script bypassing roles to see this natively, or just manually navigate the URL.*
- **Table Controls**: Ensure the new `RAJ-XXXX` application is listed. 
- **Search Test**: Type `RAJ-` in the search box. Verify the table reacts instantly (React state filtering).
- **Navigation**: Click "Review" on the app.

### 4.2 Application Split-View (`/admin/application/[id]`)
- **Visuals Check**: Left side renders Documents & Issues. Right side renders Officer Controls and assignment details.
- **Workflow State Management**: Click `Move to Next Stage`.
  - **Expected Result** *(Mockable)*: The backend `workflowService` calculates if the stage can advance (e.g., verifying `FIRE_NOC` at Stage 5). 
- **Tabs Component**: Click across `Details`, `Documents`, `Issues`, `Timeline` to ensure React renders the correct internal sub-components seamlessly without full page refreshes.

### 4.3 Analytics (`/admin/analytics`)
- **Action**: Load the analytics pane.
- **Expected Result**: Recharts library renders the 30-Day Submissions Line Graph, Status Pie Chart, and Processing Time Bar Chart correctly without DOM height collapsing.

---

## 5. AI Integration Testing

### 5.1 Document Analysis Strategy
- **Action**: Trigger via Batch Analysis dashboard (`/admin/batch`) by hitting "Start Analyzing Selected".
- **Expected Result**: Progress bar goes from 0 to 100 within ~4 seconds.
- **Behind-The-Scenes Component**: Triggers `/api/ai/analyze-document`. If a live image is sent, it hits `gemini-1.5-pro`.

### 5.2 AI Chat Assistant (`/admin` and `AIChatPanel`)
- **Action**: Open an Application Review page, locate the AI Chat Panel on the side (if mounted) or use the mock pane.
- **Context Injection Check**: Ask: *"What are the critical issues with this application?"*
  - **Expected Result**: The frontend relays this to `POST /api/ai/chat`. The server pulls the `BuildingApplication` from Prisma, merges it into the System Prompt, and routes to Gemini.
  - **Success Path**: Gemini replies intelligently about "FAR limit exceeding" based on the DB schema.
- **Fallback Chaos Test**: 
  - **Action**: Into `.env`, scramble `GEMINI_API_KEY=AIzaSy...abc123_invalid`. Restart server. Send a chat.
  - **Expected Result**: The Node server catches `4xx` from Google, throws an error, trips the `catch` block, and seamlessly transmits the history to `OpenRouter (openai/gpt-4o)` using `OPENROUTER_API_KEY`. The frontend UI remains blissfully unaware there was a system shift and displays the text perfectly.

---

## 6. Global Site Features

### 6.1 Theme Toggling
- **Action**: Click the Sun/Moon icon in the top right navbar.
- **Expected Result**: React applies the `dark` class to HTML. `globals.css` triggers cascading `--bg-primary` transitions. Check the Login page input borders and charts for contrast readability.

### 6.2 Internationalization (i18n)
- **Action**: Switch the dropdown from `English` to `বাংলা` on the login screen.
- **Expected Result**: Language toggles via `react-i18next`. (For production, ensure the `src/i18n/locales/bn.json` is fully populated with text schemas matching the component strings). 

---

If all tests yield the **Expected Results**, the system architecture is stable and ready for final deployment.
