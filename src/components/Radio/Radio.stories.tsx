import type { Meta, StoryObj } from "@storybook/react-vite";

import { Radio } from "./Radio";

const meta: Meta<typeof Radio> = {
  title: "Components/Radio",
  component: Radio,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Radio>;

export const Default: Story = {
  args: {
    label: "Male",
    name: "gender",
  },
};

export const Checked: Story = {
  args: {
    label: "Female",
    name: "gender",
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "Other",
    disabled: true,
  },
};

export const Error: Story = {
  args: {
    label: "Male",
    error: "Please select one option",
  },
};

export const Helper: Story = {
  args: {
    label: "Subscribe",
    helperText: "Select one option",
  },
};
