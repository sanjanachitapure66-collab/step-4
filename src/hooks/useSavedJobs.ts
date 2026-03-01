"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "job-notification-saved-jobs";

export function useSavedJobs() {
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSavedJobIds(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Failed to load saved jobs:", error);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever savedJobIds changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedJobIds));
      } catch (error) {
        console.error("Failed to save jobs:", error);
      }
    }
  }, [savedJobIds, isLoaded]);

  const toggleSaveJob = useCallback((jobId: string) => {
    setSavedJobIds((prev) => {
      if (prev.includes(jobId)) {
        return prev.filter((id) => id !== jobId);
      }
      return [...prev, jobId];
    });
  }, []);

  const isJobSaved = useCallback(
    (jobId: string) => savedJobIds.includes(jobId),
    [savedJobIds]
  );

  return {
    savedJobIds,
    toggleSaveJob,
    isJobSaved,
    isLoaded,
  };
}
