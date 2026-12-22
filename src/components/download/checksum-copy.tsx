"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { formatShortChecksum } from "@/lib/utils";

interface ChecksumCopyProps {
  sha256: string | null;
}

export function ChecksumCopy({ sha256 }: ChecksumCopyProps) {
  const [copied, setCopied] = React.useState(false);

  if (!sha256) {
    return (
      <span className="text-xs text-[#78695F]">
        Tidak tercantum pada metadata aset
      </span>
    );
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API tidak tersedia
    }
  };

  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border border-[#E9DED1] bg-[#FFFCF7] px-2.5 py-1.5">
      <code
        title={sha256}
        className="truncate font-mono text-[11px] text-[#542A18]"
      >
        {formatShortChecksum(sha256)}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Checksum SHA-256 disalin" : "Salin checksum SHA-256"}
        className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-[#87451F] transition-[transform,background-color] duration-150 hover:bg-[#FFF0D8] active:scale-95 cursor-pointer"
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center gap-1 text-[#542A18]"
            >
              <Check className="size-3" aria-hidden="true" />
              <span>Disalin</span>
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center gap-1"
            >
              <Copy className="size-3" aria-hidden="true" />
              <span>Salin</span>
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}
