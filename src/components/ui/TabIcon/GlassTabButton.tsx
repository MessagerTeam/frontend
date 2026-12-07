
import { useState } from "react";
import {
    Platform,
    StyleSheet,
    View,
    Pressable,
    type StyleProp,
    type ViewStyle,
} from "react-native";
import type { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";

export default function GlassTabButton({
                                           children,
                                           style,
                                           accessibilityState,
                                           ...props
                                       }: BottomTabBarButtonProps) {
    const [hovered, setHovered] = useState(false);
    const [pressed, setPressed] = useState(false);

    const focused = accessibilityState?.selected ?? false;

    const buttonStyle: StyleProp<ViewStyle> = [
        styles.button,
        style as StyleProp<ViewStyle>,
        (focused || hovered || pressed) && styles.buttonActive,
        hovered && Platform.OS === "web" && styles.hover,
        pressed && styles.pressed,
    ];

    return (
        <Pressable
            {...props}
            accessibilityState={accessibilityState}
            onHoverIn={() => setHovered(true)}
            onHoverOut={() => setHovered(false)}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            style={buttonStyle}
        >
            {focused && (
                <View pointerEvents="none" style={styles.glass}>
                    {Platform.OS === "web" && (
                        <View style={styles.webBlur} />
                    )}
                    <View style={styles.glassOverlay} />
                </View>
            )}

            {children}
        </Pressable>
    );
}

const RADIUS = 22;

const styles = StyleSheet.create({
    button: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        borderRadius: RADIUS,
        marginHorizontal: 3,
        backgroundColor: "transparent",
    },

    buttonActive: {
        backgroundColor: "rgba(22, 119, 255, 0.10)",
    },

    hover: {
        backgroundColor: "rgba(22, 119, 255, 0.16)",
        borderWidth: 1,
        borderRadius: RADIUS,
        borderColor: "rgba(255,255,255,0.8)",
    },

    pressed: {
        backgroundColor: "rgba(22, 119, 255, 0.24)",
        transform: [{ scale: 0.96 }],
    },

    glass: {
        ...StyleSheet.absoluteFill,
        borderRadius: RADIUS,
        overflow: "hidden",
    },

    webBlur: {
        ...StyleSheet.absoluteFill,
        backgroundColor: "rgba(255,255,255,0.35)",
    },

    glassOverlay: {
        ...StyleSheet.absoluteFill,
        backgroundColor: "rgba(255,255,255,0.18)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.55)",
        borderRadius: RADIUS,
    },
});
