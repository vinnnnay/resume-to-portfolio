import type { Profile } from "./schema";
import { toSafeHref } from "./url";

export interface SectionStatus {
  id: string;
  label: string;
  found: boolean;
  detail: string;
}

/**
 * Inspects a parsed Profile and reports which portfolio sections were populated
 * versus missing so the user can review extraction coverage before rendering.
 */
export function inspectProfileSections(profile: Profile): SectionStatus[] {
  const skillCount = profile.skills.reduce((sum, g) => sum + g.items.length, 0);
  const certAndAchievementCount =
    profile.certifications.length + profile.achievements.length;
  const validLinksCount = profile.links.filter(
    (l) => toSafeHref(l.url) !== null
  ).length;
  const hasContact =
    Boolean(profile.contact.email) ||
    Boolean(profile.contact.phone) ||
    Boolean(profile.contact.location) ||
    validLinksCount > 0;

  const contactParts: string[] = [];
  if (profile.contact.email) contactParts.push("email");
  if (profile.contact.phone) contactParts.push("phone");
  if (profile.contact.location) contactParts.push("location");
  if (validLinksCount > 0) {
    contactParts.push(
      `${validLinksCount} ${validLinksCount === 1 ? "link" : "links"}`
    );
  }

  return [
    {
      id: "hero",
      label: "Name & Headline",
      found: Boolean(profile.name.trim()),
      detail: profile.headline.trim()
        ? `${profile.name} · ${profile.headline}`
        : profile.name || "Missing",
    },
    {
      id: "about",
      label: "About Me",
      found: Boolean(profile.about.trim()),
      detail: profile.about.trim() ? "Summary extracted" : "Not present in PDF",
    },
    {
      id: "projects",
      label: "Projects",
      found: profile.projects.length > 0,
      detail:
        profile.projects.length > 0
          ? `${profile.projects.length} ${profile.projects.length === 1 ? "project" : "projects"}`
          : "Not present in PDF",
    },
    {
      id: "experience",
      label: "Experience",
      found: profile.experience.length > 0,
      detail:
        profile.experience.length > 0
          ? `${profile.experience.length} ${profile.experience.length === 1 ? "role" : "roles"}`
          : "Not present in PDF",
    },
    {
      id: "skills",
      label: "Skills",
      found: skillCount > 0,
      detail:
        skillCount > 0
          ? `${skillCount} ${skillCount === 1 ? "skill" : "skills"} across ${profile.skills.filter((g) => g.items.length > 0).length} ${profile.skills.filter((g) => g.items.length > 0).length === 1 ? "group" : "groups"}`
          : "Not present in PDF",
    },
    {
      id: "education",
      label: "Education",
      found: profile.education.length > 0,
      detail:
        profile.education.length > 0
          ? `${profile.education.length} ${profile.education.length === 1 ? "entry" : "entries"}`
          : "Not present in PDF",
    },
    {
      id: "certifications",
      label: "Certifications & Achievements",
      found: certAndAchievementCount > 0,
      detail:
        certAndAchievementCount > 0
          ? `${certAndAchievementCount} ${certAndAchievementCount === 1 ? "item" : "items"}`
          : "Not present in PDF",
    },
    {
      id: "contact",
      label: "Contact & Links",
      found: hasContact,
      detail: hasContact ? contactParts.join(" · ") : "Not present in PDF",
    },
  ];
}
