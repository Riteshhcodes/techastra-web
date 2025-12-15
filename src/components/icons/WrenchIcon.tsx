export function WrenchIcon(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M22 12a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z" />
      <path d="M17 12h-2" />
      <path d="M12 17v-2" />
      <path d="M8 12H2l2-4 2.5 2.5L9 8l2.5 2.5L14 8l2 4Z" />
    </svg>
  );
}
