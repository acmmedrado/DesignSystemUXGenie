import * as React from "react";

type Props = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  color?: string;
  strokeWidth?: number;
};

function IcoCloseSquare({
  size = 20,
  color = "currentColor",
  strokeWidth = 2,
  className,
  ...rest
}: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...rest}
    >
      <path
        opacity="0.4"
        d="M13.4915 1.66699H6.50817C3.47484 1.66699 1.6665 3.47533 1.6665 6.50866V13.4837C1.6665 16.5253 3.47484 18.3337 6.50817 18.3337H13.4832C16.5165 18.3337 18.3248 16.5253 18.3248 13.492V6.50866C18.3332 3.47533 16.5248 1.66699 13.4915 1.66699Z"
        fill={color}
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <path
        d="M10.8831 9.9998L12.7998 8.08314C13.0415 7.84147 13.0415 7.44147 12.7998 7.1998C12.5581 6.95814 12.1581 6.95814 11.9165 7.1998L9.9998 9.11647L8.08314 7.1998C7.84147 6.95814 7.44147 6.95814 7.1998 7.1998C6.95814 7.44147 6.95814 7.84147 7.1998 8.08314L9.11647 9.9998L7.1998 11.9165C6.95814 12.1581 6.95814 12.5581 7.1998 12.7998C7.3248 12.9248 7.48314 12.9831 7.64147 12.9831C7.7998 12.9831 7.95814 12.9248 8.08314 12.7998L9.9998 10.8831L11.9165 12.7998C12.0415 12.9248 12.1998 12.9831 12.3581 12.9831C12.5165 12.9831 12.6748 12.9248 12.7998 12.7998C13.0415 12.5581 13.0415 12.1581 12.7998 11.9165L10.8831 9.9998Z"
        fill={color}
      />
    </svg>
  );
}

export default IcoCloseSquare;
