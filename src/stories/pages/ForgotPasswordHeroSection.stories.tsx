import type { Meta, StoryObj } from "@storybook/react";

import { ForgotPasswordHeroSection } from "@/pages/ForgotPassword/components/ForgotPasswordHeroSection";

const meta: Meta<typeof ForgotPasswordHeroSection> = {
  title: "Pages/ForgotPasswordHeroSection",
  component: ForgotPasswordHeroSection,
};

export default meta;

type Story = StoryObj<typeof ForgotPasswordHeroSection>;

export const Default: Story = {
  render: () => <ForgotPasswordHeroSection />,
};
