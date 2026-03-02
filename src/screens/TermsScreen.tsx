import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export function TermsScreen() {
  const nav = useNavigation();

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
          <Ionicons name="chevron-back" size={22} color="#0B1220" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Conditions</Text>
        <View style={styles.back} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.h1}>Conditions d’utilisation</Text>

        <Text style={styles.p}>
          1) L’app fournit un tirage aléatoire pour aider un groupe à décider,
          sans garantie de résultat “équitable” au sens légal.
        </Text>
        <Text style={styles.p}>
          2) Utilisation à vos risques : l’éditeur n’est pas responsable des
          désaccords entre utilisateurs.
        </Text>
        <Text style={styles.p}>
          3) Données : l’app fonctionne localement. Nous collectons uniquement
          des statistiques d’usage (installations) et, si vous le fournissez, un
          email pour recevoir des mises à jour, ainsi que vos retours
          (feedback).
        </Text>
        <Text style={styles.p}>
          4) Vous pouvez retirer l’email en le modifiant/supprimant depuis les
          réglages (mettre un email vide n’efface pas le doc côté serveur — à
          améliorer si souhaité).
        </Text>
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
  back: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontSize: 16, fontWeight: "800", color: "#0B1220" },
  container: { padding: 18, paddingBottom: 30 },
  h1: { fontSize: 18, fontWeight: "900", color: "#0B1220" },
  p: { marginTop: 10, color: "#374151", lineHeight: 20, fontWeight: "600" },
});
