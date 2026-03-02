import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, TextInput, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { useI18n } from "../i18n/useI18n";
import { decodePayload } from "../utils/qrPayload";
import { useAppState } from "../state/AppState";

export function GuestJoinByQRScreen() {
  const { t } = useI18n();
  const { actions } = useAppState();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [permission, requestPermission] = useCameraPermissions();
  const [hostSessionId, setHostSessionId] = useState<string | null>(null);
  const [guestName, setGuestName] = useState("");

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
          <Text style={styles.headerTitle}>{t("scanHostQR")}</Text>
          <View style={styles.back} />
        </View>
        <View style={styles.center}>
          <Text style={styles.title}>{t("cameraPermission")}</Text>
          <Text style={styles.hint}>{t("cameraPermissionHint")}</Text>
        </View>
      </View>
    );
  }

  if (!hostSessionId) {
    return (
      <View style={styles.safe}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
            <Ionicons name="chevron-back" size={22} color="#0B1220" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t("scanHostQR")}</Text>
          <View style={styles.back} />
        </View>

        <CameraView
          style={{ flex: 1 }}
          barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
          onBarcodeScanned={(res) => {
            const payload = decodePayload(res.data);
            if (!payload || payload.t !== "host") return;
            setHostSessionId(payload.sid);
          }}
        />
      </View>
    );
  }

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
          <Ionicons name="chevron-back" size={22} color="#0B1220" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t("joinByQR")}</Text>
        <View style={styles.back} />
      </View>

      <View style={styles.container}>
        <Text style={styles.label}>{t("yourName")}</Text>
        <TextInput
          value={guestName}
          onChangeText={setGuestName}
          placeholder={t("namePlaceholder")}
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          autoCapitalize="words"
        />

        <View style={{ flex: 1 }} />

        <TouchableOpacity
          style={[styles.btn, guestName.trim().length === 0 && { opacity: 0.5 }]}
          disabled={guestName.trim().length === 0}
          onPress={() => {
            const nm = guestName.trim();
            if (!nm) return;

            actions.setRole("guest");
            actions.setMyName(nm);

            nav.replace("GuestMyQR", { sessionId: hostSessionId, guestName: nm });
          }}
        >
          <Text style={styles.btnText}>{t("myQRTitle")}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            Alert.alert("QR", "Rescanner le QR de l’hôte ?", [
              { text: "Annuler", style: "cancel" },
              { text: "OK", onPress: () => setHostSessionId(null) },
            ]);
          }}
          style={{ alignSelf: "center", marginTop: 12, padding: 10 }}
        >
          <Text style={{ color: "#1877F2", fontWeight: "800" }}>Rescanner</Text>
        </TouchableOpacity>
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
  center: { flex: 1, justifyContent: "center", padding: 18 },
  title: { fontSize: 16, fontWeight: "900", color: "#0B1220" },
  hint: { marginTop: 8, color: "#6B7280" },

  container: { flex: 1, padding: 18 },
  label: { fontSize: 14, fontWeight: "700", color: "#111827", marginBottom: 8 },
  input: {
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#0B1220",
  },
  btn: {
    height: 54,
    borderRadius: 14,
    backgroundColor: "#1877F2",
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "900" },
});
