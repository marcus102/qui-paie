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
import { useI18n } from "../i18n/useI18n";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { getSavedEmail, saveEmail, removeEmail } from "../services/backend";

function isValidEmail(s: string): boolean {
  const v = s.trim();
  if (v.length < 5) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export function SettingsScreen() {
  const { t, lang, setLang } = useI18n();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [email, setEmail] = useState("");
  const canSave = useMemo(
    () => email.trim().length === 0 || isValidEmail(email),
    [email],
  );

  useEffect(() => {
    getSavedEmail()
      .then(setEmail)
      .catch(() => {});
  }, []);

  async function onSaveEmail() {
    const v = email.trim();
    if (v.length === 0) {
      Alert.alert(
        "Email",
        "Ajoute un email valide pour recevoir les mises à jour.",
      );
      return;
    }
    if (!isValidEmail(v)) {
      Alert.alert("Email", "Email invalide.");
      return;
    }
    await saveEmail(v);
    Alert.alert("OK", "Email enregistré ✅");
  }

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
          <Ionicons name="chevron-back" size={22} color="#0B1220" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t("settings")}</Text>
        <View style={styles.back} />
      </View>

      <View style={styles.container}>
        <View style={styles.badgeRow}>
          <Text style={styles.badge}>Local • 100% gratuit</Text>
        </View>

        <Text style={styles.section}>{t("language")}</Text>

        <TouchableOpacity
          onPress={() => setLang("fr")}
          style={[styles.row, lang === "fr" && styles.sel]}
        >
          <Text style={styles.rowText}>{t("french")}</Text>
          {lang === "fr" ? (
            <Ionicons name="checkmark" size={18} color="#1877F2" />
          ) : null}
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setLang("en")}
          style={[styles.row, lang === "en" && styles.sel]}
        >
          <Text style={styles.rowText}>{t("english")}</Text>
          {lang === "en" ? (
            <Ionicons name="checkmark" size={18} color="#1877F2" />
          ) : null}
        </TouchableOpacity>

        <View style={{ height: 16 }} />

        <Text style={styles.section}>Mises à jour</Text>
        <Text style={styles.hint}>
          Ajoute ton email pour recevoir les nouveautés (optionnel).
        </Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="ex: nom@email.com"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TouchableOpacity
          disabled={!canSave}
          onPress={onSaveEmail}
          style={[styles.actionBtn, !canSave && { opacity: 0.5 }]}
        >
          <Text style={styles.actionBtnText}>Enregistrer</Text>
        </TouchableOpacity>

        {email.trim().length > 0 ? (
          <TouchableOpacity
            onPress={async () => {
              await removeEmail();
              setEmail("");
              Alert.alert("OK", "Email supprimé ✅");
            }}
            style={[styles.actionBtn, { backgroundColor: "#6B7280" }]}
          >
            <Text style={styles.actionBtnText}>Supprimer l’email</Text>
          </TouchableOpacity>
        ) : null}

        <Text style={{ marginTop: 14, color: "#6B7280", fontWeight: "700" }}>
          Disponible sur Android uniquement pour le moment (iOS bientôt).
        </Text>

        <View style={{ height: 16 }} />

        <Text style={styles.section}>Infos</Text>
        <TouchableOpacity
          onPress={() => nav.navigate("About")}
          style={styles.linkRow}
        >
          <Text style={styles.linkText}>À propos</Text>
          <Ionicons name="chevron-forward" size={18} color="#6B7280" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => nav.navigate("Terms")}
          style={styles.linkRow}
        >
          <Text style={styles.linkText}>Conditions d’utilisation</Text>
          <Ionicons name="chevron-forward" size={18} color="#6B7280" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => nav.navigate("Feedback")}
          style={styles.linkRow}
        >
          <Text style={styles.linkText}>Envoyer un feedback</Text>
          <Ionicons name="chevron-forward" size={18} color="#6B7280" />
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
  back: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 16, fontWeight: "800", color: "#0B1220" },

  container: { padding: 18 },
  badgeRow: { marginBottom: 14 },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#F3F4F6",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    fontWeight: "800",
    color: "#111827",
  },

  section: {
    fontSize: 14,
    fontWeight: "900",
    marginBottom: 10,
    color: "#0B1220",
  },
  hint: { color: "#6B7280", marginBottom: 10, fontWeight: "600" },

  row: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sel: { borderColor: "#1877F2", backgroundColor: "#F7FAFF" },
  rowText: { fontWeight: "800", color: "#0B1220" },

  input: {
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#0B1220",
  },
  actionBtn: {
    marginTop: 10,
    height: 46,
    borderRadius: 12,
    backgroundColor: "#0B1220",
    alignItems: "center",
    justifyContent: "center",
  },
  actionBtnText: { color: "#fff", fontWeight: "900" },

  linkRow: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  linkText: { fontWeight: "800", color: "#0B1220" },
});
