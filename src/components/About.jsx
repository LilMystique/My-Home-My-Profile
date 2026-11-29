import { useLang } from "../lib/i18n.jsx";
import { waLink } from "../data/content.js";
import { PERSON, SIMON_UI } from "../data/simon.js";

// Personal site only: who Simon is, his experience, skills and education.
// Contact details and references stay off the page; the CV is shared on request.
export default function About() {
  const { tr } = useLang();
  const t = SIMON_UI;

  return (
    <section id="about" className="wrap py-10 md:py-16">
      <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:gap-12">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">{tr(t.about)}</h2>
          <p className="mt-2 text-sm font-medium uppercase tracking-widest text-mute">
            {tr(PERSON.role)} &middot; {tr(PERSON.location)}
          </p>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed">{tr(PERSON.bio)}</p>
          <p className="mt-4 text-sm text-mute">
            {tr(t.languages)}: {tr(PERSON.languages)}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={waLink(tr({ en: "Hi Simon, could you send me your CV?", sw: "Habari Simon, unaweza kunitumia CV yako?" }))}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-paper hover:opacity-80"
            >
              {tr(t.cvAsk)}
            </a>
            <span className="text-sm text-mute">{tr(t.cvNote)}</span>
          </div>
        </div>

        <div className="tile grid gap-6 p-6 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
          {PERSON.skills.map((g) => (
            <div key={g.title.en}>
              <h3 className="text-sm font-medium uppercase tracking-widest text-mute">{tr(g.title)}</h3>
              <ul className="mt-3 divide-y divide-line border-t border-line">
                {g.items.map((s) => (
                  <li key={s} className="py-2 text-[15px] font-medium">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <h3 className="mt-14 text-2xl font-semibold tracking-tight md:text-3xl">{tr(t.experience)}</h3>
      <ol className="mt-5 border-t border-line">
        {PERSON.experience.map((x) => (
          <li key={x.org + x.when.en} className="grid gap-1 border-b border-line py-5 md:grid-cols-[13rem_1fr] md:gap-8">
            <p className="num text-sm text-mute md:pt-0.5">{tr(x.when)}</p>
            <div>
              <p className="text-lg font-semibold leading-snug">{tr(x.role)}</p>
              <p className="text-mute">{x.org}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-relaxed marker:text-mute">
                {x.points.map((p) => (
                  <li key={p.en}>{tr(p)}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-14 text-2xl font-semibold tracking-tight md:text-3xl">{tr(t.education)}</h3>
      <ol className="mt-5 border-t border-line">
        {PERSON.education.map((e) => (
          <li key={e.what.en} className="grid gap-1 border-b border-line py-4 md:grid-cols-[13rem_1fr] md:gap-8">
            <p className="num text-sm text-mute md:pt-0.5">{e.when}</p>
            <div>
              <p className="font-semibold">{tr(e.what)}</p>
              <p className="text-mute">{e.where}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
