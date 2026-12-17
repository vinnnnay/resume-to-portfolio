import { SectionHeading } from "./SectionHeading";

interface CertificationsProps {
  certifications: string[];
  achievements: string[];
}

export function Certifications({
  certifications,
  achievements,
}: CertificationsProps) {
  if (certifications.length === 0 && achievements.length === 0) return null;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="scroll-mt-24"
    >
      <SectionHeading
        id="certifications"
        eyebrow="Recognition"
        title="Certifications"
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {certifications.length > 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#1F1F1F] p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
              Certifications
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F2F2F2]">
              {certifications.map((cert, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6A00]"
                    aria-hidden="true"
                  />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {achievements.length > 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#1F1F1F] p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
              Achievements
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F2F2F2]">
              {achievements.map((item, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6A00]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
