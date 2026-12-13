"use client";

import { useRef, useState } from "react";
import { site } from "@/lib/site";

const SERVICES = ["Full Detail", "Ceramic Coating", "Paint Correction", "PPF (Clear Bra)", "Window Tint"];
const LOCATIONS = [
  `At our ${site.primaryCity} studio`,
  "Mobile detailing at my location",
  "Unsure, recommend what's best",
];
const STEPS = ["Service", "Contact", "Vehicle", "Details"];

type FormState = {
  services: string[];
  serviceLocation: string;
  vehicle: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  smsOk: "" | "yes" | "no";
  street: string;
  city: string;
  zip: string;
  referral: string;
  description: string;
  consent: boolean;
};

const initial: FormState = {
  services: [],
  serviceLocation: "",
  vehicle: "",
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  smsOk: "",
  street: "",
  city: "",
  zip: "",
  referral: "",
  description: "",
  consent: false,
};

export function QuoteForm() {
  const [step, setStep] = useState(1);
  const [f, setF] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setF((s) => ({ ...s, [k]: v }));

  const validCurrent = () => {
    const els = formRef.current?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea") ?? [];
    for (const el of Array.from(els)) {
      if (!el.checkValidity()) {
        el.reportValidity();
        return false;
      }
    }
    return true;
  };

  const next = () => {
    if (validCurrent()) {
      setError("");
      setStep((s) => Math.min(4, s + 1));
    }
  };
  const back = () => setStep((s) => Math.max(1, s - 1));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) return next();
    if (!validCurrent()) return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, smsOk: f.smsOk === "yes" }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("idle");
    }
  };

  if (status === "done") {
    return (
      <div className="aad-formcard" role="status">
        <div className="aad-done">
          <div className="tick">✓</div>
          <h3>Thanks, {f.firstName}! Your request is in.</h3>
          <p>
            We&apos;ll call you at {f.phone} shortly to set up your walkaround and written quote. Need us sooner? Call{" "}
            <a href={`tel:${site.phoneE164}`} style={{ color: "#b8272d" }}>{site.phoneDisplay}</a>.
          </p>
        </div>
      </div>
    );
  }

  const privacyLink = `${site.domain}${site.privacyUrl}`;

  return (
    <div className="aad-formcard">
      <ol className="aad-steps" style={{ padding: 0, margin: "0 0 26px" }} aria-label="Progress">
        {STEPS.map((label, i) => {
          const n = i + 1;
          const cls = n === step ? "active" : n < step ? "done" : "";
          return (
            <li key={label} className={cls} aria-current={n === step ? "step" : undefined}>
              <i>{n}</i>
              {label}
            </li>
          );
        })}
      </ol>

      <form ref={formRef} onSubmit={submit} noValidate>
        {step === 1 && (
          <div>
            <fieldset>
              <legend>Which services are you interested in?</legend>
              <div className="aad-opts">
                {SERVICES.map((s) => (
                  <label className="aad-opt" key={s}>
                    <input
                      type="checkbox"
                      checked={f.services.includes(s)}
                      onChange={(e) =>
                        set("services", e.target.checked ? [...f.services, s] : f.services.filter((x) => x !== s))
                      }
                    />
                    <span>{s}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Where would you like the service performed? *</legend>
              <div className="aad-opts">
                {LOCATIONS.map((l) => (
                  <label className="aad-opt" key={l}>
                    <input type="radio" name="loc" required checked={f.serviceLocation === l} onChange={() => set("serviceLocation", l)} />
                    <span>{l}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="aad-field" style={{ marginBottom: 20 }}>
              <span className="l" style={{ fontWeight: 700, display: "block", marginBottom: 8 }}>Vehicle Year, Make &amp; Model</span>
              <input type="text" value={f.vehicle} placeholder="2023 Porsche 911 Carrera" onChange={(e) => set("vehicle", e.target.value)} />
            </label>
            <div className="aad-btnrow">
              <button type="button" className="aad-b-red" onClick={next}>NEXT</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="aad-fgrid">
              <label className="aad-field"><span className="l" style={lbl}>First name *</span>
                <input type="text" required autoComplete="given-name" value={f.firstName} onChange={(e) => set("firstName", e.target.value)} /></label>
              <label className="aad-field"><span className="l" style={lbl}>Last name *</span>
                <input type="text" required autoComplete="family-name" value={f.lastName} onChange={(e) => set("lastName", e.target.value)} /></label>
              <label className="aad-field"><span className="l" style={lbl}>Phone *</span>
                <input type="tel" required autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} /></label>
              <label className="aad-field"><span className="l" style={lbl}>Email *</span>
                <input type="email" required autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label>
            </div>
            <fieldset>
              <legend>Is it okay for {site.name} to text the phone number above? *</legend>
              <div className="aad-opts">
                {(["yes", "no"] as const).map((v) => (
                  <label className="aad-opt" key={v}>
                    <input type="radio" name="sms" required checked={f.smsOk === v} onChange={() => set("smsOk", v)} />
                    <span>{v === "yes" ? "Yes" : "No"}</span>
                  </label>
                ))}
              </div>
              <p className="aad-fine" style={{ color: "#5f6368", marginTop: 10 }}>
                By checking yes, you agree to receive appointment reminders and service updates via SMS from {site.name}. Message frequency varies. Message and data rates may apply. For help, reply HELP. To opt out, reply STOP. Your information will not be shared with third parties. See our privacy policy and terms at {privacyLink}.
              </p>
            </fieldset>
            <div className="aad-btnrow">
              <button type="button" className="aad-b-line-dark" onClick={back}>BACK</button>
              <button type="button" className="aad-b-red" onClick={next}>NEXT</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="aad-fgrid">
              <label className="aad-field full"><span className="l" style={lbl}>Street address (for mobile service) *</span>
                <input type="text" required autoComplete="street-address" value={f.street} onChange={(e) => set("street", e.target.value)} /></label>
              <label className="aad-field"><span className="l" style={lbl}>City *</span>
                <input type="text" required autoComplete="address-level2" value={f.city} onChange={(e) => set("city", e.target.value)} /></label>
              <label className="aad-field"><span className="l" style={lbl}>ZIP code *</span>
                <input type="text" required inputMode="numeric" autoComplete="postal-code" value={f.zip} onChange={(e) => set("zip", e.target.value)} /></label>
            </div>
            <div className="aad-btnrow">
              <button type="button" className="aad-b-line-dark" onClick={back}>BACK</button>
              <button type="button" className="aad-b-red" onClick={next}>NEXT</button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <label className="aad-field" style={{ display: "block", marginBottom: 20 }}>
              <span className="l" style={lbl}>How did you hear about us? If someone referred you, tell us who. *</span>
              <input type="text" required value={f.referral} onChange={(e) => set("referral", e.target.value)} />
            </label>
            <label className="aad-field" style={{ display: "block", marginBottom: 20 }}>
              <span className="l" style={lbl}>Brief description</span>
              <textarea rows={4} value={f.description} placeholder="Tell us about your vehicle's paint, interior condition, or goals..." onChange={(e) => set("description", e.target.value)} />
            </label>
            <label className="aad-check">
              <input type="checkbox" required checked={f.consent} onChange={(e) => set("consent", e.target.checked)} />
              <span>
                I consent to having this website store my submitted information and receive phone calls and/or emails from {site.name} in order to respond to my inquiry. See our privacy policy and terms at {privacyLink}.
              </span>
            </label>
            {error && <div className="aad-err" role="alert">{error}</div>}
            <div className="aad-btnrow">
              <button type="button" className="aad-b-line-dark" onClick={back}>BACK</button>
              <button type="submit" className="aad-b-red" disabled={status === "sending"}>
                {status === "sending" ? "SENDING…" : "REQUEST MY FREE QUOTE"}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

const lbl: React.CSSProperties = { fontWeight: 700, fontSize: 16, display: "block", marginBottom: 8 };
