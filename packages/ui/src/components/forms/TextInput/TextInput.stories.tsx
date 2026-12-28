import type { Meta, StoryObj } from "@storybook/react-vite";
import { HelpCircleIcon, MailIcon } from "../../../icons";
import { TextInput } from "./index";

type IconPlacement = "none" | "left" | "right" | "both";

interface InteractiveStoryArgs {
  name: string;
  label: string;
  placeholder: string;
  hint: string;
  error: string;
  iconPlacement: IconPlacement;
  disabled: boolean;
  required: boolean;
}

const meta: Meta<InteractiveStoryArgs> = {
  title: "Forms/TextInput",
  component: TextInput as never,
  argTypes: {
    iconPlacement: {
      control: "select",
      options: ["none", "left", "right", "both"],
    },
    name: { control: "text" },
    label: { control: "text" },
    placeholder: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<InteractiveStoryArgs>;

export const Interactive: Story = {
  args: {
    name: "interactive-email",
    label: "Email",
    placeholder: "name@email.com",
    hint: "This is a hint text.",
    error: "",
    iconPlacement: "both",
    disabled: false,
    required: false,
  },
  render: ({ iconPlacement, ...args }) => (
    <div className="max-w-sm">
      <TextInput
        {...args}
        leftIcon={
          iconPlacement === "left" || iconPlacement === "both" ? (
            <MailIcon />
          ) : undefined
        }
        rightIcon={
          iconPlacement === "right" || iconPlacement === "both" ? (
            <HelpCircleIcon />
          ) : undefined
        }
      />
    </div>
  ),
};

export const AllVariants: StoryObj<typeof TextInput> = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div className="flex flex-col gap-12">
      {/* Type: Default (Trailing Icon) */}
      <section className="flex flex-col gap-6">
        <h3 className="text-lg font-semibold text-neutral-900">
          Type: Trailing Icon
        </h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <TextInput
            name="default-normal"
            label="Email"
            placeholder="name@email.com"
            hint="This is a hint text."
            rightIcon={<HelpCircleIcon />}
          />

          <TextInput
            name="default-filled"
            label="Email"
            defaultValue="name@email.com"
            hint="This is a hint text."
            rightIcon={<HelpCircleIcon />}
          />

          <TextInput
            name="default-focused"
            label="Email"
            defaultValue="name@email.com"
            hint="This is a hint text."
            rightIcon={<HelpCircleIcon />}
            autoFocus
          />

          <TextInput
            name="default-disabled"
            label="Email"
            placeholder="name@email.com"
            hint="This is a hint text."
            rightIcon={<HelpCircleIcon />}
            disabled
          />

          <TextInput
            name="default-error"
            label="Email"
            placeholder="name@email.com"
            error="This is an error message."
            rightIcon={<HelpCircleIcon />}
          />

          <TextInput
            name="default-error-filled"
            label="Email"
            defaultValue="name@email.com"
            error="This is an error message."
            rightIcon={<HelpCircleIcon />}
          />

          <TextInput
            name="default-error-focused"
            label="Email"
            defaultValue="name@email.com"
            error="This is an error message."
            rightIcon={<HelpCircleIcon />}
          />
        </div>
      </section>

      {/* Type: Icon leading (Leading + Trailing Icons) */}
      <section className="flex flex-col gap-6">
        <h3 className="text-lg font-semibold text-neutral-900">
          Type: Icon leading
        </h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <TextInput
            name="leading-normal"
            label="Email"
            placeholder="name@email.com"
            hint="This is a hint text."
            leftIcon={<MailIcon />}
            rightIcon={<HelpCircleIcon />}
          />

          <TextInput
            name="leading-filled"
            label="Email"
            defaultValue="name@email.com"
            hint="This is a hint text."
            leftIcon={<MailIcon />}
            rightIcon={<HelpCircleIcon />}
          />

          <TextInput
            name="leading-focused"
            label="Email"
            defaultValue="name@email.com"
            hint="This is a hint text."
            leftIcon={<MailIcon />}
            rightIcon={<HelpCircleIcon />}
          />

          <TextInput
            name="leading-disabled"
            label="Email"
            placeholder="name@email.com"
            hint="This is a hint text."
            leftIcon={<MailIcon />}
            rightIcon={<HelpCircleIcon />}
            disabled
          />

          <TextInput
            name="leading-error"
            label="Email"
            placeholder="name@email.com"
            error="This is an error message."
            leftIcon={<MailIcon />}
            rightIcon={<HelpCircleIcon />}
          />

          <TextInput
            name="leading-error-filled"
            label="Email"
            defaultValue="name@email.com"
            error="This is an error message."
            leftIcon={<MailIcon />}
            rightIcon={<HelpCircleIcon />}
          />

          <TextInput
            name="leading-error-focused"
            label="Email"
            defaultValue="name@email.com"
            error="This is an error message."
            leftIcon={<MailIcon />}
            rightIcon={<HelpCircleIcon />}
          />
        </div>
      </section>
    </div>
  ),
};
