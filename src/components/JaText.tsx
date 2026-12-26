import { Fragment } from "react";
import { Parser } from "budoux/module/parser";
import { model as jaModel } from "budoux/module/data/models/ja";
import type { Lang } from "@/lib/i18n";

let cachedJaParser: Parser | null = null;
function getJaParser(): Parser {
  if (!cachedJaParser) {
    cachedJaParser = new Parser(jaModel);
  }
  return cachedJaParser;
}

/**
 * Splits Japanese text into semantic phrase chunks with <wbr> using Google's pure-JS BudouX
 * Parser (zero linkedom/DOM overhead) so headings and cards never break awkwardly mid-word.
 * For non-Japanese locales, renders the text as-is with zero parsing cost.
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
      {chunks.map((chunk, idx) => (
        <Fragment key={idx}>
          {idx > 0 && <wbr />}
          {chunk}
        </Fragment>
      ))}
    </span>
  );
}
