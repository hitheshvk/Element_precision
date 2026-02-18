# Whatfix Studio — Prototyping Template

A React + TypeScript prototyping environment for designing Whatfix Studio Chrome extension UIs and flows.

> **Use this as a template** → Click **"Use this template"** on GitHub to start a new exploration.

## Quick Start

```bash
# Clone / create from template
git clone <your-repo-url>
cd whatfix-studio

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open **http://localhost:5173** — you'll see the full Studio panel + mock browser.

## Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 19 | UI framework |
| TypeScript | 5.9 | Type safety |
| Vite | 7 | Dev server + bundler |
| Tailwind CSS | 4 | Utility-first styling |
| React Router | 7 | Client-side routing |
| Lucide React | 0.563 | Icon library |

## Project Structure

```
src/
├── App.tsx                         # Root layout — browser + panel split
├── main.tsx                        # Entry point + router setup
├── index.css                       # Tailwind + Whatfix brand tokens
│
├── components/
│   ├── MockBrowser/
│   │   ├── MockBrowser.tsx         # Static Chrome browser mockup
│   │   └── InteractiveBrowser.tsx  # Navigable browser (for recording flows)
│   └── Studio/
│       ├── StudioPanel.tsx         # Main panel container
│       ├── Sidebar.tsx             # Left icon sidebar
│       ├── Header.tsx              # Panel header + Whatfix logo
│       ├── ProjectBar.tsx          # Project name + mode toggle
│       ├── ContentCard.tsx         # Reusable card with custom SVG icons
│       ├── ContentSection.tsx      # Content cards grid
│       └── WidgetsSection.tsx      # Widget cards grid
│
├── pages/
│   ├── ContentEditor.tsx           # Content type router
│   ├── FlowEditor.tsx             # Multi-step flow editor
│   ├── GenericContentEditor.tsx    # Link/video/text editor
│   ├── WidgetEditor.tsx           # Widget editor
│   └── onboarding/                # Full onboarding flow (6 screens)
│       ├── OnboardingFlow.tsx     # State machine orchestrator
│       ├── LoginScreen.tsx        # Email/password + SSO
│       ├── WelcomeModal.tsx       # 3-step explainer + mode choice
│       ├── RecordingOverlay.tsx   # Floating controls on browser
│       ├── RecordingPanel.tsx     # Minimal right panel during recording
│       ├── AutoCrawlPanel.tsx     # Auto-discovery mode
│       ├── PagesReview.tsx        # Review captured pages
│       ├── ProcessingScreen.tsx   # Progress ring + tips
│       └── OutputScreen.tsx       # Video/PDF results + confetti
│
└── types/
    └── index.ts                   # Shared TypeScript types
```

## Whatfix Brand Tokens

Defined in `src/index.css` under `@theme`:

```css
--color-wf-orange: #E45913       /* Primary — Whatfix Fire */
--color-wf-fire-50: #FFF8F5
--color-wf-fire-100: #FEE2D6
--color-wf-fire-200: #F58857
--color-wf-ink-800: #3D3C52      /* Primary text */
--color-wf-ink-600: #6B697B      /* Secondary text */
--color-wf-ink-300: #DFDDE7      /* Borders */
--color-wf-info-400: #0975D7     /* Links / accent blue */
```

Use in Tailwind: `bg-wf-orange`, `text-wf-ink-800`, `border-wf-ink-300`, etc.

## Starting a New Exploration

### Option A: Keep the full demo

The default setup includes the complete onboarding flow + Studio panel. Great for iterating on existing screens.

### Option B: Start with a blank canvas

Replace `src/App.tsx` with:

```tsx
import React from 'react'

const App: React.FC = () => {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-100">
      {/* Your web app goes on the left */}
      <div className="flex-1 min-w-0 overflow-hidden bg-white">
        <div className="flex items-center justify-center h-full text-wf-ink-600">
          Your app here
        </div>
      </div>

      {/* Your Studio panel goes on the right */}
      <div className="flex-shrink-0 h-full" style={{ width: '431px' }}>
        <div
          className="h-full bg-white rounded-tl-[8px] rounded-bl-[8px] overflow-hidden"
          style={{
            boxShadow: '0px 4px 30px 10px rgba(0,0,0,0.08), 0px 8px 28px 4px rgba(0,0,0,0.1)',
          }}
        >
          <div className="flex items-center justify-center h-full text-wf-ink-600">
            Studio panel here
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
```

All Whatfix tokens, Tailwind, routing, and icons are still available.

## Scripts

```bash
npm run dev       # Start Vite dev server
npm run build     # Type-check + production build
npm run preview   # Preview production build
```

