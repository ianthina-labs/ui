import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../utils/cn";
import { LiveShell } from "../LiveShell";
import { ChamberMeter } from "../ChamberMeter";
import { ToolTrace, type ToolStep } from "../ToolTrace";
import { Button } from "../Button";

export interface AgentMessage {
  id: string;
  role: "user" | "agent" | "system";
  content: string;
  streaming?: boolean;
}

export interface AgentDockProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  messages?: AgentMessage[];
  reasoningSummary?: string;
  steps?: ToolStep[];
  progress?: number;
  children?: React.ReactNode;
  className?: string;
  footer?: React.ReactNode;
}

export function AgentDock({
  open = true,
  onOpenChange,
  title = "Agent",
  messages = [],
  reasoningSummary,
  steps,
  progress,
  children,
  className,
  footer,
}: AgentDockProps) {
  const scrollerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !open) return;
    // Keep the panel in document flow: only nudge down when the user is
    // already near the bottom, so Reasoning/ToolTrace are never covered.
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    if (distanceFromBottom < 96) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, reasoningSummary, open]);

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.aside
          key="dock"
          className={cn("ia-agent-dock", className)}
          initial={{ x: 24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 24, opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
          aria-label={title}
        >
          <header className="ia-agent-dock-header">
            <div className="ia-agent-dock-identity">
              <div className="ia-agent-dock-avatar" aria-hidden>
                <LiveShell
                  size={28}
                  progress={progress ?? 0.55}
                  state={progress != null && progress >= 1 ? "success" : reasoningSummary ? "thinking" : "idle"}
                />
              </div>
              <div className="ia-agent-dock-titles">
                <span className="ia-agent-dock-title">{title}</span>
                {progress != null ? (
                  <span className="ia-agent-dock-progress-label">
                    {Math.round(Math.max(0, Math.min(1, progress)) * 100)}%
                  </span>
                ) : null}
              </div>
            </div>
            <div className="ia-agent-dock-header-actions">
              {progress != null ? (
                <ChamberMeter
                  value={progress}
                  size={28}
                  chambers={8}
                  label="Agent progress"
                  className="ia-agent-dock-meter"
                />
              ) : null}
              {onOpenChange ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="ia-agent-dock-close"
                  aria-label="Close agent dock"
                  onClick={() => onOpenChange(false)}
                >
                  Close
                </Button>
              ) : null}
            </div>
          </header>

          <div ref={scrollerRef} className="ia-agent-dock-scroll">
            {reasoningSummary ? (
              <div className="ia-agent-dock-reasoning" aria-live="polite">
                <span className="ia-agent-dock-reasoning-label">Reasoning</span>
                <p className="ia-agent-dock-reasoning-text">{reasoningSummary}</p>
              </div>
            ) : null}

            {messages.length > 0 ? (
              <ul className="ia-agent-dock-messages" aria-label="Messages">
                {messages.map((msg) => (
                  <li
                    key={msg.id}
                    className={cn(
                      "ia-agent-dock-message",
                      `ia-agent-dock-message--${msg.role}`,
                      msg.streaming && "ia-agent-dock-message--streaming",
                    )}
                  >
                    <span className="ia-agent-dock-message-role">{msg.role}</span>
                    <p className="ia-agent-dock-message-content">
                      {msg.content}
                      {msg.streaming ? (
                        <span className="ia-agent-dock-cursor" aria-hidden />
                      ) : null}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}

            {steps && steps.length > 0 ? (
              <div className="ia-agent-dock-trace">
                <ToolTrace steps={steps} />
              </div>
            ) : null}

            {children ? <div className="ia-agent-dock-children">{children}</div> : null}
          </div>

          {footer ? <footer className="ia-agent-dock-footer">{footer}</footer> : null}
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
