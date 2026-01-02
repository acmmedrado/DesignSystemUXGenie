import type { Meta, StoryObj } from "@storybook/react";

import { ProjectBasicsStep } from "@/design-system/components/create-project/steps/ProjectBasicsStep";
import { CreateProjectFormWrapper } from "./storybookFormWrappers";

const meta: Meta<typeof ProjectBasicsStep> = {
  title: "Components/ProjectBasicsStep",
  component: ProjectBasicsStep,
};

export default meta;

type Story = StoryObj<typeof ProjectBasicsStep>;

export const Default: Story = {
  render: () => (
    <CreateProjectFormWrapper>
      <ProjectBasicsStep />
    </CreateProjectFormWrapper>
  ),
};
