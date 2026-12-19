import { caseStudies, sideProjects, site } from "@/content/site";
import { IconExternal } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Work() {
  return (
    <Section
      id="work"
      title="Selected work"
      intro="Case studies from my time at LTM and a hackathon. The company projects are internal, so the write-ups carry the detail."
    >
      <div className="flex flex-col gap-6">
        {caseStudies.map((c) => (
          <Reveal key={c.id} as="article" className="card group overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-ink-3/50 hover:shadow-card">
            <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.95fr_1.25fr_0.8fr] lg:gap-10">
              <header>
                <p className="font-mono text-meta uppercase tracking-[0.1em] text-orange-ink">
                  {c.context}
                </p>
                <h3 className="mt-3 text-h3 font-bold">{c.name}</h3>
                <p className="mt-3 text-[0.9875rem] leading-relaxed text-ink-2">
                  <span className="font-semibold text-ink">Problem. </span>
                  {c.problem}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools">
                  {c.tags.map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>
              </header>

              <div>
                <p className="font-semibold">Approach</p>
                <ul className="mt-3 space-y-2.5">
                  {c.approach.map((a) => (
                    <li key={a} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-2">
                      <span aria-hidden="true" className="mt-[0.55em] h-px w-3 shrink-0 bg-ink-3" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
                {c.note ? <p className="mt-4 text-meta text-ink-3">{c.note}</p> : null}
              </div>

              <div>
                <p className="font-semibold">Impact</p>
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-1">
                  {c.impact.map((m) => (
                    <div key={m.label} className="flex flex-col-reverse">
                      <dt className="mt-1 text-meta text-ink-3">{m.label}</dt>
                      <dd className="tnum font-mono text-[1.75rem] font-medium leading-none tracking-tight text-cobalt">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="text-h3 font-bold">On my GitHub</h3>
          <a href={site.links.github} className="text-link inline-flex min-h-11 items-center gap-1.5 font-semibold" target="_blank" rel="noopener noreferrer">
            github.com/komali03 <IconExternal />
          </a>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {sideProjects.map((p) => (
            <li key={p.name}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card flex h-full flex-col p-5 transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-ink-3/50 hover:shadow-card active:scale-[0.99] sm:p-6"
              >
                <span className="flex items-center justify-between gap-3 font-semibold">
                  {p.name} <IconExternal className="size-4 text-ink-3" />
                </span>
                <span className="mt-2 text-[0.9375rem] leading-relaxed text-ink-2">{p.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
