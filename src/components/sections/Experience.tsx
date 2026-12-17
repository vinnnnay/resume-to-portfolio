import type { Profile } from "@/lib/schema";
import { SectionHeading } from "./SectionHeading";

interface ExperienceProps {
  experience: Profile["experience"];
}

export function Experience({ experience }: ExperienceProps) {
  if (experience.length === 0) return null;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24"
    >
      <SectionHeading
        id="experience"
        eyebrow="Career"
        title="Work Experience"
      />
      <div className="relative space-y-6 before:absolute before:left-3 before:top-3 before:bottom-3 before:w-px before:bg-slate-200 sm:before:left-4">
        {experience.map((item, idx) => {
          const period = [item.start, item.end].filter(Boolean).join(" – ");
          return (
            <article
              key={`${item.company}-${item.role}-${idx}`}
              className="relative pl-9 sm:pl-12"
            >
              <span
                className="absolute left-1.5 top-6 h-3 w-3 rounded-full border-2 border-white bg-blue-600 ring-2 ring-blue-100 sm:left-2.5"
                aria-hidden="true"
              />
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.role || "Role"}
                    </h3>
                    {item.company ? (
                      <p className="text-sm font-semibold text-blue-600">
                        {item.company}
                      </p>
                    ) : null}
                  </div>
                  {period ? (
                    <span className="shrink-0 text-xs font-medium uppercase tracking-wide text-slate-500">
                      {period}
                    </span>
                  ) : null}
                </div>

                {item.highlights.length > 0 ? (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
                    {item.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600/70"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
