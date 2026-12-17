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
        title="Skills"
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {nonEmpty.map((group, idx) => (
          <div
            key={`${group.category}-${idx}`}
            className="rounded-2xl border border-white/10 bg-[#1F1F1F] p-6"
          >
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
              {group.category || "Skills"}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill, sIdx) => (
                <span
                  key={`${skill}-${sIdx}`}
                  className="inline-flex items-center rounded-lg border border-white/10 bg-[#141414] px-3 py-1.5 text-sm font-bold text-[#F2F2F2]"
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
