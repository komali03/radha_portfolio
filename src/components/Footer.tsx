import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 border-t border-line px-5 py-8 text-meta text-ink-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <p>© {site.name}</p>
      <p>Built with Next.js, Tailwind CSS and Motion. Pip is an original character made for this site.</p>
    </footer>
  );
}
