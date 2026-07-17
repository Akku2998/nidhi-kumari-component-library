import type { Meta, StoryObj } from "@storybook/react-vite";

import { Checkbox } from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",

  component: Checkbox,

  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    label: "Accept Terms",
  },
};

export const Checked: Story = {
  args: {
    label: "Remember Me",
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    disabled: true,
  },
};

export const Error: Story = {
  args: {
    label: "Terms",
    error: "You must accept terms",
  },
};

export const Helper: Story = {
  args: {
    label: "Subscribe",
    helperText: "Receive product updates",
  },
};
