import * as React from "react";

type Props = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  color?: string;
  strokeWidth?: number;
};

const IcoMagicpen = React.forwardRef<SVGSVGElement, Props>(
  (
    {
      size = 20,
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
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...rest}
      >
        <path
          d="M2.91621 17.0833C3.60788 17.775 4.72454 17.775 5.41621 17.0833L16.2495 6.24995C16.9412 5.55828 16.9412 4.44162 16.2495 3.74995C15.5579 3.05828 14.4412 3.05828 13.7495 3.74995L2.91621 14.5833C2.22454 15.275 2.22454 16.3916 2.91621 17.0833Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.0088 7.4917L12.5088 4.9917"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.08301 2.03329L8.33301 1.66663L7.96634 2.91663L8.33301 4.16663L7.08301 3.79996L5.83301 4.16663L6.19967 2.91663L5.83301 1.66663L7.08301 2.03329Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3.75 7.03329L5 6.66663L4.63333 7.91663L5 9.16663L3.75 8.79996L2.5 9.16663L2.86667 7.91663L2.5 6.66663L3.75 7.03329Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.25 11.2L17.5 10.8334L17.1333 12.0834L17.5 13.3334L16.25 12.9667L15 13.3334L15.3667 12.0834L15 10.8334L16.25 11.2Z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
);

IcoMagicpen.displayName = "IcoMagicpen";

export default React.memo(IcoMagicpen);
