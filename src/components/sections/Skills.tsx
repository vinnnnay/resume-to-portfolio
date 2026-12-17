import type { Profile } from "@/lib/schema";
import { SectionHeading } from "./SectionHeading";

interface SkillsProps {
  skills: Profile["skills"];
}

export function Skills({ skills }: SkillsProps) {
  const nonEmpty = skills.filter((group) => group.items.length > 0);
  if (nonEmpty.length === 0) return null;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24"
    >
      <SectionHeading
        id="skills"
        eyebrow="Capabilities"
        title="Technical & Professional Skills"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {nonEmpty.map((group, idx) => (
          <div
            key={`${group.category}-${idx}`}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              {group.category || "Skills"}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill, sIdx) => (
                <span
                  key={`${skill}-${sIdx}`}
                  className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
