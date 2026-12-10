"use client";

import { useId, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/data";
import { m } from "@/lib/messages";
import { useLang } from "./client";
import { T } from "./ui";

type L = { en: string; ta: string };
export type Field =
  | { name: string; label: L; type: "text" | "tel" | "date" | "number"; required?: boolean; min?: number; max?: number; placeholder?: L }
  | { name: string; label: L; type: "select"; options: L[]; required?: boolean }
  | { name: string; label: L; type: "textarea"; required?: boolean; placeholder?: L };

/**
 * Enquiry form that turns the answers into a WhatsApp message to the lounge.
 * (Plan Task 3.3 saves enquiries server-side; until the backend exists, WhatsApp is the channel the owner already uses.)
 */
export function EnquiryForm({ subject, fields, submit }: { subject: string; fields: Field[]; submit: L }) {
  const [lang] = useLang();
  const uid = useId();
  const [values, setValues] = useState<Record<string, string>>({});
  const [tried, setTried] = useState(false);
  const missing = fields.filter((f) => f.required && !values[f.name]?.trim());

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (missing.length) {
      document.getElementById(`${uid}-${missing[0].name}`)?.focus();
      return;
    }
    const lines = [`*${subject}*`, ...fields.filter((f) => values[f.name]).map((f) => `${f.label.en}: ${values[f.name]}`)];
    window.open(`${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  };

  return (
    <form className="card enquiry" onSubmit={send} noValidate>
      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const err = tried && f.required && !values[f.name]?.trim();
        const common = {
          id,
          name: f.name,
          value: values[f.name] ?? "",
          required: f.required,
          "aria-invalid": err || undefined,
          "aria-describedby": err ? `${id}-err` : undefined,
          onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setValues((v) => ({ ...v, [f.name]: e.target.value })),
        };
        return (
          <div key={f.name} className={`field ${f.type === "textarea" ? "span-2" : ""}`}>
            <label htmlFor={id}>
              <T {...f.label} />
              {f.required && <span aria-hidden style={{ color: "var(--red)" }}> *</span>}
            </label>
            {f.type === "select" ? (
              <select {...common}>
                <option value="">—</option>
                {f.options.map((o) => <option key={o.en} value={o.en}>{o[lang]}</option>)}
              </select>
            ) : f.type === "textarea" ? (
              <textarea {...common} rows={4} placeholder={f.placeholder?.[lang]} />
            ) : (
              <input {...common} type={f.type} min={"min" in f ? f.min : undefined} max={"max" in f ? f.max : undefined} placeholder={f.placeholder?.[lang]} inputMode={f.type === "tel" ? "tel" : f.type === "number" ? "numeric" : undefined} autoComplete={f.type === "tel" ? "tel" : f.name === "name" ? "name" : undefined} />
            )}
            {err && <span id={`${id}-err`} className="field-err"><T en="Please fill this in" ta="இதை நிரப்பவும்" /></span>}
          </div>
        );
      })}
      <div className="span-2 enquiry-actions">
        <button type="submit" className="btn btn-cta btn-lg"><MessageCircle size={18} aria-hidden /> <T {...submit} /></button>
        <a href={`tel:${site.phones[0].replace(/\s/g, "")}`} className="btn btn-ghost btn-lg"><Phone size={17} aria-hidden /> <T {...m.cta.call} /></a>
      </div>
      <p className="span-2" style={{ color: "var(--text-muted)", fontSize: 13 }}>
        <T en="Opens WhatsApp with your details filled in. We reply during opening hours." ta="உங்கள் விவரங்களுடன் வாட்ஸ்அப் திறக்கும். திறந்திருக்கும் நேரத்தில் பதிலளிப்போம்." />
      </p>
    </form>
  );
}
