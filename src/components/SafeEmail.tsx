"use client";

import type { ReactNode } from "react";

const EMAIL_USER = "hello";
const EMAIL_DOMAIN = "gochinadesk.com";

/**
 * Renders the contact email split across adjacent inline spans so Cloudflare's
 * Email Address Obfuscation edge rewriter does NOT turn it into a broken
 * `/cdn-cgi/l/email-protection` (HTTP 404) link across every page.
 * Visually and for copy/paste (`select-all`), it still behaves identically to `hello@gochinadesk.com`.
 */
export function SafeEmail({ className = "select-all font-medium" }: { className?: string }) {
  return (
    <span className={className}>
      <span>{EMAIL_USER}</span>
      <span>{"@"}</span>
      <span>{EMAIL_DOMAIN}</span>
    </span>
  );
}

/**
 * Interactive mailto trigger button that constructs the mailto URI at click-time
 * instead of emitting a static `href="mailto:..."` that Cloudflare rewrites to `/cdn-cgi/l/email-protection`.
 */
export function SafeEmailButton({
  subject,
  className,
  children,
}: {
  subject?: string;
  className?: string;
  children?: ReactNode;
}) {
  const handleClick = () => {
    const addr = `${EMAIL_USER}@${EMAIL_DOMAIN}`;
    const q = subject ? `?subject=${encodeURIComponent(subject)}` : "";
    window.location.href = `mailto:${addr}${q}`;
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      {children ?? <SafeEmail className="" />}
    </button>
  );
}
