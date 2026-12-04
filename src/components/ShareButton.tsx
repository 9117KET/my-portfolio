import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

interface ShareButtonProps {
  title: string;
  url: string;
  description: string;
}

/**
 * Shares a post: the system share sheet where the browser has one, otherwise
 * the address is copied and "Link copied" is announced for two seconds.
 * A cancelled share sheet is not an error.
 */
export default function ShareButton({
  title,
  url,
  description,
}: ShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  // A pending "Link copied" timer must not fire after the button is gone.
  useEffect(() => () => clearTimeout(timer.current), []);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title, text: description, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Error sharing:", error);
      }
    }
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex min-h-11 items-center gap-2 rounded-control bg-accent px-3 py-2 text-on-accent transition-colors hover:bg-accent/90 sm:px-4"
        aria-label={`Share: ${title}`}
      >
        <Icon name="share" />
        <span className="hidden font-medium sm:inline">Share</span>
      </button>

      <div
        className="absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2"
        role="status"
        aria-live="polite"
      >
        {copied ? (
          <span className="flex items-center gap-1.5 whitespace-nowrap rounded-control border border-rule bg-surface px-3 py-1.5 text-[15px] text-ink">
            <Icon name="check" size={16} />
            Link copied
          </span>
        ) : null}
      </div>
    </div>
  );
}
