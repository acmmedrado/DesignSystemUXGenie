import type { Meta, StoryObj } from "@storybook/react";

import { TopBar } from "@/design-system/atoms/topBar";

const meta: Meta<typeof TopBar> = {
  title: "Atoms/TopBar",
  component: TopBar,
};

export default meta;

type Story = StoryObj<typeof TopBar>;

export const Default: Story = {
  render: () => <TopBar />,
};
