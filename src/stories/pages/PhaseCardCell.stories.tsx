import type { Meta, StoryObj } from "@storybook/react";

import { PhaseCardCell } from "@/pages/JourneyMap/components/JourneyGrid/cells/PhaseCardCell";

const meta: Meta<typeof PhaseCardCell> = {
  title: "Pages/PhaseCardCell",
  component: PhaseCardCell,
};

export default meta;

type Story = StoryObj<typeof PhaseCardCell>;

export const Default: Story = {
  render: () => (
    <PhaseCardCell
      icon={({ width = 18, height = 18 }) => (
        <span style={{ width, height, display: "inline-flex" }}>🚀</span>
      )}
      content="Fase 1"
    />
  ),
};
