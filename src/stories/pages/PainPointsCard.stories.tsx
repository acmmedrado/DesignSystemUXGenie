import type { Meta, StoryObj } from "@storybook/react";

import { PainPointsCard } from "@/pages/JourneyMap/components/JourneyGrid/cards/PainPointsCard";
import { journeyPainData } from "./storybookJourneyData";

const meta: Meta<typeof PainPointsCard> = {
  title: "Pages/PainPointsCard",
  component: PainPointsCard,
};

export default meta;

type Story = StoryObj<typeof PainPointsCard>;

export const Default: Story = {
  render: () => <PainPointsCard items={journeyPainData[0][0].items} />,
};
