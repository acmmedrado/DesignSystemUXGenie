import type { Meta, StoryObj } from "@storybook/react";

import { ConfirmExitDialog } from "@/design-system/components/modals/ConfirmExitDialog";

const meta: Meta<typeof ConfirmExitDialog> = {
  title: "Components/ConfirmExitDialog",
  component: ConfirmExitDialog,
};

export default meta;

type Story = StoryObj<typeof ConfirmExitDialog>;

export const Default: Story = {
  args: {
    open: true,
    onOpenChange: () => undefined,
    onConfirm: () => undefined,
    onCancel: () => undefined,
  },
};
