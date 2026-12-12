import { ClassValue } from 'clsx';
import * as React from 'react';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { VariantProps } from 'class-variance-authority';
import * as Switch from '@radix-ui/react-switch';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as SliderPrimitive from '@radix-ui/react-slider';
import * as ProgressPrimitive from '@radix-ui/react-progress';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import * as ContextMenuPrimitive from '@radix-ui/react-context-menu';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import * as ToastPrimitive from '@radix-ui/react-toast';
import * as TabsPrimitive from '@radix-ui/react-tabs';
export { CHAMBER_SHADES, Chamber, FitTransform, PHI, Point, SHELL_DEVIATION_NOTES, SPIRAL_B, ShellGeometry, fitPoints, fittedChambers, fittedOuterWall, pointsToPath, pointsToPolygon, shellGeometry, shellGeometry40, shellGeometry60 } from './geometry/shell.js';
export { IanthinaRainbowKitTheme, ianthinaRainbowKitTheme, ianthinaRainbowKitThemeDark } from './theme/rainbowkit.js';
export { default as ianthinaTailwindPreset, ianthinaTailwindTheme } from './tailwind.js';

declare const colors: {
    readonly primary: "#7B4EFF";
    readonly monad: "#836EF9";
    readonly deep: "#5B3CE2";
    readonly mid: "#6C4CF1";
    readonly lilac: "#A892FF";
    readonly facet: "#B7A4FF";
    readonly core: "#3A27A8";
    readonly gradientStart: "#9A7BFF";
    readonly gradientMid: "#7B4EFF";
    readonly gradientEnd: "#4B2FC4";
    readonly offWhite: "#F7F5FC";
    readonly nearBlack: "#110E1C";
    readonly ink: "#16122A";
};
declare const lightTheme: {
    readonly bg: "#F7F5FC";
    readonly bgElevated: "#FFFFFF";
    readonly bgSunken: "#EFECF6";
    readonly fg: "#16122A";
    readonly fgSecondary: "#5C556B";
    readonly fgTertiary: "#7A738C";
    readonly border: "rgba(22, 18, 42, 0.12)";
    readonly accent: "#7B4EFF";
    readonly success: "#1B7F4E";
    readonly warning: "#9A6B12";
    readonly danger: "#C23B3B";
    readonly info: "#2F5FBF";
};
declare const darkTheme: {
    readonly bg: "#110E1C";
    readonly bgElevated: "#16122A";
    readonly bgSunken: "#0A0812";
    readonly fg: "#F7F5FC";
    readonly fgSecondary: "rgba(247, 245, 252, 0.7)";
    readonly fgTertiary: "rgba(247, 245, 252, 0.45)";
    readonly border: "rgba(247, 245, 252, 0.1)";
    readonly accent: "#8B6FFF";
    readonly success: "#3DCF8E";
    readonly warning: "#E0B34A";
    readonly danger: "#F07171";
    readonly info: "#6B9BFF";
};
declare const typography: {
    readonly fontDisplay: "\"Outfit\", \"Inter\", system-ui, sans-serif";
    readonly fontUi: "\"Inter\", system-ui, sans-serif";
    readonly fontMono: "\"Geist Mono\", \"JetBrains Mono\", ui-monospace, \"SF Mono\", Menlo, Consolas, monospace";
    readonly fontSchematic: "\"IBM Plex Sans\", \"Inter\", system-ui, sans-serif";
    readonly fontSchematicMono: "\"IBM Plex Mono\", ui-monospace, monospace";
    readonly fontEditorial: "\"Host Grotesk\", \"Space Grotesk\", system-ui, sans-serif";
    readonly scale: {
        readonly 12: "0.75rem";
        readonly 13: "0.8125rem";
        readonly 14: "0.875rem";
        readonly 16: "1rem";
        readonly 20: "1.25rem";
        readonly 28: "1.75rem";
        readonly 40: "2.5rem";
        readonly 56: "3.5rem";
    };
};
declare const radius: {
    readonly none: "0px";
    readonly control: "2px";
    readonly panel: "0px";
    readonly pill: "999px";
};
declare const spacing: {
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
declare const shadows: {
    readonly float: "var(--ia-shadow-float)";
};
declare const blur: {
    readonly none: "0px";
};
declare const motion: {
    readonly easeOut: "cubic-bezier(0.2, 0, 0, 1)";
    readonly linear: "linear";
    readonly duration: "120ms";
    readonly durationFast: "120ms";
    readonly durationSlow: "240ms";
    readonly durationMd: "160ms";
    readonly durationInstant: "90ms";
    readonly durationEmphatic: "220ms";
    readonly spring: {
        readonly stiffness: 420;
        readonly damping: 36;
        readonly mass: 0.8;
    };
};
declare const zIndex: {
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
/** Logo / app-icon only — never UI fills. */
declare const gradients: {
    readonly appIcon: "linear-gradient(135deg, #9A7BFF 0%, #7B4EFF 48%, #4B2FC4 100%)";
};
declare const tokens: {
    readonly colors: {
        readonly primary: "#7B4EFF";
        readonly monad: "#836EF9";
        readonly deep: "#5B3CE2";
        readonly mid: "#6C4CF1";
        readonly lilac: "#A892FF";
        readonly facet: "#B7A4FF";
        readonly core: "#3A27A8";
        readonly gradientStart: "#9A7BFF";
        readonly gradientMid: "#7B4EFF";
        readonly gradientEnd: "#4B2FC4";
        readonly offWhite: "#F7F5FC";
        readonly nearBlack: "#110E1C";
        readonly ink: "#16122A";
    };
    readonly neutral: {
        readonly 0: "#FFFFFF";
        readonly 50: "#F7F5FC";
        readonly 100: "#EFECF6";
        readonly 200: "#E2DEEC";
        readonly 300: "#CBC5D6";
        readonly 400: "#A59DB5";
        readonly 500: "#7A738C";
        readonly 600: "#5C556B";
        readonly 700: "#3F3A4C";
        readonly 800: "#16122A";
        readonly 900: "#110E1C";
        readonly 950: "#0A0812";
    };
    readonly violet: {
        readonly 50: "#F3EFFF";
        readonly 100: "#E5DBFF";
        readonly 200: "#C9B8FF";
        readonly 300: "#A892FF";
        readonly 400: "#8B6FFF";
        readonly 500: "#7B4EFF";
        readonly 600: "#6C4CF1";
        readonly 700: "#5B3CE2";
        readonly 800: "#4B2FC4";
        readonly 900: "#3A27A8";
        readonly 950: "#2A1A7A";
    };
    readonly lightTheme: {
        readonly bg: "#F7F5FC";
        readonly bgElevated: "#FFFFFF";
        readonly bgSunken: "#EFECF6";
        readonly fg: "#16122A";
        readonly fgSecondary: "#5C556B";
        readonly fgTertiary: "#7A738C";
        readonly border: "rgba(22, 18, 42, 0.12)";
        readonly accent: "#7B4EFF";
        readonly success: "#1B7F4E";
        readonly warning: "#9A6B12";
        readonly danger: "#C23B3B";
        readonly info: "#2F5FBF";
    };
    readonly darkTheme: {
        readonly bg: "#110E1C";
        readonly bgElevated: "#16122A";
        readonly bgSunken: "#0A0812";
        readonly fg: "#F7F5FC";
        readonly fgSecondary: "rgba(247, 245, 252, 0.7)";
        readonly fgTertiary: "rgba(247, 245, 252, 0.45)";
        readonly border: "rgba(247, 245, 252, 0.1)";
        readonly accent: "#8B6FFF";
        readonly success: "#3DCF8E";
        readonly warning: "#E0B34A";
        readonly danger: "#F07171";
        readonly info: "#6B9BFF";
    };
    readonly typography: {
        readonly fontDisplay: "\"Outfit\", \"Inter\", system-ui, sans-serif";
        readonly fontUi: "\"Inter\", system-ui, sans-serif";
        readonly fontMono: "\"Geist Mono\", \"JetBrains Mono\", ui-monospace, \"SF Mono\", Menlo, Consolas, monospace";
        readonly fontSchematic: "\"IBM Plex Sans\", \"Inter\", system-ui, sans-serif";
        readonly fontSchematicMono: "\"IBM Plex Mono\", ui-monospace, monospace";
        readonly fontEditorial: "\"Host Grotesk\", \"Space Grotesk\", system-ui, sans-serif";
        readonly scale: {
            readonly 12: "0.75rem";
            readonly 13: "0.8125rem";
            readonly 14: "0.875rem";
            readonly 16: "1rem";
            readonly 20: "1.25rem";
            readonly 28: "1.75rem";
            readonly 40: "2.5rem";
            readonly 56: "3.5rem";
        };
    };
    readonly radius: {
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
    readonly shadows: {
        readonly float: "var(--ia-shadow-float)";
    };
    readonly blur: {
        readonly none: "0px";
    };
    readonly motion: {
        readonly easeOut: "cubic-bezier(0.2, 0, 0, 1)";
        readonly linear: "linear";
        readonly duration: "120ms";
        readonly durationFast: "120ms";
        readonly durationSlow: "240ms";
        readonly durationMd: "160ms";
        readonly durationInstant: "90ms";
        readonly durationEmphatic: "220ms";
        readonly spring: {
            readonly stiffness: 420;
            readonly damping: 36;
            readonly mass: 0.8;
        };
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
    readonly gradients: {
        readonly appIcon: "linear-gradient(135deg, #9A7BFF 0%, #7B4EFF 48%, #4B2FC4 100%)";
    };
};
type IanthinaTokens = typeof tokens;
type IanthinaColor = keyof typeof colors;

declare function cn(...inputs: ClassValue[]): string;

type IanthinaTheme = "light" | "dark" | "system";
interface ThemeProviderProps extends React.HTMLAttributes<HTMLDivElement> {
    theme?: IanthinaTheme;
    children?: React.ReactNode;
}
declare function ThemeProvider({ theme, className, children, ...props }: ThemeProviderProps): React.JSX.Element;

type ProductStatus = "live" | "testnet" | "soon";
interface NavItem {
    id: string;
    label: string;
    href: string;
    description?: string;
}
interface NavGroup {
    id: string;
    label: string;
    href: string;
    description: string;
    status: ProductStatus;
    icon: "account" | "scan" | "vault" | "guard" | "migrate" | "sunset";
    items: NavItem[];
}
interface ProductInfo {
    id: string;
    name: string;
    path: string;
    description: string;
    status: ProductStatus;
    primitive: string;
    metric?: string;
}
declare const hubFacts: {
    readonly chainId: 10143;
    readonly chainName: "Monad Testnet";
    readonly mldsa: "ML-DSA-44";
    readonly fips: "FIPS 204";
    readonly mldsaPkBytes: 1312;
    readonly mldsaSigBytes: 2420;
    readonly hybrid: "ECDSA + ML-DSA-44";
};
declare const products: ProductInfo[];
declare const navigation: NavGroup[];
declare const footerNav: NavItem[];
declare function findNavByPath(pathname: string): {
    group?: NavGroup;
    item?: NavItem;
};

type LogoVariant = "mark" | "wordmark" | "lockup";
type LogoAppearance = "color" | "mono" | "white" | "violet";
type LogoTone = "light" | "dark" | "auto";
interface LogoProps extends React.SVGAttributes<SVGSVGElement> {
    variant?: LogoVariant;
    appearance?: LogoAppearance;
    tone?: LogoTone;
    /** Prefer small mark under 48px */
    size?: number | string;
    title?: string;
}
declare function Logo({ variant, appearance, tone, size, className, title, ...props }: LogoProps): React.JSX.Element;

declare const buttonVariants: (props?: ({
    variant?: "link" | "primary" | "secondary" | "ghost" | "destructive" | null | undefined;
    size?: "sm" | "md" | "lg" | "icon" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
    loading?: boolean;
}
declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement>>;

interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
    label?: string;
    hint?: string;
    error?: string;
    size?: "sm" | "md" | "lg";
    startAdornment?: React.ReactNode;
    endAdornment?: React.ReactNode;
}
declare const TextField: React.ForwardRefExoticComponent<TextFieldProps & React.RefAttributes<HTMLInputElement>>;

interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}
interface SelectProps {
    options: SelectOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    placeholder?: string;
    label?: string;
    disabled?: boolean;
    className?: string;
    id?: string;
}
declare function Select({ options, value, defaultValue, onValueChange, placeholder, label, disabled, className, id, }: SelectProps): React.JSX.Element;

interface ToggleProps extends React.ComponentPropsWithoutRef<typeof Switch.Root> {
    label?: string;
}
declare const Toggle: React.ForwardRefExoticComponent<ToggleProps & React.RefAttributes<HTMLButtonElement>>;

interface CheckboxProps extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
    label?: string;
}
declare const Checkbox: React.ForwardRefExoticComponent<CheckboxProps & React.RefAttributes<HTMLButtonElement>>;

interface SliderProps extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
    label?: string;
}
declare const Slider: React.ForwardRefExoticComponent<SliderProps & React.RefAttributes<HTMLSpanElement>>;

interface SegmentedOption<T extends string = string> {
    value: T;
    label: React.ReactNode;
    disabled?: boolean;
}
interface SegmentedControlProps<T extends string = string> {
    options: SegmentedOption<T>[];
    value: T;
    onChange: (value: T) => void;
    className?: string;
    size?: "sm" | "md";
    "aria-label"?: string;
}
declare function SegmentedControl<T extends string = string>({ options, value, onChange, className, size, "aria-label": ariaLabel, }: SegmentedControlProps<T>): React.JSX.Element;

declare const badgeVariants: (props?: ({
    tone?: "info" | "neutral" | "accent" | "success" | "warning" | "danger" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
}
declare function Badge({ className, tone, ...props }: BadgeProps): React.JSX.Element;

interface TooltipProps {
    content: React.ReactNode;
    children: React.ReactNode;
    side?: "top" | "right" | "bottom" | "left";
    delayDuration?: number;
    className?: string;
}
declare function Tooltip({ content, children, side, delayDuration, className, }: TooltipProps): React.JSX.Element;

interface ProgressProps extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
    label?: string;
}
declare const Progress: React.ForwardRefExoticComponent<ProgressProps & React.RefAttributes<HTMLDivElement>>;
declare function Spinner({ className, size, label, }: {
    className?: string;
    size?: "sm" | "md" | "lg";
    label?: string;
}): React.JSX.Element;

declare const Popover: React.FC<PopoverPrimitive.PopoverProps>;
declare const PopoverTrigger: React.ForwardRefExoticComponent<PopoverPrimitive.PopoverTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare const PopoverAnchor: React.ForwardRefExoticComponent<PopoverPrimitive.PopoverAnchorProps & React.RefAttributes<HTMLDivElement>>;
declare const PopoverContent: React.ForwardRefExoticComponent<Omit<PopoverPrimitive.PopoverContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

declare const Menu: React.FC<DropdownMenu.DropdownMenuProps>;
declare const MenuTrigger: React.ForwardRefExoticComponent<DropdownMenu.DropdownMenuTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare const MenuGroup: React.ForwardRefExoticComponent<DropdownMenu.DropdownMenuGroupProps & React.RefAttributes<HTMLDivElement>>;
declare const MenuLabel: React.ForwardRefExoticComponent<Omit<DropdownMenu.DropdownMenuLabelProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const MenuContent: React.ForwardRefExoticComponent<Omit<DropdownMenu.DropdownMenuContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const MenuItem: React.ForwardRefExoticComponent<Omit<DropdownMenu.DropdownMenuItemProps & React.RefAttributes<HTMLDivElement>, "ref"> & {
    inset?: boolean;
    destructive?: boolean;
} & React.RefAttributes<HTMLDivElement>>;
declare const MenuSeparator: React.ForwardRefExoticComponent<Omit<DropdownMenu.DropdownMenuSeparatorProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const MenuShortcut: ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => React.JSX.Element;

declare const ContextMenu: React.FC<ContextMenuPrimitive.ContextMenuProps>;
declare const ContextMenuTrigger: React.ForwardRefExoticComponent<ContextMenuPrimitive.ContextMenuTriggerProps & React.RefAttributes<HTMLSpanElement>>;
declare const ContextMenuGroup: React.ForwardRefExoticComponent<ContextMenuPrimitive.ContextMenuGroupProps & React.RefAttributes<HTMLDivElement>>;
declare const ContextMenuContent: React.ForwardRefExoticComponent<Omit<ContextMenuPrimitive.ContextMenuContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const ContextMenuItem: React.ForwardRefExoticComponent<Omit<ContextMenuPrimitive.ContextMenuItemProps & React.RefAttributes<HTMLDivElement>, "ref"> & {
    destructive?: boolean;
} & React.RefAttributes<HTMLDivElement>>;
declare const ContextMenuSeparator: React.ForwardRefExoticComponent<Omit<ContextMenuPrimitive.ContextMenuSeparatorProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

declare const Dialog: React.FC<DialogPrimitive.DialogProps>;
declare const DialogTrigger: React.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare const DialogClose: React.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React.RefAttributes<HTMLButtonElement>>;
declare const DialogPortal: React.FC<DialogPrimitive.DialogPortalProps>;
declare const DialogOverlay: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogOverlayProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const DialogContent: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
declare function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
declare const DialogTitle: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogTitleProps & React.RefAttributes<HTMLHeadingElement>, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
declare const DialogDescription: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogDescriptionProps & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;

interface AlertProps {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    title: string;
    description?: React.ReactNode;
    confirmLabel?: string;
    cancelLabel?: string;
    tone?: "default" | "danger";
    onConfirm?: () => void;
    onCancel?: () => void;
    className?: string;
}
declare function Alert({ open, onOpenChange, title, description, confirmLabel, cancelLabel, tone, onConfirm, onCancel, className, }: AlertProps): React.JSX.Element;

declare const Sheet: React.FC<DialogPrimitive.DialogProps>;
declare const SheetTrigger: React.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React.RefAttributes<HTMLButtonElement>>;
declare const SheetClose: React.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React.RefAttributes<HTMLButtonElement>>;
declare const SheetContent: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare function SheetHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
declare function SheetFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
declare const SheetTitle: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogTitleProps & React.RefAttributes<HTMLHeadingElement>, "ref"> & React.RefAttributes<HTMLHeadingElement>>;
declare const SheetDescription: React.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogDescriptionProps & React.RefAttributes<HTMLParagraphElement>, "ref"> & React.RefAttributes<HTMLParagraphElement>>;

declare const ToastProvider: React.FC<ToastPrimitive.ToastProviderProps>;
declare const ToastViewport: React.ForwardRefExoticComponent<Omit<ToastPrimitive.ToastViewportProps & React.RefAttributes<HTMLOListElement>, "ref"> & React.RefAttributes<HTMLOListElement>>;
interface ToastProps extends React.ComponentPropsWithoutRef<typeof ToastPrimitive.Root> {
    title?: string;
    description?: React.ReactNode;
    tone?: "default" | "success" | "warning" | "danger" | "info";
    actionLabel?: string;
    onAction?: () => void;
}
declare const Toast: React.ForwardRefExoticComponent<ToastProps & React.RefAttributes<HTMLLIElement>>;
declare function NotificationBanner({ title, description, tone, onDismiss, className, action, }: {
    title: string;
    description?: React.ReactNode;
    tone?: "info" | "success" | "warning" | "danger";
    onDismiss?: () => void;
    className?: string;
    action?: React.ReactNode;
}): React.JSX.Element;

declare const Tabs: React.ForwardRefExoticComponent<TabsPrimitive.TabsProps & React.RefAttributes<HTMLDivElement>>;
declare const TabsList: React.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsListProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;
declare const TabsTrigger: React.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsTriggerProps & React.RefAttributes<HTMLButtonElement>, "ref"> & React.RefAttributes<HTMLButtonElement>>;
declare const TabsContent: React.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsContentProps & React.RefAttributes<HTMLDivElement>, "ref"> & React.RefAttributes<HTMLDivElement>>;

interface TableColumn<T> {
    key: string;
    header: React.ReactNode;
    sortable?: boolean;
    width?: string | number;
    align?: "left" | "right" | "center";
    render?: (row: T) => React.ReactNode;
    accessor?: (row: T) => string | number | null | undefined;
}
interface TableProps<T> {
    columns: TableColumn<T>[];
    rows: T[];
    rowKey: (row: T) => string;
    sortKey?: string;
    sortDir?: "asc" | "desc";
    onSortChange?: (key: string, dir: "asc" | "desc") => void;
    selectedKey?: string;
    onRowClick?: (row: T) => void;
    className?: string;
    empty?: React.ReactNode;
}
declare function Table<T>({ columns, rows, rowKey, sortKey, sortDir, onSortChange, selectedKey, onRowClick, className, empty, }: TableProps<T>): React.JSX.Element;

interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
    icon?: React.ReactNode;
    title: string;
    description?: React.ReactNode;
    action?: React.ReactNode;
}
declare function EmptyState({ icon, title, description, action, className, ...props }: EmptyStateProps): React.JSX.Element;

declare function Skeleton({ className, width, height, }: {
    className?: string;
    width?: number | string;
    height?: number | string;
}): React.JSX.Element;
declare function SkeletonRows({ rows }: {
    rows?: number;
}): React.JSX.Element;

declare function ErrorState({ title, description, onRetry, className, }: {
    title?: string;
    description?: React.ReactNode;
    onRetry?: () => void;
    className?: string;
}): React.JSX.Element;

interface StepperStep {
    id: string;
    label: string;
    description?: string;
}
interface StepperProps {
    steps: StepperStep[];
    current: number;
    className?: string;
}
declare function Stepper({ steps, current, className }: StepperProps): React.JSX.Element;

interface CountdownProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Absolute deadline */
    deadline: Date | number | string;
    label?: string;
    onComplete?: () => void;
}
declare function Countdown({ deadline, label, onComplete, className, ...props }: CountdownProps): React.JSX.Element;

declare function Toolbar({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
declare function ToolbarGroup({ className, ...props }: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;
declare function ToolbarSpacer(props: React.HTMLAttributes<HTMLDivElement>): React.JSX.Element;

declare function Sidebar({ className, children, width, ...props }: React.HTMLAttributes<HTMLElement> & {
    width?: number | string;
}): React.JSX.Element;
interface SourceListItem {
    id: string;
    label: React.ReactNode;
    icon?: React.ReactNode;
    badge?: React.ReactNode;
    disabled?: boolean;
}
interface SourceListProps {
    items: SourceListItem[];
    selectedId?: string;
    onSelect?: (id: string) => void;
    className?: string;
    label?: string;
}
declare function SourceList({ items, selectedId, onSelect, className, label, }: SourceListProps): React.JSX.Element;

declare function Inspector({ className, title, children, ...props }: React.HTMLAttributes<HTMLElement> & {
    title?: React.ReactNode;
}): React.JSX.Element;
declare function InspectorSection({ title, children, className, }: {
    title?: string;
    children?: React.ReactNode;
    className?: string;
}): React.JSX.Element;
declare function InspectorRow({ label, children, }: {
    label: React.ReactNode;
    children?: React.ReactNode;
}): React.JSX.Element;

interface PanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    ticks?: boolean;
    title?: React.ReactNode;
    meta?: React.ReactNode;
}
/** Sharp pane with optional corner crop marks. */
declare function Panel({ className, ticks, title, meta, children, ...props }: PanelProps): React.JSX.Element;

/**
 * @deprecated Prefer `Panel` + `HubShell`. Kept as a thin pane wrapper without OS chrome.
 */
interface WindowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
    title?: React.ReactNode;
    toolbar?: React.ReactNode;
    sidebar?: React.ReactNode;
    inspector?: React.ReactNode;
}
/** @deprecated No-op stub — traffic lights removed in v0.2. */
declare function TrafficLights(): null;
declare function Window({ title, toolbar, sidebar, inspector, className, children, ...props }: WindowProps): React.JSX.Element;
declare function AppPanel(props: React.ComponentProps<typeof Panel>): React.JSX.Element;

interface SideNavProps {
    current?: string;
    collapsed?: boolean;
    onCollapsedChange?: (collapsed: boolean) => void;
    onNavigate?: (href: string) => void;
    walletSlot?: React.ReactNode;
    className?: string;
    mobileOpen?: boolean;
    onMobileOpenChange?: (open: boolean) => void;
}
declare function SideNav({ current, collapsed, onCollapsedChange, onNavigate, walletSlot, className, mobileOpen, onMobileOpenChange, }: SideNavProps): React.JSX.Element;

type IntentEntityKind = "address" | "ens" | "agent" | "vault";
interface IntentSuggestion {
    id: string;
    label: string;
    description?: string;
    icon?: React.ReactNode;
}
interface IntentMention {
    id: string;
    kind: IntentEntityKind;
    label: string;
    value: string;
}
interface IntentSlashCommand {
    id: string;
    label: string;
    description?: string;
}
interface IntentBarProps {
    value?: string;
    defaultValue?: string;
    onValueChange?: (v: string) => void;
    onSubmit?: (value: string, meta: {
        mentions: IntentMention[];
        slash?: string;
    }) => void;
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
declare function IntentBar({ value: valueProp, defaultValue, onValueChange, onSubmit, suggestions, mentions, slashCommands, streaming, placeholder, voiceEnabled, onVoiceClick, open, onOpenChange, className, size, }: IntentBarProps): React.JSX.Element | null;

interface HubShellProps {
    current: string;
    theme?: IanthinaTheme;
    onThemeChange?: (theme: "light" | "dark") => void;
    onNavigate?: (href: string) => void;
    walletSlot?: React.ReactNode;
    children?: React.ReactNode;
    className?: string;
    breadcrumb?: React.ReactNode;
    statusLine?: React.ReactNode;
    /** Persistent agent rail (AgentDock). */
    agentDock?: React.ReactNode;
    agentDockOpen?: boolean;
    onAgentDockOpenChange?: (open: boolean) => void;
    /** IntentBar submit from ⌘K overlay / mobile command sheet. */
    onIntentSubmit?: IntentBarProps["onSubmit"];
    intentSuggestions?: IntentBarProps["suggestions"];
    intentMentions?: IntentBarProps["mentions"];
    intentSlashCommands?: IntentBarProps["slashCommands"];
}
declare function HubShell({ current, theme, onThemeChange, onNavigate, walletSlot, children, className, breadcrumb, statusLine, agentDock, agentDockOpen, onAgentDockOpenChange, onIntentSubmit, intentSuggestions, intentMentions, intentSlashCommands, }: HubShellProps): React.JSX.Element;

interface MobileTabBarProps {
    /** Current route path (used to mark the active tab). */
    current: string;
    /** Navigate to a tab or More-sheet destination. */
    onNavigate?: (href: string) => void;
    className?: string;
}
/**
 * Fixed bottom tab bar for native-mobile HubShell.
 * Primary product tabs plus a More sheet for Sunset and Settings.
 * Touch targets are ≥44px with safe-area bottom padding.
 */
declare function MobileTabBar({ current, onNavigate, className }: MobileTabBarProps): React.JSX.Element;

interface AppBarProps {
    /** Primary title (product / page name). */
    title: string;
    /** Optional secondary line under the title. */
    subtitle?: string;
    /** Called when the back control is pressed. */
    onBack?: () => void;
    /** Show the back control (typical on sub-routes). */
    showBack?: boolean;
    /** Trailing actions (buttons, badges). */
    trailing?: React.ReactNode;
    className?: string;
}
/**
 * Compact top app bar for mobile HubShell — shell mark or back, title, trailing actions.
 * Touch targets are ≥44px.
 */
declare function AppBar({ title, subtitle, onBack, showBack, trailing, className, }: AppBarProps): React.JSX.Element;

interface BottomSheetProps {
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
declare function BottomSheet({ open, onOpenChange, title, children, footer, className, theme, }: BottomSheetProps): React.JSX.Element;

interface ListCardProps {
    title: string;
    subtitle?: string;
    /** Right-aligned meta (status, time, amount). */
    meta?: React.ReactNode;
    /** Trailing control (chevron, badge, button). */
    trailing?: React.ReactNode;
    onClick?: () => void;
    children?: React.ReactNode;
    className?: string;
}
/**
 * Stacked list card for mobile table rows — title, optional subtitle/meta,
 * trailing slot, and optional detail children.
 */
declare function ListCard({ title, subtitle, meta, trailing, onClick, children, className, }: ListCardProps): React.JSX.Element;

interface CommandPaletteProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onNavigate?: (href: string) => void;
}
declare function CommandPalette({ open, onOpenChange, onNavigate }: CommandPaletteProps): React.JSX.Element | null;

interface PlanCardProps {
    title: string;
    summary?: string;
    beforeScore?: number;
    afterScore?: number;
    costLabel?: string;
    riskLabel?: string;
    gasLabel?: string;
    children?: React.ReactNode;
    onSimulate?: () => void;
    onApprove?: () => void;
    onEdit?: () => void;
    simulating?: boolean;
    className?: string;
    footer?: React.ReactNode;
}
declare function PlanCard({ title, summary, beforeScore, afterScore, costLabel, riskLabel, gasLabel, children, onSimulate, onApprove, onEdit, simulating, className, footer, }: PlanCardProps): React.JSX.Element;

type ActionCardStatus = "pending" | "ready" | "running" | "done" | "failed";
interface ActionCardProps {
    title: string;
    description?: string;
    status?: ActionCardStatus;
    onSimulate?: () => void;
    onApprove?: () => void;
    onEdit?: () => void;
    simulating?: boolean;
    className?: string;
    children?: React.ReactNode;
}
declare function ActionCard({ title, description, status, onSimulate, onApprove, onEdit, simulating, className, children, }: ActionCardProps): React.JSX.Element;

interface AgentSnippetProps {
    title?: string;
    language?: "mcp" | "json" | "bash";
    code: string;
    className?: string;
}
declare function AgentSnippet({ title, language, code, className, }: AgentSnippetProps): React.JSX.Element;

type ToolStepStatus = "pending" | "running" | "done" | "failed" | "awaiting";
interface ToolStep {
    id: string;
    label: string;
    status: ToolStepStatus;
    durationMs?: number;
    args?: unknown;
    result?: unknown;
    detail?: string;
}
interface ToolTraceProps {
    steps: ToolStep[];
    className?: string;
}
declare function ToolTrace({ steps, className }: ToolTraceProps): React.JSX.Element;

interface AgentMessage {
    id: string;
    role: "user" | "agent" | "system";
    content: string;
    streaming?: boolean;
}
interface AgentDockProps {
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
declare function AgentDock({ open, onOpenChange, title, messages, reasoningSummary, steps, progress, children, className, footer, }: AgentDockProps): React.JSX.Element;

interface LiveFeedItem {
    id: string;
    kind: "block" | "agent" | "exposure" | "tx";
    text: string;
    meta?: string;
    timestamp?: string;
}
interface LiveFeedProps {
    items: LiveFeedItem[];
    className?: string;
    maxItems?: number;
}
declare function LiveFeed({ items, className, maxItems }: LiveFeedProps): React.JSX.Element;

interface TickerProps {
    items: {
        id: string;
        label: string;
        value: string;
    }[];
    className?: string;
    speed?: "slow" | "normal" | "fast";
}
declare function Ticker({ items, className, speed }: TickerProps): React.JSX.Element;

interface AgentRecord {
    id: string;
    name: string;
    address: string;
    policyLimit: number;
    policySpent: number;
    lastAction?: string;
    status?: "active" | "paused" | "killed";
}
interface AgentRegistryProps {
    agents: AgentRecord[];
    onKill?: (id: string) => void;
    onSelect?: (id: string) => void;
    className?: string;
}
declare function AgentRegistry({ agents, onKill, onSelect, className, }: AgentRegistryProps): React.JSX.Element;

interface FacetIdenticonProps extends React.SVGAttributes<SVGSVGElement> {
    address: string;
    size?: number;
    title?: string;
}
/** Deterministic faceted mark derived from an address hash. */
declare function FacetIdenticon({ address, size, title, className, ...props }: FacetIdenticonProps): React.JSX.Element;

type LiveShellState = "idle" | "thinking" | "working" | "success" | "danger";
interface LiveShellProps extends React.SVGAttributes<SVGSVGElement> {
    size?: number;
    /** 0–1 chambers lit (protection / progress). */
    progress?: number;
    state?: LiveShellState;
    /** Force geometry step. */
    step?: 40 | 60 | "auto";
    /** Prefer static mark (no animation classes). */
    staticFallback?: boolean;
    title?: string;
}
/**
 * Animated faceted shell — hero presence + agent avatar.
 * Chamber lighting tracks `progress`; `state` drives breath / shimmer / seal.
 * Falls back to a static SVG under reduced motion or `staticFallback`.
 */
declare function LiveShell({ size, progress, state, step, staticFallback, className, title, ...props }: LiveShellProps): React.JSX.Element;

interface LiveShell3DProps extends Omit<LiveShellProps, "staticFallback"> {
    /** When three/r3f unavailable, always falls back to LiveShell SVG. */
    forceFallback?: boolean;
}
/**
 * Optional R3F LiveShell. Dynamically imports three / fiber / drei.
 * If peers are missing, renders animated SVG LiveShell.
 */
declare function LiveShell3D({ size, progress, state, forceFallback, className, ...rest }: LiveShell3DProps): React.JSX.Element;

/** Framer-motion tokens — keep routine UI ≤ ~220ms (Rauno). */
declare const motionTokens: {
    duration: {
        instant: number;
        fast: number;
        base: number;
        emphatic: number;
        deliberate: number;
    };
    ease: [number, number, number, number];
    spring: {
        type: "spring";
        stiffness: number;
        damping: number;
        mass: number;
    };
    springSoft: {
        type: "spring";
        stiffness: number;
        damping: number;
        mass: number;
    };
    stagger: number;
};
declare function prefersReducedMotion(): boolean;

declare function usePrefersReducedMotion(): boolean;

interface StreamingTextProps extends React.HTMLAttributes<HTMLSpanElement> {
    text: string;
    /** Characters revealed per tick when streaming. */
    cps?: number;
    streaming?: boolean;
    cursor?: boolean;
}
/** Streams text character-by-character; snaps instantly under reduced motion. */
declare function StreamingText({ text, cps, streaming, cursor, className, ...props }: StreamingTextProps): React.JSX.Element;

interface TickNumberProps extends React.HTMLAttributes<HTMLSpanElement> {
    value: number;
    durationMs?: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    format?: (n: number) => string;
}
/** Animates numeric changes with a short ease-out ticker. */
declare function TickNumber({ value, durationMs, decimals, prefix, suffix, format, className, ...props }: TickNumberProps): React.JSX.Element;

interface MagneticProps {
    strength?: number;
    children: React.ReactNode;
    className?: string;
}
/** Subtle pointer magnetism for primary CTAs — disabled under reduced motion. */
declare function Magnetic({ strength, children, className }: MagneticProps): React.JSX.Element;

interface StaggerProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    delay?: number;
    /** When false, children render without motion wrappers. */
    animate?: boolean;
}
declare function Stagger({ children, delay, animate, className, ...props }: StaggerProps): React.JSX.Element;

interface FacetWipeProps {
    viewKey: string;
    children: React.ReactNode;
    className?: string;
}
/** Page/section transition: clipped facet wipe via skew + clip-path. */
declare function FacetWipe({ viewKey, children, className }: FacetWipeProps): React.JSX.Element;

declare function MarketingSection({ title, children, meta, className, }: {
    title: React.ReactNode;
    children?: React.ReactNode;
    meta?: React.ReactNode;
    className?: string;
}): React.JSX.Element;
declare function ConstructionSpiral({ className }: {
    className?: string;
}): React.JSX.Element;
declare function ReadoutStrip({ className }: {
    className?: string;
}): React.JSX.Element;
declare function ProductCard({ product, onNavigate, className }: {
    product: ProductInfo;
    onNavigate?: (href: string) => void;
    className?: string;
}): React.JSX.Element;
declare function ProductGrid({ onNavigate, items }: {
    onNavigate?: (href: string) => void;
    items?: ProductInfo[];
}): React.JSX.Element;
declare function ProductsTable({ onNavigate, items }: {
    onNavigate?: (href: string) => void;
    items?: ProductInfo[];
}): React.JSX.Element;
declare function HowItWorks({ className }: {
    className?: string;
}): React.JSX.Element;
declare function Footer({ className }: {
    className?: string;
}): React.JSX.Element;

interface LandingNavProps extends React.HTMLAttributes<HTMLElement> {
    onNavigate?: (href: string) => void;
    onLaunch?: () => void;
    /** Product paths shown in the nav (defaults to first four products). */
    links?: {
        label: string;
        href: string;
    }[];
}
/**
 * Landing header: Outfit lockup + product links + Launch app.
 * Below 960px collapses to logo + menu that opens a full-height sheet.
 */
declare function LandingNav({ onNavigate, onLaunch, links, className, ...props }: LandingNavProps): React.JSX.Element;

interface LandingMetric {
    id: string;
    /** Display value when not numeric (e.g. "0x12", "40°"). */
    value?: string;
    /** Numeric value for count-up animation. */
    numeric?: number;
    suffix?: string;
    prefix?: string;
    decimals?: number;
    label: string;
    note?: string;
    /** Highlight with signal violet. */
    signal?: boolean;
}
interface MetricColumnProps extends React.HTMLAttributes<HTMLElement> {
    metrics: LandingMetric[];
    /** Count numerals up once on mount when numeric is set. */
    animate?: boolean;
}
/**
 * Swiss Quant metric stack — giant Host Grotesk numerals with mono labels.
 */
declare function MetricColumn({ metrics, animate, className, ...props }: MetricColumnProps): React.JSX.Element;

interface LandingHeroQuantProps extends React.HTMLAttributes<HTMLElement> {
    headline?: string;
    subline?: string;
    metrics?: LandingMetric[];
    onScan?: () => void;
    onLaunch?: () => void;
    primaryLabel?: string;
    secondaryLabel?: string;
}
declare const DEFAULT_LANDING_METRICS: LandingMetric[];
/**
 * Swiss Quant hero: copy + CTAs | metric column | construction figure
 * on a strict 12-column off-white grid.
 */
declare function LandingHeroQuant({ headline, subline, metrics, onScan, onLaunch, primaryLabel, secondaryLabel, className, ...props }: LandingHeroQuantProps): React.JSX.Element;

interface ShellConstructionFigureProps extends React.HTMLAttributes<HTMLElement> {
    size?: number;
    /** Animate chords/septa drawing in once on mount. */
    animate?: boolean;
    caption?: string;
}
/**
 * Annotated faceted-shell construction: golden spiral sampled every 40°.
 * Used as the Swiss Quant right-column figure.
 */
declare function ShellConstructionFigure({ size, animate, caption, className, ...props }: ShellConstructionFigureProps): React.JSX.Element;

interface LiveRunSectionProps extends React.HTMLAttributes<HTMLElement> {
    intent?: string;
    /** Loop the tool run when complete. Default true. */
    loop?: boolean;
    onApprove?: () => void;
}
/**
 * Dark instrument panel embedded in the light landing —
 * streaming ToolTrace + chamber seal + Approve.
 */
declare function LiveRunSection({ intent, loop, onApprove, className, ...props }: LiveRunSectionProps): React.JSX.Element;

interface ProductIndexProps extends React.HTMLAttributes<HTMLElement> {
    items?: ProductInfo[];
    onNavigate?: (href: string) => void;
    title?: string;
}
/**
 * Numbered Swiss product list — 01 Account /app … with one primitive each.
 * On mobile: full-width tappable rows with chevron.
 */
declare function ProductIndex({ items, onNavigate, title, className, ...props }: ProductIndexProps): React.JSX.Element;

interface LandingHowStep {
    n: string;
    title: string;
    body: string;
}
interface LandingHowItWorksProps extends React.HTMLAttributes<HTMLElement> {
    steps?: LandingHowStep[];
    title?: string;
}
/**
 * Four numbered Swiss steps — How it works.
 */
declare function LandingHowItWorks({ steps, title, className, ...props }: LandingHowItWorksProps): React.JSX.Element;

type ShellVariant = "violet" | "mono" | "outline";
interface ShellProps extends React.SVGAttributes<SVGSVGElement> {
    size?: number;
    variant?: ShellVariant;
    /** Force 40° or 60° geometry. Default: auto — 60° when size < 32. */
    step?: 40 | 60 | "auto";
    title?: string;
}
/**
 * Faceted shell mark from the parametric geometry module.
 * Small sizes switch to 60° septa for legibility.
 */
declare function Shell({ size, variant, step, className, title, ...props }: ShellProps): React.JSX.Element;

interface ChamberMeterProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Progress 0–1 (or pass `value` 0–100 via score). */
    value?: number;
    /** Alternate 0–100 score API. */
    score?: number;
    size?: number;
    /** Compact linear strip for table cells. */
    variant?: "spiral" | "linear";
    label?: string;
    chambers?: number;
}
declare function ChamberMeter({ value, score, size, variant, label, chambers, className, ...props }: ChamberMeterProps): React.JSX.Element;

interface ChamberLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
    size?: number;
    label?: string;
}
/**
 * Indeterminate chamber loader — fills outward then resets.
 * Honors prefers-reduced-motion (static mid fill).
 */
declare function ChamberLoader({ size, label, className, ...props }: ChamberLoaderProps): React.JSX.Element;

type FacetProduct = "account" | "core" | "scan" | "migrate" | "vault" | "guard" | "sunset";
type FacetUtility = "wallet" | "sign" | "key" | "shield" | "alert" | "check" | "copy" | "external" | "search" | "settings" | "chevron" | "menu";
type FacetName = FacetProduct | FacetUtility;
interface FacetIconProps extends React.SVGAttributes<SVGSVGElement> {
    name: FacetName;
    size?: number;
    title?: string;
}
/** Facet-grid icons — product shells + utility glyphs. */
declare function FacetIcon({ name, size, className, title, ...props }: FacetIconProps): React.JSX.Element;

type StatNumeralVariant = "instrument" | "editorial";
interface StatNumeralProps extends React.HTMLAttributes<HTMLSpanElement> {
    /**
     * `instrument` (default): Inter Display / tabular for app UI.
     * `editorial`: Host Grotesk + JetBrains Mono — landing heroes & audit reports only.
     */
    variant?: StatNumeralVariant;
    size?: "md" | "lg" | "xl" | "hero";
    children: React.ReactNode;
}
/**
 * Opt-in big numeral. Never use `editorial` as the app default —
 * Swiss display type is reserved for landing heroes and audit reports.
 */
declare function StatNumeral({ variant, size, className, children, ...props }: StatNumeralProps): React.JSX.Element;

interface SparklineProps extends Omit<React.SVGAttributes<SVGSVGElement>, "values"> {
    values: number[];
    width?: number;
    height?: number;
}
declare function Sparkline({ values, width, height, className, ...props }: SparklineProps): React.JSX.Element | null;

interface AddressPillProps extends React.HTMLAttributes<HTMLDivElement> {
    address: string;
    ensName?: string | null;
    explorerUrl?: string;
    showCopy?: boolean;
}
declare function AddressPill({ address, ensName, explorerUrl, showCopy, className, ...props }: AddressPillProps): React.JSX.Element;

interface WalletButtonUIProps extends Omit<ButtonProps, "children"> {
    connected?: boolean;
    address?: string;
    displayName?: string;
    chainLabel?: string;
    balanceLabel?: string;
    onConnect?: () => void;
    onOpenAccount?: () => void;
    onOpenChain?: () => void;
}
/** Presentational wallet control — usable without wagmi / RainbowKit. */
declare function WalletButtonUI({ connected, address, displayName, chainLabel, balanceLabel, onConnect, onOpenAccount, onOpenChain, className, ...props }: WalletButtonUIProps): React.JSX.Element;
type WalletButtonProps = Omit<WalletButtonUIProps, "connected" | "address" | "onConnect" | "onOpenAccount" | "onOpenChain" | "displayName" | "balanceLabel"> & {
    chainLabel?: string;
};
/**
 * RainbowKit `ConnectButton.Custom` wrapper (dynamic import).
 * Peer `@rainbow-me/rainbowkit` is required only when this component mounts.
 */
declare function WalletButton({ chainLabel, className, ...buttonProps }: WalletButtonProps): React.JSX.Element;

interface ChainBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    chain?: "monad" | string;
    label?: string;
}
declare function ChainBadge({ chain, label, className, ...props }: ChainBadgeProps): React.JSX.Element;

