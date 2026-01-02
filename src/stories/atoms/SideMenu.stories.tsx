import type { Meta, StoryObj } from "@storybook/react";

import { SideMenu } from "@/design-system/atoms/sideMenu";

const meta: Meta<typeof SideMenu> = {
  title: "Atoms/SideMenu",
  component: SideMenu,
};

export default meta;

type Story = StoryObj<typeof SideMenu>;

export const Default: Story = {
  render: () => <SideMenu />,
};
