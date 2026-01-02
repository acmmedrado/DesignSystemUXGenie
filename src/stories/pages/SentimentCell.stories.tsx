import type { Meta, StoryObj } from "@storybook/react";

import { SentimentCell } from "@/pages/JourneyMap/components/JourneyGrid/cells/SentimentCell";
import { journeyEmotionData } from "./storybookJourneyData";

const meta: Meta<typeof SentimentCell> = {
  title: "Pages/SentimentCell",
  component: SentimentCell,
};

export default meta;

type Story = StoryObj<typeof SentimentCell>;

export const Default: Story = {
  render: () => (
    <SentimentCell cards={journeyEmotionData[0]} onCardClick={() => undefined} />
  ),
};
