export function PageIntro({ title, text }: { title: string; text: string }) {
  return (
    <div className="page-intro wrap">
      <h1>{title}</h1>
      <p className="lead">{text}</p>
    </div>
  );
}
