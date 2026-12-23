"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-start justify-center px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary-foreground">
        RUNTIME ERROR
      </p>
      <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground">
        Something went wrong.
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        {error.message || "An unexpected error occurred while rendering this view."}
      </p>
      <Button
        type="button"
        onClick={reset}
        className="mt-6 rounded-sm bg-primary font-mono text-xs uppercase tracking-[0.14em] text-primary-foreground"
      >
        Try again
      </Button>
    </main>
  );
}