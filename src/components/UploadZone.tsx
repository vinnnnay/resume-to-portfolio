"use client";

import { useRef, useState } from "react";

const MAX_BYTES = 4 * 1024 * 1024;

export type ParseStep = "reading" | "building" | null;

interface UploadZoneProps {
  parseStep: ParseStep;
  error: string | null;
  selectedFileName: string | null;
  onFileSelected: (file: File) => void;
  onClearError: () => void;
  onViewSample: () => void;
}

const STEPS = [
  {
    id: "reading" as const,
    label: "Reading PDF",
    detail: "Extracting text and embedded links",
  },
  {
    id: "building" as const,
    label: "Building portfolio",
    detail: "Structuring and grounding profile data",
  },
];

export function UploadZone({
  parseStep,
  error,
  selectedFileName,
  onFileSelected,
  onClearError,
  onViewSample,
}: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [clientError, setClientError] = useState<string | null>(null);

  const loading = parseStep !== null;
  const displayError = clientError ?? error;

  function validateAndSubmit(file: File | undefined) {
    if (!file || loading) return;
    setClientError(null);
    onClearError();

    const looksLikePdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!looksLikePdf) {
      setClientError("Please select a PDF file (.pdf).");
      return;
    }
    if (file.size === 0) {
      setClientError("The selected file is empty.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setClientError("File must be under 4 MB.");
      return;
    }

    onFileSelected(file);
  }

  function handleRetry() {
    setClientError(null);
    onClearError();
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.click();
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-x-hidden bg-[#141414] px-4 py-12 text-[#F2F2F2] sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#FF6A00]/10 blur-3xl"
      />

      <div className="relative w-full max-w-xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/30 bg-[#1F1F1F] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FF6A00]">
            Resume to Portfolio
          </span>
          <h1 className="mt-5 text-3xl font-black tracking-tight text-[#F2F2F2] sm:text-5xl">
            Turn your PDF resume into a{" "}
            <span className="text-[#FF6A00]">portfolio</span>
          </h1>
          <p className="mt-3 text-base text-[#A3A3A3]">
            Upload a text-based PDF resume to extract your experience, skills,
            projects, and embedded links automatically.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#1F1F1F] p-6 shadow-2xl sm:p-8">
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="sr-only"
            disabled={loading}
            aria-label="Upload PDF resume"
            onChange={(e) => {
              validateAndSubmit(e.target.files?.[0]);
              e.target.value = "";
            }}
          />

          <div
            role="button"
            tabIndex={loading ? -1 : 0}
            aria-disabled={loading}
            onClick={() => {
              if (!loading) inputRef.current?.click();
            }}
            onKeyDown={(e) => {
              if (!loading && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                inputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              if (!loading) setDragging(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setDragging(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              if (!loading) {
                validateAndSubmit(e.dataTransfer.files?.[0]);
              }
            }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F1F1F] ${
              loading
                ? "cursor-wait border-[#FF6A00]/60 bg-[#141414]/70"
                : dragging
                  ? "border-[#FF6A00] bg-[#FF6A00]/10"
                  : "border-white/15 bg-[#141414]/50 hover:border-[#FF6A00]/70 hover:bg-[#141414]/80"
            }`}
          >
            {loading ? (
              <div className="w-full max-w-xs text-left" aria-live="polite">
                {selectedFileName ? (
                  <p className="mb-4 truncate text-center text-xs font-bold text-[#A3A3A3]">
                    {selectedFileName}
                  </p>
                ) : null}

                <ol className="space-y-3">
                  {STEPS.map((step, index) => {
                    const activeIndex = parseStep === "building" ? 1 : 0;
                    const isDone = index < activeIndex;
                    const isActive = index === activeIndex;

                    return (
                      <li
                        key={step.id}
                        className={`flex items-start gap-3 rounded-xl border px-4 py-3 transition ${
                          isActive
                            ? "border-[#FF6A00]/50 bg-[#1F1F1F]"
                            : isDone
                              ? "border-white/10 bg-[#1F1F1F]/60"
                              : "border-white/5 bg-[#141414]/40 opacity-60"
                        }`}
                      >
                        <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                          {isDone ? (
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#FF6A00] text-[#141414]">
                              <svg
                                className="h-3.5 w-3.5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                aria-hidden="true"
                              >
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            </span>
                          ) : isActive ? (
                            <span
                              className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-[#FF6A00]"
                              aria-hidden="true"
                            />
                          ) : (
                            <span
                              className="h-2.5 w-2.5 rounded-full bg-white/25"
                              aria-hidden="true"
                            />
                          )}
                        </div>

                        <div className="min-w-0">
                          <p
                            className={`text-sm font-bold ${
                              isActive || isDone
                                ? "text-[#F2F2F2]"
                                : "text-[#A3A3A3]"
                            }`}
                          >
                            {step.label}
                          </p>
                          <p className="mt-0.5 text-xs text-[#A3A3A3]">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ) : (
              <>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF6A00]/30 bg-[#FF6A00]/10 text-[#FF6A00]">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" x2="12" y1="3" y2="15" />
                  </svg>
                </div>
                <p className="mt-4 text-base font-bold text-[#F2F2F2]">
                  Drop your PDF resume here
                </p>
                <p className="mt-1 text-sm text-[#A3A3A3]">
                  or{" "}
                  <span className="font-bold text-[#FF6A00]">
                    browse from your device
                  </span>
                </p>
                <p className="mt-3 text-xs text-[#A3A3A3]">
                  PDF up to 4 MB · Max 10 pages
                </p>
              </>
            )}
          </div>

          {displayError ? (
            <div
              role="alert"
              className="mt-4 flex flex-col gap-3 rounded-xl border border-red-500/30 bg-red-950/40 p-4 text-sm text-red-200 sm:flex-row sm:items-center sm:justify-between"
            >
              <span>{displayError}</span>
              <button
                type="button"
                onClick={handleRetry}
                className="shrink-0 self-start rounded-lg border border-red-400/40 bg-[#141414] px-3 py-1.5 text-xs font-bold text-red-200 transition hover:border-red-300 hover:bg-red-900/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] sm:self-auto"
              >
                Try another file
              </button>
            </div>
          ) : null}

          <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row">
            <p className="text-xs text-[#A3A3A3]">
              Preview without an API key using synthetic data.
            </p>
            <button
              type="button"
              disabled={loading}
              onClick={onViewSample}
              className="w-full shrink-0 rounded-lg bg-[#FF6A00] px-4 py-2 text-sm font-bold text-[#141414] transition hover:bg-[#ff7e24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F1F1F] disabled:opacity-50 sm:w-auto"
            >
              View sample portfolio
            </button>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-[#A3A3A3]">
          No database or sign-in required. Nothing is stored after you close the
          tab.
        </p>
      </div>
    </div>
  );
}
