// src/design-system/icons/IcoUserOctagon.tsx
import * as React from "react";

type Props = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  color?: string;
  strokeWidth?: number;
};

const IcoUserOctagon = React.forwardRef<SVGSVGElement, Props>(
  (
    {
      size = 19,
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
        viewBox="0 0 19 19"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        strokeWidth={strokeWidth}
        {...rest}
      >
        <path
          opacity="0.4"
          d="M16.4097 7.09567V12.2256C16.4097 13.0656 15.9597 13.8457 15.2322 14.2732L10.7772 16.8457C10.0497 17.2657 9.14973 17.2657 8.41473 16.8457L3.95973 14.2732C3.23223 13.8532 2.78223 13.0731 2.78223 12.2256V7.09567C2.78223 6.25567 3.23223 5.47564 3.95973 5.04814L8.41473 2.47564C9.14223 2.05564 10.0422 2.05564 10.7772 2.47564L15.2322 5.04814C15.9597 5.47564 16.4097 6.24817 16.4097 7.09567Z"
          fill={color}
        />
        <path
          d="M9.59906 9.66051C10.5642 9.66051 11.3466 8.87811 11.3466 7.91299C11.3466 6.94788 10.5642 6.16553 9.59906 6.16553C8.63394 6.16553 7.85156 6.94788 7.85156 7.91299C7.85156 8.87811 8.63394 9.66051 9.59906 9.66051Z"
          fill={color}
        />
        <path
          d="M11.6095 13.1554C12.217 13.1554 12.5695 12.4805 12.232 11.978C11.722 11.2205 10.732 10.7104 9.59949 10.7104C8.46699 10.7104 7.47699 11.2205 6.96699 11.978C6.62949 12.4805 6.98199 13.1554 7.58949 13.1554H11.6095Z"
          fill={color}
        />
      </svg>
    );
  }
);

IcoUserOctagon.displayName = "IcoUserOctagon";

export default React.memo(IcoUserOctagon);
