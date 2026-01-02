import type { Meta, StoryObj } from "@storybook/react";

import { ProjectCategoryStep } from "@/design-system/components/create-project/steps/ProjectCategoryStep";
import { CreateProjectFormWrapper } from "./storybookFormWrappers";

const meta: Meta<typeof ProjectCategoryStep> = {
  title: "Components/ProjectCategoryStep",
  component: ProjectCategoryStep,
};

export default meta;

type Story = StoryObj<typeof ProjectCategoryStep>;

export const Default: Story = {
  render: () => (
    <CreateProjectFormWrapper>
      <ProjectCategoryStep />
    </CreateProjectFormWrapper>
  ),
};
