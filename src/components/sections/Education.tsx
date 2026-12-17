import type { Profile } from "@/lib/schema";
import { SectionHeading } from "./SectionHeading";

interface EducationProps {
  education: Profile["education"];
}

export function Education({ education }: EducationProps) {
  if (education.length === 0) return null;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-24"
    >
      <SectionHeading
        id="education"
        eyebrow="Academic"
        title="Education"
      />
      <div className="space-y-4">
        {education.map((item, idx) => {
          const period = [item.start, item.end].filter(Boolean).join(" – ");
          return (
            <article
              key={`${item.institution}-${item.degree}-${idx}`}
              className="rounded-2xl border border-white/10 bg-[#1F1F1F] p-6"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="min-w-0">
                  <h3 className="break-words text-base font-bold text-[#F2F2F2] sm:text-lg">
                    {item.degree || "Degree"}
                  </h3>
                  {item.institution ? (
                    <p className="mt-1 text-sm font-bold text-[#A3A3A3]">
                      {item.institution}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  {period ? (
                    <span className="text-xs font-bold uppercase tracking-wide text-[#A3A3A3]">
                      {period}
                    </span>
                  ) : null}
                  {item.score ? (
                    <span className="rounded-full border border-[#FF6A00]/30 bg-[#FF6A00]/15 px-3 py-1 text-xs font-bold text-[#FF6A00]">
                      {item.score}
                    </span>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
