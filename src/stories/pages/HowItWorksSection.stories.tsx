import type { Meta, StoryObj } from "@storybook/react";

import { HowItWorksSection } from "@/pages/Home/components/howItWorksSection";

const meta: Meta<typeof HowItWorksSection> = {
  title: "Pages/HowItWorksSection",
  component: HowItWorksSection,
};

export default meta;

type Story = StoryObj<typeof HowItWorksSection>;

export const Default: Story = {
  render: () => <HowItWorksSection />,
};
