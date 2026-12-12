type Props = {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: React.ReactNode;
  tone?: "plain" | "tint" | "ink";
  children: React.ReactNode;
};

export function Section({ id, eyebrow, title, intro, tone = "plain", children }: Props) {
  return (
    <section id={id} className={`section section-${tone}`}>
      <div className="wrap">
        {(eyebrow || title || intro) && (
          <div className={intro ? "section-head has-intro" : "section-head"}>
            <div>
              {eyebrow && <p className="eyebrow">{eyebrow}</p>}
              {title && <h2>{title}</h2>}
            </div>
            {intro && <p className="lead">{intro}</p>}
          </div>
        )}
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
