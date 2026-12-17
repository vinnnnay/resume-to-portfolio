import { z } from "zod";

const s = z.string();

/**
 * Shared profile schema used by both the parsing API route and portfolio UI.
 * Missing values are represented as empty strings or empty arrays rather than guesses.
 */
export const ProfileSchema = z.object({
  name: s,
  headline: s,
  about: s,
  contact: z.object({
    email: s,
    phone: s,
    location: s,
  }),
  links: z.array(
    z.object({
      label: s,
      url: s,
    })
  ),
  skills: z.array(
    z.object({
      category: s,
      items: z.array(s),
    })
  ),
  experience: z.array(
    z.object({
      role: s,
      company: s,
      start: s,
      end: s,
      highlights: z.array(s),
    })
  ),
  education: z.array(
    z.object({
      degree: s,
      institution: s,
      start: s,
      end: s,
      score: s,
    })
  ),
  projects: z.array(
    z.object({
      title: s,
      description: s,
      tech: z.array(s),
      url: s,
    })
  ),
  certifications: z.array(s),
  achievements: z.array(s),
});

export type Profile = z.infer<typeof ProfileSchema>;
