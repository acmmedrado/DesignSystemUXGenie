import type { Meta, StoryObj } from "@storybook/react";

import { PainCell } from "@/pages/JourneyMap/components/JourneyGrid/cells/PainCell";
import { journeyPainData } from "./storybookJourneyData";

const meta: Meta<typeof PainCell> = {
  title: "Pages/PainCell",
  component: PainCell,
};

export default meta;

type Story = StoryObj<typeof PainCell>;

export const Default: Story = {
  render: () => <PainCell cards={journeyPainData[0]} onItemClick={() => undefined} />,
};
