import type { Profile } from "@/lib/schema";
import { toSafeHref } from "@/lib/url";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  const emailHref = profile.contact.email
    ? toSafeHref(`mailto:${profile.contact.email}`)
    : null;

  const validLinks = profile.links
    .map((item) => ({
      label: item.label || "Link",
      href: toSafeHref(item.url),
    }))
    .filter((item): item is { label: string; href: string } => item.href !== null);

  return (
    <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
      <div className="flex flex-col gap-6">
        <div className="space-y-3">
          {profile.contact.location ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
              {profile.contact.location}
            </span>
          ) : null}

          <h1 className="break-words text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            {profile.name}
          </h1>

          {profile.headline ? (
            <p className="max-w-2xl text-lg font-medium text-slate-600 sm:text-xl">
              {profile.headline}
            </p>
          ) : null}
        </div>

        {emailHref || validLinks.length > 0 || profile.contact.phone ? (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {emailHref ? (
              <a
                href={emailHref}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                Email Me
              </a>
            ) : null}

            {validLinks.map((link) => (
              <a
                key={`${link.label}-${link.href}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                {link.label}
                <svg
                  className="h-3.5 w-3.5 shrink-0 opacity-70"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            ))}

            {profile.contact.phone ? (
              <span className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-600">
                {profile.contact.phone}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    </header>
  );
}
