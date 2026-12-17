"use client";

import { useRef, useState } from "react";

const MAX_BYTES = 4 * 1024 * 1024;

interface UploadZoneProps {
  loading: boolean;
  error: string | null;
  selectedFileName: string | null;
  onFileSelected: (file: File) => void;
  onClearError: () => void;
  onViewSample: () => void;
}

export function UploadZone({
  loading,
  error,
  selectedFileName,
  onFileSelected,
  onClearError,
  onViewSample,
}: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [clientError, setClientError] = useState<string | null>(null);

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
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-12 sm:px-6">
      <div className="w-full max-w-xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
            Resume to Portfolio
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Turn your PDF resume into a portfolio website
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Upload a text-based PDF resume to extract your experience, skills,
            projects, and embedded links automatically.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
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
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
              loading
                ? "cursor-wait border-blue-300 bg-blue-50/40"
                : dragging
                  ? "border-blue-600 bg-blue-50/60"
                  : "border-slate-300 bg-slate-50/60 hover:border-blue-400 hover:bg-blue-50/30"
            }`}
          >
            {loading ? (
              <>
                <div
                  className="h-10 w-10 animate-spin rounded-full border-3 border-blue-200 border-t-blue-600"
                  aria-hidden="true"
                />
                <p className="mt-4 text-base font-semibold text-slate-900">
                  Reading your resume…
                </p>
                {selectedFileName ? (
                  <p className="mt-1 max-w-full truncate text-sm text-slate-500">
                    {selectedFileName}
                  </p>
                ) : null}
              </>
            ) : (
              <>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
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
                <p className="mt-4 text-base font-semibold text-slate-900">
                  Drop your PDF resume here
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  or{" "}
                  <span className="font-semibold text-blue-600">
                    browse from your device
                  </span>
                </p>
                <p className="mt-3 text-xs text-slate-400">
                  PDF up to 4 MB · Max 10 pages
                </p>
              </>
            )}
          </div>

          {displayError ? (
            <div
              role="alert"
              className="mt-4 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:flex-row sm:items-center sm:justify-between"
            >
              <span>{displayError}</span>
              <button
                type="button"
                onClick={handleRetry}
                className="shrink-0 self-start rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:self-auto"
              >
                Try another file
              </button>
            </div>
          ) : null}

          <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row">
            <p className="text-xs text-slate-500">
              No API key configured yet? Preview with synthetic data.
            </p>
            <button
              type="button"
              disabled={loading}
              onClick={onViewSample}
              className="w-full shrink-0 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:opacity-50 sm:w-auto"
            >
              View sample portfolio
            </button>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-slate-400">
          No database or sign-in required. Nothing is stored after you close the
          tab.
        </p>
      </div>
    </div>
  );
}
