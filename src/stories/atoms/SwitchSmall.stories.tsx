import type { Meta, StoryObj } from "@storybook/react";

import { SwitchSmall } from "@/design-system/atoms/SwitchSmall";

const meta: Meta<typeof SwitchSmall> = {
  title: "Atoms/SwitchSmall",
  component: SwitchSmall,
};

export default meta;

type Story = StoryObj<typeof SwitchSmall>;

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
};

export const Unchecked: Story = {
  args: {
    defaultChecked: false,
  },
};
