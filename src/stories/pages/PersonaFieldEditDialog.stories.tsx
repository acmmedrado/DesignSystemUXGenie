import type { Meta, StoryObj } from "@storybook/react";

import { PersonaFieldEditDialog } from "@/pages/Persona/components/PersonaFieldEditDialog";
import { personaSelection } from "./storybookJourneyData";

const meta: Meta<typeof PersonaFieldEditDialog> = {
  title: "Pages/PersonaFieldEditDialog",
  component: PersonaFieldEditDialog,
};

export default meta;

type Story = StoryObj<typeof PersonaFieldEditDialog>;

export const Default: Story = {
  render: () => (
    <PersonaFieldEditDialog
      selection={personaSelection}
      onClose={() => undefined}
      onSave={() => undefined}
    />
  ),
};
