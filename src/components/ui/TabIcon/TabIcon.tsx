import { View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type TabIconProps = {
    name: keyof typeof Ionicons.glyphMap;
    focused: boolean;
    color: string;
};

export default function TabIcon({
                                    name,
                                    color,
                                }: TabIconProps) {
    return (
        <View style={styles.container}>
            <Ionicons name={name} size={23} color={color} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
    },
});