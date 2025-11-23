import { Star1 } from "iconsax-reactjs";
import clsx from "clsx";
import type { CSSProperties } from "react";

interface AnimatedStarIconProps {
  size?: number;
  color?: string;
  active?: boolean;
  hoverOnly?: boolean;
}

export function AnimatedStarIcon({
  size = 24,
  color = "#f6d14f",
  active = false,
  hoverOnly = false,
}: AnimatedStarIconProps) {
  const accentStyle: CSSProperties = {
    // allow callers to keep their own stroke color while we drive the glow
    // palette from a CSS variable
    ["--spark-color" as string]: color,
  };

  return (
    <div
      className={clsx("sparkle-star", {
        "sparkle-star--hoverable": hoverOnly,
        "sparkle-star--active": active,
      })}
      aria-hidden
      style={accentStyle}
    >
      <span className="sparkle-star__glow" />
      <span className="sparkle-star__halo" />
      <span className="sparkle-star__orbit sparkle-star__orbit--1" />
      <span className="sparkle-star__orbit sparkle-star__orbit--2" />
      <Star1
        size={size}
        color={color}
        variant={active ? "Bold" : "Linear"}
        className={clsx("sparkle-star__icon", { "sparkle-star__pulse": active })}
      />
      <span className="spark sparkle-1" />
      <span className="spark sparkle-2" />
      <span className="spark sparkle-3" />
      <span className="spark sparkle-4" />
      <span className="spark sparkle-5" />
    </div>
  );
}
