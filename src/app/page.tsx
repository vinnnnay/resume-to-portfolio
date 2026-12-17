"use client";

import { useEffect, useState } from "react";
import { Portfolio } from "@/components/Portfolio";
import { UploadZone } from "@/components/UploadZone";
import { SAMPLE_PROFILE } from "@/lib/sample";
import type { Profile } from "@/lib/schema";

export default function Home() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isSample, setIsSample] = useState(false);
  const [loading, setLoading] = useState(false);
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

  async function handleFileSelected(file: File) {
    setLoading(true);
    setError(null);
    setSelectedFileName(file.name);

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const res = await fetch("/api/parse", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json().catch(() => null)) as {
        profile?: Profile;
        error?: string;
      } | null;

      if (!res.ok || !data?.profile) {
        setError(data?.error || "Could not parse this resume. Please try again.");
        return;
      }

      if (uploadedPdfUrl) {
        URL.revokeObjectURL(uploadedPdfUrl);
      }
      setUploadedPdfUrl(URL.createObjectURL(file));
      setProfile(data.profile);
      setIsSample(false);
    } catch {
      setError("Network error while uploading. Please try again.");
    } finally {
      setLoading(false);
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
  }

  function handleReset() {
    if (uploadedPdfUrl) {
      URL.revokeObjectURL(uploadedPdfUrl);
      setUploadedPdfUrl(null);
    }
    setProfile(null);
    setIsSample(false);
    setError(null);
    setSelectedFileName(null);
  }

  if (profile) {
    const resumeDownloadUrl = isSample ? "/sample-resume.pdf" : uploadedPdfUrl;
    const resumeDownloadName = selectedFileName || "resume.pdf";

    return (
      <Portfolio
        profile={profile}
        isSample={isSample}
        resumeDownloadUrl={resumeDownloadUrl}
        resumeDownloadName={resumeDownloadName}
        onReset={handleReset}
      />
    );
  }

  return (
    <UploadZone
      loading={loading}
      error={error}
      selectedFileName={selectedFileName}
      onFileSelected={handleFileSelected}
      onClearError={() => setError(null)}
      onViewSample={handleViewSample}
    />
  );
}
