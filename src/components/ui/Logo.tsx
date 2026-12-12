export function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#1e3d32" />
      <path d="M8.2 7.2h3.1v17.6H8.2V7.2Z" fill="#f6f1e8" />
      <path d="M22.2 7.2h3.2L18.4 16l7 8.8h-3.3L15.2 16l7-8.8Z" fill="#e4d2b0" />
    </svg>
  );
}
