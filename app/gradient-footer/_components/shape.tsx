import React from 'react';

interface MaskProps extends React.SVGProps<SVGMaskElement> {
  maskType?: string; // allow maskType
}

const Mask: React.FC<MaskProps> = props => <mask {...props} />;

export const Shape = () => {
  return (
    <svg
      width="1058"
      height="985"
      viewBox="0 0 1058 985"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <Mask
        id="mask0_20_71"
        maskType="alpha"
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="1058"
        height="1086"
      >
        <path
          d="M314.5 0C488.194 0 629 140.806 629 314.5C629 488.194 488.194 629 314.5 629C140.806 629 0 488.194 0 314.5C0 140.806 140.806 0 314.5 0ZM314.5 153.415C225.535 153.415 153.415 225.535 153.415 314.5C153.415 403.465 225.535 475.585 314.5 475.585C403.465 475.585 475.585 403.465 475.585 314.5C475.585 225.535 403.465 153.415 314.5 153.415Z"
          fill="#D9D9D9"
        />
        <path
          d="M743.5 457C917.194 457 1058 597.806 1058 771.5C1058 945.194 917.194 1086 743.5 1086C569.806 1086 429 945.194 429 771.5C429 597.806 569.806 457 743.5 457ZM743.5 610.415C654.535 610.415 582.415 682.535 582.415 771.5C582.415 860.465 654.535 932.585 743.5 932.585C832.465 932.585 904.585 860.465 904.585 771.5C904.585 682.535 832.465 610.415 743.5 610.415Z"
          fill="#D9D9D9"
        />
      </Mask>
      <g mask="url(#mask0_20_71)">
        <rect x="278" y="302" width="482" height="494" fill="#D9D9D9" />
      </g>
    </svg>
  );
};
