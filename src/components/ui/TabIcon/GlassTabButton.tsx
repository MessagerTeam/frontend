
import {
    Platform,
    Pressable,
    StyleSheet,
    View,
} from "react-native";
import { BlurView } from "expo-blur";
import type { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";

export default function GlassTabButton({
                                           children,
                                           onPress,
                                           onLongPress,
                                           accessibilityState,
                                           accessibilityLabel,
                                           accessibilityRole,
                                           testID,
                                       }: BottomTabBarButtonProps) {
    const focused = accessibilityState?.selected ?? false;

    return (
        <Pressable
            onPress={onPress}
            onLongPress={onLongPress}
            accessibilityState={accessibilityState}
            accessibilityLabel={accessibilityLabel}
            accessibilityRole={accessibilityRole}
            testID={testID}
            style={({ pressed, hovered }) => [
                styles.button,
                (focused || hovered || pressed) && styles.buttonActive,
                hovered && Platform.OS === "web" && styles.hover,
                pressed && styles.pressed,
            ]}
        >
            {(focused) && (
                <View style={styles.glass}>
                    {Platform.OS !== "web" && (
                        <BlurView
                            intensity={35}
                            tint="light"
                            style={StyleSheet.absoluteFill}
                        />
                    )}
                    <View style={styles.glassOverlay} />
                </View>
            )}

            {children}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 20,
        marginHorizontal: 3,
        overflow: "hidden",
        position: "relative",
        backgroundColor: "transparent",
    },

    buttonActive: {
        backgroundColor: "rgba(22,119,255,0.07)",
    },

    hover: {
        backgroundColor: "rgba(22,119,255,0.12)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.8)",
        ...Platform.select({
            web: {
                transition: "background-color 180ms ease, border-color 180ms ease",
            } as any,
        }),
    },

    pressed: {
        backgroundColor: "rgba(22,119,255,0.18)",
        transform: [{ scale: 0.96 }],
    },

    glass: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 20,
        overflow: "hidden",
    },

    glassOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(255,255,255,0.25)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.75)",
        borderRadius: 20,
    },
});
