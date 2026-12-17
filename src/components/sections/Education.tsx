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
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                    {item.degree || "Degree"}
                  </h3>
                  {item.institution ? (
                    <p className="mt-0.5 text-sm font-medium text-slate-600">
                      {item.institution}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  {period ? (
                    <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      {period}
                    </span>
                  ) : null}
                  {item.score ? (
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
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
