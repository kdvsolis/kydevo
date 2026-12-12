import Link from "next/link";

type Props = { href: string; children: React.ReactNode; variant?: "primary" | "ghost" };

export function Button({ href, children, variant = "primary" }: Props) {
  const className = `btn btn-${variant}`;
  return href.startsWith("/") ? (
    <Link href={href} className={className}>{children}</Link>
  ) : (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>
  );
}
