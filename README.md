# FinTrack Frontend - Technical Documentation & Code Explanation

This repository contains the single-page web application frontend for **FinTrack (Expense Tracker)** built using **React 18, TypeScript, Vite, Tailwind CSS v4, Axios, and Lucide React**.

---

## 🎨 Theme & Laptop-Only UI Restriction
- **Primary Color Accent**: **Teal / Blue-green (`#0D9488`)** — Modern, calming, friendly, and clean.
- **Laptop-Only Screen Guard**: Restricted to laptop & desktop viewports (`width >= 1024px`). Displays a laptop requirement notice if accessed on mobile devices or narrow screen windows.
- **Application Navigation**: Focused strictly on 3 clean navigation tabs in the Sidebar:
  1. **Dashboard**
  2. **Expense History**
  3. **Profile**

*(Note: The "+ Add Expense" action is conveniently triggered via quick action buttons & modals on the Dashboard and Expense History screens).*

---

## 📂 Directory Map & File Structure

```text
FinTrack/
├── .env                  # Environment config (VITE_API_URL)
├── package.json          # Dependencies & scripts
├── index.html            # HTML entry document
├── vite.config.ts        # Vite build configuration
└── src/
    ├── main.tsx          # React application root DOM renderer
    ├── App.tsx           # Main App component, Laptop screen guard & Tab routing
    ├── index.css         # Tailwind CSS imports & Teal theme color tokens
    ├── vite-env.d.ts     # TypeScript type definitions for Vite environment
    ├── context/
    │   └── AuthContext.tsx # React Context for global auth state & JWT token
    ├── services/
    │   └── api.ts        # Axios client instance with request interceptors & API methods
    ├── pages/
    │   ├── Auth.tsx            # Login & Register screen with Zod-matched validation
    │   ├── Dashboard.tsx       # Overview stat cards, Recharts graphs & recent transactions
    │   ├── ExpenseHistory.tsx  # Searchable & filterable expense history list (Edit/Delete)
    │   └── Profile.tsx         # Profile details, spending metrics, & password change form
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.tsx      # Desktop top bar with welcome message, theme toggle, profile & logout
    │   │   └── Sidebar.tsx     # Desktop sidebar navigation (Dashboard, Expense History, Profile)
    │   └── ui/
    │       ├── Button.tsx      # Teal primary & secondary reusable button component
    │       ├── Input.tsx       # Labeled input field component with focus ring
    │       └── Modal.tsx       # Reusable overlay modal component
    ├── hooks/
    │   ├── useLocalStorage.ts # Custom hook for localStorage persistence
    │   └── useTheme.ts        # Custom hook for Dark/Light mode state
    └── types/
        └── finance.ts         # TypeScript interfaces & Category constants
```

---

## 🔗 Inter-File Linking & Component Hierarchy

```mermaid
graph TD
    Main[main.tsx] --> App[App.tsx]
    App --> LaptopGuard[LaptopOnlyNotice]
    App --> AuthProvider[context/AuthContext.tsx]
    
    App --> AuthPage[pages/Auth.tsx]
    App --> DashPage[pages/Dashboard.tsx]
    App --> HistPage[pages/ExpenseHistory.tsx]
    App --> ProfPage[pages/Profile.tsx]
    
    App --> Navbar[components/layout/Navbar.tsx]
    App --> Sidebar[components/layout/Sidebar.tsx]
    
    AuthPage --> AuthContext[context/AuthContext.tsx]
    DashPage --> ApiService[services/api.ts]
    HistPage --> ApiService
    ProfPage --> ApiService
    
    ApiService --> Env[.env]
```

---

## ⚙️ How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Build for production:
   ```bash
   npm run build
   ```
3. Start local development server:
   ```bash
   npm run dev
   ```