type TxStatusValue = "idle" | "pending" | "confirming" | "success" | "reverted" | "failed";
interface TxStatusProps extends React.HTMLAttributes<HTMLDivElement> {
    status: TxStatusValue;
    hash?: string;
    explorerUrl?: string;
}
declare function TxStatus({ status, hash, explorerUrl, className, ...props }: TxStatusProps): React.JSX.Element;

type SignatureState = "verified" | "attested" | "pending" | "invalid";
interface SignatureBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    state?: SignatureState;
    ecdsa?: boolean;
    mldsa?: boolean;
}
declare function SignatureBadge({ state, ecdsa, mldsa, className, ...props }: SignatureBadgeProps): React.JSX.Element;

interface RiskMeterProps extends React.HTMLAttributes<HTMLDivElement> {
    score: number;
    label?: string;
    showValue?: boolean;
}
declare function RiskMeter({ score, label, showValue, className, ...props }: RiskMeterProps): React.JSX.Element;

interface AmountInputProps extends Omit<TextFieldProps, "type" | "endAdornment"> {
    tokenSymbol?: string;
    balance?: string;
    onMax?: () => void;
}
declare function AmountInput({ tokenSymbol, balance, onMax, className, ...props }: AmountInputProps): React.JSX.Element;

export { ActionCard, type ActionCardProps, AddressPill, type AddressPillProps, AgentDock, type AgentDockProps, type AgentMessage, type AgentRecord, AgentRegistry, type AgentRegistryProps, AgentSnippet, type AgentSnippetProps, Alert, type AlertProps, AmountInput, type AmountInputProps, AppBar, type AppBarProps, AppPanel, Badge, type BadgeProps, BottomSheet, type BottomSheetProps, Button, type ButtonProps, ChainBadge, type ChainBadgeProps, ChamberLoader, type ChamberLoaderProps, ChamberMeter, type ChamberMeterProps, Checkbox, type CheckboxProps, CommandPalette, type CommandPaletteProps, ConstructionSpiral, ContextMenu, ContextMenuContent, ContextMenuGroup, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger, Countdown, type CountdownProps, DEFAULT_LANDING_METRICS, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, EmptyState, type EmptyStateProps, ErrorState, FacetIcon, type FacetIconProps, FacetIdenticon, type FacetIdenticonProps, type FacetName, type FacetProduct, type FacetUtility, FacetWipe, type FacetWipeProps, Footer, HowItWorks, HubShell, type HubShellProps, type IanthinaColor, type IanthinaTheme, type IanthinaTokens, Inspector, InspectorRow, InspectorSection, IntentBar, type IntentBarProps, type IntentEntityKind, type IntentMention, type IntentSlashCommand, type IntentSuggestion, LandingHeroQuant, type LandingHeroQuantProps, LandingHowItWorks, type LandingHowItWorksProps, type LandingHowStep, type LandingMetric, LandingNav, type LandingNavProps, ListCard, type ListCardProps, LiveFeed, type LiveFeedItem, type LiveFeedProps, LiveRunSection, type LiveRunSectionProps, LiveShell, LiveShell3D, type LiveShell3DProps, type LiveShellProps, type LiveShellState, Logo, type LogoAppearance, type LogoProps, type LogoTone, type LogoVariant, Magnetic, type MagneticProps, MarketingSection, Menu, MenuContent, MenuGroup, MenuItem, MenuLabel, MenuSeparator, MenuShortcut, MenuTrigger, MetricColumn, type MetricColumnProps, MobileTabBar, type MobileTabBarProps, type NavGroup, type NavItem, NotificationBanner, Panel, type PanelProps, PlanCard, type PlanCardProps, Popover, PopoverAnchor, PopoverContent, PopoverTrigger, ProductCard, ProductGrid, ProductIndex, type ProductIndexProps, type ProductInfo, type ProductStatus, ProductsTable, Progress, type ProgressProps, ReadoutStrip, RiskMeter, type RiskMeterProps, SegmentedControl, type SegmentedControlProps, type SegmentedOption, Select, type SelectOption, type SelectProps, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger, Shell, ShellConstructionFigure, type ShellConstructionFigureProps, type ShellProps, type ShellVariant, SideNav, type SideNavProps, Sidebar, SignatureBadge, type SignatureBadgeProps, type SignatureState, Skeleton, SkeletonRows, Slider, type SliderProps, SourceList, type SourceListItem, type SourceListProps, Sparkline, type SparklineProps, Spinner, Stagger, type StaggerProps, StatNumeral, type StatNumeralProps, type StatNumeralVariant, Stepper, type StepperProps, type StepperStep, StreamingText, type StreamingTextProps, Table, type TableColumn, type TableProps, Tabs, TabsContent, TabsList, TabsTrigger, TextField, type TextFieldProps, ThemeProvider, type ThemeProviderProps, TickNumber, type TickNumberProps, Ticker, type TickerProps, Toast, type ToastProps, ToastProvider, ToastViewport, Toggle, type ToggleProps, type ToolStep, type ToolStepStatus, ToolTrace, type ToolTraceProps, Toolbar, ToolbarGroup, ToolbarSpacer, Tooltip, type TooltipProps, TrafficLights, TxStatus, type TxStatusProps, type TxStatusValue, WalletButton, WalletButtonUI, type WalletButtonUIProps, Window, type WindowProps, blur, buttonVariants, cn, colors, darkTheme, findNavByPath, footerNav, gradients, hubFacts, lightTheme, motion, motionTokens, navigation, prefersReducedMotion, products, radius, shadows, spacing, tokens, typography, usePrefersReducedMotion, zIndex };
