import type { Meta, StoryObj } from "@storybook/react";

import { LoginHeroSection } from "@/pages/Login/components/LoginHeroSection";

const meta: Meta<typeof LoginHeroSection> = {
  title: "Pages/LoginHeroSection",
  component: LoginHeroSection,
};

export default meta;

type Story = StoryObj<typeof LoginHeroSection>;

export const Default: Story = {
  render: () => <LoginHeroSection />,
};
