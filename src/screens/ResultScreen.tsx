import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useAppState } from "../state/AppState";
import { useI18n } from "../i18n/useI18n";
import { PrimaryButton } from "../components/PrimaryButton";
import { useNavigation, StackActions } from "@react-navigation/native";

export function ResultScreen() {
  const { state, actions } = useAppState();
  const { t } = useI18n();
  const nav = useNavigation();

  const r = state.lastResult;
  const winnerName = r?.winnerName ?? "?";

  const headline =
    r?.feature === "payer"
      ? `${t("resultPaysPrefix")} ${winnerName} ${t("resultPaysSuffix")}`
      : `${winnerName} ${t("resultStartsSuffix")}`;

  return (
    <View style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.headline}>{headline}</Text>
          <Text style={styles.sub}>
            {state.participants.length} participant(s)
            {state.fairMode ? " • fair" : ""}
          </Text>
        </View>

        <View style={{ height: 14 }} />

        <PrimaryButton
          title={t("drawAgain")}
          onPress={() => {
            actions.setLastResult(null);
            nav.navigate("Draw" as never);
          }}
        />

        <View style={{ height: 10 }} />

        <PrimaryButton
          title={t("finish")}
          onPress={() => {
            actions.resetSession();
            nav.dispatch(StackActions.popToTop());
          }}
          style={{ backgroundColor: "#0B1220" }}
        />
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, padding: 18, justifyContent: "center" },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 18,
    backgroundColor: "#F7FAFF",
  },
  headline: { fontSize: 20, fontWeight: "900", color: "#0B1220" },
  sub: { marginTop: 10, color: "#6B7280", fontWeight: "600" },
});
