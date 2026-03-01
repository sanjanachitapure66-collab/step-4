interface PlaceholderPageProps {
  title: string;
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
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
      <h1
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "2.5rem",
          fontWeight: 600,
          lineHeight: 1.3,
          letterSpacing: "-0.02em",
          color: "var(--foreground)",
          margin: 0,
          marginBottom: "16px",
          textAlign: "center",
        }}
      >
        {title}
      </h1>
      <p
        style={{
          fontSize: "1.125rem",
          lineHeight: 1.6,
          color: "var(--neutral-500)",
          margin: 0,
          maxWidth: "720px",
          textAlign: "center",
        }}
      >
        This section will be built in the next step.
      </p>
    </div>
  );
}
