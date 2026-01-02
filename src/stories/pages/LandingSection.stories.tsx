import type { Meta, StoryObj } from "@storybook/react";

import { LandingSection } from "@/pages/Home/components/landingSection";

const meta: Meta<typeof LandingSection> = {
  title: "Pages/LandingSection",
  component: LandingSection,
};

export default meta;

type Story = StoryObj<typeof LandingSection>;

export const Default: Story = {
  render: () => <LandingSection />,
};
