import type { Meta, StoryObj } from "@storybook/react";

import { ProjectHeader } from "@/pages/Home/components/projectHeader";

const meta: Meta<typeof ProjectHeader> = {
  title: "Pages/ProjectHeader",
  component: ProjectHeader,
};

export default meta;

type Story = StoryObj<typeof ProjectHeader>;

export const Default: Story = {
  render: () => <ProjectHeader />,
};
