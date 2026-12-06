"use client";

import { useActionState, useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { submitLead, type LeadState } from "@/app/actions/lead";
import { PRIVACY_URL } from "@/lib/config";
import { SiteAnchor } from "@/components/site/SiteAnchor";
import { siteCopy } from "@/lib/content/site";
import { demoCopy as copy } from "@/lib/content/contatti";

const demoAction = submitLead.bind(null, "demo");
const initialState: LeadState = { status: "idle" };

export function DemoForm() {
  const [state, action, pending] = useActionState(demoAction, initialState);
  const [values, setValues] = useState({ name: "", email: "", employees: "", cashManagement: "", privacy: false });
  const errors = state.status === "error" ? state.fields : undefined;
  const delivered = state.status === "success";
  useEffect(() => { if (delivered) track("demo_submit"); }, [delivered]);

  function field(name: keyof typeof values) {
    return { id: `demo-${name}`, name, "aria-invalid": !!errors?.[name], "aria-describedby": errors?.[name] ? `demo-${name}-error` : undefined };
  }

  function error(name: keyof typeof values) {
    return errors?.[name] && <small id={`demo-${name}-error`}>{errors[name]}</small>;
  }

  return (
    <div className="demo-form">
      <p className="form-message" aria-live="polite" aria-atomic="true">
        {state.status === "error" && state.message}
        {state.status === "preview" && copy.preview}
        {delivered && copy.received}
      </p>
      {!delivered && state.status !== "preview" && <form action={action} aria-busy={pending}>
        <fieldset className="lead-fields" disabled={pending}>
          <div className="lead-field"><label htmlFor="demo-name">{copy.name}</label><input {...field("name")} autoComplete="name" required maxLength={120} value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} />{error("name")}</div>
          <div className="lead-field"><label htmlFor="demo-email">{copy.email}</label><input {...field("email")} type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} />{error("email")}</div>
          <div className="lead-field"><label htmlFor="demo-employees">{copy.employees}</label><select {...field("employees")} required value={values.employees} onChange={(e) => setValues({ ...values, employees: e.target.value })}><option value="">{copy.select}</option>{copy.sizes.map((size) => <option key={size}>{size}</option>)}</select>{error("employees")}</div>
          <div className="lead-field"><label htmlFor="demo-cashManagement">{copy.management}</label><select {...field("cashManagement")} required value={values.cashManagement} onChange={(e) => setValues({ ...values, cashManagement: e.target.value })}><option value="">{copy.select}</option><option value="excel">{copy.excel}</option><option value="software">{copy.software}</option><option value="commercialista">{copy.accountant}</option></select>{error("cashManagement")}</div>
          <div className="lead-consent"><label htmlFor="demo-privacy"><input {...field("privacy")} type="checkbox" required checked={values.privacy} onChange={(e) => setValues({ ...values, privacy: e.target.checked })} /><span>{PRIVACY_URL ? copy.consentPolicy : copy.consentUse}</span></label>{PRIVACY_URL && <SiteAnchor href={PRIVACY_URL}>{siteCopy.privacyLink}</SiteAnchor>}{error("privacy")}</div>
          <div className="lead-submit"><button className="button button-primary" type="submit">{pending ? copy.sending : copy.submit}</button></div>
        </fieldset>
      </form>}
    </div>
  );
}
