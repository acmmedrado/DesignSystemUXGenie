import * as React from "react";

type Props = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  color?: string;
  strokeWidth?: number;
};

const IcoData = React.forwardRef<SVGSVGElement, Props>(
  (
    {
      size = 18,
      color = "currentColor",
      strokeWidth = 1.5,
      className,
      ...rest
    },
    ref
  ) => (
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
        d="M5.25 6H3C2.175 6 1.5 5.325 1.5 4.5V3C1.5 2.175 2.175 1.5 3 1.5H5.25C6.075 1.5 6.75 2.175 6.75 3V4.5C6.75 5.325 6.075 6 5.25 6Z"
        fill={color}
      />
      <path
        d="M15.6 5.25H12.9C12.405 5.25 12 4.84499 12 4.34999V3.15001C12 2.65501 12.405 2.25 12.9 2.25H15.6C16.095 2.25 16.5 2.65501 16.5 3.15001V4.34999C16.5 4.84499 16.095 5.25 15.6 5.25Z"
        fill={color}
      />
      <path
        d="M15.6 10.875H12.9C12.405 10.875 12 10.47 12 9.97499V8.77501C12 8.28001 12.405 7.875 12.9 7.875H15.6C16.095 7.875 16.5 8.28001 16.5 8.77501V9.97499C16.5 10.47 16.095 10.875 15.6 10.875Z"
        fill={color}
      />
      <path
        opacity="0.37"
        d="M12 9.9375C12.3075 9.9375 12.5625 9.6825 12.5625 9.375C12.5625 9.0675 12.3075 8.8125 12 8.8125H9.9375V4.3125H12C12.3075 4.3125 12.5625 4.0575 12.5625 3.75C12.5625 3.4425 12.3075 3.1875 12 3.1875H6.75C6.4425 3.1875 6.1875 3.4425 6.1875 3.75C6.1875 4.0575 6.4425 4.3125 6.75 4.3125H8.8125V13.5C8.8125 14.64 9.735 15.5625 10.875 15.5625H12C12.3075 15.5625 12.5625 15.3075 12.5625 15C12.5625 14.6925 12.3075 14.4375 12 14.4375H10.875C10.3575 14.4375 9.9375 14.0175 9.9375 13.5V9.9375H12Z"
        fill={color}
      />
      <path
        d="M15.6 16.5H12.9C12.405 16.5 12 16.095 12 15.6V14.4C12 13.905 12.405 13.5 12.9 13.5H15.6C16.095 13.5 16.5 13.905 16.5 14.4V15.6C16.5 16.095 16.095 16.5 15.6 16.5Z"
        fill={color}
      />
    </svg>
  )
);

IcoData.displayName = "IcoData";

export default React.memo(IcoData);
