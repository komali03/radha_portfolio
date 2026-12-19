import { site } from "@/content/site";
import { CopyEmail } from "./CopyEmail";
import { IconDownload, IconExternal, IconMail } from "./Icons";
import { Pip } from "./Pip";
import { Reveal } from "./Reveal";

const profiles = [
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "GitHub", href: site.links.github },
  { label: "LeetCode", href: site.links.leetcode },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="relative overflow-hidden rounded-[28px] bg-ink [--pip-mast:var(--bg)] px-6 py-14 text-bg sm:px-12 sm:py-20">
        <Pip className="pointer-events-none absolute -right-2 bottom-6 hidden w-28 sm:block lg:right-12 lg:w-36" />
        <div className="relative max-w-[40rem]">
          <h2 id="contact-title" className="text-h2 font-bold">Hiring for an AI team? Let&apos;s talk.</h2>
          <p className="mt-5 text-lead opacity-80">
            I&apos;m looking for AI Engineer, Gen AI Engineer and Agentic AI roles. Email is the quickest way to reach me.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 [&_.btn-secondary]:text-bg [&_.btn-secondary]:shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--bg)_35%,transparent)]">
            <a href={`mailto:${site.email}`} className="btn bg-orange text-[#0e1a2b]">
              <IconMail /> {site.email}
            </a>
            <CopyEmail email={site.email} />
            <a href={site.resume} download className="btn btn-secondary">
              <IconDownload /> Download resume
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
            {profiles.map((p) => (
              <li key={p.label}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4 [text-decoration-color:color-mix(in_oklab,currentColor_35%,transparent)] transition-[text-decoration-color] hover:[text-decoration-color:currentColor]">
                  {p.label} <IconExternal />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
