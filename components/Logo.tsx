/** Site mark: a rounded square with a rising bar and a tick. */
export default function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="var(--accent)" />
      <path d="M11 27V20M17.5 27V15M24 27v-5" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      <path d="m24.5 14.5 3 3 5-6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
