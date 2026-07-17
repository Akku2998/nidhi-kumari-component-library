import type { Meta, StoryObj } from "@storybook/react-vite";

import { TextField } from "./TextField";

const meta: Meta<typeof TextField> = {
  title: "Components/TextField",

  component: TextField,

  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof TextField>;

export const Default: Story = {
  args: {
    label: "Username",

    placeholder: "Enter username",
  },
};

export const Error: Story = {
  args: {
    label: "Email",

    error: "Email is required",
  },
};

export const Counter: Story = {
  args: {
    label: "Bio",

    placeholder: "Write something",

    maxLength: 50,

    showCount: true,
  },
};

export const Required: Story = {
  args: {
    label: "Name",

    required: true,
  },
};
