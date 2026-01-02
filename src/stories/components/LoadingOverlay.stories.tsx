import type { Meta, StoryObj } from "@storybook/react";

import { LoadingOverlay } from "@/design-system/components/loadingOverlay";

const meta: Meta<typeof LoadingOverlay> = {
  title: "Components/LoadingOverlay",
  component: LoadingOverlay,
};

export default meta;

type Story = StoryObj<typeof LoadingOverlay>;

export const Default: Story = {
  args: {
    text: "Processando personas",
  },
};
