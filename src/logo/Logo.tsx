import * as React from "react";
import { cn } from "../utils/cn";
import {
  MarkPathsDark,
  MarkPathsLight,
  MarkPathsMono,
  MarkPathsSmall,
} from "./marks";

export type LogoVariant = "mark" | "wordmark" | "lockup";
export type LogoAppearance = "color" | "mono" | "white" | "violet";
export type LogoTone = "light" | "dark" | "auto";

export interface LogoProps extends React.SVGAttributes<SVGSVGElement> {
  variant?: LogoVariant;
  appearance?: LogoAppearance;
  tone?: LogoTone;
  /** Prefer small mark under 48px */
  size?: number | string;
  title?: string;
}

function useResolvedTone(tone: LogoTone): "light" | "dark" {
  const [resolved, setResolved] = React.useState<"light" | "dark">(
    tone === "dark" ? "dark" : "light",
  );
  React.useEffect(() => {
    if (tone !== "auto") {
      setResolved(tone);
      return;
    }
    const root = document.documentElement;
    const read = () => {
      const attr = root.getAttribute("data-ianthina-theme");
      if (attr === "dark" || attr === "light") {
        setResolved(attr);
        return;
      }
      setResolved(
        window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light",
      );
    };
    read();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", read);
    const observer = new MutationObserver(read);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-ianthina-theme", "class"],
    });
    return () => {
      mq.removeEventListener("change", read);
      observer.disconnect();
    };
  }, [tone]);
  return resolved;
}

export function Logo({
  variant = "mark",
  appearance = "color",
  tone = "auto",
  size = 32,
  className,
  title = "Ianthina Labs",
  ...props
}: LogoProps) {
  const resolvedTone = useResolvedTone(tone);
  const numeric =
    typeof size === "number" ? size : Number.parseInt(String(size), 10) || 32;
  const useSmall = numeric > 0 && numeric < 48;

  if (variant === "wordmark") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 860 120"
        width={typeof size === "number" ? size * 3.4 : size}
        height={size}
        role="img"
        aria-label={title}
        className={cn("ia-logo", className)}
        {...props}
      >
        <title>{title}</title>
        <text
          x="0"
          y="82"
          fontFamily="Outfit, ui-sans-serif, system-ui, sans-serif"
          fontWeight={560}
          fontSize="72"
          letterSpacing="-0.012em"
          fill={
            appearance === "white"
              ? "#FFFFFF"
              : appearance === "violet"
                ? "#5B3CE2"
                : resolvedTone === "dark"
                  ? "#F7F5FC"
                  : "#16122A"
          }
        >
          Ianthina
        </text>
        <text
          x="390"
          y="82"
          fontFamily="Outfit, ui-sans-serif, system-ui, sans-serif"
          fontWeight={400}
          fontSize="72"
          letterSpacing="-0.004em"
          fill={
            appearance === "white"
              ? "#FFFFFF"
              : appearance === "violet"
                ? "#5B3CE2"
                : resolvedTone === "dark"
                  ? "#A892FF"
                  : "#6C4CF1"
          }
        >
          Labs
        </text>
      </svg>
    );
  }

  if (variant === "lockup") {
    const markSize = typeof size === "number" ? size : 32;
    return (
      <span
        className={cn("ia-logo-lockup", className)}
        style={{ display: "inline-flex", alignItems: "center", gap: markSize * 0.28 }}
        role="img"
        aria-label={title}
      >
        <Logo
          variant="mark"
          appearance={appearance}
          tone={resolvedTone}
          size={markSize}
          title=""
          aria-hidden
        />
        <Logo
          variant="wordmark"
          appearance={appearance}
          tone={resolvedTone}
          size={markSize * 0.72}
          title=""
          aria-hidden
        />
      </span>
    );
  }

  const monoFill =
    appearance === "white"
      ? "#FFFFFF"
      : appearance === "violet"
        ? "#5B3CE2"
        : "currentColor";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      role="img"
      aria-label={title}
      className={cn("ia-logo", className)}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {appearance === "mono" || appearance === "white" || appearance === "violet" ? (
        useSmall ? (
          <MarkPathsSmall chamber={monoFill} core={monoFill} />
        ) : (
          <MarkPathsMono fill={monoFill} />
        )
      ) : useSmall ? (
        <MarkPathsSmall
          chamber={resolvedTone === "dark" ? "#B7A4FF" : "#7B4EFF"}
          core={resolvedTone === "dark" ? "#5B3CE2" : "#3A27A8"}
        />
      ) : resolvedTone === "dark" ? (
        <MarkPathsDark />
      ) : (
        <MarkPathsLight />
      )}
    </svg>
  );
}
