import type { Meta, StoryObj } from "@storybook/react";

import { PersonaBehaviorStep } from "@/design-system/components/create-persona/CreatePersonaSteps/PersonaBehaviorStep";
import { CreatePersonaFormWrapper } from "./storybookFormWrappers";

const meta: Meta<typeof PersonaBehaviorStep> = {
  title: "Components/PersonaBehaviorStep",
  component: PersonaBehaviorStep,
};

export default meta;

type Story = StoryObj<typeof PersonaBehaviorStep>;

export const Default: Story = {
  render: () => (
    <CreatePersonaFormWrapper>
      <PersonaBehaviorStep />
    </CreatePersonaFormWrapper>
  ),
};
