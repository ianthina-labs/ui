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
}

/**
 * Full-width bottom sheet with drag handle and overlay.
 * Built on Radix Dialog (same primitive stack as Sheet).
 * Slide animation is disabled when `prefers-reduced-motion: reduce`.
 */
export function BottomSheet({
  open,
  onOpenChange,
  title,
  children,
  footer,
  className,
}: BottomSheetProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="ia-bottom-sheet-overlay" />
        <DialogPrimitive.Content
          className={cn("ia-bottom-sheet", className)}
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
