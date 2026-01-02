import type { Meta, StoryObj } from "@storybook/react";

import { JourneyGrid } from "@/pages/JourneyMap/components/JourneyGrid/JourneyGrid";
import {
  journeyEmotionData,
  journeyOpportunityData,
  journeyPainData,
  journeyStageData,
} from "./storybookJourneyData";

const meta: Meta<typeof JourneyGrid> = {
  title: "Pages/JourneyGrid",
  component: JourneyGrid,
};

export default meta;

type Story = StoryObj<typeof JourneyGrid>;

export const Default: Story = {
  render: () => (
    <JourneyGrid
      stageData={journeyStageData}
      painData={journeyPainData}
      opportunityData={journeyOpportunityData}
      emotionData={journeyEmotionData}
    />
  ),
};
