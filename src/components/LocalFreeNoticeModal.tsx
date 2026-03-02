import React from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function LocalFreeNoticeModal(props: {
  visible: boolean;
  onClose: () => void;
}) {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={props.visible}
      onRequestClose={props.onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>Local & 100% gratuit ✅</Text>
          <Text style={styles.body}>
            Cette app fonctionne en local (entre amis). Aucun paiement, aucun
            abonnement, aucune obligation.
            {"\n\n"}
            Disponible sur Android uniquement pour le moment (iOS bientôt).
          </Text>

          <TouchableOpacity onPress={props.onClose} style={styles.btn}>
            <Text style={styles.btnText}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "center",
    padding: 18,
  },
  card: { backgroundColor: "#fff", borderRadius: 14, padding: 18 },
  title: { fontSize: 16, fontWeight: "900", color: "#0B1220" },
  body: { marginTop: 10, color: "#374151", lineHeight: 20 },
  btn: {
    marginTop: 14,
    height: 46,
    borderRadius: 12,
    backgroundColor: "#0B1220",
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: { color: "#fff", fontWeight: "900" },
});
