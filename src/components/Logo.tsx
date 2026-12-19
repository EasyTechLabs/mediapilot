type Props = { className?: string };

/** Original MediaPilot mark: a play triangle inside a guided path. */
export function LogoMark({ className }: Props) {
  return (
    <svg className={className} viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="currentColor" opacity="0.12" />
      <path d="M6 22c4-1 6-4 8-8s5-7 12-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M13 12.5v8l6.5-4z" fill="currentColor" />
    </svg>
  );
}
