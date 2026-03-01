"use client";

import React, { useState, useMemo } from "react";
import { jobs, Job } from "@/data/jobs";
import { JobCard, JobModal, FilterBar, FilterState, EmptyState } from "@/components/ui";
import { useSavedJobs } from "@/hooks/useSavedJobs";

export default function DashboardPage() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { savedJobIds, toggleSaveJob, isJobSaved } = useSavedJobs();

  const [filters, setFilters] = useState<FilterState>({
    keyword: "",
    location: "",
    mode: "",
    experience: "",
    source: "",
    sort: "latest",
  });

  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    // Keyword filter
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase();
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(keyword) ||
          job.company.toLowerCase().includes(keyword)
      );
    }

    // Location filter
    if (filters.location) {
      result = result.filter((job) => job.location === filters.location);
    }

    // Mode filter
    if (filters.mode) {
      result = result.filter((job) => job.mode === filters.mode);
    }

    // Experience filter
    if (filters.experience) {
      result = result.filter((job) => job.experience === filters.experience);
    }

    // Source filter
    if (filters.source) {
      result = result.filter((job) => job.source === filters.source);
    }

    // Sorting
    result.sort((a, b) => {
      switch (filters.sort) {
        case "latest":
          return a.postedDaysAgo - b.postedDaysAgo;
        case "oldest":
          return b.postedDaysAgo - a.postedDaysAgo;
        case "salary-high":
          // Simple heuristic: extract first number from salary range
          const getSalaryValue = (salary: string) => {
            const match = salary.match(/(\d+)/);
            return match ? parseInt(match[1]) : 0;
          };
          return getSalaryValue(b.salaryRange) - getSalaryValue(a.salaryRange);
        case "salary-low":
          const getSalaryValueLow = (salary: string) => {
            const match = salary.match(/(\d+)/);
            return match ? parseInt(match[1]) : 0;
          };
          return getSalaryValueLow(a.salaryRange) - getSalaryValueLow(b.salaryRange);
        default:
          return 0;
      }
    });

    return result;
  }, [filters]);

  const handleView = (job: Job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const handleSave = (jobId: string) => {
    toggleSaveJob(jobId);
  };

  const handleApply = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedJob(null);
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        backgroundColor: "var(--background)",
        padding: "40px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "2rem",
              fontWeight: 600,
              margin: 0,
              marginBottom: "8px",
              color: "var(--foreground)",
            }}
          >
            Dashboard
          </h1>
          <p
            style={{
              fontSize: "1rem",
              color: "var(--neutral-500)",
              margin: 0,
            }}
          >
            Browse {filteredJobs.length} job opportunities
          </p>
        </div>

        {/* Filter Bar */}
        <FilterBar filters={filters} onFilterChange={setFilters} />

        {/* Job Grid */}
        {filteredJobs.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
              gap: "24px",
            }}
          >
            {filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isSaved={isJobSaved(job.id)}
                onView={handleView}
                onSave={handleSave}
                onApply={handleApply}
              />
            ))}
          </div>
        ) : (
          <div
            style={{
              backgroundColor: "var(--neutral-100)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              padding: "64px 24px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontSize: "1.125rem",
                color: "var(--neutral-500)",
                margin: 0,
              }}
            >
              No jobs match your search.
            </p>
          </div>
        )}
      </div>

      {/* Job Modal */}
      <JobModal
        job={selectedJob}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onApply={handleApply}
      />
    </div>
  );
}
