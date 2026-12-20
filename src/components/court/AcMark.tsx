interface AcMarkProps {
  className?: string;
}

/** Original AC monogram sourced from assets/ac.svg, tinted via currentColor. */
export default function AcMark({ className = 'h-[26px] w-auto' }: AcMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 80 44"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        stroke="none"
        fillRule="evenodd"
        d="M0 41 21 3h11l21 38H42L27 13 11 41H0Zm21-8 6-11 10 19H17l4-8Zm51-5a12 12 0 1 1 0-12l8-5A22 22 0 1 0 80 33l-8-5Z"
      />
    </svg>
  );
}
