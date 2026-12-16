import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./index";
import { size, variant } from "../../../types";

const meta: Meta<typeof Badge> = {
  title: "Primitives/Badge",
  component: Badge,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "error"],
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
    },
    children: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

/** Single badge wired to Storybook's live Controls panel */
export const Interactive: Story = {
  args: {
    variant: "primary",
    size: "medium",
    children: "Label",
  },
};

const variants: variant[] = [
  "primary",
  "secondary",
  "success",
  "warning",
  "error",
];
const sizes: size[] = ["small", "medium", "large"];

/** Full 5×3 showcase matrix (Controls disabled since all variants are shown at once) */
export const AllVariantsAndSizes: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      {variants.map((v) => (
        <div key={v} className="flex items-center gap-4">
          <span className="w-20 text-sm capitalize text-neutral-600">{v}</span>
          {sizes.map((s) => (
            <Badge key={s} variant={v} size={s}>
              Label
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};
