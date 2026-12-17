/**
 * Normalizes and validates external URLs for safe rendering in href attributes.
 * Permits only http:, https:, and mailto: URLs; prepends https:// when scheme is omitted.
 */
export function toSafeHref(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (trimmed.toLowerCase().startsWith("mailto:")) {
    const email = trimmed.slice(7).trim();
    return email.includes("@") ? `mailto:${email}` : null;
  }

  // Reject dangerous schemes like javascript:, data:, vbscript:, file:
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) && !/^https?:/i.test(trimmed)) {
    return null;
  }

  const candidate = /^https?:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function formatDisplayUrl(raw: string): string {
  return raw.trim().replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
}
