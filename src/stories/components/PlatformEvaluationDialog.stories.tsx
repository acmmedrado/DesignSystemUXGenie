import { useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { PlatformEvaluationDialog } from "@/design-system/components/platform-evaluation/PlatformEvaluationDialog";
import { usePlatformEvaluationDialog } from "@/contexts/PlatformEvaluationDialogContext";

const meta: Meta<typeof PlatformEvaluationDialog> = {
  title: "Components/PlatformEvaluationDialog",
  component: PlatformEvaluationDialog,
};

export default meta;

type Story = StoryObj<typeof PlatformEvaluationDialog>;

function OpenDialog() {
  const { openDialog } = usePlatformEvaluationDialog();

  useEffect(() => {
    openDialog();
  }, [openDialog]);

  return <PlatformEvaluationDialog />;
}

export const Default: Story = {
  render: () => <OpenDialog />,
};
