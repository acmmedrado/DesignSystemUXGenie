import type { Meta, StoryObj } from "@storybook/react";

import { ProjectConfigurationStep } from "@/design-system/components/create-project/steps/ProjectConfigurationStep";
import { CreateProjectFormWrapper } from "./storybookFormWrappers";

const meta: Meta<typeof ProjectConfigurationStep> = {
  title: "Components/ProjectConfigurationStep",
  component: ProjectConfigurationStep,
};

export default meta;

type Story = StoryObj<typeof ProjectConfigurationStep>;

export const Default: Story = {
  render: () => (
    <CreateProjectFormWrapper>
      <ProjectConfigurationStep />
    </CreateProjectFormWrapper>
  ),
};
