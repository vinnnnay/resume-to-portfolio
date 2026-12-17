import type { Profile } from "@/lib/schema";
import { toSafeHref } from "@/lib/url";
import { SectionHeading } from "./SectionHeading";

interface ProjectsProps {
  projects: Profile["projects"];
}

export function Projects({ projects }: ProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24"
    >
      <SectionHeading
        id="projects"
        eyebrow="Selected Work"
        title="Projects"
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((project, idx) => {
          const href = toSafeHref(project.url);
          return (
            <article
              key={`${project.title}-${idx}`}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1F1F1F] p-6 transition hover:border-[#FF6A00]/60"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="min-w-0 break-words text-lg font-bold text-[#F2F2F2]">
                    {project.title || "Untitled Project"}
                  </h3>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title || "project"}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-bold text-[#FF6A00] transition hover:bg-[#FF6A00]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F1F1F]"
                    >
                      View
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    </a>
                  ) : null}
                </div>

                {project.description ? (
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
                    {project.description}
                  </p>
                ) : null}
              </div>

              {project.tech.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-2 pt-2">
                  {project.tech.map((tech, tIdx) => (
                    <span
                      key={`${tech}-${tIdx}`}
                      className="rounded-md border border-[#FF6A00]/25 bg-[#141414] px-2.5 py-1 text-xs font-bold text-[#FF6A00]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
