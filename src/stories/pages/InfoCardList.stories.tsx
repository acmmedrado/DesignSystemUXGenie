import type { Meta, StoryObj } from "@storybook/react";

import { InfoCardList } from "@/pages/Home/components/infoCardList";

const meta: Meta<typeof InfoCardList> = {
  title: "Pages/InfoCardList",
  component: InfoCardList,
};

export default meta;

type Story = StoryObj<typeof InfoCardList>;

export const Default: Story = {
  render: () => <InfoCardList />,
};
