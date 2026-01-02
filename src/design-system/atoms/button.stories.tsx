import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "./button";

const meta: Meta<typeof Button> = {
  title: "Design System/Atoms/Button",
  component: Button,
  args: {
    children: "Botão primário",
    variant: "default",
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "destructive",
        "outline",
        "secondary",
        "ghost",
        "link",
        "degrade",
        "degradeOutline",
      ],
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg", "icon"],
    },
    iconPosition: {
      control: "select",
      options: ["left", "right", "only"],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {};

export const WithIcon: Story = {
  args: {
    icon: "⭐",
    children: "Com ícone",
  },
};

export const IconOnly: Story = {
  args: {
    icon: "⚡",
    children: undefined,
    iconPosition: "only",
    size: "icon",
    "aria-label": "Ação rápida",
  },
};
