import type { Meta, StoryObj } from "@storybook/react";

import { BottomMenu } from "@/design-system/atoms/bottomMenu";

const meta: Meta<typeof BottomMenu> = {
  title: "Atoms/BottomMenu",
  component: BottomMenu,
};

export default meta;

type Story = StoryObj<typeof BottomMenu>;

export const Default: Story = {
  render: () => <BottomMenu />,
};
