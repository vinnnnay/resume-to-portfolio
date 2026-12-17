"use client";

import { useState } from "react";
import { buildPortfolioHtml, getExportFilename } from "@/lib/exportHtml";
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
  resumeDownloadUrl?: string | null;
  resumeDownloadName?: string;
  onBackToReview?: () => void;
  onReset: () => void;
}

export function Portfolio({
  profile,
  isSample = false,
  resumeDownloadUrl = null,
  resumeDownloadName = "resume.pdf",
  onBackToReview,
  onReset,
}: PortfolioProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const hasContact =
    Boolean(profile.contact.email) ||
    Boolean(profile.contact.phone) ||
    Boolean(profile.contact.location) ||
    profile.links.some((l) => toSafeHref(l.url) !== null);

  const emailHref = profile.contact.email
    ? toSafeHref(`mailto:${profile.contact.email}`)
    : null;

  const contactHref = hasContact ? "#contact" : emailHref;

  function handleDownloadHtml() {
    const html = buildPortfolioHtml(profile);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = getExportFilename(profile.name);
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  const navItems = [
    profile.about.trim() ? { id: "about", label: "About" } : null,
    profile.projects.length > 0 ? { id: "projects", label: "Projects" } : null,
    profile.experience.length > 0
      ? { id: "experience", label: "Experience" }
      : null,
    profile.skills.some((g) => g.items.length > 0)
      ? { id: "skills", label: "Skills" }
      : null,
    profile.education.length > 0
      ? { id: "education", label: "Education" }
      : null,
    profile.certifications.length > 0 || profile.achievements.length > 0
      ? { id: "certifications", label: "Certifications" }
      : null,
    hasContact ? { id: "contact", label: "Contact" } : null,
  ].filter((item): item is { id: string; label: string } => item !== null);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#141414] text-[#F2F2F2]">
      <nav
        aria-label="Portfolio navigation"
        className="sticky top-0 z-30 border-b border-white/10 bg-[#141414]/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a
            href="#top"
            className="min-w-0 max-w-[65%] break-words text-lg font-black tracking-tight text-[#FF6A00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] sm:max-w-xs sm:text-xl"
          >
            {profile.name}
          </a>

          {navItems.length > 0 ? (
            <div className="hidden items-center gap-6 md:flex">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-sm font-bold text-[#A3A3A3] transition hover:text-[#FF6A00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          ) : null}

          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={onReset}
              className="rounded-lg border border-white/15 px-3.5 py-2 text-xs font-bold text-[#A3A3A3] transition hover:border-[#FF6A00] hover:text-[#F2F2F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
            >
              Upload another
            </button>
            {contactHref ? (
              <a
                href={contactHref}
                className="rounded-lg bg-[#FF6A00] px-4 py-2 text-sm font-bold text-[#141414] transition hover:bg-[#ff7e24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
              >
                Contact me
              </a>
            ) : null}
          </div>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#1F1F1F] text-[#F2F2F2] transition hover:border-[#FF6A00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] md:hidden"
          >
            {mobileMenuOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            )}
          </button>
        </div>

        {mobileMenuOpen ? (
          <div
            id="mobile-nav-menu"
            className="border-t border-white/10 bg-[#1F1F1F] px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-bold text-[#F2F2F2] transition hover:bg-white/5 hover:text-[#FF6A00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
                {contactHref ? (
                  <a
                    href={contactHref}
                    onClick={() => setMobileMenuOpen(false)}
                    className="inline-flex items-center justify-center rounded-lg bg-[#FF6A00] px-4 py-2.5 text-sm font-bold text-[#141414] transition hover:bg-[#ff7e24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
                  >
                    Contact me
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleDownloadHtml();
                  }}
                  className="inline-flex items-center justify-center rounded-lg border border-white/15 px-4 py-2.5 text-sm font-bold text-[#F2F2F2] transition hover:border-[#FF6A00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
                >
                  Download HTML
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onReset();
                  }}
                  className="inline-flex items-center justify-center rounded-lg border border-white/15 px-4 py-2.5 text-sm font-bold text-[#F2F2F2] transition hover:border-[#FF6A00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
                >
                  Upload another
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </nav>

      <main
        id="top"
        className="mx-auto max-w-6xl space-y-16 px-4 py-10 sm:space-y-24 sm:px-6 sm:py-16"
      >
        {isSample ? (
          <div className="flex flex-col gap-3 rounded-xl border border-[#FF6A00]/30 bg-[#1F1F1F] px-4 py-3 text-sm text-[#F2F2F2] sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[#A3A3A3]">
              Viewing{" "}
              <span className="font-bold text-[#F2F2F2]">sample portfolio</span>{" "}
              built with synthetic resume data.
            </p>
            <button
              type="button"
              onClick={onReset}
              className="self-start text-xs font-bold text-[#FF6A00] underline underline-offset-4 hover:text-[#ff7e24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] sm:self-auto"
            >
              Upload your own PDF
            </button>
          </div>
        ) : null}

        <Hero
          profile={profile}
          contactHref={contactHref}
          resumeDownloadUrl={resumeDownloadUrl}
          resumeDownloadName={resumeDownloadName}
          onDownloadHtml={handleDownloadHtml}
        />
        <About about={profile.about} />
        <Projects projects={profile.projects} />
        <Experience experience={profile.experience} />
        <Skills skills={profile.skills} />
        <Education education={profile.education} />
        <Certifications
          certifications={profile.certifications}
          achievements={profile.achievements}
        />
        <Contact contact={profile.contact} links={profile.links} />
      </main>

      <footer className="border-t border-white/10 bg-[#1F1F1F]/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-[#A3A3A3] sm:flex-row sm:px-6">
          <span>Generated from PDF resume · {profile.name}</span>
          <div className="flex items-center gap-4">
            {onBackToReview ? (
              <button
                type="button"
                onClick={onBackToReview}
                className="font-bold text-[#A3A3A3] hover:text-[#F2F2F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
              >
                Review sections
              </button>
            ) : null}
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="font-bold text-[#F2F2F2] hover:text-[#FF6A00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
            >
              Download HTML
            </button>
            <button
              type="button"
              onClick={onReset}
              className="font-bold text-[#FF6A00] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
            >
              Upload another resume
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
