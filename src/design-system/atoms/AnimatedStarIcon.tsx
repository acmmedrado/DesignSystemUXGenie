import { Star1 } from "iconsax-reactjs";
import clsx from "clsx";

interface AnimatedStarIconProps {
  size?: number;
  color?: string;
  active?: boolean;
}

export function AnimatedStarIcon({
  size = 24,
  color = "var(--independence)",
  active = false,
}: AnimatedStarIconProps) {
  return (
    <div className="sparkle-star" aria-hidden>
      <Star1
        size={size}
        color={color}
        variant={active ? "Bold" : "Linear"}
        className={clsx({ "sparkle-star__pulse": active })}
      />
      <span className="spark sparkle-1" />
      <span className="spark sparkle-2" />
      <span className="spark sparkle-3" />
    </div>
  );
}
