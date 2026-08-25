<<<<<<< HEAD
# GatePass — Visitor Management Landing Page

A high-conversion, Proxyclick-inspired landing page for a Visitor Management & Gate Pass System.
Built with **React 18 + TypeScript + Tailwind CSS + Vite**.

---

## Project Structure

```
my-react-app/
├── public/
│   └── index.html
└── src/
    ├── assets/
    │   └── styles/
    │       └── index.css          # Tailwind directives + global utilities
    ├── components/
    │   ├── common/
    │   │   └── Button.tsx         # Reusable Button (primary / outline / ghost)
    │   └── layout/
    │       ├── Header.tsx         # Glassmorphism sticky nav + dark mode toggle
    │       └── Footer.tsx         # Dark footer with link columns
    ├── context/
    │   └── ThemeContext.tsx       # Dark mode (localStorage-backed)
    ├── hooks/
    │   ├── useScrolled.ts         # Detects page scroll position
    │   └── useCountdown.ts        # Live countdown timer (Gate Pass expiry)
    ├── layouts/
    │   └── MainLayout.tsx         # Header + children + Footer wrapper
    ├── pages/
    │   └── Home/
    │       ├── index.tsx          # Assembles all sections
    │       ├── Hero.tsx           # Split-screen hero + interactive kiosk preview
    │       ├── SocialProof.tsx    # Grayscale logo trust ribbon
    │       ├── Features.tsx       # 3-column feature card grid
    │       ├── GatePassShowcase.tsx # Full-width gate pass card mockup
    │       ├── TrustCompliance.tsx  # GDPR / SOC2 / ISO compliance cards
    │       ├── Pricing.tsx        # Monthly / Annual pricing toggle
    │       └── CTABanner.tsx      # Final conversion banner
    ├── types/
    │   └── index.ts               # Shared TypeScript interfaces
    ├── App.tsx                    # Root component
    └── main.tsx                   # Entry point
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- npm 9+ or pnpm 8+

### Install & Run

```bash
# 1. Navigate into the project
cd my-react-app

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Features Implemented

| Section | Details |
|---|---|
| **Header** | Glassmorphism on scroll (`backdrop-blur-md`), responsive mobile menu, dark mode toggle |
| **Hero** | Split-screen, interactive kiosk with animated QR scanner (tap to simulate scan) |
| **Social Proof** | Grayscale company logos with hover color reveal |
| **Features Grid** | 6 cards in 3-col layout with `hover:scale-105` transitions |
| **Gate Pass Showcase** | Live countdown timer, simulated QR code, visitor photo |
| **Trust & Compliance** | GDPR, SOC 2 Type II, ISO 27001 cards |
| **Pricing** | Monthly/Annual toggle with savings badge, highlighted plan |
| **CTA Banner** | High-contrast gradient conversion section |
| **Footer** | Dark multi-column footer with social links |
| **Dark Mode** | Full `dark:` class coverage, persisted in localStorage |

---

## Customisation

### Colors
Edit `tailwind.config.js` to change the brand palette:
```js
colors: {
  brand: {
    blue: '#2563EB',   // Primary CTA
    indigo: '#111827', // Dark text
    slate: '#020617',  // Dark mode bg
  }
}
```

### Dark Mode
Toggle is built in — click the moon/sun icon in the header.
Dark mode uses Tailwind's `class` strategy and is seeded from `localStorage`.

### Adding Sections
1. Create a new `.tsx` file in `src/pages/Home/`
2. Import and add it to `src/pages/Home/index.tsx`

---

## Tech Stack

- **React 18** with TypeScript (TSX)
- **Tailwind CSS v3** — utility-first styling
- **Vite 5** — fast dev server and bundler
- **lucide-react** — icon library
- **Inter** (Google Fonts) — typography
=======
# Smart-Visitor-Management-System
A secure Visitor Management and Gate Pass System built with React, Express.js, and MongoDB. It enables visitor pre-registration, host approval, QR-based gate passes, badge issuance, entry/exit tracking, RBAC, JWT authentication, and administrative audit reports.
>>>>>>> e3b0e51cdeae0c5805f45b6ac98dc1e17a4d11d8
