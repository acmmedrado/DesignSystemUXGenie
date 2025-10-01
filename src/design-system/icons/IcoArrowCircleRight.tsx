// IcoArrowCircleRight.tsx
import * as React from "react";

type Props = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  color?: string;
  strokeWidth?: number;
  title?: string;
};

const IcoArrowCircleRight = React.forwardRef<SVGSVGElement, Props>(
  (
    {
      size = 20,
      color = "currentColor",
      strokeWidth = 2,
      className,
      title,
      ...rest
    },
    ref
  ) => {
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox="0 0 20 21"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
        className={className}
        strokeWidth={strokeWidth}
        aria-hidden={title ? undefined : true}
        role={title ? "img" : "presentation"}
        {...rest}
      >
        {title ? <title>{title}</title> : null}
        <path
          d="M9.99935 19.6188C5.05768 19.6188 1.04102 15.6021 1.04102 10.6605C1.04102 5.71882 5.05768 1.70215 9.99935 1.70215C14.941 1.70215 18.9577 5.71882 18.9577 10.6605C18.9577 15.6021 14.941 19.6188 9.99935 19.6188ZM9.99935 2.95215C5.74935 2.95215 2.29102 6.41048 2.29102 10.6605C2.29102 14.9105 5.74935 18.3688 9.99935 18.3688C14.2493 18.3688 17.7077 14.9105 17.7077 10.6605C17.7077 6.41048 14.2493 2.95215 9.99935 2.95215Z"
          fill={color}
        />
        <path
          d="M8.94909 14.2274C8.79075 14.2274 8.63242 14.1691 8.50742 14.0441C8.26576 13.8024 8.26576 13.4024 8.50742 13.1608L11.0074 10.6608L8.50742 8.16077C8.26576 7.91911 8.26576 7.51911 8.50742 7.27744C8.74909 7.03577 9.14909 7.03577 9.39076 7.27744L12.3324 10.2191C12.5741 10.4608 12.5741 10.8608 12.3324 11.1024L9.39076 14.0441C9.26576 14.1691 9.10742 14.2274 8.94909 14.2274Z"
          fill={color}
        />
      </svg>
    );
  }
);

IcoArrowCircleRight.displayName = "IcoArrowCircleRight";
export default IcoArrowCircleRight;
