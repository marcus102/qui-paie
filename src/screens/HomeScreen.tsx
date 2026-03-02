import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { PrimaryButton } from "../components/PrimaryButton";
import { useI18n } from "../i18n/useI18n";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { LocalFreeNoticeModal } from "../components/LocalFreeNoticeModal";
import {
  hasSeenLocalFreeNotice,
  setSeenLocalFreeNotice,
} from "../services/localNotice";

export function HomeScreen() {
  const { t } = useI18n();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    (async () => {
      const seen = await hasSeenLocalFreeNotice();
      if (!seen) setShowNotice(true);
    })().catch(() => {});
  }, []);

  async function closeNotice() {
    setShowNotice(false);
    await setSeenLocalFreeNotice().catch(() => {});
  }

  return (
    <View style={styles.safe}>
      <LocalFreeNoticeModal visible={showNotice} onClose={closeNotice} />

      <View style={styles.container}>
        <Text style={styles.title}>{t("homeTitle")}</Text>
        <Text style={styles.badge}>Local • 100% gratuit</Text>

        <PrimaryButton
          title={t("host")}
          onPress={() => nav.navigate("CreateSession")}
          style={{ marginTop: 18 }}
        />
        <PrimaryButton
          title={t("guest")}
          onPress={() => nav.navigate("GuestVisible")}
          style={{ marginTop: 12 }}
        />

        <View style={{ height: 18 }} />
        <PrimaryButton
          title={t("settings")}
          onPress={() => nav.navigate("Settings")}
          style={styles.secondaryBtn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "800", color: "#0B1220", marginBottom: 6 },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    fontWeight: "800",
    color: "#111827",
  },
  secondaryBtn: { backgroundColor: "#0B1220" },
});
