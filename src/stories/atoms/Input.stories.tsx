import type { Meta, StoryObj } from "@storybook/react";

import { Input } from "@/design-system/atoms/input";

const meta: Meta<typeof Input> = {
  title: "Atoms/Input",
  component: Input,
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: "Digite algo",
  },
};

export const States: Story = {
  render: () => (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Input placeholder="Texto padrão" />
      <Input placeholder="Com valor" defaultValue="Joana Silva" />
      <Input placeholder="Desabilitado" disabled />
    </div>
  ),
};
