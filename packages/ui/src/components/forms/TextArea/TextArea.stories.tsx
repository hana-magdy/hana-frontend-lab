import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { TextArea, type TextAreaProps } from "./index";

function ControlledTextArea({
  value: initialValue = "",
  onChange,
  ...props
}: TextAreaProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <TextArea
      {...props}
      value={value}
      onChange={(e) => {
        setValue(e.target.value);
        onChange?.(e);
      }}
    />
  );
}

const meta: Meta<TextAreaProps> = {
  title: "Forms/TextArea",
  component: TextArea,
  argTypes: {
    name: { control: "text" },
    label: { control: "text" },
    placeholder: { control: "text" },
    value: { control: "text" },
    hint: { control: "text" },
    error: { control: "text" },
    maxLength: { control: "number" },
    showCount: { control: "boolean" },
    rows: { control: "number" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    onChange: { action: "changed" },
  },
};

export default meta;
type Story = StoryObj<TextAreaProps>;

export const Interactive: Story = {
  args: {
    name: "interactive-description",
    label: "Description",
    placeholder: "Write your message...",
    value: "",
    hint: "",
    error: "",
    maxLength: 500,
    showCount: true,
    rows: 4,
    disabled: false,
    required: false,
  },
  render: (args) => (
    <div className="max-w-sm">
      <ControlledTextArea key={args.value} {...args} />
    </div>
  ),
};

export const AllVariants: StoryObj<typeof TextArea> = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <div className="flex flex-col gap-12">
      {/* Default States */}
      <section className="flex flex-col gap-6">
        <h3 className="text-lg font-semibold text-neutral-900">
          States: Default &amp; Validation
        </h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ControlledTextArea
            name="default-normal"
            label="Description"
            placeholder="Write your message..."
            value=""
            maxLength={500}
            onChange={() => {}}
          />

          <ControlledTextArea
            name="default-filled"
            label="Description"
            placeholder="Write your message..."
            value="This is a filled description message."
            maxLength={500}
            onChange={() => {}}
          />

          <ControlledTextArea
            name="default-focused"
            label="Description"
            placeholder="Write your message..."
            value="This is a focused description message."
            maxLength={500}
            autoFocus
            onChange={() => {}}
          />

          <ControlledTextArea
            name="default-disabled"
            label="Description"
            placeholder="Write your message..."
            value=""
            maxLength={500}
            disabled
            onChange={() => {}}
          />

          <ControlledTextArea
            name="default-error"
            label="Description"
            placeholder="Enter a description..."
            value=""
            error="This field is required"
            onChange={() => {}}
          />

          <ControlledTextArea
            name="default-error-filled"
            label="Description"
            placeholder="Enter a description..."
            value="Invalid description content"
            error="This field is required"
            onChange={() => {}}
          />

          <ControlledTextArea
            name="default-limit-exceeded"
            label="Description"
            placeholder="Write your message..."
            value="This message exceeds the fifty character limit so the counter turns red."
            maxLength={50}
            onChange={() => {}}
          />
        </div>
      </section>
    </div>
  ),
};
