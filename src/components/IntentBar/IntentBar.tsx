import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../../utils/cn";
import { Button } from "../Button";

export type IntentEntityKind = "address" | "ens" | "agent" | "vault";

export interface IntentSuggestion {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

export interface IntentMention {
  id: string;
  kind: IntentEntityKind;
  label: string;
  value: string;
}

export interface IntentSlashCommand {
  id: string;
  label: string;
  description?: string;
}

export interface IntentBarProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  onSubmit?: (
    value: string,
    meta: { mentions: IntentMention[]; slash?: string },
  ) => void;
  suggestions?: IntentSuggestion[];
  mentions?: IntentMention[];
  slashCommands?: IntentSlashCommand[];
  streaming?: boolean;
  placeholder?: string;
  voiceEnabled?: boolean;
  onVoiceClick?: () => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  size?: "hero" | "compact";
}

type MenuMode = "slash" | "mention" | null;

function usePrefersReducedMotion(): boolean {
  const framerReduced = useReducedMotion();
  const [cssReduced, setCssReduced] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCssReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return Boolean(framerReduced || cssReduced);
}

function parseActiveToken(value: string): { mode: MenuMode; query: string; start: number } {
  const at = value.lastIndexOf("@");
  const slash = value.lastIndexOf("/");
  const lastSpace = Math.max(value.lastIndexOf(" "), value.lastIndexOf("\n"));

  if (slash > lastSpace && slash >= 0 && (at < 0 || slash > at)) {
    return { mode: "slash", query: value.slice(slash + 1), start: slash };
  }
  if (at > lastSpace && at >= 0) {
    return { mode: "mention", query: value.slice(at + 1), start: at };
  }
  // Bare slash command at start of input
  if (value.startsWith("/") && !value.includes(" ")) {
    return { mode: "slash", query: value.slice(1), start: 0 };
  }
  return { mode: null, query: "", start: -1 };
}

function MicIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <rect x="5.5" y="1.5" width="5" height="8" rx="2" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function IntentBar({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  onSubmit,
  suggestions = [],
  mentions = [],
  slashCommands = [],
  streaming = false,
  placeholder = "Describe an intent…",
  voiceEnabled = false,
  onVoiceClick,
  open,
  onOpenChange,
  className,
  size = "hero",
}: IntentBarProps) {
  const isControlled = valueProp !== undefined;
  const [internal, setInternal] = React.useState(defaultValue);
  const value = isControlled ? valueProp : internal;
  const reducedMotion = usePrefersReducedMotion();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const listId = React.useId();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [menuOpen, setMenuOpen] = React.useState(false);

  const setValue = React.useCallback(
    (next: string) => {
      if (!isControlled) setInternal(next);
      onValueChange?.(next);
    },
    [isControlled, onValueChange],
  );

  const token = React.useMemo(() => parseActiveToken(value), [value]);

  const filteredSlash = React.useMemo(() => {
    const q = token.query.toLowerCase();
    return slashCommands.filter(
      (c) =>
        !q ||
        c.label.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.description?.toLowerCase().includes(q),
    );
  }, [slashCommands, token.query]);

  const filteredMentions = React.useMemo(() => {
    const q = token.query.toLowerCase();
    return mentions.filter(
      (m) =>
        !q ||
        m.label.toLowerCase().includes(q) ||
        m.value.toLowerCase().includes(q) ||
        m.kind.toLowerCase().includes(q),
    );
  }, [mentions, token.query]);

  const menuMode: MenuMode =
    token.mode === "slash" && filteredSlash.length > 0
      ? "slash"
      : token.mode === "mention" && filteredMentions.length > 0
        ? "mention"
        : null;

  const menuItems =
    menuMode === "slash"
      ? filteredSlash.map((c) => ({
          id: c.id,
          label: c.label,
          description: c.description,
          kind: "slash" as const,
        }))
      : menuMode === "mention"
        ? filteredMentions.map((m) => ({
            id: m.id,
            label: m.label,
            description: `${m.kind} · ${m.value}`,
            kind: "mention" as const,
            mention: m,
          }))
        : [];

  const showMenu = menuOpen && menuMode !== null && menuItems.length > 0;

  React.useEffect(() => {
    setActiveIndex(0);
    setMenuOpen(menuMode !== null);
  }, [menuMode, value]);

  const closeMenus = React.useCallback(() => {
    setMenuOpen(false);
  }, []);

  const applySlash = React.useCallback(
    (cmd: IntentSlashCommand) => {
      const next = `/${cmd.label} `;
      setValue(next);
      closeMenus();
      inputRef.current?.focus();
    },
    [closeMenus, setValue],
  );

  const applyMention = React.useCallback(
    (mention: IntentMention) => {
      const before = value.slice(0, token.start);
      const next = `${before}@${mention.label} `;
      setValue(next);
      closeMenus();
      inputRef.current?.focus();
    },
    [closeMenus, setValue, token.start, value],
  );

  const collectMentionsInValue = React.useCallback((): IntentMention[] => {
    return mentions.filter(
      (m) => value.includes(`@${m.label}`) || value.includes(m.value),
    );
  }, [mentions, value]);

  const submit = React.useCallback(() => {
    const trimmed = value.trim();
    if (!trimmed || streaming) return;
    const slash =
      trimmed.startsWith("/") && !trimmed.slice(1).includes(" ")
        ? trimmed.slice(1)
        : trimmed.startsWith("/")
          ? trimmed.slice(1).split(/\s+/)[0]
          : undefined;
    onSubmit?.(trimmed, { mentions: collectMentionsInValue(), slash });
  }, [collectMentionsInValue, onSubmit, streaming, value]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      if (showMenu) {
        e.preventDefault();
        closeMenus();
        return;
      }
      if (open) {
        e.preventDefault();
        onOpenChange?.(false);
      }
      return;
    }

    if (showMenu) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, menuItems.length - 1));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        return;
      }
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        const item = menuItems[activeIndex];
        if (!item) return;
        if (item.kind === "slash") {
          const cmd = filteredSlash.find((c) => c.id === item.id);
          if (cmd) applySlash(cmd);
        } else if (item.kind === "mention" && "mention" in item && item.mention) {
          applyMention(item.mention);
        }
        return;
      }
      if (e.key === "Tab" && menuItems[activeIndex]) {
        e.preventDefault();
        const item = menuItems[activeIndex];
        if (item.kind === "slash") {
          const cmd = filteredSlash.find((c) => c.id === item.id);
          if (cmd) applySlash(cmd);
        } else if (item.kind === "mention" && "mention" in item && item.mention) {
          applyMention(item.mention);
        }
        return;
      }
    }

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const dialogMode = open !== undefined;
  const visible = !dialogMode || open;

  if (!visible) return null;

  const motionProps = reducedMotion
    ? { initial: false, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 4 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 2 },
        transition: { duration: 0.14 },
      };

  const bar = (
    <div
      className={cn(
        "ia-intent",
        `ia-intent--${size}`,
        streaming && "ia-intent--streaming",
        dialogMode && "ia-intent--dialog",
        className,
      )}
    >
      <div className="ia-intent-shell">
        <div className={cn("ia-intent-input-wrap", streaming && "ia-intent-input-wrap--streaming")}>
          <input
            ref={inputRef}
            className="ia-intent-input"
            role="combobox"
            aria-expanded={showMenu}
            aria-controls={showMenu ? listId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={
              showMenu && menuItems[activeIndex]
                ? `${listId}-opt-${menuItems[activeIndex].id}`
                : undefined
            }
            aria-haspopup="listbox"
            value={value}
            placeholder={placeholder}
            disabled={streaming}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            onFocus={() => {
              if (menuMode) setMenuOpen(true);
            }}
          />
          {voiceEnabled ? (
            <button
              type="button"
              className="ia-intent-mic"
              onClick={onVoiceClick}
              aria-label="Voice input"
              disabled={streaming}
            >
              <MicIcon />
            </button>
          ) : null}
          <Button
            type="button"
            size={size === "compact" ? "sm" : "md"}
            className="ia-intent-submit"
            onClick={submit}
            disabled={streaming || !value.trim()}
            loading={streaming}
          >
            Run
          </Button>
        </div>

        <AnimatePresence>
          {showMenu ? (
            <motion.ul
              key={menuMode}
              id={listId}
              role="listbox"
              aria-label={menuMode === "slash" ? "Slash commands" : "Mentions"}
              className="ia-intent-menu"
              {...motionProps}
            >
              {menuItems.map((item, i) => (
                <li key={item.id} role="presentation">
                  <button
                    type="button"
                    id={`${listId}-opt-${item.id}`}
                    role="option"
                    aria-selected={i === activeIndex}
                    className={cn(
                      "ia-intent-menu-item",
                      i === activeIndex && "ia-intent-menu-item--active",
                    )}
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => {
                      if (item.kind === "slash") {
                        const cmd = filteredSlash.find((c) => c.id === item.id);
                        if (cmd) applySlash(cmd);
                      } else if (item.kind === "mention" && "mention" in item && item.mention) {
                        applyMention(item.mention);
                      }
                    }}
                  >
                    <span className="ia-intent-menu-label">
                      {item.kind === "slash" ? `/${item.label}` : `@${item.label}`}
                    </span>
                    {item.description ? (
                      <span className="ia-intent-menu-desc">{item.description}</span>
                    ) : null}
                  </button>
                </li>
              ))}
            </motion.ul>
          ) : null}
        </AnimatePresence>
      </div>

      {suggestions.length > 0 ? (
        <div className="ia-intent-suggestions" aria-label="Suggestions">
          {suggestions.map((s) => (
            <button
              key={s.id}
              type="button"
              className="ia-intent-chip"
              disabled={streaming}
              title={s.description}
              onClick={() => {
                setValue(s.label);
                inputRef.current?.focus();
              }}
            >
              {s.icon ? <span className="ia-intent-chip-icon">{s.icon}</span> : null}
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      ) : null}

      {streaming ? (
        <div className="ia-intent-stream" role="status" aria-live="polite">
          <span className="ia-intent-stream-bar" aria-hidden />
          <span className="ia-sr-only">Streaming response</span>
        </div>
      ) : null}
    </div>
  );

  if (!dialogMode) return bar;

  return (
    <div
      className={cn(
        "ia-intent-root",
        className?.includes("ia-intent--sheet") && "ia-intent-root--sheet",
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Intent bar"
    >
      <button
        type="button"
        className="ia-overlay"
        aria-label="Close"
        onClick={() => onOpenChange?.(false)}
      />
      <div className="ia-intent-dialog-frame">{bar}</div>
    </div>
  );
}
