import { CopyEmail } from "@/components/ui/CopyEmail";
import { mailProviders } from "@/data/mail";
import { site } from "@/data/site";

export function ContactPanel() {
  return (
    <div className="panel">
      <h2>Message me directly</h2>
      <p className="muted">Chat is the quickest way to reach me.</p>
      <ul className="phones">
        {site.phones.map((p) => (
          <li key={p.number}>
            <span>{p.display}</span>
            <a className="btn btn-whatsapp" href={`https://wa.me/${p.number}?text=${encodeURIComponent(site.chatMessage)}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${p.display}`}>WhatsApp</a>
            <a className="btn btn-viber" href={`viber://chat?number=%2B${p.number}`} aria-label={`Viber ${p.display}`}>Viber</a>
          </li>
        ))}
      </ul>
      <h3>Or send an email</h3>
      <p className="muted">One click opens a draft already addressed to me.</p>
      <div className="mail-buttons">
        {mailProviders.map((p) => (
          <a key={p.name} className="btn btn-ghost" href={p.url} target="_blank" rel="noopener noreferrer">{p.name}</a>
        ))}
      </div>
      <CopyEmail />
    </div>
  );
}
