# Mehedi Hasan | Portfolio and PTE Coaching

My personal portfolio website, with a booking system for my PTE Academic coaching. Visitors can see my experience, projects and skills, get in touch, or book a PTE 1-to-1 session or the full course. Every message and booking goes straight to my inbox.

**Live site:** https://mehedihasanevo.vercel.app/

![Portfolio screenshot](./screenshot.png)
<!-- Add a screenshot named screenshot.png to the project root, or delete this line -->

## Contents

- [Features](#features)
- [Pages](#pages)
- [PTE coaching and booking](#pte-coaching-and-booking)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [EmailJS setup](#emailjs-setup)
- [Project structure](#project-structure)
- [Customizing](#customizing)
- [Deployment](#deployment)
- [Contact](#contact)

## Features

**Design and experience**
- Dark and light mode with a navbar toggle. The choice is saved and applied before the page loads, so there is no flash.
- Responsive layout for phones, tablets and desktops.
- Interactive navbar with a sliding highlight, a cursor spotlight, a scroll progress bar and a mobile menu.
- Hover effects, scroll reveal animations and floating elements. All motion respects the visitor's reduced-motion setting.
- Accessibility: visible keyboard focus, labelled controls, ARIA attributes and semantic headings.
- Self-hosted, optimized WebP images.
- Resume and cover letter links in the navbar.

**Portfolio**
- Hero section with portrait, quick facts and availability badge.
- Experience timeline.
- Project showcase with browser-style screenshots and live links.
- Skills explorer with a scrolling strip, category tabs and brand-colored hover cards.
- Contact form with success confirmation, character counter and spam protection.

**PTE coaching**
- A dedicated `/pte` page for my coaching services.
- Booking form that emails every request to me.

## Pages

| Route | Description |
|---|---|
| `/` | Home: hero, experience, projects, skills and contact in one scroll |
| `/experience` | Work experience timeline |
| `/projects` | Project cards with live links |
| `/skills` | Skills explorer |
| `/pte` | PTE Academic coaching: plans, details and booking |
| `/contacts` | Contact details and message form |

## PTE coaching and booking

I offer two programs, and visitors can book either one on `/pte`:

| Program | What it includes |
|---|---|
| **1-to-1 sessions** | Personal 2-hour sessions built around the student's weak question types, with honest feedback and test strategies |
| **Full course** | 12 live classes over 4 weeks, ALFA portal performance tracking, personal mock test evaluation and up to 5 counselling sessions |

The page includes:
- Ticket-style plan cards with a cursor spotlight and tilt effect.
- A score ring around my portrait showing my PTE Academic score.
- An interactive 12-class calendar, where hovering a day shows its topic.
- A booking form that adapts to the chosen plan: weak areas, number of sessions and preferred times for 1-to-1, or previous attempt for the course.
- A live price total, a confirmation screen with a "Request sent" stamp, and a WhatsApp shortcut.

Booking requests are **requests**, not payments. I contact each person to confirm details.

All fees, schedules and class topics live in `src/Data/pte.js`, so updating them for a new batch is a one-file change.

## Tech stack

- [React 19](https://react.dev) and [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [EmailJS](https://www.emailjs.com) for the contact form and booking emails
- [React Hot Toast](https://react-hot-toast.com) and [React Icons](https://react-icons.github.io/react-icons/)
- [Vercel](https://vercel.com) for hosting

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

### Installation

```bash
git clone [your-repo-url]
cd [your-repo-folder]
npm install
```

### Run locally

```bash
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`.

### Build and lint

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## Environment variables

Create a `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_contact_template_id
VITE_EMAILJS_PTE_TEMPLATE_ID=your_pte_booking_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

| Variable | Used by |
|---|---|
| `VITE_EMAILJS_SERVICE_ID` | Both forms |
| `VITE_EMAILJS_TEMPLATE_ID` | Contact form |
| `VITE_EMAILJS_PTE_TEMPLATE_ID` | PTE booking form |
| `VITE_EMAILJS_PUBLIC_KEY` | Both forms |

Restart the dev server after changing `.env`. These values are visible in the browser by design (EmailJS is a client-side service), so never put real secrets here. Restrict your allowed domains in the EmailJS dashboard instead.

## EmailJS setup

The site uses two EmailJS templates. Create both in the [EmailJS dashboard](https://dashboard.emailjs.com) under **Email Templates**.

**1. Contact form template**

- To Email: your inbox
- Reply To: `{{email}}`
- Variables: `{{name}}`, `{{email}}`, `{{message}}`, `{{time}}`

**2. PTE booking template**

- To Email: your inbox
- Reply To: `{{email}}`
- Subject: `New PTE booking: {{plan}} from {{name}}`
- Variables: `{{plan}}`, `{{price}}`, `{{name}}`, `{{email}}`, `{{phone}}`, `{{target_score}}`, `{{sessions}}`, `{{weak_areas}}`, `{{preferred_time}}`, `{{attempt}}`, `{{message}}`, `{{time}}`

Then add your site's domain (and `localhost` for testing) under **Account, then Security**, so other sites can't use your keys.

## Project structure

```
src/
├── assets/         Optimized images (portrait, avatar)
├── components/     Navbar, Hero, Footer, Section, Skills, ProjectCard,
│                   ContactForm, BookingForm, PlanSwitch, Reveal
├── pages/          Home, Experience, Projects, Contacts, PTE
├── Data/           experience.js, projects.js, pte.js (edit these to update content)
├── hooks/          useTheme.js (dark and light mode)
├── App.jsx         Routes and layout
├── App.css         Tailwind setup, theme colors and custom animations
└── main.jsx        Entry point
public/
└── favicon.png
vercel.json         Rewrites so page refreshes work with React Router
```

## Customizing

- **Experience and projects:** edit `src/Data/experience.js` and `src/Data/projects.js`.
- **PTE fees, schedule, topics and contact details:** edit `src/Data/pte.js`.
- **Skills:** edit the `groups` array in `src/components/Skills.jsx`.
- **Theme colors:** change the CSS variables at the top of `src/App.css`. There is one set for dark mode and one for light.
- **Resume and cover letter links:** update `RESUME_URL` and `COVER_LETTER_URL` in `src/components/Navbar.jsx`.

## Deployment

The site is deployed on [Vercel](https://vercel.com), and every push to `main` redeploys automatically.

1. Push the repository to GitHub and import it in Vercel. Vite is detected automatically.
2. Add all four `VITE_EMAILJS_*` variables under **Settings, then Environment Variables**.
3. Redeploy so the variables take effect.
4. Add the live domain to the allowed list in EmailJS.

`vercel.json` makes direct visits and refreshes on routes like `/pte` work:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

Folder names are case-sensitive on Vercel (Linux), so `src/Data` must match the imports exactly.

## Backend

The `backend` folder (Express and MongoDB) lives in a separate repository. The contact form and the booking system do not need it, because EmailJS sends emails directly from the browser.

## Contact

- Email: mehedievo@gmail.com
- WhatsApp: 01626618090
- GitHub: [@evo264714](https://github.com/evo264714)
- LinkedIn: [Mehedi Hasan](https://www.linkedin.com/in/mehedi-hasan-026372278/)