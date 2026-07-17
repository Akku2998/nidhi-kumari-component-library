import type { Meta, StoryObj } from "@storybook/react";
import { SearchInput } from "./SearchInput";

const meta: Meta<typeof SearchInput> = {
  title: "Components/SearchInput",
  component: SearchInput,
};

export default meta;

type Story = StoryObj<typeof SearchInput>;

export const Default: Story = {
  args: {
    value: "",
    placeholder: "Search products...",
    onChange: (value) => console.log(value),
    onClear: () => console.log("Clear"),
  },
};

export const WithValue: Story = {
  args: {
    value: "Apple",
    placeholder: "Search products...",
    onChange: (value) => console.log(value),
    onClear: () => console.log("Clear"),
  },
};
