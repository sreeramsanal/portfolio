"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { ResumeButton } from "@/components/ResumeButton";
import { PROFILE } from "@/data/profile";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback safely without blocking mailto interaction
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[#f2ede4]/[0.08] bg-void pt-24 pb-12 md:pt-32"
    >
      <div
        className="pointer-events-none absolute -bottom-56 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full border border-accent/14 opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-44 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full border border-accent-teal/14 opacity-65"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-3xl">
          <h2
            id="contact-heading"
            className="font-display-editorial text-[clamp(2.25rem,4.6vw,4.1rem)] font-semibold leading-[1.04] tracking-[-0.032em] text-ink [text-wrap:balance]"
          >
            Have an interesting idea? Let&apos;s build something meaningful.
          </h2>
          <p className="mt-5 max-w-[52ch] text-[16.5px] leading-relaxed text-ink-secondary">
            Available for conversations about React Native, React, TypeScript product
            engineering, and applied AI development.
          </p>
        </div>

        <div className="mt-12 grid gap-8 border-y border-[#f2ede4]/12 py-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[13px] font-medium text-ink-muted">Email</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-2 inline-flex items-center gap-2 text-[15.5px] font-medium text-ink transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-2 flex items-center gap-1.5 text-[12.5px] text-ink-secondary transition-colors hover:text-ink"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent-teal" aria-hidden="true" />
                  <span>Copied to clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy address</span>
                </>
              )}
            </button>
          </div>

          <div>
            <p className="text-[13px] font-medium text-ink-muted">LinkedIn</p>
            {PROFILE.linkedinUrl ? (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-[15.5px] font-medium text-ink transition-colors hover:text-accent"
              >
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <p className="mt-2 text-[14.5px] text-ink-secondary">
                <span className="rounded border border-dashed border-[#f2ede4]/25 px-2 py-0.5 font-mono text-[12.5px] text-ink-muted">
                  Add LinkedIn URL
                </span>
              </p>
            )}
          </div>

          <div>
            <p className="text-[13px] font-medium text-ink-muted">GitHub</p>
            {PROFILE.githubUrl ? (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-[15.5px] font-medium text-ink transition-colors hover:text-accent"
              >
                <span>View GitHub Profile</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <p className="mt-2 text-[14.5px] text-ink-secondary">
                <span className="rounded border border-dashed border-[#f2ede4]/25 px-2 py-0.5 font-mono text-[12.5px] text-ink-muted">
                  Add GitHub URL
                </span>
              </p>
            )}
          </div>

          <div className="flex flex-col items-start justify-center">
            <ResumeButton variant="solid" />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-[13.5px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}.</p>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-ink"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
