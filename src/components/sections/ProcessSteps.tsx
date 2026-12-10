import { steps } from "@/data/content";

export function ProcessSteps() {
  return (
    <ol className="steps">
      {steps.map((step) => (
        <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>
      ))}
    </ol>
  );
}
