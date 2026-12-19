"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { nav, site } from "@/content/site";
import { IconClose, IconDownload, IconMenu, IconMoon, IconSun } from "./Icons";

function useActiveSection() {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

function subscribeTheme(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const getTheme = () => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => null);
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem("theme", next);
        } catch {}
      }}
      className="grid size-11 place-items-center rounded-full text-ink-2 transition-[background-color,color,scale] duration-150 hover:bg-surface-2 hover:text-ink active:scale-95"
      aria-label={theme ? `Switch to ${next} mode` : "Switch colour mode"}
    >
      <span className="relative size-5">
        <span className={`absolute inset-0 transition-[opacity,rotate] duration-200 ${theme === "dark" ? "rotate-0 opacity-100" : "-rotate-45 opacity-0"}`}>
          <IconSun />
        </span>
        <span className={`absolute inset-0 transition-[opacity,rotate] duration-200 ${theme === "dark" ? "rotate-45 opacity-0" : "rotate-0 opacity-100"}`}>
          <IconMoon />
        </span>
      </span>
    </button>
  );
}

export function Header() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200 ${
        scrolled || open ? "border-line bg-bg" : "border-transparent bg-bg/0"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex min-h-11 items-center gap-2.5 font-bold tracking-tight">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-[10px] bg-orange text-[0.8125rem] font-bold text-[#0e1a2b]">{site.initials}</span>
          <span className="sr-only sm:not-sr-only md:sr-only lg:not-sr-only">{site.shortName}</span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => {
              const on = active === n.href.slice(1);
              return (
                <li key={n.href}>
                  <a
                    href={n.href}
                    aria-current={on ? "location" : undefined}
                    className={`relative flex min-h-11 items-center rounded-full px-3.5 text-[0.9375rem] font-medium transition-colors duration-150 ${on ? "text-ink" : "text-ink-2 hover:text-ink"}`}
                  >
                    {n.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3.5 bottom-2 h-[2px] origin-left rounded-full bg-orange transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${on ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a href={site.resume} download className="btn btn-primary ml-1 hidden !min-h-10 lg:inline-flex">
            <IconDownload /> Resume
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-bg md:hidden">
        <nav aria-label="Mobile" className="mx-auto max-w-[1200px] px-5 pb-6 pt-2">
          <ul className="flex flex-col">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b border-line text-lg font-semibold">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={site.resume} download className="btn btn-primary mt-5 w-full justify-center">
            <IconDownload /> Download resume
          </a>
        </nav>
      </div>
    </header>
  );
}
