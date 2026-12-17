import { NextResponse } from "next/server";
import { ground } from "@/lib/ground";
import { structure } from "@/lib/llm";
import { readPdf } from "@/lib/pdf";
import type { Profile } from "@/lib/schema";

export const maxDuration = 60;

const MAX_BYTES = 4 * 1024 * 1024;

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

function sanitizeProfile(profile: Profile): Profile {
  return {
    ...profile,
    name: profile.name.trim(),
    headline: profile.headline.trim(),
    about: profile.about.trim(),
    contact: {
      email: profile.contact.email.trim(),
      phone: profile.contact.phone.trim(),
      location: profile.contact.location.trim(),
    },
    links: profile.links
      .map((l) => ({ label: l.label.trim(), url: l.url.trim() }))
      .filter((l) => l.url.length > 0),
    skills: profile.skills
      .map((g) => ({
        category: g.category.trim(),
        items: g.items.map((item) => item.trim()).filter(Boolean),
      }))
      .filter((g) => g.items.length > 0),
    experience: profile.experience
      .map((e) => ({
        role: e.role.trim(),
        company: e.company.trim(),
        start: e.start.trim(),
        end: e.end.trim(),
        highlights: e.highlights.map((h) => h.trim()).filter(Boolean),
      }))
      .filter((e) => e.role || e.company || e.highlights.length > 0),
    education: profile.education
      .map((ed) => ({
        degree: ed.degree.trim(),
        institution: ed.institution.trim(),
        start: ed.start.trim(),
        end: ed.end.trim(),
        score: ed.score.trim(),
      }))
      .filter((ed) => ed.degree || ed.institution),
    projects: profile.projects
      .map((p) => ({
        title: p.title.trim(),
        description: p.description.trim(),
        tech: p.tech.map((t) => t.trim()).filter(Boolean),
        url: p.url.trim(),
      }))
      .filter((p) => p.title || p.description),
    certifications: profile.certifications.map((c) => c.trim()).filter(Boolean),
    achievements: profile.achievements.map((a) => a.trim()).filter(Boolean),
  };
}

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const file = form?.get("resume");

  if (!(file instanceof File)) {
    return fail("Please choose a PDF file.", 400);
  }
  if (file.size === 0) {
    return fail("The uploaded file is empty.", 400);
  }
  if (file.size > MAX_BYTES) {
    return fail("File must be under 4 MB.", 413);
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-") {
    return fail("That file is not a valid PDF.", 415);
  }

  let pdf;
  try {
    pdf = await readPdf(bytes);
  } catch {
    return fail(
      "Could not read this PDF. It may be damaged, password-protected or over 10 pages.",
      422
    );
  }

  if (pdf.text.length < 100) {
    return fail(
      "No readable text found. Scanned resumes are not supported.",
      422
    );
  }

  if (!process.env.GEMINI_API_KEY?.trim()) {
    return fail("Server is missing GEMINI_API_KEY. See the README.", 500);
  }

  try {
    const raw = await structure(pdf.text, pdf.links);
    const grounded = ground(raw, `${pdf.text}\n${pdf.links.join("\n")}`);
    const profile = sanitizeProfile(grounded);

    if (!profile.name) {
      return fail("This does not look like a resume.", 422);
    }

    return NextResponse.json({ profile });
  } catch (err) {
    console.error("Resume parse failed:", err);
    return fail("Parsing failed. Please try again in a minute.", 502);
  }
}
