import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-start justify-center px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary-foreground">
        404 // NOT FOUND
      </p>
      <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground">
        Page not found.
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        The route you requested does not exist or was moved.
      </p>
      <Button
        asChild
        className="mt-6 rounded-sm bg-primary font-mono text-xs uppercase tracking-[0.14em] text-primary-foreground"
      >
        <Link href="/">Back to Pelbrix</Link>
      </Button>
    </main>
  );
}