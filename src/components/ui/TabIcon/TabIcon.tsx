
import { View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type TabIconProps = {
    name: keyof typeof Ionicons.glyphMap;
    focused: boolean;
};

export default function TabIcon({ name, focused }: TabIconProps) {
    return (
        <View style={styles.container}>
            <Ionicons
                name={name}
                size={23}
                color={focused ? "#1677FF" : "#8993A3"}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: "center",
        justifyContent: "center",
    },
});
