import { extractLinks, extractText, getDocumentProxy } from "unpdf";

export interface ExtractedPdf {
  text: string;
  links: string[];
  totalPages: number;
}

/**
 * Extracts text content and embedded link annotations from a PDF byte buffer.
 * Rejects documents exceeding 10 pages.
 */
export async function readPdf(bytes: Uint8Array): Promise<ExtractedPdf> {
  const pdf = await getDocumentProxy(bytes);
  if (pdf.numPages > 10) {
    throw new Error("TOO_MANY_PAGES");
  }

  const [{ text }, { links: pageLinks }] = await Promise.all([
    extractText(pdf, { mergePages: true }),
    extractLinks(pdf),
  ]);

  const links = Array.from(new Set(pageLinks.flat().filter(Boolean)));
  return {
    text: text.trim(),
    links,
    totalPages: pdf.numPages,
  };
}
