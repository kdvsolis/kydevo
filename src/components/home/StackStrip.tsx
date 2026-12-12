import { Section } from "@/components/ui/Section";
import { stackGroups } from "@/data/content";

export function StackStrip() {
  return (
    <Section
      id="tools"
      eyebrow="Technical range"
      title="The tools, kept in their place."
      intro="Founders hire an outcome. This is the range behind it, for the technical person on your side who wants to know."
      tone="plain"
    >
      <div className="stack-groups">
        {stackGroups.map((group) => (
          <div key={group.label}>
            <h3>{group.label}</h3>
            <ul className="tags">
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
