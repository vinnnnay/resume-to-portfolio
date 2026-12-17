import { NextResponse } from "next/server";
import { ground } from "@/lib/ground";
import { readEnvValue, structure } from "@/lib/llm";
import { readPdf } from "@/lib/pdf";
import type { Profile } from "@/lib/schema";

export const maxDuration = 60;

const MAX_BYTES = 4 * 1024 * 1024;

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

export type ParseEvent =
  | { step: "reading" | "building" }
  | { profile: Profile }
  | { error: string };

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

async function processResume(
  bytes: Uint8Array,
  onStep?: (step: "reading" | "building") => void
): Promise<{ profile: Profile } | { error: string; status: number }> {
  onStep?.("reading");

  let pdf;
  try {
    pdf = await readPdf(bytes);
  } catch (err) {
    console.error("PDF read failed:", err);
    return {
      error:
        "Could not read this PDF. It may be damaged, password-protected or over 10 pages.",
      status: 422,
    };
  }

  if (pdf.text.length < 100) {
    return {
      error: "No readable text found. Scanned resumes are not supported.",
      status: 422,
    };
  }

  if (!readEnvValue(process.env.GEMINI_API_KEY)) {
    return {
      error: "Server is missing GEMINI_API_KEY. See the README.",
      status: 500,
    };
  }

  onStep?.("building");

  try {
    const raw = await structure(pdf.text, pdf.links);
    const grounded = ground(raw, `${pdf.text}\n${pdf.links.join("\n")}`);
    const profile = sanitizeProfile(grounded);

    if (!profile.name) {
      return { error: "This does not look like a resume.", status: 422 };
    }

    return { profile };
  } catch (err) {
    console.error("Resume parse failed:", err);
    return {
      error: classifyParseError(err),
      status: 502,
    };
  }
}

function classifyParseError(err: unknown): string {
  const status =
    typeof err === "object" && err !== null && "status" in err
      ? Number((err as { status?: unknown }).status)
      : NaN;
  const message =
    err instanceof Error ? err.message : typeof err === "string" ? err : "";
  const lower = message.toLowerCase();

  if (
    status === 401 ||
    status === 403 ||
    lower.includes("api_key_invalid") ||
    lower.includes("api key not valid") ||
    lower.includes("permission_denied")
  ) {
    return "Server GEMINI_API_KEY is invalid or restricted. Check your environment variables.";
  }

  if (
    status === 404 ||
    lower.includes("not_found") ||
    lower.includes("is not found for api version") ||
    lower.includes("model") && lower.includes("not found")
  ) {
    return "Configured GEMINI_MODEL was not found. Check GEMINI_MODEL in environment variables.";
  }

  if (
    status === 429 ||
    lower.includes("resource_exhausted") ||
    lower.includes("quota") ||
    lower.includes("rate limit")
  ) {
    return "Gemini API rate limit reached. Please wait a minute and try again.";
  }

  return "Parsing failed. Please try again in a minute.";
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

  const wantsStream = req.headers
    .get("accept")
    ?.includes("application/x-ndjson");

  if (!wantsStream) {
    const result = await processResume(bytes);
    if ("error" in result) {
      return fail(result.error, result.status);
    }
    return NextResponse.json({ profile: result.profile });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: ParseEvent) => {
        controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      };

      const result = await processResume(bytes, (step) => send({ step }));
      if ("error" in result) {
        send({ error: result.error });
      } else {
        send({ profile: result.profile });
      }
      controller.close();
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
