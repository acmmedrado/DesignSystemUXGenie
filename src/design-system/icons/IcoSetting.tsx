import * as React from "react";

type Props = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  color?: string;
};

function IcoSetting({ size = 20, color = "currentColor", ...rest }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path
        opacity={0.4}
        d="M15.7834 4.51662L11.4751 2.02495C10.6501 1.54995 9.3584 1.54995 8.5334 2.02495L4.1834 4.53328C2.4584 5.69995 2.3584 5.87495 2.3584 7.73328V12.2583C2.3584 14.1166 2.4584 14.2999 4.21673 15.4833L8.52506 17.9749C8.94173 18.2166 9.47507 18.3333 10.0001 18.3333C10.5251 18.3333 11.0584 18.2166 11.4667 17.9749L15.8167 15.4666C17.5417 14.2999 17.6417 14.1249 17.6417 12.2666V7.73328C17.6417 5.87495 17.5417 5.69995 15.7834 4.51662Z"
        fill={color}
      />
      <path
        d="M9.99984 12.7084C11.4956 12.7084 12.7082 11.4959 12.7082 10.0001C12.7082 8.50431 11.4956 7.29175 9.99984 7.29175C8.50407 7.29175 7.2915 8.50431 7.2915 10.0001C7.2915 11.4959 8.50407 12.7084 9.99984 12.7084Z"
        fill={color}
      />
    </svg>
  );
}

export default IcoSetting;
