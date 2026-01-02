import type { Meta, StoryObj } from "@storybook/react";

import { StageInfoCard } from "@/pages/JourneyMap/components/JourneyGrid/cards/StageInfoCard";

const meta: Meta<typeof StageInfoCard> = {
  title: "Pages/StageInfoCard",
  component: StageInfoCard,
};

export default meta;

type Story = StoryObj<typeof StageInfoCard>;

export const Default: Story = {
  render: () => (
    <StageInfoCard
      stage="Descoberta"
      subtitle="Pesquisa inicial"
      description="Entender necessidades do usuário."
    />
  ),
};
