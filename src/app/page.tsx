"use client";

import { useState } from "react";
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
    setIsSample(true);
    setProfile(SAMPLE_PROFILE);
  }

  function handleReset() {
    setProfile(null);
    setIsSample(false);
    setError(null);
    setSelectedFileName(null);
  }

  if (profile) {
    return (
      <Portfolio
        profile={profile}
        isSample={isSample}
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
