import type { Meta, StoryObj } from "@storybook/react";

import { Progress } from "@/design-system/atoms/progress";

const meta: Meta<typeof Progress> = {
  title: "Atoms/Progress",
  component: Progress,
};

export default meta;

type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  args: {
    value: 64,
  },
};
