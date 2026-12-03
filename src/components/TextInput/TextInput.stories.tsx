import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

import { iconNames } from '../../icons';

import { TextInput } from './TextInput';

const meta = {
  title: 'Components/TextInput',
  component: TextInput,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium'],
    },
    leadingIcon: {
      control: 'select',
      options: [undefined, ...iconNames],
    },
    error: { control: 'boolean' },
    disabled: { control: 'boolean' },
    showLabel: { control: 'boolean' },
    onChange: { table: { disable: true } },
  },
  args: {
    onChange: fn(),
    label: 'Search',
    placeholder: 'Placeholder',
    helperText: 'Helper text',
    size: 'small',
    leadingIcon: 'search',
    error: false,
    disabled: false,
    showLabel: true,
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Medium: Story = {
  args: {
    size: 'medium',
  },
};

export const WithoutIcon: Story = {
  args: {
    leadingIcon: undefined,
    label: 'Email',
    placeholder: 'you@example.com',
    helperText: 'We will never share your email',
  },
};

export const WithValue: Story = {
  args: {
    defaultValue: 'Design systems',
    placeholder: 'Placeholder',
  },
};

export const Error: Story = {
  args: {
    error: true,
    helperText: 'Enter a valid value',
    defaultValue: '',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    defaultValue: 'Unavailable',
  },
};

export const Focus: Story = {
  args: {
    label: 'Focus me',
  },
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector('input');
    input?.focus();
  },
};

export const AllStates: Story = {
  render: (args) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(16rem, 20rem))',
        gap: 'var(--spacing-md)',
      }}
    >
      <TextInput {...args} label="Default" helperText="Helper text" />
      <TextInput {...args} size="medium" label="Default" helperText="Helper text" />
      <TextInput {...args} label="Error" error helperText="Enter a valid value" />
      <TextInput {...args} size="medium" label="Error" error helperText="Enter a valid value" />
      <TextInput {...args} label="Disabled" disabled helperText="Helper text" />
      <TextInput {...args} size="medium" label="Disabled" disabled helperText="Helper text" />
    </div>
  ),
};
