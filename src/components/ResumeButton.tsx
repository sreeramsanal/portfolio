"use client";

import { useState } from "react";
import { Check, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface ResumeButtonProps {
  variant?: "ghost" | "solid" | "text";
  label?: string;
  className?: string;
}

export function ResumeButton({
  variant = "ghost",
  label = "Download Resume",
  className = "",
}: ResumeButtonProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleClick = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  const styles = {
    solid:
      "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-3 text-sm font-medium text-void transition-transform duration-200 hover:scale-[1.02] hover:bg-[#faf6ef] active:scale-[0.98]",
    ghost:
      "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-[#f2ede4]/20 bg-[#f2ede4]/[0.04] px-6 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-[#c9a461]/55 hover:bg-[#f2ede4]/[0.08] active:scale-[0.98]",
    text:
      "inline-flex items-center gap-2 text-sm font-medium text-ink-secondary transition-colors duration-200 hover:text-ink",
  };

  return (
    <a
      href={PROFILE.resumePath}
      download="Sreeram_S_Resume.pdf"
      onClick={handleClick}
      className={`${styles[variant]} ${className}`}
    >
      {downloaded ? (
        <>
          <Check className="h-4 w-4 text-accent-teal" aria-hidden="true" />
          <span>Resume Downloading</span>
        </>
      ) : (
        <>
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </a>
  );
}
