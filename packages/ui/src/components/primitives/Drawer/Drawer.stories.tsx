import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button";
import { Drawer } from "./index";

const meta: Meta<typeof Drawer> = {
  title: "Primitives/Drawer",
  component: Drawer,
  argTypes: {
    side: {
      control: "select",
      options: ["left", "right"],
    },
    isOpen: { control: false },
    onClose: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

export const Interactive: Story = {
  args: {
    "aria-label": "Navigation drawer",
  },
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    const [side, setSide] = useState<"left" | "right">("left");

    return (
      <div>
        <span className="flex gap-3">
          <Button
            variant="primary"
            onClick={() => {
              setIsOpen(true);
              setSide("left");
            }}
          >
            Open left drawer
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              setIsOpen(true);
              setSide("right");
            }}
          >
            Open right drawer
          </Button>
        </span>

        <Drawer
          {...args}
          side={side}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          header={
            <span className="inline-flex items-center gap-2 text-base font-bold text-neutral-900">
              <span
                className="inline-block size-6 rounded-md bg-primary-700"
                aria-hidden="true"
              />
              Abstractly
            </span>
          }
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsOpen(false)}>
                Learn more
              </Button>
              <Button variant="primary" onClick={() => setIsOpen(false)}>
                Try it out
              </Button>
            </>
          }
        >
          <nav
            aria-label="Drawer preview links"
            className="flex flex-col gap-2"
          >
            {["Home", "Features", "Pricing", "About us", "Contact"].map(
              (label, index) => (
                <a
                  key={label}
                  href="#"
                  aria-current={index === 0 ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen(false);
                  }}
                  className="rounded-sm px-3 py-2 text-sm font-medium text-neutral-700 transition-colors outline-none hover:bg-neutral-50 hover:text-neutral-900 focus-visible:ring-4 focus-visible:ring-primary-500/20"
                >
                  {label}
                </a>
              ),
            )}
          </nav>
        </Drawer>
      </div>
    );
  },
};
