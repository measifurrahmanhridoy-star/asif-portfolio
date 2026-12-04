import { site, nav } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="container-page py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <img src="/logo-mark.svg" alt="" className="h-8 w-8 rounded-full" />
              <span className="font-semibold text-brand-indigo dark:text-white">{site.name}</span>
            </div>
            <p className="mt-2 max-w-xs text-sm text-slate-500 dark:text-slate-400">
              {site.role} at {site.company}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-600 transition hover:text-brand-magenta dark:text-slate-400 dark:hover:text-brand-magenta-soft"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <a
            href={site.url}
            className="font-medium text-brand-indigo hover:text-brand-magenta dark:text-slate-300 dark:hover:text-brand-magenta-soft"
          >
            {site.url.replace("https://", "")}
          </a>
        </div>
      </div>
    </footer>
  );
}
