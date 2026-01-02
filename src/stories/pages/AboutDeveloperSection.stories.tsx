import type { Meta, StoryObj } from "@storybook/react";

import { AboutDeveloperSection } from "@/pages/Home/components/aboutDeveloperSection";

const meta: Meta<typeof AboutDeveloperSection> = {
  title: "Pages/AboutDeveloperSection",
  component: AboutDeveloperSection,
};

export default meta;

type Story = StoryObj<typeof AboutDeveloperSection>;

export const Default: Story = {
  render: () => <AboutDeveloperSection />,
};
