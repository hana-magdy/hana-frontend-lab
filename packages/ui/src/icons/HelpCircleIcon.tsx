import type { SVGProps } from "react";

export function HelpCircleIcon({
  className = "size-5",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.67"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="10" cy="10" r="7.5" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.917 7.917a2.083 2.083 0 014.048.694c0 1.389-2.083 2.083-2.083 2.083M10 13.75h.008"
      />
    </svg>
  );
}
