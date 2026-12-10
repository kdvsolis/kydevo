export function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#2448d8" />
      <rect x="15" y="13" width="9" height="38" fill="#fff" />
      <path d="M39 13H51L36 32L51 51H39L24 32Z" fill="#ffc940" />
    </svg>
  );
}
