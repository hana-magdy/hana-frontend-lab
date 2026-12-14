# hana-frontend-lab

A production-minded frontend architecture monorepo housing a shared, accessible React & TypeScript design system (`@hana/ui`) documented in Storybook and consumed across multi-page web applications.


🔗 **Live Design System & Component Showcase:** [View Storybook on Vercel](https://hana-frontend-lab.vercel.app/)

---

## Live Deployments

| Package / App | Description | Live Preview |
| :--- | :--- | :--- |
| **`@hana/ui`** | Accessible, token-driven React + TypeScript component library | [Live Storybook](https://vercel.app) |

---

## Architecture & Engineering Decisions

```text
hana-frontend-lab/
├── packages/
│   └── ui/                    # @hana/ui — Shared React & TypeScript UI library
│       ├── .storybook/        # Storybook 11 + Vite + addon-a11y configuration
│       └── src/
│           ├── Badge.tsx      # Status & category badge primitive
│           ├── Badge.stories.tsx
│           ├── styles.css     # Tailwind CSS v4 + design system tokens
│           └── index.ts       # Public barrel exports
├── apps/                      # Consumer applications (in progress)
├── pnpm-workspace.yaml        # Workspace & dependency build configuration
└── package.json               # Root orchestration scripts
```

### Why This Architecture
* **Zero-Build Local Consumption (`workspace:*`):** `@hana/ui` exports raw `.tsx` and `.css` entry points directly so consuming Vite apps compile them with instant Hot Module Replacement (HMR) without maintaining a separate library build step during development.
* **Single Source of Truth for Design Tokens:** Colors, typography (`Noto Sans`), spacing, and focus rings are mapped from Figma specs into Tailwind CSS v4 `@theme` variables inside `packages/ui/src/styles.css`, ensuring visual consistency across every app.
* **Accessibility First (WCAG 2.1 AA):** Components prioritize semantic HTML (`<span>`, `<button>`, native form controls), keyboard-only `:focus-visible` rings, and continuous `axe-core` auditing via `@storybook/addon-a11y`.

---

## Component Catalog (`@hana/ui`)

| Component | Variants & Sizes | Accessibility & Implementation Notes | Live Story |
| :--- | :--- | :--- | :--- |
| **Badge** | `primary`, `secondary`, `success`, `warning`, `error` · `small`, `medium`, `large` | Semantic `<span>` with text-first labeling (avoiding color-only meaning per WCAG 1.4.1) and contrast-verified token pairings. | [View Badge](https://vercel.app) |

---

## Local Development

### Prerequisites
* **Node.js** `>= 20`
* **pnpm** `12.29.0`

### Setup & Commands
```bash
# Install all workspace dependencies
pnpm install

# Launch the @hana/ui Storybook showcase at http://localhost:6006
pnpm storybook

# Build static Storybook documentation
pnpm build:storybook

# Run TypeScript checks across the entire workspace
pnpm typecheck
```
