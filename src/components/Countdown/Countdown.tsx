import * as React from "react";
import { cn } from "../../utils/cn";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export interface CountdownProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Absolute deadline */
  deadline: Date | number | string;
  label?: string;
  onComplete?: () => void;
}

export function Countdown({
  deadline,
  label,
  onComplete,
  className,
  ...props
}: CountdownProps) {
  const target = React.useMemo(() => new Date(deadline).getTime(), [deadline]);
  const [now, setNow] = React.useState(() => Date.now());

  React.useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const remaining = Math.max(0, target - now);
  React.useEffect(() => {
    if (remaining === 0) onComplete?.();
  }, [remaining, onComplete]);

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return (
    <div
      className={cn("ia-countdown", remaining === 0 && "ia-countdown--done", className)}
      role="timer"
      aria-live="polite"
      {...props}
    >
      {label ? <div className="ia-countdown-label">{label}</div> : null}
      <div className="ia-countdown-digits">
        {days > 0 ? (
          <>
            <span>{days}d</span>
            <span className="ia-countdown-sep">:</span>
          </>
        ) : null}
        <span>{pad(hours)}</span>
        <span className="ia-countdown-sep">:</span>
        <span>{pad(minutes)}</span>
        <span className="ia-countdown-sep">:</span>
        <span>{pad(seconds)}</span>
      </div>
    </div>
  );
}
