import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export function CardOption(props: {
  iconName: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={props.onPress}
      style={[styles.card, props.selected ? styles.sel : styles.nsel]}
    >
      <View style={styles.row}>
        <Ionicons
          name={props.iconName}
          size={22}
          color="#1877F2"
          style={{ marginRight: 12 }}
        />
        <Text style={styles.label}>{props.label}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    marginBottom: 14,
    backgroundColor: "#F7FAFF",
  },
  sel: { borderColor: "#1877F2" },
  nsel: { borderColor: "#E5E7EB", backgroundColor: "#fff" },
  row: { flexDirection: "row", alignItems: "center" },
  label: { fontSize: 15, fontWeight: "700", color: "#0B1220" },
});
