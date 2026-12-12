export function PageIntro({ eyebrow, title, text }: { eyebrow?: string; title: string; text: string }) {
  return (
    <header className="page-intro wrap">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      <p className="lead">{text}</p>
    </header>
  );
}
