import type { Meta, StoryObj } from "@storybook/react";

import { HomeMenu } from "@/pages/Home/components/homeMenu";

const meta: Meta<typeof HomeMenu> = {
  title: "Pages/HomeMenu",
  component: HomeMenu,
};

export default meta;

type Story = StoryObj<typeof HomeMenu>;

export const Default: Story = {
  render: () => <HomeMenu />,
};
