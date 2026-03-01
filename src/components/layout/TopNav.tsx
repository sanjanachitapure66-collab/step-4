"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/saved", label: "Saved" },
  { href: "/digest", label: "Digest" },
  { href: "/settings", label: "Settings" },
  { href: "/proof", label: "Proof" },
];

export function TopNav() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/dashboard" && pathname === "/") return true;
    return pathname === href;
  };

  return (
    <nav
      style={{
        height: "64px",
        borderBottom: "1px solid var(--border)",
        backgroundColor: "var(--neutral-100)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 40px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo / App Name */}
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "1.125rem",
            fontWeight: 600,
            color: "var(--foreground)",
            textDecoration: "none",
            letterSpacing: "-0.01em",
          }}
        >
          Job Notification App
        </Link>

        {/* Desktop Navigation */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
          }}
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontSize: "0.9375rem",
                  fontWeight: 500,
                  color: active ? "var(--accent)" : "var(--neutral-600)",
                  textDecoration: "none",
                  paddingBottom: "4px",
                  borderBottom: active ? "2px solid var(--accent)" : "2px solid transparent",
                  transition: "color var(--transition-fast), border-color var(--transition-fast)",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            color: "var(--foreground)",
          }}
          aria-label="Toggle menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {mobileMenuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            display: "none",
            position: "absolute",
            top: "64px",
            left: 0,
            right: 0,
            backgroundColor: "var(--neutral-100)",
            borderBottom: "1px solid var(--border)",
            padding: "16px 40px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    fontSize: "1rem",
                    fontWeight: 500,
                    color: active ? "var(--accent)" : "var(--neutral-600)",
                    textDecoration: "none",
                    padding: "8px 0",
                    borderLeft: active ? "3px solid var(--accent)" : "3px solid transparent",
                    paddingLeft: "12px",
                    transition: "color var(--transition-fast), border-color var(--transition-fast)",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Responsive Styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          button[aria-label="Toggle menu"] {
            display: block !important;
          }
          nav > div > div {
            display: none !important;
          }
          nav > div {
            padding: 0 24px !important;
          }
          div[style*="display: none"][style*="position: absolute"] {
            display: block !important;
          }
        }
      `}</style>
    </nav>
  );
}
