import type { Meta, StoryObj } from "@storybook/react-vite";

import { Switch } from "./Switch";

const meta: Meta<typeof Switch> = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  args: {
    label: "Dark Mode",
  },
};

export const Checked: Story = {
  args: {
    label: "Notifications",
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "Auto Save",
    disabled: true,
  },
};

export const Error: Story = {
  args: {
    label: "Location",
    error: "Please enable location",
  },
};

export const Helper: Story = {
  args: {
    label: "Email Alerts",
    helperText: "Receive updates by email",
  },
};
