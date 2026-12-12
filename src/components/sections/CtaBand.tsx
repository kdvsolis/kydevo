import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

export function CtaBand() {
  const whatsapp = `https://wa.me/${site.phones[0].number}?text=${encodeURIComponent(site.chatMessage)}`;
  return (
    <section className="cta">
      <div className="wrap cta-grid">
        <div>
          <p className="eyebrow eyebrow-on-dark">Next step</p>
          <h2>Tell me what you need shipped.</h2>
          <p>The first conversation is free. You will talk to me, not an account manager. WhatsApp, Viber, and email are all on the contact page.</p>
        </div>
        <div className="actions">
          <Button href="/contact">Start a project</Button>
          <Button href={whatsapp} variant="ghost">Chat on WhatsApp</Button>
        </div>
      </div>
    </section>
  );
}
