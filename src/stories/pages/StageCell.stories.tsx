import type { Meta, StoryObj } from "@storybook/react";

import { StageCell } from "@/pages/JourneyMap/components/JourneyGrid/cells/StageCell";
import { journeyStageData } from "./storybookJourneyData";

const meta: Meta<typeof StageCell> = {
  title: "Pages/StageCell",
  component: StageCell,
};

export default meta;

type Story = StoryObj<typeof StageCell>;

export const Default: Story = {
  render: () => (
    <StageCell cards={journeyStageData[0]} onCardClick={() => undefined} />
  ),
};
