import * as React from "react";

type Props = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  color?: string;
  strokeWidth?: number;
};

const IcoMap = React.forwardRef<SVGSVGElement, Props>(
  ({ size = 18, color = "currentColor", strokeWidth = 1.5, className, ...rest }, ref) => {
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...rest}
      >
        <path
          opacity="0.4"
          d="M6.42027 2.50488V13.2524C6.16527 13.2599 5.91027 13.3199 5.72277 13.4324L3.96027 14.4374C2.73027 15.1424 1.71777 14.5574 1.71777 13.1324V5.83488C1.71777 5.36238 2.05527 4.77738 2.47527 4.53738L5.72277 2.67738C5.91027 2.57238 6.16527 2.51238 6.42027 2.50488Z"
          fill={color}
        />
        <path
          d="M11.7974 4.74745V15.495C11.5349 15.5025 11.2799 15.4575 11.0774 15.36L7.13992 13.3875C6.93742 13.29 6.68242 13.245 6.41992 13.2525V2.50495C6.68242 2.49745 6.93742 2.54245 7.13992 2.63995L11.0774 4.61245C11.2799 4.70995 11.5349 4.75495 11.7974 4.74745Z"
          fill={color}
        />
        <path
          opacity="0.4"
          d="M16.5004 4.86755V12.165C16.5004 12.6375 16.1629 13.2225 15.7429 13.4625L12.4954 15.3225C12.3079 15.4275 12.0529 15.4875 11.7979 15.495V4.74755C12.0529 4.74005 12.3079 4.68005 12.4954 4.56755L14.2579 3.56255C15.4879 2.85755 16.5004 3.44255 16.5004 4.86755Z"
          fill={color}
        />
      </svg>
    );
  }
);

IcoMap.displayName = "IcoMap";

export default React.memo(IcoMap);
