import React, { useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Switch,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useI18n } from "../i18n/useI18n";
import { CardOption } from "../components/CardOption";
import { PrimaryButton } from "../components/PrimaryButton";
import { useAppState } from "../state/AppState";
import type { Feature } from "../state/types";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { createSessionId } from "../utils/sessionId";

export function CreateSessionScreen() {
  const { t } = useI18n();
  const { state, actions } = useAppState();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [myName, setMyName] = useState(state.myName);
  const [feature, setFeature] = useState<Feature>(state.feature);
  const [fair, setFair] = useState<boolean>(state.fairMode);

  const canContinue = useMemo(() => myName.trim().length >= 1, [myName]);

  function start(autoStartDiscovery: boolean) {
    const nm = myName.trim();
    if (!nm) {
      Alert.alert(t("createSession"), t("yourName"));
      return;
    }

    actions.setRole("host");
    actions.setMyName(nm);
    actions.setFeature(feature);
    actions.setFairMode(fair);

    actions.clearDiscovered();
    actions.clearParticipants();
    actions.setLastResult(null);

    // ✅ create session id (used for QR fallback)
    const sid = createSessionId();
    actions.setSessionId(sid);

    // ✅ Host always included
    actions.addParticipant({
      id: "host",
      name: nm,
      source: "manual",
    });

    nav.navigate("HostDiscovery", { autoStartDiscovery });
  }

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
          <Ionicons name="chevron-back" size={22} color="#0B1220" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t("createSession")}</Text>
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

        <Text style={[styles.label, { marginTop: 18 }]}>{t("chooseUsage")}</Text>

        <CardOption
          iconName="cash-outline"
          label={t("whoPays")}
          selected={feature === "payer"}
          onPress={() => setFeature("payer")}
        />
        <CardOption
          iconName="dice-outline"
          label={t("whoStarts")}
          selected={feature === "first"}
          onPress={() => setFeature("first")}
        />

        <View style={styles.fairCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.fairTitle}>{t("fairMode")}</Text>
            <Text style={styles.fairHint}>{t("fairModeHint")}</Text>
          </View>
          <Switch value={fair} onValueChange={setFair} />
        </View>

        <View style={{ flex: 1 }} />

        <PrimaryButton
          title={t("startSearch")}
          iconName="search"
          disabled={!canContinue}
          onPress={() => start(true)}
        />

        <TouchableOpacity onPress={() => start(false)} style={styles.manualLink}>
          <Text style={styles.manualText}>{t("addManually")}</Text>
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

  fairCard: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  fairTitle: { fontSize: 14, fontWeight: "800", color: "#0B1220" },
  fairHint: { marginTop: 2, fontSize: 12, color: "#6B7280" },

  manualLink: { alignSelf: "center", marginTop: 14, padding: 10 },
  manualText: { color: "#1877F2", fontWeight: "800" },
});
