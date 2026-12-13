import { QuoteForm } from "./QuoteForm";
import { site } from "@/lib/site";

export function RequestSection() {
  return (
    <section id="aad-request" className="aad-bleed aad-red">
      <div className="aad-req">
        <div>
          <h2>No shortcuts. Just finishes built to shine.</h2>
          <p style={{ marginTop: 20, fontSize: 19 }}>Start with a quick walkaround and a clear written quote.</p>
          <p>
            Tell us about your vehicle and we&apos;ll call you to set up your appointment. Rather talk now? Call{" "}
            <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a>.
          </p>
        </div>
        <QuoteForm />
      </div>
    </section>
  );
}
