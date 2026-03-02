import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export function AboutScreen() {
  const nav = useNavigation();

  return (
    <View style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()} style={styles.back}>
          <Ionicons name="chevron-back" size={22} color="#0B1220" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>À propos</Text>
        <View style={styles.back} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.h1}>Qui Paie</Text>
        <Text style={styles.p}>
          Une app simple pour décider “qui paye l’addition” ou “qui commence”
          après une sortie entre amis.
        </Text>

        <Text style={styles.h2}>Local & gratuit</Text>
        <Text style={styles.p}>
          L’app fonctionne en local. Aucun abonnement, aucun paiement, aucune
          obligation.
        </Text>

        <Text style={styles.h2}>Accessibilité</Text>
        <Text style={styles.p}>
          Interface simple, gros boutons, fonctionnement sans compte. Compatible
          avec groupes mixtes de téléphones grâce au mode QR.
        </Text>

        <Text style={styles.h2}>Qui peut l’utiliser ?</Text>
        <Text style={styles.p}>
          Toute personne en sortie (amis, collègues, famille). Il suffit de
          saisir les prénoms, puis lancer le tirage.
        </Text>

        <Text style={styles.h2}>Disponibilité</Text>
        <Text style={styles.p}>
          Disponible sur Android pour le moment. iOS arrive bientôt.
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
  h1: { fontSize: 20, fontWeight: "900", color: "#0B1220" },
  h2: { marginTop: 16, fontSize: 14, fontWeight: "900", color: "#0B1220" },
  p: { marginTop: 8, color: "#374151", lineHeight: 20, fontWeight: "600" },
});
