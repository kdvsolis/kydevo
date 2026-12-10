import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

export function CtaBand() {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>Have something you need built?</h2>
        <p>Tell me what it should do. The first call is free.</p>
        <div className="actions">
          <Button href={`https://wa.me/${site.phones[0].number}?text=${encodeURIComponent(site.chatMessage)}`}>Chat on WhatsApp</Button>
          <Button href="/contact" variant="ghost">Viber and email</Button>
        </div>
      </div>
    </section>
  );
}
