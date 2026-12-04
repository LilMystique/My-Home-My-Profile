import { useState } from "react";
import { useLang } from "../lib/i18n.jsx";
import { CONTACT, waLink } from "../data/content.js";
import { hasBackend, isPhone, normalizePhone, submitLead } from "../lib/leads.js";
import Logo from "./Logo.jsx";

// capricontech.com/simon: the page the NFC chip and the card QR open.
// One tap saves Simon's contact; the form sends the visitor's number back as a lead.
const T = {
  title: { en: "Founder, Systems & Software Developer", sw: "Mwanzilishi, Msanidi wa Mifumo na Programu" },
  save: { en: "Save my contact", sw: "Hifadhi namba yangu" },
  whatsapp: { en: "WhatsApp", sw: "WhatsApp" },
  call: { en: "Call", sw: "Piga simu" },
  email: { en: "Email", sw: "Barua pepe" },
  site: { en: "See our work", sw: "Tazama kazi zetu" },
  shareTitle: { en: "Share your number with me", sw: "Nitumie namba yako" },
  shareSub: { en: "So I can follow up with you after we meet.", sw: "Ili niweze kuwasiliana nawe baada ya kukutana." },
  name: { en: "Your name", sw: "Jina lako" },
  phone: { en: "Phone or WhatsApp", sw: "Simu au WhatsApp" },
  company: { en: "Company (optional)", sw: "Kampuni (si lazima)" },
  note: { en: "What can I help with? (optional)", sw: "Nikusaidie nini? (si lazima)" },
  send: { en: "Send my number", sw: "Tuma namba yangu" },
  sending: { en: "Sending…", sw: "Inatuma…" },
  required: { en: "Please fill this in", sw: "Tafadhali jaza hapa" },
  badPhone: { en: "Enter a valid phone number", sw: "Weka namba sahihi ya simu" },
  thanks: { en: "Thanks. I have your number and will be in touch.", sw: "Asante. Nimepokea namba yako, nitawasiliana nawe." },
  error: { en: "That did not go through. Send it on WhatsApp instead:", sw: "Haikutumwa. Tafadhali tuma kupitia WhatsApp:" },
};

const field =
  "mt-1.5 block w-full rounded-xl border border-line bg-paper px-4 py-3 text-[16px] outline-none focus:border-ink";

export default function CardPage() {
  const { lang, setLang, tr } = useLang();
  const [f, setF] = useState({ name: "", phone: "", company: "", note: "", hp: "" });
  const [err, setErr] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | done | error
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const from = new URLSearchParams(window.location.search).get("utm_source") || "direct";
  const tel = "+255" + CONTACT.phone.replace(/\D/g, "").replace(/^0/, "");
  const fallbackText = `Hi Simon, I'm ${f.name || "…"}${f.company ? " from " + f.company : ""}. My number is ${f.phone}.`;

  async function onSubmit(e) {
    e.preventDefault();
    if (f.hp) return;
    const errs = {};
    if (!f.name.trim()) errs.name = "required";
    if (!isPhone(f.phone)) errs.phone = "badPhone";
    setErr(errs);
    if (Object.keys(errs).length) return;
    setState("sending");
    try {
      if (!hasBackend) throw new Error("no backend");
      const msg = [f.company.trim() && `Company: ${f.company.trim()}`, f.note.trim()].filter(Boolean).join("\n");
      await submitLead({
        name: f.name.trim(),
        phone: normalizePhone(f.phone),
        need: null,
        budget: null,
        message: msg || null,
        lang,
        source: `card:${from}`.slice(0, 80),
      });
      setState("done");
    } catch {
      setState("error");
    }
  }

  const btn = "flex items-center justify-center rounded-2xl border border-line px-4 py-3.5 text-[15px] font-medium hover:bg-ink/5";

  return (
    <main className="mx-auto min-h-screen max-w-md px-5 pb-12 pt-8">
      <div className="flex items-center justify-between">
        <Logo className="h-8" />
        <div className="flex gap-1 text-sm font-medium">
          {["en", "sw"].map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              className={`rounded-full px-3 py-1.5 ${lang === l ? "bg-ink text-paper" : "text-mute"}`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <h1 className="mt-10 text-[28px] font-semibold leading-tight tracking-tight">Simon Jr Nkwabi Ng&rsquo;wanakilala</h1>
      <p className="mt-1.5 text-sm font-medium uppercase tracking-widest text-mute">{tr(T.title)}</p>
      <p className="mt-1 text-mute">Capricon Technologies</p>

      <a
        href="/simon.vcf"
        className="mt-7 flex items-center justify-center rounded-2xl bg-ink px-5 py-4 text-[17px] font-semibold text-paper hover:opacity-85"
      >
        {tr(T.save)}
      </a>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <a className={btn} href={waLink("Hi Simon, we met and I got your card.")} target="_blank" rel="noopener noreferrer">
          {tr(T.whatsapp)}
        </a>
        <a className={btn} href={`tel:${tel}`}>
          {tr(T.call)}
        </a>
        <a className={btn} href={`mailto:${CONTACT.email}`}>
          {tr(T.email)}
        </a>
        <a className={btn} href="/">
          {tr(T.site)}
        </a>
      </div>

      <section className="tile mt-8 p-5">
        <h2 className="text-xl font-semibold tracking-tight">{tr(T.shareTitle)}</h2>
        <p className="mt-1 text-sm text-mute">{tr(T.shareSub)}</p>

        {state === "done" ? (
          <p className="mt-5 rounded-xl bg-paper p-4 font-medium" role="status">
            {tr(T.thanks)}
          </p>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-4 space-y-3.5">
            <label className="block text-sm font-medium">
              {tr(T.name)}
              <input id="card-name" className={field} value={f.name} onChange={set("name")} autoComplete="name" aria-invalid={Boolean(err.name)} />
              {err.name && <span className="mt-1 block text-sm">{tr(T.required)}</span>}
            </label>
            <label className="block text-sm font-medium">
              {tr(T.phone)}
              <input id="card-phone" className={field} value={f.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" placeholder="07xx xxx xxx" aria-invalid={Boolean(err.phone)} />
              {err.phone && <span className="mt-1 block text-sm">{tr(T.badPhone)}</span>}
            </label>
            <label className="block text-sm font-medium">
              {tr(T.company)}
              <input id="card-company" className={field} value={f.company} onChange={set("company")} autoComplete="organization" />
            </label>
            <label className="block text-sm font-medium">
              {tr(T.note)}
              <textarea id="card-note" className={field} rows={2} value={f.note} onChange={set("note")} />
            </label>
            <input type="text" tabIndex={-1} autoComplete="off" value={f.hp} onChange={set("hp")} className="hidden" aria-hidden="true" />
            <button
              type="submit"
              disabled={state === "sending"}
              className="w-full rounded-2xl bg-ink px-5 py-3.5 font-semibold text-paper hover:opacity-85 disabled:opacity-60"
            >
              {state === "sending" ? tr(T.sending) : tr(T.send)}
            </button>
            {state === "error" && (
              <p className="text-sm">
                {tr(T.error)}{" "}
                <a className="font-medium underline" href={waLink(fallbackText)} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </p>
            )}
          </form>
        )}
      </section>

      <p className="mt-8 text-center text-sm text-mute">capricontech.com</p>
    </main>
  );
}
