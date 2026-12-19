import { about } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="Retrieval, agents and evaluation, built for enterprise use.">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal className="space-y-5 text-lead text-ink-2">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="max-w-[40rem]">{p}</p>
          ))}
          <div className="card mt-8 flex flex-col gap-1 p-5 text-body sm:p-6">
            <p className="font-mono text-meta uppercase tracking-[0.1em] text-ink-3">Education</p>
            <p className="mt-1 text-h3 font-bold text-ink">{about.education.school}</p>
            <p className="text-ink-2">{about.education.degree}</p>
            <p className="tnum mt-2 font-mono text-[0.9375rem] text-ink">
              {about.education.years} · {about.education.score}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h3 className="text-h3 font-bold">Recognition</h3>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {about.achievements.map((a) => (
              <li key={a} className="flex gap-3 py-4 text-[0.9875rem] leading-relaxed text-ink-2">
                <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-orange" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
