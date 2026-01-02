import type { Meta, StoryObj } from "@storybook/react";

import { Checkbox } from "@/design-system/atoms/checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Atoms/Checkbox",
  component: Checkbox,
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Checked: Story = {
  args: {
    checked: true,
    sizePx: 20,
    radiusPx: 6,
  },
};

export const Unchecked: Story = {
  args: {
    checked: false,
    sizePx: 20,
    radiusPx: 6,
  },
};
