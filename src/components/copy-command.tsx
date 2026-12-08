"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const RESET_AFTER_MS = 2200;

type CopyStatus = "idle" | "copied" | "failed";

type CopyCommandProps = {
  command: string;
  labels: { copy: string; copied: string; copyAria: string; copyFailed: string };
};

export function CopyCommand({ command, labels }: CopyCommandProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copy() {
    window.clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(command);
      setStatus("copied");
      resetTimer.current = window.setTimeout(() => setStatus("idle"), RESET_AFTER_MS);
    } catch {
      // Clipboard access can be denied (insecure context, browser setting): say so.
      setStatus("failed");
    }
  }

  const copied = status === "copied";

  return (
    <div>
      <div className="command">
        <code className="command-text">
          <span aria-hidden="true" className="command-prompt">
            $
          </span>
          {command}
        </code>
        <button
          type="button"
          className="key key--copy"
          aria-label={labels.copyAria}
          data-copied={copied || undefined}
          onClick={copy}
        >
          <span className="key-cap">
            {copied ? (
              <Check aria-hidden="true" className="size-4" />
            ) : (
              <Copy aria-hidden="true" className="size-4" />
            )}
            <span aria-hidden="true" className="copy-label">
              {copied ? labels.copied : labels.copy}
            </span>
          </span>
        </button>
      </div>
      <p role="status" className={status === "failed" ? "command-error" : "sr-only"}>
        {status === "copied" ? labels.copied : status === "failed" ? labels.copyFailed : ""}
      </p>
    </div>
  );
}
