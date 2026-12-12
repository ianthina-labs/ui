import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "../../utils/cn";

export interface BottomSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Optional sheet title (visually hidden if omitted — still provide via children). */
  title?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  /** Theme for portal root (inherits from nearest `.ia-root` when omitted). */
  theme?: "light" | "dark";
}

/**
 * Full-width bottom sheet with drag handle and overlay.
 * Portal root carries `ia-root` + theme so font/token CSS apply outside HubShell.
 */
export function BottomSheet({
  open,
  onOpenChange,
  title,
  children,
  footer,
  className,
  theme,
}: BottomSheetProps) {
  const [resolvedTheme, setResolvedTheme] = React.useState<"light" | "dark">(theme ?? "dark");

  React.useEffect(() => {
    if (theme) {
      setResolvedTheme(theme);
      return;
    }
    const root = document.querySelector(".ia-root[data-ianthina-theme]");
    const attr = root?.getAttribute("data-ianthina-theme");
    if (attr === "light" || attr === "dark") setResolvedTheme(attr);
  }, [theme, open]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="ia-bottom-sheet-overlay" />
        <DialogPrimitive.Content
          className={cn(
            "ia-root",
            "ia-bottom-sheet",
            className,
          )}
          data-ianthina-theme={resolvedTheme}
          aria-describedby={undefined}
        >
          <div className="ia-bottom-sheet-handle" aria-hidden />
          {title ? (
            <DialogPrimitive.Title className="ia-bottom-sheet-title">
              {title}
            </DialogPrimitive.Title>
          ) : (
            <DialogPrimitive.Title className="ia-sr-only">Sheet</DialogPrimitive.Title>
          )}
          <div className="ia-bottom-sheet-content">{children}</div>
          {footer ? <div className="ia-bottom-sheet-footer">{footer}</div> : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
