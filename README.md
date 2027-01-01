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
│   └── ui/
│       ├── .storybook/
│       └── src/
│           ├── components/
│           │   ├── forms/
│           │   │   ├── TextArea
│           │   │   └── TextInput
│           │   ├── layout/
│           │   │   └── Navbar
│           │   └── primitives/
│           │       ├── Badge
│           │       ├── Button
│           │       └── Drawer
│           ├── hooks/
│           │   └── useBreakpoint.ts
│           ├── icons/
│           ├── utils/cn.ts
│           ├── index.ts
│           ├── styles.css
│           └── types.ts
├── apps/
├── pnpm-workspace.yaml
└── package.json
```

### Why This Architecture

- **Zero-Build Local Consumption (`workspace:*`):** `@hana/ui` exports raw `.tsx` and `.css` entry points directly so consuming Vite apps compile them with instant Hot Module Replacement (HMR) without maintaining a separate library build step during development.
- **Controlled Multi-App Theming (`@theme`):** Components block arbitrary `className` overrides (`Omit<..., 'className'>`) and consume semantic CSS variables (`--color-primary-*`, `--color-secondary-*`), allowing apps to re-theme palettes cleanly without breaking layout or accessibility contracts.
- **Native Browser Escape Hatches:** Interactive overlays like `Drawer` leverage the native HTML `<dialog>` element (`.showModal()`) for built-in `Escape` dismissal, focus trapping, focus restoration, and `::backdrop` rendering without heavy effect boilerplate.
- **Accessibility First (WCAG 2.1 AA):** Components prioritize semantic HTML (`<span>`, `<button>`, `<nav>`, `<dialog>`), keyboard-only `:focus-visible` rings, TypeScript-enforced `aria-label` on icon-only controls, and live `axe-core` auditing via `@storybook/addon-a11y`.

---

## Component Catalog (`@hana/ui`)

| Component     | Variants & Sizes                                                                                                                        | Accessibility & Implementation Notes                                                                                                                                                           | Live Story                                                                                               |
| :------------ | :-------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------- |
| **Badge**     | `primary`, `secondary`, `success`, `warning`, `error` · `small`, `medium`, `large`                                                      | Semantic `<span>` with text-first labeling (avoiding color-only meaning per WCAG 1.4.1) and contrast-verified token pairings.                                                                  | [View Badge](https://hana-frontend-lab.vercel.app/?path=/story/primitives-badge--all-variants-and-sizes) |
| **Button**    | `primary`, `secondary`, `tertiary`, `link-primary`, `link-secondary`, `destructive` · `medium`, `large`, `extra-large`, `2-extra-large` | Defaults `type="button"`, enforces `aria-label` via discriminated union when `iconOnly` is enabled, hides decorative icons with `aria-hidden="true"`, and supports `:focus-visible` rings.     | [View Button](https://hana-frontend-lab.vercel.app/?path=/story/primitives-button--interactive)          |
| **Drawer**    | `left`, `right` slide-out (`isOpen`, `onClose`, `header`, `footer`)                                                                     | Built on native `<dialog>` (`.showModal()`) for automatic `Escape` closing, focus trapping, focus return to opener, and backdrop click dismissal.                                              | [View Drawer](https://hana-frontend-lab.vercel.app/?path=/story/primitives-drawer--interactive)          |
| **Navbar**    | `transparent`, `surface`, `secondary`, `primary`                                                                                        | Composes `Button`, `Drawer`, and `useBreakpoint` with semantic `<nav aria-label="Main navigation">`, `aria-current="page"`, and flexible `logo` / `actions` composition slots.                 | [View Navbar](https://hana-frontend-lab.vercel.app/?path=/docs/layout-navbar--docs)                      |
| **TextArea**  | `normal`, `filled`, `focused`, `disabled`, `error`, `limit-exceeded` · `maxLength`, `showCount`                                         | Strictly controlled (`value` + `onChange`), links `<label htmlFor={name}>`, wires `aria-invalid` and `aria-describedby` to hints/errors/counters, and announces count updates via `aria-live`. | [View TextArea](https://hana-frontend-lab.vercel.app/?path=/story/forms-textarea--interactive)           |
| **TextInput** | `normal`, `filled`, `focused`, `disabled`, `error` · `leftIcon`, `rightIcon`                                                            | Associates `<label htmlFor={name}>`, sets `aria-invalid` and `aria-describedby` for hints/errors, and supports `--radius-input` theming.                                                       | [View TextInput](https://hana-frontend-lab.vercel.app/?path=/story/forms-textinput--interactive)         |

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
