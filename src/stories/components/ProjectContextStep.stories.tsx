import type { Meta, StoryObj } from "@storybook/react";

import { ProjectContextStep } from "@/design-system/components/create-project/steps/ProjectContextStep";
import { CreateProjectFormWrapper } from "./storybookFormWrappers";

const meta: Meta<typeof ProjectContextStep> = {
  title: "Components/ProjectContextStep",
  component: ProjectContextStep,
};

export default meta;

type Story = StoryObj<typeof ProjectContextStep>;

export const Default: Story = {
  render: () => (
    <CreateProjectFormWrapper>
      <ProjectContextStep />
    </CreateProjectFormWrapper>
  ),
};
