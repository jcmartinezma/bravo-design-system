import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from './Badge';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: 'select',
      options: ['neutral', 'info', 'success', 'warning', 'danger'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium'],
    },
  },
  args: {
    label: 'In progress',
    tone: 'neutral',
    size: 'medium',
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const Info: Story = {
  args: {
    tone: 'info',
    label: 'Info',
  },
};

export const Success: Story = {
  args: {
    tone: 'success',
    label: 'Complete',
  },
};

export const Warning: Story = {
  args: {
    tone: 'warning',
    label: 'Needs review',
  },
};

export const Danger: Story = {
  args: {
    tone: 'danger',
    label: 'Failed',
  },
};

export const Small: Story = {
  args: {
    size: 'small',
    tone: 'success',
    label: 'New',
  },
};

export const AllTones: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-xs)', alignItems: 'center' }}>
      <Badge {...args} tone="neutral" label="Neutral" />
      <Badge {...args} tone="info" label="Info" />
      <Badge {...args} tone="success" label="Success" />
      <Badge {...args} tone="warning" label="Warning" />
      <Badge {...args} tone="danger" label="Danger" />
    </div>
  ),
};
