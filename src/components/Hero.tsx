import { hero, site } from "@/content/site";
import { AgentMap } from "./AgentMap";
import { IconArrow, IconDownload, IconPin } from "./Icons";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative mx-auto w-full max-w-[1200px] px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:min-h-[100svh] lg:pb-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div>
          <p className="hero-enter flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.9375rem] font-medium text-ink-2" style={{ animationDelay: "40ms" }}>
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1.5 text-ink">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-mint" />
              </span>
              {site.status}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <IconPin /> {site.location}
            </span>
          </p>

          <h1 id="hero-title" className="hero-enter mt-6 text-display font-extrabold" style={{ animationDelay: "120ms" }}>
            <span className="block text-[0.5em] font-semibold tracking-[-0.02em] text-orange-ink">{hero.greeting}</span>
            {hero.headline}
          </h1>

          <p className="hero-enter mt-6 max-w-[38rem] text-lead text-ink-2" style={{ animationDelay: "220ms" }}>
            {hero.intro}
          </p>

          <div className="hero-enter mt-8 flex flex-wrap gap-3" style={{ animationDelay: "300ms" }}>
            <a href="#work" className="btn btn-primary">
              See my work <IconArrow />
            </a>
            <a href={site.resume} download className="btn btn-secondary">
              <IconDownload /> Download resume
            </a>
          </div>

          <dl className="hero-enter mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 sm:grid-cols-4" style={{ animationDelay: "380ms" }}>
            {hero.proof.map((p) => (
              <div key={p.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-meta text-ink-3">{p.label}</dt>
                <dd className="tnum font-mono text-[1.625rem] font-medium leading-none tracking-tight text-ink">{p.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-enter" style={{ animationDelay: "260ms" }}>
          <AgentMap />
        </div>
      </div>
    </section>
  );
}
