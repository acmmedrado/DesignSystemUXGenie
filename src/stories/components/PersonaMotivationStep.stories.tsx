import type { Meta, StoryObj } from "@storybook/react";

import { PersonaMotivationStep } from "@/design-system/components/create-persona/CreatePersonaSteps/PersonaMotivationStep";
import { CreatePersonaFormWrapper } from "./storybookFormWrappers";

const meta: Meta<typeof PersonaMotivationStep> = {
  title: "Components/PersonaMotivationStep",
  component: PersonaMotivationStep,
};

export default meta;

type Story = StoryObj<typeof PersonaMotivationStep>;

export const Default: Story = {
  render: () => (
    <CreatePersonaFormWrapper>
      <PersonaMotivationStep />
    </CreatePersonaFormWrapper>
  ),
};
