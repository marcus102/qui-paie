import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useNavigation } from "@react-navigation/native";
import { useAppState } from "../state/AppState";
import { useI18n } from "../i18n/useI18n";
import { decodePayload } from "../utils/qrPayload";
import { uid } from "../utils/uid";

export function HostScanGuestQRScreen() {
  const nav = useNavigation();
  const { state, actions } = useAppState();
  const { t } = useI18n();

  const [permission, requestPermission] = useCameraPermissions();
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    if (!permission) return;
    if (!permission.granted) requestPermission();
  }, [permission, requestPermission]);

  if (!permission?.granted) {
    return (
      <View style={styles.safe}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
            <Ionicons name="chevron-back" size={22} color="#0B1220" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t("scanGuestQR")}</Text>
          <View style={styles.back} />
        </View>
        <View style={styles.center}>
          <Text style={styles.title}>{t("cameraPermission")}</Text>
          <Text style={styles.hint}>{t("cameraPermissionHint")}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
          <Ionicons name="chevron-back" size={22} color="#0B1220" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t("scanGuestQR")}</Text>
        <View style={styles.back} />
      </View>

      <CameraView
        style={{ flex: 1 }}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={(res) => {
          if (locked) return;

          const payload = decodePayload(res.data);
          if (!payload || payload.t !== "guest") return;

          if (!state.sessionId || payload.sid !== state.sessionId) {
            Alert.alert("QR", "Ce QR ne correspond pas à cette session.");
            return;
          }

          setLocked(true);

          actions.addParticipant({
            id: uid("g"),
            name: payload.name.trim(),
            source: "manual",
          });

          Alert.alert("OK", `${payload.name} ajouté`, [
            { text: "Scanner un autre", onPress: () => setLocked(false) },
            { text: "Terminer", onPress: () => nav.goBack() },
          ]);
        }}
      />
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
    backgroundColor: "#fff",
  },
  back: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 16, fontWeight: "800", color: "#0B1220" },
  center: { flex: 1, justifyContent: "center", padding: 18 },
  title: { fontSize: 16, fontWeight: "900", color: "#0B1220" },
  hint: { marginTop: 8, color: "#6B7280" },
});
