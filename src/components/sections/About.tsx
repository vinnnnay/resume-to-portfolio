import { SectionHeading } from "./SectionHeading";

interface AboutProps {
  about: string;
}

export function About({ about }: AboutProps) {
  if (!about.trim()) return null;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <SectionHeading id="about" eyebrow="Profile" title="About Me" />
      <p className="max-w-3xl whitespace-pre-line text-base leading-relaxed text-slate-700">
        {about}
      </p>
    </section>
  );
}
