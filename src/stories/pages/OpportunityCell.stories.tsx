import type { Meta, StoryObj } from "@storybook/react";

import { OpportunityCell } from "@/pages/JourneyMap/components/JourneyGrid/cells/OpportunityCell";
import { journeyOpportunityData } from "./storybookJourneyData";

const meta: Meta<typeof OpportunityCell> = {
  title: "Pages/OpportunityCell",
  component: OpportunityCell,
};

export default meta;

type Story = StoryObj<typeof OpportunityCell>;

export const Default: Story = {
  render: () => (
    <OpportunityCell cards={journeyOpportunityData[0]} onItemClick={() => undefined} />
  ),
};
