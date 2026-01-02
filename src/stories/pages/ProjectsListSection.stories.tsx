import type { Meta, StoryObj } from "@storybook/react";

import { ProjectsListSection } from "@/pages/Projects/components/ProjectsListSection";

const meta: Meta<typeof ProjectsListSection> = {
  title: "Pages/ProjectsListSection",
  component: ProjectsListSection,
};

export default meta;

type Story = StoryObj<typeof ProjectsListSection>;

export const Default: Story = {
  render: () => (
    <ProjectsListSection
      projects={[]}
      isLoading={false}
      isError={false}
      onCreateProject={() => undefined}
    />
  ),
};
