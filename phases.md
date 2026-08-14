# NGO Needs Board – MVP Build Phases

**Problem Statement:** A platform that connects NGOs with donors and volunteers by displaying their current needs in one place.

**Stack:** MERN (MongoDB, Express.js, React... using HTML/CSS/JS frontend + Node/Express backend)

---

## ✅ Phase 1 – Landing Page (Frontend Only)
**Goal:** Build a stunning, responsive landing page that sells the product.

**Files:**
- `frontend/index.html` – Landing page structure
- `frontend/css/style.css` – All styling (custom + design system)
- `frontend/js/main.js` – Animations, smooth scroll, mobile nav

**Sections:**
- Navbar (logo + nav links + CTA button)
- Hero section (headline, subtext, two CTA buttons)
- Stats bar (NGOs registered, volunteers, donations collected)
- How It Works (3-step process with icons)
- Featured Needs (static cards showing sample NGO needs)
- Categories (Food, Education, Health, Shelter, etc.)
- Testimonials
- Footer (links, social, newsletter)

---

## ✅ Phase 2 – Auth Pages (Frontend Only)
**Goal:** Build Login and Register pages for NGOs, Donors, and Volunteers.

**Files:**
- `frontend/login.html`
- `frontend/register.html`
- `frontend/css/auth.css`
- `frontend/js/auth.js`

**Features:**
- Role selection (NGO / Donor / Volunteer)
- Form validation (client-side)
- Animated transitions between login/register

---

## ✅ Phase 3 – Dashboard Pages (Frontend Only)
**Goal:** Build role-based dashboards with static UI.

**Files:**
- `frontend/dashboard-ngo.html` – NGO posts needs, sees responses
- `frontend/dashboard-donor.html` – Donor sees needs, pledges
- `frontend/dashboard-volunteer.html` – Volunteer sees opportunities
- `frontend/css/dashboard.css`
- `frontend/js/dashboard.js`

**Features:**
- Sidebar navigation
- NGO: Post a Need form (title, category, urgency, description, target amount)
- Donor: Browse needs, filter by category, urgency
- Volunteer: Browse opportunities, sign up button

---

## ✅ Phase 4 – Needs Board (Core Feature, Frontend)
**Goal:** The main needs listing page with filters and search.

**Files:**
- `frontend/needs-board.html`
- `frontend/css/board.css`
- `frontend/js/board.js`

**Features:**
- Search bar
- Filter by: Category, Urgency, Location, NGO
- Card grid layout (each card: NGO name, need title, category badge, urgency, progress bar, CTA)
- Pagination / infinite scroll

---

## ✅ Phase 5 – Backend Setup (Node + Express + MongoDB)
**Goal:** REST API foundation.

**Files:**
- `backend/server.js`
- `backend/config/db.js`
- `backend/.env`
- `backend/package.json`

**APIs:**
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET  /api/needs` – all needs (with filters)
- `POST /api/needs` – create a need (NGO only)
- `PUT  /api/needs/:id` – update need
- `DELETE /api/needs/:id` – delete need

---

## ✅ Phase 6 – Backend Models & Full Integration
**Goal:** MongoDB models + connect frontend to API.

**Files:**
- `backend/models/User.js`
- `backend/models/Need.js`
- `backend/routes/auth.js`
- `backend/routes/needs.js`
- `backend/middleware/auth.js`

**Features:**
- JWT authentication
- Protected routes
- Real data on needs board
- NGO can post/manage needs
- Donor/Volunteer can respond

---

## 🔜 Phase 7 – Polish & Deployment
**Goal:** Final touches and deploy.

- Responsive audit (mobile/tablet)
- Loading states, empty states, error handling
- Deploy frontend (Netlify / Vercel)
- Deploy backend (Render / Railway)
- Deploy MongoDB (MongoDB Atlas)

---

## ⏱️ 3-Hour Timeline

| Time       | Phase         |
|------------|---------------|
| 0:00–0:30  | Phase 1 – Landing Page |
| 0:30–1:00  | Phase 2 – Auth Pages |
| 1:00–1:30  | Phase 3 – Dashboards |
| 1:30–2:00  | Phase 4 – Needs Board |
| 2:00–2:45  | Phase 5 & 6 – Backend + Integration |
| 2:45–3:00  | Phase 7 – Polish |
