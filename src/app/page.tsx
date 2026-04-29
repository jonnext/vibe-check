import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(60%_55%_at_50%_0%,color-mix(in_oklch,var(--foreground)_6%,transparent)_0%,transparent_70%)]"
      />

      <header className="flex items-center justify-between px-6 py-6 sm:px-10">
        <div className="flex items-center gap-2">
          <span
            aria-hidden
            className="bg-foreground text-background inline-flex h-7 w-7 items-center justify-center rounded-md text-[13px] font-semibold"
          >
            v
          </span>
          <span className="text-sm font-medium tracking-tight">Vibe Check</span>
        </div>
        <span className="border-border/80 text-muted-foreground rounded-full border px-3 py-1 text-xs font-medium">
          In development
        </span>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center px-6 pt-12 pb-24 sm:pt-20 sm:pb-32">
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
          <span className="border-border/80 bg-background/60 text-muted-foreground mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-wide uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Positioning tool for micro SaaS
          </span>

          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
            Does your landing page actually say what makes you different?
          </h1>

          <p className="text-muted-foreground mt-6 max-w-xl text-base leading-relaxed text-pretty sm:text-lg">
            Vibe Check is a positioning analysis tool for micro SaaS founders. Drop in your URL —
            get a report on whether your page communicates what sets you apart in your niche.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Button disabled className="h-11 gap-2 rounded-full px-6 text-sm">
              Join the waitlist
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <span className="text-muted-foreground text-xs">Lead capture lands next.</span>
          </div>
        </div>
      </section>

      <footer className="border-border/60 text-muted-foreground mt-auto flex flex-col items-center justify-between gap-2 border-t px-6 py-6 text-xs sm:flex-row sm:px-10">
        <span>© {new Date().getFullYear()} Vibe Check.</span>
        <span>Built in public.</span>
      </footer>
    </main>
  );
}
