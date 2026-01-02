import type { Meta, StoryObj } from "@storybook/react";

import { PersonaObjectiveStep } from "@/design-system/components/create-persona/CreatePersonaSteps/PersonaObjectiveStep";
import { CreatePersonaFormWrapper } from "./storybookFormWrappers";

const meta: Meta<typeof PersonaObjectiveStep> = {
  title: "Components/PersonaObjectiveStep",
  component: PersonaObjectiveStep,
};

export default meta;

type Story = StoryObj<typeof PersonaObjectiveStep>;

export const Default: Story = {
  render: () => (
    <CreatePersonaFormWrapper>
      <PersonaObjectiveStep />
    </CreatePersonaFormWrapper>
  ),
};
