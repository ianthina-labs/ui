import * as React from "react";
import { cn } from "../utils/cn";

export type IanthinaTheme = "light" | "dark" | "system";

export interface ThemeProviderProps extends React.HTMLAttributes<HTMLDivElement> {
  theme?: IanthinaTheme;
  children?: React.ReactNode;
}

function resolveTheme(theme: IanthinaTheme): "light" | "dark" {
  if (theme === "light" || theme === "dark") return theme;
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({
  theme = "system",
  className,
  children,
  ...props
}: ThemeProviderProps) {
  const [resolved, setResolved] = React.useState<"light" | "dark">(() =>
    theme === "system" ? "light" : theme,
  );

  React.useEffect(() => {
    const apply = () => setResolved(resolveTheme(theme));
    apply();
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);

  return (
    <div
      className={cn("ia-root", className)}
      data-ianthina-theme={resolved}
      {...props}
    >
      {children}
    </div>
  );
}
