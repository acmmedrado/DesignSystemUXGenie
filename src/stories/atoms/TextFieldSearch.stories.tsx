import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import TextFieldSearch from "@/design-system/atoms/TextFieldSearch";

const meta: Meta<typeof TextFieldSearch> = {
  title: "Atoms/TextFieldSearch",
  component: TextFieldSearch,
};

export default meta;

type Story = StoryObj<typeof TextFieldSearch>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState("");
    return (
      <div className="max-w-md">
        <TextFieldSearch
          value={value}
          onValueChange={setValue}
          placeholder="Buscar personas"
        />
      </div>
    );
  },
};
