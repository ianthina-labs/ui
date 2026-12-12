import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { cn } from "../../utils/cn";

export const ToastProvider = ToastPrimitive.Provider;
export const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Viewport ref={ref} className={cn("ia-toast-viewport", className)} {...props} />
));
ToastViewport.displayName = "ToastViewport";

export interface ToastProps
  extends React.ComponentPropsWithoutRef<typeof ToastPrimitive.Root> {
  title?: string;
  description?: React.ReactNode;
  tone?: "default" | "success" | "warning" | "danger" | "info";
  actionLabel?: string;
  onAction?: () => void;
}

export const Toast = React.forwardRef<
  React.ElementRef<typeof ToastPrimitive.Root>,
  ToastProps
>(({ className, title, description, tone = "default", actionLabel, onAction, ...props }, ref) => (
  <ToastPrimitive.Root
    ref={ref}
    className={cn("ia-toast", `ia-toast--${tone}`, className)}
    {...props}
  >
    <div className="ia-toast-body">
      {title ? <ToastPrimitive.Title className="ia-toast-title">{title}</ToastPrimitive.Title> : null}
      {description ? (
        <ToastPrimitive.Description className="ia-toast-description">
          {description}
        </ToastPrimitive.Description>
      ) : null}
    </div>
    {actionLabel ? (
      <ToastPrimitive.Action altText={actionLabel} asChild>
        <button type="button" className="ia-toast-action" onClick={onAction}>
          {actionLabel}
        </button>
      </ToastPrimitive.Action>
    ) : null}
    <ToastPrimitive.Close className="ia-toast-close" aria-label="Dismiss">
      ×
    </ToastPrimitive.Close>
  </ToastPrimitive.Root>
));
Toast.displayName = "Toast";

export function NotificationBanner({
  title,
  description,
  tone = "info",
  onDismiss,
  className,
  action,
}: {
  title: string;
  description?: React.ReactNode;
  tone?: "info" | "success" | "warning" | "danger";
  onDismiss?: () => void;
  className?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className={cn("ia-banner", `ia-banner--${tone}`, className)} role="status">
      <div className="ia-banner-body">
        <strong>{title}</strong>
        {description ? <div>{description}</div> : null}
      </div>
      {action}
      {onDismiss ? (
        <button type="button" className="ia-toast-close" onClick={onDismiss} aria-label="Dismiss">
          ×
        </button>
      ) : null}
    </div>
  );
}
