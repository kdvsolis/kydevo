import Link from "next/link";
import type { Service } from "@/data/services";

export function ServiceCard({ service, index, detailed = false }: { service: Service; index: number; detailed?: boolean }) {
  return (
    <article className="service" id={service.slug}>
      <p className="index">{String(index + 1).padStart(2, "0")}</p>
      <p className="kind">{service.kicker}</p>
      <h3>{detailed ? service.title : service.outcome}</h3>
      <p>{detailed ? service.outcome : service.summary}</p>
      {detailed && (
        <>
          <p className="service-summary">{service.summary}</p>
          <ul className="ticks">{service.includes.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className="muted">Typical tools: {service.tools}</p>
        </>
      )}
      {!detailed && <Link className="text-link" href={`/services#${service.slug}`}>What&apos;s included</Link>}
    </article>
  );
}
