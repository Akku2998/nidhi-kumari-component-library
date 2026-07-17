import type { Meta, StoryObj } from "@storybook/react";
import { Header } from "./Header";

const meta: Meta<typeof Header> = {
  title: "Layout/Header",
  component: Header,
};

export default meta;

type Story = StoryObj<typeof Header>;

export const Default: Story = {
  args: {
    title: "Todo Dashboard",
    subtitle: "Manage your daily tasks efficiently",
  },
};

export const TitleOnly: Story = {
  args: {
    title: "Dashboard",
  },
};
