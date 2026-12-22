import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../../primitives/Button";
import { Navbar } from "./index";

const meta: Meta<typeof Navbar> = {
  title: "Layout/Navbar",
  component: Navbar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["transparent", "surface", "secondary", "primary"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Navbar>;

export const Default: Story = {
  args: {
    variant: "surface",
    logo: (
      <a
        href="#"
        className="inline-flex items-center gap-2 text-base font-bold text-neutral-900"
      >
        <span
          className="inline-block size-6 rounded-md bg-primary-700"
          aria-hidden="true"
        />
        Abstractly
      </a>
    ),
    navLinks: [
      { name: "Home", href: "#", active: true },
      { name: "Features", href: "#" },
      { name: "Pricing", href: "#" },
      { name: "About us", href: "#" },
      { name: "Contact", href: "#" },
    ],
    actions: (
      <>
        <Button variant="secondary">Learn more</Button>
        <Button variant="primary">See pricing</Button>
      </>
    ),
  },
};
