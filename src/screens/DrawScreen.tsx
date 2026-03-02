import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useAppState } from "../state/AppState";
import { useI18n } from "../i18n/useI18n";
import { pickWinner } from "../utils/pickWinner";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/RootNavigator";

export function DrawScreen() {
  const { state, actions } = useAppState();
  const { t } = useI18n();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [count, setCount] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => setCount((c) => c - 1), 800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (count > 0) return;

    const lastWinnerId = state.lastWinnerByFeature[state.feature];
    const winner = pickWinner({
      participants: state.participants,
      fairMode: state.fairMode,
      feature: state.feature,
      lastWinnerId,
    });

    actions.setLastWinner(state.feature, winner.id);

    const result = {
      feature: state.feature,
      winnerId: winner.id,
      winnerName: winner.name,
      atISO: new Date().toISOString(),
    } as const;

    actions.setLastResult(result);

    nav.replace("Result");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  return (
    <View style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>{t("drawing")}</Text>
        <Text style={styles.count}>{count > 0 ? count : "🎲"}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 16, fontWeight: "900", color: "#0B1220" },
  count: { marginTop: 16, fontSize: 56, fontWeight: "900" },
});
