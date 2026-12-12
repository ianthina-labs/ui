import * as React from "react";
import { cn } from "../../utils/cn";
import { Button } from "../Button";

export function ErrorState({
  title = "Request failed",
  description,
  onRetry,
  className,
}: {
  title?: string;
  description?: React.ReactNode;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div className={cn("ia-error-state", className)} role="alert">
      <p className="ia-error-state-title">{title}</p>
      {description ? <p className="ia-error-state-body">{description}</p> : null}
      {onRetry ? (
        <div>
          <Button size="sm" variant="secondary" onClick={onRetry}>
            Retry
          </Button>
        </div>
      ) : null}
    </div>
  );
}
