# Secure AI Academy — AI Security Certification

The most comprehensive, interview-ready training program for AI Security. 8 chapters, 31 modules, 4 interactive labs, and 36-term glossary covering AI architecture, attacks, threat modeling, defense, DevSecOps, supply chain security, and governance.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (with shadcn-style token system)
- No backend — fully client-side, localStorage for progress tracking

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the course.

## Build

```bash
npm run build
npm start
```

## Curriculum

| Chapter | Title | Modules |
|---------|-------|---------|
| 1 | Introduction to AI Security | 9 |
| 2 | Understanding & Attacking Large Language Models | 4 |
| 3 | LLM Top 10 Vulnerabilities | 5 |
| 4 | AI Attacks & Defenses via DevSecOps | 2 |
| 5 | Threat Modeling AI Systems | 2 |
| 6 | Supply Chain Attacks in AI | 2 |
| 7 | Governance, Compliance & Emerging Threats | 2 |
| 8 | AI Governance: EU AI Act, ISO 42001, ISO 42005 & AIGP | 5 |

## Features

- **31 modules** with expandable content sections, tabs (Technical Breakdown, Interview Prep, Key Takeaways, Security Checklist, Knowledge Check)
- **Public course reader** at `/learn` with searchable chapter/module navigation, browser-friendly links, and local progress tracking
- **Progress tracking** via localStorage — persist completion across sessions
- **Sidebar navigation** with chapter/module tree and overall progress bar
- **36-term glossary** with search and category filtering
- **4 interactive labs**: Prompt Injection Simulator, Threat Model Builder, Attack Scenario Sandbox, AI Risk Assessment Tool
- **Dark mode support** via CSS variables
- **Responsive design** — works on mobile, tablet, desktop

## Deployment

This is a standard Next.js app. Deploy to Vercel, Netlify, or any Node.js host:

```bash
npm run build && npm start
```

Or export as static site (if you remove the dynamic `[chapter]` route in favor of static pages).

## License

Proprietary — All rights reserved.
