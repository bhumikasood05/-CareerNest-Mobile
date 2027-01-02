# CareerNest Mobile

> **Auspify Technologies Internship · Task 3 — Mobile App Prototype Design**

CareerNest Mobile is a high-fidelity, mobile-first student career companion built with React, Vite, Tailwind CSS, and Framer Motion. It helps university students discover internships, track applications, build professional skills, plan weekly learning goals, and stay placement-ready — all in one calm, thumb-friendly mobile experience.

![React](https://img.shields.io/badge/React-19-292B68?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-7457F5?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-A99BFF?style=flat-square&logo=framer&logoColor=20212B)

---

## Preview

| Onboarding (Slide 1 of 3) | Learning & Skill Tracks |
| :---: | :---: |
| ![CareerNest Onboarding Screen](docs/screenshots/onboarding.png) | ![CareerNest Learning Screen](docs/screenshots/learning.png) |

> On desktop screens, the prototype renders inside a centered mobile device frame with live **`375px` / `390px` / `430px`** viewport toggles. On real mobile screens, it expands seamlessly edge-to-edge.

---

## Design Language

Inspired by Linear Mobile, Notion, Duolingo, Headspace, and modern fintech apps:

| Token | Hex | Role |
| :--- | :--- | :--- |
| **Deep Indigo** | `#292B68` | Primary brand, CTAs, active tabs |
| **Lavender** | `#A99BFF` | Secondary accents, subtle borders |
| **Electric Violet** | `#7457F5` | Interactive highlights, progress bars |
| **Soft Off-White** | `#F8F8FC` | App background canvas |
| **Surface White** | `#FFFFFF` | Rounded cards & bottom sheets |
| **Deep Charcoal** | `#20212B` | Primary typography |
| **Emerald Green** | `#10B981` | Success states, streaks & readiness |

Typography pairs **`Plus Jakarta Sans`** for headings/display hierarchy with **`Inter`** for clean body copy.

---

## Screens & Features

1. **Splash Screen** — Animated CareerNest SVG mark, tagline, progress indicator, and auto-transition (tap to skip).
2. **Onboarding Flow** — Three animated slides (*Organize Your Career.*, *Discover Opportunities.*, *Build Your Future.*) with custom illustrations, pagination dots, Skip, and Continue/Get Started.
3. **Authentication** — Welcome, Login, and Sign-up flows with form validation, password visibility toggle, loading states, and visual Google/LinkedIn social login buttons.
4. **Home Dashboard** — Personalized greeting, profile avatar, daily streak pill, notification bell, radial Career Readiness score, quick stat strip, active applications, interactive daily learning goals, skill progress cards, weekly activity chart, and recommended sample opportunities carousel.
5. **Internship Discovery (Explore)** — Search bar, category filter chips, Saved filter toggle, clearly badged **Sample Opportunity** cards, bookmarking, and full detail screen with **Apply Now (Sample)** CTA that adds directly to the tracker.
6. **Internship Tracker (Applications)** — Search, status filter chips with live counts, Add/Edit bottom sheets, application detail screen with live status updates, notes, and delete interaction.
7. **Skill Development** — Active and completed skill tracks, progress bars, Add Skill sheet, and Skill Detail view with toggleable learning milestones and inline add-milestone input.
8. **Weekly Learning Planner** — Interactive 7-day calendar strip, daily goal completion toggles, overall weekly progress bar, and Add Learning Goal sheet.
9. **Profile** — Student avatar, bio, live profile completion progress bar, education details, skills & career interest tags, Edit Profile sheet, plus prototype controls (Replay Onboarding, Reset Sample Data, Sign Out).
10. **Notifications** — Grouped internship, learning, and application updates with unread indicators, tap-to-mark-read, and Mark All Read.
11. **Bottom Navigation** — Fixed 5-destination bar (`Home`, `Explore`, `Apps`, `Learning`, `Profile`) with Framer Motion active pill transitions and interview badge count.

---

## User Journeys Supported

- **Journey 1**: Open App → Onboarding → Sign Up → Home Dashboard
- **Journey 2**: Home → Explore Internships → Open Details → Save Internship
- **Journey 3**: Applications → Add Application → Update Status → View Progress
- **Journey 4**: Learning → Open Weekly Planner → Complete Learning Goal → Updated Progress
- **Journey 5**: Profile → Edit Information → Save Changes

All state is persisted automatically via **`localStorage`** (`careernest_mobile_state_v1`), so changes survive page reloads.

---

## Tech Stack

- **Framework**: React 19 + Vite 6
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations**: Framer Motion 12
- **Icons**: Lucide React
- **Persistence**: Browser `localStorage`

---

## Project Structure

```text
├── docs/
│   └── screenshots/
│       ├── onboarding.png
│       └── learning.png
├── src/
│   ├── components/
│   │   ├── BottomNav.jsx
│   │   ├── BrandMark.jsx
│   │   └── UI.jsx
│   ├── data/
│   │   └── seedData.js
│   ├── screens/
│   │   ├── ApplicationsScreen.jsx
│   │   ├── AuthScreen.jsx
│   │   ├── ExploreScreen.jsx
│   │   ├── HomeScreen.jsx
│   │   ├── LearningScreen.jsx
│   │   ├── NotificationsScreen.jsx
│   │   ├── OnboardingScreen.jsx
│   │   ├── ProfileScreen.jsx
│   │   └── SplashScreen.jsx
│   ├── utils/
│   │   └── storage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Build for production
npm run build
```

---

## Auspify Technologies Internship Suite

This project is part of my 4-task UI/UX Development Internship submission for **Auspify Technologies**:

| Task | Difficulty | Project | Repository |
| :--- | :--- | :--- | :--- |
| **Task 2** | Easy | Landing Page UI Design | [CareerNest-Landing](https://github.com/bhumikasood05/-CareerNest-Landing) |
| **Task 3** | Medium | Mobile App Prototype Design | [CareerNest-Mobile](https://github.com/bhumikasood05/-CareerNest-Mobile) *(this repo)* |
| **Task 5** | Advanced | E-Commerce App UI/UX Design | [Shopora](https://github.com/bhumikasood05/Shopora) |
| **Task 6** | Advanced | Complete Product Design Case Study | [CareerNest](https://github.com/bhumikasood05/CareerNest) |

---

## Final QA & Responsiveness Checklist

- **Viewports verified**: `375px`, `390px`, `430px` (mobile-first frame + full-bleed on real mobile screens)
- **Interactive state**: Verified `localStorage` persistence across refreshes for auth, applications, saved roles, skills, milestones, planner tasks, notifications, and profile edits
- **Build check**: Clean production bundle with `vite build` (`0` errors)
- **Sample-data clarity**: All sample listings in **Explore** are clearly labelled `Sample Opportunity`

---

## Prototype Note

- Internship listings in **Explore** are clearly labelled **Sample Opportunity** entries created for prototype demonstration — they are not real job openings.
- Social login buttons (Google / LinkedIn) are visual prototype controls that sign in using the local demo profile.

---

Made as **Task 3 — Mobile App Prototype Design** for the **Auspify Technologies** internship.
