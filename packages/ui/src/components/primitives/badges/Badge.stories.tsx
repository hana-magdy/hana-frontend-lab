import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge, size, variant  } from '.';

const meta: Meta<typeof Badge
> = {
  title: 'Primitives/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['neutral', 'error', 'warning', 'success', 'brand'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;


const variants: variant[] = ['secondary', 'error', 'warning', 'success', 'primary'];
const sizes: size[] = ['small', 'medium', 'large'];

export const AllVariantsAndSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => (
        <div key={variant} className="flex items-center gap-4">
          <span className="w-20 text-sm capitalize text-neutral-600">{variant}</span>
          {sizes.map((size) => (
            <Badge key={size} variant={variant} size={size}>
              Label
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
};
