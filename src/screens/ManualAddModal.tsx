import React, { useMemo, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useI18n } from "../i18n/useI18n";
import { useAppState } from "../state/AppState";
import { uid } from "../utils/uid";
import { useNavigation } from "@react-navigation/native";

export function ManualAddModal() {
  const { t } = useI18n();
  const { actions } = useAppState();
  const nav = useNavigation();

  const [name, setName] = useState("");
  const canAdd = useMemo(() => name.trim().length > 0, [name]);

  return (
    <View style={styles.safe}>
      <View style={styles.modal}>
        <Text style={styles.title}>{t("manualAddTitle")}</Text>

        <TextInput
          value={name}
          onChangeText={setName}
          placeholder={t("namePlaceholder")}
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          autoCapitalize="words"
        />

        <View style={styles.row}>
          <TouchableOpacity onPress={() => nav.goBack()} style={styles.btn}>
            <Text style={styles.btnText}>{t("cancel")}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            disabled={!canAdd}
            onPress={() => {
              actions.addParticipant({ id: uid("m"), name: name.trim(), source: "manual" });
              nav.goBack();
            }}
            style={[styles.btn, styles.primary, !canAdd && { opacity: 0.5 }]}
          >
            <Text style={[styles.btnText, { color: "#fff" }]}>{t("confirmAdd")}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "rgba(0,0,0,0.25)", justifyContent: "center", padding: 18 },
  modal: { backgroundColor: "#fff", borderRadius: 14, padding: 18 },
  title: { fontSize: 16, fontWeight: "900", marginBottom: 12, color: "#0B1220" },
  input: {
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#0B1220",
  },
  row: { flexDirection: "row", justifyContent: "space-between", marginTop: 14 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: "center", borderWidth: 1, borderColor: "#E5E7EB" },
  primary: { backgroundColor: "#1877F2", borderColor: "#1877F2", marginLeft: 10 },
  btnText: { fontWeight: "900", color: "#0B1220" },
});
