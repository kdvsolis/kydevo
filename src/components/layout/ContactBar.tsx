"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Appears after the hero, so the intro video is not covered on first view.
export function ContactBar() {
  const path = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (path === "/contact") return null;

  return (
    <Link
      href="/contact"
      className={visible ? "contact-bar is-visible" : "contact-bar"}
      tabIndex={visible ? undefined : -1}
      aria-hidden={visible ? undefined : true}
    >
      Start a project
    </Link>
  );
}
