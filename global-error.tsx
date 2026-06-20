"use client";

// Injected by Moonshift (the Night Shift). Top-level boundary: catches
// errors that escape the root layout, then reports them to the bug-fix agent.
import { useEffect } from "react";

const RUN_ID = "1781958650122-c661c6";
const TOKEN = "87ea56e72c4121853f5097fbd56f79e4";

function reportToMoonshift(error: Error & { digest?: string }) {
  if (typeof window === "undefined") return;
  try {
    fetch("https://moonshift.io/api/diagnose", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        runId: RUN_ID,
        token: TOKEN,
        deployUrl: window.location.origin,
        url: window.location.href,
        message: String((error && error.message) || error),
        stack: (error && error.stack) || null,
      }),
    }).catch(() => {});
  } catch {}
}

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportToMoonshift(error);
  }, [error]);

  return (
    <html>
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: 20, fontWeight: 600 }}>Something went wrong</h2>
        <p style={{ opacity: 0.7, maxWidth: 420 }}>
          An unexpected error occurred. You can try again.
        </p>
        <button
          onClick={() => reset()}
          style={{
            padding: "8px 16px",
            borderRadius: 8,
            border: "1px solid currentColor",
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
