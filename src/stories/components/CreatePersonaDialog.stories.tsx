import { useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { CreatePersonaDialog } from "@/design-system/components/create-persona/CreatePersonaDialog";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";

const meta: Meta<typeof CreatePersonaDialog> = {
  title: "Components/CreatePersonaDialog",
  component: CreatePersonaDialog,
};

export default meta;

type Story = StoryObj<typeof CreatePersonaDialog>;

function OpenDialog() {
  const { openDialog } = useMultiStepDialog();

  useEffect(() => {
    openDialog({ projectId: "project-1" });
  }, [openDialog]);

  return <CreatePersonaDialog />;
}

export const Default: Story = {
  render: () => <OpenDialog />,
};
