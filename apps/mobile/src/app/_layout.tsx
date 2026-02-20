import "../global.css";

import { useColorScheme } from "react-native";
import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from "@react-navigation/native";
import { PortalHost } from "@rn-primitives/portal";
import { Slot } from "expo-router";
import { NAV_THEME } from "@/lib/theme";

const LIGHT_THEME = { ...DefaultTheme, colors: NAV_THEME.light };
const DARK_THEME = { ...DarkTheme, colors: NAV_THEME.dark };

export default function Layout() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <ThemeProvider value={isDark ? DARK_THEME : LIGHT_THEME}>
            <Slot />
            <PortalHost />
        </ThemeProvider>
    );
}
