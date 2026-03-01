import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        backgroundColor: "var(--background)",
      }}
    >
      <div
        style={{
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          backgroundColor: "var(--neutral-200)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "24px",
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--neutral-500)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
      <h1
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "2rem",
          fontWeight: 600,
          lineHeight: 1.3,
          letterSpacing: "-0.02em",
          color: "var(--foreground)",
          margin: 0,
          marginBottom: "12px",
          textAlign: "center",
        }}
      >
        Page Not Found
      </h1>
      <p
        style={{
          fontSize: "1rem",
          lineHeight: 1.6,
          color: "var(--neutral-500)",
          margin: 0,
          marginBottom: "24px",
          maxWidth: "720px",
          textAlign: "center",
        }}
      >
        The page you are looking for does not exist.
      </p>
      <Link href="/" style={{ textDecoration: "none" }}>
        <Button variant="primary">Go to Dashboard</Button>
      </Link>
    </div>
  );
}
