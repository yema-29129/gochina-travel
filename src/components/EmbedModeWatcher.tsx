"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

/**
 * Detects `?embed=1` query parameter on the client to activate clean header/footer-free
 * iframe embed mode while keeping SSR HTML 100% intact for normal visitors and crawlers.
 */
export function EmbedModeWatcher() {
  const [isEmbed, setIsEmbed] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("embed") === "1") {
        document.documentElement.dataset.embed = "true";
        setIsEmbed(true);
      }
    } catch {}
  }, []);

  if (!isEmbed) return null;

  return (
    <div className="border-t border-slate-200 bg-white px-4 py-2.5 text-center text-xs text-slate-500">
      <a
        href={SITE.url}
        target="_blank"
        rel="noopener"
        className="font-semibold text-slate-700 underline underline-offset-2 hover:text-red-600"
      >
        Powered by GoChinaDesk.com
      </a>
    </div>
  );
}
