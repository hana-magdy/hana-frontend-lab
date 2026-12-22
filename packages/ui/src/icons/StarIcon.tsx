import { SVGProps } from "react";

export function StarIcon({
  className = "size-5",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.67"
      className={className}
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 2.5l2.318 4.696 5.182.754-3.75 3.654.885 5.161L10 14.327l-4.635 2.438.885-5.161-3.75-3.654 5.182-.754L10 2.5z"
      />
    </svg>
  );
}
