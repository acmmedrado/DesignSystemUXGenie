import type { Meta, StoryObj } from "@storybook/react";

import { VerifyEmailHeroSection } from "@/pages/VerifyEmail/components/VerifyEmailHeroSection";

const meta: Meta<typeof VerifyEmailHeroSection> = {
  title: "Pages/VerifyEmailHeroSection",
  component: VerifyEmailHeroSection,
};

export default meta;

type Story = StoryObj<typeof VerifyEmailHeroSection>;

export const Default: Story = {
  render: () => <VerifyEmailHeroSection />,
};
