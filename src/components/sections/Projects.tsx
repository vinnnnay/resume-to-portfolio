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
        title="Featured Projects"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project, idx) => {
          const href = toSafeHref(project.url);
          return (
            <article
              key={`${project.title}-${idx}`}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold text-slate-900">
                    {project.title || "Untitled Project"}
                  </h3>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title || "project"}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-blue-600 transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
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
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                ) : null}
              </div>

              {project.tech.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                  {project.tech.map((tech, tIdx) => (
                    <span
                      key={`${tech}-${tIdx}`}
                      className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700"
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
