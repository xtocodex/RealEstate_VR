# REALESTATE_VR — Claude Code Context File
# This file is read automatically by Claude Code on every session.
# Last updated: April 2026

---

## PROJECT OVERVIEW
This is a React + Firebase web dashboard called "NB Dashboard" for a 
real-estate VR company called Nelachala Homes. It manages a role-based 
user hierarchy. The repo is named RealEstate_VR but the current 
implemented product is an admin dashboard — VR/3D features are not yet built.

---

## TECH STACK
- Frontend: React 19 + Vite 8
- Styling: Tailwind CSS v4 + inline styles (dark theme)
- Router: react-router-dom v7
- State: React Context (AuthContext) + useState
- Backend: Firebase 12 (Firestore only — Firebase Auth is NOT used)
- Language: JavaScript / JSX
- Package manager: npm

---

## DESIGN SYSTEM (Figma dark theme)
- Primary background: #030712
- Card background: #111827
- Border: #1F2937
- Accent / primary: #6366F1
- Text primary: #F9FAFB
- Text muted: #9CA3AF
- Success: #10B981
- Warning: #F59E0B
- Font: Inter (Google Fonts)
- Border radius: 8px inputs, 12px cards, 16px modals
- All new components MUST follow this dark theme

---

## FIRESTORE COLLECTIONS
- admins — admin users
- builders — builder users (has company_name, address, phone)
- salesmanager — sales manager users (has phone)
- members — member users
- players — VR session players (READ ONLY from dashboard)
  - fields: name, phoneNumber, bhk, building, totalSessions, createdAt
  - subcollections: sessionData, spawnPointTotals, voiceRecordings

---

## USER HIERARCHY
admin → creates builders
builder → creates sales managers (created_by = "email | CompanyName")
sales_manager → creates members (created_by = "email | CompanyName")

created_by field format: "email@example.com | CompanyName"
Document ID = user's email (NOT auto-generated UUID)

---

## AUTH SYSTEM
- NO Firebase Auth — login is custom Firestore email+password lookup
- Session stored in localStorage under key: nb_user
- Session shape:
  {
    docId, role, email, type, 
    created_by, name, company_name
  }
- AuthContext exposes: profile, role, loading, login(), logoutUser()

---

## ROLES
- admin
- builder
- sales_manager
- member

---

## FILE STRUCTURE
src/
├── App.jsx                  — root, AuthProvider + Routes
├── main.jsx                 — entry point
├── index.css                — Tailwind import + Inter font
├── assets/                  — static assets (hero.png etc)
├── components/
│   ├── CreateUserModal.jsx  — modal for creating users (builder gets extra company fields, SM gets phone)
│   ├── Layout.jsx           — sidebar + main content shell, owns activePage state, passes via render prop
│   ├── ProtectedRoute.jsx   — auth gate, redirects to / if no session
│   ├── Sidebar.jsx          — role-based nav, active page highlight, sign out
│   ├── StatsCard.jsx        — metric card with icon, label, value
│   └── UserTable.jsx        — reusable table with columnKeyMap, dynamic columns, add/delete actions
├── context/
│   └── AuthContext.jsx      — session context, loads from localStorage on mount
├── firebase/
│   ├── authService.js       — loginWithEmail, createUser, deleteUser, session helpers, hierarchy queries
│   ├── config.js            — Firebase init, exports db and auth
│   └── userService.js       — getPlayers, and re-exported hierarchy queries
├── hooks/                   — empty, reserved for future custom hooks
└── pages/
    ├── Dashboard.jsx        — main dashboard, getSectionConfig(), fetchData(), fetchPlayersData()
    ├── Login.jsx            — login form with role selector grid
    └── NotFound.jsx         — 404 page

---

## KEY PATTERNS & CONVENTIONS
1. Functional components only, no class components
2. Relative imports only, no path aliases
3. Tailwind utility classes + inline styles (dark theme values hardcoded)
4. Auth: always check profile and role from useAuth() hook
5. Service functions return { data, error } shape — always handle error
6. createUser uses setDoc(doc(db, collection, email), data) — email as doc ID
7. Before setDoc, always getDoc to check existence — prevent silent overwrite
8. columnKeyMap in UserTable maps display headers to Firestore field names
9. Layout passes activePage to Dashboard via render prop children function
10. Players section is READ ONLY — no add/delete

---

## IMPLEMENTED FEATURES (complete)
- Login with role detection across 4 collections
- Session persistence + restore on refresh
- ProtectedRoute + 404
- Role-based sidebar navigation (wired to content)
- Role-based stats cards
- Full CRUD — create/delete users per role
- Email duplicate check before save
- Phone validation (builder + SM) — regex /^[6-9]\d{9}$/ (strict Indian mobile: starts 6–9, exactly 10 digits)
- Builder extra fields — company_name, address, phone
- SM extra field — phone
- created_by chain with email | CompanyName format
- Players read-only table (fetched independently on mount)
- Dark theme across all 7 components
- Firestore security rules updated

---

## PENDING FEATURES (from checklist)
- [ ] Buyer registration form (Item 9)
- [ ] Session timer on dashboard (Item 10)
- [ ] Post-session summary screen with dwell time chart (Item 11)
- [ ] CSV export of session data (Item 14)
- [ ] Tablet UI fixes (Item 8)

---

