import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import QRCode from "react-native-qrcode-svg";
import { useAppState } from "../state/AppState";
import { useI18n } from "../i18n/useI18n";
import { encodePayload } from "../utils/qrPayload";

export function HostQRScreen() {
  const nav = useNavigation();
  const { state } = useAppState();
  const { t } = useI18n();

  const sid = state.sessionId || "";
  const value = encodePayload({ t: "host", sid, host: state.myName || "Host" });

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
          <Ionicons name="close" size={22} color="#0B1220" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t("hostQRTitle")}</Text>
        <View style={styles.back} />
      </View>

      <View style={styles.container}>
        <View style={styles.card}>
          <QRCode value={value} size={240} />
          <Text style={styles.hint}>Session: {sid.slice(0, 8)}…</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  header: {
    height: 54,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  back: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 16, fontWeight: "800", color: "#0B1220" },
  container: { flex: 1, justifyContent: "center", padding: 18 },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 18,
    backgroundColor: "#F7FAFF",
    alignItems: "center",
  },
  hint: { marginTop: 12, color: "#6B7280", fontWeight: "700" },
});
