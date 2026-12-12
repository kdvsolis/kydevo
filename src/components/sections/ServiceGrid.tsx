import { ServiceCard } from "@/components/cards/ServiceCard";
import { services } from "@/data/services";

export function ServiceGrid({ detailed }: { detailed?: boolean }) {
  return (
    <div className="service-grid">
      {services.map((service, index) => (
        <ServiceCard key={service.slug} service={service} index={index} detailed={detailed} />
      ))}
    </div>
  );
}
