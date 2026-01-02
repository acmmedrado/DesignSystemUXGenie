import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Foundations/Colors",
};

export default meta;

type Story = StoryObj;

type ColorToken = {
  name: string;
  value: string;
  text?: string;
};

const palette: ColorToken[] = [
  { name: "Independence", value: "var(--independence)", text: "#435565" },
  { name: "Verdigris", value: "var(--verdigris)", text: "#52B1BB" },
  { name: "Tiffany Blue", value: "var(--tiffany-blue)", text: "#00B6C3" },
  { name: "Sea Serpent", value: "var(--sea-serpent)", text: "#66C2C9" },
  { name: "Ghost White", value: "var(--ghost-white)", text: "#F9F9F9" },
  { name: "Dark Charcoal", value: "var(--dark-charcoal)", text: "#323333" },
  { name: "Light Silver", value: "var(--light-silver)", text: "#D9D9D9" },
  { name: "Charleston Green", value: "var(--charleston-green)", text: "#292D32" },
  { name: "Gunmetal", value: "var(--gunmetal)", text: "#27323B" },
  { name: "Purple", value: "var(--purple)", text: "#9124FF" },
  { name: "Dim Gray", value: "var(--dim-gray)", text: "#696D6E" },
  { name: "Myrtle Green", value: "var(--myrtle-green)", text: "#286D72" },
  { name: "Outer Space", value: "var(--outer-space)", text: "#414D55" },
  { name: "Sonic Silver", value: "var(--sonic-silver)", text: "#727677" },
  { name: "Philippine Grey", value: "var(--philippine-grey)", text: "#919191" },
  { name: "Platinum", value: "var(--platinum)", text: "#E7E7E7" },
];

export const Palette: Story = {
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {palette.map((color) => (
        <div
          key={color.name}
          className="rounded-[12px] border border-[var(--light-silver)] bg-white p-4"
        >
          <div
            className="h-16 w-full rounded-[10px] border border-[var(--light-silver)]"
            style={{ backgroundColor: color.value }}
          />
          <div className="mt-3 flex flex-col gap-1">
            <span className="typo-body-2 text-[var(--dark-charcoal)]">
              {color.name}
            </span>
            <span className="typo-caption text-[var(--independence)]">
              {color.text}
            </span>
          </div>
        </div>
      ))}
    </div>
  ),
};
