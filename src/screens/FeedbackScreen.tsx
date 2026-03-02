import React, { useEffect, useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { canSendFeedbackNow, sendFeedback } from "../services/backend";

export function FeedbackScreen() {
  const nav = useNavigation();
  const [msg, setMsg] = useState("");
  const [cooldownText, setCooldownText] = useState<string | null>(null);

  const canSend = useMemo(() => msg.trim().length >= 5, [msg]);

  async function refreshCooldown() {
    const gate = await canSendFeedbackNow();
    if (gate.ok) {
      setCooldownText(null);
      return;
    }
    const secs = Math.ceil(gate.waitMs / 1000);
    setCooldownText(`Réessaie dans ${secs}s`);
  }

  useEffect(() => {
    refreshCooldown().catch(() => {});
    const id = setInterval(() => refreshCooldown().catch(() => {}), 1000);
    return () => clearInterval(id);
  }, []);

  async function onSend() {
    const v = msg.trim();
    if (v.length < 5) return;

    try {
      await sendFeedback(v);
      Alert.alert("Merci ✅", "Ton message a été envoyé.");
      setMsg("");
      nav.goBack();
    } catch (e: any) {
      const m = String(e?.message ?? e);
      if (m.startsWith("Cooldown:")) {
        Alert.alert("Patience 🙂", m.replace("Cooldown:", "").trim());
      } else {
        Alert.alert("Erreur", m);
      }
    }
  }

  const disabled = !canSend || !!cooldownText;

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
          <Ionicons name="chevron-back" size={22} color="#0B1220" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Feedback</Text>
        <View style={styles.back} />
      </View>

      <View style={styles.container}>
        <Text style={styles.label}>Ton message</Text>
        <TextInput
          value={msg}
          onChangeText={setMsg}
          placeholder="Bug, idée, amélioration…"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          multiline
        />

        {cooldownText ? (
          <Text style={styles.cooldown}>{cooldownText}</Text>
        ) : null}

        <TouchableOpacity
          disabled={disabled}
          onPress={onSend}
          style={[styles.btn, disabled && { opacity: 0.5 }]}
        >
          <Text style={styles.btnText}>Envoyer</Text>
        </TouchableOpacity>

        <Text style={styles.hint}>
          Local & gratuit. L’app est Android-only pour le moment (iOS bientôt).
        </Text>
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
  back: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 16, fontWeight: "800", color: "#0B1220" },

  container: { flex: 1, padding: 18 },
  label: { fontSize: 14, fontWeight: "800", color: "#0B1220", marginBottom: 8 },
  input: {
    minHeight: 140,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 12,
    fontSize: 15,
    color: "#0B1220",
    textAlignVertical: "top",
  },
  cooldown: { marginTop: 10, color: "#D97706", fontWeight: "800" },
  btn: {
    marginTop: 12,
    height: 50,
    borderRadius: 12,
    backgroundColor: "#0B1220",
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: { color: "#fff", fontWeight: "900" },
  hint: { marginTop: 12, color: "#6B7280", fontWeight: "600" },
});
