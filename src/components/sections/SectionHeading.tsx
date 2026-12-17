interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
}

export function SectionHeading({ id, eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="mb-8">
      <p className="text-xs font-bold uppercase tracking-widest text-[#FF6A00]">
        {eyebrow}
      </p>
      <h2
        id={`${id}-heading`}
        className="mt-2 text-2xl font-black tracking-tight text-[#F2F2F2] sm:text-3xl"
      >
        {title}
      </h2>
    </div>
  );
}
