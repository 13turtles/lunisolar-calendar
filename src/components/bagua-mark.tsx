export function BaguaMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle
        cx="24"
        cy="24"
        r="21"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.55"
      />
      <circle
        cx="24"
        cy="24"
        r="15.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.3"
      />
      <path
        d="M24 8.5a7.75 7.75 0 0 0 0 15.5 7.75 7.75 0 0 1 0 15.5 15.5 15.5 0 0 0 0-31Z"
        fill="currentColor"
      />
      <circle cx="24" cy="16.25" r="2.1" fill="var(--color-background)" />
      <circle cx="24" cy="31.75" r="2.1" fill="currentColor" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line
          key={a}
          x1="24"
          y1="1.2"
          x2="24"
          y2="4.4"
          stroke="currentColor"
          strokeWidth="1.6"
          opacity="0.7"
          transform={`rotate(${a} 24 24)`}
        />
      ))}
    </svg>
  );
}
