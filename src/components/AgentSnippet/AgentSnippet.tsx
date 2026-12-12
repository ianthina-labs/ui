import * as React from "react";
import { cn } from "../../utils/cn";

export interface AgentSnippetProps {
  title?: string;
  language?: "mcp" | "json" | "bash";
  code: string;
  className?: string;
}

export function AgentSnippet({
  title = "Agent twin",
  language = "json",
  code,
  className,
}: AgentSnippetProps) {
  const [copied, setCopied] = React.useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className={cn("ia-snippet", className)}>
      <div className="ia-snippet-bar">
        <div className="ia-snippet-meta">
          <span className="ia-snippet-title">{title}</span>
          <span className="ia-snippet-lang ia-mono">{language}</span>
        </div>
        <button
          type="button"
          className="ia-snippet-copy"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy snippet"}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="ia-snippet-pre">
        <code className={cn("ia-snippet-code", "ia-mono", `language-${language}`)}>{code}</code>
      </pre>
    </div>
  );
}
