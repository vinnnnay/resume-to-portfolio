# Resume to Portfolio

Transform a PDF resume into a clean, responsive portfolio website automatically — with zero manual data entry.

## Screenshots

### Upload Screen
![Upload Screen](screenshots/upload-screen.png)

### Generated Portfolio — Hero & Stats
![Generated Portfolio Hero](screenshots/portfolio-hero.png)

### Generated Portfolio — Projects
![Generated Portfolio Projects](screenshots/portfolio-projects.jpg)

### Generated Portfolio — Experience
![Generated Portfolio Experience](screenshots/portfolio-experience.jpg)

## Tech Stack

- **Framework:** Next.js (App Router) with TypeScript
- **Styling & Font:** Tailwind CSS + Lato (`@fontsource/lato`)
- **PDF Parsing:** [`unpdf`](https://github.com/unjs/unpdf) (text extraction + PDF link annotations)
- **LLM Structuring:** Google Gemini API via [`@google/genai`](https://www.npmjs.com/package/@google/genai)
- **Validation:** [`zod`](https://zod.dev/) (single schema shared by backend and UI)

## Quick Setup

```bash
git clone https://github.com/vinnnnay/resume-to-portfolio.git && cd resume-to-portfolio
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **No API key yet?** Click **View sample portfolio** on the home screen to preview the full responsive portfolio using synthetic resume data (`src/lib/sample.ts`).

### Getting a Gemini API Key

1. Sign in to [Google AI Studio](https://aistudio.google.com/).
2. Create an API key and paste it into `.env.local`:
   ```env
   GEMINI_API_KEY=your_api_key_here
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```
3. Confirm the model name in `GEMINI_MODEL` is enabled for your key in AI Studio (or switch to another available Flash model).
4. Because free-tier API requests may be used for product improvement, test only with **synthetic or anonymised resumes** (for example `samples/sample-resume.pdf`).

## Architecture & Approach

```text
Browser                      POST /api/parse                     Gemini
upload PDF  ───────────────▶ validate file
                             extract text + links
                             structure the data  ──────────────▶ JSON
                             validate + ground   ◀──────────────
render portfolio ◀────────── { profile }
```

### Why an LLM instead of regex?

Resume formats vary widely across single-column, two-column, academic, and chronological layouts. Rigid regular expressions break whenever headings, date formats, or bullet punctuation change. Using Gemini with `responseMimeType: "application/json"` and `responseJsonSchema` generated from `ProfileSchema` (`src/lib/schema.ts`) adapts to arbitrary layouts while enforcing a strict output contract.

### Key Design Decisions

- **PDF Link Annotation Extraction (`src/lib/pdf.ts`):** Many resumes hide full URLs behind display text like `"LinkedIn"` or `"GitHub"`. `readPdf` reads both page text and PDF link annotations via `unpdf` so hyperlinks are preserved.
- **No Invented Details (`src/lib/llm.ts` & `src/lib/ground.ts`):** Prompt rules instruct the model to treat the resume as untrusted data and return `""` or `[]` for missing fields. `ground()` cross-checks extracted email, phone, links, skills, and project URLs against the raw PDF text and extracted annotations to strip ungrounded values.
- **Graceful Missing Sections (`src/components/Portfolio.tsx`):** Every portfolio section returns `null` when its data is empty, and the sticky navigation bar only renders links for sections that exist.
- **Safe URL Rendering (`src/lib/url.ts`):** Only `http:`, `https:`, and `mailto:` links are rendered, and bare domains automatically receive `https://`.
- **Standalone HTML Export (`src/lib/exportHtml.ts`):** Users can click **Download HTML** to export a self-contained `.html` portfolio file (with inline CSS, responsive layout, mobile menu, and escaped content) ready to host on GitHub Pages, Netlify Drop, or any static server.
- **Live Parse Progress (`src/app/api/parse/route.ts` & `src/components/UploadZone.tsx`):** When requested with `Accept: application/x-ndjson`, `POST /api/parse` streams real step events (`"reading"` during `readPdf`, then `"building"` during Gemini structuring and grounding) while preserving standard JSON responses for `curl` and API clients.
- **Review Before Generating (`src/components/ParseReview.tsx` & `src/lib/sections.ts`):** After parsing (or clicking **View sample portfolio**), a read-only summary shows which of the 8 portfolio sections were found vs. missing and previews extracted PDF links before generating the portfolio.

## Error Handling

| Condition | Status | Message |
|---|---|---|
| Missing file or empty upload | `400` | `Please choose a PDF file.` / `The uploaded file is empty.` |
| File larger than 4 MB | `413` | `File must be under 4 MB.` |
| Non-PDF file (magic-bytes check for `%PDF-`) | `415` | `That file is not a valid PDF.` |
| Corrupted, encrypted, or >10-page PDF | `422` | `Could not read this PDF. It may be damaged, password-protected or over 10 pages.` |
| Scanned / image-only PDF (`< 100` chars) | `422` | `No readable text found. Scanned resumes are not supported.` |
| Missing `GEMINI_API_KEY` | `500` | `Server is missing GEMINI_API_KEY. See the README.` |
| Upstream Gemini failure | `502` | `Parsing failed. Please try again in a minute.` |

## Testing the API

A synthetic sample resume with embedded hyperlinks is included at `samples/sample-resume.pdf`:

```bash
curl -F "resume=@samples/sample-resume.pdf" http://localhost:3000/api/parse
```

## Limitations

- **No OCR:** Scanned or image-only PDFs without an embedded text layer are rejected with a clear message.
- **Complex Layouts:** Unusual multi-column tables or graphics-heavy resumes can occasionally reorder text items during extraction.
- **Text-Match Grounding:** `ground()` verifies normalized substring presence for contact info, links, skills, and project URLs; it is a deterministic safeguard rather than a full semantic fact-checker.
- **No Persistence:** Portfolios are rendered in-memory for the active session; no database or user accounts are used.
