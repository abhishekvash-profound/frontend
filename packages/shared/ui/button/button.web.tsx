import type { ButtonProps } from "./types";

export function Button({
    children,
    onPress,
    variant = "primary",
    disabled = false,
}: ButtonProps) {
    return (
        <button
            type="button"
            onClick={onPress}
            disabled={disabled}
            className={`rounded-md px-4 py-2 font-medium transition-colors ${
                variant === "primary"
                    ? "bg-brand-500 text-white hover:bg-brand-600"
                    : variant === "secondary"
                      ? "bg-brand-100 text-brand-700 hover:bg-brand-200"
                      : "text-brand-600 hover:bg-brand-50"
            } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
        >
            {children}
        </button>
    );
}
