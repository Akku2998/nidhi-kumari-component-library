import type { Meta, StoryObj } from "@storybook/react-vite";

import { Textarea } from "./Textarea";

const meta: Meta<typeof Textarea> = {
  title: "Components/Textarea",

  component: Textarea,

  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: {
    label: "Description",

    placeholder: "Enter description",
  },
};

export const Error: Story = {
  args: {
    label: "Address",

    error: "Address is required",
  },
};

export const Counter: Story = {
  args: {
    label: "Bio",

    maxLength: 200,

    showCount: true,

    placeholder: "Write something",
  },
};

export const Disabled: Story = {
  args: {
    label: "Comment",

    disabled: true,
  },
};

export const Readonly: Story = {
  args: {
    label: "Username",

    readOnly: true,

    value: "Rahul",
  },
};
