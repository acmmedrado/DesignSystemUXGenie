import type { Meta, StoryObj } from "@storybook/react";

import { LabelCell } from "@/pages/JourneyMap/components/JourneyGrid/cells/LabelCell";

const meta: Meta<typeof LabelCell> = {
  title: "Pages/LabelCell",
  component: LabelCell,
};

export default meta;

type Story = StoryObj<typeof LabelCell>;

export const Default: Story = {
  render: () => <LabelCell label="Estágios" variant="header" isFirst />,
};
