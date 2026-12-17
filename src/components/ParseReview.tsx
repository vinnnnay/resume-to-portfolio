"use client";

import type { Profile } from "@/lib/schema";
import { inspectProfileSections } from "@/lib/sections";
import { formatDisplayUrl, toSafeHref } from "@/lib/url";

interface ParseReviewProps {
  profile: Profile;
  isSample?: boolean;
  fileName?: string | null;
  onGenerate: () => void;
  onReset: () => void;
}

export function ParseReview({
  profile,
  isSample = false,
  fileName = null,
  onGenerate,
  onReset,
}: ParseReviewProps) {
  const sections = inspectProfileSections(profile);
  const foundCount = sections.filter((s) => s.found).length;
  const missingCount = sections.length - foundCount;

  const validLinks = profile.links
    .map((l) => ({
      label: l.label || formatDisplayUrl(l.url) || "Link",
      href: toSafeHref(l.url),
      display: formatDisplayUrl(l.url),
    }))
    .filter(
      (l): l is { label: string; href: string; display: string } =>
        l.href !== null
    );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#141414] px-4 py-10 text-[#F2F2F2] sm:px-6 sm:py-14">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/30 bg-[#1F1F1F] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF6A00]">
              {isSample ? "Sample Parse Review" : "Parse Review"}
            </span>
            <h1 className="mt-4 break-words text-2xl font-black tracking-tight text-[#F2F2F2] sm:text-4xl">
              {profile.name}
            </h1>
            {profile.headline ? (
              <p className="mt-1 break-words text-base font-bold text-[#FF6A00] sm:text-lg">
                {profile.headline}
              </p>
            ) : null}
            {fileName ? (
              <p className="mt-2 truncate text-xs text-[#A3A3A3]">
                Source: {fileName}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onReset}
              className="rounded-lg border border-white/15 bg-transparent px-4 py-2.5 text-sm font-bold text-[#A3A3A3] transition hover:border-[#FF6A00] hover:text-[#F2F2F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
            >
              Upload another
            </button>
            <button
              type="button"
              onClick={onGenerate}
              className="rounded-lg bg-[#FF6A00] px-5 py-2.5 text-sm font-bold text-[#141414] transition hover:bg-[#ff7e24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
            >
              Generate portfolio
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#1F1F1F] p-6 sm:p-8">
          <div className="flex flex-col gap-2 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-black text-[#F2F2F2]">
                Section Detection Summary
              </h2>
              <p className="mt-1 text-sm text-[#A3A3A3]">
                Only sections found in the PDF will be rendered; missing
                sections are automatically hidden.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-xs font-bold">
              <span className="rounded-full border border-[#FF6A00]/30 bg-[#FF6A00]/15 px-3 py-1 text-[#FF6A00]">
                {foundCount} found
              </span>
              <span className="rounded-full border border-white/10 bg-[#141414] px-3 py-1 text-[#A3A3A3]">
                {missingCount} missing
              </span>
            </div>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {sections.map((section) => (
              <li
                key={section.id}
                className={`flex items-start justify-between gap-3 rounded-xl border p-4 ${
                  section.found
                    ? "border-white/10 bg-[#141414]"
                    : "border-white/5 bg-[#141414]/45 opacity-70"
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#F2F2F2]">
                    {section.label}
                  </p>
                  <p className="mt-1 break-words text-xs text-[#A3A3A3]">
                    {section.detail}
                  </p>
                </div>

                {section.found ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FF6A00]/15 px-2.5 py-1 text-xs font-bold text-[#FF6A00]">
                    <svg
                      className="h-3 w-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Found
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center rounded-full border border-white/10 px-2.5 py-1 text-xs font-bold text-[#A3A3A3]">
                    Missing
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {validLinks.length > 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#1F1F1F] p-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
              Extracted PDF Links ({validLinks.length})
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {validLinks.map((link) => (
                <a
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center gap-2 rounded-lg border border-white/10 bg-[#141414] px-3 py-1.5 text-xs transition hover:border-[#FF6A00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
                >
                  <span className="font-bold text-[#FF6A00]">{link.label}</span>
                  <span className="truncate text-[#A3A3A3]">
                    {link.display}
                  </span>
                </a>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg border border-white/15 px-4 py-2.5 text-sm font-bold text-[#A3A3A3] transition hover:border-[#FF6A00] hover:text-[#F2F2F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
          >
            Choose a different PDF
          </button>
          <button
            type="button"
            onClick={onGenerate}
            className="rounded-lg bg-[#FF6A00] px-6 py-3 text-sm font-bold text-[#141414] transition hover:bg-[#ff7e24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
          >
            Generate portfolio
          </button>
        </div>
      </div>
    </div>
  );
}
