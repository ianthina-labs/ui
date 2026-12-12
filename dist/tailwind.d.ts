/**
 * Tailwind v4-friendly theme map. Import tokens via CSS (`@ianthina/ui/styles.css`)
 * and optionally spread this object into your own `@theme` / config helpers.
 */
declare const ianthinaTailwindTheme: {
    readonly colors: {
        readonly "ia-primary": "#7B4EFF";
        readonly "ia-monad": "#836EF9";
        readonly "ia-deep": "#5B3CE2";
        readonly "ia-mid": "#6C4CF1";
        readonly "ia-lilac": "#A892FF";
        readonly "ia-facet": "#B7A4FF";
        readonly "ia-core": "#3A27A8";
        readonly "ia-off-white": "#F7F5FC";
        readonly "ia-near-black": "#110E1C";
        readonly "ia-ink": "#16122A";
        readonly "ia-bg": "var(--ia-bg)";
        readonly "ia-bg-elevated": "var(--ia-bg-elevated)";
        readonly "ia-bg-sunken": "var(--ia-bg-sunken)";
        readonly "ia-fg": "var(--ia-fg)";
        readonly "ia-fg-secondary": "var(--ia-fg-secondary)";
        readonly "ia-fg-tertiary": "var(--ia-fg-tertiary)";
        readonly "ia-border": "var(--ia-border)";
        readonly "ia-accent": "var(--ia-accent)";
        readonly "ia-success": "var(--ia-success)";
        readonly "ia-warning": "var(--ia-warning)";
        readonly "ia-danger": "var(--ia-danger)";
        readonly "ia-info": "var(--ia-info)";
    };
    readonly fontFamily: {
        readonly display: "\"Outfit\", \"Inter\", system-ui, sans-serif";
        readonly ui: "\"Inter\", system-ui, sans-serif";
        readonly mono: "\"Geist Mono\", \"JetBrains Mono\", ui-monospace, \"SF Mono\", Menlo, Consolas, monospace";
    };
    readonly fontSize: {
        readonly 12: "0.75rem";
        readonly 13: "0.8125rem";
        readonly 14: "0.875rem";
        readonly 16: "1rem";
        readonly 20: "1.25rem";
        readonly 28: "1.75rem";
        readonly 40: "2.5rem";
        readonly 56: "3.5rem";
    };
    readonly borderRadius: {
        readonly none: "0px";
        readonly control: "2px";
        readonly panel: "0px";
        readonly pill: "999px";
    };
    readonly spacing: {
        readonly 1: "0.25rem";
        readonly 2: "0.5rem";
        readonly 3: "0.75rem";
        readonly 4: "1rem";
        readonly 5: "1.25rem";
        readonly 6: "1.5rem";
        readonly 8: "2rem";
        readonly 10: "2.5rem";
        readonly 12: "3rem";
    };
    readonly zIndex: {
        readonly base: 0;
        readonly sticky: 100;
        readonly nav: 140;
        readonly dropdown: 200;
        readonly popover: 300;
        readonly sheet: 400;
        readonly modal: 500;
        readonly toast: 600;
        readonly tooltip: 700;
        readonly command: 800;
    };
    readonly boxShadow: {
        readonly "ia-sm": "var(--ia-shadow-sm)";
        readonly "ia-md": "var(--ia-shadow-md)";
        readonly "ia-lg": "var(--ia-shadow-lg)";
        readonly "ia-sheet": "var(--ia-shadow-sheet)";
    };
    readonly backdropBlur: {
        readonly "ia-sm": "var(--ia-blur-sm)";
        readonly "ia-md": "var(--ia-blur-md)";
        readonly "ia-lg": "var(--ia-blur-lg)";
        readonly "ia-xl": "var(--ia-blur-xl)";
    };
    readonly transitionTimingFunction: {
        readonly "ia-out": "var(--ia-ease-out)";
        readonly "ia-in-out": "var(--ia-ease-in-out)";
    };
    readonly transitionDuration: {
        readonly "ia-fast": "var(--ia-duration-fast)";
        readonly "ia-normal": "var(--ia-duration-normal)";
        readonly "ia-slow": "var(--ia-duration-slow)";
    };
};
/** @deprecated Prefer `ianthinaTailwindTheme` with Tailwind v4 CSS-first config. */
declare const ianthinaTailwindPreset: {
    readonly theme: {
        readonly extend: {
            readonly colors: {
                readonly "ia-primary": "#7B4EFF";
                readonly "ia-monad": "#836EF9";
                readonly "ia-deep": "#5B3CE2";
                readonly "ia-mid": "#6C4CF1";
                readonly "ia-lilac": "#A892FF";
                readonly "ia-facet": "#B7A4FF";
                readonly "ia-core": "#3A27A8";
                readonly "ia-off-white": "#F7F5FC";
                readonly "ia-near-black": "#110E1C";
                readonly "ia-ink": "#16122A";
                readonly "ia-bg": "var(--ia-bg)";
                readonly "ia-bg-elevated": "var(--ia-bg-elevated)";
                readonly "ia-bg-sunken": "var(--ia-bg-sunken)";
                readonly "ia-fg": "var(--ia-fg)";
                readonly "ia-fg-secondary": "var(--ia-fg-secondary)";
                readonly "ia-fg-tertiary": "var(--ia-fg-tertiary)";
                readonly "ia-border": "var(--ia-border)";
                readonly "ia-accent": "var(--ia-accent)";
                readonly "ia-success": "var(--ia-success)";
                readonly "ia-warning": "var(--ia-warning)";
                readonly "ia-danger": "var(--ia-danger)";
                readonly "ia-info": "var(--ia-info)";
            };
            readonly fontFamily: {
                readonly display: "\"Outfit\", \"Inter\", system-ui, sans-serif";
                readonly ui: "\"Inter\", system-ui, sans-serif";
                readonly mono: "\"Geist Mono\", \"JetBrains Mono\", ui-monospace, \"SF Mono\", Menlo, Consolas, monospace";
            };
            readonly fontSize: {
                readonly 12: "0.75rem";
                readonly 13: "0.8125rem";
                readonly 14: "0.875rem";
                readonly 16: "1rem";
                readonly 20: "1.25rem";
                readonly 28: "1.75rem";
                readonly 40: "2.5rem";
                readonly 56: "3.5rem";
            };
            readonly borderRadius: {
                readonly none: "0px";
                readonly control: "2px";
                readonly panel: "0px";
                readonly pill: "999px";
            };
            readonly spacing: {
                readonly 1: "0.25rem";
                readonly 2: "0.5rem";
                readonly 3: "0.75rem";
                readonly 4: "1rem";
                readonly 5: "1.25rem";
                readonly 6: "1.5rem";
                readonly 8: "2rem";
                readonly 10: "2.5rem";
                readonly 12: "3rem";
            };
            readonly zIndex: {
                readonly base: 0;
                readonly sticky: 100;
                readonly nav: 140;
                readonly dropdown: 200;
                readonly popover: 300;
                readonly sheet: 400;
                readonly modal: 500;
                readonly toast: 600;
                readonly tooltip: 700;
                readonly command: 800;
            };
            readonly boxShadow: {
                readonly "ia-sm": "var(--ia-shadow-sm)";
                readonly "ia-md": "var(--ia-shadow-md)";
                readonly "ia-lg": "var(--ia-shadow-lg)";
                readonly "ia-sheet": "var(--ia-shadow-sheet)";
            };
            readonly backdropBlur: {
                readonly "ia-sm": "var(--ia-blur-sm)";
                readonly "ia-md": "var(--ia-blur-md)";
                readonly "ia-lg": "var(--ia-blur-lg)";
                readonly "ia-xl": "var(--ia-blur-xl)";
            };
            readonly transitionTimingFunction: {
                readonly "ia-out": "var(--ia-ease-out)";
                readonly "ia-in-out": "var(--ia-ease-in-out)";
            };
            readonly transitionDuration: {
                readonly "ia-fast": "var(--ia-duration-fast)";
                readonly "ia-normal": "var(--ia-duration-normal)";
                readonly "ia-slow": "var(--ia-duration-slow)";
            };
        };
    };
};

export { ianthinaTailwindPreset as default, ianthinaTailwindPreset, ianthinaTailwindTheme };
