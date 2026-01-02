import { useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { CreateProjectDialog } from "@/design-system/components/create-project/CreateProjectDialog";
import { useProjectDialog } from "@/contexts/ProjectDialogContext";

const meta: Meta<typeof CreateProjectDialog> = {
  title: "Components/CreateProjectDialog",
  component: CreateProjectDialog,
};

export default meta;

type Story = StoryObj<typeof CreateProjectDialog>;

function OpenDialog() {
  const { openDialog } = useProjectDialog();

  useEffect(() => {
    openDialog();
  }, [openDialog]);

  return <CreateProjectDialog />;
}

export const Default: Story = {
  render: () => <OpenDialog />,
};
