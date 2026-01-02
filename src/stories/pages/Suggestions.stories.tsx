import type { Meta, StoryObj } from "@storybook/react";

import { Suggestions } from "@/pages/Chat/components/suggestions";

const meta: Meta<typeof Suggestions> = {
  title: "Pages/Suggestions",
  component: Suggestions,
};

export default meta;

type Story = StoryObj<typeof Suggestions>;

export const Default: Story = {
  render: () => <Suggestions onSuggestionClick={() => undefined} />,
};
