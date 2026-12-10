"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Keeps contacting one tap away on phones.
export function ContactBar() {
  if (usePathname() === "/contact") return null;
  return <Link href="/contact" className="contact-bar">Message me</Link>;
}
