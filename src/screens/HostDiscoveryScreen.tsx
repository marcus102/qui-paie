import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute, StackActions } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RouteProp } from "@react-navigation/native";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { useI18n } from "../i18n/useI18n";
import { useAppState } from "../state/AppState";
import { PrimaryButton } from "../components/PrimaryButton";
import { ParticipantRow } from "../components/ParticipantRow";
import { uid } from "../utils/uid";
import { requestNearbyPermissionsAndroid } from "../nearby/androidPermissions";
import {
  startDiscovering,
  stopDiscovering,
  subscribePeers,
  normalizePeerName,
} from "../nearby/NearbyService";

export function HostDiscoveryScreen() {
  const { t } = useI18n();
  const { state, actions } = useAppState();

  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<RootStackParamList, "HostDiscovery">>();
  const autoStartDiscovery = route.params?.autoStartDiscovery ?? true;

  const [discovering, setDiscovering] = useState(false);
  const unsubRef = useRef<null | (() => void)>(null);

  const canRun = useMemo(() => state.participants.length >= 2, [state.participants.length]);

  function subscribe() {
    unsubRef.current?.();
    unsubRef.current = subscribePeers(
      (peer) => {
        const display = normalizePeerName(peer.name);
        actions.addDiscovered({ peerId: peer.peerId, name: display });
      },
      ({ peerId }) => {
        actions.removeDiscovered(peerId);
      }
    );
  }

  useEffect(() => {
    let mounted = true;

    async function startIfNeeded() {
      if (!autoStartDiscovery) return;

      const ok = await requestNearbyPermissionsAndroid();
      if (!ok) {
        Alert.alert(t("permissionTitle"), t("permissionBody"));
        return;
      }

      setDiscovering(true);
      try {
        await startDiscovering(state.myName || "Host");
        subscribe();
      } catch (e: any) {
        // Nearby may fail on non-Google devices → QR fallback still works
        setDiscovering(false);
      } finally {
        if (!mounted) return;
      }
    }

    startIfNeeded();

    return () => {
      mounted = false;
      unsubRef.current?.();
      unsubRef.current = null;
      stopDiscovering().catch(() => {});
      setDiscovering(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function startDiscoveryManually() {
    const ok = await requestNearbyPermissionsAndroid();
    if (!ok) {
      Alert.alert(t("permissionTitle"), t("permissionBody"));
      return;
    }

    actions.clearDiscovered();
    setDiscovering(true);

    try {
      await startDiscovering(state.myName || "Host");
      subscribe();
    } catch (e: any) {
      Alert.alert("Discovery", String(e?.message ?? e));
      setDiscovering(false);
    }
  }

  async function stopDiscoveryManually() {
    setDiscovering(false);
    unsubRef.current?.();
    unsubRef.current = null;
    await stopDiscovering().catch(() => {});
  }

  function addPeer(peerId: string, name: string) {
    actions.addParticipant({
      id: uid("p"),
      name,
      source: "nearby",
      peerId,
    });
  }

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            actions.resetSession();
            nav.dispatch(StackActions.popToTop());
          }}
          style={styles.back}
        >
          <Ionicons name="chevron-back" size={22} color="#0B1220" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {state.feature === "payer" ? t("whoPays") : t("whoStarts")}
        </Text>

        <TouchableOpacity onPress={() => nav.navigate("Settings")} style={styles.back}>
          <Ionicons name="settings-outline" size={20} color="#0B1220" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        {/* ✅ QR fallback controls (works on any device) */}
        <View style={styles.qrRow}>
          <PrimaryButton
            title={t("showHostQR")}
            onPress={() => nav.navigate("HostQR")}
            style={{ flex: 1, backgroundColor: "#0B1220" }}
          />
          <View style={{ width: 10 }} />
          <PrimaryButton
            title={t("scanGuestQR")}
            onPress={() => nav.navigate("HostScanGuestQR")}
            style={{ flex: 1 }}
          />
        </View>

        <View style={{ height: 14 }} />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t("nearbyPeople")}</Text>
          {discovering ? <ActivityIndicator size="small" /> : null}
        </View>

        {state.discoveredPeers.length === 0 ? (
          <Text style={styles.empty}>{discovering ? "…" : ""} {t("guestVisible")}</Text>
        ) : (
          state.discoveredPeers.map((p) => (
            <View key={p.peerId} style={styles.peerRow}>
              <Text style={styles.peerName}>{p.name}</Text>
              <TouchableOpacity onPress={() => addPeer(p.peerId, p.name)} style={styles.addBtn}>
                <Text style={styles.addText}>{t("add")}</Text>
              </TouchableOpacity>
            </View>
          ))
        )}

        <View style={{ height: 14 }} />

        <Text style={styles.sectionTitle}>{t("inTable")}</Text>

        <View style={styles.card}>
          {state.participants.length === 0 ? (
            <Text style={styles.emptySmall}>{t("needTwo")}</Text>
          ) : (
            state.participants.map((p) => {
              const isHost = p.id === "host";
              return (
                <ParticipantRow
                  key={p.id}
                  name={p.name}
                  rightLabel={isHost ? "" : t("remove")}
                  onRightPress={() => {
                    if (!isHost) actions.removeParticipant(p.id);
                  }}
                />
              );
            })
          )}
        </View>

        <View style={{ height: 18 }} />

        <PrimaryButton
          title={t("runDraw")}
          disabled={!canRun}
          onPress={() => {
            if (!canRun) {
              Alert.alert(t("runDraw"), t("needTwo"));
              return;
            }
            nav.navigate("Draw");
          }}
        />

        <View style={{ height: 10 }} />

        <PrimaryButton
          title={t("addManually")}
          onPress={() => nav.navigate("ManualAdd")}
          style={{ backgroundColor: "#0B1220" }}
        />

        <View style={{ height: 10 }} />

        {discovering ? (
          <PrimaryButton title={t("stop")} onPress={stopDiscoveryManually} style={{ backgroundColor: "#6B7280" }} />
        ) : (
          <PrimaryButton title={t("startSearch")} onPress={startDiscoveryManually} />
        )}
      </ScrollView>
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
  headerTitle: { fontSize: 16, fontWeight: "800", color: "#0B1220", flexShrink: 1, textAlign: "center" },

  container: { padding: 18, paddingBottom: 30 },

  qrRow: { flexDirection: "row" },

  sectionHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  sectionTitle: { fontSize: 14, fontWeight: "800", color: "#0B1220", marginBottom: 10 },
  empty: { color: "#6B7280", marginBottom: 10 },
  emptySmall: { color: "#6B7280", padding: 12 },

  peerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 10,
  },
  peerName: { fontSize: 15, fontWeight: "700", color: "#0B1220", flex: 1, marginRight: 10 },
  addBtn: { backgroundColor: "#E6F0FF", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  addText: { color: "#1877F2", fontWeight: "900" },

  card: { borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 12 },
});
