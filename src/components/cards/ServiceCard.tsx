import type { Service } from "@/data/services";

export function ServiceCard({ service, detailed = false }: { service: Service; detailed?: boolean }) {
  return (
    <article className="service" id={service.slug}>
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      {detailed && (
        <>
          <ul>{service.includes.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className="muted">Built with {service.tools}</p>
        </>
      )}
    </article>
  );
}
