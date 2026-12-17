import type { Profile } from "@/lib/schema";
import { formatDisplayUrl, toSafeHref } from "@/lib/url";
import { SectionHeading } from "./SectionHeading";

interface ContactProps {
  contact: Profile["contact"];
  links: Profile["links"];
}

export function Contact({ contact, links }: ContactProps) {
  const emailHref = contact.email ? toSafeHref(`mailto:${contact.email}`) : null;
  const validLinks = links
    .map((l) => ({
      label: l.label || formatDisplayUrl(l.url),
      href: toSafeHref(l.url),
      display: formatDisplayUrl(l.url),
    }))
    .filter(
      (l): l is { label: string; href: string; display: string } =>
        l.href !== null
    );

  const hasInfo =
    Boolean(emailHref) ||
    Boolean(contact.phone) ||
    Boolean(contact.location) ||
    validLinks.length > 0;

  if (!hasInfo) return null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <SectionHeading id="contact" eyebrow="Connect" title="Contact & Links" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-3 text-sm">
          {emailHref ? (
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Email
              </p>
              <a
                href={emailHref}
                className="mt-1 inline-block break-all font-medium text-blue-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                {contact.email}
              </a>
            </div>
          ) : null}

          {contact.phone ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Phone
              </p>
              <p className="mt-1 font-medium text-slate-800">{contact.phone}</p>
            </div>
          ) : null}

          {contact.location ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Location
              </p>
              <p className="mt-1 font-medium text-slate-800">
                {contact.location}
              </p>
            </div>
          ) : null}
        </div>

        {validLinks.length > 0 ? (
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Profiles
            </p>
            <ul className="mt-2 space-y-2">
              {validLinks.map((link) => (
                <li key={`${link.label}-${link.href}`} className="min-w-0">
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm transition hover:border-blue-200 hover:bg-blue-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <span className="truncate font-semibold text-slate-800 group-hover:text-blue-700">
                      {link.label}
                    </span>
                    <span className="truncate text-xs text-slate-500">
                      {link.display}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
