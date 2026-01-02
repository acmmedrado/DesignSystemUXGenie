import type { Meta, StoryObj } from "@storybook/react";

import { ProjectTable } from "@/design-system/components/ProjectTable";

const meta: Meta<typeof ProjectTable> = {
  title: "Components/ProjectTable",
  component: ProjectTable,
};

export default meta;

type Story = StoryObj<typeof ProjectTable>;

export const Empty: Story = {
  render: () => <ProjectTable data={[]} onCreateProject={() => undefined} />,
};
