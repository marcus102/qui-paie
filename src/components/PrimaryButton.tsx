import React from "react";
import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export function PrimaryButton(props: {
  title: string;
  iconName?: React.ComponentProps<typeof Ionicons>["name"];
  disabled?: boolean;
  onPress: () => void;
  style?: ViewStyle;
}) {
  return (
    <Pressable
      disabled={props.disabled}
      onPress={props.onPress}
      style={({ pressed }) => [
        styles.btn,
        props.disabled && styles.disabled,
        pressed && !props.disabled && styles.pressed,
        props.style,
      ]}
    >
      {props.iconName ? (
        <Ionicons
          name={props.iconName}
          size={18}
          color="#fff"
          style={styles.icon}
        />
      ) : null}
      <Text style={styles.text}>{props.title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 54,
    borderRadius: 14,
    backgroundColor: "#1877F2",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    paddingHorizontal: 16,
  },
  pressed: { opacity: 0.9 },
  disabled: { opacity: 0.5 },
  text: { color: "#fff", fontSize: 16, fontWeight: "700" },
  icon: { marginRight: 10 },
});
