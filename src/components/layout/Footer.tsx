import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand-block">
          <p className="footer-brand">{site.name}</p>
          <p>{site.fullName}, {site.role.toLowerCase()}. Works remotely with clients worldwide.</p>
        </div>
        <div>
          <p className="footer-label">Pages</p>
          <ul>
            {site.nav.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            {site.phones.map((phone) => (
              <li key={phone.number}><a href={`tel:+${phone.number}`}>{phone.display}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Elsewhere</p>
          <ul>
            <li><a href={site.links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={site.links.resume} target="_blank" rel="noopener noreferrer">Résumé</a></li>
            <li><a href={site.links.videos} target="_blank" rel="noopener noreferrer">Video portfolio</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p>English and Filipino · Remote</p>
      </div>
    </footer>
  );
}
