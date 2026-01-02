import type { Meta, StoryObj } from "@storybook/react";

import { LandingNavigation } from "@/pages/Home/components/landingNavigation";

const meta: Meta<typeof LandingNavigation> = {
  title: "Pages/LandingNavigation",
  component: LandingNavigation,
};

export default meta;

type Story = StoryObj<typeof LandingNavigation>;

export const Default: Story = {
  render: () => <LandingNavigation />,
};
