import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Foundations/Typography",
};

export default meta;

type Story = StoryObj;

const samples = [
  { label: "Display 1", className: "typo-display-1" },
  { label: "Display 2", className: "typo-display-2" },
  { label: "H1", className: "typo-h1" },
  { label: "H2", className: "typo-h2" },
  { label: "H3", className: "typo-h3" },
  { label: "H4", className: "typo-h4" },
  { label: "H5", className: "typo-h5" },
  { label: "H6", className: "typo-h6" },
  { label: "Subtitle 1", className: "typo-subtitle-1" },
  { label: "Subtitle 2", className: "typo-subtitle-2" },
  { label: "Body 1", className: "typo-body-1" },
  { label: "Body 2", className: "typo-body-2" },
  { label: "Caption", className: "typo-caption" },
  { label: "Overline", className: "typo-overline" },
  { label: "Button", className: "typo-button" },
  { label: "Badge", className: "typo-badge" },
  { label: "Label", className: "typo-label" },
  { label: "Link", className: "typo-link" },
  { label: "Number", className: "typo-number" },
  { label: "Roboto Label", className: "typo-roboto-label" },
  { label: "Roboto Body", className: "typo-roboto-body" },
  { label: "City", className: "typo-city" },
  { label: "Attribute Name", className: "typo-atribbute-name" },
  { label: "Mono", className: "typo-mono" },
];

export const Overview: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      {samples.map((sample) => (
        <div key={sample.label} className="flex flex-col gap-2">
          <span className="typo-caption text-[var(--philippine-grey)]">
            {sample.label} · {sample.className}
          </span>
          <div className={`${sample.className} text-[var(--dark-charcoal)]`}>
            A IA ajuda você a criar experiências incríveis.
          </div>
        </div>
      ))}
    </div>
  ),
};