## IMPORTANT RULES FOR CLAUDE CODE
1. NEVER change logic when only styling is requested
2. NEVER use addDoc — always use setDoc with email as document ID
3. NEVER introduce new state management (no Redux, no Zustand)
4. NEVER add new npm packages without asking first
5. ALWAYS follow the dark theme color values above
6. ALWAYS return { data, error } from service functions
7. ALWAYS check for email existence before createUser
8. Players collection is READ ONLY — never write to it
9. Firebase Auth is NOT used — do not add Firebase Auth flows
10. Keep all Firebase logic inside src/firebase/ only


---

## CHANGELOG
> Updated by Claude Code at the end of every development session before git push.
> Format: Date — what changed — which files were affected.

---

### April 18, 2026
- Project initialized — React 19 + Vite + Firebase setup
- Files: package.json, vite.config.js, src/main.jsx, src/App.jsx

### April 18–19, 2026
- Login system built — custom Firestore email/password lookup
- Session persistence via localStorage (key: nb_user)
- AuthContext created — exposes profile, role, loading, login(), logoutUser()
- ProtectedRoute added — redirects unauthenticated users to /
- Files: authService.js, AuthContext.jsx, ProtectedRoute.jsx, Login.jsx

### April 19–20, 2026
- Role-based dashboard built — admin, builder, sales_manager views
- Hierarchy queries implemented — getAllUsersUnderAdmin, getSalesManagersByBuilder, getMembersBySalesManager
- Stats cards, UserTable, CreateUserModal components built
- Sidebar navigation wired to content via render prop in Layout.jsx
- Files: Dashboard.jsx, Layout.jsx, Sidebar.jsx, StatsCard.jsx, UserTable.jsx, CreateUserModal.jsx, userService.js

### April 20–21, 2026
- Dark theme UI applied across all 7 components — based on Figma spec
- Inter font added via Google Fonts in index.css
- Login page redesigned — role selector grid, input focus states, background glow
- Files: index.css, Login.jsx, Layout.jsx, Sidebar.jsx, Dashboard.jsx, StatsCard.jsx, UserTable.jsx, CreateUserModal.jsx

### April 21, 2026
- Builder extra fields added — company_name, address, phone saved to Firestore
- Sales Manager phone field added
- created_by format changed to "email | CompanyName" chain
- company_name added to localStorage session
- All hierarchy queries updated to use full created_by string
- Document ID changed from addDoc (UUID) to setDoc with email as ID
- Files: authService.js, userService.js, CreateUserModal.jsx, Dashboard.jsx

### April 22, 2026
- Email duplicate check added — getDoc before setDoc in createUser
- Phone validation added — regex /^\+?[0-9]{7,15}$/ in CreateUserModal
- Inline phone error message with clear-on-retype behavior
- Files: authService.js, CreateUserModal.jsx

### April 23, 2026
- Players section added — reads from players Firestore collection
- getPlayers() added to userService.js
- Players added to sidebar for all roles (currently hidden — commented out)
- Players table columns: Name, Phone Number, BHK, Building, Total Sessions, Created At
- columnKeyMap added to UserTable for Firestore field name mapping
- data = [] default prop added to UserTable to prevent crash on late load
- Files: userService.js, Sidebar.jsx, Dashboard.jsx, UserTable.jsx

### April 24, 2026
- Firestore security rules updated — removed Firebase Auth dependency
- All dashboard collections set to allow read/write: true
- Players subcollections (sessionData, spawnPointTotals, voiceRecordings) rules preserved

### April 27, 2026
**userService.js — hierarchy query refactor (parallel fetching + created_by format fix)**
- Added `getCreatedByCandidates(value)` helper: accepts a string or user object, generates all
  valid `created_by` candidates (plain email + "email | company_name" variant)
- Added `getUsersByCreatedBy(collectionName, createdBy)` generic helper: runs all candidate
  queries in parallel via Promise.all, deduplicates results via Map keyed on docId
- Refactored `getBuildersByAdmin`, `getSalesManagersByBuilder`, `getMembersBySalesManager`
  to delegate to the new shared helper instead of inlining Firestore queries
- Refactored `getAllUsersUnderAdmin`: replaced nested serial for-loops with two levels of
  Promise.all — SM fetch and member fetch now both run fully in parallel
- Files: src/firebase/userService.js

**Dashboard.jsx — builder fetch parallelised**
- Builder role branch in `fetchData()`: replaced serial `for...of` loop for fetching members
  under each SM with `Promise.all` + `flatMap` — consistent with the userService refactor
- Files: src/pages/Dashboard.jsx

**CreateUserModal.jsx — phone UI redesign + email validation added**
- Phone field for Builder and Sales Manager redesigned: split input with a static +91 prefix
  badge; `handlePhoneChange` strips non-digits and caps input at 10 characters
- Phone stored to Firestore with country code prepended: `+91${phone}` (was stored raw)
- Phone validation regex tightened: `/^\+?[0-9]{7,15}$/` → `/^[6-9]\d{9}$/`
  (now enforces Indian mobile format strictly)
- Added `emailError` state and inline email validation on submit (regex check before Firestore
  call); error shown inline below the email field, clears on retype — previously no email
  format check existed
- Email value is trimmed before submission
- Files: src/components/CreateUserModal.jsx

**Sidebar.jsx — whitespace only**
- Trailing newline added; no functional change
- Files: src/components/Sidebar.jsx

---

