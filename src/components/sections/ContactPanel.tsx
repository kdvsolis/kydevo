import { CopyEmail } from "@/components/ui/CopyEmail";
import { mailProviders } from "@/data/mail";
import { site } from "@/data/site";

export function ContactPanel() {
  return (
    <div className="panel">
      <h2>Start a conversation</h2>
      <p className="muted">WhatsApp and Viber are the fastest. Both numbers reach me.</p>
      <ul className="phones">
        {site.phones.map((phone) => (
          <li key={phone.number}>
            <a className="phone-link" href={`tel:+${phone.number}`}>{phone.display}</a>
            <a className="btn btn-whatsapp" href={`https://wa.me/${phone.number}?text=${encodeURIComponent(site.chatMessage)}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${phone.display}`}>WhatsApp</a>
            <a className="btn btn-viber" href={`viber://chat?number=%2B${phone.number}`} aria-label={`Viber ${phone.display}`}>Viber</a>
          </li>
        ))}
      </ul>
      <h3>Or write it down</h3>
      <p className="muted">One click opens a draft already addressed to me.</p>
      <div className="mail-buttons">
        {mailProviders.map((provider) => (
          <a key={provider.name} className="btn btn-ghost" href={provider.url} target="_blank" rel="noopener noreferrer">{provider.name}</a>
        ))}
      </div>
      <CopyEmail />
    </div>
  );
}
