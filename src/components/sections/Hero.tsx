import type { Profile } from "@/lib/schema";
import { formatDisplayUrl, toSafeHref } from "@/lib/url";

interface HeroProps {
  profile: Profile;
  contactHref: string | null;
  resumeDownloadUrl?: string | null;
  resumeDownloadName?: string;
  onDownloadHtml?: () => void;
}

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "P";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

function LinkIcon({ label, url }: { label: string; url: string }) {
  const target = `${label} ${url}`.toLowerCase();

  if (target.includes("github")) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    );
  }

  if (target.includes("linkedin")) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }

  if (target.includes("twitter") || target.includes("x.com")) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  if (target.includes("dribbble")) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
        <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
        <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
      </svg>
    );
  }

  if (target.startsWith("mailto:") || target.includes("mail")) {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    );
  }

  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

export function Hero({
  profile,
  contactHref,
  resumeDownloadUrl = null,
  resumeDownloadName = "resume.pdf",
  onDownloadHtml,
}: HeroProps) {
  const validLinks = profile.links
    .map((item) => ({
      label: item.label || formatDisplayUrl(item.url) || "Link",
      href: toSafeHref(item.url),
    }))
    .filter((item): item is { label: string; href: string } => item.href !== null);

  const skillCount = profile.skills.reduce(
    (sum, group) => sum + group.items.length,
    0
  );
  const projectCount = profile.projects.length;
  const certCount = profile.certifications.length;

  const stats = [
    {
      count: projectCount,
      label: projectCount === 1 ? "Project" : "Projects",
    },
    {
      count: skillCount,
      label: skillCount === 1 ? "Skill" : "Skills",
    },
    {
      count: certCount,
      label: certCount === 1 ? "Certification" : "Certifications",
    },
  ].filter((stat) => stat.count > 0);

  const initials = getInitials(profile.name);

  return (
    <header className="relative py-4 sm:py-8">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
        <div className="min-w-0 space-y-6 md:col-span-7">
          <div className="space-y-2">
            <p className="text-base font-bold text-[#A3A3A3]">Hi, I am</p>
            <p className="break-words text-2xl font-bold text-[#F2F2F2] sm:text-3xl">
              {profile.name}
            </p>
            {profile.headline ? (
              <h1 className="break-words text-4xl font-black leading-[1.1] tracking-tight text-[#FF6A00] sm:text-5xl lg:text-6xl">
                {profile.headline}
              </h1>
            ) : (
              <h1 className="sr-only">{profile.name}</h1>
            )}
          </div>

          {validLinks.length > 0 ? (
            <div className="flex flex-wrap items-center gap-3">
              {validLinks.map((link) => (
                <a
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  title={link.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1F1F1F] text-[#A3A3A3] transition hover:border-[#FF6A00] hover:text-[#FF6A00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                >
                  <LinkIcon label={link.label} url={link.href} />
                </a>
              ))}
            </div>
          ) : null}

          {contactHref || resumeDownloadUrl || onDownloadHtml ? (
            <div className="flex flex-wrap items-center gap-3 pt-1 sm:gap-4">
              {contactHref ? (
                <a
                  href={contactHref}
                  className="inline-flex items-center justify-center rounded-lg bg-[#FF6A00] px-6 py-3 text-sm font-bold text-[#141414] transition hover:bg-[#ff7e24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                >
                  Contact me
                </a>
              ) : null}

              {resumeDownloadUrl ? (
                <a
                  href={resumeDownloadUrl}
                  download={resumeDownloadName}
                  className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-transparent px-6 py-3 text-sm font-bold text-[#F2F2F2] transition hover:border-[#FF6A00] hover:text-[#FF6A00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                >
                  Download resume
                </a>
              ) : null}

              {onDownloadHtml ? (
                <button
                  type="button"
                  onClick={onDownloadHtml}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#FF6A00]/60 bg-[#1F1F1F] px-5 py-3 text-sm font-bold text-[#FF6A00] transition hover:border-[#FF6A00] hover:bg-[#FF6A00]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                >
                  <svg
                    className="h-4 w-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" x2="12" y1="15" y2="3" />
                  </svg>
                  Download HTML
                </button>
              ) : null}
            </div>
          ) : null}

          {stats.length > 0 ? (
            <div className="inline-grid w-full max-w-md grid-cols-1 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#1F1F1F] sm:w-auto sm:grid-flow-col sm:auto-cols-fr sm:divide-x sm:divide-y-0">
              {stats.map((stat) => (
                <div key={stat.label} className="px-5 py-4">
                  <p className="text-2xl font-black text-[#FF6A00]">
                    {stat.count}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#A3A3A3]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex justify-center md:col-span-5 md:justify-end">
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#FF6A00]/10 blur-3xl sm:h-80 sm:w-80"
            />
            <div
              aria-label={`${profile.name} initials`}
              className="relative flex h-56 w-56 items-center justify-center rounded-full border border-white/10 bg-[#1F1F1F] ring-1 ring-[#FF6A00]/20 sm:h-72 sm:w-72 lg:h-80 lg:w-80"
            >
              <span className="select-none text-5xl font-black tracking-wider text-[#F2F2F2] sm:text-6xl lg:text-7xl">
                {initials}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
