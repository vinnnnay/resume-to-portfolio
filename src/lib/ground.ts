import type { Profile } from "./schema";

const norm = (v: string) =>
  v.toLowerCase().replace(/https?:\/\/|mailto:|www\.|[^a-z0-9+#]/g, "");

/**
 * Verifies high-risk extracted fields (contact, links, skills, project URLs)
 * against the raw PDF text and extracted link annotations to filter out hallucinations.
 */
export function ground(p: Profile, source: string): Profile {
  const hay = norm(source);
  const found = (v: string) => norm(v) !== "" && hay.includes(norm(v));
  const keep = (v: string) => (found(v) ? v : "");

  return {
    ...p,
    contact: {
      ...p.contact,
      email: keep(p.contact.email),
      phone: keep(p.contact.phone),
    },
    links: p.links.filter((l) => found(l.url)),
    skills: p.skills
      .map((g) => ({ ...g, items: g.items.filter(found) }))
      .filter((g) => g.items.length > 0),
    projects: p.projects.map((x) => ({ ...x, url: keep(x.url) })),
  };
}
