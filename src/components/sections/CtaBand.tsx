import { Button } from "@/components/ui/Button";

export function CtaBand() {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>Have something you need built?</h2>
        <p>Tell me what it should do. The first call is free.</p>
        <Button href="/contact">Start a project</Button>
      </div>
    </section>
  );
}
