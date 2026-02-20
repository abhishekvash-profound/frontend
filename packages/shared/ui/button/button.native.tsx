import { Pressable, Text } from "react-native";
import type { ButtonProps } from "./types";

export function Button({
    children,
    onPress,
    variant = "primary",
    disabled = false,
}: ButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            className={`rounded-md px-4 py-2 ${
                variant === "primary"
                    ? "bg-brand-500"
                    : variant === "secondary"
                      ? "bg-brand-100"
                      : "bg-transparent"
            } ${disabled ? "opacity-50" : ""}`}
        >
            <Text
                className={`text-center font-medium ${
                    variant === "primary"
                        ? "text-white"
                        : variant === "secondary"
                          ? "text-brand-700"
                          : "text-brand-600"
                }`}
            >
                {children}
            </Text>
        </Pressable>
    );
}
