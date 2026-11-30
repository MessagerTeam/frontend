import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

const isWeb = Platform.OS === "web";

export const AuthStorage = {
    async getItem(key: string): Promise<string | null> {
        if (isWeb) {
            return typeof localStorage !== "undefined"
                ? localStorage.getItem(key)
                : null;
        }

        return SecureStore.getItemAsync(key);
    },

    async setItem(key: string, value: string): Promise<void> {
        if (isWeb) {
            localStorage.setItem(key, value);
            return;
        }

        await SecureStore.setItemAsync(key, value);
    },

    async removeItem(key: string): Promise<void> {
        if (isWeb) {
            localStorage.removeItem(key);
            return;
        }

        await SecureStore.deleteItemAsync(key);
    },
};