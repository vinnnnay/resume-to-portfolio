import type { Profile } from "@/lib/schema";
import { toSafeHref } from "@/lib/url";
import { About } from "./sections/About";
import { Certifications } from "./sections/Certifications";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";

interface PortfolioProps {
  profile: Profile;
  isSample?: boolean;
  onReset: () => void;
}

export function Portfolio({ profile, isSample = false, onReset }: PortfolioProps) {
  const hasContact =
    Boolean(profile.contact.email) ||
    Boolean(profile.contact.phone) ||
    Boolean(profile.contact.location) ||
    profile.links.some((l) => toSafeHref(l.url) !== null);

  const navItems = [
    profile.about.trim() ? { id: "about", label: "About" } : null,
    profile.skills.some((g) => g.items.length > 0)
      ? { id: "skills", label: "Skills" }
      : null,
    profile.experience.length > 0
      ? { id: "experience", label: "Experience" }
      : null,
    profile.projects.length > 0 ? { id: "projects", label: "Projects" } : null,
    profile.education.length > 0
      ? { id: "education", label: "Education" }
      : null,
    profile.certifications.length > 0 || profile.achievements.length > 0
      ? { id: "certifications", label: "Recognition" }
      : null,
    hasContact ? { id: "contact", label: "Contact" } : null,
  ].filter((item): item is { id: string; label: string } => item !== null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav
        aria-label="Portfolio sections"
        className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white"
              aria-hidden="true"
            >
              {profile.name.charAt(0).toUpperCase() || "P"}
            </span>
            <span className="truncate text-sm font-bold text-slate-900">
              {profile.name}
            </span>
          </div>

          {navItems.length > 0 ? (
            <div className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="rounded-md px-2.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {item.label}
                </a>
              ))}
            </div>
          ) : null}

          <button
            type="button"
            onClick={onReset}
            className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:text-sm"
          >
            Upload another
          </button>
        </div>

        {navItems.length > 0 ? (
          <div className="mx-auto flex max-w-4xl gap-1.5 overflow-x-auto border-t border-slate-100 px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {item.label}
              </a>
            ))}
          </div>
        ) : null}
      </nav>

      <main className="mx-auto max-w-4xl space-y-10 px-4 py-8 sm:space-y-12 sm:px-6 sm:py-12">
        {isSample ? (
          <div className="flex flex-col gap-3 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-sm text-blue-900 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Viewing <span className="font-semibold">sample portfolio</span>{" "}
              built with synthetic resume data.
            </p>
            <button
              type="button"
              onClick={onReset}
              className="self-start text-xs font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:self-auto"
            >
              Upload your own PDF
            </button>
          </div>
        ) : null}

        <Hero profile={profile} />
        <About about={profile.about} />
        <Skills skills={profile.skills} />
        <Experience experience={profile.experience} />
        <Projects projects={profile.projects} />
        <Education education={profile.education} />
        <Certifications
          certifications={profile.certifications}
          achievements={profile.achievements}
        />
        <Contact contact={profile.contact} links={profile.links} />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>Generated from PDF resume · {profile.name}</span>
          <button
            type="button"
            onClick={onReset}
            className="font-medium text-blue-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            Upload another resume
          </button>
        </div>
      </footer>
    </div>
  );
}
