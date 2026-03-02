import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { RouteProp } from "@react-navigation/native";
import type { RootStackParamList } from "../navigation/RootNavigator";
import QRCode from "react-native-qrcode-svg";
import { useI18n } from "../i18n/useI18n";
import { encodePayload } from "../utils/qrPayload";

export function GuestMyQRScreen() {
  const nav = useNavigation();
  const { t } = useI18n();
  const route = useRoute<RouteProp<RootStackParamList, "GuestMyQR">>();

  const { sessionId, guestName } = route.params;

  const value = encodePayload({ t: "guest", sid: sessionId, name: guestName });

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
          <Ionicons name="chevron-back" size={22} color="#0B1220" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t("myQRTitle")}</Text>
        <View style={styles.back} />
      </View>

      <View style={styles.container}>
        <View style={styles.card}>
          <QRCode value={value} size={240} />
          <Text style={styles.name}>{guestName}</Text>
          <Text style={styles.hint}>{t("presentToHost")}</Text>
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
  name: { marginTop: 12, fontSize: 18, fontWeight: "900", color: "#0B1220" },
  hint: { marginTop: 8, color: "#6B7280", fontWeight: "700", textAlign: "center" },
});
