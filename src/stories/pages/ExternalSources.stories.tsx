import type { Meta, StoryObj } from "@storybook/react";

import { ExternalSources } from "@/pages/Home/components/externalSources";

const meta: Meta<typeof ExternalSources> = {
  title: "Pages/ExternalSources",
  component: ExternalSources,
};

export default meta;

type Story = StoryObj<typeof ExternalSources>;

export const Default: Story = {
  render: () => <ExternalSources />,
};
