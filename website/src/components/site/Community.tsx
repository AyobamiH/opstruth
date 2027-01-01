import { ArrowUpRight } from "lucide-react";
import { CommandBlock } from "./CommandBlock";

export function Community() {
  return (
    <section className="border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid min-w-0 gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end">
          <div className="min-w-0">
            <div className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
              Community testing
            </div>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-foreground md:text-3xl">
              Run OpsTruth on a real repository. Report false positives. Request a missing probe.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              OpsTruth is local, open, and inspectable. The probe catalogue grows with real
              operational pain — not with what sounds impressive on a homepage. It is for
              developers, founders, agencies, and teams who need to understand AI-assisted changes
              before touching production.
            </p>
          </div>

          <div className="min-w-0 space-y-3">
            <CommandBlock command="opstruth" />
            <CommandBlock command="opstruth --out evidence/opstruth.md" prompt="$" />
            <p className="font-mono text-xs text-muted-foreground">
              runs locally · writes one file · changes nothing
            </p>
          </div>
        </div>

        <div className="mt-10 grid min-w-0 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <section className="min-w-0 bg-surface p-5 sm:p-6">
            <h3 className="font-mono text-sm text-foreground">Start with the CLI</h3>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              Run OpsTruth first. It can surface proof gaps in repo structure, deployment
              assumptions, secret exposure risk, runtime inputs, and what still needs a human
              decision.
            </p>
            <a
              href="https://github.com/ayobamih/opstruth/issues"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
            >
              Report a public bug without sensitive details
            </a>
          </section>
          <section id="release-review" className="min-w-0 scroll-mt-24 bg-surface p-5 sm:p-6">
            <h3 className="font-mono text-sm text-foreground">Paid release or handover review</h3>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              The homepage loads. Does an enquiry reach your inbox? Choose one customer journey and
              the version you need to accept. Proof &amp; State can agree a scope with you and
              provide a review note showing what worked, what remains uncertain and the next check.
            </p>
            <a
              href="https://proofandstate.com/contact"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm underline underline-offset-4"
            >
              Read the review scope <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <p>
              <a
                href="mailto:hello@proofandstate.com?subject=OpsTruth%20-%20scoped%20software%20review&amp;body=Customer%20journey%3A%20%0D%0AVersion%3A%20%0D%0ADecision%20and%20deadline%3A%20%0D%0AWhere%20I%20found%20OpsTruth%20%28optional%29%3A%20"
                className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4"
              >
                Draft a private review enquiry
              </a>
            </p>
            <p className="text-sm text-muted-foreground">
              Opens your email app. You can also email hello@proofandstate.com with the subject
              ?OpsTruth - scoped software review?. Leave out credentials, private code and personal
              data.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
