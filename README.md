# Nexara — Intelligent Data Automation for the AI Era

Nexara is a premium, state-of-the-art landing page and demonstration application for an AI-powered enterprise data automation platform. Built with a focus on rich aesthetics, smooth interactive experiences, and modern web technologies.

## 🚀 Key Features

- **Interactive Hero Area**: Features real-time mouse parallax effects, dynamic floating particle fields, and background ambient lighting rays.
- **Modern Bento Grid**: Beautiful responsive grid layouts displaying key technical features like semantic models and autonomous pipelines.
- **Pricing & Tier Selector**: Interactive toggle between monthly/yearly billing showing customized package options.
- **Dynamic Workflows**: Elegant visualizations of data pipelines orchestrated by AI.
- **Premium Glassmorphism Design**: Custom HSL color palettes, custom gradients, frosted glass borders, and subtle animations.
- **High-Performance Routing**: Built on the next-generation TanStack Start framework.

---

## 🛠️ Tech Stack & Architecture

- **Core**: [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Meta-Framework**: [TanStack Start](https://tanstack.com/router/latest/docs/start/overview) (React Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & Vanilla CSS custom styles
- **Icons**: [Lucide React](https://lucide.dev/)
- **UI Components**: Radix UI Primitives & Shadcn UI architecture
- **Build Tool / Compiler**: [Vite](https://vite.dev/) & [Nitro](https://nitro.unjs.io/)
- **Runtime & Package Manager**: [Bun](https://bun.sh/) (configured with `bunfig.toml` and `bun.lock`)

---

## 💻 Getting Started

Ensure you have [Bun](https://bun.sh/) (recommended) or [Node.js](https://nodejs.org/) installed.

### 1. Install Dependencies
```bash
bun install
# or
npm install
```

### 2. Start the Development Server
```bash
bun dev
# or
npm run dev
```
Open `http://localhost:3000` (or the terminal-provided URL) in your browser.

### 3. Build for Production
To bundle the client-side files and configure the Nitro server:
```bash
bun run build
# or
npm run build
```

### 4. Code Formatting & Linting
Run ESLint check:
```bash
bun run lint
# or
npm run lint
```

Format code with Prettier:
```bash
bun run format
# or
npm run format
```

---

## 📂 Directory Structure

- `src/` — Main application source code
  - `components/` — UI components and landing page sections
    - `landing/` — Specialized landing page components (Hero, Nav, BentoGrid, Features, Workflow, Pricing, Testimonials, CTA, Footer)
    - `ui/` — Base primitive UI components (accordion, alert, button, card, input, dropdown, carousel, etc.)
  - `routes/` — File-based route definitions (TanStack Router)
  - `hooks/` — Custom React hooks (media queries, device detection)
  - `lib/` — Helper utilities, error capture, and data models
- `package.json` — Dependency management and script definitions
- `vite.config.ts` — Vite compiler and plugin definitions
- `tsconfig.json` — TypeScript configuration
