type Props = { title?: string; intro?: string; tone?: "plain" | "tint" | "ink"; children: React.ReactNode };

export function Section({ title, intro, tone = "plain", children }: Props) {
  return (
    <section className={`section section-${tone}`}>
      <div className="wrap">
        {title && <h2>{title}</h2>}
        {intro && <p className="lead">{intro}</p>}
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
