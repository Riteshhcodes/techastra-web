export function GaugeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" />
      <path d="M12 3v2" />
      <path d="M6 6l1.5 1.5" />
      <path d="M21 12h-2" />
      <path d="M16.5 16.5 15 15" />
      <path d="m12 21 3-3" />
      <path d="m3 12 3-3" />
      <path d="M3 21h18" />
    </svg>
  );
}
