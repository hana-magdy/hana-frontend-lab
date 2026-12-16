# hana-frontend-lab

A production-minded frontend architecture monorepo housing a shared, accessible React & TypeScript design system (`@hana/ui`) documented in Storybook and consumed across multi-page web applications.

🔗 **Live Design System & Component Showcase:** [View Storybook on Vercel](https://hana-frontend-lab.vercel.app/)

---

## Live Deployments

| Package / App  | Description                                                   | Live Preview                                            |
| :------------- | :------------------------------------------------------------ | :------------------------------------------------------ |
| **`@hana/ui`** | Accessible, token-driven React + TypeScript component library | [Live Storybook](https://hana-frontend-lab.vercel.app/) |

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
│           ├── Button.tsx     # Accessible button primitive with icon slots & icon-only guard
│           ├── Button.stories.tsx
│           ├── styles.css     # Tailwind CSS v4 + overridable semantic theme tokens
│           ├── types.ts       # Shared variant & size definitions
│           └── index.ts       # Public barrel exports
├── apps/                      # Consumer applications (in progress)
├── pnpm-workspace.yaml        # Workspace & dependency build configuration
└── package.json               # Root orchestration scripts
```

### Why This Architecture

- **Zero-Build Local Consumption (`workspace:*`):** `@hana/ui` exports raw `.tsx` and `.css` entry points directly so consuming Vite apps compile them with instant Hot Module Replacement (HMR) without maintaining a separate library build step during development.
- **Controlled Multi-App Theming (`@theme`):** Components block arbitrary `className` overrides (`Omit<..., 'className'>`) and consume semantic CSS variables (`--color-primary-*`, `--color-secondary-*`), allowing apps to re-theme palettes cleanly without breaking layout or accessibility contracts.
- **Accessibility First (WCAG 2.1 AA):** Components prioritize semantic HTML (`<span>`, `<button>`, native form controls), keyboard-only `:focus-visible` rings, TypeScript-enforced `aria-label` on icon-only controls, and live `axe-core` auditing via `@storybook/addon-a11y`.

---

## Component Catalog (`@hana/ui`)

| Component  | Variants & Sizes                                                                                                                        | Accessibility & Implementation Notes                                                                                                                                                       | Live Story                        |
| :--------- | :-------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------- |
| **Badge**  | `primary`, `secondary`, `success`, `warning`, `error` · `small`, `medium`, `large`                                                      | Semantic `<span>` with text-first labeling (avoiding color-only meaning per WCAG 1.4.1) and contrast-verified token pairings.                                                              | [View Badge](https://vercel.app)  |
| **Button** | `primary`, `secondary`, `tertiary`, `link-primary`, `link-secondary`, `destructive` · `medium`, `large`, `extra-large`, `2-extra-large` | Defaults `type="button"`, enforces `aria-label` via discriminated union when `iconOnly` is enabled, hides decorative icons with `aria-hidden="true"`, and supports `:focus-visible` rings. | [View Button](https://vercel.app) |

---

## Local Development

### Prerequisites

- **Node.js** `>= 20`
- **pnpm** `12.29.0`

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
