import type { Meta, StoryObj } from "@storybook/react";

import { HeroStatsCard } from "@/pages/Home/components/HeroStatsCard";

const meta: Meta<typeof HeroStatsCard> = {
  title: "Pages/HeroStatsCard",
  component: HeroStatsCard,
};

export default meta;

type Story = StoryObj<typeof HeroStatsCard>;

export const Default: Story = {
  render: () => <HeroStatsCard />,
};
