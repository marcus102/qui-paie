import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useI18n } from "../i18n/useI18n";
import { useAppState } from "../state/AppState";
import { requestNearbyPermissionsAndroid } from "../nearby/androidPermissions";
import { startAdvertising, stopAdvertising } from "../nearby/NearbyService";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/RootNavigator";

export function GuestVisibleScreen() {
  const { t } = useI18n();
  const { state, actions } = useAppState();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [myName, setMyName] = useState(state.myName);
  const [visible, setVisible] = useState(false);

  const canStart = useMemo(() => myName.trim().length > 0, [myName]);

  useEffect(() => {
    return () => {
      stopAdvertising().catch(() => {});
    };
  }, []);

  async function onStart() {
    const nm = myName.trim();
    if (!nm) return;

    actions.setRole("guest");
    actions.setMyName(nm);

    const ok = await requestNearbyPermissionsAndroid();
    if (!ok) {
      Alert.alert(t("permissionTitle"), t("permissionBody"));
      return;
    }

    try {
      await startAdvertising(nm);
      setVisible(true);
    } catch (e: any) {
      Alert.alert("Advertising", String(e?.message ?? e));
    }
  }

  async function onStop() {
    await stopAdvertising().catch(() => {});
    setVisible(false);
  }

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
          <Ionicons name="chevron-back" size={22} color="#0B1220" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t("guestVisible")}</Text>
        <View style={styles.back} />
      </View>

      <View style={styles.container}>
        <Text style={styles.label}>{t("yourName")}</Text>
        <TextInput
          value={myName}
          onChangeText={setMyName}
          placeholder={t("namePlaceholder")}
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          autoCapitalize="words"
        />

        <View style={styles.statusCard}>
          <Text style={styles.statusTitle}>{visible ? "Visible ✅" : "Non visible"}</Text>
          <Text style={styles.statusHint}>{t("visibleHint")}</Text>
        </View>

        <View style={{ flex: 1 }} />

        {/* ✅ Works on any device */}
        <TouchableOpacity
          onPress={() => nav.navigate("GuestJoinByQR")}
          style={[styles.btn, { backgroundColor: "#0B1220", marginBottom: 10 }]}
        >
          <Text style={styles.btnText}>{t("joinByQR")}</Text>
        </TouchableOpacity>

        {/* Nearby Advertising (works only where supported) */}
        {!visible ? (
          <TouchableOpacity
            disabled={!canStart}
            onPress={onStart}
            style={[styles.btn, !canStart && { opacity: 0.5 }]}
          >
            <Ionicons name="eye-outline" size={18} color="#fff" style={{ marginRight: 10 }} />
            <Text style={styles.btnText}>{t("startVisibility")}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={onStop} style={[styles.btn, { backgroundColor: "#6B7280" }]}>
            <Text style={styles.btnText}>{t("stop")}</Text>
          </TouchableOpacity>
        )}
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

  statusCard: {
    marginTop: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 14,
  },
  statusTitle: { fontSize: 16, fontWeight: "900", color: "#0B1220" },
  statusHint: { marginTop: 6, color: "#6B7280" },

  btn: {
    height: 54,
    borderRadius: 14,
    backgroundColor: "#1877F2",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "900" },
});
