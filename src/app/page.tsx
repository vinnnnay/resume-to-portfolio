"use client";

import { useEffect, useState } from "react";
import type { ParseEvent } from "@/app/api/parse/route";
import { ParseReview } from "@/components/ParseReview";
import { Portfolio } from "@/components/Portfolio";
import { UploadZone, type ParseStep } from "@/components/UploadZone";
import { SAMPLE_PROFILE } from "@/lib/sample";
import type { Profile } from "@/lib/schema";

export default function Home() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [isSample, setIsSample] = useState(false);
  const [parseStep, setParseStep] = useState<ParseStep>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [uploadedPdfUrl, setUploadedPdfUrl] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (uploadedPdfUrl) {
        URL.revokeObjectURL(uploadedPdfUrl);
      }
    };
  }, [uploadedPdfUrl]);

  function applyParsedProfile(parsed: Profile, file: File) {
    if (uploadedPdfUrl) {
      URL.revokeObjectURL(uploadedPdfUrl);
    }
    setUploadedPdfUrl(URL.createObjectURL(file));
    setProfile(parsed);
    setShowPortfolio(false);
    setIsSample(false);
  }

  async function handleFileSelected(file: File) {
    setParseStep("reading");
    setError(null);
    setSelectedFileName(file.name);

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const res = await fetch("/api/parse", {
        method: "POST",
        headers: { Accept: "application/x-ndjson" },
        body: formData,
      });

      const contentType = res.headers.get("content-type") ?? "";
      if (!contentType.includes("application/x-ndjson") || !res.body) {
        const data = (await res.json().catch(() => null)) as {
          profile?: Profile;
          error?: string;
        } | null;

        if (!res.ok || !data?.profile) {
          setError(
            data?.error || "Could not parse this resume. Please try again."
          );
          return;
        }

        applyParsedProfile(data.profile, file);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let receivedProfile: Profile | null = null;
      let streamError: string | null = null;

      const handleLine = (line: string) => {
        const trimmed = line.trim();
        if (!trimmed) return;
        const event = JSON.parse(trimmed) as ParseEvent;
        if ("step" in event) {
          setParseStep(event.step);
        } else if ("error" in event) {
          streamError = event.error;
        } else if ("profile" in event) {
          receivedProfile = event.profile;
        }
      };

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          handleLine(line);
        }
      }

      if (buffer.trim()) {
        handleLine(buffer);
      }

      if (streamError) {
        setError(streamError);
        return;
      }
      if (!receivedProfile) {
        setError("Could not parse this resume. Please try again.");
        return;
      }

      applyParsedProfile(receivedProfile, file);
    } catch {
      setError("Network error while uploading. Please try again.");
    } finally {
      setParseStep(null);
    }
  }

  function handleViewSample() {
    setError(null);
    if (uploadedPdfUrl) {
      URL.revokeObjectURL(uploadedPdfUrl);
      setUploadedPdfUrl(null);
    }
    setSelectedFileName("sample-resume.pdf");
    setIsSample(true);
    setProfile(SAMPLE_PROFILE);
    setShowPortfolio(false);
  }

  function handleReset() {
    if (uploadedPdfUrl) {
      URL.revokeObjectURL(uploadedPdfUrl);
      setUploadedPdfUrl(null);
    }
    setProfile(null);
    setShowPortfolio(false);
    setIsSample(false);
    setError(null);
    setSelectedFileName(null);
  }

  if (profile && !showPortfolio) {
    return (
      <ParseReview
        profile={profile}
        isSample={isSample}
        fileName={selectedFileName}
        onGenerate={() => setShowPortfolio(true)}
        onReset={handleReset}
      />
    );
  }

  if (profile && showPortfolio) {
    const resumeDownloadUrl = isSample ? "/sample-resume.pdf" : uploadedPdfUrl;
    const resumeDownloadName = selectedFileName || "resume.pdf";

    return (
      <Portfolio
        profile={profile}
        isSample={isSample}
        resumeDownloadUrl={resumeDownloadUrl}
        resumeDownloadName={resumeDownloadName}
        onBackToReview={() => setShowPortfolio(false)}
        onReset={handleReset}
      />
    );
  }

  return (
    <UploadZone
      parseStep={parseStep}
      error={error}
      selectedFileName={selectedFileName}
      onFileSelected={handleFileSelected}
      onClearError={() => setError(null)}
      onViewSample={handleViewSample}
    />
  );
}
