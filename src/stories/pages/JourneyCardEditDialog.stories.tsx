import type { Meta, StoryObj } from "@storybook/react";

import { JourneyCardEditDialog } from "@/pages/JourneyMap/components/JourneyGrid/JourneyCardEditDialog";
import { journeySelection } from "./storybookJourneyData";

const meta: Meta<typeof JourneyCardEditDialog> = {
  title: "Pages/JourneyCardEditDialog",
  component: JourneyCardEditDialog,
};

export default meta;

type Story = StoryObj<typeof JourneyCardEditDialog>;

export const Default: Story = {
  render: () => (
    <JourneyCardEditDialog
      selection={journeySelection}
      onClose={() => undefined}
      onSave={() => undefined}
    />
  ),
};
