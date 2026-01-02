import type { Meta, StoryObj } from "@storybook/react";

import { LoadingOverlay } from "@/design-system/atoms/loadingOverlay";

const meta: Meta<typeof LoadingOverlay> = {
  title: "Atoms/LoadingOverlay",
  component: LoadingOverlay,
};

export default meta;

type Story = StoryObj<typeof LoadingOverlay>;

export const Default: Story = {
  render: () => <LoadingOverlay text="Carregando dados" />,
};
