import type { Meta, StoryObj } from "@storybook/react";

import { Textarea } from "@/design-system/atoms/textarea";

const meta: Meta<typeof Textarea> = {
  title: "Atoms/Textarea",
  component: Textarea,
};

export default meta;

type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  args: {
    placeholder: "Conte mais detalhes",
  },
};

export const States: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Textarea placeholder="Mensagem padrão" />
      <Textarea defaultValue="Texto preenchido para revisão." />
      <Textarea placeholder="Desabilitado" disabled />
    </div>
  ),
};
