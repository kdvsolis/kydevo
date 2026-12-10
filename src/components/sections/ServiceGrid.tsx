import { ServiceCard } from "@/components/cards/ServiceCard";
import { services } from "@/data/services";

export function ServiceGrid({ detailed }: { detailed?: boolean }) {
  return <div className="grid">{services.map((s) => <ServiceCard key={s.slug} service={s} detailed={detailed} />)}</div>;
}
