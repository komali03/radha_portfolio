import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({ id, title, intro, children, className = "" }: { id: string; title: string; intro?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28 ${className}`}>
      <Reveal className="mb-10 max-w-[44rem] sm:mb-14">
        <h2 id={`${id}-title`} className="text-h2 font-bold">
          {title}
        </h2>
        {intro ? <p className="mt-4 text-lead text-ink-2">{intro}</p> : null}
      </Reveal>
      {children}
    </section>
  );
}
