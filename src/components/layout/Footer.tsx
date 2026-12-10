import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>{site.name} is run by {site.fullName}, {site.role.toLowerCase()} working remotely</p>
        <ul>
          <li><Link href="/contact">Email</Link></li>
          <li><a href={site.links.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={site.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={site.links.videos} target="_blank" rel="noreferrer">Video portfolio</a></li>
        </ul>
      </div>
    </footer>
  );
}
