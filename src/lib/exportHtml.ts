import type { Profile } from "./schema";
import { formatDisplayUrl, toSafeHref } from "./url";

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "P";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

function getLinkIconSvg(label: string, url: string): string {
  const target = `${label} ${url}`.toLowerCase();
  if (target.includes("github")) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`;
  }
  if (target.includes("linkedin")) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`;
  }
  if (target.includes("twitter") || target.includes("x.com")) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;
  }
  if (target.includes("dribbble")) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94"/><path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32"/><path d="M8.56 2.75c4.37 6 6 9.42 8 17.72"/></svg>`;
  }
  if (target.startsWith("mailto:") || target.includes("mail")) {
    return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
  }
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`;
}

export function getExportFilename(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug ? `${slug}-portfolio.html` : "portfolio.html";
}

/**
 * Generates a self-contained, single-file HTML portfolio document with inline CSS
 * and zero external runtime dependencies so the user can host it anywhere.
 */
export function buildPortfolioHtml(profile: Profile): string {
  const validLinks = profile.links
    .map((l) => ({
      label: l.label || formatDisplayUrl(l.url) || "Link",
      href: toSafeHref(l.url),
      display: formatDisplayUrl(l.url),
    }))
    .filter(
      (l): l is { label: string; href: string; display: string } =>
        l.href !== null
    );

  const emailHref = profile.contact.email
    ? toSafeHref(`mailto:${profile.contact.email}`)
    : null;

  const hasContact =
    Boolean(emailHref) ||
    Boolean(profile.contact.phone) ||
    Boolean(profile.contact.location) ||
    validLinks.length > 0;

  const contactHref = hasContact ? "#contact" : emailHref;

  const nonEmptySkills = profile.skills.filter((g) => g.items.length > 0);
  const skillCount = nonEmptySkills.reduce((s, g) => s + g.items.length, 0);
  const projectCount = profile.projects.length;
  const certCount = profile.certifications.length;

  const stats = [
    { count: projectCount, label: projectCount === 1 ? "Project" : "Projects" },
    { count: skillCount, label: skillCount === 1 ? "Skill" : "Skills" },
    { count: certCount, label: certCount === 1 ? "Certification" : "Certifications" },
  ].filter((s) => s.count > 0);

  const navItems = [
    profile.about.trim() ? { id: "about", label: "About" } : null,
    profile.projects.length > 0 ? { id: "projects", label: "Projects" } : null,
    profile.experience.length > 0
      ? { id: "experience", label: "Experience" }
      : null,
    nonEmptySkills.length > 0 ? { id: "skills", label: "Skills" } : null,
    profile.education.length > 0
      ? { id: "education", label: "Education" }
      : null,
    profile.certifications.length > 0 || profile.achievements.length > 0
      ? { id: "certifications", label: "Certifications" }
      : null,
    hasContact ? { id: "contact", label: "Contact" } : null,
  ].filter((x): x is { id: string; label: string } => x !== null);

  const initials = getInitials(profile.name);
  const pageTitle = profile.headline
    ? `${profile.name} — ${profile.headline}`
    : profile.name;

  const aboutSection = profile.about.trim()
    ? `<section id="about" class="card section-pad">
        <p class="eyebrow">Profile</p>
        <h2 class="section-title">About Me</h2>
        <p class="about-text">${esc(profile.about)}</p>
      </section>`
    : "";

  const projectsSection =
    profile.projects.length > 0
      ? `<section id="projects">
          <p class="eyebrow">Selected Work</p>
          <h2 class="section-title">Projects</h2>
          <div class="grid-2">
            ${profile.projects
              .map((p) => {
                const href = toSafeHref(p.url);
                return `<article class="card project-card">
                  <div>
                    <div class="project-head">
                      <h3 class="card-title">${esc(p.title || "Untitled Project")}</h3>
                      ${
                        href
                          ? `<a class="view-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer">View ↗</a>`
                          : ""
                      }
                    </div>
                    ${
                      p.description
                        ? `<p class="muted mt-12">${esc(p.description)}</p>`
                        : ""
                    }
                  </div>
                  ${
                    p.tech.length > 0
                      ? `<div class="chip-row mt-20">
                          ${p.tech
                            .map((t) => `<span class="tech-chip">${esc(t)}</span>`)
                            .join("")}
                        </div>`
                      : ""
                  }
                </article>`;
              })
              .join("")}
          </div>
        </section>`
      : "";

  const experienceSection =
    profile.experience.length > 0
      ? `<section id="experience">
          <p class="eyebrow">Career</p>
          <h2 class="section-title">Experience</h2>
          <div class="timeline">
            ${profile.experience
              .map((item) => {
                const period = [item.start, item.end].filter(Boolean).join(" – ");
                return `<article class="timeline-item">
                  <span class="timeline-dot" aria-hidden="true"></span>
                  <div class="card">
                    <div class="row-between">
                      <div class="min-w-0">
                        <h3 class="card-title">${esc(item.role || "Role")}</h3>
                        ${
                          item.company
                            ? `<p class="company">${esc(item.company)}</p>`
                            : ""
                        }
                      </div>
                      ${
                        period
                          ? `<span class="period">${esc(period)}</span>`
                          : ""
                      }
                    </div>
                    ${
                      item.highlights.length > 0
                        ? `<ul class="bullet-list">
                            ${item.highlights
                              .map((h) => `<li>${esc(h)}</li>`)
                              .join("")}
                          </ul>`
                        : ""
                    }
                  </div>
                </article>`;
              })
              .join("")}
          </div>
        </section>`
      : "";

  const skillsSection =
    nonEmptySkills.length > 0
      ? `<section id="skills">
          <p class="eyebrow">Capabilities</p>
          <h2 class="section-title">Skills</h2>
          <div class="grid-2">
            ${nonEmptySkills
              .map(
                (g) => `<div class="card">
                  <h3 class="sub-label">${esc(g.category || "Skills")}</h3>
                  <div class="chip-row mt-16">
                    ${g.items
                      .map((s) => `<span class="skill-chip">${esc(s)}</span>`)
                      .join("")}
                  </div>
                </div>`
              )
              .join("")}
          </div>
        </section>`
      : "";

  const educationSection =
    profile.education.length > 0
      ? `<section id="education">
          <p class="eyebrow">Academic</p>
          <h2 class="section-title">Education</h2>
          <div class="stack-16">
            ${profile.education
              .map((ed) => {
                const period = [ed.start, ed.end].filter(Boolean).join(" – ");
                return `<article class="card">
                  <div class="row-between">
                    <div class="min-w-0">
                      <h3 class="card-title">${esc(ed.degree || "Degree")}</h3>
                      ${
                        ed.institution
                          ? `<p class="muted mt-6 font-bold">${esc(ed.institution)}</p>`
                          : ""
                      }
                    </div>
                    <div class="edu-meta">
                      ${period ? `<span class="period">${esc(period)}</span>` : ""}
                      ${ed.score ? `<span class="score-pill">${esc(ed.score)}</span>` : ""}
                    </div>
                  </div>
                </article>`;
              })
              .join("")}
          </div>
        </section>`
      : "";

  const certificationsSection =
    profile.certifications.length > 0 || profile.achievements.length > 0
      ? `<section id="certifications">
          <p class="eyebrow">Recognition</p>
          <h2 class="section-title">Certifications</h2>
          <div class="grid-2">
            ${
              profile.certifications.length > 0
                ? `<div class="card">
                    <h3 class="sub-label">Certifications</h3>
                    <ul class="bullet-list light">
                      ${profile.certifications
                        .map((c) => `<li>${esc(c)}</li>`)
                        .join("")}
                    </ul>
                  </div>`
                : ""
            }
            ${
              profile.achievements.length > 0
                ? `<div class="card">
                    <h3 class="sub-label">Achievements</h3>
                    <ul class="bullet-list light">
                      ${profile.achievements
                        .map((a) => `<li>${esc(a)}</li>`)
                        .join("")}
                    </ul>
                  </div>`
                : ""
            }
          </div>
        </section>`
      : "";

  const contactSection = hasContact
    ? `<section id="contact" class="card section-pad">
        <p class="eyebrow">Connect</p>
        <h2 class="section-title">Contact</h2>
        <div class="grid-2">
          <div class="stack-16">
            ${
              emailHref
                ? `<div>
                    <p class="sub-label">Email</p>
                    <a class="email-link" href="${esc(emailHref)}">${esc(profile.contact.email)}</a>
                  </div>`
                : ""
            }
            ${
              profile.contact.phone
                ? `<div>
                    <p class="sub-label">Phone</p>
                    <p class="contact-val">${esc(profile.contact.phone)}</p>
                  </div>`
                : ""
            }
            ${
              profile.contact.location
                ? `<div>
                    <p class="sub-label">Location</p>
                    <p class="contact-val">${esc(profile.contact.location)}</p>
                  </div>`
                : ""
            }
          </div>
          ${
            validLinks.length > 0
              ? `<div>
                  <p class="sub-label">Profiles</p>
                  <ul class="profile-links">
                    ${validLinks
                      .map(
                        (l) => `<li>
                          <a class="profile-link-item" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">
                            <span class="profile-link-label">${esc(l.label)}</span>
                            <span class="profile-link-url">${esc(l.display)}</span>
                          </a>
                        </li>`
                      )
                      .join("")}
                  </ul>
                </div>`
              : ""
          }
        </div>
      </section>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(pageTitle)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #141414;
      --surface: #1f1f1f;
      --text: #f2f2f2;
      --muted: #a3a3a3;
      --accent: #ff6a00;
      --accent-hover: #ff7e24;
      --border: rgba(255, 255, 255, 0.1);
    }
    *, *::before, *::after { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: "Lato", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      line-height: 1.6;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }
    a { color: inherit; text-decoration: none; }
    a:focus-visible, button:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }
    .container {
      width: 100%;
      max-width: 1152px;
      margin: 0 auto;
      padding: 0 16px;
    }
    @media (min-width: 640px) { .container { padding: 0 24px; } }
    .min-w-0 { min-width: 0; }
    .mt-6 { margin-top: 6px; }
    .mt-12 { margin-top: 12px; }
    .mt-16 { margin-top: 16px; }
    .mt-20 { margin-top: 20px; }
    .font-bold { font-weight: 700; }

    /* Nav */
    .nav {
      position: sticky;
      top: 0;
      z-index: 30;
      background: rgba(20, 20, 20, 0.95);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
    }
    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 16px 0;
    }
    .brand {
      color: var(--accent);
      font-weight: 900;
      font-size: 1.125rem;
      letter-spacing: -0.02em;
      overflow-wrap: anywhere;
      max-width: 65%;
    }
    .nav-links { display: none; align-items: center; gap: 24px; }
    .nav-links a {
      color: var(--muted);
      font-size: 0.875rem;
      font-weight: 700;
      transition: color 0.15s;
    }
    .nav-links a:hover { color: var(--accent); }
    .nav-cta { display: none; }
    .menu-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      background: var(--surface);
      color: var(--text);
      cursor: pointer;
    }
    .mobile-menu {
      display: none;
      border-top: 1px solid var(--border);
      background: var(--surface);
      padding: 16px;
    }
    .mobile-menu.open { display: flex; flex-direction: column; gap: 8px; }
    .mobile-menu a.nav-item {
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 0.875rem;
      font-weight: 700;
    }
    .mobile-menu a.nav-item:hover { color: var(--accent); background: rgba(255, 255, 255, 0.05); }
    @media (min-width: 768px) {
      .brand { max-width: 20rem; font-size: 1.25rem; }
      .nav-links { display: flex; }
      .nav-cta { display: inline-flex; }
      .menu-btn, .mobile-menu { display: none !important; }
    }

    /* Buttons */
    .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--accent);
      color: #141414;
      font-weight: 700;
      font-size: 0.875rem;
      padding: 11px 22px;
      border-radius: 8px;
      transition: background 0.15s;
    }
    .btn-primary:hover { background: var(--accent-hover); }

    /* Main */
    main { padding: 40px 0 64px; display: flex; flex-direction: column; gap: 64px; }
    @media (min-width: 640px) { main { padding: 64px 0 96px; gap: 88px; } }
    section { scroll-margin-top: 90px; }

    /* Hero */
    .hero {
      display: grid;
      grid-template-columns: 1fr;
      gap: 48px;
      align-items: center;
      padding: 16px 0;
    }
    @media (min-width: 768px) {
      .hero { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); }
    }
    .hero-greet { margin: 0; color: var(--muted); font-weight: 700; font-size: 1rem; }
    .hero-name {
      margin: 8px 0 0;
      color: var(--text);
      font-weight: 700;
      font-size: 1.5rem;
      overflow-wrap: anywhere;
    }
    @media (min-width: 640px) { .hero-name { font-size: 1.875rem; } }
    .hero-role {
      margin: 8px 0 0;
      color: var(--accent);
      font-weight: 900;
      font-size: 2.25rem;
      line-height: 1.1;
      letter-spacing: -0.02em;
      overflow-wrap: anywhere;
    }
    @media (min-width: 640px) { .hero-role { font-size: 3rem; } }
    @media (min-width: 1024px) { .hero-role { font-size: 3.5rem; } }
    .social-row { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }
    .icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 9999px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      background: var(--surface);
      color: var(--muted);
      transition: border-color 0.15s, color 0.15s;
    }
    .icon-btn:hover { border-color: var(--accent); color: var(--accent); }
    .cta-row { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 24px; }
    .stats {
      margin-top: 28px;
      display: grid;
      grid-template-columns: 1fr;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
      max-width: 420px;
    }
    .stat-cell { padding: 16px 20px; border-top: 1px solid var(--border); }
    .stat-cell:first-child { border-top: none; }
    @media (min-width: 640px) {
      .stats { grid-auto-flow: column; grid-auto-columns: 1fr; grid-template-columns: none; }
      .stat-cell { border-top: none; border-left: 1px solid var(--border); }
      .stat-cell:first-child { border-left: none; }
    }
    .stat-num { margin: 0; color: var(--accent); font-weight: 900; font-size: 1.5rem; }
    .stat-lbl { margin: 4px 0 0; color: var(--muted); font-weight: 700; font-size: 0.875rem; }

    .avatar-wrap { display: flex; justify-content: center; }
    @media (min-width: 768px) { .avatar-wrap { justify-content: flex-end; } }
    .avatar-circle {
      width: 224px;
      height: 224px;
      border-radius: 9999px;
      background: var(--surface);
      border: 1px solid var(--border);
      box-shadow: 0 0 80px rgba(255, 106, 0, 0.12);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3rem;
      font-weight: 900;
      letter-spacing: 0.06em;
      color: var(--text);
      user-select: none;
    }
    @media (min-width: 640px) { .avatar-circle { width: 288px; height: 288px; font-size: 4rem; } }
    @media (min-width: 1024px) { .avatar-circle { width: 320px; height: 320px; font-size: 4.5rem; } }

    /* Sections & Cards */
    .eyebrow {
      margin: 0;
      color: var(--accent);
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.12em;
    }
    .section-title {
      margin: 8px 0 28px;
      font-size: 1.5rem;
      font-weight: 900;
      letter-spacing: -0.02em;
    }
    @media (min-width: 640px) { .section-title { font-size: 1.875rem; } }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 24px;
    }
    .section-pad { padding: 24px; }
    @media (min-width: 640px) { .section-pad { padding: 32px; } }
    .grid-2 { display: grid; grid-template-columns: 1fr; gap: 20px; }
    @media (min-width: 768px) { .grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    .stack-16 { display: flex; flex-direction: column; gap: 16px; }
    .card-title { margin: 0; font-size: 1.125rem; font-weight: 700; overflow-wrap: anywhere; }
    .muted { margin: 0; color: var(--muted); font-size: 0.9375rem; }
    .about-text { margin: 0; max-width: 48rem; color: var(--muted); white-space: pre-line; }
    .sub-label {
      margin: 0;
      color: var(--muted);
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    /* Projects */
    .project-card { display: flex; flex-direction: column; justify-content: space-between; }
    .project-card:hover { border-color: rgba(255, 106, 0, 0.6); }
    .project-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
    .view-link {
      color: var(--accent);
      font-size: 0.75rem;
      font-weight: 700;
      white-space: nowrap;
      padding: 4px 8px;
      border-radius: 6px;
    }
    .view-link:hover { background: rgba(255, 106, 0, 0.12); }
    .chip-row { display: flex; flex-wrap: wrap; gap: 8px; }
    .tech-chip {
      background: var(--bg);
      border: 1px solid rgba(255, 106, 0, 0.28);
      color: var(--accent);
      font-size: 0.75rem;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 6px;
    }
    .skill-chip {
      background: var(--bg);
      border: 1px solid var(--border);
      color: var(--text);
      font-size: 0.875rem;
      font-weight: 700;
      padding: 6px 12px;
      border-radius: 8px;
    }

    /* Experience timeline */
    .timeline { position: relative; display: flex; flex-direction: column; gap: 24px; }
    .timeline::before {
      content: "";
      position: absolute;
      left: 11px;
      top: 12px;
      bottom: 12px;
      width: 1px;
      background: var(--border);
    }
    .timeline-item { position: relative; padding-left: 36px; }
    .timeline-dot {
      position: absolute;
      left: 6px;
      top: 26px;
      width: 12px;
      height: 12px;
      border-radius: 9999px;
      background: var(--accent);
      box-shadow: 0 0 0 4px rgba(255, 106, 0, 0.2);
    }
    .row-between {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    @media (min-width: 640px) {
      .row-between { flex-direction: row; align-items: baseline; justify-content: space-between; gap: 16px; }
    }
    .company { margin: 2px 0 0; color: var(--accent); font-size: 0.875rem; font-weight: 700; }
    .period { color: var(--muted); font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; white-space: nowrap; }
    .bullet-list {
      margin: 16px 0 0;
      padding: 0;
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
      color: var(--muted);
      font-size: 0.9375rem;
    }
    .bullet-list.light { color: var(--text); }
    .bullet-list li { position: relative; padding-left: 16px; }
    .bullet-list li::before {
      content: "";
      position: absolute;
      left: 0;
      top: 9px;
      width: 6px;
      height: 6px;
      border-radius: 9999px;
      background: var(--accent);
    }

    /* Education & Contact */
    .edu-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .score-pill {
      background: rgba(255, 106, 0, 0.15);
      border: 1px solid rgba(255, 106, 0, 0.3);
      color: var(--accent);
      font-size: 0.75rem;
      font-weight: 700;
      padding: 4px 12px;
      border-radius: 9999px;
    }
    .email-link {
      display: inline-block;
      margin-top: 4px;
      color: var(--accent);
      font-weight: 700;
      overflow-wrap: anywhere;
    }
    .email-link:hover { text-decoration: underline; }
    .contact-val { margin: 4px 0 0; font-weight: 700; color: var(--text); }
    .profile-links { margin: 8px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px; }
    .profile-link-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px 14px;
      font-size: 0.875rem;
      transition: border-color 0.15s;
    }
    .profile-link-item:hover { border-color: var(--accent); }
    .profile-link-label { font-weight: 700; color: var(--text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .profile-link-item:hover .profile-link-label { color: var(--accent); }
    .profile-link-url { color: var(--muted); font-size: 0.75rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

    footer {
      border-top: 1px solid var(--border);
      background: rgba(31, 31, 31, 0.6);
      padding: 24px 0;
      color: var(--muted);
      font-size: 0.75rem;
      text-align: center;
    }
  </style>
</head>
<body>
  <nav class="nav" aria-label="Portfolio navigation">
    <div class="container">
      <div class="nav-inner">
        <a class="brand" href="#top">${esc(profile.name)}</a>
        ${
          navItems.length > 0
            ? `<div class="nav-links">
                ${navItems
                  .map((item) => `<a href="#${esc(item.id)}">${esc(item.label)}</a>`)
                  .join("")}
              </div>`
            : ""
        }
        ${
          contactHref
            ? `<a class="btn-primary nav-cta" href="${esc(contactHref)}">Contact me</a>`
            : ""
        }
        <button
          id="menu-toggle"
          class="menu-btn"
          type="button"
          aria-expanded="false"
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
    <div id="mobile-menu" class="mobile-menu">
      ${navItems
        .map(
          (item) =>
            `<a class="nav-item" href="#${esc(item.id)}">${esc(item.label)}</a>`
        )
        .join("")}
      ${
        contactHref
          ? `<a class="btn-primary" style="margin-top:8px" href="${esc(contactHref)}">Contact me</a>`
          : ""
      }
    </div>
  </nav>

  <main id="top" class="container">
    <header class="hero">
      <div class="min-w-0">
        <p class="hero-greet">Hi, I am</p>
        <p class="hero-name">${esc(profile.name)}</p>
        ${
          profile.headline
            ? `<h1 class="hero-role">${esc(profile.headline)}</h1>`
            : ""
        }
        ${
          validLinks.length > 0
            ? `<div class="social-row">
                ${validLinks
                  .map(
                    (l) =>
                      `<a class="icon-btn" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l.label)}" title="${esc(l.label)}">${getLinkIconSvg(l.label, l.href)}</a>`
                  )
                  .join("")}
              </div>`
            : ""
        }
        ${
          contactHref
            ? `<div class="cta-row">
                <a class="btn-primary" href="${esc(contactHref)}">Contact me</a>
              </div>`
            : ""
        }
        ${
          stats.length > 0
            ? `<div class="stats">
                ${stats
                  .map(
                    (s) => `<div class="stat-cell">
                      <p class="stat-num">${s.count}</p>
                      <p class="stat-lbl">${esc(s.label)}</p>
                    </div>`
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>
      <div class="avatar-wrap">
        <div class="avatar-circle" aria-label="${esc(profile.name)} initials">${esc(initials)}</div>
      </div>
    </header>

    ${aboutSection}
    ${projectsSection}
    ${experienceSection}
    ${skillsSection}
    ${educationSection}
    ${certificationsSection}
    ${contactSection}
  </main>

  <footer>
    <div class="container">Portfolio · ${esc(profile.name)}</div>
  </footer>

  <script>
    (function () {
      var btn = document.getElementById("menu-toggle");
      var menu = document.getElementById("mobile-menu");
      if (!btn || !menu) return;
      btn.addEventListener("click", function () {
        var open = menu.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(open));
      });
      menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          menu.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
        });
      });
    })();
  </script>
</body>
</html>`;
}
