"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/data/site";

export function Header() {
  const path = usePathname();
  return (
    <header className="header">
      <div className="wrap">
        <Link href="/" className="brand"><Logo />{site.name}</Link>
        <nav aria-label="Main">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={path.startsWith(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
