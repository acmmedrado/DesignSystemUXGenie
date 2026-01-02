import type { Meta, StoryObj } from "@storybook/react";

import { PersonaDataStep } from "@/design-system/components/create-persona/CreatePersonaSteps/PersonaDataStep";
import { CreatePersonaFormWrapper } from "./storybookFormWrappers";

const meta: Meta<typeof PersonaDataStep> = {
  title: "Components/PersonaDataStep",
  component: PersonaDataStep,
};

export default meta;

type Story = StoryObj<typeof PersonaDataStep>;

export const Default: Story = {
  render: () => (
    <CreatePersonaFormWrapper>
      <PersonaDataStep />
    </CreatePersonaFormWrapper>
  ),
};
