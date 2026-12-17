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
      className="scroll-mt-24 rounded-2xl border border-white/10 bg-[#1F1F1F] p-6 sm:p-8"
    >
      <SectionHeading id="about" eyebrow="Profile" title="About Me" />
      <p className="max-w-3xl whitespace-pre-line text-base leading-relaxed text-[#A3A3A3]">
        {about}
      </p>
    </section>
  );
}
