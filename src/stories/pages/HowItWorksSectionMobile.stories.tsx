import type { Meta, StoryObj } from "@storybook/react";

import { HowItWorksSectionMobile } from "@/pages/Home/components/howItWorksSectionMobile";

const meta: Meta<typeof HowItWorksSectionMobile> = {
  title: "Pages/HowItWorksSectionMobile",
  component: HowItWorksSectionMobile,
};

export default meta;

type Story = StoryObj<typeof HowItWorksSectionMobile>;

export const Default: Story = {
  render: () => <HowItWorksSectionMobile />,
};
