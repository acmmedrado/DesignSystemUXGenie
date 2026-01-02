import type { Meta, StoryObj } from "@storybook/react";

import { AnimatedStarIcon } from "@/design-system/atoms/AnimatedStarIcon";

const meta: Meta<typeof AnimatedStarIcon> = {
  title: "Atoms/AnimatedStarIcon",
  component: AnimatedStarIcon,
};

export default meta;

type Story = StoryObj<typeof AnimatedStarIcon>;

export const Default: Story = {
  args: {
    size: 32,
    color: "#00B6C3",
    active: true,
  },
};
