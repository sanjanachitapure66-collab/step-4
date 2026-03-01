"use client";

import React, { useEffect } from "react";
import { Job } from "@/data/jobs";
import { Button } from "./Button";
import { StatusBadge } from "./StatusBadge";

interface JobModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
  onApply: (url: string) => void;
}

export function JobModal({ job, isOpen, onClose, onApply }: JobModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !job) return null;

  const formatPostedTime = (days: number) => {
    if (days === 0) return "Today";
    if (days === 1) return "1 day ago";
    return `${days} days ago`;
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "24px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: "var(--neutral-100)",
          borderRadius: "var(--radius)",
          maxWidth: "600px",
          width: "100%",
          maxHeight: "90vh",
          overflow: "auto",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: "24px 24px 0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.5rem",
                fontWeight: 600,
                margin: 0,
                marginBottom: "4px",
                color: "var(--foreground)",
              }}
            >
              {job.title}
            </h2>
            <p
              style={{
                fontSize: "1.125rem",
                fontWeight: 500,
                color: "var(--neutral-600)",
                margin: 0,
              }}
            >
              {job.company}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              color: "var(--neutral-500)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-label="Close modal"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: "24px" }}>
          {/* Meta Info */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            <StatusBadge label={job.source} status="info" dot={false} />
            <span style={{ fontSize: "0.875rem", color: "var(--neutral-500)" }}>
              Posted {formatPostedTime(job.postedDaysAgo)}
            </span>
          </div>

          {/* Details Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "16px",
              marginBottom: "24px",
              padding: "16px",
              backgroundColor: "var(--background)",
              borderRadius: "var(--radius)",
            }}
          >
            <div>
              <p style={{ fontSize: "0.75rem", color: "var(--neutral-400)", margin: "0 0 4px" }}>Location</p>
              <p style={{ fontSize: "0.9375rem", color: "var(--foreground)", margin: 0 }}>{job.location}</p>
            </div>
            <div>
              <p style={{ fontSize: "0.75rem", color: "var(--neutral-400)", margin: "0 0 4px" }}>Mode</p>
              <p style={{ fontSize: "0.9375rem", color: "var(--foreground)", margin: 0 }}>{job.mode}</p>
            </div>
            <div>
              <p style={{ fontSize: "0.75rem", color: "var(--neutral-400)", margin: "0 0 4px" }}>Experience</p>
              <p style={{ fontSize: "0.9375rem", color: "var(--foreground)", margin: 0 }}>{job.experience} Yrs</p>
            </div>
            <div>
              <p style={{ fontSize: "0.75rem", color: "var(--neutral-400)", margin: "0 0 4px" }}>Salary</p>
              <p style={{ fontSize: "0.9375rem", color: "var(--foreground)", margin: 0 }}>{job.salaryRange}</p>
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: "24px" }}>
            <h3
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.125rem",
                fontWeight: 600,
                margin: "0 0 12px",
                color: "var(--foreground)",
              }}
            >
              Description
            </h3>
            <p
              style={{
                fontSize: "0.9375rem",
                lineHeight: 1.7,
                color: "var(--neutral-600)",
                margin: 0,
              }}
            >
              {job.description}
            </p>
          </div>

          {/* Skills */}
          <div style={{ marginBottom: "24px" }}>
            <h3
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.125rem",
                fontWeight: 600,
                margin: "0 0 12px",
                color: "var(--foreground)",
              }}
            >
              Required Skills
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  style={{
                    fontSize: "0.8125rem",
                    padding: "4px 12px",
                    backgroundColor: "var(--neutral-200)",
                    color: "var(--neutral-600)",
                    borderRadius: "var(--radius)",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Apply Button */}
          <Button variant="primary" size="lg" onClick={() => onApply(job.applyUrl)} style={{ width: "100%" }}>
            Apply Now
          </Button>
        </div>
      </div>
    </div>
  );
}
