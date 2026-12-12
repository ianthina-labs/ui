import * as React from "react";
import { cn } from "../../utils/cn";
import { navigation, footerNav, type NavItem } from "../../navigation/products";

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate?: (href: string) => void;
}

type Entry = { group: string; item: NavItem };

function flatten(): Entry[] {
  const out: Entry[] = [];
  for (const g of navigation) {
    for (const item of g.items) out.push({ group: g.label, item });
  }
  for (const item of footerNav) out.push({ group: "System", item });
  return out;
}

export function CommandPalette({ open, onOpenChange, onNavigate }: CommandPaletteProps) {
  const [q, setQ] = React.useState("");
  const [active, setActive] = React.useState(0);
  const entries = React.useMemo(() => {
    const all = flatten();
    const query = q.trim().toLowerCase();
    if (!query) return all;
    return all.filter(
      (e) =>
        e.item.label.toLowerCase().includes(query) ||
        e.group.toLowerCase().includes(query) ||
        e.item.href.toLowerCase().includes(query),
    );
  }, [q]);

  React.useEffect(() => {
    if (!open) {
      setQ("");
      setActive(0);
    }
  }, [open]);

  React.useEffect(() => {
    setActive(0);
  }, [q]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape" && open) onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  function go(href: string) {
    onNavigate?.(href);
    onOpenChange(false);
  }

  return (
    <div className="ia-command-root" role="dialog" aria-modal="true" aria-label="Command palette">
      <button type="button" className="ia-overlay" aria-label="Close" onClick={() => onOpenChange(false)} />
      <div className="ia-command">
        <div className="ia-command-input-wrap">
          <span className="ia-meta">⌘K</span>
          <input
            ref={(el) => {
              el?.focus();
            }}
            className="ia-command-input"
            placeholder="Jump to…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((i) => Math.min(i + 1, Math.max(entries.length - 1, 0)));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((i) => Math.max(i - 1, 0));
              } else if (e.key === "Enter" && entries[active]) {
                go(entries[active].item.href);
              }
            }}
          />
        </div>
        <ul className="ia-command-list">
          {entries.length === 0 ? (
            <li className="ia-command-empty">No matches</li>
          ) : (
            entries.map((e, i) => (
              <li key={`${e.group}-${e.item.id}`}>
                <button
                  type="button"
                  className={cn("ia-command-item", i === active && "ia-command-item--active")}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(e.item.href)}
                >
                  <span>{e.item.label}</span>
                  <span className="ia-command-meta">
                    {e.group}
                    <span className="ia-mono"> {e.item.href}</span>
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
