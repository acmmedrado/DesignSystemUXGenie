import type { Meta, StoryObj } from "@storybook/react";

import { ArtifactsTable } from "@/design-system/components/ArtifactsTable";

const meta: Meta<typeof ArtifactsTable> = {
  title: "Components/ArtifactsTable",
  component: ArtifactsTable,
};

export default meta;

type Story = StoryObj<typeof ArtifactsTable>;

export const Empty: Story = {
  render: () => <ArtifactsTable data={[]} onOpen={() => undefined} />,
};
