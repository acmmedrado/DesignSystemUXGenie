import type { Meta, StoryObj } from "@storybook/react";

import { HeroSection } from "@/pages/Home/components/heroSection";

const meta: Meta<typeof HeroSection> = {
  title: "Pages/HeroSection",
  component: HeroSection,
};

export default meta;

type Story = StoryObj<typeof HeroSection>;

export const Default: Story = {
  render: () => <HeroSection />,
};
