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
        title="Certifications & Achievements"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {certifications.length > 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Certifications
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              {certifications.map((cert, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                    aria-hidden="true"
                  />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {achievements.length > 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Achievements
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              {achievements.map((item, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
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
