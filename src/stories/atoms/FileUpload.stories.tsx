import type { Meta, StoryObj } from "@storybook/react";

import { FileUpload } from "@/design-system/atoms/FileUpload";

const meta: Meta<typeof FileUpload> = {
  title: "Atoms/FileUpload",
  component: FileUpload,
};

export default meta;

type Story = StoryObj<typeof FileUpload>;

export const Default: Story = {
  render: () => (
    <FileUpload
      files={[
        { key: "1", name: "brief.pdf", status: "completed" },
        { key: "2", name: "wireframe.png", status: "uploading" },
      ]}
      onAddFiles={() => undefined}
      onRemoveFile={() => undefined}
    />
  ),
};
