import { certifications, skills } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" title="Skills and certifications">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <Reveal>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group}>
                <dt className="font-semibold">{g.group}</dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className="chip">{s}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="font-semibold">Certifications</h3>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {certifications.map((c) => (
              <li key={c.name} className="flex items-baseline justify-between gap-4 py-3.5 text-[0.9375rem] leading-snug text-ink-2">
                <span>{c.name}</span>
                <span className="tnum shrink-0 font-mono text-meta text-ink-3">{c.date}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
