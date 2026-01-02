import type { Meta, StoryObj } from "@storybook/react";

import { PersonaFrustrationStep } from "@/design-system/components/create-persona/CreatePersonaSteps/PersonaFrustrationStep";
import { CreatePersonaFormWrapper } from "./storybookFormWrappers";

const meta: Meta<typeof PersonaFrustrationStep> = {
  title: "Components/PersonaFrustrationStep",
  component: PersonaFrustrationStep,
};

export default meta;

type Story = StoryObj<typeof PersonaFrustrationStep>;

export const Default: Story = {
  render: () => (
    <CreatePersonaFormWrapper>
      <PersonaFrustrationStep />
    </CreatePersonaFormWrapper>
  ),
};
