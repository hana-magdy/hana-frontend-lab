import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, type ButtonSize, type ButtonVariant } from "./index";

function StarIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.67"
      className={className}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 2.5l2.318 4.696 5.182.754-3.75 3.654.885 5.161L10 14.327l-4.635 2.438.885-5.161-3.75-3.654 5.182-.754L10 2.5z"
      />
    </svg>
  );
}

type IconMode = "none" | "left" | "right" | "both" | "icon-only";

interface InteractiveStoryArgs {
  variant: ButtonVariant;
  size: ButtonSize;
  iconMode: IconMode;
  disabled: boolean;
  label: string;
}

const meta: Meta<InteractiveStoryArgs> = {
  title: "Primitives/Button",
  component: Button as never,
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "tertiary",
        "link-primary",
        "link-secondary",
        "destructive",
      ],
    },
    size: {
      control: "select",
      options: ["medium", "large", "extra-large", "2-extra-large"],
    },
    iconMode: {
      control: "select",
      options: ["none", "left", "right", "both", "icon-only"],
    },
    disabled: { control: "boolean" },
    label: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<InteractiveStoryArgs>;

export const Interactive: Story = {
  args: {
    variant: "primary",
    size: "medium",
    iconMode: "both",
    disabled: false,
    label: "Button CTA",
  },
  render: ({ variant, size, iconMode, disabled, label }) => {
    const iconClass = size === "2-extra-large" ? "size-6" : "size-5";

    if (iconMode === "icon-only") {
      return (
        <Button
          variant={variant}
          size={size}
          disabled={disabled}
          iconOnly
          icon={<StarIcon className={iconClass} />}
          aria-label={label || "Star action"}
        />
      );
    }

    return (
      <Button
        variant={variant}
        size={size}
        disabled={disabled}
        leftIcon={
          iconMode === "left" || iconMode === "both" ? (
            <StarIcon className={iconClass} />
          ) : undefined
        }
        rightIcon={
          iconMode === "right" || iconMode === "both" ? (
            <StarIcon className={iconClass} />
          ) : undefined
        }
      >
        {label}
      </Button>
    );
  },
};

const allVariants: ButtonVariant[] = [
  "primary",
  "secondary",
  "tertiary",
  "link-primary",
  "link-secondary",
  "destructive",
];

const sizes: { label: string; value: ButtonSize; iconClass: string }[] = [
  { label: "Medium", value: "medium", iconClass: "size-5" },
  { label: "Large", value: "large", iconClass: "size-5" },
  { label: "Extra large", value: "extra-large", iconClass: "size-5" },
  { label: "2 Extra large", value: "2-extra-large", iconClass: "size-6" },
];

export const AllVariantsAndSizes: StoryObj<typeof Button> = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div className="flex flex-col gap-12">
      {allVariants.map((variant) => {
        const supportsIconOnly =
          variant !== "link-primary" && variant !== "link-secondary";

        return (
          <section key={variant} className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold capitalize text-neutral-900">
              {variant.replace("-", " ")}
            </h3>

            {/* Normal Row */}
            <div className="flex flex-wrap items-center gap-6">
              <span className="w-20 text-sm text-neutral-600">Normal</span>
              {sizes.map((s) => (
                <Button
                  key={s.value}
                  variant={variant}
                  size={s.value}
                  leftIcon={<StarIcon className={s.iconClass} />}
                  rightIcon={<StarIcon className={s.iconClass} />}
                >
                  Button CTA
                </Button>
              ))}
              {supportsIconOnly &&
                sizes.map((s) => (
                  <Button
                    key={`icon-${s.value}`}
                    variant={variant}
                    size={s.value}
                    iconOnly
                    icon={<StarIcon className={s.iconClass} />}
                    aria-label={`${variant} ${s.label} action`}
                  />
                ))}
            </div>

            {/* Disabled Row */}
            <div className="flex flex-wrap items-center gap-6">
              <span className="w-20 text-sm text-neutral-600">Disabled</span>
              {sizes.map((s) => (
                <Button
                  key={s.value}
                  variant={variant}
                  size={s.value}
                  disabled
                  leftIcon={<StarIcon className={s.iconClass} />}
                  rightIcon={<StarIcon className={s.iconClass} />}
                >
                  Button CTA
                </Button>
              ))}
              {supportsIconOnly &&
                sizes.map((s) => (
                  <Button
                    key={`icon-disabled-${s.value}`}
                    variant={variant}
                    size={s.value}
                    disabled
                    iconOnly
                    icon={<StarIcon className={s.iconClass} />}
                    aria-label={`Disabled ${variant} ${s.label} action`}
                  />
                ))}
            </div>
          </section>
        );
      })}
    </div>
  ),
};

export const CustomAppThemePreview: StoryObj<typeof Button> = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div
      style={
        {
          "--color-primary-50": "var(--color-teal-50)",
          "--color-primary-200": "var(--color-teal-200)",
          "--color-primary-500": "var(--color-teal-500)",
          "--color-primary-700": "var(--color-teal-700)",
          "--color-primary-800": "var(--color-teal-800)",
        } as React.CSSProperties
      }
      className="flex flex-wrap items-center gap-4 rounded-lg border border-neutral-200 p-6"
    >
      <Button variant="primary" leftIcon={<StarIcon />}>
        Teal Primary
      </Button>
      <Button variant="tertiary">Teal Tertiary</Button>
      <Button variant="link-primary" rightIcon={<StarIcon />}>
        Teal Link
      </Button>
      <Button
        variant="primary"
        iconOnly
        icon={<StarIcon />}
        aria-label="Teal icon action"
      />
    </div>
  ),
};
