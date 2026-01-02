import type { Meta, StoryObj } from "@storybook/react";

import { Alert, AlertDescription, AlertTitle } from "@/design-system/atoms/alert";

const meta: Meta<typeof Alert> = {
  title: "Atoms/Alert",
  component: Alert,
};

export default meta;

type Story = StoryObj<typeof Alert>;

export const Default: Story = {
  render: () => (
    <Alert>
      <AlertTitle>Atualização disponível</AlertTitle>
      <AlertDescription>
        Nova versão do projeto pronta para revisão.
      </AlertDescription>
    </Alert>
  ),
};
