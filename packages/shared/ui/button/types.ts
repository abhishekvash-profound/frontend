export interface ButtonProps {
    children: React.ReactNode;
    onPress?: () => void;
    variant?: "primary" | "secondary" | "ghost";
    disabled?: boolean;
}
