import { useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { CreatePersonaMultiStepDialog } from "@/design-system/components/CreatePersonaMultiStepDialog";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";

const meta: Meta<typeof CreatePersonaMultiStepDialog> = {
  title: "Components/CreatePersonaMultiStepDialog",
  component: CreatePersonaMultiStepDialog,
};

export default meta;

type Story = StoryObj<typeof CreatePersonaMultiStepDialog>;

function OpenDialog() {
  const { openDialog } = useMultiStepDialog();

  useEffect(() => {
    openDialog({ projectId: "project-1" });
  }, [openDialog]);

  return <CreatePersonaMultiStepDialog />;
}

export const Default: Story = {
  render: () => <OpenDialog />,
};
