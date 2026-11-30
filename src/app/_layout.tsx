
import { AuthProvider } from "@/providers/auth/AuthProvider";
import { HttpProvider } from "@/providers/http/HttpProvider";
import { Stack } from "expo-router";

import "../global.css";

import { useEffect } from "react";
import { useAuth } from "@/providers/auth/useAuth";

export default function RootLayout() {
    return (
        <AuthProvider>
            <HttpProvider>
                <RootNavigator />
            </HttpProvider>
        </AuthProvider>
    );
}

function RootNavigator() {
    const { refresh, isLoading, getAccessToken } = useAuth();
    //
    // useEffect(() => {
    //     if (!isLoading) {
    //         void refresh().catch((error) => {
    //             console.error("Token refresh failed:", error);
    //         });
    //     }
    // }, [isLoading, refresh]);
    //
    // if (isLoading) {
    //     return null;
    // }

    useEffect(() => {
        async function logToken() {
            const token = await getAccessToken();

            console.log("ACCESS TOKEN:", token);
        }

        if (!isLoading) {
            void logToken();
        }
    }, [isLoading, getAccessToken]);

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen
                name="chats/[chatId]"
                options={{ headerShown: false }}
            />
        </Stack>
    );
}
