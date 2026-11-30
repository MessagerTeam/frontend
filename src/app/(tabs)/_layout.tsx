
import { Tabs } from "expo-router";
import { BlurView } from "expo-blur";
import {
    Platform,
    StyleSheet,
    View,
} from "react-native";

import TabIcon from "@/components/ui/TabIcon/TabIcon";
import GlassTabButton from "@/components/ui/TabIcon/GlassTabButton";

const ACTIVE_COLOR = "#1677FF";
const INACTIVE_COLOR = "#8993A3";

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarButton: (props) => (
                    <GlassTabButton {...props} />
                ),

                tabBarActiveTintColor: ACTIVE_COLOR,
                tabBarInactiveTintColor: INACTIVE_COLOR,

                tabBarShowLabel: true,

                tabBarLabelStyle: {
                    fontSize: 10,
                    fontWeight: "600",
                    marginTop: 3,
                },

                tabBarStyle: {
                    position: "absolute",
                    left: 16,
                    right: 16,
                    bottom: Platform.OS === "ios" ? 20 : 12,
                    height: 72,

                    backgroundColor: "transparent",
                    borderTopWidth: 0,
                    elevation: 0,

                    paddingTop: 7,
                    paddingBottom: 7,
                },

                tabBarBackground: () => (
                    <View style={styles.glassContainer}>
                        {Platform.OS !== "web" && (
                            <BlurView
                                intensity={85}
                                tint="light"
                                style={StyleSheet.absoluteFill}
                            />
                        )}

                        <View style={styles.glassOverlay} />
                        <View style={styles.glassHighlight} />
                    </View>
                ),

                tabBarItemStyle: {
                    paddingHorizontal: 3,
                },

                tabBarIconStyle: {
                    marginTop: 1,
                },
            }}
        >
            <Tabs.Screen
                name="chats"
                options={{
                    title: "Чаты",
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            name={focused ? "chatbubbles" : "chatbubbles-outline"}
                            focused={focused}
                            color={color}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="contacts"
                options={{
                    title: "Контакты",
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            name={focused ? "people" : "people-outline"}
                            focused={focused}
                            color={color}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="calls"
                options={{
                    title: "Звонки",
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            name={focused ? "call" : "call-outline"}
                            focused={focused}
                            color={color}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: "Профиль",
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            name={focused ? "person" : "person-outline"}
                            focused={focused}
                            color={color}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    glassContainer: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 26,
        overflow: "hidden",

        backgroundColor: Platform.OS === "web"
            ? "rgba(255,255,255,0.82)"
            : "rgba(255,255,255,0.18)",

        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.65)",

        ...Platform.select({
            web: {
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
            } as any,

            default: {},
        }),
    },

    glassOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(255,255,255,0.12)",
    },

    glassHighlight: {
        position: "absolute",
        top: 0,
        left: 22,
        right: 22,
        height: 1,
        backgroundColor: "rgba(255,255,255,0.9)",
    },
});
