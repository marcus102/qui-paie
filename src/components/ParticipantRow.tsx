import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export function ParticipantRow(props: {
  name: string;
  rightLabel: string;
  onRightPress: () => void;
}) {
  const initial = (props.name.trim()[0] || "?").toUpperCase();

  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>
        <Text style={styles.name}>{props.name}</Text>
      </View>

      <Pressable onPress={props.onRightPress} style={styles.rightBtn}>
        <Text style={styles.rightText}>{props.rightLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: 10,
    paddingHorizontal: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  left: { flexDirection: "row", alignItems: "center", flex: 1 },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#E6F0FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  avatarText: { fontWeight: "800", color: "#1877F2" },
  name: { fontSize: 15, fontWeight: "600", color: "#0B1220", flexShrink: 1 },
  rightBtn: { paddingHorizontal: 10, paddingVertical: 8 },
  rightText: { color: "#D11A2A", fontWeight: "700" },
});
