import { experience } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative">
        {/* the timeline rail */}
        <span aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-line sm:left-[calc(11rem+7px)]" />
        {experience.map((r, i) => (
          <Reveal as="li" key={r.company} delay={i * 0.05} className="relative grid gap-3 pb-12 pl-9 last:pb-0 sm:grid-cols-[11rem_1fr] sm:gap-0 sm:pl-0">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1.5 size-[15px] rounded-full border-[3px] border-bg sm:left-[11rem] ${i === 0 ? "bg-orange" : "bg-cobalt"}`}
              style={{ boxShadow: "0 0 0 1px var(--line)" }}
            />
            <p className="tnum font-mono text-meta text-ink-3 sm:pr-8 sm:pt-1 sm:text-right">{r.period}</p>
            <div className="sm:pl-10">
              <h3 className="text-h3 font-bold">{r.title}</h3>
              <p className="mt-1 font-semibold text-ink-2">{r.company}</p>
              <p className="mt-3 max-w-[42rem] text-ink-2">{r.summary}</p>
              <div className={`mt-6 grid gap-4 ${r.workstreams.length > 1 ? "md:grid-cols-2" : ""}`}>
                {r.workstreams.map((w) => (
                  <div key={w.name} className="card p-5">
                    <p className="font-semibold">{w.name}</p>
                    <ul className="mt-3 space-y-2">
                      {w.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink-2">
                          <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-mint" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
