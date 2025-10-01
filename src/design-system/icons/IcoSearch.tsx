// src/design-system/icons/IcoSearch.tsx
import * as React from "react";

type Props = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  color?: string;
  strokeWidth?: number;
};

const IcoSearch = React.forwardRef<SVGSVGElement, Props>(
  (
    {
      size = 16,
      color = "currentColor",
      strokeWidth = 1.5,
      className,
      ...rest
    },
    ref
  ) => {
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox="0 0 16 17"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...rest}
      >
        <path
          d="M7.33398 13.9917C10.6477 13.9917 13.334 11.3054 13.334 7.9917C13.334 4.67799 10.6477 1.9917 7.33398 1.9917C4.02028 1.9917 1.33398 4.67799 1.33398 7.9917C1.33398 11.3054 4.02028 13.9917 7.33398 13.9917Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.6196 14.4516C12.973 15.5182 13.7796 15.6249 14.3996 14.6916C14.9663 13.8382 14.593 13.1382 13.5663 13.1382C12.8063 13.1316 12.3796 13.7249 12.6196 14.4516Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
);

IcoSearch.displayName = "IcoSearch";

export default React.memo(IcoSearch);
