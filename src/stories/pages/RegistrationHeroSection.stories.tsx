import type { Meta, StoryObj } from "@storybook/react";

import { RegistrationHeroSection } from "@/pages/Cadastro/components/RegistrationHeroSection";

const meta: Meta<typeof RegistrationHeroSection> = {
  title: "Pages/RegistrationHeroSection",
  component: RegistrationHeroSection,
};

export default meta;

type Story = StoryObj<typeof RegistrationHeroSection>;

export const Default: Story = {
  render: () => <RegistrationHeroSection />,
};
