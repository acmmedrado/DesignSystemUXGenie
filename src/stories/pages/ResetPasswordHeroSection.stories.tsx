import type { Meta, StoryObj } from "@storybook/react";

import { ResetPasswordHeroSection } from "@/pages/ResetPassword/components/ResetPasswordHeroSection";

const meta: Meta<typeof ResetPasswordHeroSection> = {
  title: "Pages/ResetPasswordHeroSection",
  component: ResetPasswordHeroSection,
};

export default meta;

type Story = StoryObj<typeof ResetPasswordHeroSection>;

export const Default: Story = {
  render: () => <ResetPasswordHeroSection />,
};
