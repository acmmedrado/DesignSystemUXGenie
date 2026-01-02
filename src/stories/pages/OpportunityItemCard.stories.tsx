import type { Meta, StoryObj } from "@storybook/react";

import { OpportunityItemCard } from "@/pages/JourneyMap/components/JourneyGrid/cards/OpportunityItemCard";

const meta: Meta<typeof OpportunityItemCard> = {
  title: "Pages/OpportunityItemCard",
  component: OpportunityItemCard,
};

export default meta;

type Story = StoryObj<typeof OpportunityItemCard>;

export const Default: Story = {
  args: {
    text: "Simplificar o onboarding",
  },
};
