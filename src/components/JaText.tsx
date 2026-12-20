import { Fragment } from "react";
import { loadDefaultJapaneseParser } from "budoux";
import type { Lang } from "@/lib/i18n";

const jaParser = loadDefaultJapaneseParser();

/**
 * Splits Japanese text into semantic phrase chunks with <wbr> using Google's BudouX
 * so headings, titles, badges and descriptions never break awkwardly mid-word.
 * For non-Japanese locales, renders the text as-is.
 */
export function JaText({
  text,
  lang,
  className,
}: {
  text: string;
  lang: Lang;
  className?: string;
}) {
  if (lang !== "ja" || !text) {
    return className ? <span className={className}>{text}</span> : <>{text}</>;
  }

  const chunks = jaParser.parse(text);
  return (
    <span className={`ja-budoux${className ? ` ${className}` : ""}`}>
      {chunks.map((chunk, idx) => (
        <Fragment key={idx}>
          {idx > 0 && <wbr />}
          {chunk}
        </Fragment>
      ))}
    </span>
  );
}
