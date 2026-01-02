import type { Meta, StoryObj } from "@storybook/react";

import { OpportunityCard } from "@/pages/JourneyMap/components/JourneyGrid/cards/OpportunityCard";
import { journeyOpportunityData } from "./storybookJourneyData";

const meta: Meta<typeof OpportunityCard> = {
  title: "Pages/OpportunityCard",
  component: OpportunityCard,
};

export default meta;

type Story = StoryObj<typeof OpportunityCard>;

export const Default: Story = {
  render: () => (
    <OpportunityCard opportunities={journeyOpportunityData[0][0].opportunities} />
  ),
};
