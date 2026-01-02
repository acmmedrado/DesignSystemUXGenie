import type { Meta, StoryObj } from "@storybook/react";

import { ConfirmDeleteDialog } from "@/design-system/components/modals/ConfirmDeleteDialog";

const meta: Meta<typeof ConfirmDeleteDialog> = {
  title: "Components/ConfirmDeleteDialog",
  component: ConfirmDeleteDialog,
};

export default meta;

type Story = StoryObj<typeof ConfirmDeleteDialog>;

export const Default: Story = {
  args: {
    open: true,
    onOpenChange: () => undefined,
    onConfirm: () => undefined,
    onCancel: () => undefined,
  },
};
