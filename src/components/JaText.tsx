import { Fragment } from "react";
import { Parser, jaModel } from "budoux";
import type { Lang } from "@/lib/i18n";

let cachedJaParser: Parser | null = null;
function getJaParser(): Parser {
  if (!cachedJaParser) {
    cachedJaParser = new Parser(jaModel);
  }
  return cachedJaParser;
}

/**
 * Splits Japanese text into semantic phrase chunks with <wbr> using Google's BudouX
 * Parser (lazy-initialized only when lang === "ja") so headings and cards never break
 * awkwardly mid-word, while non-Japanese locales pay zero parsing overhead.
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

  const chunks = getJaParser().parse(text);
  return (
    <span className={`ja-budoux${className ? ` ${className}` : ""}`}>
      {chunks.map((chunk: string, idx: number) => (
        <Fragment key={idx}>
          {idx > 0 && <wbr />}
          {chunk}
        </Fragment>
      ))}
    </span>
  );
}
