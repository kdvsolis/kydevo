import { Button } from "@/components/ui/Button";
import { PageIntro } from "@/components/ui/PageIntro";

export default function NotFound() {
  return (
    <>
      <PageIntro title="Page not found" text="That address does not match any page here." />
      <div className="wrap page-end"><Button href="/">Go to the home page</Button></div>
    </>
  );
}
