import type { Meta, StoryObj } from "@storybook/react-vite";

import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",

  component: Input,

  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: "Username",

    placeholder: "Enter username",

    helperText: "Your public username",
  },
};

export const Error: Story = {
  args: {
    label: "Email",

    placeholder: "Enter email",

    error: "Email is required",
  },
};

export const Password: Story = {
  args: {
    label: "Password",

    variant: "password",
  },
};

export const Disabled: Story = {
  args: {
    label: "Name",

    disabled: true,

    placeholder: "Disabled input",
  },
};

export const WithPrefix: Story = {
  args: {
    label: "Search",

    prefix: "🔍",

    placeholder: "Search...",
  },
};
