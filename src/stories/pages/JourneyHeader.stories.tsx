import type { Meta, StoryObj } from "@storybook/react";

import { JourneyHeader } from "@/pages/JourneyMap/components/JourneyHeader";

const meta: Meta<typeof JourneyHeader> = {
  title: "Pages/JourneyHeader",
  component: JourneyHeader,
};

export default meta;

type Story = StoryObj<typeof JourneyHeader>;

export const Default: Story = {
  render: () => <JourneyHeader />,
};
