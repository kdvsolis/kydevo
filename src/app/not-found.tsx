import { Button } from "@/components/ui/Button";
import { PageIntro } from "@/components/ui/PageIntro";

export default function NotFound() {
  return (
    <>
      <PageIntro eyebrow="404" title="That page is not here." text="The address does not match anything on this site." />
      <div className="wrap page-end"><Button href="/">Back to the homepage</Button></div>
    </>
  );
}
